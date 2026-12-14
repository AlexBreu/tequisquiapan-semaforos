(()=>{var Il="170",Oi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Fi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Od=0,gh=1,Fd=2;var Pu=1,Ll=2,kn=3,ui=0,Xe=1,ke=2,li=0,ds=1,xa=2,_h=3,xh=4,kd=5,Ti=100,Bd=101,zd=102,Hd=103,Vd=104,Gd=200,Wd=201,Xd=202,qd=203,ac=204,oc=205,Yd=206,Zd=207,$d=208,Jd=209,Kd=210,jd=211,Qd=212,tf=213,ef=214,cc=0,lc=1,hc=2,_s=3,uc=4,dc=5,fc=6,pc=7,Dl=0,nf=1,sf=2,hi=0,rf=1,af=2,of=3,Ul=4,cf=5,lf=6,hf=7;var Iu=300,xs=301,vs=302,mc=303,gc=304,io=306,_c=1e3,Ri=1001,xc=1002,je=1003,uf=1004;var Dr=1005;var En=1006,Eo=1007;var Ci=1008;var Vn=1009,Lu=1010,Du=1011,sr=1012,Nl=1013,Ii=1014,Tn=1015,xr=1016,Ol=1017,Fl=1018,ys=1020,Uu=35902,Nu=1021,Ou=1022,pn=1023,Fu=1024,ku=1025,fs=1026,Ms=1027,kl=1028,Bl=1029,Bu=1030,zl=1031;var Hl=1033,fa=33776,pa=33777,ma=33778,ga=33779,vc=35840,yc=35841,Mc=35842,bc=35843,Sc=36196,wc=37492,Ec=37496,Tc=37808,Ac=37809,Rc=37810,Cc=37811,Pc=37812,Ic=37813,Lc=37814,Dc=37815,Uc=37816,Nc=37817,Oc=37818,Fc=37819,kc=37820,Bc=37821,_a=36492,zc=36494,Hc=36495,zu=36283,Vc=36284,Gc=36285,Wc=36286;var va=2300,Xc=2301,To=2302,vh=2400,yh=2401,Mh=2402;var df=3200,ff=3201;var Vl=0,pf=1,ci="",Ve="srgb",Rs="srgb-linear",so="linear",ae="srgb";var Xi=7680;var bh=519,mf=512,gf=513,_f=514,Hu=515,xf=516,vf=517,yf=518,Mf=519,qc=35044;var Sh="300 es",zn=2e3,ya=2001,Gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wh=1234567,ps=Math.PI/180,rr=180/Math.PI;function An(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Le(i,t,e){return Math.max(t,Math.min(e,i))}function Gl(i,t){return(i%t+t)%t}function bf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Sf(i,t,e){return i!==t?(e-i)/(t-i):0}function tr(i,t,e){return(1-e)*i+e*t}function wf(i,t,e,n){return tr(i,t,1-Math.exp(-e*n))}function Ef(i,t=1){return t-Math.abs(Gl(i,t*2)-t)}function Tf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Af(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Rf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Cf(i,t){return i+Math.random()*(t-i)}function Pf(i){return i*(.5-Math.random())}function If(i){i!==void 0&&(wh=i);let t=wh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Lf(i){return i*ps}function Df(i){return i*rr}function Uf(i){return(i&i-1)===0&&i!==0}function Nf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Of(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ff(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),d=a((t-n)/2),u=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*f,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*f,o*l);break;case"ZXZ":i.set(c*f,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*m,c*u,o*l);break;case"YXY":i.set(c*u,o*h,c*m,o*l);break;case"ZYZ":i.set(c*m,c*u,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ie(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Vu={DEG2RAD:ps,RAD2DEG:rr,generateUUID:An,clamp:Le,euclideanModulo:Gl,mapLinear:bf,inverseLerp:Sf,lerp:tr,damp:wf,pingpong:Ef,smoothstep:Tf,smootherstep:Af,randInt:Rf,randFloat:Cf,randFloatSpread:Pf,seededRandom:If,degToRad:Lf,radToDeg:Df,isPowerOfTwo:Uf,ceilPowerOfTwo:Nf,floorPowerOfTwo:Of,setQuaternionFromProperEuler:Ff,normalize:ie,denormalize:fn},ut=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],_=s[0],g=s[3],p=s[6],S=s[1],M=s[4],v=s[7],L=s[2],A=s[5],R=s[8];return r[0]=a*_+o*S+c*L,r[3]=a*g+o*M+c*A,r[6]=a*p+o*v+c*R,r[1]=l*_+h*S+f*L,r[4]=l*g+h*M+f*A,r[7]=l*p+h*v+f*R,r[2]=d*_+u*S+m*L,r[5]=d*g+u*M+m*A,r[8]=d*p+u*v+m*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,d=o*c-h*r,u=l*r-a*c,m=e*f+n*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=f*_,t[1]=(s*l-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=u*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ao.makeScale(t,e)),this}rotate(t){return this.premultiply(Ao.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ao.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ao=new Gt;function Gu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kf(){let i=Ma("canvas");return i.style.display="block",i}var Eh={};function js(i){i in Eh||(Eh[i]=!0,console.warn(i))}function Bf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function zf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Hf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Jt={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(i.r=Hn(i.r),i.g=Hn(i.g),i.b=Hn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(i.r=ms(i.r),i.g=ms(i.g),i.b=ms(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ci?so:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Th=[.64,.33,.3,.6,.15,.06],Ah=[.2126,.7152,.0722],Rh=[.3127,.329],Ch=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ph=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[Rs]:{primaries:Th,whitePoint:Rh,transfer:so,toXYZ:Ch,fromXYZ:Ph,luminanceCoefficients:Ah,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:Th,whitePoint:Rh,transfer:ae,toXYZ:Ch,fromXYZ:Ph,luminanceCoefficients:Ah,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}});var qi,Yc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{qi===void 0&&(qi=Ma("canvas")),qi.width=t.width,qi.height=t.height;let n=qi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=qi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Ma("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hn(e[n]/255)*255):e[n]=Hn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vf=0,ba=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=An(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ro(s[a].image)):r.push(Ro(s[a]))}else r=Ro(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ro(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Yc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gf=0,qe=class i extends Gn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ri,s=Ri,r=En,a=Ci,o=pn,c=Vn,l=i.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=An(),this.name="",this.source=new ba(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _c:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case xc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _c:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case xc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=Iu;qe.DEFAULT_ANISOTROPY=1;var Me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,v=(u+1)/2,L=(p+1)/2,A=(h+d)/4,R=(f+_)/4,D=(m+g)/4;return M>v&&M>L?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=A/n,r=R/n):v>L?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=D/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=R/r,s=D/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-m)*(g-m)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(f-_)/S,this.z=(d-h)/S,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zc=class extends Gn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new qe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ba(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends Zc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Sa=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $c=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],m=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=u,t[e+2]=m,t[e+3]=_;return}if(f!==_||c!==d||l!==u||h!==m){let g=1-o,p=c*d+l*u+h*m+f*_,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let L=Math.sqrt(M),A=Math.atan2(L,p*S);g=Math.sin(g*A)/L,o=Math.sin(o*A)/L}let v=o*S;if(c=c*g+d*v,l=l*g+u*v,h=h*g+m*v,f=f*g+_*v,g===1-o){let L=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=L,l*=L,h*=L,f*=L}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+h*f+c*u-l*d,t[e+1]=c*m+h*d+l*f-o*u,t[e+2]=l*m+h*u+o*d-c*f,t[e+3]=h*m-o*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),d=c(n/2),u=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*f+l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f+d*u*m;break;case"YZX":this._x=d*h*f+l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f-d*u*m;break;case"XZY":this._x=d*h*f-l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ih.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ih.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Co.copy(this).projectOnVector(t),this.sub(Co)}reflect(t){return this.sub(Co.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Co=new I,Ih=new mn,Xn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(t.matrixWorld),this.expandByPoint(ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(t.matrixWorld),this.union(Ur)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ln),ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vs),Nr.subVectors(this.max,Vs),Yi.subVectors(t.a,Vs),Zi.subVectors(t.b,Vs),$i.subVectors(t.c,Vs),ni.subVectors(Zi,Yi),ii.subVectors($i,Zi),vi.subVectors(Yi,$i);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-vi.z,vi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,vi.z,0,-vi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-vi.y,vi.x,0];return!Po(e,Yi,Zi,$i,Nr)||(e=[1,0,0,0,1,0,0,0,1],!Po(e,Yi,Zi,$i,Nr))?!1:(Or.crossVectors(ni,ii),e=[Or.x,Or.y,Or.z],Po(e,Yi,Zi,$i,Nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Dn=[new I,new I,new I,new I,new I,new I,new I,new I],ln=new I,Ur=new Xn,Yi=new I,Zi=new I,$i=new I,ni=new I,ii=new I,vi=new I,Vs=new I,Nr=new I,Or=new I,yi=new I;function Po(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){yi.fromArray(i,r);let o=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),c=t.dot(yi),l=e.dot(yi),h=n.dot(yi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Wf=new Xn,Gs=new I,Io=new I,di=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);let e=Gs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(Io)),this.expandByPoint(Gs.copy(t.center).sub(Io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Un=new I,Lo=new I,Fr=new I,si=new I,Do=new I,kr=new I,Uo=new I,bs=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Lo.copy(t).add(e).multiplyScalar(.5),Fr.copy(e).sub(t).normalize(),si.copy(this.origin).sub(Lo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Fr),o=si.dot(this.direction),c=-si.dot(Fr),l=si.lengthSq(),h=Math.abs(1-a*a),f,d,u,m;if(h>0)if(f=a*c-o,d=a*o-c,m=r*h,f>=0)if(d>=-m)if(d<=m){let _=1/h;f*=_,d*=_,u=f*(f+a*d+2*o)+d*(a*f+d+2*c)+l}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*c)+l;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=m?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Lo).addScaledVector(Fr,d),u}intersectSphere(t,e){Un.subVectors(t.center,this.origin);let n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,s,r){Do.subVectors(e,t),kr.subVectors(n,t),Uo.crossVectors(Do,kr);let a=this.direction.dot(Uo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;si.subVectors(this.origin,t);let c=o*this.direction.dot(kr.crossVectors(si,kr));if(c<0)return null;let l=o*this.direction.dot(Do.cross(si));if(l<0||c+l>a)return null;let h=-o*si.dot(Uo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class i{constructor(t,e,n,s,r,a,o,c,l,h,f,d,u,m,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,f,d,u,m,_,g)}set(t,e,n,s,r,a,o,c,l,h,f,d,u,m,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ji.setFromMatrixColumn(t,0).length(),r=1/Ji.setFromMatrixColumn(t,1).length(),a=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,u=a*f,m=o*h,_=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+m*l,e[5]=d-_*l,e[9]=-o*c,e[2]=_-d*l,e[6]=m+u*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,u=c*f,m=l*h,_=l*f;e[0]=d+_*o,e[4]=m*o-u,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-m,e[6]=_+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,u=c*f,m=l*h,_=l*f;e[0]=d-_*o,e[4]=-a*f,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,u=a*f,m=o*h,_=o*f;e[0]=c*h,e[4]=m*l-u,e[8]=d*l+_,e[1]=c*f,e[5]=_*l+d,e[9]=u*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,u=a*l,m=o*c,_=o*l;e[0]=c*h,e[4]=_-d*f,e[8]=m*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=u*f+m,e[10]=d-_*f}else if(t.order==="XZY"){let d=a*c,u=a*l,m=o*c,_=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+_,e[5]=a*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=o*h,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xf,t,qf)}lookAt(t,e,n){let s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),ri.crossVectors(n,Je),ri.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),ri.crossVectors(n,Je)),ri.normalize(),Br.crossVectors(Je,ri),s[0]=ri.x,s[4]=Br.x,s[8]=Je.x,s[1]=ri.y,s[5]=Br.y,s[9]=Je.y,s[2]=ri.z,s[6]=Br.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],_=n[6],g=n[10],p=n[14],S=n[3],M=n[7],v=n[11],L=n[15],A=s[0],R=s[4],D=s[8],E=s[12],b=s[1],U=s[5],K=s[9],$=s[13],Q=s[2],at=s[6],et=s[10],ot=s[14],j=s[3],xt=s[7],Mt=s[11],bt=s[15];return r[0]=a*A+o*b+c*Q+l*j,r[4]=a*R+o*U+c*at+l*xt,r[8]=a*D+o*K+c*et+l*Mt,r[12]=a*E+o*$+c*ot+l*bt,r[1]=h*A+f*b+d*Q+u*j,r[5]=h*R+f*U+d*at+u*xt,r[9]=h*D+f*K+d*et+u*Mt,r[13]=h*E+f*$+d*ot+u*bt,r[2]=m*A+_*b+g*Q+p*j,r[6]=m*R+_*U+g*at+p*xt,r[10]=m*D+_*K+g*et+p*Mt,r[14]=m*E+_*$+g*ot+p*bt,r[3]=S*A+M*b+v*Q+L*j,r[7]=S*R+M*U+v*at+L*xt,r[11]=S*D+M*K+v*et+L*Mt,r[15]=S*E+M*$+v*ot+L*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*c*f-s*l*f-r*o*d+n*l*d+s*o*u-n*c*u)+_*(+e*c*u-e*l*d+r*a*d-s*a*u+s*l*h-r*c*h)+g*(+e*l*f-e*o*u-r*a*f+n*a*u+r*o*h-n*l*h)+p*(-s*o*h-e*c*f+e*o*d+s*a*f-n*a*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],_=t[13],g=t[14],p=t[15],S=f*g*l-_*d*l+_*c*u-o*g*u-f*c*p+o*d*p,M=m*d*l-h*g*l-m*c*u+a*g*u+h*c*p-a*d*p,v=h*_*l-m*f*l+m*o*u-a*_*u-h*o*p+a*f*p,L=m*f*c-h*_*c-m*o*d+a*_*d+h*o*g-a*f*g,A=e*S+n*M+s*v+r*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=S*R,t[1]=(_*d*r-f*g*r-_*s*u+n*g*u+f*s*p-n*d*p)*R,t[2]=(o*g*r-_*c*r+_*s*l-n*g*l-o*s*p+n*c*p)*R,t[3]=(f*c*r-o*d*r-f*s*l+n*d*l+o*s*u-n*c*u)*R,t[4]=M*R,t[5]=(h*g*r-m*d*r+m*s*u-e*g*u-h*s*p+e*d*p)*R,t[6]=(m*c*r-a*g*r-m*s*l+e*g*l+a*s*p-e*c*p)*R,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*u+e*c*u)*R,t[8]=v*R,t[9]=(m*f*r-h*_*r-m*n*u+e*_*u+h*n*p-e*f*p)*R,t[10]=(a*_*r-m*o*r+m*n*l-e*_*l-a*n*p+e*o*p)*R,t[11]=(h*o*r-a*f*r-h*n*l+e*f*l+a*n*u-e*o*u)*R,t[12]=L*R,t[13]=(h*_*s-m*f*s+m*n*d-e*_*d-h*n*g+e*f*g)*R,t[14]=(m*o*s-a*_*s-m*n*c+e*_*c+a*n*g-e*o*g)*R,t[15]=(a*f*s-h*o*s+h*n*c-e*f*c-a*n*d+e*o*d)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,d=r*l,u=r*h,m=r*f,_=a*h,g=a*f,p=o*f,S=c*l,M=c*h,v=c*f,L=n.x,A=n.y,R=n.z;return s[0]=(1-(_+p))*L,s[1]=(u+v)*L,s[2]=(m-M)*L,s[3]=0,s[4]=(u-v)*A,s[5]=(1-(d+p))*A,s[6]=(g+S)*A,s[7]=0,s[8]=(m+M)*R,s[9]=(g-S)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ji.set(s[0],s[1],s[2]).length(),a=Ji.set(s[4],s[5],s[6]).length(),o=Ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hn.copy(this);let l=1/r,h=1/a,f=1/o;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=f,hn.elements[9]*=f,hn.elements[10]*=f,e.setFromRotationMatrix(hn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=zn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),u,m;if(o===zn)u=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===ya)u=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=zn){let c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(a-r),d=(e+t)*l,u=(n+s)*h,m,_;if(o===zn)m=(a+r)*f,_=-2*f;else if(o===ya)m=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ji=new I,hn=new de,Xf=new I(0,0,0),qf=new I(1,1,1),ri=new I,Br=new I,Je=new I,Lh=new de,Dh=new mn,gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Le(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var wa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yf=0,Uh=new I,Ki=new mn,Nn=new de,zr=new I,Ws=new I,Zf=new I,$f=new mn,Nh=new I(1,0,0),Oh=new I(0,1,0),Fh=new I(0,0,1),kh={type:"added"},Jf={type:"removed"},ji={type:"childadded",child:null},No={type:"childremoved",child:null},Te=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new gn,n=new mn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Gt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis(Nh,t)}rotateY(t){return this.rotateOnAxis(Oh,t)}rotateZ(t){return this.rotateOnAxis(Fh,t)}translateOnAxis(t,e){return Uh.copy(t).applyQuaternion(this.quaternion),this.position.add(Uh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nh,t)}translateY(t){return this.translateOnAxis(Oh,t)}translateZ(t){return this.translateOnAxis(Fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zr.copy(t):zr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Ws,zr,this.up):Nn.lookAt(zr,Ws,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(Nn),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kh),ji.child=t,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jf),No.child=t,this.dispatchEvent(No),No.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kh),ji.child=t,this.dispatchEvent(ji),ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,Zf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,$f,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Te.DEFAULT_UP=new I(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new I,On=new I,Oo=new I,Fn=new I,Qi=new I,ts=new I,Bh=new I,Fo=new I,ko=new I,Bo=new I,zo=new Me,Ho=new Me,Vo=new Me,Bn=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),un.subVectors(t,e),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){un.subVectors(s,e),On.subVectors(n,e),Oo.subVectors(t,e);let a=un.dot(un),o=un.dot(On),c=un.dot(Oo),l=On.dot(On),h=On.dot(Oo),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fn.x),c.addScaledVector(a,Fn.y),c.addScaledVector(o,Fn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return zo.setScalar(0),Ho.setScalar(0),Vo.setScalar(0),zo.fromBufferAttribute(t,e),Ho.fromBufferAttribute(t,n),Vo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(zo,r.x),a.addScaledVector(Ho,r.y),a.addScaledVector(Vo,r.z),a}static isFrontFacing(t,e,n,s){return un.subVectors(n,e),On.subVectors(t,e),un.cross(On).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),On.subVectors(this.a,this.b),un.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Qi.subVectors(s,n),ts.subVectors(r,n),Fo.subVectors(t,n);let c=Qi.dot(Fo),l=ts.dot(Fo);if(c<=0&&l<=0)return e.copy(n);ko.subVectors(t,s);let h=Qi.dot(ko),f=ts.dot(ko);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Qi,a);Bo.subVectors(t,r);let u=Qi.dot(Bo),m=ts.dot(Bo);if(m>=0&&u<=m)return e.copy(r);let _=u*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(ts,o);let g=h*m-u*f;if(g<=0&&f-h>=0&&u-m>=0)return Bh.subVectors(r,s),o=(f-h)/(f-h+(u-m)),e.copy(s).addScaledVector(Bh,o);let p=1/(g+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(Qi,a).addScaledVector(ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function Go(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=Gl(t,1),e=Le(e,0,1),n=Le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Go(a,r,t+1/3),this.g=Go(a,r,t),this.b=Go(a,r,t-1/3)}return Jt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=Wu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hn(t.r),this.g=Hn(t.g),this.b=Hn(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return Jt.fromWorkingColorSpace(Fe.copy(this),t),Math.round(Le(Fe.r*255,0,255))*65536+Math.round(Le(Fe.g*255,0,255))*256+Math.round(Le(Fe.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(Fe.copy(this),e);let n=Fe.r,s=Fe.g,r=Fe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Ve){Jt.fromWorkingColorSpace(Fe.copy(this),t);let e=Fe.r,n=Fe.g,s=Fe.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(Hr);let n=tr(ai.h,Hr.h,e),s=tr(ai.s,Hr.s,e),r=tr(ai.l,Hr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fe=new kt;kt.NAMES=Wu;var Kf=0,Rn=class extends Gn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=An(),this.name="",this.blending=ds,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=oc,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ac&&(n.blendSrc=this.blendSrc),this.blendDst!==oc&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},be=class extends Rn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Se=new I,Vr=new ut,_e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qc,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vr.fromBufferAttribute(this,e),Vr.applyMatrix3(t),this.setXY(e,Vr.x,Vr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array),r=ie(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qc&&(t.usage=this.usage),t}};var Ea=class extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ta=class extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}},jf=0,nn=new de,Wo=new Te,es=new I,Ke=new Xn,Xs=new Xn,Ie=new I,ye=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gu(t)?Ta:Ea)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return Wo.lookAt(t),Wo.updateMatrix(),this.applyMatrix4(Wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Xs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(Ke.min,Xs.min),Ke.expandByPoint(Ie),Ie.addVectors(Ke.max,Xs.max),Ke.expandByPoint(Ie)):(Ke.expandByPoint(Xs.min),Ke.expandByPoint(Xs.max))}Ke.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ie));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ie.fromBufferAttribute(o,l),c&&(es.fromBufferAttribute(t,l),Ie.add(es)),s=Math.max(s,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new I,c[D]=new I;let l=new I,h=new I,f=new I,d=new ut,u=new ut,m=new ut,_=new I,g=new I;function p(D,E,b){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,b),d.fromBufferAttribute(r,D),u.fromBufferAttribute(r,E),m.fromBufferAttribute(r,b),h.sub(l),f.sub(l),u.sub(d),m.sub(d);let U=1/(u.x*m.y-m.x*u.y);isFinite(U)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(U),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(U),o[D].add(_),o[E].add(_),o[b].add(_),c[D].add(g),c[E].add(g),c[b].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let D=0,E=S.length;D<E;++D){let b=S[D],U=b.start,K=b.count;for(let $=U,Q=U+K;$<Q;$+=3)p(t.getX($+0),t.getX($+1),t.getX($+2))}let M=new I,v=new I,L=new I,A=new I;function R(D){L.fromBufferAttribute(s,D),A.copy(L);let E=o[D];M.copy(E),M.sub(L.multiplyScalar(L.dot(E))).normalize(),v.crossVectors(A,E);let U=v.dot(c[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,U)}for(let D=0,E=S.length;D<E;++D){let b=S[D],U=b.start,K=b.count;for(let $=U,Q=U+K;$<Q;$+=3)R(t.getX($+0)),R(t.getX($+1)),R(t.getX($+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,f=new I;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,d=new l.constructor(c.length*h),u=0,m=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?u=c[_]*o.data.stride+o.offset:u=c[_]*h;for(let p=0;p<h;p++)d[m++]=l[u++]}return new _e(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=t(d,n);c.push(u)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zh=new de,Mi=new bs,Gr=new di,Hh=new I,Wr=new I,Xr=new I,qr=new I,Xo=new I,Yr=new I,Vh=new I,Zr=new I,Zt=class extends Te{constructor(t=new ye,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Yr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(Xo.fromBufferAttribute(f,t),a?Yr.addScaledVector(Xo,h):Yr.addScaledVector(Xo.sub(e),h))}e.add(Yr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(r),Mi.copy(t.ray).recast(t.near),!(Gr.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(Gr,Hh)===null||Mi.origin.distanceToSquared(Hh)>(t.far-t.near)**2))&&(zh.copy(r).invert(),Mi.copy(t.ray).applyMatrix4(zh),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Mi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=a[g.materialIndex],S=Math.max(g.start,u.start),M=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let v=S,L=M;v<L;v+=3){let A=o.getX(v),R=o.getX(v+1),D=o.getX(v+2);s=$r(this,p,t,n,l,h,f,A,R,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let g=m,p=_;g<p;g+=3){let S=o.getX(g),M=o.getX(g+1),v=o.getX(g+2);s=$r(this,a,t,n,l,h,f,S,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=a[g.materialIndex],S=Math.max(g.start,u.start),M=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let v=S,L=M;v<L;v+=3){let A=v,R=v+1,D=v+2;s=$r(this,p,t,n,l,h,f,A,R,D),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),_=Math.min(c.count,u.start+u.count);for(let g=m,p=_;g<p;g+=3){let S=g,M=g+1,v=g+2;s=$r(this,a,t,n,l,h,f,S,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Qf(i,t,e,n,s,r,a,o){let c;if(t.side===Xe?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ui,o),c===null)return null;Zr.copy(o),Zr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Zr);return l<e.near||l>e.far?null:{distance:l,point:Zr.clone(),object:i}}function $r(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Wr),i.getVertexPosition(c,Xr),i.getVertexPosition(l,qr);let h=Qf(i,t,e,n,Wr,Xr,qr,Vh);if(h){let f=new I;Bn.getBarycoord(Vh,Wr,Xr,qr,f),s&&(h.uv=Bn.getInterpolatedAttribute(s,o,c,l,f,new ut)),r&&(h.uv1=Bn.getInterpolatedAttribute(r,o,c,l,f,new ut)),a&&(h.normal=Bn.getInterpolatedAttribute(a,o,c,l,f,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new I,materialIndex:0};Bn.getNormal(Wr,Xr,qr,d.normal),h.face=d,h.barycoord=f}return h}var De=class i extends ye{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(f,2));function m(_,g,p,S,M,v,L,A,R,D,E){let b=v/R,U=L/D,K=v/2,$=L/2,Q=A/2,at=R+1,et=D+1,ot=0,j=0,xt=new I;for(let Mt=0;Mt<et;Mt++){let bt=Mt*U-$;for(let zt=0;zt<at;zt++){let Qt=zt*b-K;xt[_]=Qt*S,xt[g]=bt*M,xt[p]=Q,l.push(xt.x,xt.y,xt.z),xt[_]=0,xt[g]=0,xt[p]=A>0?1:-1,h.push(xt.x,xt.y,xt.z),f.push(zt/R),f.push(1-Mt/D),ot+=1}}for(let Mt=0;Mt<D;Mt++)for(let bt=0;bt<R;bt++){let zt=d+bt+at*Mt,Qt=d+bt+at*(Mt+1),nt=d+(bt+1)+at*(Mt+1),ct=d+(bt+1)+at*Mt;c.push(zt,Qt,ct),c.push(Qt,nt,ct),j+=6}o.addGroup(u,j,E),u+=j,d+=ot}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ss(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function He(i){let t={};for(let e=0;e<i.length;e++){let n=Ss(i[e]);for(let s in n)t[s]=n[s]}return t}function tp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var ep={clone:Ss,merge:He},np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends Rn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Aa=class extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},oi=new I,Gh=new ut,Wh=new ut,Ge=class extends Aa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ps*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,Gh,Wh),e.subVectors(Wh,Gh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ps*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ns=-90,is=1,Jc=class extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ge(ns,is,t,e);s.layers=this.layers,this.add(s);let r=new Ge(ns,is,t,e);r.layers=this.layers,this.add(r);let a=new Ge(ns,is,t,e);a.layers=this.layers,this.add(a);let o=new Ge(ns,is,t,e);o.layers=this.layers,this.add(o);let c=new Ge(ns,is,t,e);c.layers=this.layers,this.add(c);let l=new Ge(ns,is,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ra=class extends qe{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:xs,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kc=class extends Wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ra(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:En}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new De(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:li});r.uniforms.tEquirect.value=e;let a=new Zt(s,r),o=e.minFilter;return e.minFilter===Ci&&(e.minFilter=En),new Jc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},qo=new I,sp=new I,rp=new Gt,dn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=qo.subVectors(n,e).cross(sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(qo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rp.getNormalMatrix(t),s=this.coplanarPoint(qo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},bi=new di,Jr=new I,ar=class{constructor(t=new dn,e=new dn,n=new dn,s=new dn,r=new dn,a=new dn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],f=s[6],d=s[7],u=s[8],m=s[9],_=s[10],g=s[11],p=s[12],S=s[13],M=s[14],v=s[15];if(n[0].setComponents(c-r,d-l,g-u,v-p).normalize(),n[1].setComponents(c+r,d+l,g+u,v+p).normalize(),n[2].setComponents(c+a,d+h,g+m,v+S).normalize(),n[3].setComponents(c-a,d-h,g-m,v-S).normalize(),n[4].setComponents(c-o,d-f,g-_,v-M).normalize(),e===zn)n[5].setComponents(c+o,d+f,g+_,v+M).normalize();else if(e===ya)n[5].setComponents(o,f,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(t){return bi.center.set(0,0,0),bi.radius=.7071067811865476,bi.applyMatrix4(t.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Jr.x=s.normal.x>0?t.max.x:t.min.x,Jr.y=s.normal.y>0?t.max.y:t.min.y,Jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function qu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ap(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){let m=f[d],_=f[u];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,f[d]=_)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){let _=f[u];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var fi=class i extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,d=e/c,u=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let S=p*d-a;for(let M=0;M<l;M++){let v=M*f-r;m.push(v,-S,0),_.push(0,0,1),g.push(M/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){let M=S+l*p,v=S+l*(p+1),L=S+1+l*(p+1),A=S+1+l*p;u.push(M,v,A),u.push(v,L,A)}this.setIndex(u),this.setAttribute("position",new te(m,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cp=`#ifdef USE_ALPHAHASH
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
#endif`,lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fp=`#ifdef USE_AOMAP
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
#endif`,pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mp=`#ifdef USE_BATCHING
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
#endif`,gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yp=`#ifdef USE_IRIDESCENCE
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
#endif`,Mp=`#ifdef USE_BUMPMAP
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
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pp=`#define PI 3.141592653589793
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
} // validated`,Ip=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lp=`vec3 transformedNormal = objectNormal;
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
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zp=`#ifdef USE_GRADIENTMAP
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
}`,$p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jp=`uniform bool receiveShadow;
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
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sm=`PhysicalMaterial material;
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
#endif`,rm=`struct PhysicalMaterial {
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
}`,am=`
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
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
#endif`,cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gm=`#if defined( USE_POINTS_UV )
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
#endif`,_m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ym=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`#ifdef USE_MORPHTARGETS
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
#endif`,Sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cm=`#ifdef USE_NORMALMAP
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
#endif`,Pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xm=`float getShadowMask() {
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
}`,qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,Zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$m=`#ifdef USE_SKINNING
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
#endif`,Jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t0=`#ifdef USE_TRANSMISSION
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
#endif`,e0=`#ifdef USE_TRANSMISSION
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,a0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o0=`uniform sampler2D t2D;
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`#include <common>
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
}`,f0=`#if DEPTH_PACKING == 3200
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
}`,p0=`#define DISTANCE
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
}`,m0=`#define DISTANCE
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`uniform float scale;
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
}`,v0=`uniform vec3 diffuse;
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
}`,y0=`#include <common>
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
}`,M0=`uniform vec3 diffuse;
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
}`,b0=`#define LAMBERT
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
}`,S0=`#define LAMBERT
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
}`,w0=`#define MATCAP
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
}`,E0=`#define MATCAP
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
}`,T0=`#define NORMAL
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
}`,A0=`#define NORMAL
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
}`,R0=`#define PHONG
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
}`,C0=`#define PHONG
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
}`,P0=`#define STANDARD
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
}`,I0=`#define STANDARD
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
}`,L0=`#define TOON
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
}`,D0=`#define TOON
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
}`,U0=`uniform float size;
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
}`,N0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,F0=`uniform vec3 color;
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
}`,k0=`uniform float rotation;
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
}`,B0=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:op,alphahash_pars_fragment:cp,alphamap_fragment:lp,alphamap_pars_fragment:hp,alphatest_fragment:up,alphatest_pars_fragment:dp,aomap_fragment:fp,aomap_pars_fragment:pp,batching_pars_vertex:mp,batching_vertex:gp,begin_vertex:_p,beginnormal_vertex:xp,bsdfs:vp,iridescence_fragment:yp,bumpmap_pars_fragment:Mp,clipping_planes_fragment:bp,clipping_planes_pars_fragment:Sp,clipping_planes_pars_vertex:wp,clipping_planes_vertex:Ep,color_fragment:Tp,color_pars_fragment:Ap,color_pars_vertex:Rp,color_vertex:Cp,common:Pp,cube_uv_reflection_fragment:Ip,defaultnormal_vertex:Lp,displacementmap_pars_vertex:Dp,displacementmap_vertex:Up,emissivemap_fragment:Np,emissivemap_pars_fragment:Op,colorspace_fragment:Fp,colorspace_pars_fragment:kp,envmap_fragment:Bp,envmap_common_pars_fragment:zp,envmap_pars_fragment:Hp,envmap_pars_vertex:Vp,envmap_physical_pars_fragment:Qp,envmap_vertex:Gp,fog_vertex:Wp,fog_pars_vertex:Xp,fog_fragment:qp,fog_pars_fragment:Yp,gradientmap_pars_fragment:Zp,lightmap_pars_fragment:$p,lights_lambert_fragment:Jp,lights_lambert_pars_fragment:Kp,lights_pars_begin:jp,lights_toon_fragment:tm,lights_toon_pars_fragment:em,lights_phong_fragment:nm,lights_phong_pars_fragment:im,lights_physical_fragment:sm,lights_physical_pars_fragment:rm,lights_fragment_begin:am,lights_fragment_maps:om,lights_fragment_end:cm,logdepthbuf_fragment:lm,logdepthbuf_pars_fragment:hm,logdepthbuf_pars_vertex:um,logdepthbuf_vertex:dm,map_fragment:fm,map_pars_fragment:pm,map_particle_fragment:mm,map_particle_pars_fragment:gm,metalnessmap_fragment:_m,metalnessmap_pars_fragment:xm,morphinstance_vertex:vm,morphcolor_vertex:ym,morphnormal_vertex:Mm,morphtarget_pars_vertex:bm,morphtarget_vertex:Sm,normal_fragment_begin:wm,normal_fragment_maps:Em,normal_pars_fragment:Tm,normal_pars_vertex:Am,normal_vertex:Rm,normalmap_pars_fragment:Cm,clearcoat_normal_fragment_begin:Pm,clearcoat_normal_fragment_maps:Im,clearcoat_pars_fragment:Lm,iridescence_pars_fragment:Dm,opaque_fragment:Um,packing:Nm,premultiplied_alpha_fragment:Om,project_vertex:Fm,dithering_fragment:km,dithering_pars_fragment:Bm,roughnessmap_fragment:zm,roughnessmap_pars_fragment:Hm,shadowmap_pars_fragment:Vm,shadowmap_pars_vertex:Gm,shadowmap_vertex:Wm,shadowmask_pars_fragment:Xm,skinbase_vertex:qm,skinning_pars_vertex:Ym,skinning_vertex:Zm,skinnormal_vertex:$m,specularmap_fragment:Jm,specularmap_pars_fragment:Km,tonemapping_fragment:jm,tonemapping_pars_fragment:Qm,transmission_fragment:t0,transmission_pars_fragment:e0,uv_pars_fragment:n0,uv_pars_vertex:i0,uv_vertex:s0,worldpos_vertex:r0,background_vert:a0,background_frag:o0,backgroundCube_vert:c0,backgroundCube_frag:l0,cube_vert:h0,cube_frag:u0,depth_vert:d0,depth_frag:f0,distanceRGBA_vert:p0,distanceRGBA_frag:m0,equirect_vert:g0,equirect_frag:_0,linedashed_vert:x0,linedashed_frag:v0,meshbasic_vert:y0,meshbasic_frag:M0,meshlambert_vert:b0,meshlambert_frag:S0,meshmatcap_vert:w0,meshmatcap_frag:E0,meshnormal_vert:T0,meshnormal_frag:A0,meshphong_vert:R0,meshphong_frag:C0,meshphysical_vert:P0,meshphysical_frag:I0,meshtoon_vert:L0,meshtoon_frag:D0,points_vert:U0,points_frag:N0,shadow_vert:O0,shadow_frag:F0,sprite_vert:k0,sprite_frag:B0},_t={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},wn={basic:{uniforms:He([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:He([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new kt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:He([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:He([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:He([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new kt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:He([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:He([_t.points,_t.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:He([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:He([_t.common,_t.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:He([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:He([_t.sprite,_t.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:He([_t.common,_t.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:He([_t.lights,_t.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};wn.physical={uniforms:He([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Kr={r:0,b:0,g:0},Si=new gn,z0=new de;function H0(i,t,e,n,s,r,a){let o=new kt(0),c=r===!0?0:1,l,h,f=null,d=0,u=null;function m(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?e:t).get(M)),M}function _(S){let M=!1,v=m(S);v===null?p(o,c):v&&v.isColor&&(p(v,1),M=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,M){let v=m(M);v&&(v.isCubeTexture||v.mapping===io)?(h===void 0&&(h=new Zt(new De(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:Ss(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Si.copy(M.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(z0.makeRotationFromEuler(Si)),h.material.toneMapped=Jt.getTransfer(v.colorSpace)!==ae,(f!==v||d!==v.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=v,d=v.version,u=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Zt(new fi(2,2),new Cn({name:"BackgroundMaterial",uniforms:Ss(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(v.colorSpace)!==ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=v,d=v.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,M){S.getRGB(Kr,Xu(i)),n.buffers.color.setClear(Kr.r,Kr.g,Kr.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),c=M,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(o,c)},render:_,addToRenderList:g}}function V0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(b,U,K,$,Q){let at=!1,et=f($,K,U);r!==et&&(r=et,l(r.object)),at=u(b,$,K,Q),at&&m(b,$,K,Q),Q!==null&&t.update(Q,i.ELEMENT_ARRAY_BUFFER),(at||a)&&(a=!1,v(b,U,K,$),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function f(b,U,K){let $=K.wireframe===!0,Q=n[b.id];Q===void 0&&(Q={},n[b.id]=Q);let at=Q[U.id];at===void 0&&(at={},Q[U.id]=at);let et=at[$];return et===void 0&&(et=d(c()),at[$]=et),et}function d(b){let U=[],K=[],$=[];for(let Q=0;Q<e;Q++)U[Q]=0,K[Q]=0,$[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:K,attributeDivisors:$,object:b,attributes:{},index:null}}function u(b,U,K,$){let Q=r.attributes,at=U.attributes,et=0,ot=K.getAttributes();for(let j in ot)if(ot[j].location>=0){let Mt=Q[j],bt=at[j];if(bt===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(bt=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(bt=b.instanceColor)),Mt===void 0||Mt.attribute!==bt||bt&&Mt.data!==bt.data)return!0;et++}return r.attributesNum!==et||r.index!==$}function m(b,U,K,$){let Q={},at=U.attributes,et=0,ot=K.getAttributes();for(let j in ot)if(ot[j].location>=0){let Mt=at[j];Mt===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(Mt=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(Mt=b.instanceColor));let bt={};bt.attribute=Mt,Mt&&Mt.data&&(bt.data=Mt.data),Q[j]=bt,et++}r.attributes=Q,r.attributesNum=et,r.index=$}function _(){let b=r.newAttributes;for(let U=0,K=b.length;U<K;U++)b[U]=0}function g(b){p(b,0)}function p(b,U){let K=r.newAttributes,$=r.enabledAttributes,Q=r.attributeDivisors;K[b]=1,$[b]===0&&(i.enableVertexAttribArray(b),$[b]=1),Q[b]!==U&&(i.vertexAttribDivisor(b,U),Q[b]=U)}function S(){let b=r.newAttributes,U=r.enabledAttributes;for(let K=0,$=U.length;K<$;K++)U[K]!==b[K]&&(i.disableVertexAttribArray(K),U[K]=0)}function M(b,U,K,$,Q,at,et){et===!0?i.vertexAttribIPointer(b,U,K,Q,at):i.vertexAttribPointer(b,U,K,$,Q,at)}function v(b,U,K,$){_();let Q=$.attributes,at=K.getAttributes(),et=U.defaultAttributeValues;for(let ot in at){let j=at[ot];if(j.location>=0){let xt=Q[ot];if(xt===void 0&&(ot==="instanceMatrix"&&b.instanceMatrix&&(xt=b.instanceMatrix),ot==="instanceColor"&&b.instanceColor&&(xt=b.instanceColor)),xt!==void 0){let Mt=xt.normalized,bt=xt.itemSize,zt=t.get(xt);if(zt===void 0)continue;let Qt=zt.buffer,nt=zt.type,ct=zt.bytesPerElement,wt=nt===i.INT||nt===i.UNSIGNED_INT||xt.gpuType===Nl;if(xt.isInterleavedBufferAttribute){let pt=xt.data,It=pt.stride,Ft=xt.offset;if(pt.isInstancedInterleavedBuffer){for(let Nt=0;Nt<j.locationSize;Nt++)p(j.location+Nt,pt.meshPerAttribute);b.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Nt=0;Nt<j.locationSize;Nt++)g(j.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Qt);for(let Nt=0;Nt<j.locationSize;Nt++)M(j.location+Nt,bt/j.locationSize,nt,Mt,It*ct,(Ft+bt/j.locationSize*Nt)*ct,wt)}else{if(xt.isInstancedBufferAttribute){for(let pt=0;pt<j.locationSize;pt++)p(j.location+pt,xt.meshPerAttribute);b.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let pt=0;pt<j.locationSize;pt++)g(j.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Qt);for(let pt=0;pt<j.locationSize;pt++)M(j.location+pt,bt/j.locationSize,nt,Mt,bt*ct,bt/j.locationSize*pt*ct,wt)}}else if(et!==void 0){let Mt=et[ot];if(Mt!==void 0)switch(Mt.length){case 2:i.vertexAttrib2fv(j.location,Mt);break;case 3:i.vertexAttrib3fv(j.location,Mt);break;case 4:i.vertexAttrib4fv(j.location,Mt);break;default:i.vertexAttrib1fv(j.location,Mt)}}}}S()}function L(){D();for(let b in n){let U=n[b];for(let K in U){let $=U[K];for(let Q in $)h($[Q].object),delete $[Q];delete U[K]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;let U=n[b.id];for(let K in U){let $=U[K];for(let Q in $)h($[Q].object),delete $[Q];delete U[K]}delete n[b.id]}function R(b){for(let U in n){let K=n[U];if(K[b.id]===void 0)continue;let $=K[b.id];for(let Q in $)h($[Q].object),delete $[Q];delete K[b.id]}}function D(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:E,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function G0(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let u=0;for(let m=0;m<f;m++)u+=h[m];e.update(u,n,1)}function c(l,h,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<l.length;m++)a(l[m],h[m],d[m]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,f);let m=0;for(let _=0;_<f;_++)m+=h[_]*d[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function W0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==pn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let D=R===xr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Vn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Tn&&!D)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:L,maxSamples:A}}function X0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new dn,o=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let S=r?0:n,M=S*4,v=p.clippingState||null;c.value=v,v=h(m,d,M,u);for(let L=0;L!==M;++L)v[L]=e[L];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,m){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=c.value,m!==!0||g===null){let p=u+_*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,v=u;M!==_;++M,v+=4)a.copy(f[M]).applyMatrix4(S,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function q0(i){let t=new WeakMap;function e(a,o){return o===mc?a.mapping=xs:o===gc&&(a.mapping=vs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===mc||o===gc)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Kc(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ca=class extends Aa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hs=4,Xh=[.125,.215,.35,.446,.526,.582],Ai=20,Yo=new Ca,qh=new kt,Zo=null,$o=0,Jo=0,Ko=!1,Ei=(1+Math.sqrt(5))/2,ss=1/Ei,Yh=[new I(-Ei,ss,0),new I(Ei,ss,0),new I(-ss,0,Ei),new I(ss,0,Ei),new I(0,Ei,-ss),new I(0,Ei,ss),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Pa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Zo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),Ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$h(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zo,$o,Jo),this._renderer.xr.enabled=Ko,t.scissorTest=!1,jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xs||t.mapping===vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),Ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:xr,format:pn,colorSpace:Rs,depthBuffer:!1},s=Zh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Y0(r)),this._blurMaterial=Z0(r,t,e)}return s}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,Yo)}_sceneToCubeUV(t,e,n,s){let o=new Ge(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(qh),h.toneMapping=hi,h.autoClear=!1;let u=new be({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),m=new Zt(new De,u),_=!1,g=t.background;g?g.isColor&&(u.color.copy(g),t.background=null,_=!0):(u.color.copy(qh),_=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):S===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let M=this._cubeSize;jr(s,S*M,p>2?M:0,M,M),h.setRenderTarget(s),_&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===xs||t.mapping===vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$h());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Zt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;jr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Yo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Yh[(s-r-1)%Yh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Zt(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Ai-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Ai;g>Ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ai}`);let p=[],S=0;for(let R=0;R<Ai;++R){let D=R/_,E=Math.exp(-D*D/2);p.push(E),R===0?S+=E:R<g&&(S+=2*E)}for(let R=0;R<p.length;R++)p[R]=p[R]/S;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-n;let v=this._sizeLods[s],L=3*v*(s>M-hs?s-M+hs:0),A=4*(this._cubeSize-v);jr(e,L,A,3*v,2*v),c.setRenderTarget(e),c.render(f,Yo)}};function Y0(i){let t=[],e=[],n=[],s=i,r=i-hs+1+Xh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-hs?c=Xh[a-i+hs-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,m=6,_=3,g=2,p=1,S=new Float32Array(_*m*u),M=new Float32Array(g*m*u),v=new Float32Array(p*m*u);for(let A=0;A<u;A++){let R=A%3*2/3-1,D=A>2?0:-1,E=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];S.set(E,_*m*A),M.set(d,g*m*A);let b=[A,A,A,A,A,A];v.set(b,p*m*A)}let L=new ye;L.setAttribute("position",new _e(S,_)),L.setAttribute("uv",new _e(M,g)),L.setAttribute("faceIndex",new _e(v,p)),t.push(L),s>hs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Zh(i,t,e){let n=new Wn(i,t,e);return n.texture.mapping=io,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function jr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Z0(i,t,e){let n=new Float32Array(Ai),s=new I(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function $h(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Jh(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Wl(){return`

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
	`}function $0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===mc||c===gc,h=c===xs||c===vs;if(l||h){let f=t.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Pa(i)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let u=o.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new Pa(i)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function J0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&js("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function K0(i,t,e,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let _=d.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}d.removeEventListener("dispose",a),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let m in d)t.update(d[m],i.ARRAY_BUFFER);let u=f.morphAttributes;for(let m in u){let _=u[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],i.ARRAY_BUFFER)}}function l(f){let d=[],u=f.index,m=f.attributes.position,_=0;if(u!==null){let S=u.array;_=u.version;for(let M=0,v=S.length;M<v;M+=3){let L=S[M+0],A=S[M+1],R=S[M+2];d.push(L,A,A,R,R,L)}}else if(m!==void 0){let S=m.array;_=m.version;for(let M=0,v=S.length/3-1;M<v;M+=3){let L=M+0,A=M+1,R=M+2;d.push(L,A,A,R,R,L)}}else return;let g=new(Gu(d)?Ta:Ea)(d,1);g.version=_;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function j0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function l(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,d*a,m),e.update(u,n,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];e.update(g,n,1)}function f(d,u,m,_){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/a,u[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,_,0,m);let p=0;for(let S=0;S<m;S++)p+=u[S]*_[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Q0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function t1(i,t,e){let n=new WeakMap,s=new Me;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let E=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],M=0;u===!0&&(M=1),m===!0&&(M=2),_===!0&&(M=3);let v=o.attributes.position.count*M,L=1;v>t.maxTextureSize&&(L=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let A=new Float32Array(v*L*4*f),R=new Sa(A,v,L,f);R.type=Tn,R.needsUpdate=!0;let D=M*4;for(let b=0;b<f;b++){let U=g[b],K=p[b],$=S[b],Q=v*L*4*b;for(let at=0;at<U.count;at++){let et=at*D;u===!0&&(s.fromBufferAttribute(U,at),A[Q+et+0]=s.x,A[Q+et+1]=s.y,A[Q+et+2]=s.z,A[Q+et+3]=0),m===!0&&(s.fromBufferAttribute(K,at),A[Q+et+4]=s.x,A[Q+et+5]=s.y,A[Q+et+6]=s.z,A[Q+et+7]=0),_===!0&&(s.fromBufferAttribute($,at),A[Q+et+8]=s.x,A[Q+et+9]=s.y,A[Q+et+10]=s.z,A[Q+et+11]=$.itemSize===4?s.w:1)}}d={count:f,texture:R,size:new ut(v,L)},n.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let _=0;_<l.length;_++)u+=l[_];let m=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function e1(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Ia=class extends qe{constructor(t,e,n,s,r,a,o,c,l,h=fs){if(h!==fs&&h!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===fs&&(n=Ii),n===void 0&&h===Ms&&(n=ys),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:je,this.minFilter=c!==void 0?c:je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Yu=new qe,Kh=new Ia(1,1),Zu=new Sa,$u=new $c,Ju=new Ra,jh=[],Qh=[],tu=new Float32Array(16),eu=new Float32Array(9),nu=new Float32Array(4);function Cs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=jh[s];if(r===void 0&&(r=new Float32Array(s),jh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ro(i,t){let e=Qh[t];e===void 0&&(e=new Int32Array(t),Qh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function n1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function i1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function s1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function a1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;nu.set(n),i.uniformMatrix2fv(this.addr,!1,nu),Re(e,n)}}function o1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;eu.set(n),i.uniformMatrix3fv(this.addr,!1,eu),Re(e,n)}}function c1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;tu.set(n),i.uniformMatrix4fv(this.addr,!1,tu),Re(e,n)}}function l1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function h1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function f1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function m1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function g1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function _1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Kh.compareFunction=Hu,r=Kh):r=Yu,e.setTexture2D(t||r,s)}function x1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$u,s)}function v1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ju,s)}function y1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zu,s)}function M1(i){switch(i){case 5126:return n1;case 35664:return i1;case 35665:return s1;case 35666:return r1;case 35674:return a1;case 35675:return o1;case 35676:return c1;case 5124:case 35670:return l1;case 35667:case 35671:return h1;case 35668:case 35672:return u1;case 35669:case 35673:return d1;case 5125:return f1;case 36294:return p1;case 36295:return m1;case 36296:return g1;case 35678:case 36198:case 36298:case 36306:case 35682:return _1;case 35679:case 36299:case 36307:return x1;case 35680:case 36300:case 36308:case 36293:return v1;case 36289:case 36303:case 36311:case 36292:return y1}}function b1(i,t){i.uniform1fv(this.addr,t)}function S1(i,t){let e=Cs(t,this.size,2);i.uniform2fv(this.addr,e)}function w1(i,t){let e=Cs(t,this.size,3);i.uniform3fv(this.addr,e)}function E1(i,t){let e=Cs(t,this.size,4);i.uniform4fv(this.addr,e)}function T1(i,t){let e=Cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function A1(i,t){let e=Cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function R1(i,t){let e=Cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function C1(i,t){i.uniform1iv(this.addr,t)}function P1(i,t){i.uniform2iv(this.addr,t)}function I1(i,t){i.uniform3iv(this.addr,t)}function L1(i,t){i.uniform4iv(this.addr,t)}function D1(i,t){i.uniform1uiv(this.addr,t)}function U1(i,t){i.uniform2uiv(this.addr,t)}function N1(i,t){i.uniform3uiv(this.addr,t)}function O1(i,t){i.uniform4uiv(this.addr,t)}function F1(i,t,e){let n=this.cache,s=t.length,r=ro(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Yu,r[a])}function k1(i,t,e){let n=this.cache,s=t.length,r=ro(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||$u,r[a])}function B1(i,t,e){let n=this.cache,s=t.length,r=ro(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ju,r[a])}function z1(i,t,e){let n=this.cache,s=t.length,r=ro(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Zu,r[a])}function H1(i){switch(i){case 5126:return b1;case 35664:return S1;case 35665:return w1;case 35666:return E1;case 35674:return T1;case 35675:return A1;case 35676:return R1;case 5124:case 35670:return C1;case 35667:case 35671:return P1;case 35668:case 35672:return I1;case 35669:case 35673:return L1;case 5125:return D1;case 36294:return U1;case 36295:return N1;case 36296:return O1;case 35678:case 36198:case 36298:case 36306:case 35682:return F1;case 35679:case 36299:case 36307:return k1;case 35680:case 36300:case 36308:case 36293:return B1;case 36289:case 36303:case 36311:case 36292:return z1}}var jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=M1(e.type)}},Qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H1(e.type)}},tl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},jo=/(\w+)(\])?(\[|\.)?/g;function iu(i,t){i.seq.push(t),i.map[t.id]=t}function V1(i,t,e){let n=i.name,s=n.length;for(jo.lastIndex=0;;){let r=jo.exec(n),a=jo.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){iu(e,l===void 0?new jc(o,i,t):new Qc(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new tl(o),iu(e,f)),e=f}}}var gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);V1(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function su(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var G1=37297,W1=0;function X1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var ru=new Gt;function q1(i){Jt._getMatrix(ru,Jt.workingColorSpace,i);let t=`mat3( ${ru.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case so:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function au(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+X1(i.getShaderSource(t),a)}else return s}function Y1(i,t){let e=q1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Z1(i,t){let e;switch(t){case rf:e="Linear";break;case af:e="Reinhard";break;case of:e="Cineon";break;case Ul:e="ACESFilmic";break;case lf:e="AgX";break;case hf:e="Neutral";break;case cf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qr=new I;function $1(){Jt.getLuminanceCoefficients(Qr);let i=Qr.x.toFixed(4),t=Qr.y.toFixed(4),e=Qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)}function K1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function j1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Qs(i){return i!==""}function ou(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Q1=/^[ \t]*#include +<([\w\d./]+)>/gm;function el(i){return i.replace(Q1,eg)}var tg=new Map;function eg(i,t){let e=Wt[t];if(e===void 0){let n=tg.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return el(e)}var ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lu(i){return i.replace(ng,ig)}function ig(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function sg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Pu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ll?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===kn&&(t="SHADOWMAP_TYPE_VSM"),t}function rg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xs:case vs:t="ENVMAP_TYPE_CUBE";break;case io:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ag(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case vs:t="ENVMAP_MODE_REFRACTION";break}return t}function og(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Dl:t="ENVMAP_BLENDING_MULTIPLY";break;case nf:t="ENVMAP_BLENDING_MIX";break;case sf:t="ENVMAP_BLENDING_ADD";break}return t}function cg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function lg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=sg(e),l=rg(e),h=ag(e),f=og(e),d=cg(e),u=J1(e),m=K1(r),_=s.createProgram(),g,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Qs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Qs).join(`
`),p.length>0&&(p+=`
`)):(g=[hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),p=[hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?Wt.tonemapping_pars_fragment:"",e.toneMapping!==hi?Z1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Y1("linearToOutputTexel",e.outputColorSpace),$1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qs).join(`
`)),a=el(a),a=ou(a,e),a=cu(a,e),o=el(o),o=ou(o,e),o=cu(o,e),a=lu(a),o=lu(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=S+g+a,v=S+p+o,L=su(s,s.VERTEX_SHADER,M),A=su(s,s.FRAGMENT_SHADER,v);s.attachShader(_,L),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(U){if(i.debug.checkShaderErrors){let K=s.getProgramInfoLog(_).trim(),$=s.getShaderInfoLog(L).trim(),Q=s.getShaderInfoLog(A).trim(),at=!0,et=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(at=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,L,A);else{let ot=au(s,L,"vertex"),j=au(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+K+`
`+ot+`
`+j)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):($===""||Q==="")&&(et=!1);et&&(U.diagnostics={runnable:at,programLog:K,vertexShader:{log:$,prefix:g},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(L),s.deleteShader(A),D=new gs(s,_),E=j1(s,_)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,G1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=W1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=A,this}var hg=0,nl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new il(t),e.set(t,n)),n}},il=class{constructor(t){this.id=hg++,this.code=t,this.usedTimes=0}};function ug(i,t,e,n,s,r,a){let o=new wa,c=new nl,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function g(E,b,U,K,$){let Q=K.fog,at=$.geometry,et=E.isMeshStandardMaterial?K.environment:null,ot=(E.isMeshStandardMaterial?e:t).get(E.envMap||et),j=ot&&ot.mapping===io?ot.image.height:null,xt=m[E.type];E.precision!==null&&(u=s.getMaxPrecision(E.precision),u!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",u,"instead."));let Mt=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,bt=Mt!==void 0?Mt.length:0,zt=0;at.morphAttributes.position!==void 0&&(zt=1),at.morphAttributes.normal!==void 0&&(zt=2),at.morphAttributes.color!==void 0&&(zt=3);let Qt,nt,ct,wt;if(xt){let Yt=wn[xt];Qt=Yt.vertexShader,nt=Yt.fragmentShader}else Qt=E.vertexShader,nt=E.fragmentShader,c.update(E),ct=c.getVertexShaderID(E),wt=c.getFragmentShaderID(E);let pt=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),Ft=$.isInstancedMesh===!0,Nt=$.isBatchedMesh===!0,he=!!E.map,qt=!!E.matcap,ue=!!ot,B=!!E.aoMap,C=!!E.lightMap,T=!!E.bumpMap,F=!!E.normalMap,N=!!E.displacementMap,W=!!E.emissiveMap,G=!!E.metalnessMap,y=!!E.roughnessMap,x=E.anisotropy>0,P=E.clearcoat>0,H=E.dispersion>0,V=E.iridescence>0,q=E.sheen>0,it=E.transmission>0,st=x&&!!E.anisotropyMap,dt=P&&!!E.clearcoatMap,Dt=P&&!!E.clearcoatNormalMap,rt=P&&!!E.clearcoatRoughnessMap,vt=V&&!!E.iridescenceMap,Et=V&&!!E.iridescenceThicknessMap,Ut=q&&!!E.sheenColorMap,lt=q&&!!E.sheenRoughnessMap,Ct=!!E.specularMap,Ht=!!E.specularColorMap,re=!!E.specularIntensityMap,O=it&&!!E.transmissionMap,X=it&&!!E.thicknessMap,Y=!!E.gradientMap,tt=!!E.alphaMap,mt=E.alphaTest>0,gt=!!E.alphaHash,St=!!E.extensions,Kt=hi;E.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Kt=i.toneMapping);let xe={shaderID:xt,shaderType:E.type,shaderName:E.name,vertexShader:Qt,fragmentShader:nt,defines:E.defines,customVertexShaderID:ct,customFragmentShaderID:wt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:u,batching:Nt,batchingColor:Nt&&$._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&$.instanceColor!==null,instancingMorph:Ft&&$.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Rs,alphaToCoverage:!!E.alphaToCoverage,map:he,matcap:qt,envMap:ue,envMapMode:ue&&ot.mapping,envMapCubeUVHeight:j,aoMap:B,lightMap:C,bumpMap:T,normalMap:F,displacementMap:d&&N,emissiveMap:W,normalMapObjectSpace:F&&E.normalMapType===pf,normalMapTangentSpace:F&&E.normalMapType===Vl,metalnessMap:G,roughnessMap:y,anisotropy:x,anisotropyMap:st,clearcoat:P,clearcoatMap:dt,clearcoatNormalMap:Dt,clearcoatRoughnessMap:rt,dispersion:H,iridescence:V,iridescenceMap:vt,iridescenceThicknessMap:Et,sheen:q,sheenColorMap:Ut,sheenRoughnessMap:lt,specularMap:Ct,specularColorMap:Ht,specularIntensityMap:re,transmission:it,transmissionMap:O,thicknessMap:X,gradientMap:Y,opaque:E.transparent===!1&&E.blending===ds&&E.alphaToCoverage===!1,alphaMap:tt,alphaTest:mt,alphaHash:gt,combine:E.combine,mapUv:he&&_(E.map.channel),aoMapUv:B&&_(E.aoMap.channel),lightMapUv:C&&_(E.lightMap.channel),bumpMapUv:T&&_(E.bumpMap.channel),normalMapUv:F&&_(E.normalMap.channel),displacementMapUv:N&&_(E.displacementMap.channel),emissiveMapUv:W&&_(E.emissiveMap.channel),metalnessMapUv:G&&_(E.metalnessMap.channel),roughnessMapUv:y&&_(E.roughnessMap.channel),anisotropyMapUv:st&&_(E.anisotropyMap.channel),clearcoatMapUv:dt&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:lt&&_(E.sheenRoughnessMap.channel),specularMapUv:Ct&&_(E.specularMap.channel),specularColorMapUv:Ht&&_(E.specularColorMap.channel),specularIntensityMapUv:re&&_(E.specularIntensityMap.channel),transmissionMapUv:O&&_(E.transmissionMap.channel),thicknessMapUv:X&&_(E.thicknessMap.channel),alphaMapUv:tt&&_(E.alphaMap.channel),vertexTangents:!!at.attributes.tangent&&(F||x),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!at.attributes.uv&&(he||tt),fog:!!Q,useFog:E.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:It,skinning:$.isSkinnedMesh===!0,morphTargets:at.morphAttributes.position!==void 0,morphNormals:at.morphAttributes.normal!==void 0,morphColors:at.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:zt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Kt,decodeVideoTexture:he&&E.map.isVideoTexture===!0&&Jt.getTransfer(E.map.colorSpace)===ae,decodeVideoTextureEmissive:W&&E.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(E.emissiveMap.colorSpace)===ae,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ke,flipSided:E.side===Xe,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:St&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&E.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe}function p(E){let b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(let U in E.defines)b.push(U),b.push(E.defines[U]);return E.isRawShaderMaterial===!1&&(S(b,E),M(b,E),b.push(i.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function S(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function M(E,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),E.push(o.mask)}function v(E){let b=m[E.type],U;if(b){let K=wn[b];U=ep.clone(K.uniforms)}else U=E.uniforms;return U}function L(E,b){let U;for(let K=0,$=h.length;K<$;K++){let Q=h[K];if(Q.cacheKey===b){U=Q,++U.usedTimes;break}}return U===void 0&&(U=new lg(i,b,E,r),h.push(U)),U}function A(E){if(--E.usedTimes===0){let b=h.indexOf(E);h[b]=h[h.length-1],h.pop(),E.destroy()}}function R(E){c.remove(E)}function D(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:L,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:D}}function dg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function fg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function uu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function du(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,d,u,m,_,g){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:m,renderOrder:f.renderOrder,z:_,group:g},i[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=_,p.group=g),t++,p}function o(f,d,u,m,_,g){let p=a(f,d,u,m,_,g);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function c(f,d,u,m,_,g){let p=a(f,d,u,m,_,g);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function l(f,d){e.length>1&&e.sort(f||fg),n.length>1&&n.sort(d||uu),s.length>1&&s.sort(d||uu)}function h(){for(let f=t,d=i.length;f<d;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function pg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new du,i.set(n,[a])):s>=r.length?(a=new du,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function mg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new kt};break;case"SpotLight":e={position:new I,direction:new I,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function gg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var _g=0;function xg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function vg(i){let t=new mg,e=gg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new de,a=new de;function o(l){let h=0,f=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let u=0,m=0,_=0,g=0,p=0,S=0,M=0,v=0,L=0,A=0,R=0;l.sort(xg);for(let E=0,b=l.length;E<b;E++){let U=l[E],K=U.color,$=U.intensity,Q=U.distance,at=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=K.r*$,f+=K.g*$,d+=K.b*$;else if(U.isLightProbe){for(let et=0;et<9;et++)n.probe[et].addScaledVector(U.sh.coefficients[et],$);R++}else if(U.isDirectionalLight){let et=t.get(U);if(et.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ot=U.shadow,j=e.get(U);j.shadowIntensity=ot.intensity,j.shadowBias=ot.bias,j.shadowNormalBias=ot.normalBias,j.shadowRadius=ot.radius,j.shadowMapSize=ot.mapSize,n.directionalShadow[u]=j,n.directionalShadowMap[u]=at,n.directionalShadowMatrix[u]=U.shadow.matrix,S++}n.directional[u]=et,u++}else if(U.isSpotLight){let et=t.get(U);et.position.setFromMatrixPosition(U.matrixWorld),et.color.copy(K).multiplyScalar($),et.distance=Q,et.coneCos=Math.cos(U.angle),et.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),et.decay=U.decay,n.spot[_]=et;let ot=U.shadow;if(U.map&&(n.spotLightMap[L]=U.map,L++,ot.updateMatrices(U),U.castShadow&&A++),n.spotLightMatrix[_]=ot.matrix,U.castShadow){let j=e.get(U);j.shadowIntensity=ot.intensity,j.shadowBias=ot.bias,j.shadowNormalBias=ot.normalBias,j.shadowRadius=ot.radius,j.shadowMapSize=ot.mapSize,n.spotShadow[_]=j,n.spotShadowMap[_]=at,v++}_++}else if(U.isRectAreaLight){let et=t.get(U);et.color.copy(K).multiplyScalar($),et.halfWidth.set(U.width*.5,0,0),et.halfHeight.set(0,U.height*.5,0),n.rectArea[g]=et,g++}else if(U.isPointLight){let et=t.get(U);if(et.color.copy(U.color).multiplyScalar(U.intensity),et.distance=U.distance,et.decay=U.decay,U.castShadow){let ot=U.shadow,j=e.get(U);j.shadowIntensity=ot.intensity,j.shadowBias=ot.bias,j.shadowNormalBias=ot.normalBias,j.shadowRadius=ot.radius,j.shadowMapSize=ot.mapSize,j.shadowCameraNear=ot.camera.near,j.shadowCameraFar=ot.camera.far,n.pointShadow[m]=j,n.pointShadowMap[m]=at,n.pointShadowMatrix[m]=U.shadow.matrix,M++}n.point[m]=et,m++}else if(U.isHemisphereLight){let et=t.get(U);et.skyColor.copy(U.color).multiplyScalar($),et.groundColor.copy(U.groundColor).multiplyScalar($),n.hemi[p]=et,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let D=n.hash;(D.directionalLength!==u||D.pointLength!==m||D.spotLength!==_||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==S||D.numPointShadows!==M||D.numSpotShadows!==v||D.numSpotMaps!==L||D.numLightProbes!==R)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+L-A,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,D.directionalLength=u,D.pointLength=m,D.spotLength=_,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=S,D.numPointShadows=M,D.numSpotShadows=v,D.numSpotMaps=L,D.numLightProbes=R,n.version=_g++)}function c(l,h){let f=0,d=0,u=0,m=0,_=0,g=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){let M=l[p];if(M.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(M.isSpotLight){let v=n.spot[u];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(M.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:o,setupView:c,state:n}}function fu(i){let t=new vg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function yg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new fu(i),t.set(s,[o])):r>=a.length?(o=new fu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var sl=class extends Rn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rl=class extends Rn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bg=`uniform sampler2D shadow_pass;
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
}`;function Sg(i,t,e){let n=new ar,s=new ut,r=new ut,a=new Me,o=new sl({depthPacking:ff}),c=new rl,l={},h=e.maxTextureSize,f={[ui]:Xe,[Xe]:ui,[ke]:ke},d=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Mg,fragmentShader:bg}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new ye;m.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Zt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pu;let p=this.type;this.render=function(A,R,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let E=i.getRenderTarget(),b=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),K=i.state;K.setBlending(li),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let $=p!==kn&&this.type===kn,Q=p===kn&&this.type!==kn;for(let at=0,et=A.length;at<et;at++){let ot=A[at],j=ot.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let xt=j.getFrameExtents();if(s.multiply(xt),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/xt.x),s.x=r.x*xt.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/xt.y),s.y=r.y*xt.y,j.mapSize.y=r.y)),j.map===null||$===!0||Q===!0){let bt=this.type!==kn?{minFilter:je,magFilter:je}:{};j.map!==null&&j.map.dispose(),j.map=new Wn(s.x,s.y,bt),j.map.texture.name=ot.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let Mt=j.getViewportCount();for(let bt=0;bt<Mt;bt++){let zt=j.getViewport(bt);a.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),K.viewport(a),j.updateMatrices(ot,bt),n=j.getFrustum(),v(R,D,j.camera,ot,this.type)}j.isPointLightShadow!==!0&&this.type===kn&&S(j,D),j.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(E,b,U)};function S(A,R){let D=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Wn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,D,d,_,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,D,u,_,null)}function M(A,R,D,E){let b=null,U=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)b=U;else if(b=D.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let K=b.uuid,$=R.uuid,Q=l[K];Q===void 0&&(Q={},l[K]=Q);let at=Q[$];at===void 0&&(at=b.clone(),Q[$]=at,R.addEventListener("dispose",L)),b=at}if(b.visible=R.visible,b.wireframe=R.wireframe,E===kn?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:f[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let K=i.properties.get(b);K.light=D}return b}function v(A,R,D,E,b){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===kn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);let $=t.update(A),Q=A.material;if(Array.isArray(Q)){let at=$.groups;for(let et=0,ot=at.length;et<ot;et++){let j=at[et],xt=Q[j.materialIndex];if(xt&&xt.visible){let Mt=M(A,xt,E,b);A.onBeforeShadow(i,A,R,D,$,Mt,j),i.renderBufferDirect(D,null,$,Mt,A,j),A.onAfterShadow(i,A,R,D,$,Mt,j)}}}else if(Q.visible){let at=M(A,Q,E,b);A.onBeforeShadow(i,A,R,D,$,at,null),i.renderBufferDirect(D,null,$,at,A,null),A.onAfterShadow(i,A,R,D,$,at,null)}}let K=A.children;for(let $=0,Q=K.length;$<Q;$++)v(K[$],R,D,E,b)}function L(A){A.target.removeEventListener("dispose",L);for(let D in l){let E=l[D],b=A.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}var wg={[cc]:lc,[hc]:fc,[uc]:pc,[_s]:dc,[lc]:cc,[fc]:hc,[pc]:uc,[dc]:_s};function Eg(i,t){function e(){let O=!1,X=new Me,Y=null,tt=new Me(0,0,0,0);return{setMask:function(mt){Y!==mt&&!O&&(i.colorMask(mt,mt,mt,mt),Y=mt)},setLocked:function(mt){O=mt},setClear:function(mt,gt,St,Kt,xe){xe===!0&&(mt*=Kt,gt*=Kt,St*=Kt),X.set(mt,gt,St,Kt),tt.equals(X)===!1&&(i.clearColor(mt,gt,St,Kt),tt.copy(X))},reset:function(){O=!1,Y=null,tt.set(-1,0,0,0)}}}function n(){let O=!1,X=!1,Y=null,tt=null,mt=null;return{setReversed:function(gt){if(X!==gt){let St=t.get("EXT_clip_control");X?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT);let Kt=mt;mt=null,this.setClear(Kt)}X=gt},getReversed:function(){return X},setTest:function(gt){gt?pt(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(gt){Y!==gt&&!O&&(i.depthMask(gt),Y=gt)},setFunc:function(gt){if(X&&(gt=wg[gt]),tt!==gt){switch(gt){case cc:i.depthFunc(i.NEVER);break;case lc:i.depthFunc(i.ALWAYS);break;case hc:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case uc:i.depthFunc(i.EQUAL);break;case dc:i.depthFunc(i.GEQUAL);break;case fc:i.depthFunc(i.GREATER);break;case pc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=gt}},setLocked:function(gt){O=gt},setClear:function(gt){mt!==gt&&(X&&(gt=1-gt),i.clearDepth(gt),mt=gt)},reset:function(){O=!1,Y=null,tt=null,mt=null,X=!1}}}function s(){let O=!1,X=null,Y=null,tt=null,mt=null,gt=null,St=null,Kt=null,xe=null;return{setTest:function(Yt){O||(Yt?pt(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(Yt){X!==Yt&&!O&&(i.stencilMask(Yt),X=Yt)},setFunc:function(Yt,on,In){(Y!==Yt||tt!==on||mt!==In)&&(i.stencilFunc(Yt,on,In),Y=Yt,tt=on,mt=In)},setOp:function(Yt,on,In){(gt!==Yt||St!==on||Kt!==In)&&(i.stencilOp(Yt,on,In),gt=Yt,St=on,Kt=In)},setLocked:function(Yt){O=Yt},setClear:function(Yt){xe!==Yt&&(i.clearStencil(Yt),xe=Yt)},reset:function(){O=!1,X=null,Y=null,tt=null,mt=null,gt=null,St=null,Kt=null,xe=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,u=[],m=null,_=!1,g=null,p=null,S=null,M=null,v=null,L=null,A=null,R=new kt(0,0,0),D=0,E=!1,b=null,U=null,K=null,$=null,Q=null,at=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),et=!1,ot=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(j)[1]),et=ot>=1):j.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),et=ot>=2);let xt=null,Mt={},bt=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),Qt=new Me().fromArray(bt),nt=new Me().fromArray(zt);function ct(O,X,Y,tt){let mt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(O,gt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let St=0;St<Y;St++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(X+St,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return gt}let wt={};wt[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(_s),T(!1),F(gh),pt(i.CULL_FACE),B(li);function pt(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function It(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Ft(O,X){return f[O]!==X?(i.bindFramebuffer(O,X),f[O]=X,O===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=X),O===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=X),!0):!1}function Nt(O,X){let Y=u,tt=!1;if(O){Y=d.get(X),Y===void 0&&(Y=[],d.set(X,Y));let mt=O.textures;if(Y.length!==mt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,St=mt.length;gt<St;gt++)Y[gt]=i.COLOR_ATTACHMENT0+gt;Y.length=mt.length,tt=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,tt=!0);tt&&i.drawBuffers(Y)}function he(O){return m!==O?(i.useProgram(O),m=O,!0):!1}let qt={[Ti]:i.FUNC_ADD,[Bd]:i.FUNC_SUBTRACT,[zd]:i.FUNC_REVERSE_SUBTRACT};qt[Hd]=i.MIN,qt[Vd]=i.MAX;let ue={[Gd]:i.ZERO,[Wd]:i.ONE,[Xd]:i.SRC_COLOR,[ac]:i.SRC_ALPHA,[Kd]:i.SRC_ALPHA_SATURATE,[$d]:i.DST_COLOR,[Yd]:i.DST_ALPHA,[qd]:i.ONE_MINUS_SRC_COLOR,[oc]:i.ONE_MINUS_SRC_ALPHA,[Jd]:i.ONE_MINUS_DST_COLOR,[Zd]:i.ONE_MINUS_DST_ALPHA,[jd]:i.CONSTANT_COLOR,[Qd]:i.ONE_MINUS_CONSTANT_COLOR,[tf]:i.CONSTANT_ALPHA,[ef]:i.ONE_MINUS_CONSTANT_ALPHA};function B(O,X,Y,tt,mt,gt,St,Kt,xe,Yt){if(O===li){_===!0&&(It(i.BLEND),_=!1);return}if(_===!1&&(pt(i.BLEND),_=!0),O!==kd){if(O!==g||Yt!==E){if((p!==Ti||v!==Ti)&&(i.blendEquation(i.FUNC_ADD),p=Ti,v=Ti),Yt)switch(O){case ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xa:i.blendFunc(i.ONE,i.ONE);break;case _h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case _h:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}S=null,M=null,L=null,A=null,R.set(0,0,0),D=0,g=O,E=Yt}return}mt=mt||X,gt=gt||Y,St=St||tt,(X!==p||mt!==v)&&(i.blendEquationSeparate(qt[X],qt[mt]),p=X,v=mt),(Y!==S||tt!==M||gt!==L||St!==A)&&(i.blendFuncSeparate(ue[Y],ue[tt],ue[gt],ue[St]),S=Y,M=tt,L=gt,A=St),(Kt.equals(R)===!1||xe!==D)&&(i.blendColor(Kt.r,Kt.g,Kt.b,xe),R.copy(Kt),D=xe),g=O,E=!1}function C(O,X){O.side===ke?It(i.CULL_FACE):pt(i.CULL_FACE);let Y=O.side===Xe;X&&(Y=!Y),T(Y),O.blending===ds&&O.transparent===!1?B(li):B(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let tt=O.stencilWrite;o.setTest(tt),tt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),W(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function T(O){b!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),b=O)}function F(O){O!==Od?(pt(i.CULL_FACE),O!==U&&(O===gh?i.cullFace(i.BACK):O===Fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),U=O}function N(O){O!==K&&(et&&i.lineWidth(O),K=O)}function W(O,X,Y){O?(pt(i.POLYGON_OFFSET_FILL),($!==X||Q!==Y)&&(i.polygonOffset(X,Y),$=X,Q=Y)):It(i.POLYGON_OFFSET_FILL)}function G(O){O?pt(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function y(O){O===void 0&&(O=i.TEXTURE0+at-1),xt!==O&&(i.activeTexture(O),xt=O)}function x(O,X,Y){Y===void 0&&(xt===null?Y=i.TEXTURE0+at-1:Y=xt);let tt=Mt[Y];tt===void 0&&(tt={type:void 0,texture:void 0},Mt[Y]=tt),(tt.type!==O||tt.texture!==X)&&(xt!==Y&&(i.activeTexture(Y),xt=Y),i.bindTexture(O,X||wt[O]),tt.type=O,tt.texture=X)}function P(){let O=Mt[xt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function H(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function V(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function dt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Dt(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Et(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ut(O){Qt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Qt.copy(O))}function lt(O){nt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),nt.copy(O))}function Ct(O,X){let Y=l.get(X);Y===void 0&&(Y=new WeakMap,l.set(X,Y));let tt=Y.get(O);tt===void 0&&(tt=i.getUniformBlockIndex(X,O.name),Y.set(O,tt))}function Ht(O,X){let tt=l.get(X).get(O);c.get(X)!==tt&&(i.uniformBlockBinding(X,tt,O.__bindingPointIndex),c.set(X,tt))}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},xt=null,Mt={},f={},d=new WeakMap,u=[],m=null,_=!1,g=null,p=null,S=null,M=null,v=null,L=null,A=null,R=new kt(0,0,0),D=0,E=!1,b=null,U=null,K=null,$=null,Q=null,Qt.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:It,bindFramebuffer:Ft,drawBuffers:Nt,useProgram:he,setBlending:B,setMaterial:C,setFlipSided:T,setCullFace:F,setLineWidth:N,setPolygonOffset:W,setScissorTest:G,activeTexture:y,bindTexture:x,unbindTexture:P,compressedTexImage2D:H,compressedTexImage3D:V,texImage2D:vt,texImage3D:Et,updateUBOMapping:Ct,uniformBlockBinding:Ht,texStorage2D:Dt,texStorage3D:rt,texSubImage2D:q,texSubImage3D:it,compressedTexSubImage2D:st,compressedTexSubImage3D:dt,scissor:Ut,viewport:lt,reset:re}}function pu(i,t,e,n){let s=Tg(n);switch(e){case Nu:return i*t;case Fu:return i*t;case ku:return i*t*2;case kl:return i*t/s.components*s.byteLength;case Bl:return i*t/s.components*s.byteLength;case Bu:return i*t*2/s.components*s.byteLength;case zl:return i*t*2/s.components*s.byteLength;case Ou:return i*t*3/s.components*s.byteLength;case pn:return i*t*4/s.components*s.byteLength;case Hl:return i*t*4/s.components*s.byteLength;case fa:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yc:case bc:return Math.max(i,16)*Math.max(t,8)/4;case vc:case Mc:return Math.max(i,8)*Math.max(t,8)/2;case Sc:case wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case kc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _a:case zc:case Hc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zu:case Vc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Gc:case Wc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tg(i){switch(i){case Vn:case Lu:return{byteLength:1,components:1};case sr:case Du:case xr:return{byteLength:2,components:1};case Ol:case Fl:return{byteLength:2,components:4};case Ii:case Nl:case Tn:return{byteLength:4,components:1};case Uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ag(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(y,x){return u?new OffscreenCanvas(y,x):Ma("canvas")}function _(y,x,P){let H=1,V=G(y);if((V.width>P||V.height>P)&&(H=P/Math.max(V.width,V.height)),H<1)if(typeof HTMLImageElement!="undefined"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&y instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&y instanceof ImageBitmap||typeof VideoFrame!="undefined"&&y instanceof VideoFrame){let q=Math.floor(H*V.width),it=Math.floor(H*V.height);f===void 0&&(f=m(q,it));let st=x?m(q,it):f;return st.width=q,st.height=it,st.getContext("2d").drawImage(y,0,0,q,it),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+q+"x"+it+")."),st}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),y;return y}function g(y){return y.generateMipmaps}function p(y){i.generateMipmap(y)}function S(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(y,x,P,H,V=!1){if(y!==null){if(i[y]!==void 0)return i[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let q=x;if(x===i.RED&&(P===i.FLOAT&&(q=i.R32F),P===i.HALF_FLOAT&&(q=i.R16F),P===i.UNSIGNED_BYTE&&(q=i.R8)),x===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(q=i.R8UI),P===i.UNSIGNED_SHORT&&(q=i.R16UI),P===i.UNSIGNED_INT&&(q=i.R32UI),P===i.BYTE&&(q=i.R8I),P===i.SHORT&&(q=i.R16I),P===i.INT&&(q=i.R32I)),x===i.RG&&(P===i.FLOAT&&(q=i.RG32F),P===i.HALF_FLOAT&&(q=i.RG16F),P===i.UNSIGNED_BYTE&&(q=i.RG8)),x===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(q=i.RG8UI),P===i.UNSIGNED_SHORT&&(q=i.RG16UI),P===i.UNSIGNED_INT&&(q=i.RG32UI),P===i.BYTE&&(q=i.RG8I),P===i.SHORT&&(q=i.RG16I),P===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(q=i.RGB8UI),P===i.UNSIGNED_SHORT&&(q=i.RGB16UI),P===i.UNSIGNED_INT&&(q=i.RGB32UI),P===i.BYTE&&(q=i.RGB8I),P===i.SHORT&&(q=i.RGB16I),P===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),P===i.UNSIGNED_INT&&(q=i.RGBA32UI),P===i.BYTE&&(q=i.RGBA8I),P===i.SHORT&&(q=i.RGBA16I),P===i.INT&&(q=i.RGBA32I)),x===i.RGB&&P===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),x===i.RGBA){let it=V?so:Jt.getTransfer(H);P===i.FLOAT&&(q=i.RGBA32F),P===i.HALF_FLOAT&&(q=i.RGBA16F),P===i.UNSIGNED_BYTE&&(q=it===ae?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function v(y,x){let P;return y?x===null||x===Ii||x===ys?P=i.DEPTH24_STENCIL8:x===Tn?P=i.DEPTH32F_STENCIL8:x===sr&&(P=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ii||x===ys?P=i.DEPTH_COMPONENT24:x===Tn?P=i.DEPTH_COMPONENT32F:x===sr&&(P=i.DEPTH_COMPONENT16),P}function L(y,x){return g(y)===!0||y.isFramebufferTexture&&y.minFilter!==je&&y.minFilter!==En?Math.log2(Math.max(x.width,x.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?x.mipmaps.length:1}function A(y){let x=y.target;x.removeEventListener("dispose",A),D(x),x.isVideoTexture&&h.delete(x)}function R(y){let x=y.target;x.removeEventListener("dispose",R),b(x)}function D(y){let x=n.get(y);if(x.__webglInit===void 0)return;let P=y.source,H=d.get(P);if(H){let V=H[x.__cacheKey];V.usedTimes--,V.usedTimes===0&&E(y),Object.keys(H).length===0&&d.delete(P)}n.remove(y)}function E(y){let x=n.get(y);i.deleteTexture(x.__webglTexture);let P=y.source,H=d.get(P);delete H[x.__cacheKey],a.memory.textures--}function b(y){let x=n.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),n.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(x.__webglFramebuffer[H]))for(let V=0;V<x.__webglFramebuffer[H].length;V++)i.deleteFramebuffer(x.__webglFramebuffer[H][V]);else i.deleteFramebuffer(x.__webglFramebuffer[H]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[H])}else{if(Array.isArray(x.__webglFramebuffer))for(let H=0;H<x.__webglFramebuffer.length;H++)i.deleteFramebuffer(x.__webglFramebuffer[H]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let H=0;H<x.__webglColorRenderbuffer.length;H++)x.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[H]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let P=y.textures;for(let H=0,V=P.length;H<V;H++){let q=n.get(P[H]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(P[H])}n.remove(y)}let U=0;function K(){U=0}function $(){let y=U;return y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),U+=1,y}function Q(y){let x=[];return x.push(y.wrapS),x.push(y.wrapT),x.push(y.wrapR||0),x.push(y.magFilter),x.push(y.minFilter),x.push(y.anisotropy),x.push(y.internalFormat),x.push(y.format),x.push(y.type),x.push(y.generateMipmaps),x.push(y.premultiplyAlpha),x.push(y.flipY),x.push(y.unpackAlignment),x.push(y.colorSpace),x.join()}function at(y,x){let P=n.get(y);if(y.isVideoTexture&&N(y),y.isRenderTargetTexture===!1&&y.version>0&&P.__version!==y.version){let H=y.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(P,y,x);return}}e.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+x)}function et(y,x){let P=n.get(y);if(y.version>0&&P.__version!==y.version){nt(P,y,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+x)}function ot(y,x){let P=n.get(y);if(y.version>0&&P.__version!==y.version){nt(P,y,x);return}e.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+x)}function j(y,x){let P=n.get(y);if(y.version>0&&P.__version!==y.version){ct(P,y,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+x)}let xt={[_c]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[xc]:i.MIRRORED_REPEAT},Mt={[je]:i.NEAREST,[uf]:i.NEAREST_MIPMAP_NEAREST,[Dr]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[Eo]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},bt={[mf]:i.NEVER,[Mf]:i.ALWAYS,[gf]:i.LESS,[Hu]:i.LEQUAL,[_f]:i.EQUAL,[yf]:i.GEQUAL,[xf]:i.GREATER,[vf]:i.NOTEQUAL};function zt(y,x){if(x.type===Tn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===En||x.magFilter===Eo||x.magFilter===Dr||x.magFilter===Ci||x.minFilter===En||x.minFilter===Eo||x.minFilter===Dr||x.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,xt[x.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,xt[x.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,xt[x.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,Mt[x.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,Mt[x.minFilter]),x.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,bt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===je||x.minFilter!==Dr&&x.minFilter!==Ci||x.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let P=t.get("EXT_texture_filter_anisotropic");i.texParameterf(y,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Qt(y,x){let P=!1;y.__webglInit===void 0&&(y.__webglInit=!0,x.addEventListener("dispose",A));let H=x.source,V=d.get(H);V===void 0&&(V={},d.set(H,V));let q=Q(x);if(q!==y.__cacheKey){V[q]===void 0&&(V[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,P=!0),V[q].usedTimes++;let it=V[y.__cacheKey];it!==void 0&&(V[y.__cacheKey].usedTimes--,it.usedTimes===0&&E(x)),y.__cacheKey=q,y.__webglTexture=V[q].texture}return P}function nt(y,x,P){let H=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(H=i.TEXTURE_3D);let V=Qt(y,x),q=x.source;e.bindTexture(H,y.__webglTexture,i.TEXTURE0+P);let it=n.get(q);if(q.version!==it.__version||V===!0){e.activeTexture(i.TEXTURE0+P);let st=Jt.getPrimaries(Jt.workingColorSpace),dt=x.colorSpace===ci?null:Jt.getPrimaries(x.colorSpace),Dt=x.colorSpace===ci||st===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let rt=_(x.image,!1,s.maxTextureSize);rt=W(x,rt);let vt=r.convert(x.format,x.colorSpace),Et=r.convert(x.type),Ut=M(x.internalFormat,vt,Et,x.colorSpace,x.isVideoTexture);zt(H,x);let lt,Ct=x.mipmaps,Ht=x.isVideoTexture!==!0,re=it.__version===void 0||V===!0,O=q.dataReady,X=L(x,rt);if(x.isDepthTexture)Ut=v(x.format===Ms,x.type),re&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,Ut,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Ut,rt.width,rt.height,0,vt,Et,null));else if(x.isDataTexture)if(Ct.length>0){Ht&&re&&e.texStorage2D(i.TEXTURE_2D,X,Ut,Ct[0].width,Ct[0].height);for(let Y=0,tt=Ct.length;Y<tt;Y++)lt=Ct[Y],Ht?O&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,lt.width,lt.height,vt,Et,lt.data):e.texImage2D(i.TEXTURE_2D,Y,Ut,lt.width,lt.height,0,vt,Et,lt.data);x.generateMipmaps=!1}else Ht?(re&&e.texStorage2D(i.TEXTURE_2D,X,Ut,rt.width,rt.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,vt,Et,rt.data)):e.texImage2D(i.TEXTURE_2D,0,Ut,rt.width,rt.height,0,vt,Et,rt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ht&&re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,X,Ut,Ct[0].width,Ct[0].height,rt.depth);for(let Y=0,tt=Ct.length;Y<tt;Y++)if(lt=Ct[Y],x.format!==pn)if(vt!==null)if(Ht){if(O)if(x.layerUpdates.size>0){let mt=pu(lt.width,lt.height,x.format,x.type);for(let gt of x.layerUpdates){let St=lt.data.subarray(gt*mt/lt.data.BYTES_PER_ELEMENT,(gt+1)*mt/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,gt,lt.width,lt.height,1,vt,St)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,lt.width,lt.height,rt.depth,vt,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Ut,lt.width,lt.height,rt.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,lt.width,lt.height,rt.depth,vt,Et,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Ut,lt.width,lt.height,rt.depth,0,vt,Et,lt.data)}else{Ht&&re&&e.texStorage2D(i.TEXTURE_2D,X,Ut,Ct[0].width,Ct[0].height);for(let Y=0,tt=Ct.length;Y<tt;Y++)lt=Ct[Y],x.format!==pn?vt!==null?Ht?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,lt.width,lt.height,vt,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Ut,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?O&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,lt.width,lt.height,vt,Et,lt.data):e.texImage2D(i.TEXTURE_2D,Y,Ut,lt.width,lt.height,0,vt,Et,lt.data)}else if(x.isDataArrayTexture)if(Ht){if(re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,X,Ut,rt.width,rt.height,rt.depth),O)if(x.layerUpdates.size>0){let Y=pu(rt.width,rt.height,x.format,x.type);for(let tt of x.layerUpdates){let mt=rt.data.subarray(tt*Y/rt.data.BYTES_PER_ELEMENT,(tt+1)*Y/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,rt.width,rt.height,1,vt,Et,mt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,vt,Et,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,rt.width,rt.height,rt.depth,0,vt,Et,rt.data);else if(x.isData3DTexture)Ht?(re&&e.texStorage3D(i.TEXTURE_3D,X,Ut,rt.width,rt.height,rt.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,vt,Et,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,rt.width,rt.height,rt.depth,0,vt,Et,rt.data);else if(x.isFramebufferTexture){if(re)if(Ht)e.texStorage2D(i.TEXTURE_2D,X,Ut,rt.width,rt.height);else{let Y=rt.width,tt=rt.height;for(let mt=0;mt<X;mt++)e.texImage2D(i.TEXTURE_2D,mt,Ut,Y,tt,0,vt,Et,null),Y>>=1,tt>>=1}}else if(Ct.length>0){if(Ht&&re){let Y=G(Ct[0]);e.texStorage2D(i.TEXTURE_2D,X,Ut,Y.width,Y.height)}for(let Y=0,tt=Ct.length;Y<tt;Y++)lt=Ct[Y],Ht?O&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,vt,Et,lt):e.texImage2D(i.TEXTURE_2D,Y,Ut,vt,Et,lt);x.generateMipmaps=!1}else if(Ht){if(re){let Y=G(rt);e.texStorage2D(i.TEXTURE_2D,X,Ut,Y.width,Y.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Et,rt)}else e.texImage2D(i.TEXTURE_2D,0,Ut,vt,Et,rt);g(x)&&p(H),it.__version=q.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function ct(y,x,P){if(x.image.length!==6)return;let H=Qt(y,x),V=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+P);let q=n.get(V);if(V.version!==q.__version||H===!0){e.activeTexture(i.TEXTURE0+P);let it=Jt.getPrimaries(Jt.workingColorSpace),st=x.colorSpace===ci?null:Jt.getPrimaries(x.colorSpace),dt=x.colorSpace===ci||it===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Dt=x.isCompressedTexture||x.image[0].isCompressedTexture,rt=x.image[0]&&x.image[0].isDataTexture,vt=[];for(let tt=0;tt<6;tt++)!Dt&&!rt?vt[tt]=_(x.image[tt],!0,s.maxCubemapSize):vt[tt]=rt?x.image[tt].image:x.image[tt],vt[tt]=W(x,vt[tt]);let Et=vt[0],Ut=r.convert(x.format,x.colorSpace),lt=r.convert(x.type),Ct=M(x.internalFormat,Ut,lt,x.colorSpace),Ht=x.isVideoTexture!==!0,re=q.__version===void 0||H===!0,O=V.dataReady,X=L(x,Et);zt(i.TEXTURE_CUBE_MAP,x);let Y;if(Dt){Ht&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,X,Ct,Et.width,Et.height);for(let tt=0;tt<6;tt++){Y=vt[tt].mipmaps;for(let mt=0;mt<Y.length;mt++){let gt=Y[mt];x.format!==pn?Ut!==null?Ht?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt,0,0,gt.width,gt.height,Ut,gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt,Ct,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt,0,0,gt.width,gt.height,Ut,lt,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt,Ct,gt.width,gt.height,0,Ut,lt,gt.data)}}}else{if(Y=x.mipmaps,Ht&&re){Y.length>0&&X++;let tt=G(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,X,Ct,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(rt){Ht?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,vt[tt].width,vt[tt].height,Ut,lt,vt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Ct,vt[tt].width,vt[tt].height,0,Ut,lt,vt[tt].data);for(let mt=0;mt<Y.length;mt++){let St=Y[mt].image[tt].image;Ht?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt+1,0,0,St.width,St.height,Ut,lt,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt+1,Ct,St.width,St.height,0,Ut,lt,St.data)}}else{Ht?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ut,lt,vt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Ct,Ut,lt,vt[tt]);for(let mt=0;mt<Y.length;mt++){let gt=Y[mt];Ht?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt+1,0,0,Ut,lt,gt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt+1,Ct,Ut,lt,gt.image[tt])}}}g(x)&&p(i.TEXTURE_CUBE_MAP),q.__version=V.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function wt(y,x,P,H,V,q){let it=r.convert(P.format,P.colorSpace),st=r.convert(P.type),dt=M(P.internalFormat,it,st,P.colorSpace),Dt=n.get(x),rt=n.get(P);if(rt.__renderTarget=x,!Dt.__hasExternalTextures){let vt=Math.max(1,x.width>>q),Et=Math.max(1,x.height>>q);V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?e.texImage3D(V,q,dt,vt,Et,x.depth,0,it,st,null):e.texImage2D(V,q,dt,vt,Et,0,it,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,y),F(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,V,rt.__webglTexture,0,T(x)):(V===i.TEXTURE_2D||V>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,V,rt.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(y,x,P){if(i.bindRenderbuffer(i.RENDERBUFFER,y),x.depthBuffer){let H=x.depthTexture,V=H&&H.isDepthTexture?H.type:null,q=v(x.stencilBuffer,V),it=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=T(x);F(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,q,x.width,x.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,q,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,y)}else{let H=x.textures;for(let V=0;V<H.length;V++){let q=H[V],it=r.convert(q.format,q.colorSpace),st=r.convert(q.type),dt=M(q.internalFormat,it,st,q.colorSpace),Dt=T(x);P&&F(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,dt,x.width,x.height):F(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,dt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,dt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(y,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,y),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let H=n.get(x.depthTexture);H.__renderTarget=x,(!H.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),at(x.depthTexture,0);let V=H.__webglTexture,q=T(x);if(x.depthTexture.format===fs)F(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0);else if(x.depthTexture.format===Ms)F(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0);else throw new Error("Unknown depthTexture format")}function Ft(y){let x=n.get(y),P=y.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==y.depthTexture){let H=y.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),H){let V=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,H.removeEventListener("dispose",V)};H.addEventListener("dispose",V),x.__depthDisposeCallback=V}x.__boundDepthTexture=H}if(y.depthTexture&&!x.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");It(x.__webglFramebuffer,y)}else if(P){x.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[H]),x.__webglDepthbuffer[H]===void 0)x.__webglDepthbuffer[H]=i.createRenderbuffer(),pt(x.__webglDepthbuffer[H],y,!1);else{let V=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),pt(x.__webglDepthbuffer,y,!1);else{let H=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,V)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(y,x,P){let H=n.get(y);x!==void 0&&wt(H.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&Ft(y)}function he(y){let x=y.texture,P=n.get(y),H=n.get(x);y.addEventListener("dispose",R);let V=y.textures,q=y.isWebGLCubeRenderTarget===!0,it=V.length>1;if(it||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=x.version,a.memory.textures++),q){P.__webglFramebuffer=[];for(let st=0;st<6;st++)if(x.mipmaps&&x.mipmaps.length>0){P.__webglFramebuffer[st]=[];for(let dt=0;dt<x.mipmaps.length;dt++)P.__webglFramebuffer[st][dt]=i.createFramebuffer()}else P.__webglFramebuffer[st]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){P.__webglFramebuffer=[];for(let st=0;st<x.mipmaps.length;st++)P.__webglFramebuffer[st]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if(it)for(let st=0,dt=V.length;st<dt;st++){let Dt=n.get(V[st]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&F(y)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let st=0;st<V.length;st++){let dt=V[st];P.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[st]);let Dt=r.convert(dt.format,dt.colorSpace),rt=r.convert(dt.type),vt=M(dt.internalFormat,Dt,rt,dt.colorSpace,y.isXRRenderTarget===!0),Et=T(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,vt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,P.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(P.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),zt(i.TEXTURE_CUBE_MAP,x);for(let st=0;st<6;st++)if(x.mipmaps&&x.mipmaps.length>0)for(let dt=0;dt<x.mipmaps.length;dt++)wt(P.__webglFramebuffer[st][dt],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,dt);else wt(P.__webglFramebuffer[st],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);g(x)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(it){for(let st=0,dt=V.length;st<dt;st++){let Dt=V[st],rt=n.get(Dt);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),zt(i.TEXTURE_2D,Dt),wt(P.__webglFramebuffer,y,Dt,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,0),g(Dt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(st=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,H.__webglTexture),zt(st,x),x.mipmaps&&x.mipmaps.length>0)for(let dt=0;dt<x.mipmaps.length;dt++)wt(P.__webglFramebuffer[dt],y,x,i.COLOR_ATTACHMENT0,st,dt);else wt(P.__webglFramebuffer,y,x,i.COLOR_ATTACHMENT0,st,0);g(x)&&p(st),e.unbindTexture()}y.depthBuffer&&Ft(y)}function qt(y){let x=y.textures;for(let P=0,H=x.length;P<H;P++){let V=x[P];if(g(V)){let q=S(y),it=n.get(V).__webglTexture;e.bindTexture(q,it),p(q),e.unbindTexture()}}}let ue=[],B=[];function C(y){if(y.samples>0){if(F(y)===!1){let x=y.textures,P=y.width,H=y.height,V=i.COLOR_BUFFER_BIT,q=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=n.get(y),st=x.length>1;if(st)for(let dt=0;dt<x.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let dt=0;dt<x.length;dt++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(V|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(V|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,it.__webglColorRenderbuffer[dt]);let Dt=n.get(x[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,P,H,0,0,P,H,V,i.NEAREST),c===!0&&(ue.length=0,B.length=0,ue.push(i.COLOR_ATTACHMENT0+dt),y.depthBuffer&&y.resolveDepthBuffer===!1&&(ue.push(q),B.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let dt=0;dt<x.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,it.__webglColorRenderbuffer[dt]);let Dt=n.get(x[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&c){let x=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function T(y){return Math.min(s.maxSamples,y.samples)}function F(y){let x=n.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function N(y){let x=a.render.frame;h.get(y)!==x&&(h.set(y,x),y.update())}function W(y,x){let P=y.colorSpace,H=y.format,V=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||P!==Rs&&P!==ci&&(Jt.getTransfer(P)===ae?(H!==pn||V!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),x}function G(y){return typeof HTMLImageElement!="undefined"&&y instanceof HTMLImageElement?(l.width=y.naturalWidth||y.width,l.height=y.naturalHeight||y.height):typeof VideoFrame!="undefined"&&y instanceof VideoFrame?(l.width=y.displayWidth,l.height=y.displayHeight):(l.width=y.width,l.height=y.height),l}this.allocateTextureUnit=$,this.resetTextureUnits=K,this.setTexture2D=at,this.setTexture2DArray=et,this.setTexture3D=ot,this.setTextureCube=j,this.rebindTextures=Nt,this.setupRenderTarget=he,this.updateRenderTargetMipmap=qt,this.updateMultisampleRenderTarget=C,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=F}function Rg(i,t){function e(n,s=ci){let r,a=Jt.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===Ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lu)return i.BYTE;if(n===Du)return i.SHORT;if(n===sr)return i.UNSIGNED_SHORT;if(n===Nl)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===xr)return i.HALF_FLOAT;if(n===Nu)return i.ALPHA;if(n===Ou)return i.RGB;if(n===pn)return i.RGBA;if(n===Fu)return i.LUMINANCE;if(n===ku)return i.LUMINANCE_ALPHA;if(n===fs)return i.DEPTH_COMPONENT;if(n===Ms)return i.DEPTH_STENCIL;if(n===kl)return i.RED;if(n===Bl)return i.RED_INTEGER;if(n===Bu)return i.RG;if(n===zl)return i.RG_INTEGER;if(n===Hl)return i.RGBA_INTEGER;if(n===fa||n===pa||n===ma||n===ga)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vc||n===yc||n===Mc||n===bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sc||n===wc||n===Ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sc||n===wc)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ec)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Uc||n===Nc||n===Oc||n===Fc||n===kc||n===Bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ac)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ic)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_a||n===zc||n===Hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_a)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zu||n===Vc||n===Gc||n===Wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var al=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ee=class extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cg={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;l.inputState.pinching&&d>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ig=`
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

}`,ol=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new qe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Cn({vertexShader:Pg,fragmentShader:Ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cl=class extends Gn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,m=null,_=new ol,g=e.getContextAttributes(),p=null,S=null,M=[],v=[],L=new ut,A=null,R=new Ge;R.viewport=new Me;let D=new Ge;D.viewport=new Me;let E=[R,D],b=new al,U=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let ct=M[nt];return ct===void 0&&(ct=new er,M[nt]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(nt){let ct=M[nt];return ct===void 0&&(ct=new er,M[nt]=ct),ct.getGripSpace()},this.getHand=function(nt){let ct=M[nt];return ct===void 0&&(ct=new er,M[nt]=ct),ct.getHandSpace()};function $(nt){let ct=v.indexOf(nt.inputSource);if(ct===-1)return;let wt=M[ct];wt!==void 0&&(wt.update(nt.inputSource,nt.frame,l||a),wt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function Q(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",at);for(let nt=0;nt<M.length;nt++){let ct=v[nt];ct!==null&&(v[nt]=null,M[nt].disconnect(ct))}U=null,K=null,_.reset(),t.setRenderTarget(p),u=null,d=null,f=null,s=null,S=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(nt){l=nt},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",at),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let ct={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new Wn(u.framebufferWidth,u.framebufferHeight,{format:pn,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ct=null,wt=null,pt=null;g.depth&&(pt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=g.stencil?Ms:fs,wt=g.stencil?ys:Ii);let It={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(It),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Wn(d.textureWidth,d.textureHeight,{format:pn,type:Vn,depthTexture:new Ia(d.textureWidth,d.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Qt.setContext(s),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function at(nt){for(let ct=0;ct<nt.removed.length;ct++){let wt=nt.removed[ct],pt=v.indexOf(wt);pt>=0&&(v[pt]=null,M[pt].disconnect(wt))}for(let ct=0;ct<nt.added.length;ct++){let wt=nt.added[ct],pt=v.indexOf(wt);if(pt===-1){for(let Ft=0;Ft<M.length;Ft++)if(Ft>=v.length){v.push(wt),pt=Ft;break}else if(v[Ft]===null){v[Ft]=wt,pt=Ft;break}if(pt===-1)break}let It=M[pt];It&&It.connect(wt)}}let et=new I,ot=new I;function j(nt,ct,wt){et.setFromMatrixPosition(ct.matrixWorld),ot.setFromMatrixPosition(wt.matrixWorld);let pt=et.distanceTo(ot),It=ct.projectionMatrix.elements,Ft=wt.projectionMatrix.elements,Nt=It[14]/(It[10]-1),he=It[14]/(It[10]+1),qt=(It[9]+1)/It[5],ue=(It[9]-1)/It[5],B=(It[8]-1)/It[0],C=(Ft[8]+1)/Ft[0],T=Nt*B,F=Nt*C,N=pt/(-B+C),W=N*-B;if(ct.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(W),nt.translateZ(N),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),It[10]===-1)nt.projectionMatrix.copy(ct.projectionMatrix),nt.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{let G=Nt+N,y=he+N,x=T-W,P=F+(pt-W),H=qt*he/y*G,V=ue*he/y*G;nt.projectionMatrix.makePerspective(x,P,H,V,G,y),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function xt(nt,ct){ct===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(ct.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let ct=nt.near,wt=nt.far;_.texture!==null&&(_.depthNear>0&&(ct=_.depthNear),_.depthFar>0&&(wt=_.depthFar)),b.near=D.near=R.near=ct,b.far=D.far=R.far=wt,(U!==b.near||K!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),U=b.near,K=b.far),R.layers.mask=nt.layers.mask|2,D.layers.mask=nt.layers.mask|4,b.layers.mask=R.layers.mask|D.layers.mask;let pt=nt.parent,It=b.cameras;xt(b,pt);for(let Ft=0;Ft<It.length;Ft++)xt(It[Ft],pt);It.length===2?j(b,R,D):b.projectionMatrix.copy(R.projectionMatrix),Mt(nt,b,pt)};function Mt(nt,ct,wt){wt===null?nt.matrix.copy(ct.matrixWorld):(nt.matrix.copy(wt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(ct.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(ct.projectionMatrix),nt.projectionMatrixInverse.copy(ct.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=rr*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(nt){c=nt,d!==null&&(d.fixedFoveation=nt),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=nt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let bt=null;function zt(nt,ct){if(h=ct.getViewerPose(l||a),m=ct,h!==null){let wt=h.views;u!==null&&(t.setRenderTargetFramebuffer(S,u.framebuffer),t.setRenderTarget(S));let pt=!1;wt.length!==b.cameras.length&&(b.cameras.length=0,pt=!0);for(let Ft=0;Ft<wt.length;Ft++){let Nt=wt[Ft],he=null;if(u!==null)he=u.getViewport(Nt);else{let ue=f.getViewSubImage(d,Nt);he=ue.viewport,Ft===0&&(t.setRenderTargetTextures(S,ue.colorTexture,d.ignoreDepthValues?void 0:ue.depthStencilTexture),t.setRenderTarget(S))}let qt=E[Ft];qt===void 0&&(qt=new Ge,qt.layers.enable(Ft),qt.viewport=new Me,E[Ft]=qt),qt.matrix.fromArray(Nt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Nt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(he.x,he.y,he.width,he.height),Ft===0&&(b.matrix.copy(qt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),pt===!0&&b.cameras.push(qt)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")){let Ft=f.getDepthInformation(wt[0]);Ft&&Ft.isValid&&Ft.texture&&_.init(t,Ft,s.renderState)}}for(let wt=0;wt<M.length;wt++){let pt=v[wt],It=M[wt];pt!==null&&It!==void 0&&It.update(pt,ct,l||a)}bt&&bt(nt,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),m=null}let Qt=new qu;Qt.setAnimationLoop(zt),this.setAnimationLoop=function(nt){bt=nt},this.dispose=function(){}}},wi=new gn,Lg=new de;function Dg(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Xu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&u(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,S,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Xe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Xe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=t.get(p),M=S.envMap,v=S.envMapRotation;M&&(g.envMap.value=M,wi.copy(v),wi.x*=-1,wi.y*=-1,wi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),g.envMapRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(wi)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,S,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let S=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ug(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,M){let v=M.program;n.uniformBlockBinding(S,v)}function l(S,M){let v=s[S.id];v===void 0&&(m(S),v=h(S),s[S.id]=v,S.addEventListener("dispose",g));let L=M.program;n.updateUBOMapping(S,L);let A=t.render.frame;r[S.id]!==A&&(d(S),r[S.id]=A)}function h(S){let M=f();S.__bindingPointIndex=M;let v=i.createBuffer(),L=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,L,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function f(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let M=s[S.id],v=S.uniforms,L=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,R=v.length;A<R;A++){let D=Array.isArray(v[A])?v[A]:[v[A]];for(let E=0,b=D.length;E<b;E++){let U=D[E];if(u(U,A,E,L)===!0){let K=U.__offset,$=Array.isArray(U.value)?U.value:[U.value],Q=0;for(let at=0;at<$.length;at++){let et=$[at],ot=_(et);typeof et=="number"||typeof et=="boolean"?(U.__data[0]=et,i.bufferSubData(i.UNIFORM_BUFFER,K+Q,U.__data)):et.isMatrix3?(U.__data[0]=et.elements[0],U.__data[1]=et.elements[1],U.__data[2]=et.elements[2],U.__data[3]=0,U.__data[4]=et.elements[3],U.__data[5]=et.elements[4],U.__data[6]=et.elements[5],U.__data[7]=0,U.__data[8]=et.elements[6],U.__data[9]=et.elements[7],U.__data[10]=et.elements[8],U.__data[11]=0):(et.toArray(U.__data,Q),Q+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,K,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,M,v,L){let A=S.value,R=M+"_"+v;if(L[R]===void 0)return typeof A=="number"||typeof A=="boolean"?L[R]=A:L[R]=A.clone(),!0;{let D=L[R];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return L[R]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function m(S){let M=S.uniforms,v=0,L=16;for(let R=0,D=M.length;R<D;R++){let E=Array.isArray(M[R])?M[R]:[M[R]];for(let b=0,U=E.length;b<U;b++){let K=E[b],$=Array.isArray(K.value)?K.value:[K.value];for(let Q=0,at=$.length;Q<at;Q++){let et=$[Q],ot=_(et),j=v%L,xt=j%ot.boundary,Mt=j+xt;v+=xt,Mt!==0&&L-Mt<ot.storage&&(v+=L-Mt),K.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=v,v+=ot.storage}}}let A=v%L;return A>0&&(v+=L-A),S.__size=v,S.__cache={},this}function _(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function g(S){let M=S.target;M.removeEventListener("dispose",g);let v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var La=class{constructor(t={}){let{canvas:e=kf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ve,this.toneMapping=hi,this.toneMappingExposure=1;let v=this,L=!1,A=0,R=0,D=null,E=-1,b=null,U=new Me,K=new Me,$=null,Q=new kt(0),at=0,et=e.width,ot=e.height,j=1,xt=null,Mt=null,bt=new Me(0,0,et,ot),zt=new Me(0,0,et,ot),Qt=!1,nt=new ar,ct=!1,wt=!1,pt=new de,It=new de,Ft=new I,Nt=new Me,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function ue(){return D===null?j:1}let B=n;function C(w,k){return e.getContext(w,k)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Il}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),B===null){let k="webgl2";if(B=C(k,w),B===null)throw C(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let T,F,N,W,G,y,x,P,H,V,q,it,st,dt,Dt,rt,vt,Et,Ut,lt,Ct,Ht,re,O;function X(){T=new J0(B),T.init(),Ht=new Rg(B,T),F=new W0(B,T,t,Ht),N=new Eg(B,T),F.reverseDepthBuffer&&d&&N.buffers.depth.setReversed(!0),W=new Q0(B),G=new dg,y=new Ag(B,T,N,G,F,Ht,W),x=new q0(v),P=new $0(v),H=new ap(B),re=new V0(B,H),V=new K0(B,H,W,re),q=new e1(B,V,H,W),Ut=new t1(B,F,y),rt=new X0(G),it=new ug(v,x,P,T,F,re,rt),st=new Dg(v,G),dt=new pg,Dt=new yg(T),Et=new H0(v,x,P,N,q,u,c),vt=new Sg(v,q,F),O=new Ug(B,W,F,N),lt=new G0(B,T,W),Ct=new j0(B,T,W),W.programs=it.programs,v.capabilities=F,v.extensions=T,v.properties=G,v.renderLists=dt,v.shadowMap=vt,v.state=N,v.info=W}X();let Y=new cl(v,B);this.xr=Y,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=T.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=T.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(w){w!==void 0&&(j=w,this.setSize(et,ot,!1))},this.getSize=function(w){return w.set(et,ot)},this.setSize=function(w,k,Z=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}et=w,ot=k,e.width=Math.floor(w*j),e.height=Math.floor(k*j),Z===!0&&(e.style.width=w+"px",e.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(et*j,ot*j).floor()},this.setDrawingBufferSize=function(w,k,Z){et=w,ot=k,j=Z,e.width=Math.floor(w*Z),e.height=Math.floor(k*Z),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(U)},this.getViewport=function(w){return w.copy(bt)},this.setViewport=function(w,k,Z,J){w.isVector4?bt.set(w.x,w.y,w.z,w.w):bt.set(w,k,Z,J),N.viewport(U.copy(bt).multiplyScalar(j).round())},this.getScissor=function(w){return w.copy(zt)},this.setScissor=function(w,k,Z,J){w.isVector4?zt.set(w.x,w.y,w.z,w.w):zt.set(w,k,Z,J),N.scissor(K.copy(zt).multiplyScalar(j).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(w){N.setScissorTest(Qt=w)},this.setOpaqueSort=function(w){xt=w},this.setTransparentSort=function(w){Mt=w},this.getClearColor=function(w){return w.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor.apply(Et,arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha.apply(Et,arguments)},this.clear=function(w=!0,k=!0,Z=!0){let J=0;if(w){let z=!1;if(D!==null){let ht=D.texture.format;z=ht===Hl||ht===zl||ht===Bl}if(z){let ht=D.texture.type,yt=ht===Vn||ht===Ii||ht===sr||ht===ys||ht===Ol||ht===Fl,Tt=Et.getClearColor(),At=Et.getClearAlpha(),Bt=Tt.r,Vt=Tt.g,Rt=Tt.b;yt?(m[0]=Bt,m[1]=Vt,m[2]=Rt,m[3]=At,B.clearBufferuiv(B.COLOR,0,m)):(_[0]=Bt,_[1]=Vt,_[2]=Rt,_[3]=At,B.clearBufferiv(B.COLOR,0,_))}else J|=B.COLOR_BUFFER_BIT}k&&(J|=B.DEPTH_BUFFER_BIT),Z&&(J|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),dt.dispose(),Dt.dispose(),G.dispose(),x.dispose(),P.dispose(),q.dispose(),re.dispose(),O.dispose(),it.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",ch),Y.removeEventListener("sessionend",lh),xi.stop()};function tt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let w=W.autoReset,k=vt.enabled,Z=vt.autoUpdate,J=vt.needsUpdate,z=vt.type;X(),W.autoReset=w,vt.enabled=k,vt.autoUpdate=Z,vt.needsUpdate=J,vt.type=z}function gt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function St(w){let k=w.target;k.removeEventListener("dispose",St),Kt(k)}function Kt(w){xe(w),G.remove(w)}function xe(w){let k=G.get(w).programs;k!==void 0&&(k.forEach(function(Z){it.releaseProgram(Z)}),w.isShaderMaterial&&it.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,Z,J,z,ht){k===null&&(k=he);let yt=z.isMesh&&z.matrixWorld.determinant()<0,Tt=Dd(w,k,Z,J,z);N.setMaterial(J,yt);let At=Z.index,Bt=1;if(J.wireframe===!0){if(At=V.getWireframeAttribute(Z),At===void 0)return;Bt=2}let Vt=Z.drawRange,Rt=Z.attributes.position,jt=Vt.start*Bt,fe=(Vt.start+Vt.count)*Bt;ht!==null&&(jt=Math.max(jt,ht.start*Bt),fe=Math.min(fe,(ht.start+ht.count)*Bt)),At!==null?(jt=Math.max(jt,0),fe=Math.min(fe,At.count)):Rt!=null&&(jt=Math.max(jt,0),fe=Math.min(fe,Rt.count));let pe=fe-jt;if(pe<0||pe===1/0)return;re.setup(z,J,Tt,Z,At);let We,ee=lt;if(At!==null&&(We=H.get(At),ee=Ct,ee.setIndex(We)),z.isMesh)J.wireframe===!0?(N.setLineWidth(J.wireframeLinewidth*ue()),ee.setMode(B.LINES)):ee.setMode(B.TRIANGLES);else if(z.isLine){let Pt=J.linewidth;Pt===void 0&&(Pt=1),N.setLineWidth(Pt*ue()),z.isLineSegments?ee.setMode(B.LINES):z.isLineLoop?ee.setMode(B.LINE_LOOP):ee.setMode(B.LINE_STRIP)}else z.isPoints?ee.setMode(B.POINTS):z.isSprite&&ee.setMode(B.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ee.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(T.get("WEBGL_multi_draw"))ee.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Pt=z._multiDrawStarts,Ln=z._multiDrawCounts,ne=z._multiDrawCount,cn=At?H.get(At).bytesPerElement:1,Wi=G.get(J).currentProgram.getUniforms();for(let $e=0;$e<ne;$e++)Wi.setValue(B,"_gl_DrawID",$e),ee.render(Pt[$e]/cn,Ln[$e])}else if(z.isInstancedMesh)ee.renderInstances(jt,pe,z.count);else if(Z.isInstancedBufferGeometry){let Pt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ln=Math.min(Z.instanceCount,Pt);ee.renderInstances(jt,pe,Ln)}else ee.render(jt,pe)};function Yt(w,k,Z){w.transparent===!0&&w.side===ke&&w.forceSinglePass===!1?(w.side=Xe,w.needsUpdate=!0,Lr(w,k,Z),w.side=ui,w.needsUpdate=!0,Lr(w,k,Z),w.side=ke):Lr(w,k,Z)}this.compile=function(w,k,Z=null){Z===null&&(Z=w),p=Dt.get(Z),p.init(k),M.push(p),Z.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),w!==Z&&w.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let J=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ht=z.material;if(ht)if(Array.isArray(ht))for(let yt=0;yt<ht.length;yt++){let Tt=ht[yt];Yt(Tt,Z,z),J.add(Tt)}else Yt(ht,Z,z),J.add(ht)}),M.pop(),p=null,J},this.compileAsync=function(w,k,Z=null){let J=this.compile(w,k,Z);return new Promise(z=>{function ht(){if(J.forEach(function(yt){G.get(yt).currentProgram.isReady()&&J.delete(yt)}),J.size===0){z(w);return}setTimeout(ht,10)}T.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let on=null;function In(w){on&&on(w)}function ch(){xi.stop()}function lh(){xi.start()}let xi=new qu;xi.setAnimationLoop(In),typeof self!="undefined"&&xi.setContext(self),this.setAnimationLoop=function(w){on=w,Y.setAnimationLoop(w),w===null?xi.stop():xi.start()},Y.addEventListener("sessionstart",ch),Y.addEventListener("sessionend",lh),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(k),k=Y.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,k,D),p=Dt.get(w,M.length),p.init(k),M.push(p),It.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),nt.setFromProjectionMatrix(It),wt=this.localClippingEnabled,ct=rt.init(this.clippingPlanes,wt),g=dt.get(w,S.length),g.init(),S.push(g),Y.enabled===!0&&Y.isPresenting===!0){let ht=v.xr.getDepthSensingMesh();ht!==null&&wo(ht,k,-1/0,v.sortObjects)}wo(w,k,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(xt,Mt),qt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,qt&&Et.addToRenderList(g,w),this.info.render.frame++,ct===!0&&rt.beginShadows();let Z=p.state.shadowsArray;vt.render(Z,w,k),ct===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=g.opaque,z=g.transmissive;if(p.setupLights(),k.isArrayCamera){let ht=k.cameras;if(z.length>0)for(let yt=0,Tt=ht.length;yt<Tt;yt++){let At=ht[yt];uh(J,z,w,At)}qt&&Et.render(w);for(let yt=0,Tt=ht.length;yt<Tt;yt++){let At=ht[yt];hh(g,w,At,At.viewport)}}else z.length>0&&uh(J,z,w,k),qt&&Et.render(w),hh(g,w,k);D!==null&&(y.updateMultisampleRenderTarget(D),y.updateRenderTargetMipmap(D)),w.isScene===!0&&w.onAfterRender(v,w,k),re.resetDefaultState(),E=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],ct===!0&&rt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function wo(w,k,Z,J){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||nt.intersectsSprite(w)){J&&Nt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(It);let yt=q.update(w),Tt=w.material;Tt.visible&&g.push(w,yt,Tt,Z,Nt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||nt.intersectsObject(w))){let yt=q.update(w),Tt=w.material;if(J&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Nt.copy(w.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Nt.copy(yt.boundingSphere.center)),Nt.applyMatrix4(w.matrixWorld).applyMatrix4(It)),Array.isArray(Tt)){let At=yt.groups;for(let Bt=0,Vt=At.length;Bt<Vt;Bt++){let Rt=At[Bt],jt=Tt[Rt.materialIndex];jt&&jt.visible&&g.push(w,yt,jt,Z,Nt.z,Rt)}}else Tt.visible&&g.push(w,yt,Tt,Z,Nt.z,null)}}let ht=w.children;for(let yt=0,Tt=ht.length;yt<Tt;yt++)wo(ht[yt],k,Z,J)}function hh(w,k,Z,J){let z=w.opaque,ht=w.transmissive,yt=w.transparent;p.setupLightsView(Z),ct===!0&&rt.setGlobalState(v.clippingPlanes,Z),J&&N.viewport(U.copy(J)),z.length>0&&Ir(z,k,Z),ht.length>0&&Ir(ht,k,Z),yt.length>0&&Ir(yt,k,Z),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function uh(w,k,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Wn(1,1,{generateMipmaps:!0,type:T.has("EXT_color_buffer_half_float")||T.has("EXT_color_buffer_float")?xr:Vn,minFilter:Ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));let ht=p.state.transmissionRenderTarget[J.id],yt=J.viewport||U;ht.setSize(yt.z,yt.w);let Tt=v.getRenderTarget();v.setRenderTarget(ht),v.getClearColor(Q),at=v.getClearAlpha(),at<1&&v.setClearColor(16777215,.5),v.clear(),qt&&Et.render(Z);let At=v.toneMapping;v.toneMapping=hi;let Bt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),ct===!0&&rt.setGlobalState(v.clippingPlanes,J),Ir(w,Z,J),y.updateMultisampleRenderTarget(ht),y.updateRenderTargetMipmap(ht),T.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Rt=0,jt=k.length;Rt<jt;Rt++){let fe=k[Rt],pe=fe.object,We=fe.geometry,ee=fe.material,Pt=fe.group;if(ee.side===ke&&pe.layers.test(J.layers)){let Ln=ee.side;ee.side=Xe,ee.needsUpdate=!0,dh(pe,Z,J,We,ee,Pt),ee.side=Ln,ee.needsUpdate=!0,Vt=!0}}Vt===!0&&(y.updateMultisampleRenderTarget(ht),y.updateRenderTargetMipmap(ht))}v.setRenderTarget(Tt),v.setClearColor(Q,at),Bt!==void 0&&(J.viewport=Bt),v.toneMapping=At}function Ir(w,k,Z){let J=k.isScene===!0?k.overrideMaterial:null;for(let z=0,ht=w.length;z<ht;z++){let yt=w[z],Tt=yt.object,At=yt.geometry,Bt=J===null?yt.material:J,Vt=yt.group;Tt.layers.test(Z.layers)&&dh(Tt,k,Z,At,Bt,Vt)}}function dh(w,k,Z,J,z,ht){w.onBeforeRender(v,k,Z,J,z,ht),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(v,k,Z,J,w,ht),z.transparent===!0&&z.side===ke&&z.forceSinglePass===!1?(z.side=Xe,z.needsUpdate=!0,v.renderBufferDirect(Z,k,J,z,w,ht),z.side=ui,z.needsUpdate=!0,v.renderBufferDirect(Z,k,J,z,w,ht),z.side=ke):v.renderBufferDirect(Z,k,J,z,w,ht),w.onAfterRender(v,k,Z,J,z,ht)}function Lr(w,k,Z){k.isScene!==!0&&(k=he);let J=G.get(w),z=p.state.lights,ht=p.state.shadowsArray,yt=z.state.version,Tt=it.getParameters(w,z.state,ht,k,Z),At=it.getProgramCacheKey(Tt),Bt=J.programs;J.environment=w.isMeshStandardMaterial?k.environment:null,J.fog=k.fog,J.envMap=(w.isMeshStandardMaterial?P:x).get(w.envMap||J.environment),J.envMapRotation=J.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Bt===void 0&&(w.addEventListener("dispose",St),Bt=new Map,J.programs=Bt);let Vt=Bt.get(At);if(Vt!==void 0){if(J.currentProgram===Vt&&J.lightsStateVersion===yt)return ph(w,Tt),Vt}else Tt.uniforms=it.getUniforms(w),w.onBeforeCompile(Tt,v),Vt=it.acquireProgram(Tt,At),Bt.set(At,Vt),J.uniforms=Tt.uniforms;let Rt=J.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Rt.clippingPlanes=rt.uniform),ph(w,Tt),J.needsLights=Nd(w),J.lightsStateVersion=yt,J.needsLights&&(Rt.ambientLightColor.value=z.state.ambient,Rt.lightProbe.value=z.state.probe,Rt.directionalLights.value=z.state.directional,Rt.directionalLightShadows.value=z.state.directionalShadow,Rt.spotLights.value=z.state.spot,Rt.spotLightShadows.value=z.state.spotShadow,Rt.rectAreaLights.value=z.state.rectArea,Rt.ltc_1.value=z.state.rectAreaLTC1,Rt.ltc_2.value=z.state.rectAreaLTC2,Rt.pointLights.value=z.state.point,Rt.pointLightShadows.value=z.state.pointShadow,Rt.hemisphereLights.value=z.state.hemi,Rt.directionalShadowMap.value=z.state.directionalShadowMap,Rt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Rt.spotShadowMap.value=z.state.spotShadowMap,Rt.spotLightMatrix.value=z.state.spotLightMatrix,Rt.spotLightMap.value=z.state.spotLightMap,Rt.pointShadowMap.value=z.state.pointShadowMap,Rt.pointShadowMatrix.value=z.state.pointShadowMatrix),J.currentProgram=Vt,J.uniformsList=null,Vt}function fh(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=gs.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function ph(w,k){let Z=G.get(w);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.batchingColor=k.batchingColor,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.instancingMorph=k.instancingMorph,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}function Dd(w,k,Z,J,z){k.isScene!==!0&&(k=he),y.resetTextureUnits();let ht=k.fog,yt=J.isMeshStandardMaterial?k.environment:null,Tt=D===null?v.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Rs,At=(J.isMeshStandardMaterial?P:x).get(J.envMap||yt),Bt=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Vt=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Rt=!!Z.morphAttributes.position,jt=!!Z.morphAttributes.normal,fe=!!Z.morphAttributes.color,pe=hi;J.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(pe=v.toneMapping);let We=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ee=We!==void 0?We.length:0,Pt=G.get(J),Ln=p.state.lights;if(ct===!0&&(wt===!0||w!==b)){let en=w===b&&J.id===E;rt.setState(J,w,en)}let ne=!1;J.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==Ln.state.version||Pt.outputColorSpace!==Tt||z.isBatchedMesh&&Pt.batching===!1||!z.isBatchedMesh&&Pt.batching===!0||z.isBatchedMesh&&Pt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Pt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Pt.instancing===!1||!z.isInstancedMesh&&Pt.instancing===!0||z.isSkinnedMesh&&Pt.skinning===!1||!z.isSkinnedMesh&&Pt.skinning===!0||z.isInstancedMesh&&Pt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Pt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Pt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Pt.instancingMorph===!1&&z.morphTexture!==null||Pt.envMap!==At||J.fog===!0&&Pt.fog!==ht||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==rt.numPlanes||Pt.numIntersection!==rt.numIntersection)||Pt.vertexAlphas!==Bt||Pt.vertexTangents!==Vt||Pt.morphTargets!==Rt||Pt.morphNormals!==jt||Pt.morphColors!==fe||Pt.toneMapping!==pe||Pt.morphTargetsCount!==ee)&&(ne=!0):(ne=!0,Pt.__version=J.version);let cn=Pt.currentProgram;ne===!0&&(cn=Lr(J,k,z));let Wi=!1,$e=!1,zs=!1,me=cn.getUniforms(),Sn=Pt.uniforms;if(N.useProgram(cn.program)&&(Wi=!0,$e=!0,zs=!0),J.id!==E&&(E=J.id,$e=!0),Wi||b!==w){N.buffers.depth.getReversed()?(pt.copy(w.projectionMatrix),zf(pt),Hf(pt),me.setValue(B,"projectionMatrix",pt)):me.setValue(B,"projectionMatrix",w.projectionMatrix),me.setValue(B,"viewMatrix",w.matrixWorldInverse);let ti=me.map.cameraPosition;ti!==void 0&&ti.setValue(B,Ft.setFromMatrixPosition(w.matrixWorld)),F.logarithmicDepthBuffer&&me.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&me.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,$e=!0,zs=!0)}if(z.isSkinnedMesh){me.setOptional(B,z,"bindMatrix"),me.setOptional(B,z,"bindMatrixInverse");let en=z.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),me.setValue(B,"boneTexture",en.boneTexture,y))}z.isBatchedMesh&&(me.setOptional(B,z,"batchingTexture"),me.setValue(B,"batchingTexture",z._matricesTexture,y),me.setOptional(B,z,"batchingIdTexture"),me.setValue(B,"batchingIdTexture",z._indirectTexture,y),me.setOptional(B,z,"batchingColorTexture"),z._colorsTexture!==null&&me.setValue(B,"batchingColorTexture",z._colorsTexture,y));let Hs=Z.morphAttributes;if((Hs.position!==void 0||Hs.normal!==void 0||Hs.color!==void 0)&&Ut.update(z,Z,cn),($e||Pt.receiveShadow!==z.receiveShadow)&&(Pt.receiveShadow=z.receiveShadow,me.setValue(B,"receiveShadow",z.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Sn.envMap.value=At,Sn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&k.environment!==null&&(Sn.envMapIntensity.value=k.environmentIntensity),$e&&(me.setValue(B,"toneMappingExposure",v.toneMappingExposure),Pt.needsLights&&Ud(Sn,zs),ht&&J.fog===!0&&st.refreshFogUniforms(Sn,ht),st.refreshMaterialUniforms(Sn,J,j,ot,p.state.transmissionRenderTarget[w.id]),gs.upload(B,fh(Pt),Sn,y)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(gs.upload(B,fh(Pt),Sn,y),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&me.setValue(B,"center",z.center),me.setValue(B,"modelViewMatrix",z.modelViewMatrix),me.setValue(B,"normalMatrix",z.normalMatrix),me.setValue(B,"modelMatrix",z.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let en=J.uniformsGroups;for(let ti=0,ei=en.length;ti<ei;ti++){let mh=en[ti];O.update(mh,cn),O.bind(mh,cn)}}return cn}function Ud(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Nd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(w,k,Z){G.get(w.texture).__webglTexture=k,G.get(w.depthTexture).__webglTexture=Z;let J=G.get(w);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=Z===void 0,J.__autoAllocateDepthBuffer||T.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,k){let Z=G.get(w);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,Z=0){D=w,A=k,R=Z;let J=!0,z=null,ht=!1,yt=!1;if(w){let At=G.get(w);if(At.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(B.FRAMEBUFFER,null),J=!1;else if(At.__webglFramebuffer===void 0)y.setupRenderTarget(w);else if(At.__hasExternalTextures)y.rebindTextures(w,G.get(w.texture).__webglTexture,G.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Rt=w.depthTexture;if(At.__boundDepthTexture!==Rt){if(Rt!==null&&G.has(Rt)&&(w.width!==Rt.image.width||w.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");y.setupDepthRenderbuffer(w)}}let Bt=w.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(yt=!0);let Vt=G.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Vt[k])?z=Vt[k][Z]:z=Vt[k],ht=!0):w.samples>0&&y.useMultisampledRTT(w)===!1?z=G.get(w).__webglMultisampledFramebuffer:Array.isArray(Vt)?z=Vt[Z]:z=Vt,U.copy(w.viewport),K.copy(w.scissor),$=w.scissorTest}else U.copy(bt).multiplyScalar(j).floor(),K.copy(zt).multiplyScalar(j).floor(),$=Qt;if(N.bindFramebuffer(B.FRAMEBUFFER,z)&&J&&N.drawBuffers(w,z),N.viewport(U),N.scissor(K),N.setScissorTest($),ht){let At=G.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,At.__webglTexture,Z)}else if(yt){let At=G.get(w.texture),Bt=k||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,At.__webglTexture,Z||0,Bt)}E=-1},this.readRenderTargetPixels=function(w,k,Z,J,z,ht,yt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=G.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&yt!==void 0&&(Tt=Tt[yt]),Tt){N.bindFramebuffer(B.FRAMEBUFFER,Tt);try{let At=w.texture,Bt=At.format,Vt=At.type;if(!F.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!F.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-J&&Z>=0&&Z<=w.height-z&&B.readPixels(k,Z,J,z,Ht.convert(Bt),Ht.convert(Vt),ht)}finally{let At=D!==null?G.get(D).__webglFramebuffer:null;N.bindFramebuffer(B.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(w,k,Z,J,z,ht,yt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=G.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&yt!==void 0&&(Tt=Tt[yt]),Tt){let At=w.texture,Bt=At.format,Vt=At.type;if(!F.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!F.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=w.width-J&&Z>=0&&Z<=w.height-z){N.bindFramebuffer(B.FRAMEBUFFER,Tt);let Rt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Rt),B.bufferData(B.PIXEL_PACK_BUFFER,ht.byteLength,B.STREAM_READ),B.readPixels(k,Z,J,z,Ht.convert(Bt),Ht.convert(Vt),0);let jt=D!==null?G.get(D).__webglFramebuffer:null;N.bindFramebuffer(B.FRAMEBUFFER,jt);let fe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Bf(B,fe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Rt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ht),B.deleteBuffer(Rt),B.deleteSync(fe),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,k=null,Z=0){w.isTexture!==!0&&(js("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,w=arguments[1]);let J=Math.pow(2,-Z),z=Math.floor(w.image.width*J),ht=Math.floor(w.image.height*J),yt=k!==null?k.x:0,Tt=k!==null?k.y:0;y.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,yt,Tt,z,ht),N.unbindTexture()},this.copyTextureToTexture=function(w,k,Z=null,J=null,z=0){w.isTexture!==!0&&(js("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,w=arguments[1],k=arguments[2],z=arguments[3]||0,Z=null);let ht,yt,Tt,At,Bt,Vt,Rt,jt,fe,pe=w.isCompressedTexture?w.mipmaps[z]:w.image;Z!==null?(ht=Z.max.x-Z.min.x,yt=Z.max.y-Z.min.y,Tt=Z.isBox3?Z.max.z-Z.min.z:1,At=Z.min.x,Bt=Z.min.y,Vt=Z.isBox3?Z.min.z:0):(ht=pe.width,yt=pe.height,Tt=pe.depth||1,At=0,Bt=0,Vt=0),J!==null?(Rt=J.x,jt=J.y,fe=J.z):(Rt=0,jt=0,fe=0);let We=Ht.convert(k.format),ee=Ht.convert(k.type),Pt;k.isData3DTexture?(y.setTexture3D(k,0),Pt=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(y.setTexture2DArray(k,0),Pt=B.TEXTURE_2D_ARRAY):(y.setTexture2D(k,0),Pt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let Ln=B.getParameter(B.UNPACK_ROW_LENGTH),ne=B.getParameter(B.UNPACK_IMAGE_HEIGHT),cn=B.getParameter(B.UNPACK_SKIP_PIXELS),Wi=B.getParameter(B.UNPACK_SKIP_ROWS),$e=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,pe.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,pe.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,At),B.pixelStorei(B.UNPACK_SKIP_ROWS,Bt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Vt);let zs=w.isDataArrayTexture||w.isData3DTexture,me=k.isDataArrayTexture||k.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Sn=G.get(w),Hs=G.get(k),en=G.get(Sn.__renderTarget),ti=G.get(Hs.__renderTarget);N.bindFramebuffer(B.READ_FRAMEBUFFER,en.__webglFramebuffer),N.bindFramebuffer(B.DRAW_FRAMEBUFFER,ti.__webglFramebuffer);for(let ei=0;ei<Tt;ei++)zs&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,G.get(w).__webglTexture,z,Vt+ei),w.isDepthTexture?(me&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,G.get(k).__webglTexture,z,fe+ei),B.blitFramebuffer(At,Bt,ht,yt,Rt,jt,ht,yt,B.DEPTH_BUFFER_BIT,B.NEAREST)):me?B.copyTexSubImage3D(Pt,z,Rt,jt,fe+ei,At,Bt,ht,yt):B.copyTexSubImage2D(Pt,z,Rt,jt,fe+ei,At,Bt,ht,yt);N.bindFramebuffer(B.READ_FRAMEBUFFER,null),N.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else me?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Pt,z,Rt,jt,fe,ht,yt,Tt,We,ee,pe.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Pt,z,Rt,jt,fe,ht,yt,Tt,We,pe.data):B.texSubImage3D(Pt,z,Rt,jt,fe,ht,yt,Tt,We,ee,pe):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,z,Rt,jt,ht,yt,We,ee,pe.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,z,Rt,jt,pe.width,pe.height,We,pe.data):B.texSubImage2D(B.TEXTURE_2D,z,Rt,jt,ht,yt,We,ee,pe);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ln),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ne),B.pixelStorei(B.UNPACK_SKIP_PIXELS,cn),B.pixelStorei(B.UNPACK_SKIP_ROWS,Wi),B.pixelStorei(B.UNPACK_SKIP_IMAGES,$e),z===0&&k.generateMipmaps&&B.generateMipmap(Pt),N.unbindTexture()},this.copyTextureToTexture3D=function(w,k,Z=null,J=null,z=0){return w.isTexture!==!0&&(js("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,J=arguments[1]||null,w=arguments[2],k=arguments[3],z=arguments[4]||0),js('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,k,Z,J,z)},this.initRenderTarget=function(w){G.get(w).__webglFramebuffer===void 0&&y.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?y.setTextureCube(w,0):w.isData3DTexture?y.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?y.setTexture2DArray(w,0):y.setTexture2D(w,0),N.unbindTexture()},this.resetState=function(){A=0,R=0,D=null,N.reset(),re.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}},Da=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ua=class extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Na=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qc,this.updateRanges=[],this.version=0,this.uuid=An()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ze=new I,or=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=fn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ie(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ie(e,this.array),n=ie(n,this.array),s=ie(s,this.array),r=ie(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new _e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},cr=class extends Rn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rs,qs=new I,as=new I,os=new I,cs=new ut,Ys=new ut,Ku=new de,ta=new I,Zs=new I,ea=new I,mu=new ut,Qo=new ut,gu=new ut,Oa=class extends Te{constructor(t=new cr){if(super(),this.isSprite=!0,this.type="Sprite",rs===void 0){rs=new ye;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Na(e,5);rs.setIndex([0,1,2,0,2,3]),rs.setAttribute("position",new or(n,3,0,!1)),rs.setAttribute("uv",new or(n,2,3,!1))}this.geometry=rs,this.material=t,this.center=new ut(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),as.setFromMatrixScale(this.matrixWorld),Ku.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),os.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&as.multiplyScalar(-os.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;na(ta.set(-.5,-.5,0),os,a,as,s,r),na(Zs.set(.5,-.5,0),os,a,as,s,r),na(ea.set(.5,.5,0),os,a,as,s,r),mu.set(0,0),Qo.set(1,0),gu.set(1,1);let o=t.ray.intersectTriangle(ta,Zs,ea,!1,qs);if(o===null&&(na(Zs.set(-.5,.5,0),os,a,as,s,r),Qo.set(0,1),o=t.ray.intersectTriangle(ta,ea,Zs,!1,qs),o===null))return;let c=t.ray.origin.distanceTo(qs);c<t.near||c>t.far||e.push({distance:c,point:qs.clone(),uv:Bn.getInterpolation(qs,ta,Zs,ea,mu,Qo,gu,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function na(i,t,e,n,s,r){cs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ys.x=r*cs.x-s*cs.y,Ys.y=s*cs.x+r*cs.y):Ys.copy(cs),i.copy(t),i.x+=Ys.x,i.y+=Ys.y,i.applyMatrix4(Ku)}var ll=class extends qe{constructor(t=null,e=1,n=1,s,r,a,o,c,l=je,h=je,f,d){super(null,a,o,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lr=class extends _e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ls=new de,_u=new de,ia=[],xu=new Xn,Ng=new de,$s=new Zt,Js=new di,qn=class extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ng)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),xu.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(xu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),Js.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(n),t.ray.intersectsSphere(Js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ls),_u.multiplyMatrices(n,ls),$s.matrixWorld=_u,$s.raycast(t,ia);for(let a=0,o=ia.length;a<o;a++){let c=ia[a];c.instanceId=r,c.object=this,e.push(c)}ia.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ll(new Float32Array(s*this.count),s,this.count,kl,Tn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ws=class extends Rn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Fa=new I,ka=new I,vu=new de,Ks=new bs,sa=new di,tc=new I,yu=new I,hr=class extends Te{constructor(t=new ye,e=new ws){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Fa.fromBufferAttribute(e,s-1),ka.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Fa.distanceTo(ka);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(s),sa.radius+=r,t.ray.intersectsSphere(sa)===!1)return;vu.copy(s).invert(),Ks.copy(t.ray).applyMatrix4(vu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=u,g=m-1;_<g;_+=l){let p=h.getX(_),S=h.getX(_+1),M=ra(this,t,Ks,c,p,S);M&&e.push(M)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(u),p=ra(this,t,Ks,c,_,g);p&&e.push(p)}}else{let u=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=u,g=m-1;_<g;_+=l){let p=ra(this,t,Ks,c,_,_+1);p&&e.push(p)}if(this.isLineLoop){let _=ra(this,t,Ks,c,m-1,u);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ra(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(Fa.fromBufferAttribute(a,s),ka.fromBufferAttribute(a,r),e.distanceSqToSegment(Fa,ka,tc,yu)>n)return;tc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(tc);if(!(c<t.near||c>t.far))return{distance:c,point:yu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Mu=new I,bu=new I,Ba=class extends hr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Mu.fromBufferAttribute(e,s),bu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Mu.distanceTo(bu);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Li=class extends qe{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ut:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],a=[],o=new I,c=new de;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Le(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,m))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Le(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],u*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ur=class extends sn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},hl=class extends ur{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Xl(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,u=(o-a)/h-(c-a)/(h+f)+(c-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var aa=new I,ec=new Xl,nc=new Xl,ic=new Xl,ul=class extends sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(aa.subVectors(s[0],s[1]).add(s[0]),l=aa);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(aa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=aa),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),ec.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,m,_,g),nc.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,m,_,g),ic.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(ec.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),nc.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),ic.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(ec.calc(c),nc.calc(c),ic.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Su(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Og(i,t){let e=1-i;return e*e*t}function Fg(i,t){return 2*(1-i)*i*t}function kg(i,t){return i*i*t}function nr(i,t,e,n){return Og(i,t)+Fg(i,e)+kg(i,n)}function Bg(i,t){let e=1-i;return e*e*e*t}function zg(i,t){let e=1-i;return 3*e*e*i*t}function Hg(i,t){return 3*(1-i)*i*i*t}function Vg(i,t){return i*i*i*t}function ir(i,t,e,n,s){return Bg(i,t)+zg(i,e)+Hg(i,n)+Vg(i,s)}var za=class extends sn{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ir(t,s.x,r.x,a.x,o.x),ir(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dl=class extends sn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ir(t,s.x,r.x,a.x,o.x),ir(t,s.y,r.y,a.y,o.y),ir(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ha=class extends sn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fl=class extends sn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends sn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(nr(t,s.x,r.x,a.x),nr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends sn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(nr(t,s.x,r.x,a.x),nr(t,s.y,r.y,a.y),nr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Su(o,c.x,l.x,h.x,f.x),Su(o,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},wu=Object.freeze({__proto__:null,ArcCurve:hl,CatmullRomCurve3:ul,CubicBezierCurve:za,CubicBezierCurve3:dl,EllipseCurve:ur,LineCurve:Ha,LineCurve3:fl,QuadraticBezierCurve:Va,QuadraticBezierCurve3:pl,SplineCurve:Ga}),ml=class extends sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new wu[s.type]().fromJSON(s))}return this}},Wa=class extends ml{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ha(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Va(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new za(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ga(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new ur(t,e,n,s,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var dr=class i extends ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new I,h=new ut;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=n+f/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Es=class i extends ye{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],m=0,_=[],g=n/2,p=0;S(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new te(f,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(u,2));function S(){let v=new I,L=new I,A=0,R=(e-t)/n;for(let D=0;D<=r;D++){let E=[],b=D/r,U=b*(e-t)+t;for(let K=0;K<=s;K++){let $=K/s,Q=$*c+o,at=Math.sin(Q),et=Math.cos(Q);L.x=U*at,L.y=-b*n+g,L.z=U*et,f.push(L.x,L.y,L.z),v.set(at,R,et).normalize(),d.push(v.x,v.y,v.z),u.push($,1-b),E.push(m++)}_.push(E)}for(let D=0;D<s;D++)for(let E=0;E<r;E++){let b=_[E][D],U=_[E+1][D],K=_[E+1][D+1],$=_[E][D+1];(t>0||E!==0)&&(h.push(b,U,$),A+=3),(e>0||E!==r-1)&&(h.push(U,K,$),A+=3)}l.addGroup(p,A,0),p+=A}function M(v){let L=m,A=new ut,R=new I,D=0,E=v===!0?t:e,b=v===!0?1:-1;for(let K=1;K<=s;K++)f.push(0,g*b,0),d.push(0,b,0),u.push(.5,.5),m++;let U=m;for(let K=0;K<=s;K++){let Q=K/s*c+o,at=Math.cos(Q),et=Math.sin(Q);R.x=E*et,R.y=g*b,R.z=E*at,f.push(R.x,R.y,R.z),d.push(0,b,0),A.x=at*.5+.5,A.y=et*.5*b+.5,u.push(A.x,A.y),m++}for(let K=0;K<s;K++){let $=L+K,Q=U+K;v===!0?h.push(Q,Q+1,$):h.push(Q+1,Q,$),D+=3}l.addGroup(p,D,v===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xa=class i extends Es{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gl=class i extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let M=new I,v=new I,L=new I;for(let A=0;A<e.length;A+=3)u(e[A+0],M),u(e[A+1],v),u(e[A+2],L),c(M,v,L,S)}function c(S,M,v,L){let A=L+1,R=[];for(let D=0;D<=A;D++){R[D]=[];let E=S.clone().lerp(v,D/A),b=M.clone().lerp(v,D/A),U=A-D;for(let K=0;K<=U;K++)K===0&&D===A?R[D][K]=E:R[D][K]=E.clone().lerp(b,K/U)}for(let D=0;D<A;D++)for(let E=0;E<2*(A-D)-1;E++){let b=Math.floor(E/2);E%2===0?(d(R[D][b+1]),d(R[D+1][b]),d(R[D][b])):(d(R[D][b+1]),d(R[D+1][b+1]),d(R[D+1][b]))}}function l(S){let M=new I;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(S),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let S=new I;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];let v=g(S)/2/Math.PI+.5,L=p(S)/Math.PI+.5;a.push(v,1-L)}m(),f()}function f(){for(let S=0;S<a.length;S+=6){let M=a[S+0],v=a[S+2],L=a[S+4],A=Math.max(M,v,L),R=Math.min(M,v,L);A>.9&&R<.1&&(M<.2&&(a[S+0]+=1),v<.2&&(a[S+2]+=1),L<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function u(S,M){let v=S*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function m(){let S=new I,M=new I,v=new I,L=new I,A=new ut,R=new ut,D=new ut;for(let E=0,b=0;E<r.length;E+=9,b+=6){S.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),A.set(a[b+0],a[b+1]),R.set(a[b+2],a[b+3]),D.set(a[b+4],a[b+5]),L.copy(S).add(M).add(v).divideScalar(3);let U=g(L);_(A,b+0,S,U),_(R,b+2,M,U),_(D,b+4,v,U)}}function _(S,M,v,L){L<0&&S.x===1&&(a[M]=S.x-1),v.x===0&&v.z===0&&(a[M]=L/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var oa=new I,ca=new I,sc=new I,la=new Bn,qa=class extends ye{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(ps*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],f=new Array(3),d={},u=[];for(let m=0;m<c;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:_,b:g,c:p}=la;if(_.fromBufferAttribute(o,l[0]),g.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),la.getNormal(sc),f[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,f[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,f[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let S=0;S<3;S++){let M=(S+1)%3,v=f[S],L=f[M],A=la[h[S]],R=la[h[M]],D=`${v}_${L}`,E=`${L}_${v}`;E in d&&d[E]?(sc.dot(d[E].normal)<=r&&(u.push(A.x,A.y,A.z),u.push(R.x,R.y,R.z)),d[E]=null):D in d||(d[D]={index0:l[S],index1:l[M],normal:sc.clone()})}}for(let m in d)if(d[m]){let{index0:_,index1:g}=d[m];oa.fromBufferAttribute(o,_),ca.fromBufferAttribute(o,g),u.push(oa.x,oa.y,oa.z),u.push(ca.x,ca.y,ca.z)}this.setAttribute("position",new te(u,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},fr=class extends Wa{constructor(t){super(t),this.uuid=An(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Wa().fromJSON(s))}return this}},Gg={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ju(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,f,d,u;if(n&&(r=Zg(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let m=e;m<s;m+=e)f=i[m],d=i[m+1],f<o&&(o=f),d<c&&(c=d),f>l&&(l=f),d>h&&(h=d);u=Math.max(l-o,h-c),u=u!==0?32767/u:0}return pr(r,a,e,o,c,u,0),a}};function ju(i,t,e,n,s){let r,a;if(s===r_(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Eu(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Eu(r,i[r],i[r+1],a);return a&&ao(a,a.next)&&(gr(a),a=a.next),a}function Di(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ao(e,e.next)||ve(e.prev,e,e.next)===0)){if(gr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function pr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Qg(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Xg(i,n,s,r):Wg(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),gr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=qg(Di(i),t,e),pr(i,t,e,n,s,r,2)):a===2&&Yg(i,t,e,n,s,r):pr(Di(i),t,e,n,s,r,1);break}}}function Wg(i){let t=i.prev,e=i,n=i.next;if(ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,f=o<c?o<l?o:l:c<l?c:l,d=s>r?s>a?s:a:r>a?r:a,u=o>c?o>l?o:l:c>l?c:l,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=u&&us(s,o,r,c,a,l,m.x,m.y)&&ve(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Xg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ve(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,d=a.y,u=o<c?o<l?o:l:c<l?c:l,m=h<f?h<d?h:d:f<d?f:d,_=o>c?o>l?o:l:c>l?c:l,g=h>f?h>d?h:d:f>d?f:d,p=_l(u,m,t,e,n),S=_l(_,g,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=S;){if(M.x>=u&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&us(o,h,c,f,l,d,M.x,M.y)&&ve(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=u&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&us(o,h,c,f,l,d,v.x,v.y)&&ve(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=u&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&us(o,h,c,f,l,d,M.x,M.y)&&ve(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=S;){if(v.x>=u&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&us(o,h,c,f,l,d,v.x,v.y)&&ve(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function qg(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ao(s,r)&&Qu(s,n,n.next,r)&&mr(s,r)&&mr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),gr(n),gr(n.next),n=i=r),n=n.next}while(n!==i);return Di(n)}function Yg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&n_(a,o)){let c=td(a,o);a=Di(a,a.next),c=Di(c,c.next),pr(a,t,e,n,s,r,0),pr(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Zg(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=ju(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(e_(l));for(s.sort($g),r=0;r<s.length;r++)e=Jg(s[r],e);return e}function $g(i,t){return i.x-t.x}function Jg(i,t){let e=Kg(i,t);if(!e)return t;let n=td(e,i);return Di(n,n.next),Di(e,e.next)}function Kg(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&us(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),mr(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&jg(s,e)))&&(s=e,h=f)),e=e.next;while(e!==o);return s}function jg(i,t){return ve(i.prev,i,t.prev)<0&&ve(t.next,i,i.next)<0}function Qg(i,t,e,n){let s=i;do s.z===0&&(s.z=_l(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,t_(s)}function t_(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function _l(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function e_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function us(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function n_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!i_(i,t)&&(mr(i,t)&&mr(t,i)&&s_(i,t)&&(ve(i.prev,i,t.prev)||ve(i,t.prev,t))||ao(i,t)&&ve(i.prev,i,i.next)>0&&ve(t.prev,t,t.next)>0)}function ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ao(i,t){return i.x===t.x&&i.y===t.y}function Qu(i,t,e,n){let s=ua(ve(i,t,e)),r=ua(ve(i,t,n)),a=ua(ve(e,n,i)),o=ua(ve(e,n,t));return!!(s!==r&&a!==o||s===0&&ha(i,e,t)||r===0&&ha(i,n,t)||a===0&&ha(e,i,n)||o===0&&ha(e,t,n))}function ha(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ua(i){return i>0?1:i<0?-1:0}function i_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Qu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function mr(i,t){return ve(i.prev,i,i.next)<0?ve(i,t,i.next)>=0&&ve(i,i.prev,t)>=0:ve(i,t,i.prev)<0||ve(i,i.next,t)<0}function s_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function td(i,t){let e=new xl(i.i,i.x,i.y),n=new xl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Eu(i,t,e,n){let s=new xl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function gr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function r_(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Pi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Tu(t),Au(n,t);let a=t.length;e.forEach(Tu);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Au(n,e[c]);let o=Gg.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Tu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Au(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ya=class i extends gl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Za=class i extends ye{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],f=t,d=(e-t)/s,u=new I,m=new ut;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let p=r+g/n*a;u.x=f*Math.cos(p),u.y=f*Math.sin(p),c.push(u.x,u.y,u.z),l.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}f+=d}for(let _=0;_<s;_++){let g=_*(n+1);for(let p=0;p<n;p++){let S=p+g,M=S,v=S+n+1,L=S+n+2,A=S+1;o.push(M,v,A),o.push(v,L,A)}}this.setIndex(o),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},$a=class i extends ye{constructor(t=new fr([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(a,2));function l(h){let f=s.length/3,d=h.extractPoints(e),u=d.shape,m=d.holes;Pi.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,p=m.length;g<p;g++){let S=m[g];Pi.isClockWise(S)===!0&&(m[g]=S.reverse())}let _=Pi.triangulateShape(u,m);for(let g=0,p=m.length;g<p;g++){let S=m[g];u=u.concat(S)}for(let g=0,p=u.length;g<p;g++){let S=u[g];s.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let g=0,p=_.length;g<p;g++){let S=_[g],M=S[0]+f,v=S[1]+f,L=S[2]+f;n.push(M,v,L),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return a_(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function a_(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ts=class i extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new I,d=new I,u=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let S=[],M=p/n,v=0;p===0&&a===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let L=0;L<=e;L++){let A=L/e;f.x=-t*Math.cos(s+A*r)*Math.sin(a+M*o),f.y=t*Math.cos(a+M*o),f.z=t*Math.sin(s+A*r)*Math.sin(a+M*o),m.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),g.push(A+v,1-M),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let M=h[p][S+1],v=h[p][S],L=h[p+1][S],A=h[p+1][S+1];(p!==0||a>0)&&u.push(M,v,A),(p!==n-1||c<Math.PI)&&u.push(v,L,A)}this.setIndex(u),this.setAttribute("position",new te(m,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var _n=class extends Rn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vl,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ja=class extends Rn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vl,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ka=class extends ws{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function da(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function o_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var As=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vl=class extends As{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vh,endingEnd:vh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yh:r=t,o=2*e-n;break;case Mh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case yh:a=t,c=2*n-e;break;case Mh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,S=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,M=(-1-u)*g+(1.5+u)*_+.5*m,v=u*g-u*_;for(let L=0;L!==o;++L)r[L]=p*a[h+L]+S*a[l+L]+M*a[c+L]+v*a[f+L];return r}},yl=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*f+a[c+d]*h;return r}},Ml=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=da(e,this.TimeBufferType),this.values=da(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:da(t.times,Array),values:da(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case va:e=this.InterpolantFactoryMethodDiscrete;break;case Xc:e=this.InterpolantFactoryMethodLinear;break;case To:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return va;case this.InterpolantFactoryMethodLinear:return Xc;case this.InterpolantFactoryMethodSmooth:return To}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&o_(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===To,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){let _=e[f+m];if(_!==e[d+m]||_!==e[u+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=Xc;var Ui=class extends xn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=va;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends xn{};bl.prototype.ValueTypeName="color";var Sl=class extends xn{};Sl.prototype.ValueTypeName="number";var wl=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)mn.slerpFlat(r,0,a,l-o,a,l,c);return r}},ja=class extends xn{InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}};ja.prototype.ValueTypeName="quaternion";ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends xn{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=va;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends xn{};El.prototype.ValueTypeName="vector";var Tl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],m=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null}}},c_=new Tl,Al=class{constructor(t){this.manager=t!==void 0?t:c_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Al.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qa=class extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},to=class extends Qa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},rc=new de,Ru=new I,Cu=new I,Rl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ru),Cu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cu),e.updateMatrixWorld(),rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Cl=class extends Rl{constructor(){super(new Ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},eo=class extends Qa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new Cl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ql="\\[\\]\\.:\\/",l_=new RegExp("["+ql+"]","g"),Yl="[^"+ql+"]",h_="[^"+ql.replace("\\.","")+"]",u_=/((?:WC+[\/:])*)/.source.replace("WC",Yl),d_=/(WCOD+)?/.source.replace("WCOD",h_),f_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yl),p_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yl),m_=new RegExp("^"+u_+d_+f_+p_+"$"),g_=["material","materials","bones","map"],Pl=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(l_,"")}static parseTrackName(t){let e=m_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);g_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=Pl;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var px=new Float32Array(1);var _r=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var no=class extends Gn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Il}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Il);var ed={type:"change"},$l={type:"start"},id={type:"end"},co=new bs,nd=new dn,__=Math.cos(70*Vu.DEG2RAD),Ce=new I,Ye=2*Math.PI,oe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Zl=1e-6,lo=class extends no{constructor(t,e=null){super(t,e),this.state=oe.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Oi.ROTATE,MIDDLE:Oi.DOLLY,RIGHT:Oi.PAN},this.touches={ONE:Fi.ROTATE,TWO:Fi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new mn,this._lastTargetPosition=new I,this._quat=new mn().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new _r,this._sphericalDelta=new _r,this._scale=1,this._panOffset=new I,this._rotateStart=new ut,this._rotateEnd=new ut,this._rotateDelta=new ut,this._panStart=new ut,this._panEnd=new ut,this._panDelta=new ut,this._dollyStart=new ut,this._dollyEnd=new ut,this._dollyDelta=new ut,this._dollyDirection=new I,this._mouse=new ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=v_.bind(this),this._onPointerDown=x_.bind(this),this._onPointerUp=y_.bind(this),this._onContextMenu=A_.bind(this),this._onMouseWheel=S_.bind(this),this._onKeyDown=w_.bind(this),this._onTouchStart=E_.bind(this),this._onTouchMove=T_.bind(this),this._onMouseDown=M_.bind(this),this._onMouseMove=b_.bind(this),this._interceptControlDown=R_.bind(this),this._interceptControlUp=C_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ed),this.update(),this.state=oe.NONE}update(t=null){let e=this.object.position;Ce.copy(e).sub(this.target),Ce.applyQuaternion(this._quat),this._spherical.setFromVector3(Ce),this.autoRotate&&this.state===oe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ye:n>Math.PI&&(n-=Ye),s<-Math.PI?s+=Ye:s>Math.PI&&(s-=Ye),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ce.setFromSpherical(this._spherical),Ce.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ce),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ce.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new I(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Ce.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(co.origin.copy(this.object.position),co.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(co.direction))<__?this.object.lookAt(this.target):(nd.setFromNormalAndCoplanarPoint(this.object.up,this.target),co.intersectPlane(nd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Zl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Zl||this._lastTargetPosition.distanceToSquared(this.target)>Zl?(this.dispatchEvent(ed),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ye/60*this.autoRotateSpeed*t:Ye/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ce.setFromMatrixColumn(e,0),Ce.multiplyScalar(-t),this._panOffset.add(Ce)}_panUp(t,e){this.screenSpacePanning===!0?Ce.setFromMatrixColumn(e,1):(Ce.setFromMatrixColumn(e,0),Ce.crossVectors(this.object.up,Ce)),Ce.multiplyScalar(t),this._panOffset.add(Ce)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ce.copy(s).sub(this.target);let r=Ce.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ye*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ye*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Ye*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Ye*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Ye*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Ye*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ye*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ye*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ut,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function x_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function v_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function y_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(id),this.state=oe.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function M_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Oi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=oe.DOLLY;break;case Oi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=oe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=oe.ROTATE}break;case Oi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=oe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=oe.PAN}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent($l)}function b_(i){switch(this.state){case oe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case oe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function S_(i){this.enabled===!1||this.enableZoom===!1||this.state!==oe.NONE||(i.preventDefault(),this.dispatchEvent($l),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(id))}function w_(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function E_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Fi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=oe.TOUCH_ROTATE;break;case Fi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=oe.TOUCH_PAN;break;default:this.state=oe.NONE}break;case 2:switch(this.touches.TWO){case Fi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=oe.TOUCH_DOLLY_PAN;break;case Fi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=oe.TOUCH_DOLLY_ROTATE;break;default:this.state=oe.NONE}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent($l)}function T_(i){switch(this._trackPointer(i),this.state){case oe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case oe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case oe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case oe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=oe.NONE}}function A_(i){this.enabled!==!1&&i.preventDefault()}function R_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function C_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function rd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new ye,l=0;for(let h=0;h<i.length;++h){let f=i[h],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0,f=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let m=0;m<u.count;++m)f.push(u.getX(m)+h);h+=i[d].attributes.position.count}c.setIndex(f)}for(let h in r){let f=sd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let _=0;_<a[h].length;++_)u.push(a[h][_][d]);let m=sd(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function sd(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new _e(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let d=0,u=h.count;d<u;d++)for(let m=0;m<e;m++){let _=h.getComponent(d,m);o.setComponent(d+f,m,_)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var ad=new Map;function P_(i){let t=ad.get(i);if(!t){let e=new kt(i);t=[e.r,e.g,e.b],ad.set(i,t)}return t}var I_=(()=>{let i=new Ya(1,0).toNonIndexed(),t=i.attributes.position.array,e=[];for(let n=0;n<t.length;n+=9)e.push([[t[n],t[n+1],t[n+2]],[t[n+3],t[n+4],t[n+5]],[t[n+6],t[n+7],t[n+8]]]);return e})(),rn=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,s,r=!1){let a=e[0]-t[0],o=e[1]-t[1],c=e[2]-t[2],l=n[0]-t[0],h=n[1]-t[1],f=n[2]-t[2],d=o*f-c*h,u=c*l-a*f,m=a*h-o*l;if(r&&u<0){let p=e;e=n,n=p,d=-d,u=-u,m=-m}let _=Math.hypot(d,u,m)||1;d/=_,u/=_,m/=_;let g=P_(s);for(let p of[t,e,n])this.p.push(p[0],p[1],p[2]),this.n.push(d,u,m),this.c.push(g[0],g[1],g[2]);return this}quad(t,e,n,s,r,a=!1){return this.tri(t,e,n,r,a),this.tri(t,n,s,r,a),this}caja(t,e,n,s,r,a,o,c=0){let l=Math.cos(c),h=Math.sin(c),f=t/2,d=n/2,u=(_,g,p)=>[s+_*l+p*h,r+g,a-_*h+p*l],m=[u(-f,0,-d),u(f,0,-d),u(f,0,d),u(-f,0,d),u(-f,e,-d),u(f,e,-d),u(f,e,d),u(-f,e,d)];return this.quad(m[4],m[7],m[6],m[5],o),this.quad(m[0],m[1],m[2],m[3],o),this.quad(m[0],m[4],m[5],m[1],o),this.quad(m[1],m[5],m[6],m[2],o),this.quad(m[2],m[6],m[7],m[3],o),this.quad(m[3],m[7],m[4],m[0],o),this}piramide(t,e,n,s,r,a,o,c=0){let l=Math.cos(c),h=Math.sin(c),f=t/2,d=n/2,u=(M,v,L)=>[s+M*l+L*h,r+v,a-M*h+L*l],m=u(-f,0,-d),_=u(f,0,-d),g=u(f,0,d),p=u(-f,0,d),S=u(0,e,0);return this.tri(m,S,_,o),this.tri(_,S,g,o),this.tri(g,S,p,o),this.tri(p,S,m,o),this}dosAguas(t,e,n,s,r,a,o,c=0){let l=Math.cos(c),h=Math.sin(c),f=t/2,d=n/2,u=(v,L,A)=>[s+v*l+A*h,r+L,a-v*h+A*l],m=u(-f,0,-d),_=u(f,0,-d),g=u(f,0,d),p=u(-f,0,d),S=u(0,e,-d),M=u(0,e,d);return this.quad(m,p,M,S,o),this.quad(_,S,M,g,o),this.tri(m,S,_,o),this.tri(p,g,M,o),this}cilindro(t,e,n,s,r,a,o=8){for(let c=0;c<o;c++){let l=c/o*Math.PI*2,h=(c+1)/o*Math.PI*2,f=[n+Math.cos(l)*t,s,r+Math.sin(l)*t],d=[n+Math.cos(h)*t,s,r+Math.sin(h)*t],u=[f[0],s+e,f[2]],m=[d[0],s+e,d[2]];this.quad(f,u,m,d,a),this.tri([n,s+e,r],m,u,a)}return this}esfera(t,e,n,s,r,a=1){for(let o of I_)this.tri(...o.map(c=>[e+c[0]*t,n+c[1]*t*a,s+c[2]*t]),r);return this}poligono(t,e,n){let s=Pi.triangulateShape(t.map(r=>new ut(r[0],r[1])),[]);for(let[r,a,o]of s)this.tri([t[r][0],e,t[r][1]],[t[a][0],e,t[a][1]],[t[o][0],e,t[o][1]],n,!0);return this}prisma(t,e,n,s,r){for(let a=0;a<t.length;a++){let o=t[a],c=t[(a+1)%t.length];this.quad([o[0],e,o[1]],[c[0],e,c[1]],[c[0],n,c[1]],[o[0],n,o[1]],s)}return this.poligono(t,n,r!=null?r:s)}cinta(t,e,n,s,r=0){let a=t.length;if(a<2)return this;let o=[],c=[];for(let l=0;l<a;l++){let h=t[Math.max(0,l-1)],f=t[Math.min(a-1,l+1)],d=f[0]-h[0],u=f[1]-h[1],m=Math.hypot(d,u)||1;d/=m,u/=m;let _=(typeof e=="function"?e(l):e)/2;o.push([t[l][0]+u*_,n,t[l][1]-d*_]),c.push([t[l][0]-u*_,n,t[l][1]+d*_])}for(let l=r;l<a-1;l++)this.quad(o[l],o[l+1],c[l+1],c[l],s,!0);return this}geometria(){let t=new ye;return t.setAttribute("position",new _e(new Float32Array(this.p),3)),t.setAttribute("normal",new _e(new Float32Array(this.n),3)),t.setAttribute("color",new _e(new Float32Array(this.c),3)),t}malla(t,e=!0,n=!0){let s=new Zt(this.geometria(),t);return s.castShadow=e,s.receiveShadow=n,s.frustumCulled=!1,s}get tris(){return this.p.length/9}};var Yn={cl:{s0:-300,ds:4,p:[[-233.1,190.2],[-229.8,187.9],[-226.6,185.7],[-223.3,183.4],[-220,181.1],[-216.7,178.8],[-213.5,176.5],[-210.2,174.2],[-206.9,171.9],[-203.6,169.6],[-200.3,167.3],[-197.1,165],[-193.8,162.7],[-190.5,160.4],[-187.2,158.1],[-183.9,155.9],[-180.6,153.6],[-177.4,151.3],[-174.1,149],[-170.8,146.7],[-167.5,144.4],[-164.2,142.2],[-160.9,139.9],[-157.7,137.6],[-154.4,135.3],[-151.1,133],[-147.9,130.6],[-144.6,128.3],[-141.3,126],[-138.1,123.7],[-134.8,121.4],[-131.6,119.1],[-128.3,116.7],[-125.1,114.4],[-121.8,112.1],[-118.5,109.8],[-115.3,107.4],[-112,105.1],[-108.8,102.8],[-105.5,100.5],[-102.3,98.1],[-99,95.8],[-95.8,93.5],[-92.5,91.1],[-89.3,88.8],[-86,86.5],[-82.8,84.2],[-79.5,81.8],[-76.2,79.5],[-73,77.2],[-69.7,74.9],[-66.5,72.5],[-63.2,70.2],[-60,67.9],[-56.8,65.5],[-53.6,63.1],[-50.4,60.7],[-47.2,58.3],[-44.1,55.8],[-41,53.2],[-38,50.5],[-35,47.9],[-32.1,45.2],[-29.3,42.3],[-26.5,39.4],[-23.8,36.5],[-21,33.6],[-18.5,30.5],[-16.2,27.2],[-13.9,24],[-11.6,20.7],[-9.3,17.4],[-7.4,13.9],[-5.6,10.4],[-3.7,6.8],[-1.9,3.3],[-.9,-.4],[0,-4.1],[1,-7.8],[2,-11.4],[2.6,-15.2],[2.9,-18.9],[3.3,-22.7],[3.7,-26.5],[4.1,-30.3],[4.4,-34.1],[4.8,-37.8],[5.2,-41.6],[5.6,-45.4],[5.5,-49.2],[5.3,-53],[5.2,-56.8],[5.1,-60.6],[5,-64.4],[4.9,-68.2],[4.8,-72],[4.6,-75.8],[4.5,-79.6],[4.4,-83.4],[4.3,-87.1],[3.8,-90.9],[3.4,-94.7],[2.9,-98.5],[2.4,-102.2],[1.9,-106],[1.5,-109.8],[1,-113.5],[.5,-117.3],[0,-121.1],[-.4,-124.8],[-.9,-128.6],[-1.4,-132.4],[-1.9,-136.1],[-2.5,-139.9],[-3,-143.6],[-3.5,-147.4],[-4,-151.2],[-4.6,-154.9],[-5.1,-158.7],[-5.6,-162.4],[-6.1,-166.2],[-6.7,-170],[-7.2,-173.7],[-7.7,-177.5],[-8.3,-181.2],[-8.8,-185],[-9.4,-188.8],[-10,-192.5],[-10.5,-196.3],[-11.1,-200],[-11.6,-203.8],[-12.2,-207.5],[-12.7,-211.3],[-13.3,-215.1],[-13.8,-218.8],[-14.4,-222.6],[-14.9,-226.3],[-15.5,-230.1],[-16.1,-233.8],[-16.6,-237.6],[-17.2,-241.3],[-17.8,-245.1],[-18.4,-248.8],[-18.9,-252.6],[-19.5,-256.4],[-20.1,-260.1],[-20.7,-263.9],[-21.2,-267.6],[-21.8,-271.4],[-22.4,-275.1],[-22.9,-278.9],[-23.5,-282.6],[-24.1,-286.4],[-24.7,-290.1],[-25.2,-293.9],[-25.8,-297.6],[-26.5,-301.9],[-27.3,-306.8],[-28,-311.6],[-28.8,-316.4],[-29.6,-321.2],[-30.3,-326.1],[-31.1,-330.9],[-31.9,-335.7],[-32.6,-340.6],[-33.4,-345.4],[-34.2,-350.2],[-34.9,-355],[-35.7,-359.9],[-36.5,-364.7],[-37.3,-369.5],[-38.1,-374.3],[-38.9,-379.1],[-39.7,-384],[-40.5,-388.8],[-41.3,-393.6],[-42.1,-398.4],[-43,-403.2],[-43.8,-408.1],[-44.6,-412.9],[-45.4,-417.7],[-46.2,-422.5],[-47.1,-427.3],[-47.9,-432.2],[-48.7,-437],[-49.5,-441.4],[-50.1,-444.9],[-50.6,-448.3],[-51.2,-451.8],[-51.8,-455.2],[-52.4,-458.6],[-52.9,-462.1],[-53.5,-465.5],[-54.1,-469],[-54.7,-472.4],[-55.2,-475.8],[-55.8,-479.3],[-56.4,-482.7],[-57,-486.1],[-57.6,-489.6],[-58.1,-493],[-58.7,-496.5],[-59.3,-499.9],[-59.8,-503.3],[-60.4,-506.8],[-60.9,-510.2],[-61.5,-513.7],[-62.1,-517.1],[-62.6,-520.5],[-63.2,-524],[-63.8,-527.4],[-64.3,-530.9],[-64.9,-534.3],[-65.4,-537.7],[-66,-541.2],[-66.6,-544.6],[-67.1,-548.1],[-67.7,-551.5],[-68.2,-555],[-68.8,-558.4],[-69.4,-561.8],[-70,-565.3],[-70.5,-568.7],[-71.1,-572.2],[-71.7,-575.6],[-72.2,-579],[-72.8,-582.5],[-73.4,-585.9],[-73.9,-589.3],[-74.5,-592.8],[-75.1,-596.2],[-75.7,-599.7],[-76.2,-603.1],[-76.9,-606.5],[-77.5,-610],[-78.1,-613.4],[-78.7,-616.8],[-79.3,-620.3],[-80,-623.7],[-80.6,-627.1],[-81.2,-630.7],[-81.9,-634.8],[-82.6,-638.8],[-83.3,-642.8],[-84,-646.9],[-84.7,-650.9],[-85.4,-655],[-86.1,-659],[-86.8,-663.1],[-87.5,-667.1],[-88.2,-671.2],[-88.9,-675.2],[-89.6,-679.3],[-90.2,-683.3],[-90.9,-687.4],[-91.6,-691.4],[-92.2,-695.5],[-92.9,-699.5],[-93.6,-703.6],[-94.2,-707.6],[-94.9,-711.7],[-95.6,-715.7],[-96.3,-719.8],[-96.9,-723.8],[-97.6,-727.9],[-98.3,-731.9],[-98.9,-736],[-99.6,-740.1],[-100.3,-744.1],[-100.9,-748.2],[-101.6,-752.2],[-102.3,-756.3],[-103,-760.3],[-103.6,-764.4],[-104.3,-768.4],[-105,-772.5],[-105.6,-776.5],[-106.3,-780.6],[-107,-784.6],[-107.6,-788.7],[-108.3,-792.7],[-109,-796.8],[-109.6,-800.8],[-110.3,-804.9],[-111,-808.9],[-111.7,-813],[-112.3,-817],[-113,-821.1],[-113.7,-825.1],[-114.3,-829.2],[-115,-833.2],[-115.7,-837.3],[-116.3,-841.4],[-117,-845.4],[-117.7,-849.5],[-118.3,-853.5],[-119,-857.6],[-119.7,-861.8],[-120.4,-866.1],[-121.2,-870.3],[-121.9,-874.6],[-122.6,-878.8],[-123.3,-883.1],[-124,-887.3],[-124.7,-891.6],[-125.4,-895.8],[-126.1,-900],[-126.8,-904.3],[-127.5,-908.5],[-128.2,-912.8],[-129,-917],[-129.7,-921.3],[-130.4,-925.5],[-131.1,-929.7],[-131.8,-934],[-132.5,-938.2],[-133.2,-942.5],[-133.9,-946.7],[-134.6,-951],[-135.3,-955.2],[-136,-959.5],[-136.7,-963.7],[-137.4,-967.9],[-138.1,-972.2],[-138.8,-976.4],[-139.5,-980.7],[-140.2,-984.9],[-140.9,-989.2],[-141.6,-993.4],[-142.3,-997.7],[-143,-1001.9],[-143.7,-1006.1],[-144.4,-1010.4],[-145.1,-1014.6],[-145.8,-1018.9],[-146.5,-1023.1],[-147.2,-1027.4],[-147.9,-1031.6],[-148.6,-1035.9],[-149.3,-1040.1],[-150,-1044.4],[-150.7,-1048.6],[-151.4,-1052.9],[-152.1,-1057.1],[-152.7,-1061.3],[-153.4,-1065.6],[-154.1,-1069.8],[-154.8,-1074.1],[-155.5,-1078.3],[-156.2,-1082.6],[-156.9,-1086.8],[-157.6,-1091.1],[-158.3,-1095.3],[-158.9,-1099.6],[-159.6,-1103.8],[-160.3,-1108.1],[-161,-1112.3],[-161.7,-1116.6],[-162.4,-1120.8],[-163.1,-1125.1],[-163.7,-1129.3],[-164.4,-1133.5],[-165.1,-1137.8],[-165.8,-1142],[-166.5,-1146.3],[-167.2,-1150.5],[-167.9,-1154.8],[-168.6,-1159],[-169.3,-1163.3],[-170,-1167.5],[-170.7,-1171.7],[-171.5,-1176],[-172.2,-1180.2],[-172.9,-1184.5],[-173.6,-1188.7],[-174.3,-1193],[-175.1,-1197.2],[-175.8,-1201.4],[-176.5,-1205.7],[-177.2,-1209.9],[-177.9,-1214.2],[-178.6,-1218.4],[-179.3,-1222.7],[-180,-1226.9],[-180.6,-1230.9],[-181.2,-1234.9],[-181.8,-1238.8],[-182.4,-1242.8],[-183.1,-1246.7],[-183.7,-1250.7],[-184.3,-1254.6],[-184.9,-1258.6],[-185.6,-1262.5],[-186.2,-1266.5],[-186.9,-1270.4],[-187.6,-1274.4],[-188.3,-1278.3],[-189,-1282.3],[-189.6,-1286.2],[-190.3,-1290.1],[-191,-1294.1],[-191.7,-1298],[-192.4,-1302],[-193,-1305.9],[-193.7,-1309.9],[-194.4,-1313.8],[-195.1,-1317.7],[-195.7,-1321.7],[-196.4,-1325.6],[-197.1,-1329.6],[-197.8,-1333.5],[-198.4,-1337.5],[-199.1,-1341.4],[-199.8,-1345.3],[-200.5,-1349.3],[-201.1,-1353.2],[-201.8,-1357.2],[-202.5,-1361.1],[-203.1,-1365.1],[-203.8,-1369],[-204.5,-1372.9],[-205.2,-1376.9],[-205.8,-1380.8],[-206.5,-1384.8],[-207.2,-1388.7],[-207.8,-1392.7],[-208.5,-1396.6],[-209.1,-1400.5],[-209.8,-1404.5],[-210.4,-1408.4],[-211.1,-1412.4],[-211.8,-1416.3],[-212.4,-1420.3],[-213.1,-1424.2],[-213.7,-1428.2],[-214.4,-1432.1],[-215,-1436.1],[-215.7,-1440],[-216.3,-1444],[-217,-1447.9],[-217.6,-1451.8],[-218.3,-1455.8],[-219,-1459.7],[-219.6,-1463.7],[-220.2,-1467.6],[-220.9,-1471.6],[-221.5,-1475.5],[-222.1,-1479.5],[-222.8,-1483.4],[-223.4,-1487.4],[-224.1,-1491.3],[-224.7,-1495.3],[-225.3,-1499.2],[-226,-1503.2],[-226.6,-1507.1],[-227.2,-1511.1],[-227.9,-1515],[-228.5,-1519],[-229.1,-1522.9],[-229.8,-1526.9],[-230.4,-1530.8],[-231.1,-1534.8],[-231.7,-1538.7],[-232.3,-1542.7],[-233,-1546.6],[-233.6,-1550.6]]},calles:[{k:"tertiary",w:8,p:[[36.9,-1385.3],[31.2,-1375.2],[29.4,-1302.2],[24.8,-1286.4],[16.2,-1272.3],[4.9,-1259.4],[-17.4,-1246.8],[-132.3,-1231.5]],u:1},{k:"secondary",w:9,p:[[-228.3,-1216.5],[-437.8,-1191.3],[-568.9,-1179.1],[-622.7,-1169.4]],u:1},{k:"primary_link",w:5.5,p:[[-194,-1260.7],[-204,-1236.5],[-213.6,-1224.4]],u:1},{k:"secondary",w:9,p:[[-128,-1219.3],[-17.2,-1233.2],[2.2,-1241.3],[19.6,-1253.5],[32.5,-1268.2],[40.3,-1284.6],[45.4,-1301.5],[46.4,-1324.1],[40.2,-1474.7],[35.2,-1490.5]],u:1},{k:"primary_link",w:5.5,p:[[-161.1,-1172.6],[-154.9,-1189.8],[-141.8,-1205.2]],u:1},{k:"secondary",w:9,p:[[35.2,-1490.5],[33.2,-1475],[39.7,-1324.1],[38.7,-1302.7],[26.8,-1271.9],[15,-1258.5],[-1.1,-1247.2],[-19,-1239.7],[-128.7,-1226]],u:1},{k:"secondary",w:9,p:[[-622.7,-1169.4],[-597.3,-1168.1],[-577,-1170.1],[-227.5,-1209.9]],u:1},{k:"tertiary",w:8,p:[[-132.3,-1231.5],[-217.5,-1224.2]],u:1},{k:"tertiary",w:8,p:[[-528.2,-1175.2],[-493.7,-1169.3],[-416,-1178.7],[-200.7,-1198.6],[-185.6,-1203.4],[-167,-1205.3]],u:1},{k:"tertiary",w:8,p:[[382.1,-315],[423.2,-310.3],[522.5,-306.9],[587.7,-302],[608.9,-296.2],[624.6,-288.5],[635.6,-271.5],[641.2,-256.9],[643.6,-255.6],[719,-238.6],[766.3,-166.3]],u:1},{k:"tertiary",w:8,p:[[66.9,-439.6],[88.6,-431.9],[210.7,-375.4],[311.2,-332.2],[382.1,-315]],u:1},{k:"secondary",w:9,p:[[-1468.6,-1077.6],[-1442.6,-1078.7],[-1375.2,-1088],[-1135.1,-1114.4],[-942.5,-1132.9],[-622.7,-1169.4]],u:0},{k:"tertiary",w:8,p:[[55.2,-438.3],[66.9,-439.6]],u:1},{k:"tertiary",w:8,p:[[67.4,-444.5],[9.5,-447.6]],u:1},{k:"tertiary",w:8,p:[[-40.6,-432.4],[-24.9,-428.1],[11.4,-431.2]],u:1},{k:"residential",w:6,p:[[-66.2,-596.9],[83.6,-566.5],[141.6,-557.7],[207.7,-551.5],[280.3,-550.8],[369.6,-567.1],[417.9,-583.7],[538.1,-631.7]],u:1},{k:"residential",w:6,p:[[-45.4,63.2],[-23.8,55.1],[32.4,15.2]],u:1},{k:"residential",w:6,p:[[45.4,3.9],[125.3,-59.1],[231.3,-154.2],[235.3,-163.1],[250.5,-178],[330.6,-250.7],[360.7,-284.3],[382.1,-315]],u:0},{k:"tertiary",w:8,p:[[98.7,475.8],[245.2,531.6],[305.2,557.1],[364.5,598.9]],u:0},{k:"tertiary",w:8,p:[[-194.1,172.1],[-172.4,194.9],[-117.2,266.2],[-7.1,390.6],[65.9,456.8]],u:0},{k:"residential",w:6,p:[[107.1,239.3],[59.6,164.8],[30.1,3],[20.9,-39.3],[14.3,-44.6]],u:0},{k:"tertiary",w:8,p:[[-203.2,160],[-194.1,172.1]],u:0},{k:"tertiary_link",w:5.5,p:[[-132.3,-1231.5],[-128.3,-1206.7]],u:1},{k:"residential",w:6,p:[[-113.8,-871.6],[-128.1,-869.2]],u:0},{k:"tertiary_link",w:5.5,p:[[-214.1,-1197.6],[-217.5,-1224.2]],u:1},{k:"tertiary",w:8,p:[[562,-919.2],[535.5,-861],[522.6,-841.1],[504.9,-828.7],[470.6,-813.4],[7.7,-673.3],[-76.8,-650.3]],u:0},{k:"residential",w:6,p:[[-1.9,-622.6],[9.5,-447.6]],u:0},{k:"residential",w:6,p:[[-21.6,-313.7],[-35.6,-319.9]],u:0},{k:"residential",w:6,p:[[-152,125.1],[-144.1,136.6]],u:1},{k:"tertiary",w:8,p:[[-217.5,-1224.2],[-427.9,-1202.3],[-496.1,-1192.9],[-519.8,-1183.9]],u:1},{k:"primary_link",w:5.5,p:[[-200.7,-1198.6],[-188.2,-1189.3],[-181.5,-1179.1]],u:1},{k:"primary_link",w:5.5,p:[[-143.5,-1230.6],[-159.8,-1240.4],[-175.4,-1256.3]],u:1},{k:"residential",w:6,p:[[-120,-904.9],[168.4,-895.9],[241,-898],[349.9,-895.5],[406.8,-886.4]],u:0},{k:"residential",w:6,p:[[-103.2,-904.4],[7.7,-673.3],[32.1,-627.9]],u:0},{k:"residential",w:6,p:[[-67.8,-830.7],[97.7,-898.3]],u:0},{k:"residential",w:6,p:[[-28.8,-749.8],[448.7,-899.4]],u:0},{k:"residential",w:6,p:[[142.9,-804.3],[172.9,-723.8]],u:0},{k:"tertiary",w:8,p:[[497.3,504],[525.6,598.7],[582.4,637.4],[620.7,671.8],[684.8,734.4],[710,802.5],[729.1,842.9],[752.1,864.7],[808.6,906.9],[953.7,1004.2],[978.5,1017.8],[1039.4,1044.8],[1089.3,1072.6],[1174.9,1131.9],[1219.8,1154.2],[1236.8,1157.1],[1290.2,1154.2],[1353.7,1158.7]],u:0},{k:"residential",w:6,p:[[309,497.4],[396.6,564.6]],u:0},{k:"residential",w:6,p:[[497.3,504],[526.8,500.2],[544.2,500.5],[604.2,510],[653.5,530.1],[719.9,567.4],[770.8,611.2],[830.9,622],[909.6,643.5],[1011.3,680.3],[1103.9,677.5],[1147,684.5],[1162.5,683.8],[1199.6,669.9],[1217.6,668.1],[1236.8,670.3]],u:0},{k:"residential",w:6,p:[[495.3,145.4],[475.1,174.2],[420.9,201.9]],u:0},{k:"residential",w:6,p:[[336,262.5],[384.9,231.7],[404.3,209.8],[420.9,201.9]],u:0},{k:"residential",w:6,p:[[116,-51.5],[291.1,54],[350.2,75.5],[453.5,104.8]],u:0},{k:"residential",w:6,p:[[495.3,145.4],[500,138.4],[500.1,130.8],[496.2,123.6],[462.3,106.3],[453.5,104.8]],u:1},{k:"residential",w:6,p:[[495.5,138.9],[511.6,138.5],[520,135.2]],u:0},{k:"residential",w:6,p:[[171.5,-99.5],[296.4,-72.1],[352.5,-63.4],[405.9,-57.8],[553.8,-34.4]],u:0},{k:"residential",w:6,p:[[387.8,85.4],[378.8,120.2],[377.5,152.3],[361.4,184.4],[322.1,170.1],[296.4,222.1]],u:0},{k:"residential",w:6,p:[[130.3,215.9],[162.8,213.3],[255,149.6],[273.9,149.2],[332.4,109],[350.2,75.5]],u:0},{k:"residential",w:6,p:[[-143.4,484.9],[107.1,239.3],[291.1,54],[398.3,-58.6]],u:0},{k:"track",w:3.2,p:[[-272,514.4],[-267.1,492.7],[-250.4,465.6],[-218.1,439.2],[-181.4,434.2],[-126.5,468.4]],u:0},{k:"track",w:3.2,p:[[-143.4,484.9],[-131.3,541],[-51.2,560.4]],u:0},{k:"residential",w:6,p:[[93.5,76.3],[93.5,76.3]],u:0},{k:"residential",w:6,p:[[122.3,176.5],[122.3,176.5]],u:0},{k:"residential",w:6,p:[[143.6,37],[143.6,37]],u:0},{k:"residential",w:6,p:[[219.1,9.5],[208.6,35],[171.6,60.3],[159.2,83.4],[144.1,95.7],[122.2,92.3],[97.8,73.3]],u:0},{k:"residential",w:6,p:[[145.7,18.7],[139.7,7.4],[119.3,-1.3],[96.6,19.6],[100.7,42.4],[92.9,60.6]],u:0},{k:"residential",w:6,p:[[84.1,72.6],[93.5,156.6],[108.3,166.4]],u:0},{k:"residential",w:6,p:[[125.4,162.9],[185.5,113.8],[193.8,90.7],[217.9,74.9],[221.8,46.4],[208.6,35]],u:0},{k:"residential",w:6,p:[[217.9,74.9],[233.3,67.8],[235.3,54.2],[221.8,46.4]],u:0},{k:"residential",w:6,p:[[166.3,-57.1],[190,-72.6],[227.8,-44.7],[265.8,-29.2],[294.4,-47.1],[311.4,-50.8]],u:0},{k:"residential",w:6,p:[[222,-68.4],[221.3,-48.6]],u:0},{k:"residential",w:6,p:[[219.1,9.5],[300.4,-23],[352.5,-63.4]],u:0},{k:"residential",w:6,p:[[393.6,86.9],[407.5,-9.5],[405.9,-57.8]],u:0},{k:"residential",w:6,p:[[405.9,-57.8],[413.1,-179.5],[420.6,-238.5]],u:1},{k:"residential",w:6,p:[[231.3,-154.2],[275.1,-104],[279.3,-101.5]],u:0},{k:"residential",w:6,p:[[250.5,-178],[349.6,-124.7],[353.1,-124.9]],u:0},{k:"residential",w:6,p:[[574.1,-219.4],[516.1,-227.8],[420.6,-238.5],[399.5,-238.7],[330.6,-250.7]],u:1},{k:"residential",w:6,p:[[409.6,-131.9],[516.1,-136.1],[553.8,-134.5]],u:0},{k:"residential",w:6,p:[[425.6,-341.5],[460.2,-360.1],[497.9,-384.5],[545,-398],[551.3,-397]],u:0},{k:"residential",w:6,p:[[448.7,-899.4],[560.9,-927.3]],u:0},{k:"residential",w:6,p:[[40,-613.1],[51.6,-610.2],[114,-604.4],[226.7,-605.3],[269.9,-602.1],[292.8,-608.4],[389.6,-659],[423.7,-682.2],[441.7,-690.8],[487.6,-697.8],[502.7,-705.3]],u:0},{k:"residential",w:6,p:[[538.1,-631.7],[502.7,-705.3],[479.2,-768.1],[470.6,-813.4],[398.7,-1087.6],[363.5,-1246.3],[357.6,-1266.5],[343.2,-1283.8],[312.6,-1327.2],[304.2,-1345],[294,-1379.4],[286.9,-1394.8],[275.9,-1409.5],[267.1,-1429.8],[262.8,-1467.7],[264.5,-1488.3],[272.3,-1510.9],[289,-1544.1],[329.3,-1639]],u:0},{k:"residential",w:6,p:[[-141.6,-1043.3],[7.6,-1062.1],[249.1,-1089.3],[385.6,-1141.9]],u:0},{k:"residential",w:6,p:[[-41.5,-902.7],[-66.2,-1052.8]],u:1},{k:"residential",w:6,p:[[7.6,-1062.1],[30.6,-900.6]],u:0},{k:"residential",w:6,p:[[76.4,-1070.1],[97.7,-898.3]],u:0},{k:"residential",w:6,p:[[148.9,-1078.3],[168.4,-895.9]],u:0},{k:"residential",w:6,p:[[199,-1084],[253.2,-838.6]],u:0},{k:"residential",w:6,p:[[285.3,-1103.2],[357,-870.9]],u:0},{k:"residential",w:6,p:[[293.9,-851.2],[321.4,-767.1]],u:0},{k:"residential",w:6,p:[[32.1,-627.9],[310,-707.4]],u:0},{k:"residential",w:6,p:[[308.5,-763.1],[313.1,-619.2]],u:0},{k:"residential",w:6,p:[[357,-870.9],[384.9,-787.7],[389.6,-659],[408.9,-626.1],[414.2,-611.4],[417.9,-583.7]],u:0},{k:"residential",w:6,p:[[535.5,-861],[561,-799.8],[552.1,-785.7],[498,-720.3]],u:0},{k:"residential",w:6,p:[[51,-1282.7],[69.9,-1274],[199,-1084]],u:0},{k:"residential",w:6,p:[[76.4,-1070.1],[90.1,-1084.8],[234.7,-1178.6],[354.5,-1270.2]],u:0},{k:"residential",w:6,p:[[71.8,-1468.7],[278.6,-1100.7]],u:0},{k:"residential",w:6,p:[[71.8,-1468.7],[67.1,-1476.8],[87.2,-1595.1],[116.9,-1718.2],[194,-1875.2]],u:0},{k:"residential",w:6,p:[[28.5,-1693.1],[102.8,-1662.2],[276,-1581.4],[299.2,-1567.2]],u:0},{k:"residential",w:6,p:[[71.8,-1468.7],[160.8,-1512.2],[267.3,-1584.6]],u:0},{k:"residential",w:6,p:[[160.8,-1512.2],[240.8,-1486.8],[251.4,-1480.7],[262.8,-1467.7]],u:0},{k:"residential",w:6,p:[[55.1,-1321.8],[120.4,-1383.6],[148.5,-1406.4],[159.1,-1412.7],[206,-1453.1],[240.8,-1486.8]],u:0},{k:"residential",w:6,p:[[69.9,-1274],[210.7,-1357.9],[222,-1370.2],[234.4,-1406.5],[267.1,-1429.8]],u:0},{k:"residential",w:6,p:[[206,-1453.1],[234.4,-1406.5]],u:0},{k:"residential",w:6,p:[[280.8,-1529],[307.1,-1471.2],[324.3,-1440.5],[329.9,-1436.2],[351.7,-1429.7],[390.9,-1414.3],[406.7,-1403.3],[441.7,-1332.4],[447.8,-1297.4],[452.3,-1210.7],[530,-1070.7],[557.3,-974.5],[560.5,-952.9],[562,-919.2]],u:0},{k:"residential",w:6,p:[[-232.1,-1588.3],[30.6,-1629.8]],u:0},{k:"residential",w:6,p:[[-129.7,-1767.4],[-85.9,-1502.5]],u:0},{k:"residential",w:6,p:[[14.1,-1627.2],[20.5,-1519.5],[16.9,-1513.2]],u:0},{k:"residential",w:6,p:[[16.8,-1593],[87.2,-1595.1]],u:0},{k:"residential",w:6,p:[[-116.2,-1682.2],[-58.8,-1697.1],[28,-1708.1]],u:0},{k:"residential",w:6,p:[[-295.9,-1972],[-278.3,-1947.2],[-270.5,-1930.6],[-268.4,-1919.9],[-240.6,-1750.8],[-249.3,-1699.5]],u:0},{k:"residential",w:6,p:[[284.5,-1672.4],[281.7,-1745.1],[283.6,-1764],[312.2,-1866.9],[340.7,-1953.1],[375.5,-1996],[381.5,-2028.4],[389.2,-2096.3]],u:0},{k:"residential",w:6,p:[[207.3,-1709.1],[244,-1694.8],[261.7,-1683.6],[284.5,-1672.4],[322.6,-1647.4],[329.3,-1639]],u:0},{k:"residential",w:6,p:[[242.1,-1667.5],[261.7,-1683.6]],u:0},{k:"residential",w:6,p:[[-368.2,-1899.2],[-354.1,-1791.5],[-316.8,-1575.5],[-301.2,-1472.6],[-303.2,-1442.2],[-299,-1428.1]],u:0},{k:"residential",w:6,p:[[-299,-1428.1],[-292.5,-1405.8]],u:0},{k:"residential",w:6,p:[[-420.2,-1506.5],[-392,-1535.9],[-366.6,-1551.7],[-250.5,-1607]],u:0},{k:"residential",w:6,p:[[-408.8,-1646.9],[-364.6,-1670.8],[-334.8,-1682.7],[-265,-1695.6]],u:0},{k:"residential",w:6,p:[[-605.4,-2079.4],[-565,-1983.8],[-476.4,-1792.9],[-459.2,-1762.4],[-421.1,-1668.9],[-408.8,-1646.9],[-366.6,-1551.7]],u:0},{k:"residential",w:6,p:[[-405.4,-1764.5],[-390,-1723.7],[-364.6,-1670.8]],u:0},{k:"residential",w:6,p:[[-117.5,-317.8],[-258.7,-1193.5]],u:1},{k:"residential",w:6,p:[[-328.9,-1186.9],[-187.5,-320.1]],u:1},{k:"residential",w:6,p:[[-280.1,-333.7],[-291.2,-395.4],[-416,-1178.7]],u:1},{k:"residential",w:6,p:[[-507.7,-1170.5],[-369.5,-325.1]],u:1},{k:"residential",w:6,p:[[-469.3,-366.1],[-597.3,-1168.1]],u:1},{k:"residential",w:6,p:[[-688.6,-1161.1],[-575.2,-461],[-559,-352.8],[-561.2,-343.9]],u:1},{k:"residential",w:6,p:[[-128.1,-869.2],[-885.8,-745.3]],u:1},{k:"residential",w:6,p:[[-239.4,-1073.9],[-928.8,-962.4]],u:1},{k:"residential",w:6,p:[[-913,-852.2],[-221.8,-964.9]],u:1},{k:"residential",w:6,p:[[-867.3,-640.1],[-110.9,-759.8]],u:1},{k:"residential",w:6,p:[[-102.1,-651],[-858.4,-528.2]],u:1},{k:"residential",w:6,p:[[-831.9,-420.8],[-668.2,-445.8],[-74.7,-542.9]],u:1},{k:"residential",w:6,p:[[-68.3,-431.2],[-559,-352.8],[-593.8,-345.7]],u:1},{k:"residential",w:6,p:[[-738.7,-331.8],[-712.2,-334.8],[-644.8,-335],[-64,-315.5],[-47.1,-315.9],[-40.5,-319.3]],u:1},{k:"residential",w:6,p:[[-561.2,-343.9],[-568.1,-292.5],[-573.8,-214.1],[-579.7,-170.5],[-628.9,76.5]],u:0},{k:"residential",w:6,p:[[-674.7,-293.1],[-568.1,-292.5]],u:0},{k:"residential",w:6,p:[[-682.6,-254.3],[-571,-252.5]],u:0},{k:"residential",w:6,p:[[-690.4,-216.1],[-573.8,-214.1]],u:0},{k:"residential",w:6,p:[[-698.8,-174.8],[-579.7,-170.5]],u:0},{k:"residential",w:6,p:[[-728,-108.1],[-598,-81.8]],u:0},{k:"residential",w:6,p:[[-618.4,18.3],[-749.9,-9.2]],u:0},{k:"residential",w:6,p:[[-626.2,61.2],[-757.6,32.9]],u:0},{k:"residential",w:6,p:[[-251.1,-169],[-11.7,-167.9]],u:0},{k:"residential",w:6,p:[[-11.7,-167.9],[-177.6,-51.1],[-247.9,-4.6]],u:0},{k:"residential",w:6,p:[[-251.1,-169],[-201,-85],[-177.6,-51.1]],u:0},{k:"residential",w:6,p:[[-205.4,-168.8],[-144.6,-74.4]],u:0},{k:"residential",w:6,p:[[-87.2,-168.3],[-135.6,-130.7]],u:0},{k:"residential",w:6,p:[[-154.9,-167.7],[-146.4,-146.1],[-128.9,-117.8],[-111.1,-98.8]],u:0},{k:"residential",w:6,p:[[-262.4,-41.7],[-201,-85]],u:0},{k:"residential",w:6,p:[[-158.7,106.8],[-238.6,-9.8],[-318.2,-120.6],[-334.7,-120.4]],u:1},{k:"residential",w:6,p:[[-334.7,-120.4],[-247.9,-4.6],[-166.4,111.7]],u:1},{k:"residential",w:6,p:[[-454.3,-119.6],[-465.4,-87],[-417.3,-19.7]],u:0},{k:"residential",w:6,p:[[-451.2,3],[-362.3,132.1]],u:0},{k:"track",w:3.2,p:[[-566.3,-170.5],[-576,-101]],u:0},{k:"residential",w:6,p:[[-341,232.2],[-158.7,106.8]],u:0},{k:"residential",w:6,p:[[-372.1,188],[-189.6,60.4]],u:0},{k:"residential",w:6,p:[[-395.4,155],[-252.2,56.1]],u:0},{k:"residential",w:6,p:[[-383.9,100.7],[-275.1,23.5]],u:0},{k:"residential",w:6,p:[[-406,68.7],[-296.9,-7.7]],u:0},{k:"residential",w:6,p:[[-427.8,37],[-278.9,-64.9]],u:0},{k:"residential",w:6,p:[[-318.2,-38],[-229.6,88.4]],u:0},{k:"residential",w:6,p:[[-486.2,26.4],[-311.2,-90.6]],u:0},{k:"residential",w:6,p:[[83.6,-566.5],[67.4,-444.5]],u:0},{k:"residential",w:6,p:[[207.7,-551.5],[203.1,-445.4],[184.9,-388.1]],u:0},{k:"residential",w:6,p:[[315.5,-556.5],[348.2,-322.2]],u:0},{k:"residential",w:6,p:[[45.9,299.8],[65.9,321.5],[87.4,348.7]],u:0},{k:"residential",w:6,p:[[37.2,412.8],[59.4,396.4],[87.4,348.7],[126.6,321]],u:0},{k:"residential",w:6,p:[[35.7,360.6],[65.9,321.5],[108.9,292.7]],u:0},{k:"residential",w:6,p:[[5.7,-124.8],[125.3,-59.1]],u:0},{k:"unclassified",w:6.5,p:[[8.2,-306],[3.3,-202.8],[-2.5,-181.4]],u:0},{k:"residential",w:6,p:[[127.2,-1496.1],[135.3,-1447.6],[148.5,-1406.4]],u:0},{k:"residential",w:6,p:[[159.1,-1412.7],[199.4,-1351.7]],u:0},{k:"living_street",w:5,p:[[-12.5,13.8],[-27,16.9],[-43.7,35.8],[-47.2,52.7]],u:0},{k:"residential",w:6,p:[[-69.4,452.5],[-7.1,390.6]],u:0},{k:"residential",w:6,p:[[800.4,-26.9],[772,2.9],[717.5,113.5],[638.2,169.3],[460,306.4]],u:0},{k:"residential",w:6,p:[[279.3,-101.5],[305.3,-148.5]],u:0},{k:"residential",w:6,p:[[332.4,-298.9],[331.1,-295],[298.2,-262.7],[200.2,-186]],u:0},{k:"residential",w:6,p:[[317.1,-239.7],[310.1,-247.5]],u:0},{k:"residential",w:6,p:[[236,-334.5],[332.4,-298.9],[350.5,-294.4]],u:0},{k:"residential",w:6,p:[[225.8,-291.4],[244.6,-331.6]],u:0},{k:"residential",w:6,p:[[138.1,-604.6],[311.8,-656.6]],u:0},{k:"residential",w:6,p:[[289,-1544.1],[300.9,-1540.2],[313.9,-1540.9],[346.4,-1560.4],[367.1,-1565.7],[419.6,-1558.1],[462,-1561.4]],u:0},{k:"residential",w:6,p:[[-390,-1603.4],[-327.5,-1631.2]],u:0},{k:"residential",w:6,p:[[-420.2,-1506.5],[-439.2,-1499],[-459.9,-1494],[-562,-1485.4],[-605,-1485.1],[-708.5,-1471.2],[-744.5,-1469.4],[-793.4,-1459.2],[-993.2,-1440.9]],u:0},{k:"residential",w:6,p:[[-463.2,-1441.8],[-493.8,-1433.6],[-546.7,-1426.4],[-597.2,-1416.8],[-792.1,-1404.3],[-985.8,-1382.5]],u:0},{k:"residential",w:6,p:[[-1439.9,-1455.2],[-1345,-1462],[-1300.2,-1467.7],[-1283.8,-1474.7],[-1252.6,-1472.2],[-1201.3,-1473.7],[-1176,-1471.8],[-1127.4,-1486.7],[-1096.2,-1491.8],[-1064.8,-1495.3],[-1015.7,-1498.5],[-997.1,-1497.6],[-864.8,-1507.1],[-834.9,-1517],[-778.4,-1526.5],[-568.8,-1545.9],[-456.7,-1548.9]],u:0},{k:"residential",w:6,p:[[-591.5,-1348.9],[-803.5,-1326.8],[-976.5,-1304.6]],u:0},{k:"residential",w:6,p:[[-969.4,-1235.8],[-930.6,-1229.2],[-901.3,-1228.7],[-799.9,-1242.6],[-581,-1262.9]],u:0},{k:"residential",w:6,p:[[-421.1,-1668.9],[-491,-1626.2],[-529.6,-1617.3],[-620.5,-1610.3],[-741,-1592.6],[-761.4,-1581.7],[-781.4,-1575.5]],u:0},{k:"path",w:2,p:[[-585.1,-1613.9],[-573.9,-1637.3],[-551.1,-1659.5],[-533.9,-1684],[-527.9,-1708.9],[-503,-1737.3],[-498.8,-1746.6],[-476.9,-1753.2],[-459.2,-1762.4]],u:0},{k:"track",w:3.2,p:[[-440.7,-1275.2],[-445.6,-1314.1],[-445.8,-1356.3],[-450.3,-1384.2],[-459.3,-1409.2],[-463.2,-1441.8]],u:0},{k:"residential",w:6,p:[[-463.2,-1441.8],[-460.5,-1451.8],[-461.9,-1470.1],[-459.9,-1494]],u:0},{k:"residential",w:6,p:[[-588.2,-129.4],[-572.7,-125.4],[-454.3,-119.6]],u:0},{k:"residential",w:6,p:[[-564.7,-84.9],[-465.4,-87]],u:0},{k:"residential",w:6,p:[[-589.9,-120.8],[-329.2,248.9]],u:0},{k:"residential",w:6,p:[[21.1,171.3],[-117.2,266.2]],u:0},{k:"residential",w:6,p:[[21.1,171.3],[31.1,184.8],[59.6,164.8]],u:0},{k:"residential",w:6,p:[[21.1,171.3],[-24.8,101.7],[-51.8,68.2]],u:0},{k:"residential",w:6,p:[[-226.4,566.7],[-486.9,377.4]],u:0},{k:"pedestrian",w:4,p:[[425.6,-341.5],[425.6,-341.5]],u:0},{k:"residential",w:6,p:[[298.2,-262.7],[227.8,-289.3],[225.8,-291.4]],u:0},{k:"residential",w:6,p:[[193,-248],[184,-231],[183.5,-214.9],[200.2,-186],[219,-163.8]],u:0},{k:"residential",w:6,p:[[219,-163.8],[231.3,-154.2]],u:0},{k:"service",w:4.6,p:[[177.6,-105.1],[173.8,-108.3]],u:0},{k:"service",w:4.6,p:[[318.4,-330.2],[322.9,-364.8]],u:0},{k:"residential",w:6,p:[[456.2,298.3],[536.5,479.6]],u:0},{k:"residential",w:6,p:[[601.7,-453.7],[548.6,-456],[203.1,-445.4],[67.4,-444.5]],u:1},{k:"track",w:3.2,p:[[-581,-1262.9],[-455.1,-1272.5],[-440.7,-1275.2]],u:0},{k:"residential",w:6,p:[[-252.8,-1624.8],[-264.9,-1613.3],[-265.8,-1600.1]],u:1},{k:"residential",w:6,p:[[16.9,-1513.2],[13.4,-1511.2],[-68.6,-1497.9]],u:0},{k:"residential",w:6,p:[[-68.6,-1497.9],[29.4,-1302.2]],u:0},{k:"residential",w:6,p:[[344.7,-1718.7],[322.6,-1647.4]],u:0},{k:"residential",w:6,p:[[329.3,-1639],[414.4,-1795.9],[440.3,-1838.3],[527.8,-2051.1],[559,-2144.3]],u:0},{k:"residential",w:6,p:[[34.3,-1483.6],[55.3,-1482.2],[67.1,-1476.8]],u:0},{k:"residential",w:6,p:[[-85.9,-1502.5],[-81.8,-1498.1],[-68.6,-1497.9]],u:0},{k:"secondary",w:9,p:[[35.2,-1490.5],[17.7,-2022.9],[15.8,-2131.8],[24.7,-2165.2],[44.2,-2193.1],[77.9,-2220.1]],u:0},{k:"track",w:3.2,p:[[-566.3,-170.5],[-542,-124]],u:0},{k:"track",w:3.2,p:[[-579.7,-170.5],[-251.1,-169]],u:0},{k:"residential",w:6,p:[[-146.4,-146.1],[-158.3,-138.4]],u:0},{k:"residential",w:6,p:[[-334.7,-120.4],[-454.3,-119.6]],u:0},{k:"primary_link",w:5.5,p:[[-172.4,194.9],[-169,154.4]],u:1},{k:"residential",w:6,p:[[-166.4,111.7],[-156.7,117.4]],u:1},{k:"residential",w:6,p:[[-542,-124],[-451.2,3]],u:0},{k:"residential",w:6,p:[[453.5,104.8],[458,109.1],[492.1,129.7],[495.5,138.9],[495.3,145.4]],u:1},{k:"residential",w:6,p:[[274.4,507.8],[260.2,485.3]],u:0},{k:"residential",w:6,p:[[189,-8.3],[227.8,-44.7]],u:1},{k:"residential",w:6,p:[[224.7,-47],[184,-11.3]],u:1},{k:"residential",w:6,p:[[153.3,23.1],[189,-8.3]],u:1},{k:"residential",w:6,p:[[184,-11.3],[148.7,19.3]],u:1},{k:"residential",w:6,p:[[-5.3,-1.7],[7,2.2],[32.4,15.2]],u:1},{k:"residential",w:6,p:[[30.1,3],[-4.6,-4.8]],u:1},{k:"residential",w:6,p:[[520,135.2],[492.1,129.7]],u:0},{k:"residential",w:6,p:[[420.9,201.9],[417.5,213.7],[444.8,274.4]],u:0},{k:"residential",w:6,p:[[245.2,531.6],[274.4,507.8],[295.7,494.6]],u:0},{k:"residential",w:6,p:[[420.4,184.9],[420.9,201.9]],u:0},{k:"residential",w:6,p:[[353.1,-124.9],[355.8,-126.2],[371.9,-166.2]],u:0},{k:"unclassified",w:6.5,p:[[19,-431.9],[8.2,-306]],u:0},{k:"residential",w:6,p:[[9.1,-452.5],[-49.3,-483.1]],u:1},{k:"residential",w:6,p:[[524.6,-562.7],[502,-618.6]],u:1},{k:"residential",w:6,p:[[310.1,-247.5],[298.2,-262.7]],u:0},{k:"residential",w:6,p:[[210.7,-375.4],[183.7,-312]],u:0},{k:"residential",w:6,p:[[-459.9,-1494],[-453.2,-1519.1],[-456.7,-1548.9]],u:0},{k:"residential",w:6,p:[[-620.5,-1610.3],[-597.2,-1416.8],[-591.5,-1348.9],[-568.9,-1179.1]],u:0},{k:"residential",w:6,p:[[-278.7,-322.6],[-280.1,-333.7]],u:0},{k:"residential",w:6,p:[[32.4,15.2],[45.4,3.9]],u:1},{k:"residential",w:6,p:[[45.4,3.9],[30.1,3]],u:1},{k:"residential",w:6,p:[[-156.7,117.4],[-158.7,106.8]],u:1},{k:"service",w:4.6,p:[[33.1,-31.1],[54,-44.4],[72.5,-17.4]],u:0},{k:"service",w:4.6,p:[[20.9,-39.3],[33.1,-31.1],[51.5,-.9]],u:0},{k:"service",w:4.6,p:[[-520.8,425.5],[-565.3,455.3],[-556,469.1],[-463.7,407.4]],u:0},{k:"service",w:4.6,p:[[-520.8,425.5],[-479.2,396.7]],u:0},{k:"service",w:4.6,p:[[-533.9,409.8],[-520.8,425.5]],u:0},{k:"service",w:4.6,p:[[-496.7,384.2],[-456,412.7],[-452.8,418.7],[-454.2,429.4],[-483.1,449.8]],u:0},{k:"service",w:4.6,p:[[-5.3,-1.7],[-7.2,-25],[-43.7,-65.8]],u:0},{k:"service",w:4.6,p:[[-43.7,35.8],[-51.2,4.7],[-91.9,-60.8]],u:0},{k:"service",w:4.6,p:[[-90.5,82],[-113.9,37.2],[-89.3,21.5],[-57.4,59.9]],u:0},{k:"service",w:4.6,p:[[-177.4,-1266.3],[-136.4,-1273.9],[-108.4,-1263.5]],u:0},{k:"service",w:4.6,p:[[-39.7,-1107.9],[-41.8,-1161.9]],u:0},{k:"service",w:4.6,p:[[-57,-1105.6],[-55.7,-1135],[-58.5,-1159.8]],u:0},{k:"service",w:4.6,p:[[-70,-1103.9],[-73.5,-1157.9]],u:0},{k:"service",w:4.6,p:[[-87.1,-1101.6],[-89,-1130.9]],u:0},{k:"service",w:4.6,p:[[-153.6,-1123.1],[-89,-1130.9]],u:1},{k:"service",w:4.6,p:[[-89,-1130.9],[-89,-1130.9]],u:0},{k:"service",w:4.6,p:[[-149.1,-1093.4],[-23.1,-1110.1],[-24.2,-1164.1],[-29.6,-1218.9]],u:1},{k:"service",w:4.6,p:[[-75.2,108.4],[-52.1,94.5],[-40.6,111.7]],u:0},{k:"service",w:4.6,p:[[-85.2,93.5],[-63.3,126],[-24.8,101.7]],u:0},{k:"service",w:4.6,p:[[-161.3,149.1],[-137.4,152.7],[-97.4,124.7],[-94,100]],u:0},{k:"service",w:4.6,p:[[-144.8,230.5],[-57,172.3]],u:0},{k:"service",w:4.6,p:[[-154,218.7],[-166.8,229]],u:0},{k:"service",w:4.6,p:[[-166.8,229],[-166.8,229]],u:0},{k:"service",w:4.6,p:[[-417,364.9],[-384.8,402.7]],u:0},{k:"service",w:4.6,p:[[-452.9,353.6],[-432,374.1]],u:0},{k:"service",w:4.6,p:[[-432,374.1],[-432,374.1]],u:0},{k:"service",w:4.6,p:[[-644.3,513.6],[-644.3,513.6]],u:0},{k:"service",w:4.6,p:[[-176.6,-1410.8],[-183.9,-1429.5]],u:0},{k:"service",w:4.6,p:[[-202,-1399.4],[-141.6,-1426.5]],u:0},{k:"service",w:4.6,p:[[-186.9,-1317.1],[-136,-1325.1],[-130.8,-1308.4]],u:0},{k:"service",w:4.6,p:[[-181.1,-1285.4],[-117.2,-1290],[-99.1,-1235.3]],u:0},{k:"residential",w:6,p:[[-21.6,-313.7],[8.2,-306]],u:0},{k:"tertiary",w:8,p:[[364.5,598.9],[396.6,564.6],[479.9,508.5],[497.3,504]],u:0},{k:"service",w:4.6,p:[[-51.2,4.7],[-27,16.9]],u:0},{k:"path",w:2,p:[[276,-1581.4],[284.5,-1672.4]],u:0},{k:"service",w:4.6,p:[[-329.2,248.9],[-371.1,244.8],[-413.6,260.3],[-430.6,274.2],[-448.6,297.3],[-445.2,329.7]],u:0},{k:"tertiary",w:8,p:[[67.4,-444.5],[66.9,-439.6]],u:0},{k:"residential",w:6,p:[[-238,-1626.1],[-252.8,-1624.8]],u:1},{k:"residential",w:6,p:[[-484.2,-1492],[-490.7,-1547.2]],u:0},{k:"footway",w:1.6,p:[[-464.5,562.9],[-464.5,562.9]],u:0},{k:"footway",w:1.6,p:[[-165.7,-1087.1],[-148.5,-1089]],u:0},{k:"service",w:4.6,p:[[58.2,-1147.1],[65.4,-1131.6],[76.4,-1070.1]],u:0},{k:"footway",w:1.6,p:[[-556.1,484.5],[-578,499.6]],u:0},{k:"footway",w:1.6,p:[[-560.5,487.6],[-532.6,513.3],[-509.3,518.7]],u:0},{k:"footway",w:1.6,p:[[-585.2,460],[-578,466.8],[-585.1,474.7],[-573.7,485.1],[-581.9,494],[-578,499.6]],u:0},{k:"footway",w:1.6,p:[[-573.7,485.1],[-565.8,477],[-556.1,484.5]],u:0},{k:"residential",w:6,p:[[423.2,-310.3],[427.9,-376.5],[425.7,-452.5]],u:1},{k:"residential",w:6,p:[[425.7,-452.5],[417.9,-583.7]],u:1},{k:"residential",w:6,p:[[420.6,-238.5],[423.2,-310.3]],u:0},{k:"residential",w:6,p:[[-55.2,-432.2],[-68.3,-431.2]],u:1},{k:"tertiary",w:8,p:[[-55.2,-432.2],[-40.6,-432.4]],u:0},{k:"tertiary",w:8,p:[[-31.7,-442.2],[-40.6,-432.4]],u:1},{k:"tertiary",w:8,p:[[-76.8,-650.3],[-92.5,-648.1]],u:0},{k:"residential",w:6,p:[[-92.5,-648.1],[-102.1,-651]],u:1},{k:"tertiary",w:8,p:[[-167,-1205.3],[-141.8,-1205.2],[-14.7,-1221],[7.1,-1229.8],[22.4,-1242.4],[39.3,-1260.4],[51,-1282.7],[53.1,-1295.2],[55.1,-1321.8],[52.4,-1376.5],[44.8,-1385.7]],u:1},{k:"tertiary",w:8,p:[[9.5,-447.6],[-31.7,-442.2]],u:1},{k:"residential",w:6,p:[[9.5,-447.6],[11.4,-431.2]],u:1},{k:"tertiary",w:8,p:[[11.4,-431.2],[55.2,-438.3]],u:1},{k:"residential",w:6,p:[[40,-613.1],[32.1,-627.9]],u:1},{k:"residential",w:6,p:[[32.1,-627.9],[4.6,-621.6]],u:1},{k:"residential",w:6,p:[[-59.4,-639.7],[4.6,-621.6]],u:0},{k:"residential",w:6,p:[[4.6,-621.6],[40,-613.1]],u:1},{k:"residential",w:6,p:[[-152,125.1],[-156.7,117.4]],u:0},{k:"residential",w:6,p:[[-40.5,-319.3],[-48.2,-323.5],[-118.4,-328.1],[-593.8,-345.7],[-646.6,-347.3],[-730.1,-344.6],[-740.2,-342.1]],u:1},{k:"residential",w:6,p:[[-40.5,-319.3],[-35.6,-319.9]],u:1}],puentes:[{k:"secondary",p:[[-227.5,-1209.9],[-128,-1219.3]]},{k:"secondary",p:[[-128.7,-1226],[-228.3,-1216.5]]},{k:"tertiary",p:[[65.9,456.8],[98.7,475.8]]},{k:"residential",p:[[444.8,274.4],[456.2,298.3]]}],qro:[{id:"189059105",br:0,p:[[-228.3,-1216.5],[-437.8,-1191.3],[-519.8,-1183.9],[-568.9,-1179.1],[-600.3,-1174.6],[-622.7,-1169.4]]},{id:"189059107",br:0,p:[[-128,-1219.3],[-17.2,-1233.2],[2.2,-1241.3],[19.6,-1253.5],[32.5,-1268.2],[40.3,-1284.6],[45.4,-1301.5],[46.4,-1324.1],[44.8,-1385.7],[40.2,-1474.7],[37.6,-1483.2],[35.2,-1490.5]]},{id:"189059109",br:1,p:[[-227.5,-1209.9],[-128,-1219.3]]},{id:"189059111",br:0,p:[[35.2,-1490.5],[34.3,-1483.6],[33.2,-1475],[35.8,-1413],[36.9,-1385.3],[39.7,-1324.1],[38.7,-1302.7],[33.9,-1287],[26.8,-1271.9],[15,-1258.5],[-1.1,-1247.2],[-19,-1239.7],[-128.7,-1226]]},{id:"189059112",br:0,p:[[-622.7,-1169.4],[-597.3,-1168.1],[-577,-1170.1],[-528.2,-1175.2],[-227.5,-1209.9]]},{id:"189059113",br:1,p:[[-128.7,-1226],[-228.3,-1216.5]]}],areas:[{k:"residential",p:[[1659.5,-2426.2],[1659.5,-2426.2]]},{k:"edificio",p:[[370.7,-873.7],[370.7,-873.7]]},{k:"mall",p:[[-133.3,-69.5],[-133.3,-69.5]]},{k:"fuel",p:[[26.5,-28.9],[26.5,-28.9]]},{k:"hotel",p:[[54.8,-875.7],[54.8,-875.7]]},{k:"department_store",p:[[-148.7,-1151.6],[-148.7,-1151.6]]},{k:"parking",p:[[-106.6,-1152.4],[-106.6,-1152.4]]},{k:"mall",p:[[-114.2,-1088.5],[-114.2,-1088.5]]},{k:"cemetery",p:[[112,-308.7],[112,-308.7]]},{k:"churchyard",p:[[276.9,-396.7],[276.9,-396.7]]},{k:"church",p:[[281.1,-390.4],[281.1,-390.4]]},{k:"park",p:[[246.6,-889.3],[246.6,-889.3]]},{k:"edificio",p:[[-388.7,-1307.8],[-388.7,-1307.8]]},{k:"edificio",p:[[-65.5,141.6],[-65.5,141.6]]},{k:"swimming_pool",p:[[253.8,-472.9],[253.8,-472.9]]},{k:"swimming_pool",p:[[345.6,-402.1],[345.6,-402.1]]},{k:"track",p:[[-436.3,556.8],[-436.3,556.8]]},{k:"park",p:[[-216.4,-514.5],[-216.4,-514.5]]},{k:"place_of_worship",p:[[-256.7,-500.5],[-256.7,-500.5]]},{k:"place_of_worship",p:[[-243,-457.2],[-243,-457.2]]},{k:"school",p:[[-236.1,-314.1],[-236.1,-314.1]]},{k:"school",p:[[-566.8,-253.7],[-566.8,-253.7]]},{k:"school",p:[[-236.1,-314.1],[-236.1,-314.1]]},{k:"school",p:[[-297.6,-316.6],[-297.6,-316.6]]},{k:"sports_centre",p:[[-496,-321.9],[-496,-321.9]]},{k:"pitch",p:[[-196.9,339.9],[-196.9,339.9]]},{k:"grandstand",p:[[-221.9,313.3],[-221.9,313.3]]},{k:"sports_centre",p:[[-450.5,410],[-450.5,410]]},{k:"university",p:[[-483.1,337.7],[-483.1,337.7]]},{k:"park",p:[[-153.4,108.5],[-153.4,108.5]]},{k:"commercial",p:[[-353,394.9],[-353,394.9]]}],pois:[{k:"attraction",p:[-216.6,-1293]},{k:"hotel",p:[294.8,-191]},{k:"supermarket",p:[-31.3,-1085.9]},{k:"restaurant",p:[-10.7,-449.3]},{k:"pharmacy",p:[-103.8,-1107.7]},{k:"restaurant",p:[-69.8,4.5]},{k:"bank",p:[-119.3,-1112.1]},{k:"bank",p:[-123.8,-1084.9]},{k:"convenience",p:[368.6,-868.8]},{k:"cheese",p:[448.9,-821.8]},{k:"fountain",p:[318.1,-876]},{k:"hotel",p:[360.7,-798.5]},{k:"childcare",p:[425.2,-808.1]},{k:"childcare",p:[385.9,-821.9]},{k:"mall",p:[440.9,-793.9]},{k:"cheese",p:[395.6,-801.8]},{k:"bus_station",p:[-25.7,133.3]},{k:"fuel",p:[49.5,-28.3]},{k:"clinic",p:[2.8,-424.1]},{k:"hotel",p:[59.8,5.1]},{k:"restaurant",p:[79.9,-9.4]},{k:"restaurant",p:[383.4,-440.6]}],agua:[{k:"canal",p:[[-19041.5,9308.7],[-18927.7,8893.1],[-18811.6,8497.6],[-18793.2,8409.7],[-18793.2,8367.6],[-18807.9,8312.7],[-18852.2,8067.3],[-18850.3,8027],[-18810.2,7965],[-18737.9,7884.2],[-18726.9,7834.8],[-18737.9,7745.1],[-18842.4,6665.7],[-18837.4,6617.2],[-18642.1,5987.4],[-18594.2,5826.3],[-18515,5526.1],[-18418,5234.1],[-18325.2,4905.5],[-18222,4557.7],[-18021,3913.2],[-17919.9,3772.3],[-17910.6,3726.6],[-17888.5,3452],[-17866.4,3137.2],[-17840.6,3102.4],[-17805.8,3074.7],[-17618.1,2948],[-17381.9,2945],[-17160.7,2956.3],[-16971.8,3029.5],[-16912.4,3040],[-16886.2,3029.5],[-16861.6,3009.8],[-16812.6,2946.8],[-16763.9,2895.1],[-16735.1,2886.8],[-16703.4,2887.9],[-16656.2,2906.9],[-16633.8,2932.1],[-16593.3,2955.7],[-16577.3,2982.2],[-16514,3012.7],[-16379.5,3062.1],[-16333.5,3084.1],[-16287.4,3126.2],[-16273.3,3164.3],[-16253.8,3185.6],[-16242.5,3202.2],[-16213.7,3225],[-16184.2,3252.5],[-16086.6,3258],[-16003.7,3267.1],[-15950.2,3292.7],[-15887.6,3307.4],[-15843,3328.2],[-15773,3318.6],[-15758.6,3281.8],[-15739.7,3258.3],[-15683.8,3139.9],[-15662.8,3120.7],[-15548.6,3102.4],[-15489.6,3080.4],[-15465.7,3063.9],[-15408.6,3063.9],[-15012,3093.3],[-14980.2,3091.4],[-14938.7,3040.1],[-14924,3014.5],[-14861.3,3014.5],[-14831.9,3027.3],[-14809.8,3040.1],[-14791.3,3065.8],[-14789.5,3100.5],[-14749,3146.3],[-14723.2,3151.8],[-14699.2,3133.5],[-14686.3,3118.8],[-14684.5,3063.9],[-14666,3051.1],[-14642.1,3049.3],[-14612.6,3063.9],[-14594.2,3085.9],[-14592.3,3151.8],[-14551.8,3188.4],[-14538.9,3219.5],[-14546.3,3245.1],[-14546.3,3263.4],[-14529.7,3292.7],[-14435.7,3366],[-14387.8,3367.8],[-14356.5,3375.1],[-14334.4,3402.6],[-14244.1,3442.8],[-14218.3,3452],[-14198,3474],[-14190.7,3495.9],[-14172.3,3514.2],[-14170.4,3534.4],[-14146.5,3561.8],[-14131.7,3561.8],[-14076.5,3547.2],[-14031.7,3495.3],[-13995.4,3490.4],[-13960.4,3499.6],[-13909.1,3530.8],[-13867,3537.7],[-13766.3,3528.4],[-13579.6,3502.6],[-13510.8,3516.1],[-13455.5,3561.8],[-13422.4,3602.1],[-13356,3671.7],[-13291.5,3717.4],[-13236.3,3733.9],[-13175.5,3743],[-13063.1,3768.7],[-12794.1,3838.2],[-12707.5,3849.2],[-12665.1,3867.5],[-12593.3,3922.4],[-12460.6,4046.9],[-12383.2,4123.8],[-12274.5,4211.7],[-12204.5,4275.7],[-12156.6,4330.7],[-12130.8,4370.9],[-12125.3,4480.8],[-12101.3,4541.2],[-12055.3,4599.8],[-12023.9,4656.5],[-11996.3,4713.2],[-11917.1,4788.3],[-11681.2,4943.9],[-11568.8,5072.1],[-11497,5161.8],[-11395.6,5246],[-11331.2,5291.8],[-11242.7,5346.7],[-11176.4,5407.1],[-11049.3,5515.1],[-10944.2,5619.4],[-10852.1,5700],[-10741.6,5787.9],[-10631,5864.8],[-10526,5912.4],[-10321.5,5991.1],[-10067.2,6066.1],[-9951.1,6102.8],[-9866.4,6100.9],[-9827.7,6093.6],[-9755.8,6051.5],[-9700.6,6036.9],[-9553.2,6003.9],[-9403.9,5958.1],[-9302.6,5938],[-9182.8,5899.6],[-9101.8,5850.1],[-8993.1,5800.7],[-8939.6,5793.4],[-8910.1,5804.3],[-8801.4,5866.6],[-8755.4,5866.6],[-8654,5938],[-8514,6002.1],[-8453.2,6018.6],[-8446.6,6008.4],[-8370.4,5991.2],[-8287,5994.4],[-8201.6,6004.1],[-8094.9,6037.5],[-8085.7,6032.1],[-8054.2,6042.9],[-7987.1,6050.5],[-7929.2,6047.2],[-7784.5,6032.5],[-7590.6,6022.4],[-7548.4,6011.7],[-7471.2,6007.9],[-7427.5,5993.9],[-7393.9,5967.4],[-7332.9,5949.2],[-7304.4,5921.9],[-7282.8,5912.3],[-7227.8,5904.2],[-7179.1,5883.5],[-7157.5,5883.5],[-7124.8,5915.2],[-7095.6,5927.8],[-7076.8,5923.4],[-7083,5920.6],[-7057.9,5888.1],[-7024.5,5867.5],[-6979,5908.9],[-6936.3,5928.3],[-6844.3,5931.1],[-6818.5,5929.5],[-6776.8,5932.4],[-6693.2,5929.5],[-6654.3,5914.7],[-6540.1,5858.6],[-6498.4,5849.8],[-6414.8,5820.2],[-6373.1,5826.1],[-6331.3,5837.9],[-6295.2,5861.6],[-6256.2,5882.2],[-6217.2,5897],[-6119.8,5894],[-6080.8,5888.1],[-6044.6,5876.3],[-5969.4,5837.9],[-5936,5814.3],[-5911,5781.8],[-5869.2,5702.1],[-5869.2,5622.4],[-5855.3,5536.8],[-5860.9,5409.8],[-5852.5,5365.5],[-5824.7,5336],[-5791.3,5312.4],[-5752.3,5309.4],[-5716.1,5324.2],[-5702.2,5336],[-5657.6,5341.9],[-5613.1,5341.9],[-5487.8,5380.3],[-5446.1,5386.2],[-5404.3,5383.3],[-5365.3,5371.4],[-5329.1,5350.8],[-5306.9,5312.4],[-5276.3,5229.7],[-5281.8,5111.6],[-5287.4,5073.2],[-5331.9,5005.3],[-5348.6,4972.9],[-5418.2,4946.3],[-5454.4,4928.6],[-5485,4904.9],[-5521.2,4893.1],[-5560.2,4890.2],[-5585.3,4896.1],[-5649.3,4845.9],[-5671.6,4813.4],[-5685.5,4778],[-5696.6,4736.6],[-5716.1,4615.6],[-5716.1,4574.3],[-5710.5,4532.9],[-5679.9,4456.2],[-5657.6,4420.7],[-5629.8,4388.3],[-5590.8,4379.4],[-5543.5,4361.7],[-5479.5,4352.8],[-5401.5,4329.2],[-5362.5,4329.2],[-5279,4346.9],[-5209.4,4293.8],[-5162.1,4228.8],[-5098.1,4119.6],[-5075.8,4039.9],[-5045.2,3966],[-5022.9,3889.3],[-4950.5,3859.8],[-4911.6,3871.6],[-4878.2,3892.2],[-4825.3,3963.1],[-4805.8,4004.4],[-4780.7,4039.9],[-4764,4084.1],[-4744.5,4122.5],[-4736.2,4163.9],[-4708.3,4196.3],[-4649.9,4217],[-4583.1,4160.9],[-4521.9,4100],[-4527.4,4084.1],[-4502.3,4051.7],[-4471.7,3969],[-4452.2,3933.6],[-4418.8,3895.2],[-4396.5,3862.7],[-4368.7,3833.2],[-4327,3833.2],[-4243.4,3853.8],[-4221.2,3892.2],[-4210,3933.6],[-4204.5,3974.9],[-4179.4,4013.3],[-4143.2,4031],[-4087.5,4051.7],[-4037.4,4060.5],[-3965.6,4055.9],[-3922.9,4058.8],[-3876,4036.9],[-3856.5,4001.5],[-3825.8,3971.9],[-3806.4,3939.5],[-3767.4,3933.6],[-3764.6,3939.5],[-3728.4,3960.1],[-3689.4,3966],[-3650.5,3980.8],[-3614.3,4001.5],[-3589.2,4036.9],[-3553,4051.7],[-3466.7,4063.5],[-3425,4051.7],[-3313.6,3986.7],[-3277.4,3974.9],[-3244,3954.2],[-3216.2,3921.8],[-3199.5,3883.4],[-3191.1,3842],[-3174.4,3800.7],[-3141,3777.1],[-3124.3,3738.7],[-3096.5,3709.2],[-3065.9,3685.6],[-3063.1,3644.2],[-3090.9,3567.4],[-3093.7,3529.1],[-3121.5,3481.8],[-3168.9,3413.9],[-3180,3375.5],[-3174.4,3251.5],[-3166.1,3207.2],[-3146.6,3171.8],[-3113.2,3142.3],[-3071.4,3133.4],[-3035.2,3115.7],[-2968.4,3074.4],[-2960.1,3030.1],[-2932.2,2997.6],[-2935,2956.3],[-2943.4,2914.9],[-2946.2,2832.3],[-2954.5,2790.9],[-2948.9,2752.6],[-2954.5,2714.2],[-2954.5,2675.8],[-2937.8,2637.4],[-2904.4,2619.7],[-2862.6,2625.6],[-2820.9,2640.4],[-2754.1,2711.2],[-2704,2785],[-2662.2,2858.8],[-2651.1,2903.1],[-2637.1,2988.7],[-2623.2,3030.1],[-2562,3109.8],[-2556.4,3151.1],[-2528.6,3183.6],[-2506.3,3222],[-2489.6,3260.4],[-2503.5,3301.7],[-2509.1,3343.1],[-2489.6,3381.4],[-2461.8,3413.9],[-2436.7,3452.3],[-2420,3493.6],[-2408.9,3617.6],[-2414.4,3700.3],[-2403.3,3744.6],[-2372.7,3777.1],[-2317,3847.9],[-2239,3868.6],[-2202.9,3892.2],[-2136,3948.3],[-2097.1,3948.3],[-2060.9,3924.7],[-2038.6,3886.3],[-2033,3847.9],[-2005.2,3768.2],[-1941.2,3712.1],[-1899.4,3647.2],[-1899.4,3567.4],[-1879.9,3487.7],[-1891.1,3408],[-1891.1,3369.6],[-1874.4,3289.9],[-1881.2,3192.7],[-1902.9,3135.8],[-1906.4,3095.1],[-1891.6,3056.4],[-1888.6,3023],[-1901.4,2965.6],[-1902.4,2910.3],[-1894.5,2872.2],[-1886.2,2855.2],[-1853.7,2826],[-1830.1,2833],[-1735.4,2880.2],[-1615.7,2889.1],[-1432,2924.5],[-1167.5,2850.7],[-1078.5,2511.1],[-986.6,1991.5],[-630.2,1719.9],[-262.8,1362.6],[-54,834.1],[-47.1,603.9],[-12.5,566.5],[-12.4,551.6],[-6.5,540.1],[25.3,522.5],[62.6,507.7],[70.1,502.2],[74,480.6],[96.1,438.6],[121.8,422.8],[166.3,404.1],[258.3,359.9],[522.4,251.1],[567.1,199.9],[645.8,149.6],[701.8,104.3],[723.9,48.2],[718,-19.7],[749.6,-120.1],[777.1,-167.6],[815.4,-209.4],[858,-242.9],[936,-277.1],[979.5,-310.6],[1142.8,-518],[1171.6,-633.9],[975.1,-924.6],[820.1,-962],[655.2,-1421.8],[663,-1543],[834.5,-1738.1],[889.6,-1930.8],[984.9,-1994.6],[1059.9,-1991.7],[1425,-1854.7],[1473.9,-1882.8],[1504.9,-1944.3],[1518.6,-2203.1],[1554.5,-2238.9],[1610.5,-2259.1],[1769.1,-2264.3],[2205.1,-2229.4],[2294,-2249.2],[2331.3,-2293.5],[2340.8,-2413.7],[2372.6,-2520.5],[2468.2,-2609.3],[2555.3,-2633.9],[2720.7,-2506.3],[2879.8,-2393.2],[3433.1,-2378.7],[3553.6,-2445.1],[3880.2,-2426.7],[4148.7,-2631.8],[4297.1,-2632.9],[4435.3,-2728.8],[4676.8,-2704.7],[4773.9,-2608.4],[4856.9,-2521.9],[5124.2,-2495.6],[5171.9,-2441],[5224.8,-2482.3],[5243.4,-2588.3],[5362.2,-2676.8],[5452.7,-2755.7],[5541.5,-2846.6],[5585,-2937.2],[5644.4,-2947.4],[5710,-2968.5],[5840.7,-3019.4],[5906.9,-2973.4],[5982.5,-2967.2],[6099.1,-2932],[6205.7,-2909.3],[6329.2,-2920],[6425.9,-2960.6],[6480,-2980.6],[6598.6,-2948.9],[6764.1,-2859.4],[6833.1,-2802.7],[7281.2,-2695.5]]},{k:"stream",p:[[-473.9,376.7],[-213.6,571.6],[-172.4,592.5]]},{k:"stream",p:[[-495,350.7],[-473.9,376.7]]},{k:"stream",p:[[-982.4,-280.3],[-765.6,-23.3],[-771.5,52.9],[-761.9,62.5],[-689.9,76.4],[-577.4,180.5],[-495,350.7]]}],fuente:"\xA9 colaboradores de OpenStreetMap (ODbL 1.0), recorte del 14-dic-2026; sin nombres ni datos de contacto"};var{s0:ho,ds:uo,p:ki}=Yn.cl,vr=ki.length,Ps=ho,Jl=ho+uo*(vr-1);function L_(i){let t=(Math.min(Math.max(i,Ps),Jl)-ho)/uo,e=Math.min(vr-2,Math.floor(t));return[e,t-e]}function Bi(i){if(i<Ps||i>Jl){let r=i<Ps?0:vr-1,a=ki[r],o=ki[i<Ps?1:vr-2],c=Math.hypot(a[0]-o[0],a[1]-o[1])||1,l=Math.abs(i-(i<Ps?Ps:Jl));return[a[0]+(a[0]-o[0])/c*l,a[1]+(a[1]-o[1])/c*l]}let[t,e]=L_(i),n=ki[t],s=ki[t+1];return[n[0]+(s[0]-n[0])*e,n[1]+(s[1]-n[1])*e]}function od(i){let t=uo*1.5,e=Bi(i-t),n=Bi(i+t),s=n[0]-e[0],r=n[1]-e[1],a=Math.hypot(s,r)||1;return[s/a,r/a]}function D_(i){let[t,e]=od(i);return[-e,t]}function Zn(i){let[t,e]=od(i);return Math.atan2(-t,-e)}function se(i,t){let e=Bi(t),n=D_(t);return[e[0]+i*n[0],e[1]+i*n[1]]}function Is(i,t,e=0){let n=-t,s=se(i,n);return[s[0],s[1],e+Zn(n)]}function zi(i,t,e){let n=Is(i,e);return[n[0],t,n[1]]}function pi(i,t){let e=1e18,n=0;for(let s=0;s<vr;s++){let r=(ki[s][0]-i)**2+(ki[s][1]-t)**2;r<e&&(e=r,n=s)}return[Math.sqrt(e),ho+n*uo]}var $n={semana:{nombre:"Entre semana, hora pico",mult:1,D:.506,C:80,saturado:!1,peorX:.853,qNB:1050,qSB:1025,qLat:250,qLat6:280,off:[0,26,34,79,0,42],cr:[{Gi:6.2,Gm:37.4,y1:4.6,ar1:.6,Gl:20,y2:3,ar2:3,gped:13.9,Xm:.676,Xl:.602,cola:88},{Gi:6.3,Gm:38.5,y1:3.3,ar1:1,Gl:20,y2:3,ar2:3.6,gped:17,Xm:.657,Xl:.602,cola:86},{Gi:6.3,Gm:38.5,y1:3.3,ar1:1,Gl:20,y2:3,ar2:3.6,gped:17,Xm:.657,Xl:.602,cola:86},{Gi:6.3,Gm:38.3,y1:3.3,ar1:1,Gl:20,y2:3,ar2:3.8,gped:18.2,Xm:.66,Xl:.602,cola:87},{Gi:6.3,Gm:38.6,y1:3.3,ar1:1,Gl:20,y2:3,ar2:3.5,gped:16.4,Xm:.655,Xl:.602,cola:86},{Gi:6,Gm:29.6,y1:4.6,ar1:.6,Gl:20,y2:3,ar2:4,gped:0,Xm:.853,Xl:.674,cola:102}],prog:{coord:{NB:{demora:29.8,paradas:1.93,sin_parar:.138},SB:{demora:30.7,paradas:2.26,sin_parar:.125}},azar:{NB:{demora:70.4,paradas:3.24,sin_parar:.009},SB:{demora:71,paradas:3.25,sin_parar:.008}}}},finde:{nombre:"Fin de semana normal",mult:1.3,D:.55,C:85,saturado:!0,peorX:1.108,qNB:1500,qSB:1227,qLat:300,qLat6:364,off:[0,56,47,52,16,16],cr:[{Gi:7,Gm:36.6,y1:4.6,ar1:.6,Gl:25,y2:3,ar2:3,gped:13.9,Xm:1.049,Xl:.614,cola:225},{Gi:7.2,Gm:37.6,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.6,gped:17,Xm:1.019,Xl:.614,cola:184},{Gi:7.2,Gm:37.6,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.6,gped:17,Xm:1.019,Xl:.614,cola:184},{Gi:7.1,Gm:37.5,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.8,gped:18.2,Xm:1.024,Xl:.614,cola:191},{Gi:7.2,Gm:37.7,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.5,gped:16.4,Xm:1.016,Xl:.614,cola:181},{Gi:6,Gm:34.6,y1:4.6,ar1:.6,Gl:20,y2:3,ar2:4,gped:0,Xm:1.108,Xl:.931,cola:298}],prog:{coord:{NB:{demora:36.4,paradas:2.41,sin_parar:.076},SB:{demora:33.2,paradas:1.29,sin_parar:.059}},azar:{NB:{demora:80.8,paradas:3.38,sin_parar:.006},SB:{demora:82.8,paradas:3.4,sin_parar:.007}}}},feria:{nombre:"Feria o puente: \xE9xodo del domingo",mult:1.6,D:.65,C:85,saturado:!0,peorX:1.595,qNB:2150,qSB:1158,qLat:400,qLat6:448,off:[0,26,34,54,69,15],cr:[{Gi:7.2,Gm:36.4,y1:4.6,ar1:.6,Gl:25,y2:3,ar2:3,gped:13.9,Xm:1.508,Xl:.818,cola:974},{Gi:7.3,Gm:37.5,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.6,gped:17,Xm:1.465,Xl:.818,cola:930},{Gi:7.3,Gm:37.5,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.6,gped:17,Xm:1.465,Xl:.818,cola:930},{Gi:7.3,Gm:37.3,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.8,gped:18.2,Xm:1.472,Xl:.818,cola:937},{Gi:7.3,Gm:37.6,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.5,gped:16.4,Xm:1.462,Xl:.818,cola:926},{Gi:6.1,Gm:34.5,y1:4.6,ar1:.6,Gl:20,y2:3,ar2:4,gped:0,Xm:1.595,Xl:1.145,cola:1054}],prog:{coord:{NB:{demora:15.1,paradas:2.34,sin_parar:.406},SB:{demora:68.6,paradas:3.54,sin_parar:0}},azar:{NB:{demora:81.9,paradas:3.48,sin_parar:.007},SB:{demora:83.1,paradas:3.43,sin_parar:.005}}}}};var Ot=[0,322,439,659,883,1233],jl=["Ni\xF1os H\xE9roes","V. Carranza","Ju\xE1rez Pte.","Lucio Blanco","\xC1. Obreg\xF3n","Entronque QRO 200"],vn=-150,yn=1403,bn=[1233-11.5,1233+11.5],Kn=100,cd=13.5,Ls=[4.75,8.25],we=9,Ue=274,U_=7,yr=15,N_=7,O_=5,jn=[[!1,!0,!0,!0,!0,!0],[!0,!1,!0,!0,!1,!1]],Mn=75,Qn=1.75,F_=.14,k_=60,ld=(i,t)=>t===5?bn[i]:Ot[t];function B_(i,t){let e=ld(i,t),n=i===0?1:-1,s=i===0?e-we:e+we,r=i===0?e+1.75:e-1.75,a=[n*Qn,s],o=[n*Qn,r],c=[-n*16,r],l=[],h=0;for(let f=0;f<=24;f++){let d=f/24,u=(1-d)*(1-d),m=2*d*(1-d),_=d*d,g=[u*a[0]+m*o[0]+_*c[0],u*a[1]+m*o[1]+_*c[1]];f&&(h+=Math.hypot(g[0]-l[f-1][0],g[1]-l[f-1][1])),l.push([g[0],g[1],h])}return{P0:a,P2:c,pts:l,L:h,s0:s,st:r,sg:n}}var Qe=[{c:0,lado:"E",carriles:1,fase:0,sOff:0},{c:1,lado:"W",carriles:1,fase:0,sOff:0},{c:2,lado:"E",carriles:1,fase:0,sOff:0},{c:3,lado:"E",carriles:1,fase:0,sOff:0},{c:4,lado:"E",carriles:1,fase:0,sOff:0},{c:5,lado:"W",carriles:2,fase:0,sOff:-11.5},{c:5,lado:"E",carriles:2,fase:1,sOff:11.5}];function Jn(i){let t=i>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Kl=class{constructor(t,e){this.sim=t,this.i=e,this.nLat=e===5?2:1,this.estado="MG",this.tIn=0,this.lat=0,this.forceOff=0,this.pedCall=!1,this.pedAct=!1,this.pedDisplay="DW",this.preempt=null,this.latCall=[!1,!1],this.vacio=[0,0],this.servir=[!1,!1],this.salto=0,this.latLanes=[t.latLane(e,0),t.latLane(e,1)],this.izqCall=!1,this.vacioIzq=0,this.hist=[]}tHastaVerde(){let t=this.plan,e=this.estado;return e==="MG"?0:e[0]==="A"?1e3:e==="MY"?t.y1+t.ar1+1e3:e==="MR"?1e3:e==="LG"?this.glFase()-this.tIn+t.y2+t.ar2:e==="LY"?t.y2-this.tIn+t.ar2:t.ar2-this.tIn}get plan(){return this.sim.plan.cr[this.i]}get tieneBahia(){return jn[0][this.i]||jn[1][this.i]}get C(){return this.sim.plan.C}get off(){return this.sim.offsets[this.i]}glFase(){return this.plan.Gl/this.nLat}proximoForceOff(t,e){let n=this.C,s=this.plan.Gm,r=this.off,a=Math.ceil((t+e-s-r)/n);return r+a*n+s}inicializar(t){let e=this.C,n=this.plan,s=this.nLat,r=this.glFase(),a=[["MG",n.Gm],["MY",n.y1],["MR",n.ar1]];for(let l=0;l<s;l++)a.push(["LG",r,l],["LY",n.y2,l],["LR",n.ar2,l]);this.tieneBahia&&n.Gi>0&&a.push(["AG",n.Gi],["AY",n.y1],["AR",n.ar1]);let o=((t-this.off)%e+e)%e,c=0;for(let[l,h,f]of a){if(o<c+h){this.estado=l,this.tIn=o-c,this.lat=f||0;break}c+=h}this.hist.push([t-this.tIn,this.estado==="MG"?1:this.estado==="AG"?2:0]),this.forceOff=this.estado==="MG"?t-this.tIn+n.Gm:this.proximoForceOff(t,0),this.servir=[!0,!0],this.estado==="LG"&&(this.pedAct=this.sim.opts.peaton)}tras(){let t=this.sim.opts;!this.preempt&&this.tieneBahia&&this.plan.Gi>0&&(!t.deteccion||this.izqCall)?this.irA("AG"):this.irA("MG")}cabezal(t,e){let n=this.estado;return t==="M"?n==="MG"?"G":n==="MY"?"Y":"R":t==="A"?n==="AG"?"G":n==="AY"?"Y":"R":n==="LG"&&this.lat===e?"G":n==="LY"&&this.lat===e?"Y":"R"}llamarPeaton(){return!this.sim.opts.peaton||this.i===5?!1:(this.pedCall||(this.pedCall=!0,this.sim.msg(this.i,this.i,"ped","bot\xF3n peatonal")),!0)}solicitarPreempt(t,e){if(this.preempt){this.preempt.vence=e+6;return}this.preempt={dir:t,desde:e,vence:e+6,ya:!1},this.sim.msg(this.i,this.i,"preempt","ambulancia "+(t>0?"\u2191":"\u2193"))}paso(t,e){let n=this.sim,s=n.opts,r=this.plan;this.tIn+=e;for(let o=0;o<this.nLat;o++){let c=this.latLanes[o],l=!1;for(let h of c)for(let f of h.cars)if(f.u>h.stopU-40&&f.u<h.stopU+3){l=!0;break}this.latCall[o]=l,this.vacio[o]=l?0:this.vacio[o]+e}{let o=!1;for(let c of[0,1]){let l=n.izqLane[c][this.i];if(l){for(let h of l.cars)if(h.u>l.stopU-40&&h.u<l.stopU+3){o=!0;break}}}this.izqCall=o,this.vacioIzq=o?0:this.vacioIzq+e}if(this.preempt){let o=this.preempt;t>o.vence?(this.preempt=null,this.recuperar(t)):s.preempcion||(this.preempt=null)}let a=this.preempt;switch(this.estado){case"MG":if(a){this.forceOff=Math.max(this.forceOff,t+4);break}if(t>=this.forceOff&&this.tIn>=yr){if(!(s.deteccion?this.latCall[0]||this.latCall[1]||this.pedCall:!0)){this.forceOff=this.proximoForceOff(t+1,1),this.salto++;break}this.servir=s.deteccion?[this.latCall[0]||this.nLat===1&&this.pedCall,this.latCall[1]]:[!0,!0],this.irA("MY")}break;case"MY":this.tIn>=r.y1&&this.irA("MR");break;case"MR":if(this.tIn>=r.ar1){if(a){this.irA("MG");break}let o=this.servir[0]?0:this.nLat>1&&this.servir[1]?1:-1;o<0?this.tras():(this.lat=o,this.irA("LG"))}break;case"LG":{let o=this.glFase(),c=this.pedAct?Math.min(r.gped,o):0;this.pedDisplay=this.pedAct?this.tIn<U_?"W":this.tIn<c?"F":"DW":"DW";let l=this.tIn>=o;if(s.deteccion&&!l){let h=Math.max(N_,c);l=this.tIn>=h&&this.vacio[this.lat]>=2.5}a&&this.tIn>=3&&(l=!0),l&&this.irA("LY");break}case"LY":this.tIn>=r.y2&&this.irA("LR");break;case"LR":if(this.tIn>=r.ar2){let o=this.lat+1;!a&&o<this.nLat&&this.servir[o]?(this.lat=o,this.irA("LG")):this.tras()}break;case"AG":{let o=this.tIn>=r.Gi;s.deteccion&&!o&&(o=this.tIn>=O_&&this.vacioIzq>=2),a&&this.tIn>=2&&(o=!0),o&&this.irA("AY");break}case"AY":this.tIn>=r.y1&&this.irA("AR");break;case"AR":this.tIn>=r.ar1&&this.irA("MG");break}this.estado!=="LG"&&(this.pedDisplay="DW")}irA(t){let e=this.sim.opts;this.estado=t,this.tIn=0,this.hist.push([this.sim.t,t==="MG"?1:t==="AG"?2:0]),this.hist.length>500&&this.hist.shift(),t==="LG"&&(this.pedAct=!!(e.peaton&&this.i!==5&&(this.pedCall||!e.deteccion)),this.pedAct&&(this.pedCall=!1)),t==="MG"&&(this.forceOff=this.proximoForceOff(this.sim.t,yr),this.servir=[!0,!0])}recuperar(t){this.estado==="MG"&&(this.forceOff=this.proximoForceOff(t,yr)),this.sim.msg(this.i,this.i,"sync","recupera coordinaci\xF3n")}},Mr=class{constructor(t={}){this.opts=Object.assign({escenario:"semana",coordinar:!0,deteccion:!0,preempcion:!0,peaton:!0,puente:!1,semilla:20261214,auto:!1},t),this.t=0,this.plan=$n[this.opts.escenario],this.planKey=this.opts.escenario,this.msgs=[],this.bitacora=[],this.rngA=[Jn(this.opts.semilla),Jn(this.opts.semilla+1)],this.rngV=Jn(this.opts.semilla+7),this.rngL=Qe.map((e,n)=>Jn(this.opts.semilla+100+n)),this.rngP=Jn(this.opts.semilla+500),this.offsets=this.calcOffsets(this.planKey),this.lanes=[],this.armarCarriles(),this.ctrls=[];for(let e=0;e<6;e++)this.ctrls.push(new Kl(this,e));for(let e of this.ctrls)e.inicializar(0);this.nextArr=[[0,0],[0,0]],this.pend=[[],[]],this.latNext=Qe.map(()=>0);for(let e=0;e<2;e++)this.nextArr[e]=this.expo(e,this.qDir(e));this.latNext=Qe.map((e,n)=>this.expo(n+2,this.qLat(n))),this.ambs=[],this.peds=[],this.pedNext=[0,0,0,0,0,0],this.pedNext=this.pedNext.map((e,n)=>this.expoPed(n)),this.id=1,this.M={n:0,demora:[],paradas:[],sinParar:[],porDir:[[],[]],amb:[],pedEsperas:[],pedTPuente:[],pedTNivel:[],pedExpuestos:0,pedPuente:0,pedNivel:0,pedRefugio:0,salidas:0,latDemora:[],izq:0},this.conteo=[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],this.ventana=[],this.planDesde=0,this.cicloN=-1,this.trazas=[],this.nTraza=0}reaplicar(){this.offsets=this.calcOffsets(this.planKey);for(let t of this.ctrls)t.estado==="MG"&&(t.forceOff=t.proximoForceOff(this.t,yr))}calcOffsets(t){let e=$n[t];if(this.opts.coordinar)return e.off.slice();let n=Jn(this.opts.semilla+999);return e.off.map((s,r)=>r===0?0:Math.floor(n()*e.C))}msg(t,e,n,s){this.msgs.push({de:t,a:e,tipo:n,texto:s,t:this.t}),(n!=="sync"||s)&&(this.bitacora.unshift({t:this.t,de:t,a:e,tipo:n,texto:s}),this.bitacora.length>12&&this.bitacora.pop())}expo(t,e){let n=t<2?this.rngA[t]:this.rngL[t-2];return this.t-Math.log(1-n())/Math.max(e/3600,1e-6)}expoPed(t){let e=this.lamPed(t)/3600;return this.t-Math.log(1-this.rngP())/Math.max(e,1e-6)}lamPed(t){if(t===5)return 0;let e=this.opts.escenario,n=e==="feria"?55:e==="finde"?38:20;return t===1?n*2.2:n}get esc(){return $n[this.opts.escenario]}qDir(t){return t===0?this.esc.qNB:this.esc.qSB}qLat(t){return Qe[t].c===5?this.esc.qLat6:this.esc.qLat}armarCarriles(){this.main=[[],[]];for(let t=0;t<2;t++)for(let e=0;e<2;e++){let n=yn-vn,s={tipo:"main",dir:t,k:e,len:n,cars:[],stops:[],pedU:null};for(let r=0;r<6;r++){let a=r===5?bn:[Ot[r]];for(let o of a){let c=t===0?o-we:o+we;s.stops.push({u:t===0?c-vn:yn-c,c:r,cab:"M",s:c})}}s.stops.sort((r,a)=>r.u-a.u),s.bays=[],this.main[t].push(s),this.lanes.push(s)}this.izqLane=[[null,null,null,null,null,null],[null,null,null,null,null,null]];for(let t=0;t<2;t++)for(let e=0;e<6;e++){if(!jn[t][e])continue;let n=B_(t,e),s=ld(t,e),r=t===0?s-we:s+we,a={tipo:"izq",dir:t,c:e,k:0,tr:n,cars:[],stopU:Mn,len:Mn+n.L+k_,stops:[{u:Mn,c:e,cab:"A",s:r}]};this.izqLane[t][e]=a,this.lanes.push(a);let o=t===0?r-Mn-vn:yn-(r+Mn);this.main[t][0].bays.push({c:e,uStart:o,lane:a})}this.lat=Qe.map((t,e)=>{let n=[];for(let s=0;s<t.carriles;s++){let r={tipo:"lat",idx:e,c:t.c,lado:t.lado,k:s,len:2*Kn,cars:[],stopU:Kn-cd,stops:[{u:Kn-cd,c:t.c,cab:"L"+t.fase}]};n.push(r),this.lanes.push(r)}return n})}latLane(t,e){let n=[];return Qe.forEach((s,r)=>{s.c===t&&s.fase===e&&n.push(...this.lat[r])}),n}pose(t,e){if(t.tipo==="main"){let a=t.dir===0?vn+e:yn-e;return[(t.dir===0?1:-1)*Ls[t.k],-a,t.dir===0?0:Math.PI]}if(t.tipo==="izq"){let a=t.tr,o=a.sg;if(e<=Mn)return[o*Qn,-(a.s0-o*(Mn-e)),t.dir===0?0:Math.PI];let c=e-Mn;if(c<=a.L){let l=1;for(;l<a.pts.length-1&&a.pts[l][2]<c;)l++;let h=a.pts[l-1],f=a.pts[l],d=(c-h[2])/Math.max(f[2]-h[2],1e-6),u=h[0]+d*(f[0]-h[0]),m=h[1]+d*(f[1]-h[1]);return[u,-m,Math.atan2(-(f[0]-h[0]),f[1]-h[1])]}return[a.P2[0]-o*(c-a.L),-a.st,o>0?Math.PI/2:-Math.PI/2]}let n=Qe[t.idx],s=Ot[n.c]+n.sOff,r=(n.lado==="E"?1:-1)*(1.75+3.5*t.k);return n.lado==="E"?[Kn-e,-(s+r),Math.PI/2]:[-Kn+e,-(s+r),-Math.PI/2]}nuevoVehiculo(t){let e=this.rngV,n=t==="amb"?6.2:e()<.05?9:4.5,s=Math.floor(e()*7);return{id:this.id++,u:0,v:0,len:n,v0:t==="amb"?16.7:12.5*(.88+.24*e()),col:s,tipo:t,t0:this.t,paradas:0,parado:!1,desv:0}}spawnMain(){for(let t=0;t<2;t++){for(;this.t>=this.nextArr[t];){let e=this.nuevoVehiculo("car");e.dir=t,this.pend[t].push(e),this.nextArr[t]=this.expo(t,this.qDir(t))}for(;this.pend[t].length;){let e=null,n=-1;for(let r of this.main[t]){let a=r.cars[r.cars.length-1],o=a?a.u-a.len:1e9;o>n&&(n=o,e=r)}let s=this.pend[t][0];if(n<9)break;this.pend[t].shift(),s.u=0,s.v=Math.min(s.v0*.9,n>40?99:6),s.lane=e,s.t0=this.t,this.nTraza++%9===0&&(s.traza={dir:t,pts:[]},this.trazas.push(s.traza)),e.cars.push(s)}}Qe.forEach((t,e)=>{for(;this.t>=this.latNext[e];){let n=this.lat[e][Math.floor(this.rngL[e]()*this.lat[e].length)],s=n.cars[n.cars.length-1];if(!s||s.u-s.len>9){let r=this.nuevoVehiculo("car");r.u=0,r.v=6,r.v0=9.5*(.9+.2*this.rngV()),r.lane=n,r.lat=!0,r.t0=this.t,n.cars.push(r)}this.latNext[e]=this.expo(e+2,this.qLat(e))}})}acel(t,e,n){let c=e.v0,l=1e9,h=e.v;n&&(l=n.u-n.len-e.u,h=n.v);for(let m of t.stops){if(m.u<e.u+.01)continue;if(m.u-e.u>140)break;let g=this.ctrls[m.c].cabezal(m.cab[0],m.cab.length>1?+m.cab[1]:0);if(g==="G")continue;let p=m.u-e.u;if(!(g==="Y"&&p<e.v*e.v/(2*3.5))){p<l&&(l=p,h=0);break}}if(t.pedUs)for(let m of t.pedUs)m>e.u&&m-e.u<l&&(l=m-e.u-1.5,h=0);let f=e.v-h,d=2+Math.max(0,e.v*1.4+e.v*f/(2*Math.sqrt(1.5*2.5))),u=1.5*(1-Math.pow(e.v/c,4)-Math.pow(d/Math.max(l,.1),2));return Math.max(u,-9)}moverCarril(t,e){let n=t.cars,s=null;for(let r=0;r<n.length;r++){let a=n[r],o=r>0?n[r-1]:null,c=this.acel(t,a,o);if(a.acc=c,a.v=Math.max(0,a.v+c*e),a.u+=a.v*e,a.v<.5?a.parado||(a.parado=!0,a.paradas++):a.v>2.5&&(a.parado=!1),a.xoff&&(a.xoff*=Math.pow(.5,e/.55),Math.abs(a.xoff)<.01&&(a.xoff=0)),t.bays&&t.bays.length&&a.len<6&&a.tipo==="car")for(let l of t.bays)a.u>=l.uStart&&a.u<l.uStart+12&&!(a.dec&&a.dec[l.c])&&((a.dec=a.dec||{})[l.c]=!0,this.rngV()<F_&&(s=s||[]).push([a,l]))}if(s)for(let[r,a]of s){let o=a.lane.cars[a.lane.cars.length-1];o&&o.u-o.len<9||(n.splice(n.indexOf(r),1),r.xoff=(t.dir===0?1:-1)*(Ls[0]-Qn),r.u=Math.max(0,r.u-a.uStart),r.lane=a.lane,r.izq=!0,r.nLeft=1,a.lane.cars.push(r),this.M.izq++)}for(;n.length&&n[0].u>t.len;){let r=n.shift();this.salida(t,r)}}salida(t,e){let n=this.t-e.t0;if(t.tipo!=="izq")if(t.tipo==="main"){let s=Math.max(0,n-(t.len-0)/e.v0);this.M.demora.push(s),this.M.paradas.push(e.paradas),this.M.sinParar.push(e.paradas===0?1:0),this.M.porDir[t.dir].push(s),this.M.demora.length>300&&(this.M.demora.shift(),this.M.paradas.shift(),this.M.sinParar.shift()),this.M.porDir[t.dir].length>200&&this.M.porDir[t.dir].shift(),this.M.salidas++}else this.M.latDemora.push(Math.max(0,n-t.len/e.v0)),this.M.latDemora.length>200&&this.M.latDemora.shift()}lanzarAmbulancia(t){let e=this.nuevoVehiculo("amb");return e.dir=t,e.u=0,e.v=14,e.t0=this.t,e.sigue=!0,e.cruzados=[],this.ambs.push(e),this.msg(0,0,"preempt","ambulancia en camino "+(t===0?"\u2191 norte":"\u2193 sur")),e}ambPos(t){return t.dir===0?vn+t.u:yn-t.u}pasoAmb(t,e){let n=this.main[t.dir][0],s=this.opts,r=16.7;if(s.preempcion)for(let o of n.stops){let c=o.u-t.u;if(c<-2||c>330)continue;let l=this.ctrls[o.c];if(c/Math.max(t.v,8)<22){if(!l.preempt){let h=t.dir===0?o.c-1:o.c+1;h>=0&&h<=5&&h!==o.c&&this.msg(h,o.c,"preempt","aviso por la red")}l.solicitarPreempt(t.dir===0?1:-1,this.t)}}for(let o of n.stops){if(o.u<t.u-2)continue;let c=o.u-t.u;if(c>130)break;let l=this.ctrls[o.c],h=l.cabezal("M",0);if(h!=="G"&&!(s.preempcion&&l.preempt)){c<40&&(r=Math.min(r,3.2+.18*Math.max(0,c-8)));break}if(h!=="G"&&s.preempcion&&l.preempt){c<25&&(r=Math.min(r,7));break}}let a=r>t.v?2.2:-4;t.v=Math.max(.5,t.v+Math.sign(r-t.v)*Math.min(Math.abs(r-t.v),Math.abs(a)*e)),t.u+=t.v*e;for(let o of n.stops)if(t.u>o.u+3&&!t.cruzados.includes(o.u)){t.cruzados.push(o.u);let c=this.ctrls[o.c];c.preempt&&t.cruzados.length&&(c.preempt.vence=Math.min(c.preempt.vence,this.t+1.5))}t.u>n.len&&(this.M.amb.push({t:this.t-t.t0,dir:t.dir}),this.ultimaAmb={tr:t.tr||[],dir:t.dir,t:this.t},this.ambs.splice(this.ambs.indexOf(t),1))}nuevoPeaton(t,e){let n=this.rngP,s=n()<.5?"W":"E",r=.85+.5*n()+(n()<.12?-.25:0),a=t===1&&this.opts.puente&&n()<z_,o={id:this.id++,c:t,desde:s,v:Math.max(.6,r),x:s==="W"?-13:13,estado:"espera",t0:this.t,puente:a,ruta:null,k:0,y:0,dist:0};if(a){let c=s==="W"?-1:1;o.ruta=[[c*16,Ot[1],0],[c*16,Ue+72,0],[c*16,Ue,6.2],[-c*16,Ue,6.2],[-c*16,Ue+72,0],[-c*16,Ot[1],0]],o.estado="puente",o.x=c*16,o.s=Ot[1],o.seg=0,o.v=Math.min(o.v,1.05),this.M.pedPuente++}else o.s=Ot[t]+(n()<.5?-6:6),this.opts.peaton&&this.ctrls[t].llamarPeaton();return this.peds.push(o),o}pasoPeatones(t){for(let e of[0,1])for(let n of this.main[e])n.pedUs=[];for(let e=0;e<6;e++)this.t>=this.pedNext[e]&&(this.nuevoPeaton(e),this.pedNext[e]=this.expoPed(e));for(let e of this.peds){let n=this.ctrls[e.c];if(e.estado==="puente"){let r=e.ruta[e.seg],a=e.ruta[e.seg+1];if(!a){e.estado="fin",this.M.pedTPuente.push(this.t-e.t0);continue}let o=a[0]-e.x,c=a[1]-e.s,l=a[2]-e.y,h=Math.hypot(o,c),f=e.v*t*(l>.01?.9:1);h<=f?(e.x=a[0],e.s=a[1],e.y=a[2],e.seg++):(e.x+=o/h*f,e.s+=c/h*f,e.y=r[2]+(a[2]-r[2])*(1-Math.hypot(a[0]-e.x,a[1]-e.s)/Math.hypot(a[0]-r[0],a[1]-r[1])));continue}let s=e.desde==="W"?1:-1;if(e.estado==="espera")this.opts.peaton?n.pedDisplay==="W"&&13/e.v+1<=n.tHastaVerde()&&(e.estado="cruza",e.t1=this.t,this.M.pedNivel++):this.t-e.t0>4&&this.huecoPeaton(e)&&(e.estado="cruza",e.t1=this.t,this.M.pedExpuestos++,this.M.pedNivel++);else if(e.estado==="cruza"||e.estado==="refugio"){if(e.estado==="refugio"){n.pedDisplay==="W"&&13/e.v+1<=n.tHastaVerde()?e.estado="cruza":this.bloquear(e);continue}let r=e.x+s*e.v*t,a=e.x*s<0&&r*s>=0;if(this.opts.peaton&&a&&(13/e.v+1>n.tHastaVerde()||n.pedDisplay==="DW"&&n.estado!=="LG"&&n.estado!=="LY"&&n.estado!=="LR")){e.estado="refugio",e.xRef=e.x,this.M.pedRefugio++;continue}e.x=r,this.bloquear(e),e.x*s>13&&(e.estado="fin",this.M.pedEsperas.push(this.t-e.t0),this.M.pedTNivel.push(this.t-e.t0))}}this.peds=this.peds.filter(e=>e.estado!=="fin");for(let e of["pedEsperas","pedTPuente","pedTNivel"])this.M[e].length>120&&this.M[e].splice(0,this.M[e].length-120)}huecoPeaton(t){for(let e of[0,1])for(let n of this.main[e]){let s=t.s,r=e===0?s-vn:yn-s;for(let a of n.cars){let o=r-a.u;if(o>-6&&o<a.v*5.5+6)return!1}}return!0}bloquear(t){for(let e of[0,1])for(let n of this.main[e]){let s=(e===0?1:-1)*Ls[n.k],r=e===0?t.s-vn:yn-t.s;Math.abs(t.x-s)<2.4&&n.pedUs.push(r)}}fijarEscenario(t,e){this.opts.escenario=t,(e||!this.opts.auto)&&this.cambiarPlan(t)}cambiarPlan(t){if(t!==this.planKey){this.planKey=t,this.plan=$n[t],this.offsets=this.calcOffsets(t);for(let e of this.ctrls)e.estado==="MG"&&(e.forceOff=e.proximoForceOff(this.t,yr));this.planDesde=this.t,this.msg(0,5,"plan","plan \xAB"+this.plan.nombre+"\xBB")}}detectarPlan(){let t=this.ventana.filter(s=>s>this.t-180);if(this.ventana=t,this.t-this.planDesde<150)return;let e=t.length*20,n=this.planKey;this.planKey==="semana"&&e>1300?n=e>1800?"feria":"finde":this.planKey==="finde"?e>1850?n="feria":e<1200&&(n="semana"):this.planKey==="feria"&&e<1700&&(n=e<1200?"semana":"finde"),n!==this.planKey&&this.cambiarPlan(n)}paso(t){this.t+=t,this.spawnMain();let e=Math.floor(this.t/this.plan.C);if(e!==this.cicloN&&(this.cicloN=e,this.opts.coordinar))for(let n=0;n<6;n++)n!==2&&this.msg(2,n,"sync","");for(let n of this.ctrls)n.paso(this.t,t);for(let n of this.lanes)this.moverCarril(n,t);for(let n of this.ambs.slice())this.pasoAmb(n,t);if(this.pasoPeatones(t),Math.abs(this.t*10%10)<1){for(let n of[0,1])for(let s of this.main[n])for(let r of s.cars)r.traza&&r.traza.pts.push([this.t,n===0?vn+r.u:yn-r.u]);for(let n of this.ambs)n.tr=n.tr||[],n.tr.push([this.t,n.dir===0?vn+n.u:yn-n.u]);for(;this.trazas.length&&this.trazas[0].pts.length&&this.trazas[0].pts[this.trazas[0].pts.length-1][0]<this.t-220;)this.trazas.shift()}for(let n=0;n<2;n++)for(let s of this.main[n])for(let r of s.cars){let a=n===0?Ot[0]-60-vn:yn-(Ot[5]+60);!r.contado&&r.u>=a&&(r.contado=!0,this.conteo[0][n]++,n===0&&this.ventana.push(this.t))}this.opts.auto&&Math.floor(this.t*10)%20===0&&this.detectarPlan()}avanzar(t){let e=Math.round(t/.1);for(let n=0;n<e;n++)this.paso(.1)}stats(){let t=n=>n.length?n.reduce((s,r)=>s+r,0)/n.length:0,e=this.M;return{demora:t(e.demora),paradas:t(e.paradas),sinParar:t(e.sinParar),n:e.salidas,demoraNB:t(e.porDir[0]),demoraSB:t(e.porDir[1]),lat:t(e.latDemora),amb:e.amb.slice(),pedEspera:t(e.pedEsperas),tPuente:e.pedTPuente.length?t(e.pedTPuente):null,tNivel:e.pedTNivel.length?t(e.pedTNivel):null,expuestos:e.pedExpuestos,puente:e.pedPuente,nivel:e.pedNivel,refugio:e.pedRefugio,izq:e.izq}}colas(){let t=[];for(let e=0;e<6;e++){let n=[0,0];for(let s=0;s<2;s++){let r=e===5?s===0?bn[0]-we:bn[1]+we:s===0?Ot[e]-we:Ot[e]+we,a=s===0?r-vn:yn-r,o=0;for(let c of this.main[s])for(let l of c.cars)l.v<2.5&&l.u<a+1&&l.u>a-160&&o++;n[s]=o*7/2}t.push(n)}return t}},z_=.35;var $t=i=>-i;function H_(i,t){let e=new kt(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=e.r,s[r*3+1]=e.g,s[r*3+2]=e.b;return i.setAttribute("color",new _e(s,3)),i}var Pn=class{constructor(){this.l=[]}caja(t,e,n,s,r,a,o,c=0,l=0){let h=new De(t,e,n);return l&&h.rotateX(l),c&&h.rotateY(c),h.translate(s,r,a),this.geo(h,o)}geo(t,e){return t.index&&(t=t.toNonIndexed()),this.l.push(H_(t,e)),this}malla(t,e=!0){let n=rd(this.l,!1),s=new Zt(n,t);return s.castShadow=e,s.receiveShadow=!0,s}},fo=()=>new _n({vertexColors:!0,roughness:.92,metalness:0,flatShading:!0}),V_=()=>new be({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),Ql=3882821,hd=4409165,br=12432807,G_=14078148,W_=7311938,ud=9404010,X_=4869458,po=[15918019,15320170,14711391,16032353,14205861,16775920,10276832,11913626,14263731,13204323,16177312,15261904],dd=[11818815,10570293,12871754],fd=[14238266,15774761,2981816,3120746,15233866,9329576];function q_(i,t){let e=!1;for(let n=0,s=t.length-1;n<t.length;s=n++){let r=t[n],a=t[s];r[1]>i[1]!=a[1]>i[1]&&i[0]<(a[0]-r[0])*(i[1]-r[1])/(a[1]-r[1])+r[0]&&(e=!e)}return e}var Y_=i=>{let t=0,e=0;for(let n of i)t+=n[0],e+=n[1];return[t/i.length,e/i.length]};function pd(i){let t=null;for(let h=0;h<i.length-1;h++){let f=i[h],d=i[h+1],u=Math.hypot(d[0]-f[0],d[1]-f[1]);if(u<1)continue;let m=(d[0]-f[0])/u,_=(d[1]-f[1])/u,g=1e9,p=-1e9,S=1e9,M=-1e9;for(let L of i){let A=L[0]*m+L[1]*_,R=-L[0]*_+L[1]*m;g=Math.min(g,A),p=Math.max(p,A),S=Math.min(S,R),M=Math.max(M,R)}let v=(p-g)*(M-S);(!t||v<t.A)&&(t={A:v,ux:m,uz:_,u0:g,u1:p,v0:S,v1:M})}if(!t)return null;let{ux:e,uz:n,u0:s,u1:r,v0:a,v1:o}=t,c=(s+r)/2,l=(a+o)/2;return{x:c*e-l*n,z:c*n+l*e,w:r-s,d:o-a,ry:Math.atan2(-n,e)}}function md(){let i=new Ee,t=Jn(7),e=(C,T)=>C+(T-C)*t(),n=C=>C[Math.floor(t()*C.length)],s=new rn,r=new rn,a=new rn,o=new rn,c=new rn,l=new rn,h=-210,f=1460,d=new Set,u=(C,T)=>Math.round(C/2)*100003+Math.round(T/2),m=(C,T,F)=>{for(let N=-F;N<=F;N+=2)for(let W=-F;W<=F;W+=2)N*N+W*W<=F*F&&d.add(u(C+N,T+W))},_=(C,T,F=0)=>{for(let N=-F;N<=F;N+=2)for(let W=-F;W<=F;W+=2)if(d.has(u(C+N,T+W)))return!1;return!0},g=(C,T=0)=>{let F=1e9,N=-1e9,W=1e9,G=-1e9;for(let y of C)F=Math.min(F,y[0]),N=Math.max(N,y[0]),W=Math.min(W,y[1]),G=Math.max(G,y[1]);for(let y=F-T;y<=N+T;y+=2)for(let x=W-T;x<=G+T;x+=2)d.add(u(y,x))},p=Bi(560);s.poligono([[p[0]-5e3,p[1]-5e3],[p[0]+5e3,p[1]-5e3],[p[0]+5e3,p[1]+5e3],[p[0]-5e3,p[1]+5e3]],-.08,10267498);let S=[9412703,11773034,8165973,12759674,8822883,11051359],M=[];for(let C=0;C<60;C++){let T=e(0,Math.PI*2),F=e(520,1700),N=p[0]+Math.cos(T)*F,W=p[1]+Math.sin(T)*F*.9,G=e(70,240),y=e(60,200),x=e(0,Math.PI),P=S[C%S.length];if(pi(N,W)[0]<380)continue;let H=Math.cos(x),V=Math.sin(x),q=[[-G/2,-y/2],[G/2,-y/2],[G/2,y/2],[-G/2,y/2]].map(it=>[N+it[0]*H+it[1]*V,W-it[0]*V+it[1]*H]);if(s.poligono(q,-.07+C*4e-4,P),M.push({X:N,Zz:W,w:G,d:y,ry:x,col:P}),C%5===0)for(let it=-G/2+3;it<G/2-2;it+=3.2){let st=[it,-y/2+2],dt=[it,y/2-2],Dt=rt=>[N+rt[0]*H+rt[1]*V,W-rt[0]*V+rt[1]*H];c.cinta([Dt(st),Dt(dt)],1.1,-.04,4155956)}}let v=(C,T,F,N,W,G,y,x=4)=>{let P=typeof N=="function"?N:()=>N,H=typeof W=="function"?W:()=>W;for(let V=T;V<F;V+=x){let q=Math.min(V+x,F),it=(V+q)/2,st=se(P(it),V),dt=se(H(it),V),Dt=se(H(it),q),rt=se(P(it),q);C.quad([st[0],G,st[1]],[rt[0],G,rt[1]],[Dt[0],G,Dt[1]],[dt[0],G,dt[1]],y,!0)}},L=(C,T,F,N,W,G,y)=>{let x=se(T,N),P=se(F,N),H=se(F,W),V=se(T,W);C.quad([x[0],G,x[1]],[V[0],G,V[1]],[H[0],G,H[1]],[P[0],G,P[1]],y,!0)},A=[...Ot.slice(0,5),1233],R=C=>{for(let T=0;T<5;T++)if(Math.abs(C-Ot[T])<7.5)return!0;return C>1212&&C<1254},D=[[],[]];for(let C=0;C<2;C++)for(let T=0;T<6;T++)if(jn[C][T]){let F=T===5?bn[C]:Ot[T],N=C===0?F-we:F+we;D[C].push(C===0?[N-Mn,N]:[N,N+Mn])}let E=(C,T)=>D[C].some(F=>T>=F[0]-2&&T<=F[1]+2);v(r,h,f,3,10,.07,Ql),v(r,h,f,-10,-3,.07,hd);for(let C=h;C<f;C+=4){let T=C+2;if(R(T)){L(r,-3.2,3.2,C,C+4,.07,Ql);continue}let F=E(1,T)?-.25:-3.2,N=E(0,T)?.25:3.2;L(r,F,N,C,C+4,.2,G_),N-F>1.2&&L(l,F+.3,N-.3,C,C+4,.215,W_),E(0,T)&&L(r,.25,3,C,C+4,.07,Ql),E(1,T)&&L(r,-3,-.25,C,C+4,.07,hd)}v(r,h,f,10,12.6,.12,br),v(r,h,f,-12.6,-10,.12,br),v(s,h,f,12.6,19.6,.05,8824148),v(s,h,f,-19.6,-12.6,.05,8824148);for(let C of[1,-1]){for(let T=h;T<f;T+=9)!R(T)&&!R(T+3.6)&&L(a,C*6.5-.07,C*6.5+.07,T,T+3.6,.14,15790056);for(let T=h;T<f;T+=4){let F=T+2;if(R(F))continue;let N=C>0?0:1,W=E(N,F);L(a,C*3.1-.07,C*3.1+.07,T,T+4,.14,W?15790056:15254588),L(a,C*9.85-.07,C*9.85+.07,T,T+4,.14,15790056)}}for(let C=0;C<5;C++){for(let T of[-6,6]){for(let N=-9.4;N<=9.4;N+=1.1)Math.abs(N)<3||L(a,N-.275,N+.275,Ot[C]+T-1.5,Ot[C]+T+1.5,.155,16118762);let F=se(0,Ot[C]+T);o.caja(1,.36,3.4,F[0],.07,F[1],13682872,Zn(Ot[C]+T)),L(a,-.4,.4,Ot[C]+T-1.5,Ot[C]+T+1.5,.45,10133670)}L(a,3.2,10,Ot[C]-9.4,Ot[C]-8.95,.155,16118762),L(a,-10,-3.2,Ot[C]+8.95,Ot[C]+9.4,.155,16118762)}for(let C of bn)L(a,3.2,10,C-9.4,C-8.95,.155,16118762),L(a,-10,-3.2,C+8.95,C+9.4,.155,16118762);for(let C=0;C<2;C++)for(let T=0;T<6;T++)if(jn[C][T]){let F=T===5?bn[C]:Ot[T],N=C===0?F-we:F+we,W=C===0?1:-1,G=N-W*14,y=G+W*2.4,x=W*Qn;L(a,x-.17,x+.17,Math.min(G,y),Math.max(G,y),.15,16118762);let P=se(x-W*1.3,y),H=se(x,y-W*.8),V=se(x,y+W*.8);a.tri([P[0],.15,P[1]],[H[0],.15,H[1]],[V[0],.15,V[1]],16118762,!0)}let b=[],U=(C,T,F,N)=>{let W=T==="E"?1:-1,G=Ot[C]+F,y=se(W*10,G),x=se(W*(10+Kn),G);b.push([y,x]),r.cinta([y,x],8.2,.065,ud);for(let P of[5.3,-5.3]){let H=se(W*10,G+P),V=se(W*(10+Kn),G+P);r.cinta([H,V],2,.1,br)}for(let P=0;P<Kn;P+=8)L(a,W*(16+P)-1.5,W*(16+P)+1.5,G-.06,G+.06,.14,15261641);if(N)for(let P=-3;P<=3;P++)L(a,W*14.5,W*15.1,G+P*1.1-.27,G+P*1.1+.27,.15,16118762)};for(let C of Qe)U(C.c,C.lado,C.sOff,!0);for(let[C,T]of[[0,-1],[2,-1],[3,-1],[4,-1],[1,1]])U(C,T>0?"E":"W",0,!1);let K=(C,T)=>{for(let[F,N]of b){let W=N[0]-F[0],G=N[1]-F[1],y=W*W+G*G,x=Math.max(0,Math.min(1,((C-F[0])*W+(T-F[1])*G)/y));if(Math.hypot(C-F[0]-x*W,T-F[1]-x*G)<7)return!0}return!1};function $(C){return C}for(let C=h;C<f;C+=3)for(let T=-23;T<=23;T+=2){let F=se(T,C);d.add(u(F[0],F[1]))}for(let[C,T]of b)for(let F=0;F<=1;F+=.02)m(C[0]+(T[0]-C[0])*F,C[1]+(T[1]-C[1])*F,7);let Q={residential:1,service:1,tertiary:1,unclassified:1,living_street:1,secondary:1,pedestrian:1,track:1,tertiary_link:1,primary_link:1},at=[];for(let C of Yn.calles){if(!Q[C.k])continue;let T=[];for(let G=0;G<C.p.length-1;G++){let y=C.p[G],x=C.p[G+1],P=Math.hypot(x[0]-y[0],x[1]-y[1]),H=Math.max(1,Math.ceil(P/5));for(let V=0;V<H;V++)T.push([y[0]+(x[0]-y[0])*V/H,y[1]+(x[1]-y[1])*V/H])}T.push(C.p[C.p.length-1]);let F=C.k==="residential"||C.k==="service"||C.k==="living_street"||C.k==="pedestrian"||C.k==="unclassified"?ud:C.k==="track"?12166526:X_,N=[],W=()=>{if(N.length>=2&&(r.cinta(N,C.w,.05,F),C.k==="residential"||C.k==="tertiary"||C.k==="unclassified")){let G=[],y=[];for(let x=0;x<N.length;x++){let P=N[Math.max(0,x-1)],H=N[Math.min(N.length-1,x+1)],V=H[0]-P[0],q=H[1]-P[1],it=Math.hypot(V,q)||1;V/=it,q/=it;let st=C.w/2+.6;G.push([N[x][0]+q*st,N[x][1]-V*st]),y.push([N[x][0]-q*st,N[x][1]+V*st])}r.cinta(G,1.2,.07,br),r.cinta(y,1.2,.07,br)}N=[]};for(let G of T){let y=pi(G[0],G[1])[0]<20.5||K(G[0],G[1]);y?W():N.push(G),!y&&C.k!=="primary_link"&&C.k!=="tertiary_link"&&C.k!=="track"&&at.push({p:G,w:C.w})}if(W(),C.k!=="tertiary_link"&&C.k!=="primary_link")for(let G of T)m(G[0],G[1],C.w/2+1)}for(let C of Yn.agua){s.cinta(C.p,C.k==="canal"?4:3,-.02,5935029);for(let T of C.p)m(T[0],T[1],5)}let et=[],ot=(C,T,F=1)=>{c.cilindro(.2*F,2.4*F,C,0,T,7031346,5);let N=t()<.1?9134015:n([5212730,6134339,4160058,7514186,6723135]);c.esfera(2.1*F,C,3.6*F,T,N,.85),t()<.5&&c.esfera(1.4*F,C+e(-.9,.9),4.7*F,T+e(-.9,.9),N,.9)},j=(C,T,F)=>{let N=pd(C);if(!N)return;let W=0,G=0;for(;W<T&&G++<T*20;){let y=e(-N.w/2,N.w/2),x=e(-N.d/2,N.d/2),P=Math.cos(N.ry),H=Math.sin(N.ry),V=[N.x+y*P+x*H,N.z-y*H+x*P];q_(V,C)&&(F(V),W++)}},xt=(C,T,F)=>{o.cilindro(.65,1.25,C,T+.35,F,15921902,8),o.caja(1,.35,1,C,T,F,10132116)},Mt=[];for(let C of Yn.areas){let T=C.p.slice(0,-1);if(T.length<3)continue;let F=C.k,N=Y_(T),W=pd(T);switch(pi(N[0],N[1])[0]<22&&F!=="mall"&&g(T,2),F){case"park":s.poligono(T,0,7315530),j(T,14,G=>ot(G[0],G[1],e(.9,1.4))),g(T,2);break;case"cemetery":s.poligono(T,0,10134906),j(T,90,G=>o.caja(.9,e(.5,1.2),2,G[0],0,G[1],n([15789540,13223096,15196105]),W?W.ry:0)),g(T,2);for(let G=0;G<T.length;G++){let y=T[G],x=T[(G+1)%T.length];r.cinta([y,x],.5,.01,15261904)}break;case"churchyard":s.poligono(T,0,13221800),g(T,2);break;case"school":if(s.poligono(T,0,13223352),W){for(let G of[-.28,.28])o.caja(Math.min(W.w*.7,40),4.2,8,W.x+G*W.d*Math.sin(W.ry),0,W.z+G*W.d*Math.cos(W.ry),15984312,W.ry);o.caja(Math.min(W.w*.7,40),.5,8.6,W.x,4.2,W.z,12867644,W.ry)}g(T,3);break;case"swimming_pool":s.poligono(T,.03,4891608),g(T,2);break;case"pitch":s.poligono(T,.02,6266437),g(T,2);break;case"track":s.poligono(T,.02,11887935),g(T,2);break;case"sports_centre":s.poligono(T,.02,10135706),g(T,2);break;case"parking":s.poligono(T,.04,5264731),g(T,2);break;case"fuel":{if(s.poligono(T,.03,11184547),W){let G=W.ry,y=Math.cos(G),x=Math.sin(G),P=(q,it)=>[W.x+q*y+it*x,W.z-q*x+it*y],H=P(0,0);o.caja(14,.5,8,H[0],4.5,H[1],15263970,G),o.caja(14.2,.35,8.2,H[0],4.2,H[1],14236203,G);for(let[q,it]of[[-6,-3],[6,-3],[-6,3],[6,3]]){let st=P(q,it);o.caja(.35,4.5,.35,st[0],0,st[1],14145488)}for(let q of[-3.5,3.5]){let it=P(q,0);o.caja(.8,1.5,.5,it[0],0,it[1],14236203,G)}let V=P(0,-W.d/2+3);o.caja(10,3.6,5,V[0],0,V[1],16052194,G)}g(T,3);break}case"mall":case"department_store":{let G=F==="mall"?8:7;o.prisma(T,0,G,n([15261643,14273972,15124896]),9078656),W&&o.caja(W.w*.5,1.4,.4,W.x,G-2.6,W.z,n(fd),W.ry),g(T,8);break}case"church":{if(o.prisma(T,0,9,15260867,8211002),W){let G=Math.cos(W.ry),y=Math.sin(W.ry),x=[W.x+W.w/2*G,W.z-W.w/2*y];o.caja(4,17,4,x[0],0,x[1],14734260,W.ry),o.piramide(4.6,4,4.6,x[0],17,x[1],10570293,W.ry),o.caja(.3,2.2,.3,x[0],21,x[1],14275523),o.caja(1.4,.3,.3,x[0],22,x[1],14275523)}g(T,4);break}case"place_of_worship":o.prisma(T,0,6,15260867,9263686),g(T,3);break;case"university":o.prisma(T,0,8,15063231,10130570),g(T,4);break;case"hotel":o.prisma(T,0,7.5,15918019,11818815),Mt.push(N),g(T,3);break;case"grandstand":o.prisma(T,0,4,13617856,9210501),g(T,2);break;case"edificio":o.prisma(T,0,e(3.5,5.5),n(po),13617078),g(T,2);break;default:break}}for(let C of Yn.pois){let[T,F]=C.p;if(pi(T,F)[0]<24||K(T,F))continue;let N=C.k,W=Zn(pi(T,F)[1])+Math.round(e(0,3))*Math.PI/2*0,G=(y,x,P,H,V)=>{o.caja(y,P,x,T,0,F,H,W),o.caja(y+.5,.45,x+.5,T,P,F,14209216,W),V&&o.caja(y*.8,.9,.3,T,P-1.3,F,V,W),m(T,F,Math.max(y,x)/2+3)};if(N==="clinic")G(12,16,5,16053486,3837904),o.caja(2.4,2.4,.2,T,2.2,F,16777215,W),o.caja(.7,2,.25,T,2.4,F,14236203,W),o.caja(2,.7,.25,T,3.05,F,14236203,W);else if(N==="hotel")G(14,20,8,15918019,11818815),o.piramide(12,2.4,18,T,8.45,F,n(dd),W);else if(N==="supermarket")G(26,38,6.5,15262418,14236203);else if(N==="restaurant")G(9,12,4.4,n(po),15774761);else if(N==="cheese")G(8,10,4.2,16181168,15774761);else if(N==="pharmacy")G(8,11,4.4,16053486,3120746);else if(N==="bank")G(11,14,5,14276303,2973608);else if(N==="convenience")G(7,9,3.8,15261904,14236203);else if(N==="bus_station"){o.caja(14,.3,4,T,3.2,F,13222836,W);for(let y of[-6,6])o.caja(.3,3.2,.3,T+y,0,F,7829367,W);m(T,F,8)}else N==="fountain"?(o.cilindro(2.6,.7,T,0,F,14275523,12),o.cilindro(.5,2,T,.7,F,14275523,8),m(T,F,5)):N==="attraction"?(o.caja(2,6,2,T,0,F,14275523,W),m(T,F,4)):N==="place_of_worship"&&G(8,12,6,15260867,9263686)}let bt=new rn;{let C=Bi(1233),T=Yn.puentes.filter(F=>F.p.some(N=>Math.hypot(N[0]-C[0],N[1]-C[1])<160)).slice(0,2);if(T.length===2){let F=T[0].p,N=T[1].p,W=Math.hypot(F[0][0]-N[0][0],F[0][1]-N[0][1])<Math.hypot(F[0][0]-N[N.length-1][0],F[0][1]-N[N.length-1][1])?N:N.slice().reverse(),G=F[0],y=F[F.length-1],x=W[0],P=W[W.length-1],H=[(G[0]+x[0])/2,(G[1]+x[1])/2],V=[(y[0]+P[0])/2,(y[1]+P[1])/2],q=Math.hypot(V[0]-H[0],V[1]-H[1]),it=(V[0]-H[0])/q,st=(V[1]-H[1])/q;i.userData.paso={c:[(H[0]+V[0])/2,(H[1]+V[1])/2],u:[it,st],L:q};let dt=8.2,Dt=1.3,rt=115,vt=14.5,Et=[];for(let X=-rt;X<=q+rt;X+=5){let Y=X<0?dt*(1+X/rt):X>q?dt*(1-(X-q)/rt):dt;Et.push([H[0]+it*X,H[1]+st*X,Math.max(0,Y),X<0||X>q])}let Ut=X=>Et.map(Y=>[Y[0]+st*X,Y[1]-it*X]),lt=Ut(vt/2),Ct=Ut(-vt/2),Ht=11579046,re=9407878;for(let X=0;X<Et.length-1;X++){let Y=Et[X][2],tt=Et[X+1][2],mt=Et[X][3]?0:Y-Dt,gt=Et[X+1][3]?0:tt-Dt;bt.quad([lt[X][0],Y,lt[X][1]],[lt[X+1][0],tt,lt[X+1][1]],[Ct[X+1][0],tt,Ct[X+1][1]],[Ct[X][0],Y,Ct[X][1]],4014150),bt.quad([lt[X][0],mt,lt[X][1]],[lt[X+1][0],gt,lt[X+1][1]],[lt[X+1][0],tt,lt[X+1][1]],[lt[X][0],Y,lt[X][1]],Ht),bt.quad([Ct[X][0],mt,Ct[X][1]],[Ct[X][0],Y,Ct[X][1]],[Ct[X+1][0],tt,Ct[X+1][1]],[Ct[X+1][0],gt,Ct[X+1][1]],Ht),!Et[X][3]&&!Et[X+1][3]&&bt.quad([lt[X][0],mt,lt[X][1]],[Ct[X][0],mt,Ct[X][1]],[Ct[X+1][0],gt,Ct[X+1][1]],[lt[X+1][0],gt,lt[X+1][1]],re);for(let[St,Kt]of[[lt,1],[Ct,-1]]){let xe=[St[X][0]-Kt*st*.3,St[X][1]+Kt*it*.3],Yt=[St[X+1][0]-Kt*st*.3,St[X+1][1]+Kt*it*.3];bt.quad([St[X][0],Y,St[X][1]],[St[X+1][0],tt,St[X+1][1]],[St[X+1][0],tt+.95,St[X+1][1]],[St[X][0],Y+.95,St[X][1]],13618370),bt.quad([St[X][0],Y+.95,St[X][1]],[St[X+1][0],tt+.95,St[X+1][1]],[Yt[0],tt+.95,Yt[1]],[xe[0],Y+.95,xe[1]],14736850),bt.quad([xe[0],Y,xe[1]],[Yt[0],tt,Yt[1]],[Yt[0],tt+.95,Yt[1]],[xe[0],Y+.95,xe[1]],13618370)}{let St=[(lt[X][0]+Ct[X][0])/2,(lt[X][1]+Ct[X][1])/2],Kt=[(lt[X+1][0]+Ct[X+1][0])/2,(lt[X+1][1]+Ct[X+1][1])/2];a.quad([St[0]-st*.08,Y+.06,St[1]+it*.08],[Kt[0]-st*.08,tt+.06,Kt[1]+it*.08],[Kt[0]+st*.08,tt+.06,Kt[1]-it*.08],[St[0]+st*.08,Y+.06,St[1]-it*.08],15254588,!0)}}let O=(C[0]-H[0])*it+(C[1]-H[1])*st;for(let X of[O-24,O+24,O-12,O+12])for(let Y of[-4.5,0,4.5]){let tt=H[0]+it*X+st*Y,mt=H[1]+st*X-it*Y;bt.caja(2.2,dt-Dt,2.2,tt,0,mt,11118495,Math.atan2(-st,it))}for(let X of[O-24,O+24]){let Y=H[0]+it*X,tt=H[1]+st*X;bt.caja(3,1,vt-1,Y,dt-Dt-1,tt,10197654,Math.atan2(-st,it))}for(let X of Et)m(X[0],X[1],14)}}let zt=0,Qt=4200,nt=(C,T,F,N,W,G,y)=>{if(G){let V=e(4.6,7.2),q=n(po);if(o.caja(F,V,N,C,0,T,q,W),o.caja(F+.5,.5,N+.5,C,V,T,14209216,W),!y){let it=Math.cos(W),st=Math.sin(W),dt=C-st*(N/2+.2)*0,Dt=T;o.caja(F*.86,1.1,.35,dt+-st*0+0,V-1.4,Dt,n(fd),W)}return V}let x=t()<.22?2:1,P=x*3.1+e(0,.5),H=n(po);if(o.caja(F,P,N,C,0,T,H,W),t()<.34&&!y)o.dosAguas(F+.6,1.7,N+.8,C,P,T,n(dd),W+Math.PI/2*0);else if(o.caja(F+.4,.45,N+.4,C,P,T,14472390,W),!y&&t()<.55){let V=Math.cos(W),q=Math.sin(W),it=e(-F/4,F/4),st=e(-N/4,N/4);xt(C+it*V+st*q,P+.45,T-it*q+st*V)}return P},ct=(C,T,F,N,W,G,y)=>{let x=Math.max(F,N)/2;if(!_(C,T,Math.min(x*.6,5)))return!1;if(nt(C,T,F,N,W,G,y),m(C,T,x*.7),zt++,!y&&t()<.5){let P=[C+e(-x,x),T+e(-x,x)];_(P[0],P[1],0)&&ot(P[0],P[1],e(.8,1.3))}return!0};for(let C of Yn.calles)if(["residential","service","tertiary","unclassified","living_street"].includes(C.k))for(let T=0;T<C.p.length-1&&zt<Qt;T++){let F=C.p[T],N=C.p[T+1],W=Math.hypot(N[0]-F[0],N[1]-F[1]);if(W<6)continue;let G=(N[0]-F[0])/W,y=(N[1]-F[1])/W,x=-y,P=G,H=Math.atan2(-y,G);for(let V of[1,-1]){let q=e(2,6);for(;q<W-6&&zt<Qt;){let it=e(7.5,13),st=e(8,13),dt=C.w/2+2.6+st/2,Dt=F[0]+G*(q+it/2)+x*V*dt,rt=F[1]+y*(q+it/2)+P*V*dt,vt=pi(Dt,rt)[0];if(vt>24&&!K(Dt,rt)&&t()<.9){let Et=vt<150&&t()<.3,Ut=vt>330;ct(Dt,rt,it,st,H,Et,Ut)}q+=it+e(.8,3.5)}}}for(let C of[1,-1]){let T=h+e(0,20);for(;T<f&&zt<Qt+600;){let x=function(P,H,V){let q=V[0]-H[0],it=V[1]-H[1],st=q*q+it*it,dt=Math.max(0,Math.min(1,((P[0]-H[0])*q+(P[1]-H[1])*it)/st));return Math.hypot(P[0]-H[0]-dt*q,P[1]-H[1]-dt*it)},F=e(11,26),N=e(11,20),W=C*(23.5+N/2),G=se(W,T+F/2),y=!1;for(let[P,H]of b){let V=[(P[0]+H[0])/2,(P[1]+H[1])/2];Math.hypot(V[0]-G[0],V[1]-G[1])<70&&x(G,P,H)<14+F/2&&(y=!0)}!y&&t()<.82&&ct(G[0],G[1],N,F,Zn(T+F/2),t()<.65,!1),T+=F+e(2,9)}}for(let C=h;C<f;C+=e(11,16)){if(C>1205&&C<1262)continue;let T=!0;for(let F of Ot)Math.abs(C-F)<16&&(T=!1);if(T){if(!E(0,C)&&!E(1,C)){let F=se(0,C);ot(F[0],F[1],.75)}for(let F of[1,-1])if(t()<.8){let N=se(F*14.8,C+e(-3,3));K(N[0],N[1])||ot(N[0],N[1],e(.9,1.2))}}}for(let C=0;C<900;C++){let T=e(0,Math.PI*2),F=e(30,900),N=p[0]+Math.cos(T)*F*.9,W=p[1]+Math.sin(T)*F*1.5;_(N,W,3)&&pi(N,W)[0]>26&&(ot(N,W,e(.8,1.5)),m(N,W,3))}let wt=new Ee;wt.name="puente";{let C=new Pn,T=6.2,F=7241100,N=14923322;C.caja(33,.35,2.6,0,T,$t(Ue),F),C.caja(33,1.1,.12,0,T+.7,$t(Ue)+1.3,N),C.caja(33,1.1,.12,0,T+.7,$t(Ue)-1.3,N);for(let W of[-11.2,0,11.2])C.caja(.9,T,.9,W,T/2,$t(Ue),F);for(let W of[1,-1]){let y=Math.hypot(72,T),x=-Math.atan2(T,72),P=$t(Ue+36),H=new De(2.6,.3,y);H.rotateX(x),H.translate(W*16,T/2,P),C.geo(H,F);for(let V of[-1.3,1.3]){let q=new De(.12,1.1,y);q.rotateX(x),q.translate(W*16+V,T/2+.7,P),C.geo(q,N)}for(let V=0;V<=8;V++)C.caja(.5,T*(1-V/8)*.95,.5,W*16,T*(1-V/8)/2*.95,$t(Ue+72*V/8),F);C.caja(2.6,.3,4,W*16,T,$t(Ue),F)}wt.add(C.malla(fo()))}let pt=new Ee,It=new Ee;{let C=se(0,Ue);pt.position.set(C[0],0,C[1]),pt.rotation.y=Zn(Ue),It.position.z=Ue,It.add(wt),pt.add(It)}i.add(pt);let Ft=document.createElement("canvas");Ft.width=512,Ft.height=128;let Nt=Ft.getContext("2d");Nt.fillStyle="#2b5d3a",Nt.fillRect(0,0,512,128),Nt.strokeStyle="#f3efe2",Nt.lineWidth=6,Nt.strokeRect(8,8,496,112),Nt.fillStyle="#f3efe2",Nt.font="700 46px 'Barlow Semi Condensed', Arial Narrow, sans-serif",Nt.textAlign="center",Nt.fillText("TEQUISQUIAPAN",256,62),Nt.font="500 26px 'IBM Plex Sans', Arial, sans-serif",Nt.fillText("Bienvenidos",256,100);let he=new Li(Ft);he.colorSpace=Ve,he.anisotropy=4;let qt=new Zt(new fi(16,4),new be({map:he}));{let C=se(24,1020);qt.position.set(C[0],6.2,C[1]),qt.rotation.y=Zn(1020)-.5;let T=new rn;for(let F of[-7,7]){let N=se(24,1020+F*.8);T.caja(.4,6,.4,N[0],0,N[1],5592405)}i.add(T.malla(fo()))}i.add(qt);let ue=fo(),B=fo();return B.side=ke,i.add(s.malla(ue,!1),r.malla(ue,!1),l.malla(ue,!1),a.malla(V_(),!1,!1),o.malla(ue),c.malla(ue),bt.malla(B)),i.userData.stats={casas:zt,tris:[s,r,a,o,c,bt].reduce((C,T)=>C+T.tris,0)},i}function gd(i,t="tarde"){let e=document.createElement("canvas");e.width=8,e.height=256;let n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,256);t==="dia"?(s.addColorStop(0,"#5f98d4"),s.addColorStop(.62,"#b9d8ee"),s.addColorStop(1,"#f1e8d4")):(s.addColorStop(0,"#2d3f75"),s.addColorStop(.35,"#7b82b3"),s.addColorStop(.6,"#e9a98a"),s.addColorStop(.78,"#f6cf93"),s.addColorStop(1,"#f6d9a8")),n.fillStyle=s,n.fillRect(0,0,8,256);let r=new Li(e);r.colorSpace=Ve,i.background=r,i.fog=new Da(t==="dia"?13623273:14924186,55e-5);let a=new to(t==="dia"?12573183:11844070,9075285,.95);i.add(a);let o=new eo(t==="dia"?16773848:16763274,2.1);o.position.set(-260,210,-380),o.castShadow=!0,o.shadow.mapSize.set(2048,2048);let c=o.shadow.camera;c.left=-170,c.right=170,c.top=170,c.bottom=-170,c.near=10,c.far=900,o.shadow.bias=-6e-4,o.shadow.normalBias=.6,i.add(o,o.target);let l=new rn,h=Jn(11),f=Bi(560);for(let u=0;u<20;u++){let m=u/20*Math.PI*2+h()*.2,_=2300+h()*600,g=260+h()*220;l.esfera(g,f[0]+Math.cos(m)*_,-20,f[1]+Math.sin(m)*_,[8359849,9083566,7767914][u%3],.36+h()*.2)}let d=l.malla(new Ja({vertexColors:!0,fog:!0}),!1);return d.receiveShadow=!1,i.add(d),o}var mo=[Ot[0],Ot[1],Ot[2],Ot[3],Ot[4],1233],Z_=[15921386,12173255,2961462,12072493,3104670,14206880,4156235,14256683],Gx=new I;function $_(){let i=new Pn;i.caja(1.85,.62,4.5,0,.62,0,16777215),i.caja(1.62,.56,2.3,0,1.18,.35,16777215),i.caja(1.66,.4,2,0,1.2,.35,1779507),i.caja(1.86,.18,4.52,0,.36,0,4868682);for(let t of[-.92,.92])for(let e of[-1.4,1.4])i.caja(.18,.62,.62,t,.31,e,921102);return i.l.length?_o(i):null}function J_(){let i=new Pn;i.caja(2.5,2.7,9,0,1.75,0,16777215),i.caja(2.52,.9,8.4,0,2.2,0,1779507),i.caja(2.52,.3,9.02,0,.55,0,5592405);for(let t of[-1.2,1.2])for(let e of[-3,3])i.caja(.3,.9,.9,t,.45,e,921102);return _o(i)}function _d(){let i=new Pn;for(let t of[-.7,.7])i.caja(.34,.16,.08,t,.74,-2.27,16773572),i.caja(.34,.16,.08,t,.74,2.27,12591132);return _o(i)}function K_(){let i=new Pn,t=new Es(.2,.24,1.05,6);t.translate(0,.55,0),i.geo(t,16777215);let e=new Ts(.17,6,5);return e.translate(0,1.32,0),i.geo(e,14726282),_o(i)}function _o(i){return i.malla(new be).geometry}var go=new _n({vertexColors:!0,roughness:.55,metalness:.25}),xd=new be({vertexColors:!0}),j_=(()=>{let i=new fr;return i.moveTo(-.17,0),i.lineTo(-.03,.13),i.lineTo(-.03,.055),i.lineTo(.15,.055),i.lineTo(.15,-.055),i.lineTo(-.03,-.055),i.lineTo(-.03,-.13),i.closePath(),new $a(i)})();function Q_(i,t=!1){return new Zt(t?j_:new dr(.16,14),new be({color:i,side:ke}))}function th(i){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);let s=new Li(t),r=new Oa(new cr({map:s,color:i,transparent:!0,depthWrite:!1,blending:xa,fog:!1}));return r.scale.set(2.6,2.6,1),r}var vd=16726574,yd=16761375,Md=2678890,bd={R:3804940,Y:3812616,G:797976},Sr=class{constructor(t,e,n){this.escena=t,this.sim=e,this.mundo=n,this.grupo=new Ee,t.add(this.grupo),this.autos=new qn($_(),go,1e3),this.autos.castShadow=!0,this.buses=new qn(J_(),go,120),this.buses.castShadow=!0,this.luces=new qn(_d(),xd,1e3),this.lucesB=new qn(_d(),xd,120),this.peat=new qn(K_(),go,160);for(let r of[this.autos,this.buses,this.luces,this.lucesB,this.peat])r.frustumCulled=!1,r.count=0,this.grupo.add(r);this.freno=new qn(new De(1.5,.22,.12),new be({color:16722460}),700),this.freno.count=0,this.freno.frustumCulled=!1,this.grupo.add(this.freno);let s=Z_.map(r=>new kt(r));this.cols=s,this.tmp=new Te,this.c3=new kt,this.pivotes=mo.map(r=>this.pivote(r,this.grupo)),this.construirSemaforos(),this.construirAmbulancias(),this.construirIngenieria(),this.k={puente:e.opts.puente?1:0}}pivote(t,e){let n=new Ee,s=new Ee,r=se(0,t);return n.position.set(r[0],0,r[1]),n.rotation.y=Zn(t),s.position.z=t,n.add(s),e.add(n),s}cabezal(t,e,n,s,r){let a=new Ee;a.position.set(t,e,n),a.rotation.y=s;let o=r==="P"?2:3,c=new Zt(new De(.42,o===3?1.25:.85,.36),new _n({color:1842979,roughness:.7}));c.castShadow=!0,a.add(c);let l=[],h=[];(r==="P"?["R","G"]:["R","Y","G"]).forEach((u,m)=>{let _=Q_(bd[u],r==="A");_.position.set(0,(o===3?.4:.22)-m*(o===3?.4:.44),.19),a.add(_);let g=th(u==="R"?vd:u==="Y"?yd:Md);g.position.copy(_.position),g.position.z+=.08,g.visible=!1,a.add(g),l.push(_),h.push(g)});let d=new Zt(new De(.46,.04,.3),c.material);return d.position.set(0,o===3?.66:.46,.2),a.add(d),a.userData={lamps:l,glows:h,tipo:r},a}construirSemaforos(){this.heads=[];let t=mo.map(()=>new Pn),e=(n,s,r,a)=>{this.pivotes[s].add(n),this.heads.push({g:n,c:s,cab:r,tipo:a})};for(let n=0;n<6;n++){let s=t[n];(n===5?bn:[Ot[n]]).forEach((a,o)=>{let c=a-we,l=a+we,h=jn[0][n]&&(n<5||o===0),f=jn[1][n]&&(n<5||o===1),d=h?12.6:8.4,u=f?12.6:8.4;s.caja(.3,7,.3,11.7,3.5,$t(c)+1.6,4935509),s.caja(d,.22,.22,11.7-d/2,6.6,$t(c)+1.6,4935509);for(let m of Ls)e(this.cabezal(m,5.9,$t(c)+1.55,0,"V"),n,"M0","V");e(this.cabezal(11.4,3.3,$t(c)+1.2,0,"V"),n,"M0","V"),h&&e(this.cabezal(Qn,5.9,$t(c)+1.55,0,"A"),n,"A0","A"),s.caja(.3,7,.3,-11.7,3.5,$t(l)-1.6,4935509),s.caja(u,.22,.22,-11.7+u/2,6.6,$t(l)-1.6,4935509);for(let m of Ls)e(this.cabezal(-m,5.9,$t(l)-1.55,Math.PI,"V"),n,"M0","V");e(this.cabezal(-11.4,3.3,$t(l)-1.2,Math.PI,"V"),n,"M0","V"),f&&e(this.cabezal(-Qn,5.9,$t(l)-1.55,Math.PI,"A"),n,"A0","A")})}for(let[n,s]of Qe.entries()){let r=s.lado==="E"?1:-1,a=Ot[s.c]+s.sOff,o=$t(a)+(r>0?-6.2:6.2);t[s.c].caja(.3,5,.3,r*14.6,2.5,o,4935509),e(this.cabezal(r*14.5,4.4,o,r>0?Math.PI/2:-Math.PI/2,"V"),s.c,"L"+s.fase,"V")}this.botones=[];for(let n=0;n<5;n++)for(let s of[-6,6])for(let r of[1,-1]){let a=$t(Ot[n]+s)+1.9;t[n].caja(.16,3,.16,r*12.4,1.5,a,5922662),e(this.cabezal(r*12.4,2.7,a,r>0?-Math.PI/2:Math.PI/2,"P"),n,"P","P");let o=new Zt(new De(.16,.22,.12),new _n({color:13617072,emissive:0}));o.position.set(r*12.4,1.15,a+0),this.pivotes[n].add(o),this.botones.push({m:o,c:n})}t.forEach((n,s)=>this.pivotes[s].add(n.malla(new _n({vertexColors:!0,roughness:.6}))))}actualizarSemaforos(t){let e=this.sim,n=Math.floor(t*2)%2===0;for(let s of this.heads){let r=e.ctrls[s.c],a=s.g.userData,o;if(s.tipo==="P"){let l=r.pedDisplay;o=l==="W"?"G":l==="F"?n?"R":"":"R",e.opts.peaton||(o="R")}else o=r.cabezal(s.cab[0],s.cab.length>1?+s.cab[1]:0);(a.tipo==="P"?["R","G"]:["R","Y","G"]).forEach((l,h)=>{let f=o===l;a.lamps[h].material.color.setHex(f?l==="R"?vd:l==="Y"?yd:Md:bd[l]),a.glows[h].visible=f})}for(let s of this.botones){let r=e.ctrls[s.c];s.m.material.emissive.setHex(r.pedCall&&e.opts.peaton?n?3842303:1067648:0)}}construirAmbulancias(){this.ambM=[];for(let t=0;t<4;t++){let e=new Ee,n=new Pn;n.caja(2.3,1.5,6.2,0,1.25,0,16185074),n.caja(2.32,.4,6.22,0,1,0,12988464),n.caja(2,.7,1.6,0,1.75,-2.3,1779507),n.caja(2,.2,6,0,2.1,0,15198176);for(let c of[-1.1,1.1])for(let l of[-1.9,1.9])n.caja(.25,.8,.8,c,.4,l,921102);e.add(n.malla(go));let s=new Zt(new De(.9,.22,.4),new be({color:16719904}));s.position.set(-.55,2.3,-1.9);let r=new Zt(new De(.9,.22,.4),new be({color:2777343}));r.position.set(.55,2.3,-1.9);let a=th(16719904);a.position.copy(s.position),a.scale.set(7,7,1);let o=th(3830015);o.position.copy(r.position),o.scale.set(7,7,1),e.add(s,r,a,o),e.visible=!1,e.userData={rl:s,al:r,gl1:a,gl2:o},this.grupo.add(e),this.ambM.push(e)}}construirIngenieria(){let t=this.ing=new Ee;t.visible=!1,this.grupo.add(t),this.ingP=mo.map(d=>this.pivote(d,t)),this.lazos=[];let e=new fi(1,1);e.rotateX(-Math.PI/2);let n=new qa(e),s=(d,u,m,_=3)=>{let g=new Zt(e,new be({color:4577023,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6})),[p,S]=this.sim.pose(d,(u+m)/2),[M,v,L]=Is(p,S,0);g.position.set(M,.2,v),g.rotation.y=L,d.tipo==="main"||d.tipo==="izq"?g.scale.set(_,1,m-u):g.scale.set(m-u,1,_),t.add(g),this.lazos.push({m:g,L:d,u0:u,u1:m,ocupado:!1});let A=new Ba(n,new ws({color:10217983}));A.position.copy(g.position),A.position.y=.22,A.rotation.y=L,A.scale.copy(g.scale),t.add(A)};for(let d of[0,1])for(let u of this.sim.main[d])for(let m of u.stops)s(u,m.u-6.5,m.u-1.5),s(u,m.u-58,m.u-55);for(let d of[0,1])for(let u of this.sim.izqLane[d])u&&s(u,u.stopU-6.5,u.stopU-1.5,2.4);for(let d of this.sim.lat)for(let u of d)s(u,u.stopU-6.5,u.stopU-1.5);this.camaras=[];let r=(d,u,m,_,g,p,S,M,v=4577023)=>{let L=Math.tan(M)*S,A=new Xa(L,S,18,1,!0);A.translate(0,-S/2,0);let R=new Zt(A,new be({color:v,transparent:!0,opacity:.2,side:ke,depthWrite:!1}));R.position.set(u,m,_);let D=new I(g*S,-m,p*S*1).normalize();R.quaternion.setFromUnitVectors(new I(0,-1,0),D),this.ingP[d].add(R);let E=new Zt(new De(.35,.3,.6),new _n({color:2371642,emissive:682634}));return E.position.set(u,m,_),E.lookAt(u+g,m-1,_+p),this.ingP[d].add(E),this.camaras.push({m:R,cam:E,base:.2}),R};for(let d=0;d<6;d++){let u=d===5?bn:[Ot[d]];for(let m of u)r(d,11.4,6.8,$t(m-we)+1.6,0,1,42,.3),r(d,-11.4,6.8,$t(m+we)-1.6,0,-1,42,.3)}for(let d of Qe){let u=d.lado==="E"?1:-1,m=Ot[d.c]+d.sOff;r(d.c,u*14.5,5.2,$t(m)+(u>0?-6.2:6.2),u,0,36,.28,16757575)}this.zonasPeat=[];for(let d=0;d<5;d++)for(let u of[1,-1]){let m=new Zt(new dr(5.5,28),new be({color:6091418,transparent:!0,opacity:.18,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6}));m.rotation.x=-Math.PI/2,m.position.set(u*14.5,.27,$t(Ot[d]-6)),this.ingP[d].add(m),this.zonasPeat.push({m,c:d})}this.gab=[];for(let d=0;d<6;d++){let u=mo[d],m=new Ee;m.position.set(18.5,0,$t(u)+4);let _=new Zt(new De(1.1,1.7,.7),new _n({color:4938087,roughness:.6}));_.position.y=.85,m.add(_);let g=new Zt(new Ts(.14,10,8),new be({color:2678890}));g.position.set(0,1.45,-.38),m.add(g);let p=new Zt(new Es(.04,.04,2.2,5),new be({color:10135475}));p.position.set(.3,2.8,0),m.add(p),this.ingP[d].add(m),this.gab.push({g:m,led:g,pos:new I(...zi(18.5,3.9,$t(u)+4)),base:new I(...zi(14.5,.4,$t(u)+4)),ring:null})}let a=this.gab.map(d=>d.pos),o=new ye().setFromPoints(a),c=new hr(o,new Ka({color:4577023,dashSize:4,gapSize:3,transparent:!0,opacity:.8}));c.computeLineDistances(),t.add(c),this.paq=[];for(let d=0;d<40;d++){let u=new Zt(new Ts(1.1,10,8),new be({color:4577023,transparent:!0,opacity:.95}));u.visible=!1,t.add(u),this.paq.push({m:u,vivo:!1})}this.anillos=[];for(let d=0;d<12;d++){let u=new Zt(new Za(.9,1,40),new be({color:16730685,transparent:!0,opacity:.8,side:ke,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.visible=!1,t.add(u),this.anillos.push({m:u,vivo:!1})}let l=26,h=new ye,f=[];h.setAttribute("position",new _e(new Float32Array(l*2*3),3));for(let d=0;d<l-1;d++){let u=d*2;f.push(u,u+2,u+1,u+1,u+2,u+3)}h.setIndex(f),this.zonaAmb=new Zt(h,new be({color:16730685,transparent:!0,opacity:.14,depthWrite:!1,side:ke,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5})),this.zonaAmb.frustumCulled=!1,this.zonaAmb.visible=!1,t.add(this.zonaAmb)}actualizar(t,e,n){var d;let s=this.sim,r=this.tmp,a=0,o=0,c=0,l=s.ambs;for(let u of s.lanes)for(let m of u.cars){let[_,g,p]=s.pose(u,m.u),S=_+(m.xoff||0),M=g,v=0;if(u.tipo==="main"&&u.k===0)for(let D of l)D.dir===u.dir&&D.u<m.u+8&&m.u-D.u<90&&(v=1.35);m.sh=(m.sh||0)+(v-(m.sh||0))*Math.min(1,e*3),m.sh>.01&&(S+=(u.dir===0?1:-1)*m.sh);let[L,A,R]=Is(S,M,p);r.position.set(L,.14,A),r.rotation.set(0,R,0),r.updateMatrix(),m.len>6?o<120&&(this.buses.setMatrixAt(o,r.matrix),this.lucesB.setMatrixAt(o,r.matrix),this.buses.setColorAt(o,this.cols[(m.col+3)%8]),o++):a<1e3&&(this.autos.setMatrixAt(a,r.matrix),this.luces.setMatrixAt(a,r.matrix),this.autos.setColorAt(a,this.cols[m.col]),a++,(m.acc<-1&&m.v>.3||m.v<.5&&m.v>=0)&&c<700&&(r.position.set(L,.14,A),r.rotation.set(0,R,0),r.translateY(.75),r.translateZ(2.3),r.updateMatrix(),this.freno.setMatrixAt(c++,r.matrix)))}this.autos.count=this.luces.count=a,this.buses.count=this.lucesB.count=o,this.freno.count=c;for(let u of[this.autos,this.luces,this.buses,this.lucesB,this.freno])u.instanceMatrix.needsUpdate=!0;this.autos.instanceColor&&(this.autos.instanceColor.needsUpdate=!0),this.buses.instanceColor&&(this.buses.instanceColor.needsUpdate=!0);let h=0;for(let u of s.peds){if(h>=160)break;let m=$t((d=u.s)!=null?d:Ot[u.c]),[_,g,p]=Is(u.x,m,u.estado==="puente"?Math.PI:u.desde==="W"?-Math.PI/2:Math.PI/2);r.position.set(_,(u.y||0)+(u.estado==="cruza"||u.estado==="refugio"?.14:.26),g),r.rotation.set(0,p,0),r.updateMatrix(),this.peat.setMatrixAt(h,r.matrix),this.c3.setHex(u.estado==="cruza"&&!s.opts.peaton?16734780:[15262420,8038102,14058586,9420666,13213916][u.id%5]),this.peat.setColorAt(h,this.c3),h++}this.peat.count=h,this.peat.instanceMatrix.needsUpdate=!0,this.peat.instanceColor&&(this.peat.instanceColor.needsUpdate=!0),this.ambM.forEach((u,m)=>{let _=l[m];if(u.visible=!!_,!_)return;let g=s.main[_.dir][0],[p,S,M]=s.pose(g,_.u),[v,L,A]=Is(p+(_.dir===0?-1.4:1.4),S,M);u.position.set(v,.14,L),u.rotation.y=A;let R=Math.floor(t*5)%2===0;u.userData.rl.visible=R,u.userData.gl1.visible=R,u.userData.al.visible=!R,u.userData.gl2.visible=!R}),this.actualizarSemaforos(t);let f=this.escena.getObjectByName("puente");if(f){let u=s.opts.puente?1:0;this.k.puente+=(u-this.k.puente)*Math.min(1,e*1.6),f.visible=this.k.puente>.02,f.position.y=-(1-this.k.puente)*9,f.scale.y=.2+.8*this.k.puente}this.ing.visible=n,n&&this.actualizarIngenieria(t,e)}actualizarIngenieria(t,e){let n=this.sim;for(let r of this.lazos){let a=!1;for(let o of r.L.cars)if(o.u>r.u0&&o.u-o.len<r.u1){a=!0;break}a!==r.ocupado&&(r.ocupado=a,r.m.material.color.setHex(a?16767050:4577023),r.m.material.opacity=a?.9:.55)}for(let r of this.camaras)r.m.material.opacity=r.base+.03*Math.sin(t*4);this.gab.forEach((r,a)=>{let o=n.ctrls[a],c=o.preempt?16726574:o.estado==="MG"?2678890:o.estado[0]==="L"?16761375:16769898;r.led.material.color.setHex(c)});for(let r of this.zonasPeat)r.m.material.opacity=n.ctrls[r.c].pedCall?.42:.14;for(let r of n.msgs)if(r.de===r.a){let a=this.anillos.find(c=>!c.vivo);if(!a)continue;let o=this.gab[r.de].base;a.vivo=!0,a.t=0,a.m.visible=!0,a.m.position.set(o.x,.4,o.z),a.m.material.color.setHex(r.tipo==="preempt"?16730685:r.tipo==="ped"?6091418:11898111)}else{let a=this.paq.find(o=>!o.vivo);if(!a)continue;a.vivo=!0,a.t=0,a.de=r.de,a.a=r.a,a.m.visible=!0,a.m.material.color.setHex(r.tipo==="preempt"?16730685:r.tipo==="plan"?11898111:4577023),a.dur=1.1+Math.abs(r.de-r.a)*.18}n.msgs.length=0;for(let r of this.paq)if(r.vivo){r.t+=e;let a=Math.min(1,r.t/r.dur);r.m.position.lerpVectors(this.gab[r.de].pos,this.gab[r.a].pos,a),r.m.position.y+=Math.sin(a*Math.PI)*6,a>=1&&(r.vivo=!1,r.m.visible=!1)}for(let r of this.anillos)if(r.vivo){r.t+=e;let a=r.t/1.4;r.m.scale.setScalar(1+a*14),r.m.material.opacity=.9*(1-a),a>=1&&(r.vivo=!1,r.m.visible=!1)}let s=n.ambs[0];if(this.zonaAmb.visible=!!s&&n.opts.preempcion,s){let r=n.main[s.dir][0],a=-n.pose(r,s.u)[1],o=-n.pose(r,s.u+330)[1],[c,l]=s.dir===0?[3,10]:[-10,-3],h=this.zonaAmb.geometry.attributes.position,f=h.count/2;for(let d=0;d<f;d++){let u=a+(o-a)*d/(f-1),m=se(c,u),_=se(l,u);h.setXYZ(d*2,m[0],.3,m[1]),h.setXYZ(d*2+1,_[0],.3,_[1])}h.needsUpdate=!0}}};var Lt=i=>document.getElementById(i),mi=(i,t=0)=>Number(i).toFixed(t).replace(".",","),Ar=matchMedia("(max-width: 760px)").matches,Er=Lt("lienzo"),ce=new La({canvas:Er,antialias:!0,powerPreference:"high-performance"});ce.setPixelRatio(Math.min(devicePixelRatio,Ar?1.5:2));ce.shadowMap.enabled=!Ar;ce.shadowMap.type=Ll;ce.toneMapping=Ul;ce.toneMappingExposure=1.05;var Pe=new Ge(42,1,1.5,7e3),Be=new lo(Pe,Er);Be.enableDamping=!0;Be.dampingFactor=.08;Be.maxPolarAngle=Math.PI*.49;Be.minDistance=8;Be.maxDistance=2600;Be.screenSpacePanning=!1;var Rr=md();function Td(){let i=new Ua,t=gd(i,"tarde");return i.add(Rr.clone(!0)),{e:i,sol:t}}var tx={coordinar:!1,deteccion:!1,preempcion:!1,peaton:!1,puente:!0},ex={coordinar:!0,deteccion:!0,preempcion:!0,peaton:!0,puente:!0},Fs=Td(),ks=Td(),Ze=new Mr(Object.assign({escenario:"semana"},tx)),le=new Mr(Object.assign({escenario:"semana"},ex)),nx=new Sr(Fs.e,Ze,Rr),ix=new Sr(ks.e,le,Rr),Ad=[Ze,le];Ze.avanzar(120);le.avanzar(120);var ft={vista:"pro",velocidad:1,ing:!1,etiquetas:!0,auto:!1,esc:"semana",cruceSel:2,pausa:!1,tour:null,seguir:null},ih={general:{p:[-110,120,120],t:[0,0,-380],n:"Vista general",r:!0,v:{p:[-40,150,260],t:[0,0,-420]}},todo:{p:[-120,330,330],t:[0,0,-640],n:"Todo el tramo",r:!0,v:{p:[-30,420,560],t:[0,0,-700]}},enlace:{p:[90,95,-250],t:[0,0,-540],n:"Enlace entre controladores"},c1:{p:[95,34,150],t:[0,2,-10],n:"La curva del primer cruce"},c2:{p:[-95,42,-218],t:[0,3,-300],n:"Cruce 2 y puente"},c3:{p:[75,34,-330],t:[0,2,-440],n:"Centro: cruces 2 y 3"},c6:{p:[120,55,-1130],t:[0,4,-1233],n:"Entronque QRO 200"},puente:{p:[-38,20,-250],t:[0,5,-285],n:"Puente peatonal"},poste:{p:[14,8.5,-420],t:[-4,1,-470],n:"C\xE1mara del poste"},flecha:{p:[7,5.2,-408],t:[1.75,5.2,-430],n:"Flecha de izquierda"},boton:{p:[27,5,-290],t:[12.4,1.6,-314],n:"Bot\xF3n peatonal"},refugio:{p:[-24,8,-296],t:[0,.6,-316],n:"Refugio del camell\xF3n"},lazos:{p:[26,17,-392],t:[4,1,-432],n:"Lazos y c\xE1maras"},dosCruces:{p:[-85,40,-300],t:[0,2,-382],n:"Carranza y Ju\xE1rez"}},Bs=zi(0,0,0),yo=zi(0,0,-1233),Sd=Math.hypot(yo[0]-Bs[0],yo[2]-Bs[2]),xo=[(yo[0]-Bs[0])/Sd,(yo[2]-Bs[2])/Sd],sx=i=>new I(Bs[0]+xo[0]*-i[2]+-xo[1]*i[0],i[1],Bs[2]+xo[1]*-i[2]+xo[0]*i[0]),Vi=(i,t=!1)=>t?sx(i):new I(...zi(i[0],i[1],i[2])),an=null;function rx(){let i=innerWidth,t=innerHeight;return i<t&&ft.vista==="cmp"?i/(t/2):i/t}function Mo(i,t=2.4){let e=typeof i=="string"?ih[i]:i,n=rx(),s=n<1&&e.v,r=s?Object.assign({},e,e.v):e,a=Vi(r.t,e.r),o=Vi(r.p,e.r),c=!s&&n<1.3?Math.min(2.4,1.3/n):1;c>1&&o.sub(a).multiplyScalar(c).add(a),an={t:0,dur:t,p0:Pe.position.clone(),t0:Be.target.clone(),p1:o,t1:a},ft.seguir=null}function ax(i){if(!an)return;an.t+=i;let t=Math.min(1,an.t/an.dur),e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;Pe.position.lerpVectors(an.p0,an.p1,e),Be.target.lerpVectors(an.t0,an.t1,e),t>=1&&(an=null)}Er.addEventListener("pointerdown",()=>{an=null,ft.seguir&&(ft.seguir=null)});Pe.position.copy(Vi(ih.todo.p,!0));Be.target.copy(Vi(ih.todo.t,!0));Be.update();setTimeout(()=>Mo("todo",.01),0);function gi(i,t){for(let e of document.querySelectorAll(`[data-g="${i}"]`))e.classList.toggle("on",e.dataset.v===String(t))}function tn(i,t){Lt(i).classList.toggle("on",!!t),Lt(i).setAttribute("aria-pressed",t?"true":"false")}function sh(i){ft.esc=i;for(let t of Ad)t.opts.escenario=i,t===le&&ft.auto||t.cambiarPlan(i);gi("esc",i),ah()}function Gi(i,t){let e=t!=null?t:!le.opts[i];if(le.opts[i]=e,i==="coordinar"&&le.reaplicar(),tn("t-"+i,e),i==="puente"&&(Lt("t-puente").textContent=e?"Puente peatonal: se queda":"Puente peatonal: se retira"),!le.opts.peaton&&i==="peaton")for(let n of le.ctrls)n.pedCall=!1,n.pedAct=!1}function Os(i=ft.cruceSel-1){if(i===5){Tr("El entronque con la QRO 200 no tiene cruce peatonal en el modelo.");return}let t=ox()==="ref"?Ze:le;t.opts.peaton||Tr("Sin fase peatonal: el peat\xF3n espera un hueco entre los autos."),t.nuevoPeaton(i)}var ox=()=>ft.vista;function Tr(i,t=3500){let e=Lt("aviso");e.textContent=i,e.classList.add("v"),clearTimeout(Tr.h),Tr.h=setTimeout(()=>e.classList.remove("v"),t)}function bo(i){for(let e of Ad)e.lanzarAmbulancia(i);let t=ft.vista==="ref"?Ze:le;ft.seguir={dir:i,sim:t},an=null,Tr("Ambulancia en camino "+(i===0?"hacia el norte":"hacia el sur")+". Arrastra la vista para soltar la c\xE1mara.",5e3)}function rh(i){ft.vista=i,gi("vista",i),document.body.classList.toggle("comparar",i==="cmp"),oh(),ah()}function ah(){let i=$n[le.planKey];Lt("plan-info").textContent=`Plan activo: ${i.nombre} \xB7 ciclo ${i.C} s`,Lt("flujo-info").textContent=`Demanda simulada: ${mi($n[ft.esc].qNB)} veh/h hacia el norte, ${mi($n[ft.esc].qSB)} hacia el sur`}for(let i of document.querySelectorAll("[data-g]"))i.addEventListener("click",()=>{let t=i.dataset.g,e=i.dataset.v;t==="esc"&&sh(e),t==="vista"&&rh(e),t==="vel"&&(ft.velocidad=+e,gi("vel",e)),t==="cam"&&Mo(e),t==="cruce"&&(ft.cruceSel=+e,gi("cruce",e))});Lt("t-coordinar").onclick=()=>Gi("coordinar");Lt("t-deteccion").onclick=()=>Gi("deteccion");Lt("t-peaton").onclick=()=>Gi("peaton");Lt("t-preempcion").onclick=()=>Gi("preempcion");Lt("t-puente").onclick=()=>Gi("puente");Lt("t-auto").onclick=()=>{ft.auto=!ft.auto,le.opts.auto=ft.auto,tn("t-auto",ft.auto),ft.auto||le.cambiarPlan(ft.esc)};Lt("t-ing").onclick=()=>{ft.ing=!ft.ing,tn("t-ing",ft.ing),document.body.classList.toggle("ing",ft.ing)};Lt("t-etq").onclick=()=>{ft.etiquetas=!ft.etiquetas,tn("t-etq",ft.etiquetas)};Lt("t-sombras").onclick=()=>{ce.shadowMap.enabled=!ce.shadowMap.enabled,tn("t-sombras",ce.shadowMap.enabled);for(let i of[Fs.e,ks.e])i.traverse(t=>{t.material&&(t.material.needsUpdate=!0)})};Lt("b-amb-n").onclick=()=>bo(0);Lt("b-amb-s").onclick=()=>bo(1);Lt("b-boton").onclick=()=>Os();Lt("b-info").onclick=()=>Lt("modal").classList.add("v");Lt("modal-x").onclick=()=>Lt("modal").classList.remove("v");Lt("b-panel").onclick=()=>{ft.tour?So():document.body.classList.toggle("panel-cerrado")};Lt("b-pausa").onclick=()=>{ft.pausa=!ft.pausa,Lt("b-pausa").textContent=ft.pausa?"\u25B6":"\u275A\u275A"};tn("t-coordinar",!0);tn("t-deteccion",!0);tn("t-peaton",!0);tn("t-preempcion",!0);tn("t-puente",!0);tn("t-etq",!0);tn("t-sombras",ce.shadowMap.enabled);Lt("t-puente").textContent="Puente peatonal: se queda";gi("esc","semana");gi("vista","pro");gi("vel",1);gi("cruce",2);Ar&&document.body.classList.add("panel-cerrado");ah();function cx(i={}){(i.esc||"semana")!==ft.esc&&sh(i.esc||"semana"),ft.ing=!!i.ing,hx();let t=i.vista||"pro";ft.vista!==t&&rh(t);let e=i.puente===void 0?!0:i.puente;le.opts.puente!==e&&Gi("puente",e)}var lx=$t(Ot[1]-6)+1.9,Hi=[{t:"Bienvenido a Tequisquiapan",v:"todo",o:{},d:"Esta maqueta muestra una propuesta ciudadana para los 6 sem\xE1foros de la carretera de acceso norte (MEX-120). La curva, las calles y el paso superior vienen de OpenStreetMap. Las casas y los comercios se generan sobre esa trama: no son los reales. Dura unos 6 minutos; puedes saltarla cuando quieras."},{t:"El tramo: 6 sem\xE1foros en 1,2 km",v:"todo",o:{},d:"De sur a norte: Ni\xF1os H\xE9roes, V. Carranza, Ju\xE1rez Poniente, Lucio Blanco, \xC1. Obreg\xF3n y el entronque con la QRO 200. Carranza y Ju\xE1rez est\xE1n a solo 117 m: sus colas se tocan, por eso deben decidir juntos."},{t:"La curva del primer cruce",v:"c1",o:{},marca:{pos:[0,10,55],txt:"Curva de unos 60\xB0"},d:"Viniendo de San Juan del R\xEDo, la carretera gira antes del primer sem\xE1foro. Est\xE1 dibujada con la geometr\xEDa real del mapa. Seg\xFAn el mapa, en este primer cruce solo hay bah\xEDa de izquierda hacia el sur. En los cruces 3 y 4 hay en los dos sentidos y en los dem\xE1s, hacia el norte."},{t:"Cada cruce tiene flecha de izquierda",v:"flecha",o:{},marca:{pos:[1.75,7.4,-430],txt:"Flecha de izquierda"},d:"Por testimonio ciudadano (por confirmar con un cron\xF3metro), el orden hoy es: flecha de izquierda del norte y del sur a la vez, rojo corto, verde de frente en los dos sentidos, todo rojo y, al final, la calle lateral. Las bah\xEDas vienen del mapa."},{t:"Piden la flecha con un lazo",v:"flecha",o:{ing:!0},marca:{pos:[1.75,1.5,-426],txt:"Lazo de la bah\xEDa"},d:"Un lazo en el pavimento detecta que hay autos esperando para girar. Si la bah\xEDa est\xE1 vac\xEDa, el controlador se salta la flecha y devuelve el verde a la carretera: ese tiempo ya no se desperdicia."},{t:"Lazos y c\xE1maras",v:"lazos",o:{ing:!0},marca:{pos:[11,9,-431],txt:"C\xE1mara"},d:"Rect\xE1ngulos azules: lazos de presencia y de conteo. Conos: el campo de visi\xF3n de las c\xE1maras de los postes. Ven la fila, cuentan autos y avisan cu\xE1ndo la calle lateral queda vac\xEDa. Es una ilustraci\xF3n del equipo propuesto, no un resultado del c\xE1lculo."},{t:"Los sem\xE1foros se hablan",v:"enlace",o:{ing:!0},marca:{pos:[18.5,6,-Ot[2]+4],txt:"Reloj maestro (cruce 3)"},d:"Cada gabinete est\xE1 enlazado por radio o fibra. El cruce 3 hace de reloj maestro y manda la hora a los dem\xE1s en cada ciclo (esferas azules). As\xED comparten ciclo y desfases. Cuando uno decide algo importante, como una ambulancia, avisa a los dem\xE1s."},{t:"La onda verde",v:"c3",o:{},d:"Los desfases del estudio hacen que un pelot\xF3n que sale con verde encuentre verde en el siguiente cruce. En el diagrama espacio-tiempo, las franjas verdes se desplazan de un cruce al siguiente y las l\xEDneas de los autos las siguen sin parar. El \xE1mbar es la flecha de izquierda.",diag:!0},{t:"Cada cruce decide solo",v:"c3",o:{ing:!0},d:"El controlador sigue el plan del estudio, pero si no hay nadie en la calle lateral salta esa fase y regresa el verde a la carretera. Si la fila lateral se vac\xEDa antes, la termina antes. As\xED nadie espera verde sin autos."},{t:"El puente de hoy",v:"puente",o:{},marca:{pos:[0,10,-274],txt:"Puente peatonal (ubicaci\xF3n aproximada)"},d:"Este puente sobre Carranza obliga a subir y bajar rampas. Con rampas accesibles, el estudio estima un recorrido de 234 a 379 m: de 4,8 a 7,6 veces el tiempo de cruzar a nivel. Muchos peatones cruzan por abajo, entre los autos, y se exponen. La ubicaci\xF3n es aproximada: falta una foto o medidas."},{t:"Sin puente, con fase peatonal",v:"puente",o:{puente:!1},d:"Se retira el puente y se sustituye por una fase peatonal a nivel, con bot\xF3n y refugio (los dos pasos siguientes). As\xED el cruce vuelve a ser corto y directo. Retirarlo depende de la SICT (la carretera es federal) y de un conteo previo de qui\xE9n lo usa realmente."},{t:"El bot\xF3n peatonal",v:"boton",o:{puente:!1},marca:{pos:[12.4,2.2,lx],txt:"Bot\xF3n peatonal"},f(){Os(1),setTimeout(()=>Os(1),5e3)},d:"Un peat\xF3n pulsa el bot\xF3n: la luz azul indica que la llamada qued\xF3 registrada. El controlador la atiende en el siguiente cruce de fases, sin cortar el verde de golpe: avance peatonal, luego intermitente y despu\xE9s alto."},{t:"Cruzar en dos etapas",v:"refugio",o:{puente:!1},marca:{pos:[0,2.6,-316],txt:"Refugio del camell\xF3n"},f(){Os(1),setTimeout(()=>Os(1),4e3)},d:"El camell\xF3n sirve de refugio: el peat\xF3n cruza media calle, espera ah\xED protegido y termina en la siguiente ventana. Esto evita exponerse entre autos y mantiene corto el avance peatonal. El desfase entre las dos mitades a\xFAn hay que dise\xF1arlo con el controlador."},{t:"Ambulancia: el aviso",v:"todo",o:{ing:!0,puente:!1},dur:15,f(){bo(0)},d:"La ambulancia sale con su equipo de aviso. Cada controlador recibe la se\xF1al y se prepara. La c\xE1mara la sigue: arrastra la vista cuando quieras soltarla. Las esferas rojas son el aviso viajando entre cruces."},{t:"Ambulancia: abren el paso",v:null,o:{ing:!0,puente:!1},dur:14,d:"Antes de que llegue, cada controlador termina su fase, da amarillo y todo rojo, y abre el verde de la carretera. Los autos del carril interior se orillan. Pasada la ambulancia, la coordinaci\xF3n se recupera en el siguiente ciclo."},{t:"El entronque con la QRO 200",v:"c6",o:{puente:!1},marca:{pos:"paso",txt:"Paso superior (QRO 200)"},d:"Aqu\xED el paso superior de la QRO 200 cruza por encima de la carretera, con la traza real del mapa. Abajo, el entronque tiene dos cruces a nivel a 23 m uno del otro y, seg\xFAn el mapa, bah\xEDa de izquierda hacia el norte. Es el cruce m\xE1s cargado y el que fija el ciclo del corredor. Un testimonio habla de flechas tambi\xE9n en los conectores; la maqueta no las dibuja."},{t:"Antes y despu\xE9s",v:"c3",o:{vista:"cmp",puente:!1},d:"Misma demanda y mismos autos en ambos lados. Referencia (arriba o izquierda): sem\xE1foros sin coordinar, sin detecci\xF3n ni prioridad; no es el estado actual, que no se ha medido. Propuesta (abajo o derecha): onda verde, lazos y prioridad."},{t:"Fin de semana",v:"general",o:{esc:"finde",puente:!1},d:"Con flecha de izquierda, el fin de semana queda al l\xEDmite. Sin fase peatonal cabe con un ciclo largo, de 115 s (saturaci\xF3n 0,94). Con fase peatonal en dos etapas y un tope de 60 s de espera (un supuesto), se satura: 1,11, y la fila crece. Cu\xE1nta espera se tolera al peat\xF3n decide el resultado."},{t:"D\xEDa de feria o puente",v:"todo",o:{esc:"feria",puente:!1},d:"Con la demanda de una feria o un puente largo la saturaci\xF3n sube a 1,6. Ah\xED los sem\xE1foros no bastan: hace falta gesti\xF3n de tr\xE1nsito, que este estudio no analiza."},{t:"Ahora te toca a ti",v:"general",o:{puente:!1},final:!0,d:"Prueba el bot\xF3n peatonal, manda una ambulancia al norte o al sur, cambia la demanda o compara antes y despu\xE9s. Todo vive en el panel. Los n\xFAmeros del estudio y los supuestos est\xE1n en el estudio completo."}];function hx(){tn("t-ing",ft.ing),document.body.classList.toggle("ing",ft.ing)}var ux=i=>i.dur||Math.max(10,Math.min(22,i.d.length/16+3));function _i(i){if(i<0||i>=Hi.length)return Cr();let t=Hi[i];if(ft.tour={n:i,t:0,dur:ux(t),pausa:ft.tour?ft.tour.pausa:!1},document.body.classList.add("en-tour"),Lt("tour").classList.add("v"),Lt("tour-t").textContent=`${i+1}/${Hi.length} \xB7 ${t.t}`,Lt("tour-d").textContent=t.d,Lt("tour-sig").textContent=t.final?"Explorar":"Siguiente \u2192",Lt("tour-pausa").textContent=ft.tour.pausa?"\u25B6":"\u275A\u275A",document.body.classList.toggle("final",!!t.final),document.body.classList.toggle("diag",!!t.diag),ft.seguir=null,cx(t.o),t.v?Mo(t.v,2.8):ft.seguir,t.f&&t.f(),!t.v){let e=ft.vista==="ref"?Ze:le;e.ambs.length&&(ft.seguir={dir:e.ambs[0].dir,sim:e})}}function Cr(){ft.tour=null,Lt("tour").classList.remove("v"),document.body.classList.remove("en-tour","final","diag"),Ar&&document.body.classList.add("panel-cerrado")}function So(){Cr(),document.body.classList.remove("panel-cerrado")}Lt("b-tour").onclick=()=>_i(0);Lt("tour-sig").onclick=()=>{ft.tour.n>=Hi.length-1?So():_i(ft.tour.n+1)};Lt("tour-ant").onclick=()=>_i(Math.max(0,ft.tour.n-1));Lt("tour-x").onclick=Cr;Lt("tour-libre").onclick=So;Lt("tour-pausa").onclick=()=>{ft.tour.pausa=!ft.tour.pausa,Lt("tour-pausa").textContent=ft.tour.pausa?"\u25B6":"\u275A\u275A"};document.addEventListener("keydown",i=>{i.key==="ArrowRight"&&ft.tour&&_i(ft.tour.n+1),i.key==="ArrowLeft"&&ft.tour&&_i(Math.max(0,ft.tour.n-1)),i.key==="Escape"&&(Cr(),Lt("modal").classList.remove("v")),i.key===" "&&(i.preventDefault(),Lt("b-pausa").click())});var vo=[];function Pr(i,t,e=""){let n=document.createElement("div");return n.className="etq "+e,n.textContent=i,Lt("etqs").appendChild(n),vo.push({d:n,pos:Vi(t),solo:e}),vo[vo.length-1]}jl.forEach((i,t)=>Pr(`${t+1} \xB7 ${i}`,[0,15,$t(Ot[t])],"cruce"));Pr("Puente peatonal actual (ubicaci\xF3n aproximada)",[0,10,$t(Ue)],"puente");Pr("Controlador maestro",[18.5,6,$t(Ot[2])+4],"ing");Pr("Lazos y c\xE1maras",[11,9,$t(Ot[2]-9)],"ing");Hi.forEach((i,t)=>{if(!i.marca)return;let e=i.marca.pos,n=Pr(i.marca.txt,e==="paso"?[0,0,0]:e,"co");if(n.paso=t,e==="paso"){let s=Rr.userData.paso;s&&n.pos.set(s.c[0],15,s.c[1])}});function dx(i){let t=Er.clientWidth,e=Er.clientHeight,n=ft.vista==="cmp";for(let s of vo){let r=s.solo==="co"?ft.tour&&ft.tour.n===s.paso:ft.etiquetas&&!(ft.tour&&(Ar||s.solo!=="cruce"))&&(s.solo!=="ing"||ft.ing)&&(s.solo!=="puente"||Ze.opts.puente&&ft.vista!=="pro"||le.opts.puente||ft.vista==="ref");if(Ds.copy(s.pos).project(Pe),s.solo!=="co"&&Pe.position.distanceTo(s.pos)>650&&ft.vista!=="ref"){s.d.style.display="none";continue}let a=r&&Ds.z<1&&Ds.z>-1;if(s.d.style.display=a?"":"none",!a)continue;let o=n?t/2:t,c=(Ds.x*.5+.5)*o,l=(-Ds.y*.5+.5)*e;s.d.style.transform=`translate(${c}px, ${l}px) translate(-50%, -100%)`,s.d.style.opacity=Math.max(.15,1-Math.max(0,Ds.z-.985)*60)}}var Ds=new I,Us=Lt("diag"),Xt=Us.getContext("2d");function Rd(i){let t=Math.min(devicePixelRatio,2),e=Us.clientWidth,n=Us.clientHeight;Us.width!==Math.round(e*t)&&(Us.width=Math.round(e*t),Us.height=Math.round(n*t)),Xt.setTransform(t,0,0,t,0,0),Xt.clearRect(0,0,e,n);let s=160,r=i.t+8,a=r-s,o=28,c=6,l=20,h=14,f=u=>o+(u-a)/s*(e-o-c),d=u=>n-h-(u+20)/1273*(n-l-h);Xt.fillStyle="rgba(10,16,24,.0)",Xt.fillRect(0,0,e,n),i.ctrls.forEach((u,m)=>{let _=d(m===5?1233:Ot[m]),g=u.hist.slice();g.push([i.t+1,u.estado==="MG"?1:0]);for(let p=0;p<g.length-1;p++){let S=Math.max(g[p][0],a),M=Math.min(g[p+1][0],r);M<=S||(Xt.fillStyle=g[p][1]===2?"rgba(255,159,67,.9)":g[p][1]?"rgba(40,224,106,.85)":"rgba(220,60,50,.55)",Xt.fillRect(f(S),_-2.5,Math.max(1,f(M)-f(S)),5))}Xt.fillStyle="#c8d3e0",Xt.font="10px 'IBM Plex Mono', monospace",Xt.textAlign="right",Xt.fillText(String(m+1),o-6,_+3.5)}),Xt.lineWidth=1;for(let u of i.trazas)u.pts.length<2||(Xt.strokeStyle=u.dir===0?"rgba(255,255,255,.7)":"rgba(130,190,255,.7)",Xt.beginPath(),u.pts.forEach((m,_)=>{let g=f(m[0]),p=d(m[1]);_?Xt.lineTo(g,p):Xt.moveTo(g,p)}),Xt.stroke());for(let u of i.ambs)u.tr&&u.tr.length>1&&(Xt.strokeStyle="#ff3a2e",Xt.lineWidth=2.4,Xt.beginPath(),u.tr.forEach((m,_)=>{let g=f(m[0]),p=d(m[1]);_?Xt.lineTo(g,p):Xt.moveTo(g,p)}),Xt.stroke());if(i.ultimaAmb&&i.t-i.ultimaAmb.t<100){let u=i.ultimaAmb;Xt.strokeStyle="rgba(255,58,46,.8)",Xt.lineWidth=2.4,Xt.beginPath(),u.tr.forEach((m,_)=>{let g=f(m[0]),p=d(m[1]);_?Xt.lineTo(g,p):Xt.moveTo(g,p)}),Xt.stroke()}Xt.fillStyle="#9fb0c3",Xt.font="10px 'IBM Plex Mono', monospace",Xt.textAlign="left",Xt.fillText("\u2212160 s",o,n-3),Xt.textAlign="right",Xt.fillText("ahora",e-c,n-3),Xt.strokeStyle="rgba(255,255,255,.35)",Xt.beginPath(),Xt.moveTo(f(i.t),l),Xt.lineTo(f(i.t),n-h),Xt.stroke()}var Ns=Lt("anillo"),Ne=Ns.getContext("2d");function Cd(i){let t=ft.cruceSel-1,e=i.ctrls[t],n=e.plan,s=e.C,r=Math.min(devicePixelRatio,2),a=Ns.clientWidth,o=Ns.clientHeight;Ns.width!==Math.round(a*r)&&(Ns.width=Math.round(a*r),Ns.height=Math.round(o*r)),Ne.setTransform(r,0,0,r,0,0),Ne.clearRect(0,0,a,o);let c=e.nLat,l=n.Gl/c,h=[["Verde carretera",n.Gm,"#28e06a"],["Amarillo",n.y1,"#ffc21f"],["Todo rojo",n.ar1,"#d03a30"]];for(let S=0;S<c;S++)h.push([c>1?`Lateral ${S+1}`:"Verde lateral",l,"#5aa7ff"],["Amar.",n.y2,"#ffc21f"],["Todo rojo",n.ar2,"#d03a30"]);e.tieneBahia&&n.Gi>0&&h.push(["Flecha izq.",n.Gi,"#ff9f43"],["Amar.",n.y1,"#ffc21f"],["Todo rojo",n.ar1,"#d03a30"]);let f=8,d=a-16,u=26,m=0;h.forEach(([S,M,v])=>{Ne.fillStyle=v,Ne.globalAlpha=.9,Ne.fillRect(f+m/s*d,u,Math.max(1,M/s*d-1),22),Ne.globalAlpha=1,m+=M});let _=((i.t-e.off)%s+s)%s;Ne.fillStyle="#fff",Ne.fillRect(f+_/s*d-1,u-8,2.5,38),Ne.fillStyle="#9fb0c3",Ne.font="10px 'IBM Plex Mono', monospace",Ne.textAlign="left",Ne.fillText("0 s",f,14),Ne.textAlign="right",Ne.fillText(`ciclo ${s} s`,f+d,14),t!==5&&(Ne.textAlign="left",Ne.fillStyle="#9fb0c3",Ne.fillText("Peat\xF3n: avance 7 s + intermitente (en el verde lateral)",f,70));let g={MG:"verde carretera",MY:"amarillo carretera",MR:"todo rojo",LG:"verde lateral",LY:"amarillo lateral",LR:"todo rojo",AG:"flecha de izquierda",AY:"amarillo de la flecha",AR:"todo rojo"},p={DW:"ALTO",W:"AVANCE",F:"INTERMITENTE"}[e.pedDisplay];Lt("ctl-estado").innerHTML=`<b>${jl[t]}</b><br>Estado: ${g[e.estado]} (${mi(e.tIn,1)} s)<br>`+(t===5?"Sin cruce peatonal en el entronque":`Peat\xF3n: ${i.opts.peaton?p:"sin fase"}${e.pedCall?" \xB7 llamada registrada":""}`)+`<br>Laterales saltados: ${e.salto}${e.preempt?'<br><span class="rojo">PREEMPCI\xD3N ACTIVA</span>':""}`}function Pd(){let i=Ze.stats(),t=le.stats(),e=(r,a,o,c=1,l=!0,h="",f=!1)=>{let d=a!=null&&o!=null&&a>0?(o-a)/a*100:null,u=d==null||f?"":(l?d<-2:d>2)?"bien":(l?d>2:d<-2)?"mal":"";return`<tr><td>${r}</td><td class="num">${a==null?"\u2013":mi(a,c)+h}</td><td class="num">${o==null?"\u2013":mi(o,c)+h}</td><td class="num ${u}">${d==null?"":(d>0?"+":"")+mi(d,0)+" %"}</td></tr>`},n=r=>r.amb.length?r.amb[r.amb.length-1].t:null;Lt("met").innerHTML="<tr><th></th><th class='num'>Ref.</th><th class='num'>Prop.</th><th class='num'>\u0394</th></tr>"+e("Demora por veh\xEDculo",i.demora,t.demora,0,!0," s")+e("Paradas por veh\xEDculo",i.paradas,t.paradas,1)+e("Pasan sin parar",i.sinParar*100,t.sinParar*100,0,!1," %")+e("\xDAltima ambulancia",n(i),n(t),0,!0," s")+e("Peatones que cruzan entre autos",i.expuestos,t.expuestos,0)+e("Peatones que suben al puente",i.puente,t.puente,0,!1,"",!0)+e("Peat\xF3n por el puente: tiempo total",i.tPuente,t.tPuente,0,!1," s",!0)+e("Peat\xF3n a nivel: espera + cruce",i.tNivel,t.tNivel,0,!1," s",!0);let s=le.colas();Lt("colas").textContent="Colas (m, sentido norte): "+s.map((r,a)=>`${a+1}: ${mi(r[0],0)}`).join(" \xB7 "),Lt("bit").innerHTML=le.bitacora.slice(0,6).map(r=>{let a=r.tipo==="sync"?"reloj":r.tipo==="preempt"?"prioridad":r.tipo==="ped"?"bot\xF3n":"plan";return`<li class="${r.tipo}"><span>${mi(r.t,0)} s</span> <b>${a}</b> ${r.tipo==="ped"?"cruce "+(r.de+1)+": ":r.tipo==="preempt"&&r.de!==r.a?"cruce "+(r.de+1)+" \u2192 "+(r.a+1)+": ":r.tipo==="preempt"?"cruce "+(r.de+1)+": ":""}${r.texto}</li>`}).join(""),Lt("reloj").textContent=`${Math.floor(le.t/60)}:${String(Math.floor(le.t%60)).padStart(2,"0")}`}function oh(){let i=innerWidth,t=innerHeight;ce.setSize(i,t,!1),document.body.classList.toggle("vert",i<t)}addEventListener("resize",oh);oh();var wd=performance.now(),wr=0,eh=0,nh=0,Ed=new I;function Id(i){if(!ft.pausa){wr+=i*ft.velocidad;let t=0;for(;wr>=.1&&t<40;)Ze.paso(.1),le.paso(.1),wr-=.1,t++;wr>1&&(wr=0)}if(ax(i),ft.seguir){let t=ft.seguir.sim,e=t.ambs[0];if(!e)ft.seguir=null;else{let[n,s]=t.pose(t.main[e.dir][0],e.u),r=e.dir===0?1:-1;Ed.copy(Vi([n-18,15,s+r*34])),Pe.position.lerp(Ed,.08),Be.target.lerp(Vi([n,1.5,s-r*18]),.12)}}Be.update();for(let t of[Fs,ks])t.sol.position.set(Be.target.x-260,210,Be.target.z-380+380*0),t.sol.target.position.copy(Be.target),t.sol.target.updateMatrixWorld();if(ft.tour){let t=ft.tour,e=Hi[t.n].final;!t.pausa&&!ft.pausa&&!e&&(t.t+=i),Lt("tour-barra").style.width=(e?100:Math.min(100,t.t/t.dur*100))+"%",t.t>t.dur&&!e&&_i(t.n+1)}}function Ld(i){requestAnimationFrame(Ld);let t=Math.min(.1,(i-wd)/1e3);wd=i,Id(t),nx.actualizar(Ze.t,t,ft.ing),ix.actualizar(le.t,t,ft.ing);let e=ce.domElement.width,n=ce.domElement.height;ft.vista==="cmp"?(ce.setScissorTest(!0),e<n?(Pe.aspect=e/(n/2),Pe.updateProjectionMatrix(),ce.setViewport(0,n/2,e,n/2),ce.setScissor(0,n/2,e,n/2),ce.render(Fs.e,Pe),ce.setViewport(0,0,e,n/2),ce.setScissor(0,0,e,n/2),ce.render(ks.e,Pe)):(ce.setViewport(0,0,e/2,n),ce.setScissor(0,0,e/2,n),Pe.aspect=e/2/n,Pe.updateProjectionMatrix(),ce.render(Fs.e,Pe),ce.setViewport(e/2,0,e/2,n),ce.setScissor(e/2,0,e/2,n),ce.render(ks.e,Pe)),ce.setScissorTest(!1)):(ce.setViewport(0,0,e,n),Pe.aspect=e/n,Pe.updateProjectionMatrix(),ce.render(ft.vista==="ref"?Fs.e:ks.e,Pe)),dx(),eh+=t,nh+=t,eh>.5&&(eh=0,Pd(),Cd(ft.vista==="ref"?Ze:le)),nh>.1&&(nh=0,Rd(ft.vista==="ref"?Ze:le))}requestAnimationFrame(Ld);/[?&]libre/.test(location.search)||setTimeout(()=>_i(0),900);function fx(i,t=.1){for(let e=0;e<i;e+=t)Id(t)}window.__demo={correr:fx,stats:Rr.userData.stats,PASOS:Hi,tourLibre:So,tourSalir:Cr,simRef:Ze,simPro:le,est:ft,irA:Mo,ponerVista:rh,ambulancia:bo,tourIr:_i,fijarEscenario:sh,conmutar:Gi,cam:Pe,ctl:Be,pulsarBoton:Os,refrescar(){Pd();let i=ft.vista==="ref"?Ze:le;Cd(i),Rd(i)}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
