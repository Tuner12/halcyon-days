var bp=Object.defineProperty;var tc=(i,t)=>{for(var e in t)bp(i,e,{get:t[e],enumerable:!0})};var wp=0,mu=1,Ap=2;var Ld=1,oh=2,Kn=3,Ai=0,Je=1,pn=2,Si=0,bi=1,Qi=2,gu=3,xu=4,Ep=5,Zi=100,Tp=101,Cp=102,Rp=103,Ip=104,Pp=200,Lp=201,Dp=202,Up=203,Nc=204,Fc=205,Np=206,Fp=207,Op=208,Bp=209,zp=210,kp=211,Vp=212,Hp=213,Gp=214,Oc=0,Bc=1,zc=2,zs=3,kc=4,Vc=5,Hc=6,Gc=7,ah=0,Wp=1,Xp=2,Un=0,qp=1,Yp=2,$p=3,Zp=4,Jp=5,Kp=6,Qp=7;var Dd=300,ks=301,Vs=302,Wc=303,Xc=304,ga=306,Hs=1e3,ti=1001,qc=1002,an=1003,jp=1004;var fo=1005;var ye=1006,ec=1007;var mn=1008;var ii=1009,Ud=1010,Nd=1011,Pr=1012,ch=1013,Nn=1014,Dn=1015,ss=1016,lh=1017,hh=1018,Gs=1020,Fd=35902,Od=1021,Bd=1022,Le=1023,zd=1024,kd=1025,Fs=1026,Ws=1027,uh=1028,dh=1029,Vd=1030,fh=1031;var ph=1033,Vo=33776,Ho=33777,Go=33778,Wo=33779,Yc=35840,$c=35841,Zc=35842,Jc=35843,Kc=36196,Qc=37492,jc=37496,tl=37808,el=37809,nl=37810,il=37811,sl=37812,rl=37813,ol=37814,al=37815,cl=37816,ll=37817,hl=37818,ul=37819,dl=37820,fl=37821,Xo=36492,pl=36494,ml=36495,Hd=36283,gl=36284,xl=36285,vl=36286;var qo=2300,_l=2301,nc=2302,vu=2400,_u=2401,yu=2402;var tm=3200,mh=3201;var Gd=0,em=1,Ln="",Fe="srgb",Qs="srgb-linear",xa="linear",ne="srgb";var _s=7680;var Mu=519,nm=512,im=513,sm=514,Vr=515,rm=516,om=517,am=518,cm=519,Su=35044,u1=35048;var bu="300 es",ei=2e3,Yo=2001,Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ic=Math.PI/180,yl=180/Math.PI;function js(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function lm(i,t){return(i%t+t)%t}function sc(i,t,e){return(1-e)*i+e*t}function _r(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var rt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],y=s[1],M=s[4],x=s[7],R=s[2],w=s[5],C=s[8];return r[0]=o*v+a*y+c*R,r[3]=o*m+a*M+c*w,r[6]=o*p+a*x+c*C,r[1]=l*v+u*y+h*R,r[4]=l*m+u*M+h*w,r[7]=l*p+u*x+h*C,r[2]=d*v+f*y+g*R,r[5]=d*m+f*M+g*w,r[8]=d*p+f*x+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,g=e*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=h*v,t[1]=(s*l-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(rc.makeScale(t,e)),this}rotate(t){return this.premultiply(rc.makeRotation(-t)),this}translate(t,e){return this.premultiply(rc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},rc=new Vt;function Wd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hm(){let i=$o("canvas");return i.style.display="block",i}var wu={};function Er(i){i in wu||(wu[i]=!0,console.warn(i))}function um(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function dm(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function fm(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Zt={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ne&&(i.r=ni(i.r),i.g=ni(i.g),i.b=ni(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ne&&(i.r=Os(i.r),i.g=Os(i.g),i.b=Os(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ln?xa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Au=[.64,.33,.3,.6,.15,.06],Eu=[.2126,.7152,.0722],Tu=[.3127,.329],Cu=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[Qs]:{primaries:Au,whitePoint:Tu,transfer:xa,toXYZ:Cu,fromXYZ:Ru,luminanceCoefficients:Eu,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:Au,whitePoint:Tu,transfer:ne,toXYZ:Cu,fromXYZ:Ru,luminanceCoefficients:Eu,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}});var ys,Ml=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ys===void 0&&(ys=$o("canvas")),ys.width=t.width,ys.height=t.height;let n=ys.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ys}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$o("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ni(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pm=0,Zo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=js(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(oc(s[o].image)):r.push(oc(s[o]))}else r=oc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mm=0,Be=class i extends Ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ti,s=ti,r=ye,o=mn,a=Le,c=ii,l=i.DEFAULT_ANISOTROPY,u=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=js(),this.name="",this.source=new Zo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hs:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case qc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hs:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case qc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=Dd;Be.DEFAULT_ANISOTROPY=1;var xe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,x=(f+1)/2,R=(p+1)/2,w=(u+d)/4,C=(h+v)/4,b=(g+m)/4;return M>x&&M>R?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=C/n):x>R?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=b/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=C/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-v)/y,this.z=(d-u)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sl=class extends Ei{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Be(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Zo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Sl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xs=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bl=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(h!==v||c!==d||l!==f||u!==g){let m=1-a,p=c*d+l*f+u*g+h*v,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let R=Math.sqrt(M),w=Math.atan2(R,p*y);m=Math.sin(m*w)/R,a=Math.sin(a*w)/R}let x=a*y;if(c=c*m+d*x,l=l*m+f*x,u=u*m+g*x,h=h*m+v*x,m===1-a){let R=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=R,l*=R,u*=R,h*=R}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+u*h+c*f-l*d,t[e+1]=c*g+u*d+l*h-a*f,t[e+2]=l*g+u*f+a*d-c*h,t[e+3]=u*g-a*h-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ac.copy(this).projectOnVector(t),this.sub(ac)}reflect(t){return this.sub(ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ac=new U,Iu=new Fn,si=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),po.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),po.copy(n.boundingBox)),po.applyMatrix4(t.matrixWorld),this.union(po)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yr),mo.subVectors(this.max,yr),Ms.subVectors(t.a,yr),Ss.subVectors(t.b,yr),bs.subVectors(t.c,yr),gi.subVectors(Ss,Ms),xi.subVectors(bs,Ss),Hi.subVectors(Ms,bs);let e=[0,-gi.z,gi.y,0,-xi.z,xi.y,0,-Hi.z,Hi.y,gi.z,0,-gi.x,xi.z,0,-xi.x,Hi.z,0,-Hi.x,-gi.y,gi.x,0,-xi.y,xi.x,0,-Hi.y,Hi.x,0];return!cc(e,Ms,Ss,bs,mo)||(e=[1,0,0,0,1,0,0,0,1],!cc(e,Ms,Ss,bs,mo))?!1:(go.crossVectors(gi,xi),e=[go.x,go.y,go.z],cc(e,Ms,Ss,bs,mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},qn=[new U,new U,new U,new U,new U,new U,new U,new U],Sn=new U,po=new si,Ms=new U,Ss=new U,bs=new U,gi=new U,xi=new U,Hi=new U,yr=new U,mo=new U,go=new U,Gi=new U;function cc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gi.fromArray(i,r);let a=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),c=t.dot(Gi),l=e.dot(Gi),u=n.dot(Gi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var gm=new si,Mr=new U,lc=new U,cn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mr.subVectors(t,this.center);let e=Mr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Mr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mr.copy(t.center).add(lc)),this.expandByPoint(Mr.copy(t.center).sub(lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yn=new U,hc=new U,xo=new U,vi=new U,uc=new U,vo=new U,dc=new U,Lr=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hc.copy(t).add(e).multiplyScalar(.5),xo.copy(e).sub(t).normalize(),vi.copy(this.origin).sub(hc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(xo),a=vi.dot(this.direction),c=-vi.dot(xo),l=vi.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(hc).addScaledVector(xo,d),f}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);let n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,s,r){uc.subVectors(e,t),vo.subVectors(n,t),dc.crossVectors(uc,vo);let o=this.direction.dot(dc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vi.subVectors(this.origin,t);let c=a*this.direction.dot(vo.crossVectors(vi,vo));if(c<0)return null;let l=a*this.direction.dot(uc.cross(vi));if(l<0||c+l>o)return null;let u=-a*vi.dot(dc);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class i{constructor(t,e,n,s,r,o,a,c,l,u,h,d,f,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,d,f,g,v,m)}set(t,e,n,s,r,o,a,c,l,u,h,d,f,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),o=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,f=o*h,g=a*u,v=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*u,f=c*h,g=l*u,v=l*h;e[0]=d+v*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*u,f=c*h,g=l*u,v=l*h;e[0]=d-v*a,e[4]=-o*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*u,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*u,f=o*h,g=a*u,v=a*h;e[0]=c*u,e[4]=g*l-f,e[8]=d*l+v,e[1]=c*h,e[5]=v*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=v-d*h,e[8]=g*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*h+g,e[10]=d-v*h}else if(t.order==="XZY"){let d=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+v,e[5]=o*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xm,t,vm)}lookAt(t,e,n){let s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),_i.crossVectors(n,rn),_i.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),_i.crossVectors(n,rn)),_i.normalize(),_o.crossVectors(rn,_i),s[0]=_i.x,s[4]=_o.x,s[8]=rn.x,s[1]=_i.y,s[5]=_o.y,s[9]=rn.y,s[2]=_i.z,s[6]=_o.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],M=n[7],x=n[11],R=n[15],w=s[0],C=s[4],b=s[8],S=s[12],_=s[1],E=s[5],D=s[9],L=s[13],F=s[2],W=s[6],V=s[10],q=s[14],z=s[3],et=s[7],at=s[11],ht=s[15];return r[0]=o*w+a*_+c*F+l*z,r[4]=o*C+a*E+c*W+l*et,r[8]=o*b+a*D+c*V+l*at,r[12]=o*S+a*L+c*q+l*ht,r[1]=u*w+h*_+d*F+f*z,r[5]=u*C+h*E+d*W+f*et,r[9]=u*b+h*D+d*V+f*at,r[13]=u*S+h*L+d*q+f*ht,r[2]=g*w+v*_+m*F+p*z,r[6]=g*C+v*E+m*W+p*et,r[10]=g*b+v*D+m*V+p*at,r[14]=g*S+v*L+m*q+p*ht,r[3]=y*w+M*_+x*F+R*z,r[7]=y*C+M*E+x*W+R*et,r[11]=y*b+M*D+x*V+R*at,r[15]=y*S+M*L+x*q+R*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*h-s*l*h-r*a*d+n*l*d+s*a*f-n*c*f)+v*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*u-r*c*u)+m*(+e*l*h-e*a*f-r*o*h+n*o*f+r*a*u-n*l*u)+p*(-s*a*u-e*c*h+e*a*d+s*o*h-n*o*d+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],y=h*m*l-v*d*l+v*c*f-a*m*f-h*c*p+a*d*p,M=g*d*l-u*m*l-g*c*f+o*m*f+u*c*p-o*d*p,x=u*v*l-g*h*l+g*a*f-o*v*f-u*a*p+o*h*p,R=g*h*c-u*v*c-g*a*d+o*v*d+u*a*m-o*h*m,w=e*y+n*M+s*x+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return t[0]=y*C,t[1]=(v*d*r-h*m*r-v*s*f+n*m*f+h*s*p-n*d*p)*C,t[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*p+n*c*p)*C,t[3]=(h*c*r-a*d*r-h*s*l+n*d*l+a*s*f-n*c*f)*C,t[4]=M*C,t[5]=(u*m*r-g*d*r+g*s*f-e*m*f-u*s*p+e*d*p)*C,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*C,t[7]=(o*d*r-u*c*r+u*s*l-e*d*l-o*s*f+e*c*f)*C,t[8]=x*C,t[9]=(g*h*r-u*v*r-g*n*f+e*v*f+u*n*p-e*h*p)*C,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*p+e*a*p)*C,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*f-e*a*f)*C,t[12]=R*C,t[13]=(u*v*s-g*h*s+g*n*d-e*v*d-u*n*m+e*h*m)*C,t[14]=(g*a*s-o*v*s-g*n*c+e*v*c+o*n*m-e*a*m)*C,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*d+e*a*d)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,g=r*h,v=o*u,m=o*h,p=a*h,y=c*l,M=c*u,x=c*h,R=n.x,w=n.y,C=n.z;return s[0]=(1-(v+p))*R,s[1]=(f+x)*R,s[2]=(g-M)*R,s[3]=0,s[4]=(f-x)*w,s[5]=(1-(d+p))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(g+M)*C,s[9]=(m-y)*C,s[10]=(1-(d+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ws.set(s[0],s[1],s[2]).length(),o=ws.set(s[4],s[5],s[6]).length(),a=ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bn.copy(this);let l=1/r,u=1/o,h=1/a;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=u,bn.elements[5]*=u,bn.elements[6]*=u,bn.elements[8]*=h,bn.elements[9]*=h,bn.elements[10]*=h,e.setFromRotationMatrix(bn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ei){let c=this.elements,l=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(a===ei)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Yo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ei){let c=this.elements,l=1/(e-t),u=1/(n-s),h=1/(o-r),d=(e+t)*l,f=(n+s)*u,g,v;if(a===ei)g=(o+r)*h,v=-2*h;else if(a===Yo)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ws=new U,bn=new Jt,xm=new U(0,0,0),vm=new U(1,1,1),_i=new U,_o=new U,rn=new U,Pu=new Jt,Lu=new Fn,xn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lu.setFromEuler(this),this.setFromQuaternion(Lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_m=0,Du=new U,As=new Fn,$n=new Jt,yo=new U,Sr=new U,ym=new U,Mm=new Fn,Uu=new U(1,0,0),Nu=new U(0,1,0),Fu=new U(0,0,1),Ou={type:"added"},Sm={type:"removed"},Es={type:"childadded",child:null},fc={type:"childremoved",child:null},ze=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new xn,n=new Fn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Vt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(Uu,t)}rotateY(t){return this.rotateOnAxis(Nu,t)}rotateZ(t){return this.rotateOnAxis(Fu,t)}translateOnAxis(t,e){return Du.copy(t).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uu,t)}translateY(t){return this.translateOnAxis(Nu,t)}translateZ(t){return this.translateOnAxis(Fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yo.copy(t):yo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Sr,yo,this.up):$n.lookAt(yo,Sr,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),As.setFromRotationMatrix($n),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ou),Es.child=t,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sm),fc.child=t,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ou),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,t,ym),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,Mm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ze.DEFAULT_UP=new U(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new U,Zn=new U,pc=new U,Jn=new U,Ts=new U,Cs=new U,Bu=new U,mc=new U,gc=new U,xc=new U,vc=new xe,_c=new xe,yc=new xe,Ji=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wn.subVectors(t,e),s.cross(wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wn.subVectors(s,e),Zn.subVectors(n,e),pc.subVectors(t,e);let o=wn.dot(wn),a=wn.dot(Zn),c=wn.dot(pc),l=Zn.dot(Zn),u=Zn.dot(pc),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Jn.x),c.addScaledVector(o,Jn.y),c.addScaledVector(a,Jn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return vc.setScalar(0),_c.setScalar(0),yc.setScalar(0),vc.fromBufferAttribute(t,e),_c.fromBufferAttribute(t,n),yc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(vc,r.x),o.addScaledVector(_c,r.y),o.addScaledVector(yc,r.z),o}static isFrontFacing(t,e,n,s){return wn.subVectors(n,e),Zn.subVectors(t,e),wn.cross(Zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),wn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ts.subVectors(s,n),Cs.subVectors(r,n),mc.subVectors(t,n);let c=Ts.dot(mc),l=Cs.dot(mc);if(c<=0&&l<=0)return e.copy(n);gc.subVectors(t,s);let u=Ts.dot(gc),h=Cs.dot(gc);if(u>=0&&h<=u)return e.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Ts,o);xc.subVectors(t,r);let f=Ts.dot(xc),g=Cs.dot(xc);if(g>=0&&f<=g)return e.copy(r);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Cs,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Bu.subVectors(r,s),a=(h-u)/(h-u+(f-g)),e.copy(s).addScaledVector(Bu,a);let p=1/(m+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(Ts,o).addScaledVector(Cs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function Mc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=lm(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Mc(o,r,t+1/3),this.g=Mc(o,r,t),this.b=Mc(o,r,t-1/3)}return Zt.toWorkingColorSpace(this,s),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let n=Xd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return Zt.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Re(Ne.r*255,0,255))*65536+Math.round(Re(Ne.g*255,0,255))*256+Math.round(Re(Ne.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Ne.copy(this),e);let n=Ne.r,s=Ne.g,r=Ne.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=Fe){Zt.fromWorkingColorSpace(Ne.copy(this),t);let e=Ne.r,n=Ne.g,s=Ne.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(Mo);let n=sc(yi.h,Mo.h,e),s=sc(yi.s,Mo.s,e),r=sc(yi.l,Mo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ne=new It;It.NAMES=Xd;var bm=0,Ti=class extends Ei{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=js(),this.name="",this.blending=bi,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nc,this.blendDst=Fc,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bi&&(n.blending=this.blending),this.side!==Ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nc&&(n.blendSrc=this.blendSrc),this.blendDst!==Fc&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Jo=class extends Ti{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jn=wm();function wm(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Am(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Re(i,-65504,65504),jn.floatView[0]=i;let t=jn.uint32View[0],e=t>>23&511;return jn.baseTable[e]+((t&8388607)>>jn.shiftTable[e])}function Em(i){let t=i>>10;return jn.uint32View[0]=jn.mantissaTable[jn.offsetTable[t]+(i&1023)]+jn.exponentTable[t],jn.floatView[0]}var qd={toHalfFloat:Am,fromHalfFloat:Em},be=new U,So=new rt,Wt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Su,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)So.fromBufferAttribute(this,e),So.applyMatrix3(t),this.setXY(e,So.x,So.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_r(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_r(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_r(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_r(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_r(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),s=Ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),s=Ze(s,this.array),r=Ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Su&&(t.usage=this.usage),t}};var Ko=class extends Wt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qo=class extends Wt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends Wt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Tm=0,fn=new Jt,Sc=new ze,Rs=new U,on=new si,br=new si,Ce=new U,Me=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wd(t)?Qo:Ko)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return Sc.lookAt(t),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];br.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(on.min,br.min),on.expandByPoint(Ce),Ce.addVectors(on.max,br.max),on.expandByPoint(Ce)):(on.expandByPoint(br.min),on.expandByPoint(br.max))}on.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ce.fromBufferAttribute(a,l),c&&(Rs.fromBufferAttribute(t,l),Ce.add(Rs)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let b=0;b<n.count;b++)a[b]=new U,c[b]=new U;let l=new U,u=new U,h=new U,d=new rt,f=new rt,g=new rt,v=new U,m=new U;function p(b,S,_){l.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,_),d.fromBufferAttribute(r,b),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,_),u.sub(l),h.sub(l),f.sub(d),g.sub(d);let E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(E),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(E),a[b].add(v),a[S].add(v),a[_].add(v),c[b].add(m),c[S].add(m),c[_].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let b=0,S=y.length;b<S;++b){let _=y[b],E=_.start,D=_.count;for(let L=E,F=E+D;L<F;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new U,x=new U,R=new U,w=new U;function C(b){R.fromBufferAttribute(s,b),w.copy(R);let S=a[b];M.copy(S),M.sub(R.multiplyScalar(R.dot(S))).normalize(),x.crossVectors(w,S);let E=x.dot(c[b])<0?-1:1;o.setXYZW(b,M.x,M.y,M.z,E)}for(let b=0,S=y.length;b<S;++b){let _=y[b],E=_.start,D=_.count;for(let L=E,F=E+D;L<F;L+=3)C(t.getX(L+0)),C(t.getX(L+1)),C(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,u=new U,h=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new Wt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zu=new Jt,Wi=new Lr,bo=new cn,ku=new U,wo=new U,Ao=new U,Eo=new U,bc=new U,To=new U,Vu=new U,Co=new U,Ht=class extends ze{constructor(t=new Me,e=new Jo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){To.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(bc.fromBufferAttribute(h,t),o?To.addScaledVector(bc,u):To.addScaledVector(bc.sub(e),u))}e.add(To)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(bo.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(bo,ku)===null||Wi.origin.distanceToSquared(ku)>(t.far-t.near)**2))&&(zu.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(zu),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,R=M;x<R;x+=3){let w=a.getX(x),C=a.getX(x+1),b=a.getX(x+2);s=Ro(this,p,t,n,l,u,h,w,C,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let y=a.getX(m),M=a.getX(m+1),x=a.getX(m+2);s=Ro(this,o,t,n,l,u,h,y,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,R=M;x<R;x+=3){let w=x,C=x+1,b=x+2;s=Ro(this,p,t,n,l,u,h,w,C,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let y=m,M=m+1,x=m+2;s=Ro(this,o,t,n,l,u,h,y,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Cm(i,t,e,n,s,r,o,a){let c;if(t.side===Je?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ai,a),c===null)return null;Co.copy(a),Co.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Co);return l<e.near||l>e.far?null:{distance:l,point:Co.clone(),object:i}}function Ro(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,wo),i.getVertexPosition(c,Ao),i.getVertexPosition(l,Eo);let u=Cm(i,t,e,n,wo,Ao,Eo,Vu);if(u){let h=new U;Ji.getBarycoord(Vu,wo,Ao,Eo,h),s&&(u.uv=Ji.getInterpolatedAttribute(s,a,c,l,h,new rt)),r&&(u.uv1=Ji.getInterpolatedAttribute(r,a,c,l,h,new rt)),o&&(u.normal=Ji.getInterpolatedAttribute(o,a,c,l,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new U,materialIndex:0};Ji.getNormal(wo,Ao,Eo,d.normal),u.face=d,u.barycoord=h}return u}var Ur=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(h,2));function g(v,m,p,y,M,x,R,w,C,b,S){let _=x/C,E=R/b,D=x/2,L=R/2,F=w/2,W=C+1,V=b+1,q=0,z=0,et=new U;for(let at=0;at<V;at++){let ht=at*E-L;for(let Rt=0;Rt<W;Rt++){let $t=Rt*_-D;et[v]=$t*y,et[m]=ht*M,et[p]=F,l.push(et.x,et.y,et.z),et[v]=0,et[m]=0,et[p]=w>0?1:-1,u.push(et.x,et.y,et.z),h.push(Rt/C),h.push(1-at/b),q+=1}}for(let at=0;at<b;at++)for(let ht=0;ht<C;ht++){let Rt=d+ht+W*at,$t=d+ht+W*(at+1),$=d+(ht+1)+W*(at+1),it=d+(ht+1)+W*at;c.push(Rt,$t,it),c.push($t,$,it),z+=6}a.addGroup(f,z,S),f+=z,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function qs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function We(i){let t={};for(let e=0;e<i.length;e++){let n=qs(i[e]);for(let s in n)t[s]=n[s]}return t}function Rm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var Im={clone:qs,merge:We},Pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,he=class extends Ti{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pm,this.fragmentShader=Lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=Rm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},jo=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Mi=new U,Hu=new rt,Gu=new rt,Oe=class extends jo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ic*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yl*2*Math.atan(Math.tan(ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,Hu,Gu),e.subVectors(Gu,Hu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ic*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Is=-90,Ps=1,wl=class extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oe(Is,Ps,t,e);s.layers=this.layers,this.add(s);let r=new Oe(Is,Ps,t,e);r.layers=this.layers,this.add(r);let o=new Oe(Is,Ps,t,e);o.layers=this.layers,this.add(o);let a=new Oe(Is,Ps,t,e);a.layers=this.layers,this.add(a);let c=new Oe(Is,Ps,t,e);c.layers=this.layers,this.add(c);let l=new Oe(Is,Ps,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Yo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ta=class extends Be{constructor(t,e,n,s,r,o,a,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:ks,super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Al=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ta(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ye}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ur(5,5,5),r=new he({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:Si});r.uniforms.tEquirect.value=e;let o=new Ht(s,r),a=e.minFilter;return e.minFilter===mn&&(e.minFilter=ye),new wl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},wc=new U,Dm=new U,Um=new Vt,Qn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wc.subVectors(n,e).cross(Dm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(wc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Um.getNormalMatrix(t),s=this.coplanarPoint(wc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new cn,Io=new U,ji=class{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],y=s[13],M=s[14],x=s[15];if(n[0].setComponents(c-r,d-l,m-f,x-p).normalize(),n[1].setComponents(c+r,d+l,m+f,x+p).normalize(),n[2].setComponents(c+o,d+u,m+g,x+y).normalize(),n[3].setComponents(c-o,d-u,m-g,x-y).normalize(),n[4].setComponents(c-a,d-h,m-v,x-M).normalize(),e===ei)n[5].setComponents(c+a,d+h,m+v,x+M).normalize();else if(e===Yo)n[5].setComponents(a,h,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){return Xi.center.set(0,0,0),Xi.radius=.7071067811865476,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Io.x=s.normal.x>0?t.max.x:t.min.x,Io.y=s.normal.y>0?t.max.y:t.min.y,Io.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $d(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Nm(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let v=h[f];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Xe=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,d=e/c,f=[],g=[],v=[],m=[];for(let p=0;p<u;p++){let y=p*d-o;for(let M=0;M<l;M++){let x=M*h-r;g.push(x,-y,0),v.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let M=y+l*p,x=y+l*(p+1),R=y+1+l*(p+1),w=y+1+l*p;f.push(M,x,w),f.push(x,R,w)}this.setIndex(f),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Om=`#ifdef USE_ALPHAHASH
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
#endif`,Bm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hm=`#ifdef USE_AOMAP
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
#endif`,Gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wm=`#ifdef USE_BATCHING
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
#endif`,Xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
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
#endif`,Jm=`#ifdef USE_BUMPMAP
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ig=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rg=`#define PI 3.141592653589793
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
} // validated`,og=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ag=`vec3 transformedNormal = objectNormal;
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
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bg=`#ifdef USE_GRADIENTMAP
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
}`,wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tg=`uniform bool receiveShadow;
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
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dg=`PhysicalMaterial material;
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
#endif`,Ug=`struct PhysicalMaterial {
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
}`,Ng=`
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
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xg=`#if defined( USE_POINTS_UV )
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
#endif`,qg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`#ifdef USE_MORPHTARGETS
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
#endif`,Qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,s0=`#ifdef USE_NORMALMAP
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
#endif`,r0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,y0=`float getShadowMask() {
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
}`,M0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,b0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,A0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F0=`uniform sampler2D t2D;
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`#include <common>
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
}`,H0=`#if DEPTH_PACKING == 3200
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
}`,G0=`#define DISTANCE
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
}`,W0=`#define DISTANCE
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`uniform float scale;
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
}`,$0=`uniform vec3 diffuse;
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
}`,Z0=`#include <common>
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
}`,J0=`uniform vec3 diffuse;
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
}`,K0=`#define LAMBERT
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
}`,Q0=`#define LAMBERT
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
}`,j0=`#define MATCAP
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
}`,tx=`#define MATCAP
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
}`,ex=`#define NORMAL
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
}`,nx=`#define NORMAL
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
}`,ix=`#define PHONG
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
}`,sx=`#define PHONG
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
}`,rx=`#define STANDARD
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
}`,ox=`#define STANDARD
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
}`,ax=`#define TOON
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
}`,cx=`#define TOON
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
}`,lx=`uniform float size;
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
}`,hx=`uniform vec3 diffuse;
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
}`,ux=`#include <common>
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
}`,dx=`uniform vec3 color;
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
}`,fx=`uniform float rotation;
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
}`,px=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:Fm,alphahash_pars_fragment:Om,alphamap_fragment:Bm,alphamap_pars_fragment:zm,alphatest_fragment:km,alphatest_pars_fragment:Vm,aomap_fragment:Hm,aomap_pars_fragment:Gm,batching_pars_vertex:Wm,batching_vertex:Xm,begin_vertex:qm,beginnormal_vertex:Ym,bsdfs:$m,iridescence_fragment:Zm,bumpmap_pars_fragment:Jm,clipping_planes_fragment:Km,clipping_planes_pars_fragment:Qm,clipping_planes_pars_vertex:jm,clipping_planes_vertex:tg,color_fragment:eg,color_pars_fragment:ng,color_pars_vertex:ig,color_vertex:sg,common:rg,cube_uv_reflection_fragment:og,defaultnormal_vertex:ag,displacementmap_pars_vertex:cg,displacementmap_vertex:lg,emissivemap_fragment:hg,emissivemap_pars_fragment:ug,colorspace_fragment:dg,colorspace_pars_fragment:fg,envmap_fragment:pg,envmap_common_pars_fragment:mg,envmap_pars_fragment:gg,envmap_pars_vertex:xg,envmap_physical_pars_fragment:Cg,envmap_vertex:vg,fog_vertex:_g,fog_pars_vertex:yg,fog_fragment:Mg,fog_pars_fragment:Sg,gradientmap_pars_fragment:bg,lightmap_pars_fragment:wg,lights_lambert_fragment:Ag,lights_lambert_pars_fragment:Eg,lights_pars_begin:Tg,lights_toon_fragment:Rg,lights_toon_pars_fragment:Ig,lights_phong_fragment:Pg,lights_phong_pars_fragment:Lg,lights_physical_fragment:Dg,lights_physical_pars_fragment:Ug,lights_fragment_begin:Ng,lights_fragment_maps:Fg,lights_fragment_end:Og,logdepthbuf_fragment:Bg,logdepthbuf_pars_fragment:zg,logdepthbuf_pars_vertex:kg,logdepthbuf_vertex:Vg,map_fragment:Hg,map_pars_fragment:Gg,map_particle_fragment:Wg,map_particle_pars_fragment:Xg,metalnessmap_fragment:qg,metalnessmap_pars_fragment:Yg,morphinstance_vertex:$g,morphcolor_vertex:Zg,morphnormal_vertex:Jg,morphtarget_pars_vertex:Kg,morphtarget_vertex:Qg,normal_fragment_begin:jg,normal_fragment_maps:t0,normal_pars_fragment:e0,normal_pars_vertex:n0,normal_vertex:i0,normalmap_pars_fragment:s0,clearcoat_normal_fragment_begin:r0,clearcoat_normal_fragment_maps:o0,clearcoat_pars_fragment:a0,iridescence_pars_fragment:c0,opaque_fragment:l0,packing:h0,premultiplied_alpha_fragment:u0,project_vertex:d0,dithering_fragment:f0,dithering_pars_fragment:p0,roughnessmap_fragment:m0,roughnessmap_pars_fragment:g0,shadowmap_pars_fragment:x0,shadowmap_pars_vertex:v0,shadowmap_vertex:_0,shadowmask_pars_fragment:y0,skinbase_vertex:M0,skinning_pars_vertex:S0,skinning_vertex:b0,skinnormal_vertex:w0,specularmap_fragment:A0,specularmap_pars_fragment:E0,tonemapping_fragment:T0,tonemapping_pars_fragment:C0,transmission_fragment:R0,transmission_pars_fragment:I0,uv_pars_fragment:P0,uv_pars_vertex:L0,uv_vertex:D0,worldpos_vertex:U0,background_vert:N0,background_frag:F0,backgroundCube_vert:O0,backgroundCube_frag:B0,cube_vert:z0,cube_frag:k0,depth_vert:V0,depth_frag:H0,distanceRGBA_vert:G0,distanceRGBA_frag:W0,equirect_vert:X0,equirect_frag:q0,linedashed_vert:Y0,linedashed_frag:$0,meshbasic_vert:Z0,meshbasic_frag:J0,meshlambert_vert:K0,meshlambert_frag:Q0,meshmatcap_vert:j0,meshmatcap_frag:tx,meshnormal_vert:ex,meshnormal_frag:nx,meshphong_vert:ix,meshphong_frag:sx,meshphysical_vert:rx,meshphysical_frag:ox,meshtoon_vert:ax,meshtoon_frag:cx,points_vert:lx,points_frag:hx,shadow_vert:ux,shadow_frag:dx,sprite_vert:fx,sprite_frag:px},lt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Pn={basic:{uniforms:We([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:We([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new It(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:We([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:We([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:We([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new It(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:We([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:We([lt.points,lt.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:We([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:We([lt.common,lt.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:We([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:We([lt.sprite,lt.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:We([lt.common,lt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:We([lt.lights,lt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Pn.physical={uniforms:We([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};var Po={r:0,b:0,g:0},qi=new xn,mx=new Jt;function gx(i,t,e,n,s,r,o){let a=new It(0),c=r===!0?0:1,l,u,h=null,d=0,f=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function v(y){let M=!1,x=g(y);x===null?p(a,c):x&&x.isColor&&(p(x,1),M=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,M){let x=g(M);x&&(x.isCubeTexture||x.mapping===ga)?(u===void 0&&(u=new Ht(new Ur(1,1,1),new he({name:"BackgroundCubeMaterial",uniforms:qs(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),qi.copy(M.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(mx.makeRotationFromEuler(qi)),u.material.toneMapped=Zt.getTransfer(x.colorSpace)!==ne,(h!==x||d!==x.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=x,d=x.version,f=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ht(new Xe(2,2),new he({name:"BackgroundMaterial",uniforms:qs(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(x.colorSpace)!==ne,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(Po,Yd(i)),n.buffers.color.setClear(Po.r,Po.g,Po.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),c=M,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:m}}function xx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(_,E,D,L,F){let W=!1,V=h(L,D,E);r!==V&&(r=V,l(r.object)),W=f(_,L,D,F),W&&g(_,L,D,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(_,E,D,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,E,D){let L=D.wireframe===!0,F=n[_.id];F===void 0&&(F={},n[_.id]=F);let W=F[E.id];W===void 0&&(W={},F[E.id]=W);let V=W[L];return V===void 0&&(V=d(c()),W[L]=V),V}function d(_){let E=[],D=[],L=[];for(let F=0;F<e;F++)E[F]=0,D[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:D,attributeDivisors:L,object:_,attributes:{},index:null}}function f(_,E,D,L){let F=r.attributes,W=E.attributes,V=0,q=D.getAttributes();for(let z in q)if(q[z].location>=0){let at=F[z],ht=W[z];if(ht===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(ht=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(ht=_.instanceColor)),at===void 0||at.attribute!==ht||ht&&at.data!==ht.data)return!0;V++}return r.attributesNum!==V||r.index!==L}function g(_,E,D,L){let F={},W=E.attributes,V=0,q=D.getAttributes();for(let z in q)if(q[z].location>=0){let at=W[z];at===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(at=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(at=_.instanceColor));let ht={};ht.attribute=at,at&&at.data&&(ht.data=at.data),F[z]=ht,V++}r.attributes=F,r.attributesNum=V,r.index=L}function v(){let _=r.newAttributes;for(let E=0,D=_.length;E<D;E++)_[E]=0}function m(_){p(_,0)}function p(_,E){let D=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;D[_]=1,L[_]===0&&(i.enableVertexAttribArray(_),L[_]=1),F[_]!==E&&(i.vertexAttribDivisor(_,E),F[_]=E)}function y(){let _=r.newAttributes,E=r.enabledAttributes;for(let D=0,L=E.length;D<L;D++)E[D]!==_[D]&&(i.disableVertexAttribArray(D),E[D]=0)}function M(_,E,D,L,F,W,V){V===!0?i.vertexAttribIPointer(_,E,D,F,W):i.vertexAttribPointer(_,E,D,L,F,W)}function x(_,E,D,L){v();let F=L.attributes,W=D.getAttributes(),V=E.defaultAttributeValues;for(let q in W){let z=W[q];if(z.location>=0){let et=F[q];if(et===void 0&&(q==="instanceMatrix"&&_.instanceMatrix&&(et=_.instanceMatrix),q==="instanceColor"&&_.instanceColor&&(et=_.instanceColor)),et!==void 0){let at=et.normalized,ht=et.itemSize,Rt=t.get(et);if(Rt===void 0)continue;let $t=Rt.buffer,$=Rt.type,it=Rt.bytesPerElement,_t=$===i.INT||$===i.UNSIGNED_INT||et.gpuType===ch;if(et.isInterleavedBufferAttribute){let tt=et.data,Ct=tt.stride,Ut=et.offset;if(tt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<z.locationSize;Pt++)p(z.location+Pt,tt.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Pt=0;Pt<z.locationSize;Pt++)m(z.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let Pt=0;Pt<z.locationSize;Pt++)M(z.location+Pt,ht/z.locationSize,$,at,Ct*it,(Ut+ht/z.locationSize*Pt)*it,_t)}else{if(et.isInstancedBufferAttribute){for(let tt=0;tt<z.locationSize;tt++)p(z.location+tt,et.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let tt=0;tt<z.locationSize;tt++)m(z.location+tt);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let tt=0;tt<z.locationSize;tt++)M(z.location+tt,ht/z.locationSize,$,at,ht*it,ht/z.locationSize*tt*it,_t)}}else if(V!==void 0){let at=V[q];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(z.location,at);break;case 3:i.vertexAttrib3fv(z.location,at);break;case 4:i.vertexAttrib4fv(z.location,at);break;default:i.vertexAttrib1fv(z.location,at)}}}}y()}function R(){b();for(let _ in n){let E=n[_];for(let D in E){let L=E[D];for(let F in L)u(L[F].object),delete L[F];delete E[D]}delete n[_]}}function w(_){if(n[_.id]===void 0)return;let E=n[_.id];for(let D in E){let L=E[D];for(let F in L)u(L[F].object),delete L[F];delete E[D]}delete n[_.id]}function C(_){for(let E in n){let D=n[E];if(D[_.id]===void 0)continue;let L=D[_.id];for(let F in L)u(L[F].object),delete L[F];delete D[_.id]}}function b(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:b,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function vx(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function c(l,u,h,d){if(h===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function _x(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Le&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let b=C===ss&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ii&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Dn&&!b)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:R,maxSamples:w}}function yx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Qn,a=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let y=r?0:n,M=y*4,x=p.clippingState||null;c.value=x,x=u(g,d,M,f);for(let R=0;R!==M;++R)x[R]=e[R];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=f;M!==v;++M,x+=4)o.copy(h[M]).applyMatrix4(y,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Mx(i){let t=new WeakMap;function e(o,a){return a===Wc?o.mapping=ks:a===Xc&&(o.mapping=Vs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wc||a===Xc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Al(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ea=class extends jo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Us=4,Wu=[.125,.215,.35,.446,.526,.582],Ki=20,Ac=new ea,Xu=new It,Ec=null,Tc=0,Cc=0,Rc=!1,$i=(1+Math.sqrt(5))/2,Ls=1/$i,qu=[new U(-$i,Ls,0),new U($i,Ls,0),new U(-Ls,0,$i),new U(Ls,0,$i),new U(0,$i,-Ls),new U(0,$i,Ls),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],na=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ec=this._renderer.getRenderTarget(),Tc=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),Rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ec,Tc,Cc),this._renderer.xr.enabled=Rc,t.scissorTest=!1,Lo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ks||t.mapping===Vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ec=this._renderer.getRenderTarget(),Tc=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),Rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ye,minFilter:ye,generateMipmaps:!1,type:ss,format:Le,colorSpace:Qs,depthBuffer:!1},s=Yu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sx(r)),this._blurMaterial=bx(r,t,e)}return s}_compileMaterial(t){let e=new Ht(this._lodPlanes[0],t);this._renderer.compile(e,Ac)}_sceneToCubeUV(t,e,n,s){let a=new Oe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Xu),u.toneMapping=Un,u.autoClear=!1;let f=new Jo({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),g=new Ht(new Ur,f),v=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(Xu),v=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let M=this._cubeSize;Lo(s,y*M,p>2?M:0,M,M),u.setRenderTarget(s),v&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ks||t.mapping===Vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$u());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Lo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ac)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=qu[(s-r-1)%qu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ht(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ki-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):Ki;m>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ki}`);let p=[],y=0;for(let C=0;C<Ki;++C){let b=C/v,S=Math.exp(-b*b/2);p.push(S),C===0?y+=S:C<m&&(y+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;let x=this._sizeLods[s],R=3*x*(s>M-Us?s-M+Us:0),w=4*(this._cubeSize-x);Lo(e,R,w,3*x,2*x),c.setRenderTarget(e),c.render(h,Ac)}};function Sx(i){let t=[],e=[],n=[],s=i,r=i-Us+1+Wu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Us?c=Wu[o-i+Us-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*f),M=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let w=0;w<f;w++){let C=w%3*2/3-1,b=w>2?0:-1,S=[C,b,0,C+2/3,b,0,C+2/3,b+1,0,C,b,0,C+2/3,b+1,0,C,b+1,0];y.set(S,v*g*w),M.set(d,m*g*w);let _=[w,w,w,w,w,w];x.set(_,p*g*w)}let R=new Me;R.setAttribute("position",new Wt(y,v)),R.setAttribute("uv",new Wt(M,m)),R.setAttribute("faceIndex",new Wt(x,p)),t.push(R),s>Us&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Yu(i,t,e){let n=new gn(i,t,e);return n.texture.mapping=ga,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function bx(i,t,e){let n=new Float32Array(Ki),s=new U(0,1,0);return new he({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gh(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function $u(){return new he({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gh(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Zu(){return new he({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function gh(){return`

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
	`}function wx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Wc||c===Xc,u=c===ks||c===Vs;if(l||u){let h=t.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new na(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(e===null&&(e=new na(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ax(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Er("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ex(i,t,e,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(h){let d=h.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=h.morphAttributes;for(let g in f){let v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function l(h){let d=[],f=h.index,g=h.attributes.position,v=0;if(f!==null){let y=f.array;v=f.version;for(let M=0,x=y.length;M<x;M+=3){let R=y[M+0],w=y[M+1],C=y[M+2];d.push(R,w,w,C,C,R)}}else if(g!==void 0){let y=g.array;v=g.version;for(let M=0,x=y.length/3-1;M<x;M+=3){let R=M+0,w=M+1,C=M+2;d.push(R,w,w,C,C,R)}}else return;let m=new(Wd(d)?Qo:Ko)(d,1);m.version=v;let p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Tx(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function h(d,f,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*v[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Cx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Rx(i,t,e){let n=new WeakMap,s=new xe;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let x=a.attributes.position.count*M,R=1;x>t.maxTextureSize&&(R=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let w=new Float32Array(x*R*4*h),C=new Xs(w,x,R,h);C.type=Dn,C.needsUpdate=!0;let b=M*4;for(let _=0;_<h;_++){let E=m[_],D=p[_],L=y[_],F=x*R*4*_;for(let W=0;W<E.count;W++){let V=W*b;f===!0&&(s.fromBufferAttribute(E,W),w[F+V+0]=s.x,w[F+V+1]=s.y,w[F+V+2]=s.z,w[F+V+3]=0),g===!0&&(s.fromBufferAttribute(D,W),w[F+V+4]=s.x,w[F+V+5]=s.y,w[F+V+6]=s.z,w[F+V+7]=0),v===!0&&(s.fromBufferAttribute(L,W),w[F+V+8]=s.x,w[F+V+9]=s.y,w[F+V+10]=s.z,w[F+V+11]=L.itemSize===4?s.w:1)}}d={count:h,texture:C,size:new rt(x,R)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ix(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var ts=class extends Be{constructor(t,e,n,s,r,o,a,c,l,u=Fs){if(u!==Fs&&u!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Fs&&(n=Nn),n===void 0&&u===Ws&&(n=Gs),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:an,this.minFilter=c!==void 0?c:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Zd=new Be,Ju=new ts(1,1),Jd=new Xs,Kd=new bl,Qd=new ta,Ku=[],Qu=[],ju=new Float32Array(16),td=new Float32Array(9),ed=new Float32Array(4);function tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ku[s];if(r===void 0&&(r=new Float32Array(s),Ku[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function va(i,t){let e=Qu[t];e===void 0&&(e=new Int32Array(t),Qu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Px(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function Ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function Nx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;ed.set(n),i.uniformMatrix2fv(this.addr,!1,ed),Ae(e,n)}}function Fx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;td.set(n),i.uniformMatrix3fv(this.addr,!1,td),Ae(e,n)}}function Ox(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;ju.set(n),i.uniformMatrix4fv(this.addr,!1,ju),Ae(e,n)}}function Bx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function Hx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ju.compareFunction=Vr,r=Ju):r=Zd,e.setTexture2D(t||r,s)}function Yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Kd,s)}function $x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Qd,s)}function Zx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Jd,s)}function Jx(i){switch(i){case 5126:return Px;case 35664:return Lx;case 35665:return Dx;case 35666:return Ux;case 35674:return Nx;case 35675:return Fx;case 35676:return Ox;case 5124:case 35670:return Bx;case 35667:case 35671:return zx;case 35668:case 35672:return kx;case 35669:case 35673:return Vx;case 5125:return Hx;case 36294:return Gx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Zx}}function Kx(i,t){i.uniform1fv(this.addr,t)}function Qx(i,t){let e=tr(t,this.size,2);i.uniform2fv(this.addr,e)}function jx(i,t){let e=tr(t,this.size,3);i.uniform3fv(this.addr,e)}function tv(i,t){let e=tr(t,this.size,4);i.uniform4fv(this.addr,e)}function ev(i,t){let e=tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function nv(i,t){let e=tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function iv(i,t){let e=tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sv(i,t){i.uniform1iv(this.addr,t)}function rv(i,t){i.uniform2iv(this.addr,t)}function ov(i,t){i.uniform3iv(this.addr,t)}function av(i,t){i.uniform4iv(this.addr,t)}function cv(i,t){i.uniform1uiv(this.addr,t)}function lv(i,t){i.uniform2uiv(this.addr,t)}function hv(i,t){i.uniform3uiv(this.addr,t)}function uv(i,t){i.uniform4uiv(this.addr,t)}function dv(i,t,e){let n=this.cache,s=t.length,r=va(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Zd,r[o])}function fv(i,t,e){let n=this.cache,s=t.length,r=va(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Kd,r[o])}function pv(i,t,e){let n=this.cache,s=t.length,r=va(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Qd,r[o])}function mv(i,t,e){let n=this.cache,s=t.length,r=va(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Jd,r[o])}function gv(i){switch(i){case 5126:return Kx;case 35664:return Qx;case 35665:return jx;case 35666:return tv;case 35674:return ev;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return ov;case 35669:case 35673:return av;case 5125:return cv;case 36294:return lv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return dv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}var El=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jx(e.type)}},Tl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gv(e.type)}},Cl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ic=/(\w+)(\])?(\[|\.)?/g;function nd(i,t){i.seq.push(t),i.map[t.id]=t}function xv(i,t,e){let n=i.name,s=n.length;for(Ic.lastIndex=0;;){let r=Ic.exec(n),o=Ic.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){nd(e,l===void 0?new El(a,i,t):new Tl(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Cl(a),nd(e,h)),e=h}}}var Bs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);xv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function id(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var vv=37297,_v=0;function yv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var sd=new Vt;function Mv(i){Zt._getMatrix(sd,Zt.workingColorSpace,i);let t=`mat3( ${sd.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case xa:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function rd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+yv(i.getShaderSource(t),o)}else return s}function Sv(i,t){let e=Mv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function bv(i,t){let e;switch(t){case qp:e="Linear";break;case Yp:e="Reinhard";break;case $p:e="Cineon";break;case Zp:e="ACESFilmic";break;case Kp:e="AgX";break;case Qp:e="Neutral";break;case Jp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Do=new U;function wv(){Zt.getLuminanceCoefficients(Do);let i=Do.x.toFixed(4),t=Do.y.toFixed(4),e=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Av(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tr).join(`
`)}function Ev(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Tv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Tr(i){return i!==""}function od(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ad(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rl(i){return i.replace(Cv,Iv)}var Rv=new Map;function Iv(i,t){let e=Bt[t];if(e===void 0){let n=Rv.get(t);if(n!==void 0)e=Bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Rl(e)}var Pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(i){return i.replace(Pv,Lv)}function Lv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ld(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Dv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ld?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===oh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function Uv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ks:case Vs:t="ENVMAP_TYPE_CUBE";break;case ga:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Nv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Vs&&(t="ENVMAP_MODE_REFRACTION"),t}function Fv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ah:t="ENVMAP_BLENDING_MULTIPLY";break;case Wp:t="ENVMAP_BLENDING_MIX";break;case Xp:t="ENVMAP_BLENDING_ADD";break}return t}function Ov(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Bv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Dv(e),l=Uv(e),u=Nv(e),h=Fv(e),d=Ov(e),f=Av(e),g=Ev(r),v=s.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Tr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Tr).join(`
`),p.length>0&&(p+=`
`)):(m=[ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),p=[ld(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Un?"#define TONE_MAPPING":"",e.toneMapping!==Un?Bt.tonemapping_pars_fragment:"",e.toneMapping!==Un?bv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,Sv("linearToOutputTexel",e.outputColorSpace),wv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Tr).join(`
`)),o=Rl(o),o=od(o,e),o=ad(o,e),a=Rl(a),a=od(a,e),a=ad(a,e),o=cd(o),a=cd(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=y+m+o,x=y+p+a,R=id(s,s.VERTEX_SHADER,M),w=id(s,s.FRAGMENT_SHADER,x);s.attachShader(v,R),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(E){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(v).trim(),L=s.getShaderInfoLog(R).trim(),F=s.getShaderInfoLog(w).trim(),W=!0,V=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,w);else{let q=rd(s,R,"vertex"),z=rd(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+q+`
`+z)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(L===""||F==="")&&(V=!1);V&&(E.diagnostics={runnable:W,programLog:D,vertexShader:{log:L,prefix:m},fragmentShader:{log:F,prefix:p}})}s.deleteShader(R),s.deleteShader(w),b=new Bs(s,v),S=Tv(s,v)}let b;this.getUniforms=function(){return b===void 0&&C(this),b};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,vv)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_v++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=w,this}var zv=0,Il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pl(t),e.set(t,n)),n}},Pl=class{constructor(t){this.id=zv++,this.code=t,this.usedTimes=0}};function kv(i,t,e,n,s,r,o){let a=new Dr,c=new Il,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,_,E,D,L){let F=D.fog,W=L.geometry,V=S.isMeshStandardMaterial?D.environment:null,q=(S.isMeshStandardMaterial?e:t).get(S.envMap||V),z=q&&q.mapping===ga?q.image.height:null,et=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let at=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ht=at!==void 0?at.length:0,Rt=0;W.morphAttributes.position!==void 0&&(Rt=1),W.morphAttributes.normal!==void 0&&(Rt=2),W.morphAttributes.color!==void 0&&(Rt=3);let $t,$,it,_t;if(et){let ee=Pn[et];$t=ee.vertexShader,$=ee.fragmentShader}else $t=S.vertexShader,$=S.fragmentShader,c.update(S),it=c.getVertexShaderID(S),_t=c.getFragmentShaderID(S);let tt=i.getRenderTarget(),Ct=i.state.buffers.depth.getReversed(),Ut=L.isInstancedMesh===!0,Pt=L.isBatchedMesh===!0,qt=!!S.map,J=!!S.matcap,st=!!q,P=!!S.aoMap,Et=!!S.lightMap,j=!!S.bumpMap,vt=!!S.normalMap,ct=!!S.displacementMap,Lt=!!S.emissiveMap,gt=!!S.metalnessMap,I=!!S.roughnessMap,A=S.anisotropy>0,k=S.clearcoat>0,Y=S.dispersion>0,Q=S.iridescence>0,Z=S.sheen>0,St=S.transmission>0,ut=A&&!!S.anisotropyMap,xt=k&&!!S.clearcoatMap,Xt=k&&!!S.clearcoatNormalMap,nt=k&&!!S.clearcoatRoughnessMap,yt=Q&&!!S.iridescenceMap,Dt=Q&&!!S.iridescenceThicknessMap,Nt=Z&&!!S.sheenColorMap,Mt=Z&&!!S.sheenRoughnessMap,Yt=!!S.specularMap,Gt=!!S.specularColorMap,se=!!S.specularIntensityMap,N=St&&!!S.transmissionMap,dt=St&&!!S.thicknessMap,X=!!S.gradientMap,K=!!S.alphaMap,mt=S.alphaTest>0,ft=!!S.alphaHash,zt=!!S.extensions,ge=Un;S.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(ge=i.toneMapping);let De={shaderID:et,shaderType:S.type,shaderName:S.name,vertexShader:$t,fragmentShader:$,defines:S.defines,customVertexShaderID:it,customFragmentShaderID:_t,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Pt,batchingColor:Pt&&L._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&L.instanceColor!==null,instancingMorph:Ut&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Qs,alphaToCoverage:!!S.alphaToCoverage,map:qt,matcap:J,envMap:st,envMapMode:st&&q.mapping,envMapCubeUVHeight:z,aoMap:P,lightMap:Et,bumpMap:j,normalMap:vt,displacementMap:d&&ct,emissiveMap:Lt,normalMapObjectSpace:vt&&S.normalMapType===em,normalMapTangentSpace:vt&&S.normalMapType===Gd,metalnessMap:gt,roughnessMap:I,anisotropy:A,anisotropyMap:ut,clearcoat:k,clearcoatMap:xt,clearcoatNormalMap:Xt,clearcoatRoughnessMap:nt,dispersion:Y,iridescence:Q,iridescenceMap:yt,iridescenceThicknessMap:Dt,sheen:Z,sheenColorMap:Nt,sheenRoughnessMap:Mt,specularMap:Yt,specularColorMap:Gt,specularIntensityMap:se,transmission:St,transmissionMap:N,thicknessMap:dt,gradientMap:X,opaque:S.transparent===!1&&S.blending===bi&&S.alphaToCoverage===!1,alphaMap:K,alphaTest:mt,alphaHash:ft,combine:S.combine,mapUv:qt&&v(S.map.channel),aoMapUv:P&&v(S.aoMap.channel),lightMapUv:Et&&v(S.lightMap.channel),bumpMapUv:j&&v(S.bumpMap.channel),normalMapUv:vt&&v(S.normalMap.channel),displacementMapUv:ct&&v(S.displacementMap.channel),emissiveMapUv:Lt&&v(S.emissiveMap.channel),metalnessMapUv:gt&&v(S.metalnessMap.channel),roughnessMapUv:I&&v(S.roughnessMap.channel),anisotropyMapUv:ut&&v(S.anisotropyMap.channel),clearcoatMapUv:xt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&v(S.sheenRoughnessMap.channel),specularMapUv:Yt&&v(S.specularMap.channel),specularColorMapUv:Gt&&v(S.specularColorMap.channel),specularIntensityMapUv:se&&v(S.specularIntensityMap.channel),transmissionMapUv:N&&v(S.transmissionMap.channel),thicknessMapUv:dt&&v(S.thicknessMap.channel),alphaMapUv:K&&v(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(vt||A),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!W.attributes.uv&&(qt||K),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ct,skinning:L.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Rt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:qt&&S.map.isVideoTexture===!0&&Zt.getTransfer(S.map.colorSpace)===ne,decodeVideoTextureEmissive:Lt&&S.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(S.emissiveMap.colorSpace)===ne,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===pn,flipSided:S.side===Je,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:zt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&S.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function p(S){let _=[];if(S.shaderID?_.push(S.shaderID):(_.push(S.customVertexShaderID),_.push(S.customFragmentShaderID)),S.defines!==void 0)for(let E in S.defines)_.push(E),_.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(y(_,S),M(_,S),_.push(i.outputColorSpace)),_.push(S.customProgramCacheKey),_.join()}function y(S,_){S.push(_.precision),S.push(_.outputColorSpace),S.push(_.envMapMode),S.push(_.envMapCubeUVHeight),S.push(_.mapUv),S.push(_.alphaMapUv),S.push(_.lightMapUv),S.push(_.aoMapUv),S.push(_.bumpMapUv),S.push(_.normalMapUv),S.push(_.displacementMapUv),S.push(_.emissiveMapUv),S.push(_.metalnessMapUv),S.push(_.roughnessMapUv),S.push(_.anisotropyMapUv),S.push(_.clearcoatMapUv),S.push(_.clearcoatNormalMapUv),S.push(_.clearcoatRoughnessMapUv),S.push(_.iridescenceMapUv),S.push(_.iridescenceThicknessMapUv),S.push(_.sheenColorMapUv),S.push(_.sheenRoughnessMapUv),S.push(_.specularMapUv),S.push(_.specularColorMapUv),S.push(_.specularIntensityMapUv),S.push(_.transmissionMapUv),S.push(_.thicknessMapUv),S.push(_.combine),S.push(_.fogExp2),S.push(_.sizeAttenuation),S.push(_.morphTargetsCount),S.push(_.morphAttributeCount),S.push(_.numDirLights),S.push(_.numPointLights),S.push(_.numSpotLights),S.push(_.numSpotLightMaps),S.push(_.numHemiLights),S.push(_.numRectAreaLights),S.push(_.numDirLightShadows),S.push(_.numPointLightShadows),S.push(_.numSpotLightShadows),S.push(_.numSpotLightShadowsWithMaps),S.push(_.numLightProbes),S.push(_.shadowMapType),S.push(_.toneMapping),S.push(_.numClippingPlanes),S.push(_.numClipIntersection),S.push(_.depthPacking)}function M(S,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let _=g[S.type],E;if(_){let D=Pn[_];E=Im.clone(D.uniforms)}else E=S.uniforms;return E}function R(S,_){let E;for(let D=0,L=u.length;D<L;D++){let F=u[D];if(F.cacheKey===_){E=F,++E.usedTimes;break}}return E===void 0&&(E=new Bv(i,_,S,r),u.push(E)),E}function w(S){if(--S.usedTimes===0){let _=u.indexOf(S);u[_]=u[u.length-1],u.pop(),S.destroy()}}function C(S){c.remove(S)}function b(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:R,releaseProgram:w,releaseShaderCache:C,programs:u,dispose:b}}function Vv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Hv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function hd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ud(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,d,f,g,v,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),t++,p}function a(h,d,f,g,v,m){let p=o(h,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(h,d,f,g,v,m){let p=o(h,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,d){e.length>1&&e.sort(h||Hv),n.length>1&&n.sort(d||hd),s.length>1&&s.sort(d||hd)}function u(){for(let h=t,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Gv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ud,i.set(n,[o])):s>=r.length?(o=new ud,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Wv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new It};break;case"SpotLight":e={position:new U,direction:new U,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Xv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var qv=0;function Yv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $v(i){let t=new Wv,e=Xv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new Jt,o=new Jt;function a(l){let u=0,h=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,y=0,M=0,x=0,R=0,w=0,C=0;l.sort(Yv);for(let S=0,_=l.length;S<_;S++){let E=l[S],D=E.color,L=E.intensity,F=E.distance,W=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=D.r*L,h+=D.g*L,d+=D.b*L;else if(E.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(E.sh.coefficients[V],L);C++}else if(E.isDirectionalLight){let V=t.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let q=E.shadow,z=e.get(E);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=E.shadow.matrix,y++}n.directional[f]=V,f++}else if(E.isSpotLight){let V=t.get(E);V.position.setFromMatrixPosition(E.matrixWorld),V.color.copy(D).multiplyScalar(L),V.distance=F,V.coneCos=Math.cos(E.angle),V.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),V.decay=E.decay,n.spot[v]=V;let q=E.shadow;if(E.map&&(n.spotLightMap[R]=E.map,R++,q.updateMatrices(E),E.castShadow&&w++),n.spotLightMatrix[v]=q.matrix,E.castShadow){let z=e.get(E);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=W,x++}v++}else if(E.isRectAreaLight){let V=t.get(E);V.color.copy(D).multiplyScalar(L),V.halfWidth.set(E.width*.5,0,0),V.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=V,m++}else if(E.isPointLight){let V=t.get(E);if(V.color.copy(E.color).multiplyScalar(E.intensity),V.distance=E.distance,V.decay=E.decay,E.castShadow){let q=E.shadow,z=e.get(E);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,z.shadowCameraNear=q.camera.near,z.shadowCameraFar=q.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=E.shadow.matrix,M++}n.point[g]=V,g++}else if(E.isHemisphereLight){let V=t.get(E);V.skyColor.copy(E.color).multiplyScalar(L),V.groundColor.copy(E.groundColor).multiplyScalar(L),n.hemi[p]=V,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let b=n.hash;(b.directionalLength!==f||b.pointLength!==g||b.spotLength!==v||b.rectAreaLength!==m||b.hemiLength!==p||b.numDirectionalShadows!==y||b.numPointShadows!==M||b.numSpotShadows!==x||b.numSpotMaps!==R||b.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+R-w,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,b.directionalLength=f,b.pointLength=g,b.spotLength=v,b.rectAreaLength=m,b.hemiLength=p,b.numDirectionalShadows=y,b.numPointShadows=M,b.numSpotShadows=x,b.numSpotMaps=R,b.numLightProbes=C,n.version=qv++)}function c(l,u){let h=0,d=0,f=0,g=0,v=0,m=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let M=l[p];if(M.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(M.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function dd(i){let t=new $v(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Zv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new dd(i),t.set(s,[a])):r>=o.length?(a=new dd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Nr=class extends Ti{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ll=class extends Ti{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kv=`uniform sampler2D shadow_pass;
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
}`;function Qv(i,t,e){let n=new ji,s=new rt,r=new rt,o=new xe,a=new Nr({depthPacking:mh}),c=new Ll,l={},u=e.maxTextureSize,h={[Ai]:Je,[Je]:Ai,[pn]:pn},d=new he({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Jv,fragmentShader:Kv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Me;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ht(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ld;let p=this.type;this.render=function(w,C,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let S=i.getRenderTarget(),_=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Si),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=p!==Kn&&this.type===Kn,F=p===Kn&&this.type!==Kn;for(let W=0,V=w.length;W<V;W++){let q=w[W],z=q.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let et=z.getFrameExtents();if(s.multiply(et),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/et.x),s.x=r.x*et.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/et.y),s.y=r.y*et.y,z.mapSize.y=r.y)),z.map===null||L===!0||F===!0){let ht=this.type!==Kn?{minFilter:an,magFilter:an}:{};z.map!==null&&z.map.dispose(),z.map=new gn(s.x,s.y,ht),z.map.texture.name=q.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let at=z.getViewportCount();for(let ht=0;ht<at;ht++){let Rt=z.getViewport(ht);o.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),D.viewport(o),z.updateMatrices(q,ht),n=z.getFrustum(),x(C,b,z.camera,q,this.type)}z.isPointLightShadow!==!0&&this.type===Kn&&y(z,b),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,_,E)};function y(w,C){let b=t.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new gn(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,b,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,b,f,v,null)}function M(w,C,b,S){let _=null,E=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)_=E;else if(_=b.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let D=_.uuid,L=C.uuid,F=l[D];F===void 0&&(F={},l[D]=F);let W=F[L];W===void 0&&(W=_.clone(),F[L]=W,C.addEventListener("dispose",R)),_=W}if(_.visible=C.visible,_.wireframe=C.wireframe,S===Kn?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:h[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,b.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let D=i.properties.get(_);D.light=b}return _}function x(w,C,b,S,_){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===Kn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let L=t.update(w),F=w.material;if(Array.isArray(F)){let W=L.groups;for(let V=0,q=W.length;V<q;V++){let z=W[V],et=F[z.materialIndex];if(et&&et.visible){let at=M(w,et,S,_);w.onBeforeShadow(i,w,C,b,L,at,z),i.renderBufferDirect(b,null,L,at,w,z),w.onAfterShadow(i,w,C,b,L,at,z)}}}else if(F.visible){let W=M(w,F,S,_);w.onBeforeShadow(i,w,C,b,L,W,null),i.renderBufferDirect(b,null,L,W,w,null),w.onAfterShadow(i,w,C,b,L,W,null)}}let D=w.children;for(let L=0,F=D.length;L<F;L++)x(D[L],C,b,S,_)}function R(w){w.target.removeEventListener("dispose",R);for(let b in l){let S=l[b],_=w.target.uuid;_ in S&&(S[_].dispose(),delete S[_])}}}var jv={[Oc]:Bc,[zc]:Hc,[kc]:Gc,[zs]:Vc,[Bc]:Oc,[Hc]:zc,[Gc]:kc,[Vc]:zs};function t_(i,t){function e(){let N=!1,dt=new xe,X=null,K=new xe(0,0,0,0);return{setMask:function(mt){X!==mt&&!N&&(i.colorMask(mt,mt,mt,mt),X=mt)},setLocked:function(mt){N=mt},setClear:function(mt,ft,zt,ge,De){De===!0&&(mt*=ge,ft*=ge,zt*=ge),dt.set(mt,ft,zt,ge),K.equals(dt)===!1&&(i.clearColor(mt,ft,zt,ge),K.copy(dt))},reset:function(){N=!1,X=null,K.set(-1,0,0,0)}}}function n(){let N=!1,dt=!1,X=null,K=null,mt=null;return{setReversed:function(ft){if(dt!==ft){let zt=t.get("EXT_clip_control");dt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);let ge=mt;mt=null,this.setClear(ge)}dt=ft},getReversed:function(){return dt},setTest:function(ft){ft?tt(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(ft){X!==ft&&!N&&(i.depthMask(ft),X=ft)},setFunc:function(ft){if(dt&&(ft=jv[ft]),K!==ft){switch(ft){case Oc:i.depthFunc(i.NEVER);break;case Bc:i.depthFunc(i.ALWAYS);break;case zc:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case kc:i.depthFunc(i.EQUAL);break;case Vc:i.depthFunc(i.GEQUAL);break;case Hc:i.depthFunc(i.GREATER);break;case Gc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=ft}},setLocked:function(ft){N=ft},setClear:function(ft){mt!==ft&&(dt&&(ft=1-ft),i.clearDepth(ft),mt=ft)},reset:function(){N=!1,X=null,K=null,mt=null,dt=!1}}}function s(){let N=!1,dt=null,X=null,K=null,mt=null,ft=null,zt=null,ge=null,De=null;return{setTest:function(ee){N||(ee?tt(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(ee){dt!==ee&&!N&&(i.stencilMask(ee),dt=ee)},setFunc:function(ee,yn,Wn){(X!==ee||K!==yn||mt!==Wn)&&(i.stencilFunc(ee,yn,Wn),X=ee,K=yn,mt=Wn)},setOp:function(ee,yn,Wn){(ft!==ee||zt!==yn||ge!==Wn)&&(i.stencilOp(ee,yn,Wn),ft=ee,zt=yn,ge=Wn)},setLocked:function(ee){N=ee},setClear:function(ee){De!==ee&&(i.clearStencil(ee),De=ee)},reset:function(){N=!1,dt=null,X=null,K=null,mt=null,ft=null,zt=null,ge=null,De=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,M=null,x=null,R=null,w=null,C=new It(0,0,0),b=0,S=!1,_=null,E=null,D=null,L=null,F=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,q=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(z)[1]),V=q>=1):z.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),V=q>=2);let et=null,at={},ht=i.getParameter(i.SCISSOR_BOX),Rt=i.getParameter(i.VIEWPORT),$t=new xe().fromArray(ht),$=new xe().fromArray(Rt);function it(N,dt,X,K){let mt=new Uint8Array(4),ft=i.createTexture();i.bindTexture(N,ft),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<X;zt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(dt+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return ft}let _t={};_t[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),o.setFunc(zs),j(!1),vt(mu),tt(i.CULL_FACE),P(Si);function tt(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function Ct(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function Ut(N,dt){return h[N]!==dt?(i.bindFramebuffer(N,dt),h[N]=dt,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=dt),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function Pt(N,dt){let X=f,K=!1;if(N){X=d.get(dt),X===void 0&&(X=[],d.set(dt,X));let mt=N.textures;if(X.length!==mt.length||X[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,zt=mt.length;ft<zt;ft++)X[ft]=i.COLOR_ATTACHMENT0+ft;X.length=mt.length,K=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,K=!0);K&&i.drawBuffers(X)}function qt(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let J={[Zi]:i.FUNC_ADD,[Tp]:i.FUNC_SUBTRACT,[Cp]:i.FUNC_REVERSE_SUBTRACT};J[Rp]=i.MIN,J[Ip]=i.MAX;let st={[Pp]:i.ZERO,[Lp]:i.ONE,[Dp]:i.SRC_COLOR,[Nc]:i.SRC_ALPHA,[zp]:i.SRC_ALPHA_SATURATE,[Op]:i.DST_COLOR,[Np]:i.DST_ALPHA,[Up]:i.ONE_MINUS_SRC_COLOR,[Fc]:i.ONE_MINUS_SRC_ALPHA,[Bp]:i.ONE_MINUS_DST_COLOR,[Fp]:i.ONE_MINUS_DST_ALPHA,[kp]:i.CONSTANT_COLOR,[Vp]:i.ONE_MINUS_CONSTANT_COLOR,[Hp]:i.CONSTANT_ALPHA,[Gp]:i.ONE_MINUS_CONSTANT_ALPHA};function P(N,dt,X,K,mt,ft,zt,ge,De,ee){if(N===Si){v===!0&&(Ct(i.BLEND),v=!1);return}if(v===!1&&(tt(i.BLEND),v=!0),N!==Ep){if(N!==m||ee!==S){if((p!==Zi||x!==Zi)&&(i.blendEquation(i.FUNC_ADD),p=Zi,x=Zi),ee)switch(N){case bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qi:i.blendFunc(i.ONE,i.ONE);break;case gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,M=null,R=null,w=null,C.set(0,0,0),b=0,m=N,S=ee}return}mt=mt||dt,ft=ft||X,zt=zt||K,(dt!==p||mt!==x)&&(i.blendEquationSeparate(J[dt],J[mt]),p=dt,x=mt),(X!==y||K!==M||ft!==R||zt!==w)&&(i.blendFuncSeparate(st[X],st[K],st[ft],st[zt]),y=X,M=K,R=ft,w=zt),(ge.equals(C)===!1||De!==b)&&(i.blendColor(ge.r,ge.g,ge.b,De),C.copy(ge),b=De),m=N,S=!1}function Et(N,dt){N.side===pn?Ct(i.CULL_FACE):tt(i.CULL_FACE);let X=N.side===Je;dt&&(X=!X),j(X),N.blending===bi&&N.transparent===!1?P(Si):P(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let K=N.stencilWrite;a.setTest(K),K&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Lt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(N){_!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),_=N)}function vt(N){N!==wp?(tt(i.CULL_FACE),N!==E&&(N===mu?i.cullFace(i.BACK):N===Ap?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),E=N}function ct(N){N!==D&&(V&&i.lineWidth(N),D=N)}function Lt(N,dt,X){N?(tt(i.POLYGON_OFFSET_FILL),(L!==dt||F!==X)&&(i.polygonOffset(dt,X),L=dt,F=X)):Ct(i.POLYGON_OFFSET_FILL)}function gt(N){N?tt(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function I(N){N===void 0&&(N=i.TEXTURE0+W-1),et!==N&&(i.activeTexture(N),et=N)}function A(N,dt,X){X===void 0&&(et===null?X=i.TEXTURE0+W-1:X=et);let K=at[X];K===void 0&&(K={type:void 0,texture:void 0},at[X]=K),(K.type!==N||K.texture!==dt)&&(et!==X&&(i.activeTexture(X),et=X),i.bindTexture(N,dt||_t[N]),K.type=N,K.texture=dt)}function k(){let N=at[et];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Xt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Nt(N){$t.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),$t.copy(N))}function Mt(N){$.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),$.copy(N))}function Yt(N,dt){let X=l.get(dt);X===void 0&&(X=new WeakMap,l.set(dt,X));let K=X.get(N);K===void 0&&(K=i.getUniformBlockIndex(dt,N.name),X.set(N,K))}function Gt(N,dt){let K=l.get(dt).get(N);c.get(dt)!==K&&(i.uniformBlockBinding(dt,K,N.__bindingPointIndex),c.set(dt,K))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},et=null,at={},h={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,M=null,x=null,R=null,w=null,C=new It(0,0,0),b=0,S=!1,_=null,E=null,D=null,L=null,F=null,$t.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:Ct,bindFramebuffer:Ut,drawBuffers:Pt,useProgram:qt,setBlending:P,setMaterial:Et,setFlipSided:j,setCullFace:vt,setLineWidth:ct,setPolygonOffset:Lt,setScissorTest:gt,activeTexture:I,bindTexture:A,unbindTexture:k,compressedTexImage2D:Y,compressedTexImage3D:Q,texImage2D:yt,texImage3D:Dt,updateUBOMapping:Yt,uniformBlockBinding:Gt,texStorage2D:Xt,texStorage3D:nt,texSubImage2D:Z,texSubImage3D:St,compressedTexSubImage2D:ut,compressedTexSubImage3D:xt,scissor:Nt,viewport:Mt,reset:se}}function fd(i,t,e,n){let s=e_(n);switch(e){case Od:return i*t;case zd:return i*t;case kd:return i*t*2;case uh:return i*t/s.components*s.byteLength;case dh:return i*t/s.components*s.byteLength;case Vd:return i*t*2/s.components*s.byteLength;case fh:return i*t*2/s.components*s.byteLength;case Bd:return i*t*3/s.components*s.byteLength;case Le:return i*t*4/s.components*s.byteLength;case ph:return i*t*4/s.components*s.byteLength;case Vo:case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Go:case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $c:case Jc:return Math.max(i,16)*Math.max(t,8)/4;case Yc:case Zc:return Math.max(i,8)*Math.max(t,8)/2;case Kc:case Qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xo:case pl:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hd:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xl:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function e_(i){switch(i){case ii:case Ud:return{byteLength:1,components:1};case Pr:case Nd:case ss:return{byteLength:2,components:1};case lh:case hh:return{byteLength:2,components:4};case Nn:case ch:case Dn:return{byteLength:4,components:1};case Fd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function n_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rt,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return f?new OffscreenCanvas(I,A):$o("canvas")}function v(I,A,k){let Y=1,Q=gt(I);if((Q.width>k||Q.height>k)&&(Y=k/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Z=Math.floor(Y*Q.width),St=Math.floor(Y*Q.height);h===void 0&&(h=g(Z,St));let ut=A?g(Z,St):h;return ut.width=Z,ut.height=St,ut.getContext("2d").drawImage(I,0,0,Z,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+St+")."),ut}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,A,k,Y,Q=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Z=A;if(A===i.RED&&(k===i.FLOAT&&(Z=i.R32F),k===i.HALF_FLOAT&&(Z=i.R16F),k===i.UNSIGNED_BYTE&&(Z=i.R8)),A===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.R8UI),k===i.UNSIGNED_SHORT&&(Z=i.R16UI),k===i.UNSIGNED_INT&&(Z=i.R32UI),k===i.BYTE&&(Z=i.R8I),k===i.SHORT&&(Z=i.R16I),k===i.INT&&(Z=i.R32I)),A===i.RG&&(k===i.FLOAT&&(Z=i.RG32F),k===i.HALF_FLOAT&&(Z=i.RG16F),k===i.UNSIGNED_BYTE&&(Z=i.RG8)),A===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RG8UI),k===i.UNSIGNED_SHORT&&(Z=i.RG16UI),k===i.UNSIGNED_INT&&(Z=i.RG32UI),k===i.BYTE&&(Z=i.RG8I),k===i.SHORT&&(Z=i.RG16I),k===i.INT&&(Z=i.RG32I)),A===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),k===i.UNSIGNED_INT&&(Z=i.RGB32UI),k===i.BYTE&&(Z=i.RGB8I),k===i.SHORT&&(Z=i.RGB16I),k===i.INT&&(Z=i.RGB32I)),A===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),k===i.UNSIGNED_INT&&(Z=i.RGBA32UI),k===i.BYTE&&(Z=i.RGBA8I),k===i.SHORT&&(Z=i.RGBA16I),k===i.INT&&(Z=i.RGBA32I)),A===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),A===i.RGBA){let St=Q?xa:Zt.getTransfer(Y);k===i.FLOAT&&(Z=i.RGBA32F),k===i.HALF_FLOAT&&(Z=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Z=St===ne?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(I,A){let k;return I?A===null||A===Nn||A===Gs?k=i.DEPTH24_STENCIL8:A===Dn?k=i.DEPTH32F_STENCIL8:A===Pr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Nn||A===Gs?k=i.DEPTH_COMPONENT24:A===Dn?k=i.DEPTH_COMPONENT32F:A===Pr&&(k=i.DEPTH_COMPONENT16),k}function R(I,A){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==an&&I.minFilter!==ye?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function w(I){let A=I.target;A.removeEventListener("dispose",w),b(A),A.isVideoTexture&&u.delete(A)}function C(I){let A=I.target;A.removeEventListener("dispose",C),_(A)}function b(I){let A=n.get(I);if(A.__webglInit===void 0)return;let k=I.source,Y=d.get(k);if(Y){let Q=Y[A.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(I),Object.keys(Y).length===0&&d.delete(k)}n.remove(I)}function S(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let k=I.source,Y=d.get(k);delete Y[A.__cacheKey],o.memory.textures--}function _(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(A.__webglFramebuffer[Y]))for(let Q=0;Q<A.__webglFramebuffer[Y].length;Q++)i.deleteFramebuffer(A.__webglFramebuffer[Y][Q]);else i.deleteFramebuffer(A.__webglFramebuffer[Y]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Y])}else{if(Array.isArray(A.__webglFramebuffer))for(let Y=0;Y<A.__webglFramebuffer.length;Y++)i.deleteFramebuffer(A.__webglFramebuffer[Y]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Y=0;Y<A.__webglColorRenderbuffer.length;Y++)A.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Y]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let k=I.textures;for(let Y=0,Q=k.length;Y<Q;Y++){let Z=n.get(k[Y]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(k[Y])}n.remove(I)}let E=0;function D(){E=0}function L(){let I=E;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),E+=1,I}function F(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function W(I,A){let k=n.get(I);if(I.isVideoTexture&&ct(I),I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){let Y=I.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,I,A);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+A)}function V(I,A){let k=n.get(I);if(I.version>0&&k.__version!==I.version){$(k,I,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+A)}function q(I,A){let k=n.get(I);if(I.version>0&&k.__version!==I.version){$(k,I,A);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+A)}function z(I,A){let k=n.get(I);if(I.version>0&&k.__version!==I.version){it(k,I,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+A)}let et={[Hs]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[qc]:i.MIRRORED_REPEAT},at={[an]:i.NEAREST,[jp]:i.NEAREST_MIPMAP_NEAREST,[fo]:i.NEAREST_MIPMAP_LINEAR,[ye]:i.LINEAR,[ec]:i.LINEAR_MIPMAP_NEAREST,[mn]:i.LINEAR_MIPMAP_LINEAR},ht={[nm]:i.NEVER,[cm]:i.ALWAYS,[im]:i.LESS,[Vr]:i.LEQUAL,[sm]:i.EQUAL,[am]:i.GEQUAL,[rm]:i.GREATER,[om]:i.NOTEQUAL};function Rt(I,A){if(A.type===Dn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===ye||A.magFilter===ec||A.magFilter===fo||A.magFilter===mn||A.minFilter===ye||A.minFilter===ec||A.minFilter===fo||A.minFilter===mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,et[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,et[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,et[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,at[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,at[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ht[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===an||A.minFilter!==fo&&A.minFilter!==mn||A.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function $t(I,A){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",w));let Y=A.source,Q=d.get(Y);Q===void 0&&(Q={},d.set(Y,Q));let Z=F(A);if(Z!==I.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),Q[Z].usedTimes++;let St=Q[I.__cacheKey];St!==void 0&&(Q[I.__cacheKey].usedTimes--,St.usedTimes===0&&S(A)),I.__cacheKey=Z,I.__webglTexture=Q[Z].texture}return k}function $(I,A,k){let Y=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Y=i.TEXTURE_3D);let Q=$t(I,A),Z=A.source;e.bindTexture(Y,I.__webglTexture,i.TEXTURE0+k);let St=n.get(Z);if(Z.version!==St.__version||Q===!0){e.activeTexture(i.TEXTURE0+k);let ut=Zt.getPrimaries(Zt.workingColorSpace),xt=A.colorSpace===Ln?null:Zt.getPrimaries(A.colorSpace),Xt=A.colorSpace===Ln||ut===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let nt=v(A.image,!1,s.maxTextureSize);nt=Lt(A,nt);let yt=r.convert(A.format,A.colorSpace),Dt=r.convert(A.type),Nt=M(A.internalFormat,yt,Dt,A.colorSpace,A.isVideoTexture);Rt(Y,A);let Mt,Yt=A.mipmaps,Gt=A.isVideoTexture!==!0,se=St.__version===void 0||Q===!0,N=Z.dataReady,dt=R(A,nt);if(A.isDepthTexture)Nt=x(A.format===Ws,A.type),se&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,Nt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Nt,nt.width,nt.height,0,yt,Dt,null));else if(A.isDataTexture)if(Yt.length>0){Gt&&se&&e.texStorage2D(i.TEXTURE_2D,dt,Nt,Yt[0].width,Yt[0].height);for(let X=0,K=Yt.length;X<K;X++)Mt=Yt[X],Gt?N&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Mt.width,Mt.height,yt,Dt,Mt.data):e.texImage2D(i.TEXTURE_2D,X,Nt,Mt.width,Mt.height,0,yt,Dt,Mt.data);A.generateMipmaps=!1}else Gt?(se&&e.texStorage2D(i.TEXTURE_2D,dt,Nt,nt.width,nt.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,yt,Dt,nt.data)):e.texImage2D(i.TEXTURE_2D,0,Nt,nt.width,nt.height,0,yt,Dt,nt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Gt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Nt,Yt[0].width,Yt[0].height,nt.depth);for(let X=0,K=Yt.length;X<K;X++)if(Mt=Yt[X],A.format!==Le)if(yt!==null)if(Gt){if(N)if(A.layerUpdates.size>0){let mt=fd(Mt.width,Mt.height,A.format,A.type);for(let ft of A.layerUpdates){let zt=Mt.data.subarray(ft*mt/Mt.data.BYTES_PER_ELEMENT,(ft+1)*mt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,ft,Mt.width,Mt.height,1,yt,zt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Mt.width,Mt.height,nt.depth,yt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Nt,Mt.width,Mt.height,nt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Mt.width,Mt.height,nt.depth,yt,Dt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,Nt,Mt.width,Mt.height,nt.depth,0,yt,Dt,Mt.data)}else{Gt&&se&&e.texStorage2D(i.TEXTURE_2D,dt,Nt,Yt[0].width,Yt[0].height);for(let X=0,K=Yt.length;X<K;X++)Mt=Yt[X],A.format!==Le?yt!==null?Gt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,Mt.width,Mt.height,yt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,X,Nt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?N&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Mt.width,Mt.height,yt,Dt,Mt.data):e.texImage2D(i.TEXTURE_2D,X,Nt,Mt.width,Mt.height,0,yt,Dt,Mt.data)}else if(A.isDataArrayTexture)if(Gt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Nt,nt.width,nt.height,nt.depth),N)if(A.layerUpdates.size>0){let X=fd(nt.width,nt.height,A.format,A.type);for(let K of A.layerUpdates){let mt=nt.data.subarray(K*X/nt.data.BYTES_PER_ELEMENT,(K+1)*X/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,nt.width,nt.height,1,yt,Dt,mt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,yt,Dt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,nt.width,nt.height,nt.depth,0,yt,Dt,nt.data);else if(A.isData3DTexture)Gt?(se&&e.texStorage3D(i.TEXTURE_3D,dt,Nt,nt.width,nt.height,nt.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,yt,Dt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,nt.width,nt.height,nt.depth,0,yt,Dt,nt.data);else if(A.isFramebufferTexture){if(se)if(Gt)e.texStorage2D(i.TEXTURE_2D,dt,Nt,nt.width,nt.height);else{let X=nt.width,K=nt.height;for(let mt=0;mt<dt;mt++)e.texImage2D(i.TEXTURE_2D,mt,Nt,X,K,0,yt,Dt,null),X>>=1,K>>=1}}else if(Yt.length>0){if(Gt&&se){let X=gt(Yt[0]);e.texStorage2D(i.TEXTURE_2D,dt,Nt,X.width,X.height)}for(let X=0,K=Yt.length;X<K;X++)Mt=Yt[X],Gt?N&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,yt,Dt,Mt):e.texImage2D(i.TEXTURE_2D,X,Nt,yt,Dt,Mt);A.generateMipmaps=!1}else if(Gt){if(se){let X=gt(nt);e.texStorage2D(i.TEXTURE_2D,dt,Nt,X.width,X.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,Dt,nt)}else e.texImage2D(i.TEXTURE_2D,0,Nt,yt,Dt,nt);m(A)&&p(Y),St.__version=Z.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function it(I,A,k){if(A.image.length!==6)return;let Y=$t(I,A),Q=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+k);let Z=n.get(Q);if(Q.version!==Z.__version||Y===!0){e.activeTexture(i.TEXTURE0+k);let St=Zt.getPrimaries(Zt.workingColorSpace),ut=A.colorSpace===Ln?null:Zt.getPrimaries(A.colorSpace),xt=A.colorSpace===Ln||St===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Xt=A.isCompressedTexture||A.image[0].isCompressedTexture,nt=A.image[0]&&A.image[0].isDataTexture,yt=[];for(let K=0;K<6;K++)!Xt&&!nt?yt[K]=v(A.image[K],!0,s.maxCubemapSize):yt[K]=nt?A.image[K].image:A.image[K],yt[K]=Lt(A,yt[K]);let Dt=yt[0],Nt=r.convert(A.format,A.colorSpace),Mt=r.convert(A.type),Yt=M(A.internalFormat,Nt,Mt,A.colorSpace),Gt=A.isVideoTexture!==!0,se=Z.__version===void 0||Y===!0,N=Q.dataReady,dt=R(A,Dt);Rt(i.TEXTURE_CUBE_MAP,A);let X;if(Xt){Gt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Yt,Dt.width,Dt.height);for(let K=0;K<6;K++){X=yt[K].mipmaps;for(let mt=0;mt<X.length;mt++){let ft=X[mt];A.format!==Le?Nt!==null?Gt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,0,0,ft.width,ft.height,Nt,ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,Yt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,0,0,ft.width,ft.height,Nt,Mt,ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,Yt,ft.width,ft.height,0,Nt,Mt,ft.data)}}}else{if(X=A.mipmaps,Gt&&se){X.length>0&&dt++;let K=gt(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Yt,K.width,K.height)}for(let K=0;K<6;K++)if(nt){Gt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,yt[K].width,yt[K].height,Nt,Mt,yt[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Yt,yt[K].width,yt[K].height,0,Nt,Mt,yt[K].data);for(let mt=0;mt<X.length;mt++){let zt=X[mt].image[K].image;Gt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,0,0,zt.width,zt.height,Nt,Mt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,Yt,zt.width,zt.height,0,Nt,Mt,zt.data)}}else{Gt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Nt,Mt,yt[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Yt,Nt,Mt,yt[K]);for(let mt=0;mt<X.length;mt++){let ft=X[mt];Gt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,0,0,Nt,Mt,ft.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,Yt,Nt,Mt,ft.image[K])}}}m(A)&&p(i.TEXTURE_CUBE_MAP),Z.__version=Q.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function _t(I,A,k,Y,Q,Z){let St=r.convert(k.format,k.colorSpace),ut=r.convert(k.type),xt=M(k.internalFormat,St,ut,k.colorSpace),Xt=n.get(A),nt=n.get(k);if(nt.__renderTarget=A,!Xt.__hasExternalTextures){let yt=Math.max(1,A.width>>Z),Dt=Math.max(1,A.height>>Z);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,Z,xt,yt,Dt,A.depth,0,St,ut,null):e.texImage2D(Q,Z,xt,yt,Dt,0,St,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),vt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,Q,nt.__webglTexture,0,j(A)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,Q,nt.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(I,A,k){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let Y=A.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,Z=x(A.stencilBuffer,Q),St=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=j(A);vt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,Z,A.width,A.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,Z,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Z,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,I)}else{let Y=A.textures;for(let Q=0;Q<Y.length;Q++){let Z=Y[Q],St=r.convert(Z.format,Z.colorSpace),ut=r.convert(Z.type),xt=M(Z.internalFormat,St,ut,Z.colorSpace),Xt=j(A);k&&vt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,xt,A.width,A.height):vt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt,xt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,xt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(A.depthTexture);Y.__renderTarget=A,(!Y.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),W(A.depthTexture,0);let Q=Y.__webglTexture,Z=j(A);if(A.depthTexture.format===Fs)vt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(A.depthTexture.format===Ws)vt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ut(I){let A=n.get(I),k=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let Y=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Y){let Q=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),A.__depthDisposeCallback=Q}A.__boundDepthTexture=Y}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Ct(A.__webglFramebuffer,I)}else if(k){A.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Y]),A.__webglDepthbuffer[Y]===void 0)A.__webglDepthbuffer[Y]=i.createRenderbuffer(),tt(A.__webglDepthbuffer[Y],I,!1);else{let Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),tt(A.__webglDepthbuffer,I,!1);else{let Y=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,Q)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(I,A,k){let Y=n.get(I);A!==void 0&&_t(Y.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ut(I)}function qt(I){let A=I.texture,k=n.get(I),Y=n.get(A);I.addEventListener("dispose",C);let Q=I.textures,Z=I.isWebGLCubeRenderTarget===!0,St=Q.length>1;if(St||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=A.version,o.memory.textures++),Z){k.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer[ut]=[];for(let xt=0;xt<A.mipmaps.length;xt++)k.__webglFramebuffer[ut][xt]=i.createFramebuffer()}else k.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer=[];for(let ut=0;ut<A.mipmaps.length;ut++)k.__webglFramebuffer[ut]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(St)for(let ut=0,xt=Q.length;ut<xt;ut++){let Xt=n.get(Q[ut]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&vt(I)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ut=0;ut<Q.length;ut++){let xt=Q[ut];k.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ut]);let Xt=r.convert(xt.format,xt.colorSpace),nt=r.convert(xt.type),yt=M(xt.internalFormat,Xt,nt,xt.colorSpace,I.isXRRenderTarget===!0),Dt=j(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,yt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,k.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(k.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,A);for(let ut=0;ut<6;ut++)if(A.mipmaps&&A.mipmaps.length>0)for(let xt=0;xt<A.mipmaps.length;xt++)_t(k.__webglFramebuffer[ut][xt],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,xt);else _t(k.__webglFramebuffer[ut],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(A)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ut=0,xt=Q.length;ut<xt;ut++){let Xt=Q[ut],nt=n.get(Xt);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),Rt(i.TEXTURE_2D,Xt),_t(k.__webglFramebuffer,I,Xt,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),m(Xt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ut=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,Y.__webglTexture),Rt(ut,A),A.mipmaps&&A.mipmaps.length>0)for(let xt=0;xt<A.mipmaps.length;xt++)_t(k.__webglFramebuffer[xt],I,A,i.COLOR_ATTACHMENT0,ut,xt);else _t(k.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,ut,0);m(A)&&p(ut),e.unbindTexture()}I.depthBuffer&&Ut(I)}function J(I){let A=I.textures;for(let k=0,Y=A.length;k<Y;k++){let Q=A[k];if(m(Q)){let Z=y(I),St=n.get(Q).__webglTexture;e.bindTexture(Z,St),p(Z),e.unbindTexture()}}}let st=[],P=[];function Et(I){if(I.samples>0){if(vt(I)===!1){let A=I.textures,k=I.width,Y=I.height,Q=i.COLOR_BUFFER_BIT,Z=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(I),ut=A.length>1;if(ut)for(let xt=0;xt<A.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let xt=0;xt<A.length;xt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);let Xt=n.get(A[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xt,0)}i.blitFramebuffer(0,0,k,Y,0,0,k,Y,Q,i.NEAREST),c===!0&&(st.length=0,P.length=0,st.push(i.COLOR_ATTACHMENT0+xt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(st.push(Z),P.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let xt=0;xt<A.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);let Xt=n.get(A[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function j(I){return Math.min(s.maxSamples,I.samples)}function vt(I){let A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ct(I){let A=o.render.frame;u.get(I)!==A&&(u.set(I,A),I.update())}function Lt(I,A){let k=I.colorSpace,Y=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==Qs&&k!==Ln&&(Zt.getTransfer(k)===ne?(Y!==Le||Q!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),A}function gt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=D,this.setTexture2D=W,this.setTexture2DArray=V,this.setTexture3D=q,this.setTextureCube=z,this.rebindTextures=Pt,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=vt}function i_(i,t){function e(n,s=Ln){let r,o=Zt.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===lh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ud)return i.BYTE;if(n===Nd)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===ch)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===ss)return i.HALF_FLOAT;if(n===Od)return i.ALPHA;if(n===Bd)return i.RGB;if(n===Le)return i.RGBA;if(n===zd)return i.LUMINANCE;if(n===kd)return i.LUMINANCE_ALPHA;if(n===Fs)return i.DEPTH_COMPONENT;if(n===Ws)return i.DEPTH_STENCIL;if(n===uh)return i.RED;if(n===dh)return i.RED_INTEGER;if(n===Vd)return i.RG;if(n===fh)return i.RG_INTEGER;if(n===ph)return i.RGBA_INTEGER;if(n===Vo||n===Ho||n===Go||n===Wo)if(o===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yc||n===$c||n===Zc||n===Jc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kc||n===Qc||n===jc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kc||n===Qc)return o===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jc)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===hl||n===ul||n===dl||n===fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===el)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===il)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ll)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xo||n===pl||n===ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xo)return o===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hd||n===gl||n===xl||n===vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Dl=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ie=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},s_={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(s_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},r_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o_=`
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

}`,Ul=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Be,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new he({vertexShader:r_,fragmentShader:o_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new Xe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nl=class extends Ei{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null,v=new Ul,m=e.getContextAttributes(),p=null,y=null,M=[],x=[],R=new rt,w=null,C=new Oe;C.viewport=new xe;let b=new Oe;b.viewport=new xe;let S=[C,b],_=new Dl,E=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let it=M[$];return it===void 0&&(it=new Cr,M[$]=it),it.getTargetRaySpace()},this.getControllerGrip=function($){let it=M[$];return it===void 0&&(it=new Cr,M[$]=it),it.getGripSpace()},this.getHand=function($){let it=M[$];return it===void 0&&(it=new Cr,M[$]=it),it.getHandSpace()};function L($){let it=x.indexOf($.inputSource);if(it===-1)return;let _t=M[it];_t!==void 0&&(_t.update($.inputSource,$.frame,l||o),_t.dispatchEvent({type:$.type,data:$.inputSource}))}function F(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",W);for(let $=0;$<M.length;$++){let it=x[$];it!==null&&(x[$]=null,M[$].disconnect(it))}E=null,D=null,v.reset(),t.setRenderTarget(p),f=null,d=null,h=null,s=null,y=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",F),s.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){let it={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new gn(f.framebufferWidth,f.framebufferHeight,{format:Le,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let it=null,_t=null,tt=null;m.depth&&(tt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=m.stencil?Ws:Fs,_t=m.stencil?Gs:Nn);let Ct={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};h=new XRWebGLBinding(s,e),d=h.createProjectionLayer(Ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new gn(d.textureWidth,d.textureHeight,{format:Le,type:ii,depthTexture:new ts(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W($){for(let it=0;it<$.removed.length;it++){let _t=$.removed[it],tt=x.indexOf(_t);tt>=0&&(x[tt]=null,M[tt].disconnect(_t))}for(let it=0;it<$.added.length;it++){let _t=$.added[it],tt=x.indexOf(_t);if(tt===-1){for(let Ut=0;Ut<M.length;Ut++)if(Ut>=x.length){x.push(_t),tt=Ut;break}else if(x[Ut]===null){x[Ut]=_t,tt=Ut;break}if(tt===-1)break}let Ct=M[tt];Ct&&Ct.connect(_t)}}let V=new U,q=new U;function z($,it,_t){V.setFromMatrixPosition(it.matrixWorld),q.setFromMatrixPosition(_t.matrixWorld);let tt=V.distanceTo(q),Ct=it.projectionMatrix.elements,Ut=_t.projectionMatrix.elements,Pt=Ct[14]/(Ct[10]-1),qt=Ct[14]/(Ct[10]+1),J=(Ct[9]+1)/Ct[5],st=(Ct[9]-1)/Ct[5],P=(Ct[8]-1)/Ct[0],Et=(Ut[8]+1)/Ut[0],j=Pt*P,vt=Pt*Et,ct=tt/(-P+Et),Lt=ct*-P;if(it.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Lt),$.translateZ(ct),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ct[10]===-1)$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let gt=Pt+ct,I=qt+ct,A=j-Lt,k=vt+(tt-Lt),Y=J*qt/I*gt,Q=st*qt/I*gt;$.projectionMatrix.makePerspective(A,k,Y,Q,gt,I),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function et($,it){it===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(it.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let it=$.near,_t=$.far;v.texture!==null&&(v.depthNear>0&&(it=v.depthNear),v.depthFar>0&&(_t=v.depthFar)),_.near=b.near=C.near=it,_.far=b.far=C.far=_t,(E!==_.near||D!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),E=_.near,D=_.far),C.layers.mask=$.layers.mask|2,b.layers.mask=$.layers.mask|4,_.layers.mask=C.layers.mask|b.layers.mask;let tt=$.parent,Ct=_.cameras;et(_,tt);for(let Ut=0;Ut<Ct.length;Ut++)et(Ct[Ut],tt);Ct.length===2?z(_,C,b):_.projectionMatrix.copy(C.projectionMatrix),at($,_,tt)};function at($,it,_t){_t===null?$.matrix.copy(it.matrixWorld):($.matrix.copy(_t.matrixWorld),$.matrix.invert(),$.matrix.multiply(it.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=yl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let ht=null;function Rt($,it){if(u=it.getViewerPose(l||o),g=it,u!==null){let _t=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let tt=!1;_t.length!==_.cameras.length&&(_.cameras.length=0,tt=!0);for(let Ut=0;Ut<_t.length;Ut++){let Pt=_t[Ut],qt=null;if(f!==null)qt=f.getViewport(Pt);else{let st=h.getViewSubImage(d,Pt);qt=st.viewport,Ut===0&&(t.setRenderTargetTextures(y,st.colorTexture,d.ignoreDepthValues?void 0:st.depthStencilTexture),t.setRenderTarget(y))}let J=S[Ut];J===void 0&&(J=new Oe,J.layers.enable(Ut),J.viewport=new xe,S[Ut]=J),J.matrix.fromArray(Pt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Pt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(qt.x,qt.y,qt.width,qt.height),Ut===0&&(_.matrix.copy(J.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),tt===!0&&_.cameras.push(J)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){let Ut=h.getDepthInformation(_t[0]);Ut&&Ut.isValid&&Ut.texture&&v.init(t,Ut,s.renderState)}}for(let _t=0;_t<M.length;_t++){let tt=x[_t],Ct=M[_t];tt!==null&&Ct!==void 0&&Ct.update(tt,it,l||o)}ht&&ht($,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}let $t=new $d;$t.setAnimationLoop(Rt),this.setAnimationLoop=function($){ht=$},this.dispose=function(){}}},Yi=new xn,a_=new Jt;function c_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Yd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),M=y.envMap,x=y.envMapRotation;M&&(m.envMap.value=M,Yi.copy(x),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),m.envMapRotation.value.setFromMatrix4(a_.makeRotationFromEuler(Yi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function l_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){let x=M.program;n.uniformBlockBinding(y,x)}function l(y,M){let x=s[y.id];x===void 0&&(g(y),x=u(y),s[y.id]=x,y.addEventListener("dispose",m));let R=M.program;n.updateUBOMapping(y,R);let w=t.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function u(y){let M=h();y.__bindingPointIndex=M;let x=i.createBuffer(),R=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,R,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let M=s[y.id],x=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,C=x.length;w<C;w++){let b=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,_=b.length;S<_;S++){let E=b[S];if(f(E,w,S,R)===!0){let D=E.__offset,L=Array.isArray(E.value)?E.value:[E.value],F=0;for(let W=0;W<L.length;W++){let V=L[W],q=v(V);typeof V=="number"||typeof V=="boolean"?(E.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,D+F,E.__data)):V.isMatrix3?(E.__data[0]=V.elements[0],E.__data[1]=V.elements[1],E.__data[2]=V.elements[2],E.__data[3]=0,E.__data[4]=V.elements[3],E.__data[5]=V.elements[4],E.__data[6]=V.elements[5],E.__data[7]=0,E.__data[8]=V.elements[6],E.__data[9]=V.elements[7],E.__data[10]=V.elements[8],E.__data[11]=0):(V.toArray(E.__data,F),F+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,M,x,R){let w=y.value,C=M+"_"+x;if(R[C]===void 0)return typeof w=="number"||typeof w=="boolean"?R[C]=w:R[C]=w.clone(),!0;{let b=R[C];if(typeof w=="number"||typeof w=="boolean"){if(b!==w)return R[C]=w,!0}else if(b.equals(w)===!1)return b.copy(w),!0}return!1}function g(y){let M=y.uniforms,x=0,R=16;for(let C=0,b=M.length;C<b;C++){let S=Array.isArray(M[C])?M[C]:[M[C]];for(let _=0,E=S.length;_<E;_++){let D=S[_],L=Array.isArray(D.value)?D.value:[D.value];for(let F=0,W=L.length;F<W;F++){let V=L[F],q=v(V),z=x%R,et=z%q.boundary,at=z+et;x+=et,at!==0&&R-at<q.storage&&(x+=R-at),D.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=q.storage}}}let w=x%R;return w>0&&(x+=R-w),y.__size=x,y.__cache={},this}function v(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){let M=y.target;M.removeEventListener("dispose",m);let x=o.indexOf(M.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ia=class{constructor(t={}){let{canvas:e=hm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fe,this.toneMapping=Un,this.toneMappingExposure=1;let x=this,R=!1,w=0,C=0,b=null,S=-1,_=null,E=new xe,D=new xe,L=null,F=new It(0),W=0,V=e.width,q=e.height,z=1,et=null,at=null,ht=new xe(0,0,V,q),Rt=new xe(0,0,V,q),$t=!1,$=new ji,it=!1,_t=!1,tt=new Jt,Ct=new Jt,Ut=new U,Pt=new xe,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function st(){return b===null?z:1}let P=n;function Et(T,O){return e.getContext(T,O)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),P===null){let O="webgl2";if(P=Et(O,T),P===null)throw Et(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let j,vt,ct,Lt,gt,I,A,k,Y,Q,Z,St,ut,xt,Xt,nt,yt,Dt,Nt,Mt,Yt,Gt,se,N;function dt(){j=new Ax(P),j.init(),Gt=new i_(P,j),vt=new _x(P,j,t,Gt),ct=new t_(P,j),vt.reverseDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),Lt=new Cx(P),gt=new Vv,I=new n_(P,j,ct,gt,vt,Gt,Lt),A=new Mx(x),k=new wx(x),Y=new Nm(P),se=new xx(P,Y),Q=new Ex(P,Y,Lt,se),Z=new Ix(P,Q,Y,Lt),Nt=new Rx(P,vt,I),nt=new yx(gt),St=new kv(x,A,k,j,vt,se,nt),ut=new c_(x,gt),xt=new Gv,Xt=new Zv(j),Dt=new gx(x,A,k,ct,Z,f,c),yt=new Qv(x,Z,vt),N=new l_(P,Lt,vt,ct),Mt=new vx(P,j,Lt),Yt=new Tx(P,j,Lt),Lt.programs=St.programs,x.capabilities=vt,x.extensions=j,x.properties=gt,x.renderLists=xt,x.shadowMap=yt,x.state=ct,x.info=Lt}dt();let X=new Nl(x,P);this.xr=X,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=j.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=j.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(T){T!==void 0&&(z=T,this.setSize(V,q,!1))},this.getSize=function(T){return T.set(V,q)},this.setSize=function(T,O,H=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,q=O,e.width=Math.floor(T*z),e.height=Math.floor(O*z),H===!0&&(e.style.width=T+"px",e.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(V*z,q*z).floor()},this.setDrawingBufferSize=function(T,O,H){V=T,q=O,z=H,e.width=Math.floor(T*H),e.height=Math.floor(O*H),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(E)},this.getViewport=function(T){return T.copy(ht)},this.setViewport=function(T,O,H,G){T.isVector4?ht.set(T.x,T.y,T.z,T.w):ht.set(T,O,H,G),ct.viewport(E.copy(ht).multiplyScalar(z).round())},this.getScissor=function(T){return T.copy(Rt)},this.setScissor=function(T,O,H,G){T.isVector4?Rt.set(T.x,T.y,T.z,T.w):Rt.set(T,O,H,G),ct.scissor(D.copy(Rt).multiplyScalar(z).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(T){ct.setScissorTest($t=T)},this.setOpaqueSort=function(T){et=T},this.setTransparentSort=function(T){at=T},this.getClearColor=function(T){return T.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(T=!0,O=!0,H=!0){let G=0;if(T){let B=!1;if(b!==null){let ot=b.texture.format;B=ot===ph||ot===fh||ot===dh}if(B){let ot=b.texture.type,pt=ot===ii||ot===Nn||ot===Pr||ot===Gs||ot===lh||ot===hh,bt=Dt.getClearColor(),wt=Dt.getClearAlpha(),Ft=bt.r,kt=bt.g,At=bt.b;pt?(g[0]=Ft,g[1]=kt,g[2]=At,g[3]=wt,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=Ft,v[1]=kt,v[2]=At,v[3]=wt,P.clearBufferiv(P.COLOR,0,v))}else G|=P.COLOR_BUFFER_BIT}O&&(G|=P.DEPTH_BUFFER_BIT),H&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),xt.dispose(),Xt.dispose(),gt.dispose(),A.dispose(),k.dispose(),Z.dispose(),se.dispose(),N.dispose(),St.dispose(),X.dispose(),X.removeEventListener("sessionstart",au),X.removeEventListener("sessionend",cu),Vi.stop()};function K(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let T=Lt.autoReset,O=yt.enabled,H=yt.autoUpdate,G=yt.needsUpdate,B=yt.type;dt(),Lt.autoReset=T,yt.enabled=O,yt.autoUpdate=H,yt.needsUpdate=G,yt.type=B}function ft(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function zt(T){let O=T.target;O.removeEventListener("dispose",zt),ge(O)}function ge(T){De(T),gt.remove(T)}function De(T){let O=gt.get(T).programs;O!==void 0&&(O.forEach(function(H){St.releaseProgram(H)}),T.isShaderMaterial&&St.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,H,G,B,ot){O===null&&(O=qt);let pt=B.isMesh&&B.matrixWorld.determinant()<0,bt=yp(T,O,H,G,B);ct.setMaterial(G,pt);let wt=H.index,Ft=1;if(G.wireframe===!0){if(wt=Q.getWireframeAttribute(H),wt===void 0)return;Ft=2}let kt=H.drawRange,At=H.attributes.position,Kt=kt.start*Ft,re=(kt.start+kt.count)*Ft;ot!==null&&(Kt=Math.max(Kt,ot.start*Ft),re=Math.min(re,(ot.start+ot.count)*Ft)),wt!==null?(Kt=Math.max(Kt,0),re=Math.min(re,wt.count)):At!=null&&(Kt=Math.max(Kt,0),re=Math.min(re,At.count));let ce=re-Kt;if(ce<0||ce===1/0)return;se.setup(B,G,bt,H,wt);let $e,Qt=Mt;if(wt!==null&&($e=Y.get(wt),Qt=Yt,Qt.setIndex($e)),B.isMesh)G.wireframe===!0?(ct.setLineWidth(G.wireframeLinewidth*st()),Qt.setMode(P.LINES)):Qt.setMode(P.TRIANGLES);else if(B.isLine){let Tt=G.linewidth;Tt===void 0&&(Tt=1),ct.setLineWidth(Tt*st()),B.isLineSegments?Qt.setMode(P.LINES):B.isLineLoop?Qt.setMode(P.LINE_LOOP):Qt.setMode(P.LINE_STRIP)}else B.isPoints?Qt.setMode(P.POINTS):B.isSprite&&Qt.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Qt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))Qt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Tt=B._multiDrawStarts,Xn=B._multiDrawCounts,jt=B._multiDrawCount,Mn=wt?Y.get(wt).bytesPerElement:1,vs=gt.get(G).currentProgram.getUniforms();for(let sn=0;sn<jt;sn++)vs.setValue(P,"_gl_DrawID",sn),Qt.render(Tt[sn]/Mn,Xn[sn])}else if(B.isInstancedMesh)Qt.renderInstances(Kt,ce,B.count);else if(H.isInstancedBufferGeometry){let Tt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Xn=Math.min(H.instanceCount,Tt);Qt.renderInstances(Kt,ce,Xn)}else Qt.render(Kt,ce)};function ee(T,O,H){T.transparent===!0&&T.side===pn&&T.forceSinglePass===!1?(T.side=Je,T.needsUpdate=!0,uo(T,O,H),T.side=Ai,T.needsUpdate=!0,uo(T,O,H),T.side=pn):uo(T,O,H)}this.compile=function(T,O,H=null){H===null&&(H=T),p=Xt.get(H),p.init(O),M.push(p),H.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),T!==H&&T.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let G=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ot=B.material;if(ot)if(Array.isArray(ot))for(let pt=0;pt<ot.length;pt++){let bt=ot[pt];ee(bt,H,B),G.add(bt)}else ee(ot,H,B),G.add(ot)}),M.pop(),p=null,G},this.compileAsync=function(T,O,H=null){let G=this.compile(T,O,H);return new Promise(B=>{function ot(){if(G.forEach(function(pt){gt.get(pt).currentProgram.isReady()&&G.delete(pt)}),G.size===0){B(T);return}setTimeout(ot,10)}j.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let yn=null;function Wn(T){yn&&yn(T)}function au(){Vi.stop()}function cu(){Vi.start()}let Vi=new $d;Vi.setAnimationLoop(Wn),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(T){yn=T,X.setAnimationLoop(T),T===null?Vi.stop():Vi.start()},X.addEventListener("sessionstart",au),X.addEventListener("sessionend",cu),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(O),O=X.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,O,b),p=Xt.get(T,M.length),p.init(O),M.push(p),Ct.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),$.setFromProjectionMatrix(Ct),_t=this.localClippingEnabled,it=nt.init(this.clippingPlanes,_t),m=xt.get(T,y.length),m.init(),y.push(m),X.enabled===!0&&X.isPresenting===!0){let ot=x.xr.getDepthSensingMesh();ot!==null&&ja(ot,O,-1/0,x.sortObjects)}ja(T,O,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(et,at),J=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,J&&Dt.addToRenderList(m,T),this.info.render.frame++,it===!0&&nt.beginShadows();let H=p.state.shadowsArray;yt.render(H,T,O),it===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){let ot=O.cameras;if(B.length>0)for(let pt=0,bt=ot.length;pt<bt;pt++){let wt=ot[pt];hu(G,B,T,wt)}J&&Dt.render(T);for(let pt=0,bt=ot.length;pt<bt;pt++){let wt=ot[pt];lu(m,T,wt,wt.viewport)}}else B.length>0&&hu(G,B,T,O),J&&Dt.render(T),lu(m,T,O);b!==null&&(I.updateMultisampleRenderTarget(b),I.updateRenderTargetMipmap(b)),T.isScene===!0&&T.onAfterRender(x,T,O),se.resetDefaultState(),S=-1,_=null,M.pop(),M.length>0?(p=M[M.length-1],it===!0&&nt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ja(T,O,H,G){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)H=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||$.intersectsSprite(T)){G&&Pt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ct);let pt=Z.update(T),bt=T.material;bt.visible&&m.push(T,pt,bt,H,Pt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||$.intersectsObject(T))){let pt=Z.update(T),bt=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Pt.copy(T.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Pt.copy(pt.boundingSphere.center)),Pt.applyMatrix4(T.matrixWorld).applyMatrix4(Ct)),Array.isArray(bt)){let wt=pt.groups;for(let Ft=0,kt=wt.length;Ft<kt;Ft++){let At=wt[Ft],Kt=bt[At.materialIndex];Kt&&Kt.visible&&m.push(T,pt,Kt,H,Pt.z,At)}}else bt.visible&&m.push(T,pt,bt,H,Pt.z,null)}}let ot=T.children;for(let pt=0,bt=ot.length;pt<bt;pt++)ja(ot[pt],O,H,G)}function lu(T,O,H,G){let B=T.opaque,ot=T.transmissive,pt=T.transparent;p.setupLightsView(H),it===!0&&nt.setGlobalState(x.clippingPlanes,H),G&&ct.viewport(E.copy(G)),B.length>0&&ho(B,O,H),ot.length>0&&ho(ot,O,H),pt.length>0&&ho(pt,O,H),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function hu(T,O,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new gn(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?ss:ii,minFilter:mn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));let ot=p.state.transmissionRenderTarget[G.id],pt=G.viewport||E;ot.setSize(pt.z,pt.w);let bt=x.getRenderTarget();x.setRenderTarget(ot),x.getClearColor(F),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),J&&Dt.render(H);let wt=x.toneMapping;x.toneMapping=Un;let Ft=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),it===!0&&nt.setGlobalState(x.clippingPlanes,G),ho(T,H,G),I.updateMultisampleRenderTarget(ot),I.updateRenderTargetMipmap(ot),j.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let At=0,Kt=O.length;At<Kt;At++){let re=O[At],ce=re.object,$e=re.geometry,Qt=re.material,Tt=re.group;if(Qt.side===pn&&ce.layers.test(G.layers)){let Xn=Qt.side;Qt.side=Je,Qt.needsUpdate=!0,uu(ce,H,G,$e,Qt,Tt),Qt.side=Xn,Qt.needsUpdate=!0,kt=!0}}kt===!0&&(I.updateMultisampleRenderTarget(ot),I.updateRenderTargetMipmap(ot))}x.setRenderTarget(bt),x.setClearColor(F,W),Ft!==void 0&&(G.viewport=Ft),x.toneMapping=wt}function ho(T,O,H){let G=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ot=T.length;B<ot;B++){let pt=T[B],bt=pt.object,wt=pt.geometry,Ft=G===null?pt.material:G,kt=pt.group;bt.layers.test(H.layers)&&uu(bt,O,H,wt,Ft,kt)}}function uu(T,O,H,G,B,ot){T.onBeforeRender(x,O,H,G,B,ot),T.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(x,O,H,G,T,ot),B.transparent===!0&&B.side===pn&&B.forceSinglePass===!1?(B.side=Je,B.needsUpdate=!0,x.renderBufferDirect(H,O,G,B,T,ot),B.side=Ai,B.needsUpdate=!0,x.renderBufferDirect(H,O,G,B,T,ot),B.side=pn):x.renderBufferDirect(H,O,G,B,T,ot),T.onAfterRender(x,O,H,G,B,ot)}function uo(T,O,H){O.isScene!==!0&&(O=qt);let G=gt.get(T),B=p.state.lights,ot=p.state.shadowsArray,pt=B.state.version,bt=St.getParameters(T,B.state,ot,O,H),wt=St.getProgramCacheKey(bt),Ft=G.programs;G.environment=T.isMeshStandardMaterial?O.environment:null,G.fog=O.fog,G.envMap=(T.isMeshStandardMaterial?k:A).get(T.envMap||G.environment),G.envMapRotation=G.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ft===void 0&&(T.addEventListener("dispose",zt),Ft=new Map,G.programs=Ft);let kt=Ft.get(wt);if(kt!==void 0){if(G.currentProgram===kt&&G.lightsStateVersion===pt)return fu(T,bt),kt}else bt.uniforms=St.getUniforms(T),T.onBeforeCompile(bt,x),kt=St.acquireProgram(bt,wt),Ft.set(wt,kt),G.uniforms=bt.uniforms;let At=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(At.clippingPlanes=nt.uniform),fu(T,bt),G.needsLights=Sp(T),G.lightsStateVersion=pt,G.needsLights&&(At.ambientLightColor.value=B.state.ambient,At.lightProbe.value=B.state.probe,At.directionalLights.value=B.state.directional,At.directionalLightShadows.value=B.state.directionalShadow,At.spotLights.value=B.state.spot,At.spotLightShadows.value=B.state.spotShadow,At.rectAreaLights.value=B.state.rectArea,At.ltc_1.value=B.state.rectAreaLTC1,At.ltc_2.value=B.state.rectAreaLTC2,At.pointLights.value=B.state.point,At.pointLightShadows.value=B.state.pointShadow,At.hemisphereLights.value=B.state.hemi,At.directionalShadowMap.value=B.state.directionalShadowMap,At.directionalShadowMatrix.value=B.state.directionalShadowMatrix,At.spotShadowMap.value=B.state.spotShadowMap,At.spotLightMatrix.value=B.state.spotLightMatrix,At.spotLightMap.value=B.state.spotLightMap,At.pointShadowMap.value=B.state.pointShadowMap,At.pointShadowMatrix.value=B.state.pointShadowMatrix),G.currentProgram=kt,G.uniformsList=null,kt}function du(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Bs.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function fu(T,O){let H=gt.get(T);H.outputColorSpace=O.outputColorSpace,H.batching=O.batching,H.batchingColor=O.batchingColor,H.instancing=O.instancing,H.instancingColor=O.instancingColor,H.instancingMorph=O.instancingMorph,H.skinning=O.skinning,H.morphTargets=O.morphTargets,H.morphNormals=O.morphNormals,H.morphColors=O.morphColors,H.morphTargetsCount=O.morphTargetsCount,H.numClippingPlanes=O.numClippingPlanes,H.numIntersection=O.numClipIntersection,H.vertexAlphas=O.vertexAlphas,H.vertexTangents=O.vertexTangents,H.toneMapping=O.toneMapping}function yp(T,O,H,G,B){O.isScene!==!0&&(O=qt),I.resetTextureUnits();let ot=O.fog,pt=G.isMeshStandardMaterial?O.environment:null,bt=b===null?x.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Qs,wt=(G.isMeshStandardMaterial?k:A).get(G.envMap||pt),Ft=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,kt=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),At=!!H.morphAttributes.position,Kt=!!H.morphAttributes.normal,re=!!H.morphAttributes.color,ce=Un;G.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(ce=x.toneMapping);let $e=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Qt=$e!==void 0?$e.length:0,Tt=gt.get(G),Xn=p.state.lights;if(it===!0&&(_t===!0||T!==_)){let dn=T===_&&G.id===S;nt.setState(G,T,dn)}let jt=!1;G.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==Xn.state.version||Tt.outputColorSpace!==bt||B.isBatchedMesh&&Tt.batching===!1||!B.isBatchedMesh&&Tt.batching===!0||B.isBatchedMesh&&Tt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Tt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Tt.instancing===!1||!B.isInstancedMesh&&Tt.instancing===!0||B.isSkinnedMesh&&Tt.skinning===!1||!B.isSkinnedMesh&&Tt.skinning===!0||B.isInstancedMesh&&Tt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Tt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Tt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Tt.instancingMorph===!1&&B.morphTexture!==null||Tt.envMap!==wt||G.fog===!0&&Tt.fog!==ot||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==nt.numPlanes||Tt.numIntersection!==nt.numIntersection)||Tt.vertexAlphas!==Ft||Tt.vertexTangents!==kt||Tt.morphTargets!==At||Tt.morphNormals!==Kt||Tt.morphColors!==re||Tt.toneMapping!==ce||Tt.morphTargetsCount!==Qt)&&(jt=!0):(jt=!0,Tt.__version=G.version);let Mn=Tt.currentProgram;jt===!0&&(Mn=uo(G,O,B));let vs=!1,sn=!1,xr=!1,le=Mn.getUniforms(),In=Tt.uniforms;if(ct.useProgram(Mn.program)&&(vs=!0,sn=!0,xr=!0),G.id!==S&&(S=G.id,sn=!0),vs||_!==T){ct.buffers.depth.getReversed()?(tt.copy(T.projectionMatrix),dm(tt),fm(tt),le.setValue(P,"projectionMatrix",tt)):le.setValue(P,"projectionMatrix",T.projectionMatrix),le.setValue(P,"viewMatrix",T.matrixWorldInverse);let pi=le.map.cameraPosition;pi!==void 0&&pi.setValue(P,Ut.setFromMatrixPosition(T.matrixWorld)),vt.logarithmicDepthBuffer&&le.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&le.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),_!==T&&(_=T,sn=!0,xr=!0)}if(B.isSkinnedMesh){le.setOptional(P,B,"bindMatrix"),le.setOptional(P,B,"bindMatrixInverse");let dn=B.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),le.setValue(P,"boneTexture",dn.boneTexture,I))}B.isBatchedMesh&&(le.setOptional(P,B,"batchingTexture"),le.setValue(P,"batchingTexture",B._matricesTexture,I),le.setOptional(P,B,"batchingIdTexture"),le.setValue(P,"batchingIdTexture",B._indirectTexture,I),le.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&le.setValue(P,"batchingColorTexture",B._colorsTexture,I));let vr=H.morphAttributes;if((vr.position!==void 0||vr.normal!==void 0||vr.color!==void 0)&&Nt.update(B,H,Mn),(sn||Tt.receiveShadow!==B.receiveShadow)&&(Tt.receiveShadow=B.receiveShadow,le.setValue(P,"receiveShadow",B.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(In.envMap.value=wt,In.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&O.environment!==null&&(In.envMapIntensity.value=O.environmentIntensity),sn&&(le.setValue(P,"toneMappingExposure",x.toneMappingExposure),Tt.needsLights&&Mp(In,xr),ot&&G.fog===!0&&ut.refreshFogUniforms(In,ot),ut.refreshMaterialUniforms(In,G,z,q,p.state.transmissionRenderTarget[T.id]),Bs.upload(P,du(Tt),In,I)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Bs.upload(P,du(Tt),In,I),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&le.setValue(P,"center",B.center),le.setValue(P,"modelViewMatrix",B.modelViewMatrix),le.setValue(P,"normalMatrix",B.normalMatrix),le.setValue(P,"modelMatrix",B.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let dn=G.uniformsGroups;for(let pi=0,mi=dn.length;pi<mi;pi++){let pu=dn[pi];N.update(pu,Mn),N.bind(pu,Mn)}}return Mn}function Mp(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Sp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(T,O,H){gt.get(T.texture).__webglTexture=O,gt.get(T.depthTexture).__webglTexture=H;let G=gt.get(T);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||j.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,O){let H=gt.get(T);H.__webglFramebuffer=O,H.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,H=0){b=T,w=O,C=H;let G=!0,B=null,ot=!1,pt=!1;if(T){let wt=gt.get(T);if(wt.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(P.FRAMEBUFFER,null),G=!1;else if(wt.__webglFramebuffer===void 0)I.setupRenderTarget(T);else if(wt.__hasExternalTextures)I.rebindTextures(T,gt.get(T.texture).__webglTexture,gt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let At=T.depthTexture;if(wt.__boundDepthTexture!==At){if(At!==null&&gt.has(At)&&(T.width!==At.image.width||T.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(T)}}let Ft=T.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(pt=!0);let kt=gt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(kt[O])?B=kt[O][H]:B=kt[O],ot=!0):T.samples>0&&I.useMultisampledRTT(T)===!1?B=gt.get(T).__webglMultisampledFramebuffer:Array.isArray(kt)?B=kt[H]:B=kt,E.copy(T.viewport),D.copy(T.scissor),L=T.scissorTest}else E.copy(ht).multiplyScalar(z).floor(),D.copy(Rt).multiplyScalar(z).floor(),L=$t;if(ct.bindFramebuffer(P.FRAMEBUFFER,B)&&G&&ct.drawBuffers(T,B),ct.viewport(E),ct.scissor(D),ct.setScissorTest(L),ot){let wt=gt.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,wt.__webglTexture,H)}else if(pt){let wt=gt.get(T.texture),Ft=O||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,wt.__webglTexture,H||0,Ft)}S=-1},this.readRenderTargetPixels=function(T,O,H,G,B,ot,pt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pt!==void 0&&(bt=bt[pt]),bt){ct.bindFramebuffer(P.FRAMEBUFFER,bt);try{let wt=T.texture,Ft=wt.format,kt=wt.type;if(!vt.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!vt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-G&&H>=0&&H<=T.height-B&&P.readPixels(O,H,G,B,Gt.convert(Ft),Gt.convert(kt),ot)}finally{let wt=b!==null?gt.get(b).__webglFramebuffer:null;ct.bindFramebuffer(P.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(T,O,H,G,B,ot,pt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=gt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&pt!==void 0&&(bt=bt[pt]),bt){let wt=T.texture,Ft=wt.format,kt=wt.type;if(!vt.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!vt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=T.width-G&&H>=0&&H<=T.height-B){ct.bindFramebuffer(P.FRAMEBUFFER,bt);let At=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,At),P.bufferData(P.PIXEL_PACK_BUFFER,ot.byteLength,P.STREAM_READ),P.readPixels(O,H,G,B,Gt.convert(Ft),Gt.convert(kt),0);let Kt=b!==null?gt.get(b).__webglFramebuffer:null;ct.bindFramebuffer(P.FRAMEBUFFER,Kt);let re=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await um(P,re,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,At),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ot),P.deleteBuffer(At),P.deleteSync(re),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,O=null,H=0){T.isTexture!==!0&&(Er("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,T=arguments[1]);let G=Math.pow(2,-H),B=Math.floor(T.image.width*G),ot=Math.floor(T.image.height*G),pt=O!==null?O.x:0,bt=O!==null?O.y:0;I.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,pt,bt,B,ot),ct.unbindTexture()},this.copyTextureToTexture=function(T,O,H=null,G=null,B=0){T.isTexture!==!0&&(Er("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1],O=arguments[2],B=arguments[3]||0,H=null);let ot,pt,bt,wt,Ft,kt,At,Kt,re,ce=T.isCompressedTexture?T.mipmaps[B]:T.image;H!==null?(ot=H.max.x-H.min.x,pt=H.max.y-H.min.y,bt=H.isBox3?H.max.z-H.min.z:1,wt=H.min.x,Ft=H.min.y,kt=H.isBox3?H.min.z:0):(ot=ce.width,pt=ce.height,bt=ce.depth||1,wt=0,Ft=0,kt=0),G!==null?(At=G.x,Kt=G.y,re=G.z):(At=0,Kt=0,re=0);let $e=Gt.convert(O.format),Qt=Gt.convert(O.type),Tt;O.isData3DTexture?(I.setTexture3D(O,0),Tt=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(I.setTexture2DArray(O,0),Tt=P.TEXTURE_2D_ARRAY):(I.setTexture2D(O,0),Tt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);let Xn=P.getParameter(P.UNPACK_ROW_LENGTH),jt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Mn=P.getParameter(P.UNPACK_SKIP_PIXELS),vs=P.getParameter(P.UNPACK_SKIP_ROWS),sn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ce.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ce.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,wt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ft),P.pixelStorei(P.UNPACK_SKIP_IMAGES,kt);let xr=T.isDataArrayTexture||T.isData3DTexture,le=O.isDataArrayTexture||O.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let In=gt.get(T),vr=gt.get(O),dn=gt.get(In.__renderTarget),pi=gt.get(vr.__renderTarget);ct.bindFramebuffer(P.READ_FRAMEBUFFER,dn.__webglFramebuffer),ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,pi.__webglFramebuffer);for(let mi=0;mi<bt;mi++)xr&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.get(T).__webglTexture,B,kt+mi),T.isDepthTexture?(le&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.get(O).__webglTexture,B,re+mi),P.blitFramebuffer(wt,Ft,ot,pt,At,Kt,ot,pt,P.DEPTH_BUFFER_BIT,P.NEAREST)):le?P.copyTexSubImage3D(Tt,B,At,Kt,re+mi,wt,Ft,ot,pt):P.copyTexSubImage2D(Tt,B,At,Kt,re+mi,wt,Ft,ot,pt);ct.bindFramebuffer(P.READ_FRAMEBUFFER,null),ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else le?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Tt,B,At,Kt,re,ot,pt,bt,$e,Qt,ce.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(Tt,B,At,Kt,re,ot,pt,bt,$e,ce.data):P.texSubImage3D(Tt,B,At,Kt,re,ot,pt,bt,$e,Qt,ce):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,B,At,Kt,ot,pt,$e,Qt,ce.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,B,At,Kt,ce.width,ce.height,$e,ce.data):P.texSubImage2D(P.TEXTURE_2D,B,At,Kt,ot,pt,$e,Qt,ce);P.pixelStorei(P.UNPACK_ROW_LENGTH,Xn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,jt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Mn),P.pixelStorei(P.UNPACK_SKIP_ROWS,vs),P.pixelStorei(P.UNPACK_SKIP_IMAGES,sn),B===0&&O.generateMipmaps&&P.generateMipmap(Tt),ct.unbindTexture()},this.copyTextureToTexture3D=function(T,O,H=null,G=null,B=0){return T.isTexture!==!0&&(Er("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,T=arguments[2],O=arguments[3],B=arguments[4]||0),Er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,O,H,G,B)},this.initRenderTarget=function(T){gt.get(T).__webglFramebuffer===void 0&&I.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?I.setTextureCube(T,0):T.isData3DTexture?I.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?I.setTexture2DArray(T,0):I.setTexture2D(T,0),ct.unbindTexture()},this.resetState=function(){w=0,C=0,b=null,ct.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var Ys=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ci=class extends Be{constructor(t=null,e=1,n=1,s,r,o,a,c,l=an,u=an,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class extends Wt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ds=new Jt,pd=new Jt,Uo=[],md=new si,h_=new Jt,wr=new Ht,Ar=new cn,$s=class extends Ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ri(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,h_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),md.copy(t.boundingBox).applyMatrix4(Ds),this.boundingBox.union(md)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),Ar.copy(t.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(Ar)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ar.copy(this.boundingSphere),Ar.applyMatrix4(n),t.ray.intersectsSphere(Ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),pd.multiplyMatrices(n,Ds),wr.matrixWorld=pd,wr.raycast(t,Uo);for(let o=0,a=Uo.length;o<a;o++){let c=Uo[o];c.instanceId=r,c.object=this,e.push(c)}Uo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ci(new Float32Array(s*this.count),s,this.count,uh,Dn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Fl=class extends Ti{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gd=new Jt,Ol=new Lr,No=new cn,Fo=new U,xd=class extends ze{constructor(t=new Me,e=new Fl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(s),No.radius+=r,t.ray.intersectsSphere(No)===!1)return;gd.copy(s).invert(),Ol.copy(t.ray).applyMatrix4(gd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,v=f;g<v;g++){let m=l.getX(g);Fo.fromBufferAttribute(h,m),vd(Fo,m,c,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,v=f;g<v;g++)Fo.fromBufferAttribute(h,g),vd(Fo,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function vd(i,t,e,n,s,r,o){let a=Ol.distanceSqToPoint(i);if(a<e){let c=new U;Ol.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var _d=class extends Be{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new rt:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new U,s=[],r=[],o=[],a=new U,c=new Jt;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Re(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Re(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Fr=class extends vn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bl=class extends Fr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Oo=new U,Pc=new xh,Lc=new xh,Dc=new xh,zl=class extends vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Oo.subVectors(s[0],s[1]).add(s[0]),l=Oo);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Oo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Oo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Pc.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,v,m),Lc.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,v,m),Dc.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Lc.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Dc.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(Pc.calc(c),Lc.calc(c),Dc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function yd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function u_(i,t){let e=1-i;return e*e*t}function d_(i,t){return 2*(1-i)*i*t}function f_(i,t){return i*i*t}function Rr(i,t,e,n){return u_(i,t)+d_(i,e)+f_(i,n)}function p_(i,t){let e=1-i;return e*e*e*t}function m_(i,t){let e=1-i;return 3*e*e*i*t}function g_(i,t){return 3*(1-i)*i*i*t}function x_(i,t){return i*i*i*t}function Ir(i,t,e,n,s){return p_(i,t)+m_(i,e)+g_(i,n)+x_(i,s)}var sa=class extends vn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ir(t,s.x,r.x,o.x,a.x),Ir(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},kl=class extends vn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ir(t,s.x,r.x,o.x,a.x),Ir(t,s.y,r.y,o.y,a.y),Ir(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ra=class extends vn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vl=class extends vn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends vn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Rr(t,s.x,r.x,o.x),Rr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hl=class extends vn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Rr(t,s.x,r.x,o.x),Rr(t,s.y,r.y,o.y),Rr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(yd(a,c.x,l.x,u.x,h.x),yd(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},Gl=Object.freeze({__proto__:null,ArcCurve:Bl,CatmullRomCurve3:zl,CubicBezierCurve:sa,CubicBezierCurve3:kl,EllipseCurve:Fr,LineCurve:ra,LineCurve3:Vl,QuadraticBezierCurve:oa,QuadraticBezierCurve3:Hl,SplineCurve:aa}),Wl=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Gl[s.type]().fromJSON(s))}return this}},ca=class extends Wl{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ra(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new oa(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new sa(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new aa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Fr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Md=class i extends Me{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Re(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/e,h=new U,d=new rt,f=new U,g=new U,v=new U,m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let y=0;y<=e;y++){let M=n+y*u*s,x=Math.sin(M),R=Math.cos(M);for(let w=0;w<=t.length-1;w++){h.x=t[w].x*x,h.y=t[w].y,h.z=t[w].x*R,o.push(h.x,h.y,h.z),d.x=y/e,d.y=w/(t.length-1),a.push(d.x,d.y);let C=c[3*w+0]*x,b=c[3*w+1],S=c[3*w+0]*R;l.push(C,b,S)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let x=M+y*t.length,R=x,w=x+t.length,C=x+t.length+1,b=x+1;r.push(R,w,b),r.push(C,b,w)}this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("uv",new oe(a,2)),this.setAttribute("normal",new oe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var la=class i extends Me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new U,u=new rt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=n+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ha=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,v=[],m=n/2,p=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new oe(h,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(f,2));function y(){let x=new U,R=new U,w=0,C=(e-t)/n;for(let b=0;b<=r;b++){let S=[],_=b/r,E=_*(e-t)+t;for(let D=0;D<=s;D++){let L=D/s,F=L*c+a,W=Math.sin(F),V=Math.cos(F);R.x=E*W,R.y=-_*n+m,R.z=E*V,h.push(R.x,R.y,R.z),x.set(W,C,V).normalize(),d.push(x.x,x.y,x.z),f.push(L,1-_),S.push(g++)}v.push(S)}for(let b=0;b<s;b++)for(let S=0;S<r;S++){let _=v[S][b],E=v[S+1][b],D=v[S+1][b+1],L=v[S][b+1];(t>0||S!==0)&&(u.push(_,E,L),w+=3),(e>0||S!==r-1)&&(u.push(E,D,L),w+=3)}l.addGroup(p,w,0),p+=w}function M(x){let R=g,w=new rt,C=new U,b=0,S=x===!0?t:e,_=x===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),g++;let E=g;for(let D=0;D<=s;D++){let F=D/s*c+a,W=Math.cos(F),V=Math.sin(F);C.x=S*V,C.y=m*_,C.z=S*W,h.push(C.x,C.y,C.z),d.push(0,_,0),w.x=W*.5+.5,w.y=V*.5*_+.5,f.push(w.x,w.y),g++}for(let D=0;D<s;D++){let L=R+D,F=E+D;x===!0?u.push(F,F+1,L):u.push(F+1,F,L),b+=3}l.addGroup(p,b,x===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ua=class extends ca{constructor(t){super(t),this.uuid=js(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ca().fromJSON(s))}return this}},v_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=jd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,h,d,f;if(n&&(r=b_(i,t,r,e)),i.length>80*e){a=l=i[0],c=u=i[1];for(let g=e;g<s;g+=e)h=i[g],d=i[g+1],h<a&&(a=h),d<c&&(c=d),h>l&&(l=h),d>u&&(u=d);f=Math.max(l-a,u-c),f=f!==0?32767/f:0}return Or(r,o,e,a,c,f,0),o}};function jd(i,t,e,n,s){let r,o;if(s===U_(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Sd(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Sd(r,i[r],i[r+1],o);return o&&_a(o,o.next)&&(zr(o),o=o.next),o}function es(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(_a(e,e.next)||me(e.prev,e,e.next)===0)){if(zr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Or(i,t,e,n,s,r,o){if(!i)return;!o&&r&&C_(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?y_(i,n,s,r):__(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),zr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=M_(es(i),t,e),Or(i,t,e,n,s,r,2)):o===2&&S_(i,t,e,n,s,r):Or(es(i),t,e,n,s,r,1);break}}}function __(i){let t=i.prev,e=i,n=i.next;if(me(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=s<r?s<o?s:o:r<o?r:o,h=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&Ns(s,a,r,c,o,l,g.x,g.y)&&me(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function y_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(me(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=u<h?u<d?u:d:h<d?h:d,v=a>c?a>l?a:l:c>l?c:l,m=u>h?u>d?u:d:h>d?h:d,p=Xl(f,g,t,e,n),y=Xl(v,m,t,e,n),M=i.prevZ,x=i.nextZ;for(;M&&M.z>=p&&x&&x.z<=y;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Ns(a,u,c,h,l,d,M.x,M.y)&&me(M.prev,M,M.next)>=0||(M=M.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ns(a,u,c,h,l,d,x.x,x.y)&&me(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Ns(a,u,c,h,l,d,M.x,M.y)&&me(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Ns(a,u,c,h,l,d,x.x,x.y)&&me(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function M_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!_a(s,r)&&tf(s,n,n.next,r)&&Br(s,r)&&Br(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),zr(n),zr(n.next),n=i=r),n=n.next}while(n!==i);return es(n)}function S_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&P_(o,a)){let c=ef(o,a);o=es(o,o.next),c=es(c,c.next),Or(o,t,e,n,s,r,0),Or(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function b_(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=jd(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(I_(l));for(s.sort(w_),r=0;r<s.length;r++)e=A_(s[r],e);return e}function w_(i,t){return i.x-t.x}function A_(i,t){let e=E_(i,t);if(!e)return t;let n=ef(e,i);return es(n,n.next),es(e,e.next)}function E_(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,u=1/0,h;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ns(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),Br(e,i)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&T_(s,e)))&&(s=e,u=h)),e=e.next;while(e!==a);return s}function T_(i,t){return me(i.prev,i,t.prev)<0&&me(t.next,i,i.next)<0}function C_(i,t,e,n){let s=i;do s.z===0&&(s.z=Xl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,R_(s)}function R_(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Xl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function I_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ns(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function P_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!L_(i,t)&&(Br(i,t)&&Br(t,i)&&D_(i,t)&&(me(i.prev,i,t.prev)||me(i,t.prev,t))||_a(i,t)&&me(i.prev,i,i.next)>0&&me(t.prev,t,t.next)>0)}function me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function _a(i,t){return i.x===t.x&&i.y===t.y}function tf(i,t,e,n){let s=zo(me(i,t,e)),r=zo(me(i,t,n)),o=zo(me(e,n,i)),a=zo(me(e,n,t));return!!(s!==r&&o!==a||s===0&&Bo(i,e,t)||r===0&&Bo(i,n,t)||o===0&&Bo(e,i,n)||a===0&&Bo(e,t,n))}function Bo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function zo(i){return i>0?1:i<0?-1:0}function L_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&tf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Br(i,t){return me(i.prev,i,i.next)<0?me(i,t,i.next)>=0&&me(i,i.prev,t)>=0:me(i,t,i.prev)<0||me(i,i.next,t)<0}function D_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ef(i,t){let e=new ql(i.i,i.x,i.y),n=new ql(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Sd(i,t,e,n){let s=new ql(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ql(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function U_(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var wi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];bd(t),wd(n,t);let o=t.length;e.forEach(bd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,wd(n,e[c]);let a=v_.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function bd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function wd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ad=class i extends Me{constructor(t=new ua([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new oe(s,3)),this.setAttribute("uv",new oe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:N_,M,x=!1,R,w,C,b;p&&(M=p.getSpacedPoints(u),x=!0,d=!1,R=p.computeFrenetFrames(u,!1),w=new U,C=new U,b=new U),d||(m=0,f=0,g=0,v=0);let S=a.extractPoints(l),_=S.shape,E=S.holes;if(!wi.isClockWise(_)){_=_.reverse();for(let J=0,st=E.length;J<st;J++){let P=E[J];wi.isClockWise(P)&&(E[J]=P.reverse())}}let L=wi.triangulateShape(_,E),F=_;for(let J=0,st=E.length;J<st;J++){let P=E[J];_=_.concat(P)}function W(J,st,P){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(st,P)}let V=_.length,q=L.length;function z(J,st,P){let Et,j,vt,ct=J.x-st.x,Lt=J.y-st.y,gt=P.x-J.x,I=P.y-J.y,A=ct*ct+Lt*Lt,k=ct*I-Lt*gt;if(Math.abs(k)>Number.EPSILON){let Y=Math.sqrt(A),Q=Math.sqrt(gt*gt+I*I),Z=st.x-Lt/Y,St=st.y+ct/Y,ut=P.x-I/Q,xt=P.y+gt/Q,Xt=((ut-Z)*I-(xt-St)*gt)/(ct*I-Lt*gt);Et=Z+ct*Xt-J.x,j=St+Lt*Xt-J.y;let nt=Et*Et+j*j;if(nt<=2)return new rt(Et,j);vt=Math.sqrt(nt/2)}else{let Y=!1;ct>Number.EPSILON?gt>Number.EPSILON&&(Y=!0):ct<-Number.EPSILON?gt<-Number.EPSILON&&(Y=!0):Math.sign(Lt)===Math.sign(I)&&(Y=!0),Y?(Et=-Lt,j=ct,vt=Math.sqrt(A)):(Et=ct,j=Lt,vt=Math.sqrt(A/2))}return new rt(Et/vt,j/vt)}let et=[];for(let J=0,st=F.length,P=st-1,Et=J+1;J<st;J++,P++,Et++)P===st&&(P=0),Et===st&&(Et=0),et[J]=z(F[J],F[P],F[Et]);let at=[],ht,Rt=et.concat();for(let J=0,st=E.length;J<st;J++){let P=E[J];ht=[];for(let Et=0,j=P.length,vt=j-1,ct=Et+1;Et<j;Et++,vt++,ct++)vt===j&&(vt=0),ct===j&&(ct=0),ht[Et]=z(P[Et],P[vt],P[ct]);at.push(ht),Rt=Rt.concat(ht)}for(let J=0;J<m;J++){let st=J/m,P=f*Math.cos(st*Math.PI/2),Et=g*Math.sin(st*Math.PI/2)+v;for(let j=0,vt=F.length;j<vt;j++){let ct=W(F[j],et[j],Et);tt(ct.x,ct.y,-P)}for(let j=0,vt=E.length;j<vt;j++){let ct=E[j];ht=at[j];for(let Lt=0,gt=ct.length;Lt<gt;Lt++){let I=W(ct[Lt],ht[Lt],Et);tt(I.x,I.y,-P)}}}let $t=g+v;for(let J=0;J<V;J++){let st=d?W(_[J],Rt[J],$t):_[J];x?(C.copy(R.normals[0]).multiplyScalar(st.x),w.copy(R.binormals[0]).multiplyScalar(st.y),b.copy(M[0]).add(C).add(w),tt(b.x,b.y,b.z)):tt(st.x,st.y,0)}for(let J=1;J<=u;J++)for(let st=0;st<V;st++){let P=d?W(_[st],Rt[st],$t):_[st];x?(C.copy(R.normals[J]).multiplyScalar(P.x),w.copy(R.binormals[J]).multiplyScalar(P.y),b.copy(M[J]).add(C).add(w),tt(b.x,b.y,b.z)):tt(P.x,P.y,h/u*J)}for(let J=m-1;J>=0;J--){let st=J/m,P=f*Math.cos(st*Math.PI/2),Et=g*Math.sin(st*Math.PI/2)+v;for(let j=0,vt=F.length;j<vt;j++){let ct=W(F[j],et[j],Et);tt(ct.x,ct.y,h+P)}for(let j=0,vt=E.length;j<vt;j++){let ct=E[j];ht=at[j];for(let Lt=0,gt=ct.length;Lt<gt;Lt++){let I=W(ct[Lt],ht[Lt],Et);x?tt(I.x,I.y+M[u-1].y,M[u-1].x+P):tt(I.x,I.y,h+P)}}}$(),it();function $(){let J=s.length/3;if(d){let st=0,P=V*st;for(let Et=0;Et<q;Et++){let j=L[Et];Ct(j[2]+P,j[1]+P,j[0]+P)}st=u+m*2,P=V*st;for(let Et=0;Et<q;Et++){let j=L[Et];Ct(j[0]+P,j[1]+P,j[2]+P)}}else{for(let st=0;st<q;st++){let P=L[st];Ct(P[2],P[1],P[0])}for(let st=0;st<q;st++){let P=L[st];Ct(P[0]+V*u,P[1]+V*u,P[2]+V*u)}}n.addGroup(J,s.length/3-J,0)}function it(){let J=s.length/3,st=0;_t(F,st),st+=F.length;for(let P=0,Et=E.length;P<Et;P++){let j=E[P];_t(j,st),st+=j.length}n.addGroup(J,s.length/3-J,1)}function _t(J,st){let P=J.length;for(;--P>=0;){let Et=P,j=P-1;j<0&&(j=J.length-1);for(let vt=0,ct=u+m*2;vt<ct;vt++){let Lt=V*vt,gt=V*(vt+1),I=st+Et+Lt,A=st+j+Lt,k=st+j+gt,Y=st+Et+gt;Ut(I,A,k,Y)}}}function tt(J,st,P){c.push(J),c.push(st),c.push(P)}function Ct(J,st,P){Pt(J),Pt(st),Pt(P);let Et=s.length/3,j=y.generateTopUV(n,s,Et-3,Et-2,Et-1);qt(j[0]),qt(j[1]),qt(j[2])}function Ut(J,st,P,Et){Pt(J),Pt(st),Pt(Et),Pt(st),Pt(P),Pt(Et);let j=s.length/3,vt=y.generateSideWallUV(n,s,j-6,j-3,j-2,j-1);qt(vt[0]),qt(vt[1]),qt(vt[3]),qt(vt[1]),qt(vt[2]),qt(vt[3])}function Pt(J){s.push(c[J*3+0]),s.push(c[J*3+1]),s.push(c[J*3+2])}function qt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return F_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Gl[s.type]().fromJSON(s)),new i(n,t.options)}},N_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new rt(r,o),new rt(a,c),new rt(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new rt(o,1-c),new rt(l,1-h),new rt(d,1-g),new rt(v,1-p)]:[new rt(a,1-c),new rt(u,1-h),new rt(f,1-g),new rt(m,1-p)]}};function F_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ed=class i extends Me{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=t,d=(e-t)/s,f=new U,g=new rt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,u.push(g.x,g.y)}h+=d}for(let v=0;v<s;v++){let m=v*(n+1);for(let p=0;p<n;p++){let y=p+m,M=y,x=y+n+1,R=y+n+2,w=y+1;a.push(M,x,w),a.push(x,R,w)}}this.setIndex(a),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Td=class i extends Me{constructor(t=new ua([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new oe(s,3)),this.setAttribute("normal",new oe(r,3)),this.setAttribute("uv",new oe(o,2));function l(u){let h=s.length/3,d=u.extractPoints(e),f=d.shape,g=d.holes;wi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];wi.isClockWise(y)===!0&&(g[m]=y.reverse())}let v=wi.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=v.length;m<p;m++){let y=v[m],M=y[0]+h,x=y[1]+h,R=y[2]+h;n.push(M,x,R),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return O_(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function O_(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var da=class extends Ti{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gd,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ko(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function B_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Zs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yl=class extends Zs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vu,endingEnd:vu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _u:r=t,a=2*e-n;break;case yu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case _u:o=t,c=2*n-e;break;case yu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*v+.5*g,x=f*m-f*v;for(let R=0;R!==a;++R)r[R]=p*o[u+R]+y*o[l+R]+M*o[c+R]+x*o[h+R];return r}},$l=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},Zl=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ko(e,this.TimeBufferType),this.values=ko(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ko(t.times,Array),values:ko(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qo:e=this.InterpolantFactoryMethodDiscrete;break;case _l:e=this.InterpolantFactoryMethodLinear;break;case nc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qo;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&B_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===nc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let v=e[h+g];if(v!==e[d+g]||v!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=_l;var ns=class extends An{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=qo;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends An{};Jl.prototype.ValueTypeName="color";var Kl=class extends An{};Kl.prototype.ValueTypeName="number";var Ql=class extends Zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)Fn.slerpFlat(r,0,o,l-a,o,l,c);return r}},fa=class extends An{InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends An{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=qo;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends An{};jl.prototype.ValueTypeName="vector";var th=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},z_=new th,eh=class{constructor(t){this.manager=t!==void 0?t:z_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};eh.DEFAULT_MATERIAL_NAME="__DEFAULT";var pa=class extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Js=class extends pa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Uc=new Jt,Cd=new U,Rd=new U,nh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Cd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cd),Rd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rd),e.updateMatrixWorld(),Uc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Uc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ih=class extends nh{constructor(){super(new ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends pa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new ih}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ks=class extends Me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var vh="\\[\\]\\.:\\/",k_=new RegExp("["+vh+"]","g"),_h="[^"+vh+"]",V_="[^"+vh.replace("\\.","")+"]",H_=/((?:WC+[\/:])*)/.source.replace("WC",_h),G_=/(WCOD+)?/.source.replace("WCOD",V_),W_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),X_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),q_=new RegExp("^"+H_+G_+W_+X_+"$"),Y_=["material","materials","bones","map"],sh=class{constructor(t,e,n){let s=n||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},de=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(k_,"")}static parseTrackName(t){let e=q_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Y_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=sh;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var d1=new Float32Array(1);var Id=new Jt,ma=class{constructor(t,e,n=0,s=1/0){this.ray=new Lr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Id.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Id),this}intersectObject(t,e=!0,n=[]){return rh(t,this,n,e),n.sort(Pd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)rh(t[s],this,n,e);return n.sort(Pd),n}};function Pd(i,t){return i.distance-t.distance}function rh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)rh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ve=class{constructor(t=0,e=8){this.x=t,this.v=0,this.t=t,this.w=e}set(t){return this.x=this.t=t,this.v=0,this}step(t){let e=this.x-this.t,n=this.w,s=this.v+n*e,r=Math.exp(-n*t);return this.x=this.t+(e+s*t)*r,this.v=(this.v-n*s*t)*r,this.x}get still(){return Math.abs(this.x-this.t)<1e-4&&Math.abs(this.v)<.001}},ya=class extends ve{constructor(t,e=12,n=.55){super(t,e),this.z=n}step(t){let{w:e,z:n}=this,s=this.x-this.t,r=e*Math.sqrt(1-n*n),o=Math.exp(-n*e*t),a=Math.cos(r*t),c=Math.sin(r*t),l=(this.v+n*e*s)/r;return this.x=this.t+o*(s*a+l*c),this.v=o*((l*r-n*e*s)*a-(s*r+n*e*l)*c),this.x}},Hr=class extends ve{aim(t){let e=(t-this.x)%(Math.PI*2);e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),this.t=this.x+e}},Ee=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Ke=(i,t,e)=>i+(t-i)*e,Te=(i,t,e)=>{let n=Ee((e-i)/(t-i));return n*n*(3-2*n)},er={inOut:i=>i*i*i*(i*(i*6-15)+10),out:i=>1-Math.pow(1-i,3.2),in:i=>i*i*i,outBack:i=>1+2.2*Math.pow(i-1,3)+1.2*Math.pow(i-1,2),linear:i=>i},p1=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};var On=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,yh=matchMedia("(pointer: coarse)").matches,nf=localStorage.getItem("hd-quality"),Qe={mode:nf||"auto",level:nf==="low"?0:2},ae={renderer:null,top:null,rate:1,w:1,h:1,dpr:1,time:0,scenes:new Set,tweens:new Set,fps:60,frames:[],init(i){let t=this.renderer=new ia({canvas:i,antialias:!yh||devicePixelRatio<2,powerPreference:"high-performance",stencil:!1});t.outputColorSpace=Fe,t.toneMapping=Un,t.autoClear=!1,t.shadowMap.enabled=!0,t.shadowMap.type=oh,t.setClearColor(1685956,1),t.debug.checkShaderErrors=/[?&]check/.test(location.search),this.steps(),this.resize(),addEventListener("resize",()=>{this.steps(),this.resize()});let e=performance.now(),n=r=>{requestAnimationFrame(n);let o=(r-e)/1e3;e=r,this.frame(Math.min(o,1/20)*this.rate,o)};requestAnimationFrame(n);let s=null;document.addEventListener("visibilitychange",()=>{if(e=performance.now(),clearInterval(s),document.hidden){let r=performance.now();s=setInterval(()=>{let o=performance.now(),a=(o-r)/1e3;r=o;for(let c of[...this.tweens])c.step(a)},250)}})},v:0,at:[0,0,0],ripe:[0,0,0],tries:0,get step(){return this.at[this.v]},steps(){let i=devicePixelRatio||1,t=[2,1.75,1.5,1.25].filter(r=>r<=i&&(!yh||r>1.3)),e=t.length?t:[Math.min(i,1)],n=e[e.length-1];this.ladder=[...e.map(r=>[r,2]),[n,1],[Math.max(Math.min(n,1),yh?Math.min(i,1.2):0),0]];let s=this.ladder.length-1;if(Qe.mode==="auto"){try{this.at=JSON.parse(sessionStorage.getItem("hd-steps"))||this.at}catch{}this.at=this.at.map(r=>Math.min(r||0,s)),Qe.level=this.ladder[this.at[0]][1]}else this.at=this.at.fill(Qe.level?0:s)},view(i){if(i===this.v)return;i===1&&this.at[0]&&this.at[1]<=this.at[0]&&Qe.mode==="auto"&&(this.at[1]=Math.min(this.at[0]+1,this.ladder.length-1));let t=this.step;this.v=i,this.ripe[i]&&this.at[i]&&this.tries<3&&(this.at[i]--,this.tries++),this.ripe[i]=0,this.first=null,this.step!==t&&this.swap(),this.settle(.6)},settle(i){this.frames=[],this.calm=Math.max(this.calm||0,this.time+i)},go(i){this.at[this.v]=i;try{sessionStorage.setItem("hd-steps",JSON.stringify(this.at))}catch{}this.swap(),this.settle(.3)},swap(){this.due=()=>{let i=Qe.level;if(this.v<2&&(Qe.level=this.ladder[this.step][1]),this.dpr!==this.ladder[this.step][0]&&this.resize(),i!==Qe.level)for(let t of this.scenes)t.quality?.(Qe.level)}},resize(){this.w=innerWidth,this.h=innerHeight,this.dpr=this.ladder[this.step][0],this.renderer.setDrawingBufferSize(this.w,this.h,this.dpr);for(let i of this.scenes)i.resize?.(this.w,this.h)},frame(i,t){this.due?.(),this.due=null,this.time+=i;for(let r of[...this.tweens])r.step(i);let e=this.renderer,n=[...this.scenes].filter(r=>r.visible!==!1),s=this.top;if(e.clear(),s){for(let r of n)r!==s&&(r.update?.(i,this.time),r.render(e));e.clearDepth(),s.update(i,this.time),s.render(e)}else{for(let r of n)r.update?.(i,this.time);for(let r of n)r.render(e)}this.watch(t)},watch(i){if(document.hidden||i>.25){this.frames=[];return}if(this.time<(this.calm||0)||(this.frames.push(i),this.frames.length<24))return;let t=this.frames.sort((s,r)=>s-r).slice(0,21),e=t.reduce((s,r)=>s+r)/21,n=t.filter(s=>s>1/48).length;if(this.fps=1/e,this.frames=[],!(Qe.mode!=="auto"||this.time<(this.rest||0)))if(e>1/54&&n>4){this.good=0,this.first||=[this.step,e];let s=this.ladder.length-1;if(this.step<s)return this.go(Math.min(s,this.step+(e>1/34?2:1)));e>this.first[1]*.92&&this.first[0]<s&&(this.rest=this.time+45,this.go(this.first[0])),this.first=null}else this.first=null,this.step&&++this.good>24&&(this.good=0,this.ripe[this.v]=1)},add(i){this.settle(1.2),this.scenes.add(i),i.resize?.(this.w,this.h)},remove(i){this.scenes.delete(i)}};function Mh(i,t,{ease:e=er.inOut,delay:n=0}={}){let s,r=new Promise(a=>{s=a}),o={at:-n,over:!1,step(a){if(o.at+=a,o.at<0)return;let c=Ee(o.at/i);t(e(c),c),c>=1&&o.finish(!1)},finish(a=!0){o.over||(o.over=!0,ae.tweens.delete(o),a&&t(1,1),s(!0))},stop(){o.over||(o.over=!0,ae.tweens.delete(o),s(!1))},then:(a,c)=>r.then(a,c)};return On()&&(i=Math.min(i,.18)),ae.tweens.add(o),o}var v1=i=>Mh(Math.max(i,.001),()=>{},{ease:er.linear}),Ma=0,ln=()=>{let i=performance.now();if(document.hidden||i-Ma<8){i-Ma>40&&(Ma=i);return}return new Promise(t=>{let e=()=>{clearTimeout(n),Ma=performance.now(),t()},n=setTimeout(e,120);requestAnimationFrame(e)})};var je=null,os=null,Wr=null,qr=null,as=localStorage.getItem("tavern-sound")!=="0",Xr=Math.min(1,Math.max(0,+(localStorage.getItem("tavern-vol")??.8))),sf=()=>as,rf=()=>Xr;function y1(i){Xr=Math.min(1,Math.max(0,i)),localStorage.setItem("tavern-vol",String(Xr)),os&&(os.gain.value=Xr*1.1)}function M1(){return as=!as,localStorage.setItem("tavern-sound",as?"1":"0"),as}function of(){if(!as)return null;try{if(!je){je=new(window.AudioContext||window.webkitAudioContext);let i=je.createDynamicsCompressor();i.threshold.value=-10,i.knee.value=8,i.ratio.value=6,i.attack.value=.002,i.release.value=.18,os=je.createGain(),os.gain.value=Xr*1.1,os.connect(i).connect(je.destination),Wr=je.createConvolver(),Wr.buffer=$_(je,1.4,2.6);let t=je.createGain();t.gain.value=.32,Wr.connect(t).connect(os),qr=je.createBuffer(1,je.sampleRate*2,je.sampleRate);let e=qr.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1}}catch{return null}return je.state==="suspended"&&je.resume(),je}addEventListener("pointerdown",()=>{as&&of()},{once:!0});function $_(i,t,e){let n=Math.floor(i.sampleRate*t),s=i.createBuffer(2,n,i.sampleRate);for(let r=0;r<2;r++){let o=s.getChannelData(r);for(let a=0;a<n;a++){let c=a/n,l=a<i.sampleRate*.04&&Math.random()<.012?3:1;o[a]=(Math.random()*2-1)*Math.pow(1-c,e)*l}}return s}function ir(i,t,e=.25){if(t.connect(os),e){let n=i.createGain();n.gain.value=e,t.connect(n).connect(Wr)}}function nr(i,t,e,n,s,r=0){i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(n,t+e),r&&i.gain.setValueAtTime(n,t+e+r),i.gain.exponentialRampToValueAtTime(1e-4,t+e+r+s)}function ie(i,t,{dur:e=.1,type:n="bandpass",f:s=1e3,q:r=1,gain:o=.5,a=.001,sweep:c=0,send:l=.2}){let u=i.createBufferSource();u.buffer=qr;let h=i.createBiquadFilter();h.type=n,h.frequency.setValueAtTime(s,t),h.Q.value=r,c&&h.frequency.exponentialRampToValueAtTime(Math.max(30,c),t+a+e);let d=i.createGain();nr(d,t,a,o,e),u.connect(h).connect(d),ir(i,d,l),u.start(t,Math.random()*1.5),u.stop(t+a+e+.05)}function cs(i,t,e,{dur:n=.08,gain:s=.12,send:r=.3}={}){let o=i.createGain();o.gain.value=1,ir(i,o,r),e.forEach((a,c)=>{let l=i.createOscillator();l.type="sine",l.frequency.value=a;let u=i.createGain();nr(u,t,8e-4,s/(1+c*.5),n*(1-c*.12)),l.connect(u).connect(o),l.start(t),l.stop(t+n+.05)})}function _n(i,t,e,n,s,r,o=.2){let a=i.createOscillator();a.type="sine",a.frequency.setValueAtTime(e,t),a.frequency.exponentialRampToValueAtTime(n,t+s);let c=i.createGain();nr(c,t,.002,r,s),a.connect(c),ir(i,c,o),a.start(t),a.stop(t+s+.05)}function Z_(i,t,e,n,s,r="sine",o=0,a=.3){let c=i.createOscillator();c.type=r,c.frequency.setValueAtTime(e,t),o&&c.frequency.exponentialRampToValueAtTime(o,t+n);let l=i.createGain();nr(l,t,.01,s,n),c.connect(l),ir(i,l,a),c.start(t),c.stop(t+n+.05)}function rs(i,t,e,n=1.2,s=.25){let r=i.sampleRate,o=Math.floor(r*n),a=i.createBuffer(1,o,r),c=a.getChannelData(0),l=Math.max(2,Math.round(r/e)),u=new Float32Array(l);for(let v=0;v<l;v++)u[v]=Math.random()*2-1;let h=0;for(let v=0;v<o;v++){let m=v%l,p=u[m],y=.996*.5*(p+h);h=p,u[m]=y,c[v]=p}let d=i.createBufferSource();d.buffer=a;let f=i.createBiquadFilter();f.type="lowpass",f.frequency.value=3200;let g=i.createGain();g.gain.setValueAtTime(s,t),g.gain.exponentialRampToValueAtTime(1e-4,t+n),d.connect(f).connect(g),ir(i,g,.35),d.start(t)}var Gr=null;function J_(i){let t=i.createWaveShaper();if(Gr)return t.curve=Gr,t.oversample="4x",t;let e=2048;Gr=new Float32Array(e);for(let n=0;n<e;n++){let s=n/(e-1)*2-1;Gr[n]=Math.tanh(3.2*s)}return t.curve=Gr,t.oversample="4x",t}var fe=i=>{let t=of();t&&i(t,t.currentTime+.005)};function Sh(i,t,e=1){ie(i,t,{dur:.012,type:"highpass",f:3800,q:.7,gain:.55*e,send:.12}),ie(i,t,{dur:.02,type:"bandpass",f:2300+Math.random()*300,q:6,gain:.35*e,send:.12}),cs(i,t,[3150+Math.random()*120,4870,6420],{dur:.035,gain:.05*e,send:.1})}var S1={pickup:()=>fe((i,t)=>{_n(i,t,180,90,.09,.5,.15),ie(i,t,{dur:.05,type:"bandpass",f:900,q:1.2,gain:.35}),ie(i,t+.03,{dur:.25,type:"bandpass",f:2600,q:.8,gain:.07,a:.05}),cs(i,t+.015,[1870,2930,4410],{dur:.12,gain:.05})}),load:()=>fe((i,t)=>{cs(i,t,[2870,4310,6180],{dur:.18,gain:.08,send:.3}),ie(i,t,{dur:.02,type:"highpass",f:3500,gain:.3,send:.1})}),spin:(i=1.5)=>fe((t,e)=>{let n=0,s=.022,r=0;for(ie(t,e,{dur:i*.8,type:"bandpass",f:1400,q:.9,gain:.05,a:.02,sweep:500,send:.05});n<i;)Sh(t,e+n,Math.max(.45,1-n/i*.5)),n+=s*(1+(Math.random()-.5)*.12),s*=1.085,r++;Sh(t,e+n+.02,1.3),_n(t,e+n+.02,260,140,.05,.25,.1)}),cock:()=>fe((i,t)=>{Sh(i,t,.7),ie(i,t+.09,{dur:.025,type:"highpass",f:2500,q:.8,gain:.9,send:.25}),ie(i,t+.09,{dur:.05,type:"bandpass",f:1750,q:4,gain:.6,send:.25}),cs(i,t+.09,[2210,3530,5260,7010],{dur:.09,gain:.09,send:.25}),_n(i,t+.09,320,160,.04,.3,.1)}),trigger:()=>fe((i,t)=>{ie(i,t,{dur:.06,type:"bandpass",f:1200,q:2,gain:.12,a:.03,send:.05}),ie(i,t+.085,{dur:.01,type:"highpass",f:4200,gain:.3,send:.05})}),click:()=>fe((i,t)=>{ie(i,t,{dur:.018,type:"highpass",f:3e3,gain:1,send:.4}),ie(i,t,{dur:.06,type:"bandpass",f:1450,q:3,gain:.75,send:.4}),cs(i,t,[1630,2710,4090,5880],{dur:.14,gain:.12,send:.4}),_n(i,t,210,95,.07,.55,.2)}),bang:()=>fe((i,t)=>{let e=J_(i),n=i.createGain();n.gain.value=1;let s=i.createGain();s.gain.value=.7,n.connect(e),e.connect(s),ir(i,s,0);let r=i.createGain();r.gain.value=1.3,s.connect(r).connect(Wr);let o=i.createBufferSource();o.buffer=qr;let a=i.createGain();nr(a,t,5e-4,2.2,.012),o.connect(a).connect(n),o.start(t,.3),o.stop(t+.05);let c=i.createBufferSource();c.buffer=qr;let l=i.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(6e3,t),l.frequency.exponentialRampToValueAtTime(380,t+.35),l.Q.value=.5;let u=i.createGain();u.gain.setValueAtTime(1.6,t),u.gain.exponentialRampToValueAtTime(.25,t+.07),u.gain.exponentialRampToValueAtTime(1e-4,t+.55),c.connect(l).connect(u).connect(n),c.start(t,.8),c.stop(t+.6);let h=i.createOscillator();h.type="sine",h.frequency.setValueAtTime(95,t),h.frequency.exponentialRampToValueAtTime(32,t+.35);let d=i.createGain();nr(d,t,.003,1.4,.4),h.connect(d).connect(n),h.start(t),h.stop(t+.5),ie(i,t+.02,{dur:1.6,type:"lowpass",f:900,q:.3,gain:.32,a:.03,sweep:120,send:.6}),ie(i,t+.16,{dur:.5,type:"bandpass",f:600,q:.6,gain:.12,a:.02,send:.8}),Z_(i,t+.15,3950,2.4,.018,"sine",0,0)}),heart:(i=2)=>fe((t,e)=>{for(let n=0;n<i;n++)_n(t,e+n*.62,62,40,.14,.55,.02),_n(t,e+n*.62+.17,55,38,.12,.38,.02)}),phew:()=>fe((i,t)=>{ie(i,t,{dur:.7,type:"bandpass",f:900,q:.8,gain:.12,a:.12,sweep:500,send:.15}),[392,494,587].forEach((e,n)=>rs(i,t+.1+n*.07,e,1.1,.16))}),fall:()=>fe((i,t)=>{_n(i,t,120,45,.3,.8,.3),ie(i,t,{dur:.25,type:"lowpass",f:500,q:.5,gain:.5,send:.3}),ie(i,t+.12,{dur:.18,type:"lowpass",f:380,q:.5,gain:.3,send:.3})})},b1={tick:()=>fe((i,t)=>ie(i,t,{dur:.02,type:"bandpass",f:3e3,q:3,gain:.15,send:.05})),pick:()=>fe((i,t)=>{ie(i,t,{dur:.06,type:"bandpass",f:2200,q:1,gain:.22,send:.05})}),slide:(i=1)=>fe((t,e)=>{for(let n=0;n<i;n++){let s=e+n*.09;ie(t,s,{dur:.14,type:"bandpass",f:2600,q:.8,gain:.2,a:.03,sweep:1500,send:.08}),ie(t,s+.15,{dur:.03,type:"bandpass",f:1300,q:1.2,gain:.3,send:.1})}}),deal:(i=5)=>fe((t,e)=>{for(let n=0;n<i;n++)ie(t,e+n*.07,{dur:.05,type:"bandpass",f:2800,q:1.5,gain:.2,send:.05}),ie(t,e+n*.07+.05,{dur:.02,type:"bandpass",f:1400,q:2,gain:.18,send:.05})}),flip:()=>fe((i,t)=>{ie(i,t,{dur:.05,type:"bandpass",f:1800,q:.8,gain:.35,a:.01,sweep:3800,send:.1}),ie(i,t+.055,{dur:.025,type:"highpass",f:2200,gain:.3,send:.15})}),slam:()=>fe((i,t)=>{_n(i,t,140,55,.18,.9,.35),ie(i,t,{dur:.12,type:"lowpass",f:900,q:.7,gain:.6,send:.35});for(let e=0;e<4;e++)cs(i,t+.02+e*.045,[1240+e*60,2280],{dur:.05,gain:.03})}),caught:()=>fe((i,t)=>{[196,247,294].forEach((e,n)=>rs(i,t+n*.05,e,1.4,.3)),_n(i,t,90,50,.3,.5)}),honest:()=>fe((i,t)=>{[220,208,185].forEach((e,n)=>rs(i,t+n*.12,e,1.3,.26))}),coin:()=>fe((i,t)=>{[0,.09,.15,.19,.22,.24].forEach((n,s)=>cs(i,t+n,[4180,6230,9020],{dur:.22-s*.025,gain:.09*(1-s*.12),send:.2})),_n(i,t,400,300,.03,.12)}),turn:()=>fe((i,t)=>{rs(i,t,523,1,.22),rs(i,t+.1,784,1.2,.2)}),page:()=>fe((i,t)=>{ie(i,t,{dur:.16,type:"bandpass",f:1500,q:.6,gain:.14,a:.04,sweep:3200,send:.1}),ie(i,t+.12,{dur:.05,type:"highpass",f:2600,gain:.08,send:.1})}),nope:()=>fe((i,t)=>{_n(i,t,180,90,.09,.35,.15),_n(i,t+.1,160,80,.08,.25,.15)}),win:()=>fe((i,t)=>{[392,494,587,784,988].forEach((e,n)=>rs(i,t+n*.11,e,1.6,.26))}),lose:()=>fe((i,t)=>{[330,294,262,196].forEach((e,n)=>rs(i,t+n*.18,e,1.6,.24))})};var Bn,sr,Sa,ba=()=>{if(!sf())return null;if(!Bn){try{Bn=new AudioContext}catch{return null}sr=Bn.createGain(),sr.connect(Bn.destination),Sa=Bn.createBuffer(1,Bn.sampleRate,Bn.sampleRate);let i=Sa.getChannelData(0);for(let t=0;t<i.length;t++)i[t]=Math.random()*2-1}if(Bn.state==="suspended"){if(!navigator.userActivation?.hasBeenActive)return null;Bn.resume()}return sr.gain.value=rf(),Bn},af=(i,t,e,n,s)=>{i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(n,t+e),i.gain.exponentialRampToValueAtTime(1e-4,t+e+s)};function ls(i,t,e,n,s,r=0){let o=ba();if(!o)return;let a=o.currentTime+r,c=o.createBufferSource(),l=o.createBiquadFilter(),u=o.createGain();c.buffer=Sa,l.type=t,l.frequency.value=e,l.Q.value=n,af(u,a,.004,s,i),c.connect(l).connect(u).connect(sr),c.start(a,Math.random()*.5,i+.05)}function oi(i,t,e,n,s=0,r="sine"){let o=ba();if(!o)return;let a=o.currentTime+s,c=o.createOscillator(),l=o.createGain();c.type=r,c.frequency.setValueAtTime(i,a),c.frequency.exponentialRampToValueAtTime(t,a+e),af(l,a,.005,n,e),c.connect(l).connect(sr),c.start(a),c.stop(a+e+.05)}var cf=()=>{ba()},wh={step(i){let t=.8+Math.random()*.4;i==="wood"?(oi(170*t,90,.07,.1),ls(.03,"bandpass",900,1,.05)):i==="stone"?(ls(.035,"bandpass",1900*t,1.6,.06),oi(240*t,150,.03,.03)):i==="sand"?ls(.09,"bandpass",700*t,.7,.05):ls(.06,"bandpass",1100*t,.6,.035)},tap(){oi(520,700,.06,.1)},pop(){oi(380,760,.09,.14)},pick(){ls(.03,"bandpass",2400,.8,.05),oi(620,820,.045,.05)},door(){ls(.05,"bandpass",400,2,.2),oi(190,120,.16,.12,.02),oi(520,430,.22,.025,.06,"triangle")},wave(){oi(660,880,.1,.09),oi(880,1175,.14,.08,.1)},swoosh(){ls(.55,"bandpass",500,.5,.07)}},bh;function E1(i){let t=ba();if(t){if(!bh){let e=t.createBufferSource(),n=t.createBiquadFilter(),s=t.createGain(),r=t.createOscillator(),o=t.createGain();e.buffer=Sa,e.loop=!0,n.type="lowpass",n.frequency.value=520,s.gain.value=0,r.frequency.value=.11,o.gain.value=.012,r.connect(o).connect(s.gain),e.connect(n).connect(s).connect(sr),e.start(),r.start(),bh=s}bh.gain.setTargetAtTime(i?.022:0,t.currentTime,.6)}}var Zr={};tc(Zr,{POSTS:()=>Ea,ROUND:()=>ai,SIZE:()=>qe,SOFT:()=>rr,buildings:()=>Ri,carpets:()=>Ph,coast:()=>Ah,hills:()=>Eh,items:()=>Rh,paths:()=>Yr,plazas:()=>$r,ponds:()=>Aa,sands:()=>Th,scatter:()=>Ih,soil:()=>Ch,spawn:()=>Ii,stream:()=>wa});var qe={w:72,h:60},Ah=[[-25,-6],[-24.5,-12],[-20,-17.5],[-13,-19],[-6,-16.5],[-1,-17.5],[5,-16.5],[11,-18],[17,-16],[19.5,-11.5],[22.5,-9.5],[26.5,-8],[26.8,-4.5],[22.8,-2.4],[20.2,-.4],[20.8,1.6],[23,4.5],[23.4,9],[20.5,13.5],[15.5,15],[11.5,13.8],[8,15.2],[3.5,18.2],[-2,18.6],[-6,16.6],[-9.5,15],[-13,16.6],[-18,16.2],[-21.5,12.5],[-21.6,7.5],[-24,3.5],[-25.6,-1]],wa={w:1.05,pts:[[-14,-11],[-12,-9.2],[-9,-7.6],[-5.6,-6.4],[-2,-6.6],[1.4,-5.6],[4.2,-3.4],[7,-1.2],[10,.6],[13.6,1.4],[17,.8],[20.5,.2],[26,0]]},Aa=[[-14.3,-11.2,1.9],[-15.4,11.6,1.7],[-14.1,12.4,1.3]],Eh=[[-14,-15,6,1],[-1,-12.5,5.5,.55],[12,-12,6,.7],[23.6,-6.5,3.2,.8],[-20.5,-5,5,.5],[2.5,11,4,.35],[-20,10,3.5,.35]],Yr=[{w:1,pts:[[-6.6,17.2],[-6.4,14],[-7,11.2],[-5.6,7.6],[-4.2,4.8]]},{w:.85,pts:[[-7,11.4],[-9.4,11.1],[-11.4,10.4]]},{w:.95,pts:[[-1.2,3.2],[1.6,5.4],[3.6,8.6],[6.4,9.4],[9,9.2]]},{w:.8,pts:[[9,9.4],[12.4,9.8],[14.6,8.6],[15.4,5.6],[14.2,3.4],[13.9,-.2]]},{w:.9,pts:[[-3.6,-1.2],[-3.2,-4],[-3.4,-6.5],[-2.6,-8],[-1,-8.7]]},{w:.85,pts:[[-1,-8.7],[2.6,-8.6],[6,-8.4],[9,-8.4],[10.4,-8.5]]},{w:.8,pts:[[10.4,-8.3],[12,-6],[12.6,-3],[13.9,-.2]]},{w:.65,dirt:1,pts:[[12.4,-4.4],[16.6,-5.2],[20,-6],[22.4,-5.4]]},{w:.8,pts:[[-6.6,1.2],[-10.4,.6],[-14,1.6],[-17.4,.4],[-19.8,.6]]},{w:.65,dirt:1,pts:[[-10.4,.6],[-11.6,-2.6],[-14.4,-4.8],[-17.6,-6.6]]},{w:.6,dirt:1,pts:[[-14.4,-4.8],[-13,-7.4],[-11.4,-8.6]]},{w:.65,dirt:1,pts:[[-14,1.8],[-14.6,5],[-16.6,8.4],[-17.6,11]]},{w:.6,dirt:1,pts:[[3.6,8.6],[2.2,11.6],[.6,14]]},{w:.6,pts:[[-2,1.6],[2.4,.9],[5,1.4],[5.2,2.6]]},{w:.55,dirt:1,pts:[[15.4,5.8],[18,5],[19.4,5.4]]}],$r=[[-4,1.6,3.5],[10.4,-8.3,2.3],[9,9.3,1.5],[-11,10.8,1.9],[-1,-8.6,1.3],[13.9,-.4,1.05],[-19.8,.4,1.2],[5.2,3,1.5]],Th=[[-17.6,14.6,2.7],[-20.6,12.4,1.9],[-13.4,15.6,1.5],[6.6,14.9,1.7],[8.8,14.2,1.2],[-2.6,18.1,1.5],[1.2,17.6,1.3],[22.3,10.6,1.7],[22.2,4.6,1.5],[-24.4,2,1.5],[24.6,-4.2,1.6],[-9.6,14.7,1]],Ch=[[-20.3,4.2,2.1],[-17.4,4.6,1.5],[-1.5,14.9,1.55]],Ri=[{n:"tavern",id:"tavern",x:9.2,z:6.6,r:-.1},{n:"bazaar",id:"bell",x:-11.4,z:8,r:.16},{n:"crooked",id:"spy",x:14.2,z:-2.6,r:-.18,s:.92},{n:"wizard",id:"spell",x:-1.2,z:-11.4,r:.06},{n:"hall",id:"holdem",x:10.8,z:-11.8,r:-.12}],hs=(i,t,e,n,s,r,o=0)=>Array.from({length:r},(a,c)=>[i,t+(n-t)*c/Math.max(1,r-1),e+(s-e)*c/Math.max(1,r-1),o]),lf=(i,t,e)=>{let n=[];for(let s=1;s<t.length;s++){let[r,o]=t[s-1],[a,c]=t[s],l=Math.hypot(a-r,c-o),u=Math.max(1,Math.round(l/e)),h=-Math.atan2(c-o,a-r);for(let d=0;d<u;d++)n.push([i,r+(a-r)*(d+.5)/u,o+(c-o)*(d+.5)/u,h,l/u/e])}return n};function K_(){let i=[],t=(n,s,r)=>i.push(["reed",n,s,r*2.4,.7+r*37%10*.05]),e=0;for(let[n,s,r]of Aa)for(let o of[.3,.62,1,2.9,3.3,4.6])t(n+Math.cos(o+r)*r*1,s+Math.sin(o+r)*r*1,e++);for(let[n,s,r]of[[-10.6,-8.3,1],[-7.4,-7,-1],[.2,-6,1],[3,-4.4,-1],[6.6,-1.4,1],[8.9,.1,-1],[11.6,1,1],[16,1.05,-1],[18.6,.5,1]])for(let o of[0,1,2])t(n+o*.34-.3,s+r*(.98+o%2*.12)+o*.2,e++);return i}var Rh=[["bigtree",-5.1,.3,.3,1.02],["board",-1.2,-.9,-.25],["cart",-7.7,3.7,.5],["cafe",-1.1,5.9,.2],["cafe",-3,7.4,1.1,.95],["cafe",.9,7.8,.5,.95],["lights",-5.4,4.7,.12],["lights",-.6,3.5,-.5],["lights",-8.1,.3,1.35],["lamp",-2,-2.2],["lamp",-7.6,2],["lamp",-5,7],["bench",-8.3,-1.3,.9],["bed",-6.9,-2.1,.3],["bed",1.3,3,-.5],["barrel",-8.8,3.2],["signpost",-5.4,6.1,.2],["well",2.4,-.9,.3],["barrel",6.2,8.5],["barrel",6.6,7.9],["barrel",5.8,7.8,0,1.1],["bench",12.6,7.9,-.6],["bunting",5.6,10.7,.2],["bunting",13.7,10.9,-.2],["lamp",7,10.6],["lamp",11.6,10.6],["firewood",12.2,5.6,.2],["firewood",12.4,4.9,.1],["crateA",12.9,6.7,.3],["cafe",4.7,6.2,.4,.9],["hedge",6,4.4,.1],["hedge",7.5,4.2,0],["bed",11.4,3.9,.1],["crateB",-14.4,9.6,.3],["crateA",-14,10.4,-.2],["crateB",-14.9,10.4,.1],["barrel",-8.3,8.9],["barrel",-8.7,9.5],["cart",-8.2,6.4,-.4],["pumpkin",-13.4,11.2],["pumpkin",-13.7,11.7,1,.75],["lamp",-9,12.5],["bunting",-12,5.1,.1],["mailbox",-8.7,11.9,.2],["hay",-15,6.3,.4],["hay",-14.5,7.2,1.2,.9],["laundry",17.5,-2.4,.25],["bed",11.7,-1.9,.2],["mailbox",12.6,.1,.3],["lamp",15.4,-.4],["hedge",16.4,-4.1,.1],["bench",16.2,-.2,.15],["flowerP",12.2,-.9],["veg",17.2,-3.6,.2,.8],["telescope",2.2,-11.2,.4,1.25],...hs("lavbed",-5.8,-10.2,-3.6,-9.7,2,.1),...hs("lavbed",-6.2,-11.2,-4.1,-11,2,.1),...hs("lavbed",-6,-12.4,-4.3,-12.4,2,0),...hs("lavbed",1.7,-9.7,3.3,-9.9,2,0),["lavbed",3.7,-10.8,.2],["lamp",.8,-7.5],["mushroom",-3.6,-13.6],["mushroom",2,-13.2,1,1.3],["rockA",4.4,-12.4],["hedge",7.6,-9.3,1.3],["hedge",7.3,-10.8,1.5],["hedge",13.6,-9.4,-1.2],["hedge",14.2,-10.8,-1.4],["fountain",6.2,-7,0,.85],["lamp",8.2,-7.1],["lamp",12.8,-7.9],["bed",9,-6.2,.1],["bench",11.6,-6.6,-.5],["bunting",8.6,-13.8,.15],["falls",-14.4,-13.6,.12,1.15],["cottageA",-10.6,-11.9,.25,.95],["mailbox",-9.2,-10.6],["fence",-9.1,-12.1,1.1],["treeC",-21.6,-8],["treeC",-19.6,-9.2],["treeC",-17.8,-8.6,1],["treeC",-20.8,-10.6,2],["treeC",-18.6,-11,3],["treeC",-22,-5.6,1.4],["crateB",-18.4,-7,.4],["crateB",-17.5,-7.6,.1],["bench",-16.2,-8,.6],["windmill",-20.6,-1.8,.22,1.15],["greenhouse",-16.6,-1.9,-.12],...hs("veg",-21.2,3.2,-19.5,3.3,2,.05),...hs("veg",-21.2,4.1,-19.5,4.2,2,.05),...hs("veg",-20.8,5,-19.2,5.1,2,.05),["pumpkin",-17.7,4.2],["pumpkin",-17.1,4.8,1,.8],["pumpkin",-17.9,5.1,2,.9],["pumpkin",-16.9,3.9,2,.7],["hay",-18.4,1.9,.2],["barrel",-18.6,-.7],...lf("fence",[[-22.4,2.3],[-18.9,2.5]],1.5),...lf("fence",[[-18.2,6.2],[-21.6,6.2]],1.5),["cottageB",-14,-2.2,.1],["mailbox",-12.6,-1.1],["bed",-15.6,-.6,.1],["cottageC",19.6,3.6,-.3,.95],["mailbox",18.2,4.2],["cottageA",.6,-2.6,.05,.92],["mailbox",1.9,-1.3],["fence",-1.2,-2.5,1.5],["bed",-.9,-.95,.1,.7],["balloon",17.2,-12,0,1.05],["picnic",6.2,1.1,.3,1.05],["picnic",-8.9,-4.6,.8],["crateA",18.9,-10.9,.4],["bench",15.2,-11.2,.4],["treehouse",4.6,12.9,.15,1.05],["swing",0,0,0,0],["campfire",-1.5,15,0,1.1],["logseat",-1.5,16.3,.05],["logseat",-.1,14.6,1.8],["logseat",-3,14.8,1.35],["logseat",-1.9,13.6,.1],["firewood",1,15.6,.7],["cinema",18.9,8.4,-.55,1.05],...[[15.8,9.6],[16.4,10.4],[17.2,11.1],[15.1,10.6],[15.9,11.5],[16.9,12.2]].map(([i,t],e)=>[e%2?"poufB":"poufA",i,t,e]),["lights",14,12.6,.7],["barrel",20.9,7.2],["pier",-6.7,17.6,.06],["boat",-4.2,20.4,.5],["boat",-15.2,17.7,2.7,.95],["parasol",-18.3,13.6,.3],["parasol",-16.2,14.8,1.2],["towel",-17.6,14.3,.3],["towel",-19.2,13.5,-.2],["towel",-15.5,15.4,.4],["castle",-13.2,15.1],["surf",-20.3,11.4,.5],["parasol",6.2,14.6,.3],["towel",6.9,14.6,.2],["castle",21.8,11,.4,.9],["boat",24.2,7.6,1.2],["crateA",-9.6,14.5,.3],["barrel",-8.8,14.6],["lamp",-5.1,15.4],["starfish",-10.6,15.1],["shell",-11.6,15.6,1],["shell",9.4,13.9],["starfish",21.5,5.4],["shell",2.4,17.5,2],["starfish",-19.9,14,1],["shell",21,12.4],["lighthouse",24,-6.4,-.15,1.1],["rockA",25.9,-5.4],["rockA",25.6,-8.3,1],["rockA",22.4,-8.8,2,1.2],["rockB",22,-4],["lamp",19.6,-5.1],["telescope",21.6,-6.9,-.6],["bridgeS",-3.35,-6.55,1.62,.92],["bridgeW",14.05,1.35,1.6,.95],["bridgeW",4.9,-2.75,.9,.85],["lily",-15.8,11.4],["lily",-14.4,12.6,1],["lily",-15.1,10.8,2,.8],["rockA",-17.3,12.2],["rockB",-13.2,11.2],["bench",-17.4,9.9,1.1],["rockB",-7,-7.9],["rockB",3.2,-5.2],["rockA",11.6,1.9,0,.8],["rockB",8.2,-1.2],["palm",-20.4,14.7,.4],["palm",-11.2,14.5,2.4],["palm",9.9,13,.9],["palm",21.6,9.8,2],["palm",1.6,17.2,.2],["palm",22.2,3.2,3],["palm",-13.8,14,0,.9],["palm",13.1,13.6,2.6,1.1],["palm",-22.5,8.4,1],["anchor",-10.6,15,.4],["driftwood",-19.4,15.4,.5],["driftwood",8.4,15.1,-.4,.9],["driftwood",22.7,12,1.2],["driftwood",-24.2,3,1.4,1.1],["driftwood",24.9,-3.4,.3,.8],["sack2",-19.2,-.9,.3],["sack2",-9.2,6.9,.8,.9],["sack2",7.1,8.6,2,.85],["fountain",5.2,3,.4,.55],["lamp",6.9,2.2],["logseat",-2.9,17.5,.12],["crateB",-1.7,17.9,.5],["bed",10.7,12.3,.12],["bench",12.7,11.8,2.9],["surf",21,12.9,-.5,.95],["parasol",22.6,8.4,2,.95],["towel",22,9.2,-.3],["bed",17.4,6.5,.5,.8],["bed",5.8,-11.4,.4,.9],["bench",6.6,-10.1,.5],["barrel",25.3,-6.9],["mushroom",-10.2,-4.2,0,1.4],["mushroom",-9.7,-4.6,2],["logseat",-11.8,-5.4,.7],["mushroom",16.6,-8.4,1,1.3],["rockA",19.4,-9.3,.6,.9],...K_()].filter(i=>i[0]!=="swing"),Ih=[["treeA",40,[.85,1.25],.9,[1.5,5.5],1.9],["treeB",18,[.8,1.2],.8,[1.2,6],1.5],["blossom",13,[.85,1.1],.8,[2,12],2],["treeA",12,[.75,1],.9,[5,15],2.6],["bush",60,[.7,1.25],.35,[1,14],.8],["flowerY",80,[.8,1.3],.2,[1.2,14],.35],["flowerP",70,[.8,1.3],.2,[1.2,14],.35],["flowerW",80,[.8,1.3],.2,[1.2,14],.35],["clover",130,[.8,1.7],.06,[1.05,15],.5],["tulip",46,[.8,1.15],.15,[1.2,14],.4],["mushroom",14,[.8,1.2],.5,[2,14],.6],["rockB",34,[.6,1.4],.3,[-.1,1.2],.8],["rockA",9,[.6,1],.8,[-.6,.3],2],["shell",12,[.7,1.1],.6,[.3,.9],1]],Ph=[[-9.6,-3.2,1.3,16,"flowerY"],[3.6,-.2,1.1,12,"flowerW"],[12.2,12.6,1.4,18,"flowerP"],[18.4,11.6,1.2,14,"flowerY"],[5.4,-12.8,1.5,18,"flowerP"],[-12.2,3.4,1.2,14,"tulip"],[17.6,-7.2,1.3,14,"flowerW"],[-6.8,13,1,12,"tulip"],[2.6,10.2,1.2,14,"flowerW"],[-20.6,7.6,1.2,14,"flowerY"],[-15.6,-9.2,1.1,12,"flowerP"],[15.4,7.4,.9,10,"tulip"]],rr=new Set(["clover","tulip","reed","driftwood","flowerY","flowerP","flowerW","mushroom","shell","starfish","lily","cushion","poufA","poufB","picnic","towel","stone","pier","bridgeS","bridgeW"]),ai={treeA:.32,treeB:.3,treeC:.3,blossom:.3,palm:.28,bigtree:1.75,treehouse:.75,lamp:.18,parasol:.12,signpost:.15,mailbox:.2,bush:.35,balloon:.55,cafe:.95,castle:.5,wizard:1.62,hall:1.85,lighthouse:1.15,windmill:1.1,well:.55,fountain:1,campfire:.6,telescope:.35,barrel:.26,rockB:.2,rockA:.5},Ea={lights:[-2,2],bunting:[-2,2],laundry:[-1.3,1.3]},Ii=[-6.5,15.4];var Q_=new URL("../assets/v2/",import.meta.url).href,j_="20261223201404",us=i=>`${Q_}${i}?v=${j_}`,Ta=new Map;function R1(i,{srgb:t=!0,mips:e=!0,flip:n=!0,aniso:s=4}={}){let r=`${i}|${t}|${e}|${n}`;if(Ta.has(r))return Ta.get(r);let o=fetch(us(i)).then(a=>{if(!a.ok)throw new Error(`${i} ${a.status}`);return a.blob()}).then(a=>createImageBitmap(a,{imageOrientation:n?"flipY":"none",premultiplyAlpha:"none",colorSpaceConversion:"none"})).then(a=>{let c=new Be(a);return c.flipY=!1,c.colorSpace=t?Fe:Ln,c.generateMipmaps=e,c.minFilter=e?mn:ye,c.magFilter=ye,c.wrapS=c.wrapT=ti,c.anisotropy=s,c.needsUpdate=!0,c.size=[a.width,a.height],c}).catch(a=>{throw Ta.delete(r),a});return Ta.set(r,o),o}var I1=()=>{let i=navigator.connection;return!!(i&&(i.saveData||/2g|3g/.test(i.effectiveType||"")))};function ty(i=512){let t=new Uint8Array(i*i*4),e=(()=>{let h=7;return()=>(h=h*1664525+1013904223>>>0,h/4294967296)})(),n=h=>{let d=Float32Array.from({length:h*h},e);return(f,g)=>{let v=Math.floor(f*h),m=Math.floor(g*h),p=f*h-v,y=g*h-m,M=p*p*(3-2*p),x=y*y*(3-2*y),R=(w,C)=>d[C%h*h+w%h];return(R(v,m)*(1-M)+R(v+1,m)*M)*(1-x)+(R(v,m+1)*(1-M)+R(v+1,m+1)*M)*x}},s=n(5),r=n(11),o=n(23),a=n(128),c=9,l=Array.from({length:c*c},()=>[e()*.72+.14,e()*.72+.14,e()]);for(let h=0;h<i;h++)for(let d=0;d<i;d++){let f=d/i,g=h/i,v=f*c,m=g*c,p=Math.floor(v),y=Math.floor(m),M=9,x=9,R=0;for(let C=-1;C<=1;C++)for(let b=-1;b<=1;b++){let S=l[(y+C+c)%c*c+(p+b+c)%c],_=p+b+S[0]-v,E=y+C+S[1]-m,D=Math.sqrt(_*_+E*E);D<M?(x=M,M=D,R=S[2]):D<x&&(x=D)}let w=(h*i+d)*4;t[w]=(s(f,g)*.55+r(f,g)*.3+o(f,g)*.15)*255,t[w+1]=Math.min(1,(x-M)*1.6)*255,t[w+2]=(a(f,g)*.6+e()*.4)*255,t[w+3]=R*255}let u=new Ci(t,i,i,Le);return u.wrapS=u.wrapT=Hs,u.magFilter=ye,u.minFilter=mn,u.generateMipmaps=!0,u.needsUpdate=!0,u}var uf=new Ci(new Uint8Array(4),1,1,Le);uf.needsUpdate=!0;var df=(i,t,e)=>{let n=new Xs(i,t,t,e);return n.format=Le,n.wrapS=n.wrapT=Hs,n.magFilter=ye,n.minFilter=t>1?mn:ye,n.generateMipmaps=t>1,n.needsUpdate=!0,n},ey=df(new Uint8Array(48).fill(128),1,12),Ot={uTime:{value:0},uNight:{value:0},uFocus:{value:new U},uBend:{value:.0022},uNoise:{value:null},uMat:{value:ey},uMap:{value:uf},uMapRect:{value:new rt(1,1)},uFog:{value:new It(10478574)},uFogRange:{value:new rt(60,160)},uRim:{value:new It(16773839)},uShade:{value:null},uShadeMat:{value:new Jt},uSunC:{value:new It},uSkyC:{value:new It},uGrdC:{value:new It},uIsle:{value:0},uSun:{value:new U(-.42,.65,.63)},uHero:{value:new U(0,-99,0)}};function ff(){Ot.uNoise.value||=ty()}var hf,pf=()=>hf||=(async()=>{let i=await createImageBitmap(await(await fetch(us("mat.webp"))).blob(),{colorSpaceConversion:"none"}),t=i.width/4,e=document.createElement("canvas");e.width=i.width,e.height=i.height;let n=e.getContext("2d",{willReadFrequently:!0});n.drawImage(i,0,0);let s=new Uint8Array(t*t*4*12),r=new Uint8Array(t*t);for(let o=0;o<12;o++){let a=n.getImageData(o%4*t,(o>>2)*t,t,t).data,c=o*t*t*4;for(let l=0;l<r.length;l++)r[l]=a[l*4];for(let l=0;l<t;l++){let u=(l+t-1)%t*t,h=(l+1)%t*t,d=l*t;for(let f=0;f<t;f++){let g=(f+t-1)%t,v=(f+1)%t,m=c+(d+f)*4;s[m]=128+(r[d+g]-r[d+v])*.7,s[m+1]=128+(r[u+f]-r[h+f])*.7,s[m+2]=255,s[m+3]=r[d+f]}}}Ot.uMat.value=df(s,t,12)})().catch(()=>{hf=null}),or=(i,t)=>{let e=t-Ot.uFocus.value.z,n=i-Ot.uFocus.value.x;return-Ot.uBend.value*(e*e+n*n*.35)},ke=`
uniform float uTime, uBend; uniform vec3 uFocus; varying vec3 vW;
vec3 hdBend(vec3 p){ vec2 d = p.xz - uFocus.xz; p.y -= uBend * (d.y*d.y + d.x*d.x*.35); return p; }`,Ye=`
uniform float uTime, uNight, uIsle; uniform sampler2D uNoise, uMap; uniform mediump sampler2DArray uMat; uniform vec2 uMapRect, uFogRange; uniform vec3 uFog, uRim, uSun, uHero; varying vec3 vW;
vec4 hdMap(vec2 p){ return texture2D(uMap, p / uMapRect + .5); }
vec3 hdLamp(vec2 p, float y){ if (uNight < .004) return vec3(0.); return vec3(1., .60, .24) * hdMap(p).a * uNight * smoothstep(4.5, .0, y); }
float hdCloud(vec2 p){ return 1. - .34 * uIsle * (1. - uNight) * smoothstep(.50, .64, texture2D(uNoise, p * .0125 + uTime * vec2(-.0042, .0014)).r); }
// \u6750\u8D28\u56FE\u81EA\u5DF1\u7B97\u5C42\u7EA7\uFF1A\u5E26\u68AF\u5EA6\u7684\u91C7\u6837\u5728\u82F9\u679C\u663E\u5361\u4E0A\u6162\u56DB\u500D
float hdLod(vec2 a, vec2 b){ return .25 * log2(max(dot(a, a) * dot(b, b), 1e-20)) + log2(float(textureSize(uMat, 0).x)); }
vec3 hdFog(vec3 c){ float d = length(vW - cameraPosition); return mix(c, uFog, smoothstep(uFogRange.x, uFogRange.y, d)); }`,ny=`
const vec4 HD_M[9] = vec4[9](vec4(0.), vec4(.60, .50, .95, .10), vec4(.55, .34, 1.25, .04), vec4(.42, .15, .55, .0), vec4(.75, .34, .9, .10), vec4(1.1, .18, .6, .0), vec4(.9, .22, .7, .85), vec4(.55, .42, 1.2, .0), vec4(.8, .5, 1.3, .0));
float hdGloss = 0.;
void hdSurf(inout vec3 c, inout vec3 N, vec3 uvm, vec3 o, vec3 on){
  vec3 ox = dFdx(o), oy = dFdy(o), px = dFdx(vW), py = dFdy(vW); vec2 ux = dFdx(uvm.xy), uy = dFdy(uvm.xy), uv = uvm.xy; int L = int(uvm.z + .5); if (L < 1 || L > 8) return;
  vec4 M = HD_M[L]; if (L != 1 && L != 4 && L != 7) { vec3 a = abs(on); if (a.y > max(a.x, a.z)) { uv = o.xz; ux = ox.xz; uy = oy.xz; } else if (a.x > a.z) { uv = o.zy; ux = ox.zy; uy = oy.zy; } else { uv = o.xy; ux = ox.xy; uy = oy.xy; } }
  ux *= M.x; uy *= M.x; vec4 t = textureLod(uMat, vec3(uv * M.x, float(L - 1)), hdLod(ux, uy)); float k = (t.a - .5) * 2. * M.y;
  c *= 1. + k; c = pow(c, vec3(1. - k * .35)); hdGloss = M.w * (.6 + t.a * .8);
  vec3 q2 = cross(py, N), q1 = cross(N, px), T = q2 * ux.x + q1 * uy.x, B = q2 * ux.y + q1 * uy.y; float s = max(dot(T, T), dot(B, B)); vec2 n = (t.rg - .502) * 2. * M.z; if (s > 0.) N = normalize(N + (T * n.x + B * n.y) * inversesqrt(s)); }`,iy=`
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
uniform highp sampler2DShadow uShade;
float hdShade(vec2 size, float bias, vec4 c){ vec3 p = c.xyz / c.w; p.z += bias; if (p.z > 1. || p.x < 0. || p.x > 1. || p.y < 0. || p.y > 1.) return 1.; vec2 t = .75 / size;
  return (texture(uShade, p + vec3(-t.x, -t.y, 0.)) + texture(uShade, p + vec3(t.x, -t.y, 0.)) + texture(uShade, p + vec3(-t.x, t.y, 0.)) + texture(uShade, p + vec3(t.x, t.y, 0.))) * .25; }
#endif`,sy=Bt.lights_fragment_begin.replace(/getShadow\( directionalShadowMap\[ i \], directionalLightShadow\.shadowMapSize, directionalLightShadow\.shadowIntensity, directionalLightShadow\.shadowBias, directionalLightShadow\.shadowRadius,/,"hdShade( directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias,");function zn(i={}){let t=new da({color:16777215,...i.params});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,Ot,i.uniforms||{});let n=i.tint!==!1;e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
${ke}
uniform float uNight, uIsle; uniform sampler2D uNoise; varying float vCloud;
${n?"attribute vec4 tint; attribute float sway; attribute vec4 uvm; varying vec4 vTint; varying vec3 vUvm, vO, vON;":""}
${i.vertexHead||""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${n?"vTint = vec4(pow(tint.rgb, vec3(2.2)), tint.a); vUvm = vec3(uvm.xy / 256., uvm.z); vO = position; vON = normal;":""}
${i.vertex||""}`).replace("#include <project_vertex>",`
        vec4 hdP = vec4(transformed, 1.);
        #ifdef USE_INSTANCING
          hdP = instanceMatrix * hdP;
        #endif
        vec3 hdW = (modelMatrix * hdP).xyz;
        ${n?`float hdS = sway * .11; float hdT = uTime * 1.5 + hdW.x * .5 + hdW.z * .35;
        hdW.x += hdS * (sin(hdT) * .6 + sin(hdT * 2.3 + hdW.z) * .25) * (.4 + transformed.y * .2); hdW.z += hdS * cos(hdT * .8) * .3;`:""}
        ${i.wind||""}
        vCloud = uIsle * (1. - uNight) < .004 ? 1. : 1. - .34 * uIsle * (1. - uNight) * smoothstep(.50, .64, textureLod(uNoise, hdW.xz * .0125 + uTime * vec2(-.0042, .0014), 0.).r);   // \u4E91\u5F71\u5F88\u5927\u5757\uFF0C\u9010\u9876\u70B9\u5C31\u591F
        vW = hdW; vec4 mvPosition = viewMatrix * vec4(hdBend(hdW), 1.); gl_Position = projectionMatrix * mvPosition;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
${Ye}
varying float vCloud;
${n?"varying vec4 vTint; varying vec3 vUvm, vO, vON;"+ny:"float hdGloss = 0.;"}
vec3 hdNudge = vec3(0.);
${i.fragmentHead||""}`).replace("#include <color_fragment>",`
        float hdGlow = 0.; vec3 hdWN = vec3(0., 1., 0.); ${n?"diffuseColor.rgb *= vTint.rgb; hdGlow = vTint.a;":""}
        #ifdef USE_INSTANCING_COLOR
          diffuseColor.rgb *= vColor;
        #endif
        ${i.fade?"{ vec3 hd = uHero - cameraPosition; float t = dot(vW - cameraPosition, hd) / dot(hd, hd), g = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))); if (t < .965 && smoothstep(.45, 1.25, length(vW - cameraPosition - hd * t)) * .92 + .08 < g) discard; }":""}
        ${i.grain===!1?"":(n?"if (uIsle < .5) ":"")+"diffuseColor.rgb *= .97 + .06 * texture2D(uNoise, vW.xz * .9 + vW.y * vec2(.7, 1.1)).b;"}
        ${i.color||""}`).replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
${iy}`).replace("#include <lights_fragment_begin>",sy).replace("#include <normal_fragment_begin>",i.leaf?"vec3 normal = normalize(vNormal), nonPerturbedNormal = normal;":"#include <normal_fragment_begin>").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${n||i.surf?`hdWN = inverseTransformDirection(normal, viewMatrix); ${n?"hdSurf(diffuseColor.rgb, hdWN, vUvm, vO, vON);":""} hdWN = normalize(hdWN + hdNudge); normal = normalize((viewMatrix * vec4(hdWN, 0.)).xyz);`:""}`).replace("#include <emissivemap_fragment>",`
        vec3 hdV = normalize(cameraPosition - vW); vec3 hdN = inverseTransformDirection(normal, viewMatrix);
        ${i.rim===!1?"":"totalEmissiveRadiance += diffuseColor.rgb * uRim * pow(1. - max(dot(hdN, hdV), 0.), 3.) * .35 * max(hdN.y + .4, 0.) * (1. - uNight * .7);"}
        totalEmissiveRadiance += diffuseColor.rgb * hdGlow * mix(.18, 1.15, uNight);
        totalEmissiveRadiance += diffuseColor.rgb * hdLamp(vW.xz, vW.y) * (.55 + .45 * abs(hdN.y));`).replace("#include <opaque_fragment>",`
        { vec3 dD = reflectedLight.directDiffuse * vCloud, iD = reflectedLight.indirectDiffuse; float lit = clamp(dot(dD, vec3(.333)) / (dot(diffuseColor.rgb, vec3(.24)) + .002), 0., 1.);
          ${i.leaf?"dD += diffuseColor.rgb * vec3(.95, 1., .35) * max(dot(-hdN, uSun), 0.) * .22 * (1. - uNight);":""}
          vec3 hs = normalize(uSun + hdV); float sp = hdGloss <= 0. ? 0. : hdGloss * pow(max(dot(hdN, hs), 0.), mix(18., 42., step(.5, hdGloss))) * (.15 + .85 * lit) * (1. - .75 * uNight);
          iD *= mix(vec3(1.), mix(vec3(.80, .92, 1.20), vec3(1.05, 1., .94), lit), uIsle * (1. - .5 * uNight)); outgoingLight = dD + iD + totalEmissiveRadiance + sp * mix(vec3(1., .95, .85), diffuseColor.rgb * 3., step(.5, hdGloss)) * uIsle; }
        outgoingLight = hdFog(outgoingLight);
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>(i.key||"cartoon")+(i.fade?"-fade":""),t}var ry,oy,Pi=()=>ry||=zn(),Lh=()=>oy||=zn({fade:!0});var Pe=8,tn=qe.w*Pe,fs=qe.h*Pe,ci=qe.w/2,li=qe.h/2,Kr=(i,t,e=.5)=>{let n=i.length,s=[],r=o=>t?i[(o+n)%n]:i[Ee(o,0,n-1)];for(let o=0;o<(t?n:n-1);o++){let a=r(o-1),c=r(o),l=r(o+1),u=r(o+2),h=Math.max(2,Math.ceil(Math.hypot(l[0]-c[0],l[1]-c[1])/e));for(let d=0;d<h;d++){let f=d/h,g=v=>.5*(2*c[v]+(l[v]-a[v])*f+(2*a[v]-5*c[v]+4*l[v]-u[v])*f*f+(3*c[v]-a[v]-3*l[v]+u[v])*f*f*f);s.push([g(0),g(1)])}}return t||s.push(i[n-1]),s},kn=i=>new Float32Array(tn*fs).fill(i);function Jr(i,t,e,n,s){for(let r=0;r<t.length-(s?0:1);r++){let[o,a]=t[r],[c,l]=t[(r+1)%t.length],u=c-o,h=l-a,d=u*u+h*h||1,f=typeof e=="function"?e(r/t.length):e,g=Math.max(0,Math.floor((Math.min(o,c)-n+ci)*Pe)),v=Math.min(tn-1,Math.ceil((Math.max(o,c)+n+ci)*Pe)),m=Math.max(0,Math.floor((Math.min(a,l)-n+li)*Pe)),p=Math.min(fs-1,Math.ceil((Math.max(a,l)+n+li)*Pe));for(let y=m;y<=p;y++){let M=(y+.5)/Pe-li-a,x=y*tn;for(let R=g;R<=v;R++){let w=(R+.5)/Pe-ci-o,C=(w*u+M*h)/d;C=C<0?0:C>1?1:C;let b=w-u*C,S=M-h*C,_=i[x+R]+f;if(_>0&&b*b+S*S>=_*_)continue;let E=Math.sqrt(b*b+S*S)-f;E<i[x+R]&&(i[x+R]=E)}}}}var ar=(i,[t,e,n],s)=>Jr(i,[[t,e],[t+.001,e]],n,s+n),Li,Qr,jr,Dh,Ca,Ra,ds;function mf(i){let t=Kr(Ah,!0),e=kn(9);Jr(e,t,0,9,!0),Li=kn(0),Ra=kn(3),Qr=kn(3),jr=kn(3),Dh=kn(0),Ca=kn(0);for(let r=0;r<fs;r++){let o=(r+.5)/Pe-li,a=[];for(let c=0;c<t.length;c++){let[l,u]=t[c],[h,d]=t[(c+1)%t.length];u>o!=d>o&&a.push(l+(o-u)/(d-u)*(h-l))}a.sort((c,l)=>c-l);for(let c=0;c<tn;c++){let l=(c+.5)/Pe-ci,u=0;for(;u<a.length&&a[u]<l;)u++;Ca[r*tn+c]=(u%2?1:-1)*e[r*tn+c]}}let n=kn(9);Jr(n,Kr(wa.pts),r=>wa.w*(.8+.5*Te(.6,1,r)+.12*Math.sin(r*40)),9);for(let r of Aa)ar(n,r,7);for(let r=0;r<Li.length;r++)Li[r]=Math.min(Ca[r],n[r]);for(let r of Yr){let o=Kr(r.pts);Jr(Qr,o,r.w,3+r.w),r.dirt||Jr(Ra,o,r.w,2+r.w)}for(let r of $r)ar(Qr,r,3),ar(Ra,r,2);for(let r of Ch)ar(jr,r,3);ds=Li.slice();let s=kn(3);for(let r of Th)ar(s,r,1.2);for(let r=0;r<ds.length;r++)ds[r]>.55&&s[r]<.6&&(ds[r]=Math.min(ds[r],.55+.4*Te(-.5,.1,s[r])+Te(.05,.6,s[r])*3));for(let[r,o,a,c]of i){let l=Math.max(0,Math.floor((r-a*2+ci)*Pe)),u=Math.min(tn-1,(r+a*2+ci)*Pe),h=Math.max(0,Math.floor((o-a*2+li)*Pe)),d=Math.min(fs-1,(o+a*2+li)*Pe);for(let f=h;f<=d;f++)for(let g=l;g<=u;g++){let v=((g+.5)/Pe-ci-r)**2+((f+.5)/Pe-li-o)**2;Dh[f*tn+g]+=c*Math.exp(-v/(a*a)*1.6)}}}function Uh(i=[]){let t=kn(3);for(let r of i)ar(t,r,3);for(let r=0;r<Li.length;r++)Li[r]<.3&&(jr[r]=Math.min(t[r],3));let e=new Uint16Array(tn*fs*4),n=qd.toHalfFloat;for(let r=0;r<Li.length;r++)e[r*4]=n(ds[r]),e[r*4+1]=n(Qr[r]),e[r*4+2]=n(jr[r]),e[r*4+3]=n(Math.min(Dh[r],1.6));let s=new Ci(e,tn,fs,Le,ss);s.magFilter=s.minFilter=ye,s.needsUpdate=!0,Ot.uMap.value=s,Ot.uMapRect.value.set(qe.w,qe.h)}var cr=(i,t,e)=>{let n=Ee((t+ci)*Pe-.5,0,tn-1.001),s=Ee((e+li)*Pe-.5,0,fs-1.001),r=Math.floor(n),o=Math.floor(s),a=n-r,c=s-o,l=o*tn+r;return(i[l]*(1-a)+i[l+1]*a)*(1-c)+(i[l+tn]*(1-a)+i[l+tn+1]*a)*c},en=(i,t)=>cr(Li,i,t),lr=(i,t)=>cr(Qr,i,t),ay=(i,t)=>cr(Ca,i,t),to=(i,t)=>cr(jr,i,t),Di=(i,t)=>cr(Ra,i,t),Ui=(i,t)=>cr(ds,i,t),Vn=-.16;function Ve(i,t){let e=en(i,t),n=ay(i,t),s=0;for(let[o,a,c,l]of Eh){let u=Math.hypot(i-o,t-a)/c;u<1&&(s+=l*(1-u*u)**2)}s*=Te(.4,3,e);let r=-.12+.12*Te(.2,2,n);return s+=.11*Te(.72,1.12,Ui(i,t)),e>0?r+s-.22*(1-Te(0,.55,e)):-.34-.9*Te(0,2.2,-e)}var Nh=`
vec3 hdLawn(vec2 p){ vec4 a = texture2D(uNoise, p * .047), b = texture2D(uNoise, p * .19 + .37); float k = a.r * .72 + b.r * .28;
  vec3 c = mix(vec3(.115, .335, .062), vec3(.235, .470, .066), smoothstep(.34, .50, k)); c = mix(c, vec3(.400, .590, .100), smoothstep(.50, .68, k)); return mix(c, vec3(.52, .60, .15), smoothstep(.66, .80, b.r) * .35); }`,gf="float hdSwash(vec2 p){ return .085 * sin(uTime * .85 + textureLod(uNoise, p * .035, 0.).r * 16.); }",cy,ly,Fh=()=>cy||=zn({key:"ground",tint:!1,rim:!1,grain:!1,surf:!0,fragmentHead:Nh+gf,color:`
    vec2 p = vW.xz; vec4 M = hdMap(p), n2 = texture2D(uNoise, p * .31), n3 = texture2D(uNoise, p * 1.3); float wob = (n2.r - .5) * .5 + (n3.r - .5) * .16, far = smoothstep(80., 30., length(vW - cameraPosition));
    float lo = hdLod(dFdx(p), dFdy(p)); const mat2 RT = mat2(.8, .6, -.6, .8);   // \u7528\u4E0D\u5230\u7684\u90A3\u51E0\u5C42\u4E0D\u67E5\uFF1A\u8349\u5730\u5360\u5927\u534A\uFF0C\u53EA\u82B1\u8349\u7684\u94B1
    // \u8349\uFF1A\u4E00\u7B14\u4E00\u7B14\u7684\u8349\u53F6\uFF0C\u5927\u5757\u51B7\u6696
    float mb = smoothstep(.42, .58, texture2D(uNoise, p * .11 + .7).r); vec4 bl = mb > .99 ? vec4(0.) : textureLod(uMat, vec3(p * .30, 8.), lo - 1.74); if (mb > .01) bl = mix(bl, textureLod(uMat, vec3(RT * p * .23 + .4, 8.), lo - 2.12), mb);
    vec3 c = hdLawn(p) * (.60 + .74 * bl.a); vec2 nd = (bl.rg - .502) * 1.5;
    // \u6C99\uFF1A\u5E72\u6C99\u3001\u6E7F\u6C99\u3001\u6C34\u9000\u4E0B\u53BB\u7559\u7684\u4E00\u9053\u4EAE\u8FB9
    float sd = M.r + wob * 1.1 - .95, isSand = smoothstep(.04, -.04, sd); vec3 sand = vec3(0.); c *= 1. - .42 * smoothstep(.22, .0, sd) * (1. - isSand);
    if (isSand > 0.) { vec4 st = textureLod(uMat, vec3(p * .27, 9.), lo - 1.89); sand = mix(vec3(.90, .69, .40), vec3(1.0, .87, .60), n2.r * .7 + st.a * .3) * (.80 + .36 * st.a);
      float tide = M.r - .30 - hdSwash(p) - (n3.r - .5) * .10, wet = smoothstep(.22, .0, tide); sand = mix(sand, sand * vec3(.62, .56, .52), wet); sand *= 1. - .10 * smoothstep(.05, .0, abs(tide - .36));
      c = mix(c, sand, isSand); nd = mix(nd, (st.rg - .502) * 1.6 * (1. - wet * .7), isSand); hdGloss = isSand * wet * .42; c *= 1. - .30 * isSand * smoothstep(-.26, -.02, sd); }
    // \u571F\uFF1B\u8DEF\uFF1A\u77F3\u677F\u662F\u771F\u7684\u77F3\u5934\uFF0C\u8FD9\u91CC\u53EA\u753B\u77F3\u677F\u5E95\u4E0B\u7684\u571F\u548C\u82D4\uFF1B\u571F\u8DEF\u5C31\u662F\u8E29\u5B9E\u7684\u571F
    float so = mix(3., M.b, step(.35, M.r)) + wob * .8, isSoil = smoothstep(.05, -.05, so), pd = M.g + wob * .42, on = smoothstep(.06, -.10, pd); vec4 dt = isSoil + on > 0. ? textureLod(uMat, vec3(p * .42, 10.), lo - 1.25) : vec4(.5);
    vec3 dirt = mix(vec3(.20, .105, .055), vec3(.42, .25, .135), dt.a) * (.86 + .3 * n2.r); c = mix(c * (1. - .3 * smoothstep(.2, .0, so)), dirt, isSoil); nd = mix(nd, (dt.rg - .502) * 2.6, isSoil);
    vec3 bed = mix(vec3(.37, .255, .145), vec3(.60, .45, .27), dt.a * .6 + n2.r * .5) * .92; bed = mix(bed, c * .82, smoothstep(.52, .66, n2.r + (n3.r - .5) * .5) * .75);
    c = mix(mix(c, c * vec3(1.06, .98, .8), smoothstep(.5, .05, pd) * .4 * (1. - isSand)), mix(bed, sand, isSand), on); nd = mix(nd, (dt.rg - .502) * 1.8, on * (1. - isSand));
    hdNudge = vec3(nd.x, 0., nd.y) * far; diffuseColor.rgb = c;`});function xf(){let t=qe.w*4+1,e=qe.h*4+1,n=new Float32Array(t*e),s=l=>l/4-ci,r=l=>l/4-li;for(let l=0;l<e;l++)for(let u=0;u<t;u++)n[l*t+u]=Ve(s(u),r(l));let o=Fh(),a=new Ie,c=48;for(let l=0;l<e-1;l+=c)for(let u=0;u<t-1;u+=c){let h=new Map,d=[],f=[],g=[],v=(y,M)=>{let x=M*t+y,R=h.get(x);if(R===void 0){R=d.length/3,h.set(x,R),d.push(s(y),n[x],r(M));let w=n[x-(y>0)],C=n[x+(y<t-1)],b=n[x-(M>0?t:0)],S=n[x+(M<e-1?t:0)],_=(w-C)*4/2,E=(b-S)*4/2,D=Math.hypot(_,1,E);f.push(_/D,1/D,E/D)}return R};for(let y=l;y<Math.min(l+c,e-1);y++)for(let M=u;M<Math.min(u+c,t-1);M++){if(en(s(M),r(y))<-2.6)continue;let x=v(M,y),R=v(M+1,y),w=v(M,y+1),C=v(M+1,y+1);(M+y)%2?g.push(x,w,R,R,w,C):g.push(x,w,C,x,C,R)}if(!g.length)continue;let m=new Me;m.setAttribute("position",new Wt(new Float32Array(d),3)),m.setAttribute("normal",new Wt(new Float32Array(f),3)),m.setIndex(g),m.computeBoundingSphere(),m.boundingSphere.radius+=2;let p=new Ht(m,o);p.receiveShadow=!0,p.matrixAutoUpdate=!1,a.add(p)}return a}var Oh=()=>ly||=new he({uniforms:Ot,transparent:!0,depthWrite:!1,vertexShader:`${ke}
void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(hdBend(w.xyz), 1.); }`,fragmentShader:`#include <common>
${Ye}
${gf}
void main(){
      vec2 p = vW.xz, e = abs(p) / (uMapRect * .5); float ins = step(max(e.x, e.y), .985); vec4 M = mix(vec4(-9., 0., 3., 0.), hdMap(p), ins); float dep = -M.r;
      vec2 w1 = vec2(uTime * .012, uTime * .008); float a = texture2D(uNoise, p * .045 + w1).r, b = texture2D(uNoise, p * .06 - w1 * 1.3 + .3).r, f = texture2D(uNoise, p * .24 + w1 * 2.).r;
      // \u7531\u6D45\u5230\u6DF1\u56DB\u5C42
      float D = dep + (a - .5) * 1.5 + (f - .5) * .3; vec3 c = mix(vec3(.42, .86, .74), vec3(.10, .70, .72), smoothstep(-.1, .9, D)); c = mix(c, vec3(.030, .50, .65), smoothstep(.8, 2.7, D)); c = mix(c, vec3(.014, .315, .54), smoothstep(2.6, 8., D));
      // \u6C34\u5149\uFF1A\u4E24\u5C42\u7F51\u4EA4\u9519\uFF0C\u6D45\u5904\u6620\u5728\u6C99\u4E0A\uFF0C\u6DF1\u5904\u53EA\u5269\u96F6\u661F\u95EA\u5149
      float lo = hdLod(dFdx(p), dFdy(p)); vec2 k = p * .20 + (vec2(a, b) - .5) * .35; float n1 = textureLod(uMat, vec3(k + w1 * 1.5, 11.), lo - 2.32).a, n2 = textureLod(uMat, vec3(k * 1.27 - w1 * 1.9 + .37, 11.), lo - 1.98).a, net = min(n1, n2) * 1.7;
      c += vec3(.42, .50, .40) * net * (.16 + .50 * smoothstep(2.6, .2, dep)); c *= .94 + .12 * smoothstep(.35, .65, b);
      float gl = b < .44 ? 0. : smoothstep(.68, .98, textureLod(uMat, vec3(p * .31 + w1 * 3.2, 11.), lo - 1.69).a * textureLod(uMat, vec3(p * .23 - w1 * 2.7, 11.), lo - 2.12).a * 1.9 * smoothstep(.44, .60, b)); c += gl * .55 * (1. - uNight * .6);
      c *= mix(.72, 1., hdCloud(p)) / .999;
      // \u5CB8\u8FB9\uFF1A\u8D34\u5CB8\u4E00\u9053\u539A\u7684\uFF0C\u5F80\u5916\u4E24\u9053\u788E\u7684\uFF0C\u8D8A\u8FDC\u8D8A\u82B1
      float foam = 0., sw = 0.; if (dep < 2.4 || M.b < .9) {   // \u6DF1\u6C34\u6CA1\u6709\u6CE1\u6CAB
      float lace = textureLod(uMat, vec3(p * .62 + (vec2(b, a) - .5) * .5, 11.), lo - 0.69).a, wob = (f - .5) * .42; sw = hdSwash(p); float q = dep + .30 + sw + wob * .35;
      float f1 = smoothstep(.20, .09, abs(q - .10)) * (.72 + .28 * lace); f1 = max(f1, smoothstep(.52, .16, q) * smoothstep(.10, .5, lace) * .85);
      float r = fract(uTime * .10 + a * 1.2), f2 = smoothstep(.13, .03, abs(dep - .22 - (1. - r) * .75 + wob * .9)) * smoothstep(.0, .25, r) * smoothstep(1., .7, r) * smoothstep(.10, .42, lace + r * .25);
      float r3 = fract(r + .5), f3 = smoothstep(.10, .02, abs(dep - .22 - (1. - r3) * 1.45 + wob * 1.4)) * smoothstep(.0, .3, r3) * smoothstep(1., .75, r3) * smoothstep(.28, .6, lace + f * .3);
      float o = M.b + (f - .5) * .16 + (lace - .4) * .05, ro = fract(uTime * .22 + a * 2.), f4 = smoothstep(.10, .03, o - .01 - sw * .3) * (.55 + .5 * lace) + smoothstep(.07, .02, abs(o - .10 - ro * .42)) * (1. - ro) * .7;
      foam = clamp(f1 + f2 * .85 + f3 * .6 + f4, 0., 1.); c *= 1. - .16 * smoothstep(.42, .0, abs(q - .34)) * (1. - foam); c = mix(c, vec3(.97, 1., .985), foam); }
      c *= mix(vec3(1.), vec3(.085, .155, .34), uNight); c += hdLamp(p, 0.) * (.28 + .5 * net); c += vec3(.5, .62, .85) * (gl * .35 + net * .05) * uNight;
      float al = mix(.50, .97, smoothstep(-.1, 2.1, dep)); al = max(al, foam * .97); gl_FragColor = vec4(hdFog(c), al * smoothstep(-.42, -.24, dep + sw * .5));
      #include <colorspace_fragment>
    }`});function vf(){let i=new Xe(420,420,90,90).rotateX(-Math.PI/2),t=Oh(),e=new Ht(i,t);return e.position.y=Vn,e.renderOrder=2,e.frustumCulled=!1,e}var Se=new Map,Ia=new Map,yf=(i="kit.bin")=>(Ia.has(i)||Ia.set(i,hy(i).catch(t=>{throw Ia.delete(i),t})),Ia.get(i));async function hy(i){let t=await fetch(us(i));if(!t.ok)throw new Error(i+" "+t.status);let e=new Uint8Array(await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),n=new DataView(e.buffer).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(e.subarray(4,4+n))),r=4+n,o=(c,l)=>{let u=0;for(let h=0;h<c;h++)l(h,u=u+(e[r+h]|e[r+c+h]<<8)<<16>>16);r+=c*2},a=(c,l)=>{let u=0;for(let h=0;h<c;h++)l(h,u=u+e[r+h]&255);r+=c};for(let c of s){await ln();let l=c.v,u=c.ext/2/32767,h=new Float32Array(l*3),d=new Int8Array(l*4),f=new Uint8Array(l*4),g=new Float32Array(l),v=new Uint16Array(c.i);for(let p=0;p<3;p++)o(l,(y,M)=>{h[y*3+p]=M*u+c.mid[p]});if(o(l,(p,y)=>{g[p]=y/32767}),c.u>1){let p=x=>x<<24>>24,y=new Int8Array(l),M=new Uint8Array(l);a(l,(x,R)=>{y[x]=R}),a(l,(x,R)=>{let w=y[x]/31,C=p(R)/31,b=1-Math.abs(w)-Math.abs(C);if(b<0){let _=w;w=(1-Math.abs(C))*(w<0?-1:1),C=(1-Math.abs(_))*(C<0?-1:1)}let S=127/Math.hypot(w,C,b);d[x*4]=w*S,d[x*4+1]=C*S,d[x*4+2]=b*S}),a(l,(x,R)=>{M[x]=R,f[x*4+1]=R*3}),a(l,(x,R)=>{f[x*4]=(M[x]+p(R))*3}),a(l,(x,R)=>{f[x*4+2]=(M[x]+p(R))*3}),a(l,(x,R)=>{f[x*4+3]=R})}else{for(let p=0;p<3;p++)a(l,(y,M)=>{d[y*4+p]=M});for(let p=0;p<4;p++)a(l,(y,M)=>{f[y*4+p]=M})}o(c.i,(p,y)=>{v[p]=y});let m=new Int16Array(l*4);if(c.u){a(l,(p,y)=>{m[p*4+2]=y});for(let p=0;p<2;p++)o(l,(y,M)=>{m[y*4+p]=M})}Se.set(c.n,{...c,pos:h,nor:d,col:f,sway:g,idx:v,uvm:m})}return Se}function Mf(i,t,e,n,s,r){let o=new Me;return o.setAttribute("position",new Wt(i,3)),o.setAttribute("normal",new Wt(t,4,!0)),o.setAttribute("tint",new Wt(e,4,!0)),o.setAttribute("sway",new Wt(n,1)),o.setAttribute("uvm",new Wt(r,4)),o.setIndex(new Wt(s,1)),o}var Bh=new Map;function hr(i){if(!Bh.has(i)){let t=Se.get(i);if(!t)throw new Error("\u6CA1\u6709\u96F6\u4EF6 "+i);Bh.set(i,Mf(t.pos,t.nor,t.col,t.sway,t.idx,t.uvm))}return Bh.get(i)}var En=(i,t)=>{let e=new Ht(hr(i),t);return e.name=i,e},uy=new Fn,dy=new xn,fy=new U,py=new U,Sf=i=>new Jt().compose(fy.set(i.x,i.y||0,i.z),uy.setFromEuler(dy.set(0,i.r||0,0)),py.setScalar(i.s||1));function bf(i,t){let e=Math.round(t*8)||1;if(i.far||=new Map,i.far.has(e))return i.far.get(e);let n=wf/(e/8),s=new Uint32Array(i.v),r=new Map,o=new Float32Array(i.v),a=i.pos,c=i.nor,l=i.col;for(let h=0;h<i.v;h++){let d=a[h*3]/n,f=a[h*3+1]/n,g=a[h*3+2]/n,v=Math.round(d),m=Math.round(f),p=Math.round(g),y=c[h*4],M=c[h*4+1],x=c[h*4+2],R=Math.abs(y),w=Math.abs(M),C=Math.abs(x),b=R>=w&&R>=C?y>0?0:1:w>=C?M>0?2:3:x>0?4:5,S=(((v+512)*1024+m+512)*1024+p+512)*384+(l[h*4]-l[h*4+1]+256>>6)*48+(l[h*4+1]-l[h*4+2]+256>>6)*6+b,_=(d-v)**2+(f-m)**2+(g-p)**2,E=r.get(S);(E===void 0||_<o[E])&&(r.set(S,h),o[h]=_),_f[h]=S}for(let h=0;h<i.v;h++)s[h]=r.get(_f[h]);let u=[];for(let h=0;h<i.i;h+=3){let d=s[i.idx[h]],f=s[i.idx[h+1]],g=s[i.idx[h+2]];d!==f&&f!==g&&d!==g&&u.push(d,f,g)}return i.far.set(e,u),u}var wf=.085,_f=new Float64Array(65536);function Af(i){let t=0,e=[];for(let n of i){let s=Se.get(n.n),r=bf(s,n.s||1);for(let o=0;o<r.length;o++)e.push(r[o]+t);t+=s.v}return new Wt(t>65535?new Uint32Array(e):new Uint16Array(e),1)}var Ef=(i,t)=>{hr(i).setIndex(new Wt(new Uint16Array(bf(Se.get(i),wf/t)),1))};function Tf(i){let t=0,e=0;for(let h of i){let d=Se.get(h.n);t+=d.v,e+=d.i}let n=new Float32Array(t*3),s=new Int8Array(t*4),r=new Uint8Array(t*4),o=new Float32Array(t),a=new Int16Array(t*4),c=t>65535?new Uint32Array(e):new Uint16Array(e),l=0,u=0;for(let h of i){let d=Se.get(h.n),f=Math.cos(h.r||0),g=Math.sin(h.r||0),v=h.s||1,m=h.y||0;for(let p=0;p<d.v;p++){let y=p*3,M=p*4,x=(l+p)*3,R=(l+p)*4,w=d.pos[y],C=d.pos[y+2],b=d.nor[M],S=d.nor[M+2];n[x]=(w*f+C*g)*v+h.x,n[x+1]=d.pos[y+1]*v+m,n[x+2]=(-w*g+C*f)*v+h.z,s[R]=b*f+S*g,s[R+1]=d.nor[M+1],s[R+2]=-b*g+S*f}r.set(d.col,l*4),o.set(d.sway,l),a.set(d.uvm,l*4);for(let p=0;p<d.i;p++)c[u+p]=d.idx[p]+l;l+=d.v,u+=d.i}return Mf(n,s,r,o,c,a)}var ur=4,ue=qe.w*ur,hi=qe.h*ur,Cf=qe.w/2,Rf=qe.h/2,He=new Uint8Array(ue*hi),Vh=[],Ua=(i,t)=>[Ee(Math.floor((i+Cf)*ur),0,ue-1),Ee(Math.floor((t+Rf)*ur),0,hi-1)],Fa=(i,t)=>[(i+.5)/ur-Cf,(t+.5)/ur-Rf],Pa=(i,t,e,n)=>{let[s,r]=Ua(i-e,t-e),[o,a]=Ua(i+e,t+e);for(let c=r;c<=a;c++)for(let l=s;l<=o;l++){let[u,h]=Fa(l,c);n(c*ue+l,u-i,h-t)}},eo=.2;function If(i){for(let r=0;r<hi;r++)for(let o=0;o<ue;o++){let[a,c]=Fa(o,r);He[r*ue+o]=en(a,c)>.3?1:0}Vh.length=0;for(let r of i){let o=r.s||1,a={bridgeS:[1.85,.5,.55],bridgeW:[1.75,.48,.4],pier:[.62,5.3,0]}[r.n];if(!a)continue;let c=Math.cos(r.r||0),l=Math.sin(r.r||0),u={...r,c,n:l,hx:a[0]*o,hz:a[1]*o,arc:a[2]*o,s:o};Vh.push(u),Pa(r.x,r.z,7,(h,d,f)=>{let[g,v]=Pf(u,d,f);(u.n==="pier"?Math.abs(g)<u.hx&&v>-1&&v<u.hz:Math.abs(g)<u.hx&&Math.abs(v)<u.hz)&&(He[h]=1)})}for(let r of i){if(rr.has(r.n))continue;let o=r.s||1;if(Ea[r.n]){for(let p of Ea[r.n]){let y=r.x+Math.cos(r.r||0)*p*o,M=r.z-Math.sin(r.r||0)*p*o;Pa(y,M,.3,(x,R,w)=>{Math.hypot(R,w)<.28&&(He[x]=0)})}continue}if(ai[r.n]){let p=ai[r.n]*o+eo;Pa(r.x,r.z,p,(y,M,x)=>{Math.hypot(M,x)<p&&(He[y]=0)});continue}let a=Se.get(r.n),c=Math.cos(r.r||0),l=Math.sin(r.r||0),u=r.n==="falls"?.84:["tavern","bazaar","crooked"].includes(r.n)||r.n.startsWith("cottage")?.88:1,h=a.box||[a.lo[0],a.hi[0],a.lo[2],a.hi[2]],d=h[0]*o*u-eo,f=h[1]*o*u+eo,g=h[2]*o*u-eo,v=h[3]*o*(u===.88?.86:u)+eo,m=Math.max(-d,f,-g,v)*1.45;Pa(r.x,r.z,m,(p,y,M)=>{let x=y*c-M*l,R=y*l+M*c;x>d&&x<f&&R>g&&R<v&&(He[p]=0)})}let t=new Uint8Array(ue*hi),[e,n]=Na(...Ii),s=[n*ue+e];for(t[s[0]]=1;s.length;){let r=s.pop();for(let o of[1,-1,ue,-ue]){let a=r+o;a>0&&a<He.length&&He[a]&&!t[a]&&(t[a]=1,s.push(a))}}for(let r=0;r<He.length;r++)He[r]=He[r]&&t[r]?1:0}function Pf(i,t,e){return[t*i.c-e*i.n,t*i.n+e*i.c]}function no(i,t){let e=Ve(i,t)+.05*Te(.02,-.12,Di(i,t));for(let n of Vh){let[s,r]=Pf(n,i-n.x,t-n.z);if(n.n==="pier")Math.abs(s)<.8&&r>-.7&&r<5.6&&(e=Math.max(e,.14+(n.y||0)));else if(Math.abs(s)<n.hx&&Math.abs(r)<n.hz+.25){let o=Ee(s/(n.hx*2/1.05)+.5);e=Math.max(e,(n.y||0)+n.arc*Math.sin(o*Math.PI)+.07)}}return e}var Oi=(i,t)=>{let[e,n]=Ua(i,t);return!!He[n*ue+e]};function Na(i,t){let[e,n]=Ua(i,t);if(He[n*ue+e])return[e,n];for(let s=1;s<40;s++){let r=null,o=1e9;for(let a=-s;a<=s;a++)for(let c=-s;c<=s;c++){if(Math.max(Math.abs(c),Math.abs(a))!==s)continue;let l=e+c,u=n+a;if(l<0||u<0||l>=ue||u>=hi||!He[u*ue+l])continue;let h=c*c+a*a;h<o&&(o=h,r=[l,u])}if(r)return r}return[e,n]}var Y1=(i,t)=>Oi(i,t)?[i,t]:Fa(...Na(i,t)),my=(i,t,e,n)=>{let s=Math.ceil(Math.hypot(e-i,n-t)*6);for(let r=1;r<s;r++)if(!Oi(i+(e-i)*r/s,t+(n-t)*r/s))return!1;return!0},La=new Float32Array(ue*hi),zh=new Int32Array(ue*hi),Da=new Uint32Array(ue*hi),kh=new Uint32Array(ue*hi),Ni=new Int32Array(65536),Tn=new Float32Array(65536),Fi=0,gy=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];function Lf(i,t,e,n){let[s,r]=Na(i,t),[o,a]=Na(e,n),c=r*ue+s,l=a*ue+o;Fi++;let u=0,h=(m,p)=>{let y=u++;for(;y;){let M=y-1>>1;if(Tn[M]<=p)break;Tn[y]=Tn[M],Ni[y]=Ni[M],y=M}Tn[y]=p,Ni[y]=m},d=()=>{let m=Ni[0],p=Tn[--u],y=Ni[u],M=0;for(;;){let x=M*2+1;if(x>=u||(x+1<u&&Tn[x+1]<Tn[x]&&x++,Tn[x]>=p))break;Tn[M]=Tn[x],Ni[M]=Ni[x],M=x}return Tn[M]=p,Ni[M]=y,m};for(La[c]=0,Da[c]=Fi,zh[c]=-1,h(c,0);u&&u<65e3;){let m=d();if(m===l)break;if(kh[m]===Fi)continue;kh[m]=Fi;let p=m%ue,y=m/ue|0;for(let[M,x]of gy){let R=m+x*ue+M;if(!He[R]||kh[R]===Fi||M&&x&&(!He[m+M]||!He[m+x*ue]))continue;let w=La[m]+(M&&x?1.414:1);if(Da[R]===Fi&&w>=La[R])continue;La[R]=w,Da[R]=Fi,zh[R]=m;let C=Math.abs(p+M-o),b=Math.abs(y+x-a);h(R,w+(Math.max(C,b)+.414*Math.min(C,b))*1.12)}}if(Da[l]!==Fi)return[];let f=[];for(let m=l;m>=0;m=zh[m])f.push(Fa(m%ue,m/ue|0));f.reverse(),f[0]=[i,t],Oi(e,n)&&(f[f.length-1]=[e,n]);let g=[],v=0;for(;v<f.length-1;){let m=Math.min(f.length-1,v+60);for(;m>v+1&&!my(...f[v],...f[m]);)m--;g.push(f[m]),v=m}return g}var Hh=["maggie","tom","jorn","bard","karl","monk","knight","scholar"],xy={maggie:.92,tom:1.12,jorn:1.22,bard:.9,karl:.88,monk:1.14,knight:1.1,scholar:.92},Df,Uf,vy=()=>{Df||=new la(.34,24).rotateX(-Math.PI/2),Uf||=new he({uniforms:Ot,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,vertexShader:`${ke}
varying vec2 q; void main(){ q = position.xz / .34; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(hdBend(w.xyz), 1.); }`,fragmentShader:`${Ye}
varying vec2 q; void main(){ gl_FragColor = vec4(.08, .12, .10, .42 * smoothstep(1., .15, length(q))); }`});let i=new Ht(Df,Uf);return i.renderOrder=1,i},Oa=class{constructor(t,e,n){this.who=t,this.x=e,this.z=n,this.vx=this.vz=0,this.path=[],this.goal=null,this.speed=3.1,this.root=new Ie,this.rig=new Ie,this.root.add(this.rig,vy());let s=xy[t],r=Pi(),o=a=>En(`${t}.${a}`,r);this.body=o("body"),this.head=o("head"),this.arms=[o("arm"),o("arm")],this.feet=[o("foot"),o("foot")],this.rig.add(this.body,...this.arms,...this.feet),this.body.add(this.head),this.head.position.y=.49,this.arms.forEach((a,c)=>{let l=c?-1:1;a.position.set(l*.175*s,.43,0),a.scale.x=l}),this.feet.forEach((a,c)=>a.position.set((c?-1:1)*.1*s,.185,.01)),this.turn=new Hr(0,11),this.y=new ve(no(e,n),16),this.gait=new ve(0,10),this.look=new Hr(0,6),this.phase=Math.random()*6,this.seed=Math.random()*50,this.mood=null,this.moodT=0,this.pop=new ve(1,12),this.sit=!1,this.sitK=new ve(0,9),this.spin=0,this.sync()}go(t,e,n){return this.path=Lf(this.x,this.z,t,e),this.goal=this.path.length&&n||null,!this.path.length&&n&&Math.hypot(this.x-t,this.z-e)<.6&&n(),this.path.length}halt(){this.path=[],this.goal=null}face(t){this.turn.aim(t)}play(t,e=1.6){this.mood=t,this.moodT=e,this.moodD=e}update(t,e,n){let s=0,r=0;if(n&&(n[0]||n[1]))this.halt(),s=n[0]*this.speed,r=n[1]*this.speed;else if(this.path.length){let[h,d]=this.path[0],f=Math.hypot(h-this.x,d-this.z),g=this.path.length===1;if(f<(g?.06:.22))if(this.path.shift(),g){let v=this.goal;this.goal=null,this.vx*=.3,this.vz*=.3,v?.()}else[h,d]=this.path[0],f=Math.hypot(h-this.x,d-this.z);if(this.path.length){let v=g?Math.min(this.speed,.5+f*4.2):this.speed;s=(h-this.x)/f*v,r=(d-this.z)/f*v}}let o=1-Math.exp(-t*(this.path.length?14:11));this.vx+=(s-this.vx)*o,this.vz+=(r-this.vz)*o;let a=this.x+this.vx*t,c=this.z+this.vz*t;this.path.length||this.ghost||Oi(a,c)?(this.x=a,this.z=c):Oi(a,this.z)?(this.x=a,this.vz=0):Oi(this.x,c)?(this.z=c,this.vx=0):(this.vx=this.vz=0,Oi(this.x,this.z)||(this.x=a,this.z=c));let u=Math.hypot(this.vx,this.vz);u>.4&&(this.sit=!1),u>.25&&this.turn.aim(Math.atan2(this.vx,this.vz)),this.pose(t,e,u)}pose(t,e,n){this.turn.step(t),this.y.t=no(this.x,this.z),this.y.step(t),this.gait.t=Ee(n/3.1,0,1.2);let s=this.gait.step(t);this.pop.step(t);let r=Math.sin(this.phase);this.phase+=t*(4+n*3)*Ee(s*4);let o=Math.sin(this.phase),a=Math.cos(this.phase),c=Math.sin(e*1.9+this.seed);this.stepped=s>.4&&r*o<0;let l=Math.abs(a)*s;if(this.rig.position.y=l*.055,this.rig.rotation.set(s*.09,0,o*.045*s),this.body.scale.set(1+c*.012*(1-s)-l*.02,1+-c*.014*(1-s)+l*.03,1+c*.012*(1-s)),this.feet.forEach((h,d)=>{let f=d?-o:o;h.rotation.x=-f*.95*s,h.position.y=.185+Math.max(0,d?-a:a)*.07*s,h.position.z=.01+f*.07*s}),this.arms.forEach((h,d)=>{let f=d?o:-o;h.rotation.set(-f*.85*s,0,(d?-1:1)*(.14+.03*c))}),this.look.step(t),this.head.rotation.set(-s*.05+c*.015,this.look.x,-o*.05*s),this.moodT>0){this.moodT-=t;let h=Math.min(1,(this.moodD-this.moodT)*5,this.moodT*5),d=e*11;if(this.mood==="wave"&&(this.arms[0].rotation.set(0,0,Ke(.14,2.6+Math.sin(d)*.35,h)),this.head.rotation.z+=Math.sin(d*.5)*.07*h),this.mood==="cheer"&&(this.arms.forEach((f,g)=>{f.rotation.z=(g?-1:1)*Ke(.14,2.7,h)}),this.rig.position.y+=Math.abs(Math.sin(d*.6))*.16*h),this.mood==="heart"&&(this.arms.forEach((f,g)=>{f.rotation.set(-1.5*h,(g?1:-1)*-.55*h,(g?-1:1)*.14)}),this.head.rotation.z+=Math.sin(d*.5)*.1*h,this.rig.position.y+=Math.abs(Math.sin(d*.4))*.05*h),this.mood==="mug"&&(this.arms[0].rotation.set(-Ke(.2,2.3+Math.max(0,Math.sin(d*.45))*.5,h),0,.1),this.head.rotation.x-=.22*h,this.rig.rotation.x-=.06*h),this.mood==="dance"){let f=Math.sin(d*.55),g=Math.abs(Math.cos(d*.55));this.spin=f*.55*h,this.rig.position.y+=g*.1*h,this.rig.rotation.z+=f*.13*h,this.arms.forEach((v,m)=>{v.rotation.set(0,0,(m?-1:1)*Ke(.14,1.7+(m?-f:f)*.9,h))}),this.feet.forEach((v,m)=>{v.position.y+=Math.max(0,m?-f:f)*.1*h}),this.head.rotation.z-=f*.16*h}this.mood==="nod"&&(this.head.rotation.x+=Math.sin(d*.8)*.16*h)}this.moodT<=0&&(this.spin*=.8),this.sitK.t=this.sit?1:0;let u=this.sitK.step(t);u>.01&&(this.rig.position.y-=.15*u,this.feet.forEach((h,d)=>{h.rotation.x-=1.25*u,h.position.y+=.04*u,h.position.z+=.1*u}),this.rig.rotation.x-=.06*u),this.sync()}sync(){this.root.position.set(this.x,this.y.x,this.z),this.rig.rotation.y=this.spin,this.root.rotation.y=this.turn.x,this.rig.scale.setScalar(1.06*this.pop.x)}};var Nf=[[232,206,164],[220,190,146],[238,216,180],[204,178,144],[228,192,156],[210,194,170],[214,170,134]];function Ff(i,t){let e=[],n=new Map,s=(u,h)=>Math.floor(u)*1e3+Math.floor(h),r=(u,h,d)=>{for(let v=-1;v<=1;v++)for(let m=-1;m<=1;m++)for(let p of n.get(s(u+v,h+m))||[])if(Math.hypot(p[0]-u,p[1]-h)<d)return!1;let f=[u,h];e.push(f);let g=s(u,h);return(n.get(g)||n.set(g,[]).get(g)).push(f),!0};for(let[u,h,d]of $r)if(!(d<1.8))for(let f=.34,g=0;f<d+.7;f+=.6+.08*(g%2),g++){let v=Math.max(4,Math.round(f*6.28/(.62+.22*(g*7%3)/2)));for(let m=0;m<v;m++){let p=(m+g*.37+(i()-.5)*.22)/v*6.283,y=f+(i()-.5)*.07;r(u+Math.cos(p)*y,h+Math.sin(p)*y,.36)}}for(let u=0;u<52e3;u++){let h=(i()-.5)*54,d=(i()-.5)*42;Di(h,d)<.75&&r(h,d,.44+.24*i())}let o={pos:[],nor:[],col:[],uvm:[],idx:[]},a=new Map,c=(u,h,d,f=.05)=>{let g=`${Math.floor(u/12)},${Math.floor(h/12)}`,v=a.get(g)||a.set(g,{pos:[],nor:[],col:[],uvm:[],idx:[]}).get(g),m=d.length,p=v.pos.length/3,y=Ve(u,h),M=(i()-.5)*.05,x=(i()-.5)*.05,R=Nf[Math.floor(i()*Nf.length)],w=.9+i()*.16,C=Math.floor(i()*900),b=Math.floor(i()*900),S=(_,E,D,L)=>d.forEach(([F,W],V)=>{let q=Math.hypot(F,W)||1,z=Math.max(0,q-_)/q,et=F*z,at=W*z,ht=Ve(u+et,h+at);v.pos.push(u+et,ht*.6+y*.4+E+et*M+at*x,h+at);let Rt=Math.hypot(1-L,L);v.nor.push(F/q*(1-L)/Rt*127,L/Rt*127,W/q*(1-L)/Rt*127,0),v.col.push(R[0]*w*D,R[1]*w*D*(D<.7?.94:1),R[2]*w*D*(D<.7?.86:1),0),v.uvm.push(et*256+C,at*256+b,2,0)});S(-.012,-.05,.42,.15),S(.004,f*.62,.84,.35),S(.03,f,1.1,.8),S(.085,f+.004,1,1);for(let _=0;_<3;_++)for(let E=0;E<m;E++){let D=(E+1)%m,L=p+_*m+E,F=p+_*m+D;v.idx.push(L,F,L+m,F,F+m,L+m)}for(let _=1;_<m-1;_++)v.idx.push(p+3*m,p+3*m+_,p+3*m+_+1)},l=u=>{let h=[];for(let d=0;d<u.length;d++){let f=u[d],g=u[(d+1)%u.length],v=Math.hypot(g[0]-f[0],g[1]-f[1]);if(v<.05){h.push([(f[0]+g[0])/2,(f[1]+g[1])/2]);continue}let m=Math.min(.3,.1/v);h.push([f[0]+(g[0]-f[0])*m,f[1]+(g[1]-f[1])*m],[g[0]-(g[0]-f[0])*m,g[1]-(g[1]-f[1])*m])}return h};for(let[u,h]of e){if(Di(u,h)>-.06+(i()-.5)*.16||en(u,h)<.28)continue;let d=[[-.7,-.7],[-.7,.7],[.7,.7],[.7,-.7]];for(let g=-2;g<=2;g++)for(let v=-2;v<=2;v++)for(let m of n.get(s(u+g,h+v))||[]){let p=m[0]-u,y=m[1]-h,M=Math.hypot(p,y);if(M<1e-6||M>1.5)continue;let x=p/M,R=y/M,w=M/2-.026,C=[];for(let b=0;b<d.length;b++){let S=d[b],_=d[(b+1)%d.length],E=S[0]*x+S[1]*R-w,D=_[0]*x+_[1]*R-w;if(E<=0&&C.push(S),E*D<0){let L=E/(E-D);C.push([S[0]+(_[0]-S[0])*L,S[1]+(_[1]-S[1])*L])}}if(d=C,d.length<3)break}if(d.length<3)continue;let f=0;if(d.forEach((g,v)=>{let m=d[(v+1)%d.length];f+=g[0]*m[1]-g[1]*m[0]}),!(Math.abs(f)<.06)){c(u,h,l(d),.042+i()*.022);for(let[g,v]of d)if(i()<.13){let m=u+g*1.04,p=h+v*1.04;t.push([m,Ve(m,p)-.02,p,i()])}}}for(let u of Yr)if(u.dirt){let h=Kr(u.pts,!1,.1),d=.4,f=0;for(let g=1;g<h.length;g++){if(f+=Math.hypot(h[g][0]-h[g-1][0],h[g][1]-h[g-1][1]),f<d)continue;d=f+.62+i()*.16;let v=h[g][0]+(i()-.5)*.34,m=h[g][1]+(i()-.5)*.34;if(Di(v,m)<.3||en(v,m)<.4)continue;let p=9,y=.2+i()*.09,M=i()*6,x=Array.from({length:p},(R,w)=>{let C=-w/p*6.283+M,b=y*(1+.16*Math.sin(C*2+M)+.07*(i()-.5));return[Math.cos(C)*b*1.15,Math.sin(C)*b]});c(v,m,x,.055)}}return[...a.values()].map(u=>{let h=new Me,d=u.pos.length/3;return h.setAttribute("position",new Wt(new Float32Array(u.pos),3)),h.setAttribute("normal",new Wt(new Int8Array(u.nor),4,!0)),h.setAttribute("tint",new Wt(Uint8Array.from(u.col,f=>Math.min(255,f)),4,!0)),h.setAttribute("uvm",new Wt(new Int16Array(u.uvm),4)),h.setAttribute("sway",new Wt(new Float32Array(d),1)),h.setIndex(d>65535?new Wt(new Uint32Array(u.idx),1):new Wt(new Uint16Array(u.idx),1)),h.computeBoundingSphere(),h.boundingSphere.radius+=1,h})}var Gn=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Hn=i=>[i>>16,i>>8&255,i&255],hn=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),dr=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},_e=i=>{let t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},ui=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]];var te=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],Bi=class{constructor(t,e){this.n=t,this.pos=[],this.nor=[],this.col=[],this.sway=[],this.uvm=[],this.idx=[],this.r=Gn(e)}v(t,e,n,s=0,r=[0,0,0]){return this.pos.push(...t),this.nor.push(e[0]*127,e[1]*127,e[2]*127,0),this.col.push(...n.map(o=>Math.min(255,Math.max(0,o))),0),this.sway.push(s),this.uvm.push(...r,0),this.pos.length/3-1}limb(t,e,n,s,{n:r=8,ridge:o=0,flare:a=0,sway:c=0,layer:l=7}={}){let u=t.length-1,h=[],d=0;for(let f=0;f<=u;f++){f&&(d+=Math.hypot(...te(t[f],t[f-1],-1)));let g=_e(te(t[Math.min(u,f+1)],t[Math.max(0,f-1)],-1)),v=_e(ui(g,Math.abs(g[1])>.9?[1,0,0]:[0,1,0])),m=ui(g,v),p=f/u,y=(e+(n-e)*p)*(1+o*(f%2));h.push([]);for(let M=0;M<r;M++){let x=M/r*6.283,R=y*(1+a*Math.max(0,1-p*3)*(.5+.5*Math.cos(x*3))),w=te(te([0,0,0],v,Math.cos(x)),m,Math.sin(x)),C=(.62+.38*dr(0,.5,t[f][1]))*(1+o*1.6*(f%2))*(1-.3*dr(.55,1,p)*(c?0:1));h[f].push(this.v(te(t[f],w,R),w,s.map(b=>b*C),c*p,[Math.round(d*256),Math.round((Math.cos(x)+.62*Math.sin(x))*y*256),l]))}}for(let f=0;f<u;f++)for(let g=0;g<r;g++){let v=h[f][g],m=h[f][(g+1)%r],p=h[f+1][g],y=h[f+1][(g+1)%r];this.idx.push(v,m,p,m,y,p)}return this}ball(t,e,n,s=1,r=0,o=0,a=7,c=0){let l=Math.max(3,a-2),u=[];for(let h=0;h<=l;h++){u.push([]);for(let d=0;d<a;d++){let f=h/l*Math.PI,g=(d+h%2*.5)/a*6.283,v=[Math.sin(f)*Math.cos(g),Math.cos(f),Math.sin(f)*Math.sin(g)],m=e*(1+o*(this.r()-.5));u[h].push(this.v([t[0]+v[0]*m,t[1]+v[1]*m*s,t[2]+v[2]*m],v,n.map(p=>p*(.78+.3*v[1])),r,[0,0,c]))}}for(let h=0;h<l;h++)for(let d=0;d<a;d++){let f=(d+1)%a,g=u[h][d],v=u[h][f],m=u[h+1][d],p=u[h+1][f];h%2?this.idx.push(g,v,p,g,p,m):this.idx.push(g,v,m,v,p,m)}return this}leaf(t,e,n,s,r,o,a,c,l=.78,u=.22){let h=_e(ui(e,n)),d=ui(h,e),f=C=>_e(te(n.map(b=>b*l),te(d,h,C),1-l+.12)),g=(C,b,S)=>te(te(te(t,e,s*C),h,r*b),d,r*S),v=hn(o,a,.5),m=this.v(t,f(0),o,c),p=this.v(g(.3,-.46,u),f(.9),hn(o,a,.45),c),y=this.v(g(.68,-.4,u*.7),f(.9),hn(o,a,.95),c),M=this.v(g(1,0,-.12),f(0),a,c*1.15),x=this.v(g(.68,.4,u*.7),f(-.9),hn(o,a,.78),c),R=this.v(g(.3,.46,u),f(-.9),hn(o,a,.3),c),w=this.v(g(.5,0,0),f(0),v.map(C=>C*.93),c);return this.leaves||=[],this.leaves.push(w,m,p,w,p,y,w,y,M,w,M,x,w,x,R,w,R,m),this}crown(t,e,{size:n=.25,dens:s=1,y0:r,y1:o,flowers:a,wid:c=.66,squash:l=.76,core:u=.8,down:h=1.42}={}){let[d,f,g,v]=e.map(Hn),m=this.r;r??=Math.min(...t.map(p=>p[1]-p[3]*.7)),o??=Math.max(...t.map(p=>p[1]+p[3]*.7));for(let[p,y,M,x]of t)this.ball([p,y-x*.06,M],x*u,hn(d,f,.45).map(R=>R*.92),l*.94,.2+y*.08,.16,7,8);for(let[p,[y,M,x,R]]of t.entries()){let w=Math.round(R*R*11/(n*n)*.86*s);for(let C=0;C<w;C++){let b=1-Math.pow((C+m()*.9)/w,.9)*h,S=C*2.39996+m()*.5,_=Math.sqrt(Math.max(0,1-b*b)),E=_e([_*Math.cos(S),b/l*.92,_*Math.sin(S)]),D=[y+_*Math.cos(S)*R,M+b*R*l,x+_*Math.sin(S)*R],L=0,F=0;for(let[tt,[Ct,Ut,Pt,qt]]of t.entries()){if(tt===p)continue;let J=Math.hypot(D[0]-Ct,(D[1]-Ut)/l,D[2]-Pt)/qt;if(J<.86){L=1;break}F=Math.max(F,dr(1.45,.86,J)*(Ut>M-.1?1:.45))}if(L)continue;let W=(m()-.5)*1.5,V=b>.93?_e([Math.cos(S+W),.1,Math.sin(S+W)]):_e(te([0,-1,0],E,E[1])),q=ui(E,V),z=_e(te(V,q,Math.tan(W*.55))),et=.3+m()*.38,at=_e(te(z.map(tt=>tt*Math.cos(et)),E,Math.sin(et))),ht=dr(-.55,.95,b)*.58+dr(r,o,D[1])*.42,Rt=(1-.4*F)*(.8+.28*ht),$t=m(),$=hn(d,f,.35+ht*.65).map(tt=>tt*Rt*.92),it=hn(hn(f,g,dr(.25,.85,ht)*(.65+.5*$t)),v,$t>.86?.55*ht:0).map(tt=>tt*Rt*1.1),_t=n*(.82+m()*.42);this.leaf(te(D,at,-_t*.42),at,E,_t,_t*c,$,it,.22+D[1]*.09),a&&b>-.25&&m()<a.p&&this.bloom(te(D,E,n*.22),E,a.s*(.8+m()*.4),Hn(a.c[Math.floor(m()*a.c.length)]).map(tt=>tt*(.82+.2*ht)*(1-.3*F)),.22+D[1]*.09)}}return this}bloom(t,e,n,s,r){let o=_e(ui(e,[.3,.2,1])),a=ui(e,o),c=this.r()*6,l=this.v(te(t,e,n*.02),e,[250,205,70],r);this.leaves||=[];for(let h=0;h<5;h++){let d=(y,M,x)=>te(te(te(t,o,Math.cos(y)*n*M),a,Math.sin(y)*n*M),e,n*x),f=c+h*1.2566,g=this.v(d(f-.52,.72,.2),e,s,r),v=this.v(d(f,1.05,.12),e,s.map(y=>y*1.05),r),m=this.v(d(f+.52,.72,.2),e,s.map(y=>y*.9),r),p=this.v(d(f,.22,.02),e,s.map(y=>y*.72),r);this.leaves.push(p,g,v,p,v,m)}let u=[0,1,2,3,4].map(h=>this.v(te(te(te(t,o,Math.cos(h*1.2566)*n*.28),a,Math.sin(h*1.2566)*n*.28),e,n*.16),e,[246,178,48],r));this.pos[l*3]+=e[0]*n*.2,this.pos[l*3+1]+=e[1]*n*.2,this.pos[l*3+2]+=e[2]*n*.2;for(let h=0;h<5;h++)this.leaves.push(l,u[h],u[(h+1)%5]);for(let h=0;h<9;h++)this.leaves.push(l);return this}done(t={}){let e=this.leaves||[],n=e.length/18|0;if(this.solidI=this.idx.length,this.shuffle!==!1&&n){let a=Array.from({length:n},(c,l)=>l);for(let c=n-1;c>0;c--){let l=Math.floor(this.r()*(c+1));[a[c],a[l]]=[a[l],a[c]]}for(let c of a)for(let l=0;l<18;l++)this.idx.push(e[c*18+l]);for(let c=n*18;c<e.length;c++)this.idx.push(e[c])}else this.idx.push(...e);let s=[9,9,9],r=[-9,-9,-9];this.pos.forEach((a,c)=>{s[c%3]=Math.min(s[c%3],a),r[c%3]=Math.max(r[c%3],a)});let o=this.pos.length/3;return Se.set(this.n,{n:this.n,v:o,i:this.idx.length,solidI:this.solidI,lo:s,hi:r,pos:new Float32Array(this.pos),nor:Int8Array.from(this.nor),col:Uint8Array.from(this.col),sway:new Float32Array(this.sway),idx:o>65535?new Uint32Array(this.idx):new Uint16Array(this.idx),uvm:new Int16Array(this.uvm),...t}),this}},Va=[122,84,56],Xh=[2912312,5810234,10016328,13955180],Ba=[4160044,8042552,12378190,15529084],ms=[2912848,5219928,8834142,12380276],_y=[12606090,15765432,16762586,16774390];function ps(i,t,{h:e=1.25,R:n=.62,k:s=6,pal:r=Xh,spread:o=.62,size:a,flowers:c,fruit:l,wid:u,lean:h=.1,top:d=.62,low:f=1}){let g=new Bi(i,t),v=g.r,m=v()*6,p=Math.cos(m)*h,y=Math.sin(m)*h;g.limb([[0,-.1,0],[p*.1,.1,y*.1],[p*.5,e*.4,y*.5],[p,e*.8,y],[p*1.2,e*1.25,y*1.2]],.235,.12,Va,{n:9,flare:.55});for(let x=0;x<5;x++){let R=m+x*1.257+v()*.4,w=.34+v()*.16;g.limb([[Math.cos(R)*.08,.22,Math.sin(R)*.08],[Math.cos(R)*w*.62,.07,Math.sin(R)*w*.62],[Math.cos(R)*w,-.05,Math.sin(R)*w]],.1,.035,Va,{n:6})}let M=[[p*1.3,e+d,y*1.3,n*1.12]];for(let x=0;x<s;x++){let R=m+x/s*6.283+(v()-.5)*.5,w=o*(.85+v()*.35),C=e+(x%2?.08:.3)+(v()-.5)*.14,b=n*(.72+v()*.28);M.push([p+Math.cos(R)*w,C*f,y+Math.sin(R)*w,b]),x%2&&g.limb([[p*.7,e*.62,y*.7],[p+Math.cos(R)*w*.5,e*.86,y+Math.sin(R)*w*.5],[p+Math.cos(R)*w*.8,C,y+Math.sin(R)*w*.8]],.085,.04,Va,{n:6})}if(g.crown(M,r,{size:a||.25,flowers:c,wid:u}),l)for(let x=0;x<l.n;x++){let R=M[1+x%(M.length-1)],w=Math.atan2(R[2]-y,R[0]-p)+(v()-.5)*1.5,C=(v()-.65)*.8,b=R[3]*1.02*Math.sqrt(1-C*C);g.ball([R[0]+Math.cos(w)*b,R[1]+C*R[3]*.76,R[2]+Math.sin(w)*b],.095,Hn(l.c),.95,.3,0,7)}return g.done()}function Gh(i,t,e,n){let s=new Bi(i,t),r=s.r;s.limb([[0,-.1,0],[0,.12,0],[.02,.7,0],[0,e*.7,0]],.17,.06,Va,{n:8,flare:.5});let o=6;for(let a=0;a<o;a++){let c=a/(o-1),l=.62+(e-.85)*Math.pow(c,.92),u=n*(1-c*.8),h=Math.round(15-7*c),[d,f,g,v]=ms.map(Hn);s.ball([0,l+.1,0],u*.56,d.map(m=>m*.95),.9,.2,.1,7);for(let m=0;m<2;m++)for(let p=0;p<h;p++){let y=(p+m*.5+r()*.3)/h*6.283,M=[Math.cos(y),0,Math.sin(y)],x=m?-.34:-.62,R=_e([M[0],x+r()*.14,M[2]]),w=u*(m?.66:.84)*(.88+r()*.26),C=(m?1:.74)*(.76+.3*c)*(.9+r()*.2),b=[M[0]*u*.2,l+(m?.26:.1)*(1.1-c*.5),M[2]*u*.2];s.leaf(b,R,_e([M[0]*.8,.75,M[2]*.8]),w,w*.52+.04,f.map(S=>S*C*.8),hn(g,v,r()*.5).map(S=>S*C),.15+l*.1,.62,-.2)}}for(let a=0;a<6;a++){let c=a*1.05;s.leaf([0,e-.28,0],_e([Math.cos(c)*.42,1,Math.sin(c)*.42]),_e([Math.cos(c),.4,Math.sin(c)]),.34,.13,Hn(ms[1]),Hn(ms[3]),.4)}return s.done()}function Wh(i,t,e,n,s=10){let r=new Bi(i,t),o=r.r,a=[],c=15;r.shuffle=!1;for(let u=0;u<=c;u++){let h=u/c;a.push([n*h*h,-.08+(e+.08)*h,.1*Math.sin(h*3)])}r.limb(a,.175,.105,[176,134,92],{n:8,ridge:.15,flare:.3});let l=a[c];for(let u=0;u<5;u++){let h=u*1.257+.4;r.ball([l[0]+Math.cos(h)*.15,l[1]-.06-.05*(u%2),l[2]+Math.sin(h)*.15],.105,u%2?[128,84,48]:[150,168,72],1.12,.1,0,7)}for(let u=0;u<s;u++){let h=u/s*6.283+(o()-.5)*.35,d=u%3===0?.95:u%3===1?.55:.22,f=1.18+o()*.22,g=[Math.cos(h),0,Math.sin(h)],v=13,m=y=>{let M=f*y*(1-.16*y*y*(1.3-d));return[l[0]+g[0]*M,l[1]+.06+d*.62*y-(1.12-d*.22)*y*y*.86,l[2]+g[2]*M]},p=u%3===0?1.06:u%3===1?.94:.78;r.limb([0,.25,.5,.75,1].map(m),.032,.008,[150,170,76].map(y=>y*p),{n:4,sway:.7,layer:0});for(let y=1;y<=v;y++){let M=y/v,x=m(M),R=_e(te(m(Math.min(1.02,M+.05)),m(M-.05),-1)),w=_e(ui(R,[0,1,0])),C=ui(w,R),b=Math.sin(Math.min(1,M*.92+.16)*Math.PI)**.7*.4+.06;for(let S of[-1,1]){let _=_e(te(te(te([0,0,0],w,S),R,.55+M*.9),C,-.32-o()*.16)),E=p*(.9+o()*.18);r.leaf(x,_,_e(te(C,w,S*.28)),b*(.9+o()*.2),.088,Hn(4889662).map(D=>D*E*.95),hn(Hn(9622090),Hn(14478448),M*.5*o()+.1).map(D=>D*E),.7*M+.08,.7,.1)}}}return r.done()}function za(i,t,e,n,s,r=.19){return new Bi(i,t).crown(e,n,{size:r,flowers:s,y0:-.1,squash:.84}).done()}var Of=(i,t,e,n,s)=>new Bi(i,t).crown(e,n,s).done();function yy(i,t){let e=new Bi(i,t),n=e.r,[s,r,o,a]=ms.map(Hn),c=.62,l=.5,u=.21;e.ball([0,.22,0],.2,s.map(h=>h*.7),1,0,0,5),e.ball([-.34,.22,0],.24,s.map(h=>h*.62),1,0,0,6),e.ball([.34,.22,0],.24,s.map(h=>h*.62),1,0,0,6),e.ball([0,.22,0],.24,s.map(h=>h*.62),1,0,0,6);for(let h=0;h<330;h++){let d=n(),f=n()*2-1,g=n(),v=d<.42,m=d>.84,p=n()<.5?-1:1,y=v?[0,1,0]:m?[p,.15,0]:[0,.15,p],M=v?[f*c,l,(g*2-1)*u]:m?[p*c,g*l,f*u]:[f*c,g*l,p*u],x=Math.max(Math.abs(M[0])/c,0)**8*.3,R=_e(v?[n()-.5,.1,n()-.5]:[(n()-.5)*.9,-1,0]),w=_e(te(R,y,.42)),C=v?1:g*.6,b=.62+.42*C;e.leaf(te(M,w,-.06),w,_e(te(y,[M[0]/c*.5,.3,M[2]/u*.5],.5)),.15+n()*.04,.105,hn(s,r,.3+C*.6).map(S=>S*b*.8),hn(r,o,C*(.4+n()*.6)).map(S=>S*b*(1+x)),.03)}return e.done()}function zf(){if(Se.has("treeA1"))return;let i=(t,e,n=.075)=>({c:t,p:e,s:n});ps("treeA1",3,{h:1.6,R:.66,k:6}),ps("treeA2",14,{h:1.9,R:.6,k:7,spread:.6,top:.78,pal:Ba,lean:.22}),ps("treeA3",27,{h:1.35,R:.56,k:5,spread:.5,top:.48,pal:ms,size:.23}),ps("treeA4",31,{h:1.65,R:.74,k:8,spread:.84,top:.6,lean:.16,size:.28}),Gh("treeB1",5,2.9,.84),Gh("treeB2",6,2.25,.74),Gh("treeB3",7,3.5,.92),ps("treeC",40,{h:1.2,R:.52,k:6,spread:.52,top:.46,pal:Ba,size:.22,fruit:{n:13,c:15221039}}),ps("blossom1",50,{h:1.45,R:.58,k:6,spread:.6,top:.52,pal:_y,size:.19,wid:.86,lean:.26,flowers:i([16770028,16761560,16777215],.2,.085)}),ps("blossom2",57,{h:1.15,R:.48,k:5,spread:.5,top:.4,pal:[10902686,14457050,16174064,16773372],size:.18,wid:.86,lean:.2,flowers:i([16638975,15972590],.18,.08)}),Wh("palm1",60,1.95,.62),Wh("palm2",61,1.55,.3,9),Wh("palm3",62,2.35,.95,11),za("bush1",70,[[0,.2,0,.4],[-.34,.13,.05,.28],[.33,.14,.03,.3]],Xh),za("bush2",71,[[0,.19,0,.36],[.26,.13,.12,.26],[-.2,.12,-.14,.25]],ms,i([16752576,16765920],.3,.085)),za("bush3",72,[[0,.17,0,.32],[-.27,.12,.08,.24]],Ba,i([16777215,16773828],.28,.08)),za("bush4",73,[[0,.2,0,.37],[.3,.15,-.04,.27],[-.25,.14,.1,.26]],ms,i([8825087,12175615,15000831],.42,.07)),yy("hedge",80),Of("bigcrown",90,[[0,4.55,-.2,1.45],[-1.45,3.85,.1,1.18],[1.5,3.95,0,1.22],[-.75,3.75,1.05,.98],[.85,3.8,1,1.02],[.05,3.9,-1.35,1.15],[-2.25,3.35,-.35,.78],[2.3,3.45,-.3,.8],[-1.3,4.5,-.7,.85],[1.2,4.75,.4,.82],[-.2,4.7,.9,.8]],Xh,{size:.31,dens:1.35,down:1.78,flowers:i([16774876,16771496],.05,.1)}),Of("housecrown",91,[[-.95,3,-.55,.82],[.85,3.2,-.62,.9],[0,3.85,-.45,.92],[-1.25,2.45,-.35,.52],[1.35,2.7,-.2,.55],[-.5,3.6,.15,.52],[.62,3.65,.1,.5]],Ba,{size:.27,dens:1.2,down:1.7})}var kf={treeA:["treeA1","treeA2","treeA3","treeA4"],treeB:["treeB1","treeB2","treeB3"],blossom:["blossom1","blossom2"],palm:["palm1","palm2","palm3"],bush:["bush1","bush2","bush3","bush4"]},My,Sy,Vf="hdW.y += sin(uTime * 3.1 + dot(hdW, vec3(5., 3., 4.))) * .014 * sway;",qh=()=>My||=zn({key:"leaf",leaf:!0,grain:!1,wind:Vf,params:{side:2}}),Yh=()=>Sy||=zn({key:"leaf",leaf:!0,fade:!0,grain:!1,wind:Vf,params:{side:2}}),by=new Jt,io=new cn,wy=new ji,ka=new U,Bf=new U,Ha=class{constructor(t,e,n,s){let r=hr(t),o=Se.get(t);this.p=o,this.h=o.hi[1],this.list=e.map(c=>{let l=c.s||1;return{m:Sf(c),c:new U(c.x,(c.y||0)+this.h*l*.5,c.z),r:this.h*l*.5+1.1,R:(o.hi[0]-o.lo[0])*.5*l,y:(c.y||0)+this.h*l*.66,tone:s?.(c)}});let a=c=>{let l=new $s(r,c,e.length);return l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,l.count=0,l.setColorAt(0,new It(1,1,1)),n.add(l),l};this.m=a(qh()),this.v=a(Yh()),this.v.castShadow=!1,this.sig="",this.all()}put(t,e){e.forEach((n,s)=>{t.setMatrixAt(s,n.m),t.setColorAt(s,n.tone||Ay)}),t.count=e.length,t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0,t.visible=e.length>0}all(){this.put(this.m,this.list),this.put(this.v,this.list.slice(0,1)),this.sig="all"}cull(t,e,n,s){let r="",o=[],a=[];this.list.forEach((c,l)=>{if(io.center.copy(c.c),io.center.y+=e(c.c.x,c.c.z),io.radius=c.r,!t.intersectsSphere(io))return;let u=0;if(s){ka.copy(s).sub(n);let h=Bf.copy(io.center).setY(c.y+e(c.c.x,c.c.z)).sub(n).dot(ka)/ka.lengthSq();u=h<1&&h>0&&Bf.addScaledVector(ka,-h).length()<c.R+.9}(u?a:o).push(c),r+=(u?"!":"")+l+","}),r!==this.sig&&(this.sig=r,this.put(this.m,o),this.put(this.v,a))}low(t){let e=this.m.geometry,n=this.p;e.setDrawRange(0,t>=1?1/0:n.solidI+Math.floor((n.i-n.solidI)*t/18)*18)}},Ay=new It(1,1,1),Hf=i=>wy.setFromProjectionMatrix(by.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)),Ey,$h=()=>Ey||=new he({uniforms:Ot,side:2,vertexShader:`#include <common>
${ke}
attribute vec4 at; attribute vec2 k; uniform sampler2D uNoise, uMap; uniform vec2 uMapRect; uniform vec3 uHero, uSun, uSunC, uSkyC, uGrdC; uniform float uNight, uIsle; uniform mat4 uShadeMat; uniform highp sampler2DShadow uShade; varying vec3 vC; ${Nh}
    void main(){ float an = at.w * 37.7, sc = .72 + .62 * fract(at.w * 91.7); mat2 ro = mat2(cos(an), sin(an), -sin(an), cos(an)); vec3 v = position; v.xz = ro * v.xz * sc; v.y *= sc * (.85 + .4 * fract(at.w * 17.3));
      float h = max(position.y, 0.); vec2 dh = at.xz + v.xz - uHero.xz; float l = length(dh), g = smoothstep(.55, .1, l); v.xz += dh / (l + .01) * g * h * 1.6; v.y -= g * h * .55; float w = uTime * 1.6 + at.x * .55 + at.z * .4; v.x += (sin(w) * .6 + sin(w * 2.7 + at.z) * .3) * h * .22; v += at.xyz;
      vec3 base = hdLawn(at.xz), c = mix(base * .74, base * mix(vec3(1.12, 1.08, .9), vec3(1.55, 1.36, 1.0), k.y) + vec3(.02, .02, 0.), k.x), n = normalize(vec3(sin(an) * .22, 1., cos(an) * .22));
      vec3 s = (uShadeMat * vec4(v + n * .05, 1.)).xyz; float sh = max(texture(uShade, vec3(s.xy, s.z - .0006)), .62 * k.x), cl = 1. - .34 * (1. - uNight) * smoothstep(.50, .64, textureLod(uNoise, v.xz * .0125 + uTime * vec2(-.0042, .0014), 0.).r);
      vec3 dD = c * RECIPROCAL_PI * uSunC * max(dot(n, uSun), 0.) * sh * cl, iD = c * RECIPROCAL_PI * mix(uGrdC, uSkyC, .5 * n.y + .5); float lit = clamp(dot(dD, vec3(.333)) / (dot(c, vec3(.24)) + .002), 0., 1.);
      iD *= mix(vec3(1.), mix(vec3(.80, .92, 1.20), vec3(1.05, 1., .94), lit), 1. - .5 * uNight); vC = dD + iD; if (uNight > .004) vC += c * vec3(1., .60, .24) * textureLod(uMap, v.xz / uMapRect + .5, 0.).a * uNight * smoothstep(4.5, .0, v.y) * (.55 + .45 * n.y);
      vW = v; gl_Position = projectionMatrix * viewMatrix * vec4(hdBend(v), 1.); }`,fragmentShader:`#include <common>
${Ye}
varying vec3 vC; void main(){ gl_FragColor = vec4(hdFog(vC), 1.);
#include <colorspace_fragment>
}`});function Gf(i,t){let e=[],n=[],s=[],r=Gn(4);for(let d=0;d<7;d++){let f=d*2.4+r(),g=.035+r()*.05,v=.13+r()*.09,m=.021+r()*.008,p=.06+r()*.07,y=Math.cos(f)*g,M=Math.sin(f)*g,x=Math.cos(f+1.57+(r()-.5))*m,R=Math.sin(f+1.57+(r()-.5))*m,w=e.length/3;e.push(y-x,-.02,M-R,y+x,-.02,M+R,y+Math.cos(f)*p*.35+x*.8,v*.55,M+Math.sin(f)*p*.35+R*.8,y+Math.cos(f)*p,v,M+Math.sin(f)*p);let C=r();n.push(0,C,0,C,.55,C,1,C),s.push(w,w+1,w+2,w,w+2,w+3)}let o=$h(),a=new Map,c=new Wt(new Float32Array(e),3),l=new Wt(new Float32Array(n),2),u=new Wt(new Uint16Array(s),1),h=[];for(let d of i){let f=`${Math.floor(d[0]/9)},${Math.floor(d[2]/9)}`;(a.get(f)||a.set(f,[]).get(f)).push(d)}for(let d of a.values()){let f=new Ks;f.setAttribute("position",c),f.setAttribute("k",l),f.setIndex(u),f.setAttribute("at",new ri(new Float32Array(d.flat()),4)),f.instanceCount=d.length;let g=0,v=0,m=0;for(let y of d)g+=y[0],v+=y[1],m+=y[2];f.boundingSphere=new cn(new U(g/d.length,v/d.length,m/d.length),9);let p=new Ht(f,o);p.full=d.length,t.add(p),h.push(p)}return h}function Ty(i,t,e,{add:n=!1,seg:s=1,order:r=3}={}){let o=new Ks,a=new Xe(1,1,s,1);o.index=a.index,o.setAttribute("position",a.attributes.position),o.setAttribute("uv",a.attributes.uv),o.setAttribute("at",new ri(new Float32Array(i.flatMap(l=>l.slice(0,4))),4)),o.setAttribute("kk",new ri(new Float32Array(i.flatMap(l=>[l[4]||0,l[5]||0,l[6]||0,l[7]||0])),4)),o.instanceCount=i.length,o.boundingSphere=new cn(new U,80);let c=new Ht(o,new he({uniforms:Ot,transparent:!0,depthWrite:!1,side:pn,blending:n?Qi:bi,vertexShader:`${ke}
uniform float uNight; attribute vec4 at, kk; varying vec2 q; varying vec4 vK; varying float vS, vA;
    vec3 face(vec3 c, vec2 s){ vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), u = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]); return c + r * s.x + u * s.y; }
    void main(){ q = uv * 2. - 1.; vK = kk; vS = at.w; vA = 1.; float t = uTime; vec3 P; ${t} vW = P; gl_Position = projectionMatrix * viewMatrix * vec4(hdBend(P), 1.); }`,fragmentShader:`#include <common>
${Ye}
varying vec2 q; varying vec4 vK; varying float vS, vA; void main(){ vec4 col; float t = uTime; ${e} if (col.a < .004) discard; gl_FragColor = vec4(${n?"col.rgb":"hdFog(col.rgb)"}, col.a);
#include <colorspace_fragment>
}`}));return c.renderOrder=r,c.frustumCulled=!1,c.full=i.length,c}var Zh=i=>`${i} * mix(vec3(1.), vec3(.34, .40, .62), uNight) + ${i} * hdLamp(vW.xz, vW.y)`;function Wf(i,t,e){let n=Gn(31),s=i.scene,r=b=>t.filter(S=>S.n===b),o={swarms:[]},a=On(),c=(b,...S)=>{if(!b.length)return null;let _=Ty(b,...S);return s.add(_),o.swarms.push(_),_},l=(b,S,_=0)=>{let E=[];for(let D=0;D<b*60&&E.length<b;D++){let L=(n()-.5)*52,F=(n()-.5)*40;S(L,F)&&E.push([L,Ve(L,F)+_,F,n()])}return E},u=t.filter(b=>/^(flower|bed|lavbed|cart|tulip)/.test(b.n)),h=[];for(let b=0;b<34;b++){let S=u[Math.floor(n()*u.length)];h.push([S.x,S.y+.55,S.z,n(),Math.floor(n()*4)])}a||c(h,`float s = at.w * 60., T = t * (.55 + at.w * .3) + s; vec3 c = at.xyz + vec3(sin(T) * .9 + sin(T * 2.3) * .35, .22 * sin(T * 1.7) + .12 * sin(t * 5. + s), cos(T * .8) * .7 + sin(T * 1.9) * .3); vec2 d = normalize(vec2(cos(T) * .9 + cos(T * 2.3) * .8, -sin(T * .8) * .56 + cos(T * 1.9) * .57) + .001);
    float f = .25 + abs(sin(t * 9. + s * 3.)) * 1.05, w = abs(position.x) * .30; vec2 side = vec2(-d.y, d.x); vec3 up = vec3(0., 1., 0.); P = c + vec3(side.x, 0., side.y) * sign(position.x) * w * cos(f) + up * w * sin(f) + vec3(d.x, 0., d.y) * position.y * .24; vA = (1. - uNight) * smoothstep(3., 5., length(cameraPosition - c));`,`vec2 p = vec2(abs(q.x), q.y); float a = length((p - vec2(.50, .34)) / vec2(.50, .56)), b = length((p - vec2(.36, -.42)) / vec2(.36, .46)), e = min(a, b); vec3 c = vK.x < .5 ? vec3(1., .72, .12) : vK.x < 1.5 ? vec3(1., .96, .88) : vK.x < 2.5 ? vec3(.36, .62, 1.) : vec3(1., .46, .52); c = pow(c, vec3(2.2)); c = mix(c, c * .22, smoothstep(.72, .95, e)); c = mix(c, vec3(.03, .02, .02), step(p.x, .07)); col = vec4(${Zh("c")}, step(e, 1.) * step(.02, vA));`,{seg:2}),c(l(170,(b,S)=>Ui(b,S)>1&&lr(b,S)>.5&&n()<.6,.3),"float s = at.w * 90.; vec3 c = at.xyz + vec3(sin(t * .31 + s) * .8, .35 + .3 * sin(t * .47 + s * 2.), cos(t * .27 + s * 1.7) * .8); vA = uNight * smoothstep(.1, .9, sin(t * (.9 + at.w) + s)); P = face(c, position.xy * .46 * step(.01, vA));","float d = length(q); col = vec4(vec3(.72, 1., .30) * (exp(-d * d * 60.) * 1.6 + exp(-d * 5.) * .42 * smoothstep(1., .6, d)) * vA, 1.);",{add:!0});let d=[];for(let b of t){let S=(_,E,D,L,F=1)=>{let W=e(b,_,E,D);d.push([W.x,W.y,W.z,n(),L,F])};if(b.n==="lamp"&&S(0,1.63,0,2.7,.75),b.n==="campfire"&&S(0,.5,0,4.6,.8),b.n==="pier"&&S(.56,1.12,5.2,1.7,.7),b.n==="lights")for(let _=0;_<6;_++){let E=(_+.5)/6;S((E-.5)*4,1.92-.5*Math.sin(E*3.14),0,1.1,.5)}if(b.n==="bigtree")for(let _=0;_<9;_++){let E=_*.7,D=1.1+_%3*.55;S(D*Math.cos(E),2.65,D*Math.sin(E),1.35,.42)}if(b.id){let _=i.doorOf(b.id);d.push([_.x-Math.sin(b.r)*.55,b.y+.95,_.z-Math.cos(b.r)*.55,n(),3.4,.42])}}c(d,"vA = uNight * kk.y; P = face(at.xyz, position.xy * kk.x); P += normalize(cameraPosition - P) * .45;","float d = length(q); col = vec4(vec3(1., .56, .20) * (exp(-d * d * 6.) * .30 + exp(-d * d * 70.) * .42) * smoothstep(1., .5, d) * vA, 1.);",{add:!0,order:5}).all=!0;let f=[],g=[];for(let b of r("blossom")){let S=b.s||1;for(let _=0;_<8;_++){let E=n()*6.28,D=Math.sqrt(n())*1.1*S;f.push([b.x+Math.cos(E)*D,b.y,b.z+Math.sin(E)*D,n(),1.9*S])}for(let _=0;_<44;_++){let E=n()*6.28,D=Math.sqrt(n())*1.75*S,L=b.x+Math.cos(E)*D,F=b.z+Math.sin(E)*D;g.push([L,Math.max(Ve(L,F)+.055,Vn+.02),F,n(),n()*6.28])}}let v=`float e = length(vec2(q.x * (1.25 - .35 * q.y), q.y)); vec3 c = mix(vec3(.98, .52, .66), vec3(1., .86, .90), .5 + .5 * q.y) * (.86 + .2 * vS); col = vec4(${Zh("c")} , step(e, .92));`;c(g,"float c = cos(kk.x), s = sin(kk.x); vec2 d = position.xy * vec2(.085, .115) * (.8 + .5 * at.w); P = at.xyz + vec3(d.x * c - d.y * s, .012 * at.w, d.x * s + d.y * c);",v,{order:1}),a||c(f,"float k = fract(t * .085 * (.8 + at.w * .5) + at.w * 7.), s = at.w * 50.; vec3 c = at.xyz + vec3(k * 1.3 + sin(t * 1.3 + s) * .22, kk.x * (1. - k) + .05, sin(t * 1.1 + s * 2.) * .22 + k * .3); float a = t * 2.2 + s, b = t * 1.7 + s; vec2 d = position.xy * vec2(.10, .13) * smoothstep(0., .06, k) * smoothstep(1., .95, k); P = c + vec3(cos(a) * d.x, sin(a) * d.x + sin(b) * d.y, cos(b) * d.y);",v,{order:2});let m=[];for(let b of r("fountain")){let S=e(b,0,1.2,0);for(let _=0;_<90;_++)m.push([S.x,S.y,S.z,n(),_*2.39996,_%3?.34:.62,b.s||1])}c(m,"float k = fract(t * (.9 + at.w * .25) + at.w * 13.), R = kk.y * kk.z; P = at.xyz + vec3(cos(kk.x) * R * k, (.95 * k - (kk.y > .5 ? 1.85 : 1.35) * k * k) * kk.z, sin(kk.x) * R * k); vA = smoothstep(0., .1, k) * smoothstep(1., .8, k); P = face(P, position.xy * vec2(.055, .085) * (1.2 - k * .4));",`float e = length(q); vec3 c = vec3(.86, .97, 1.); col = vec4(${Zh("c")}, smoothstep(1., .5, e) * .85 * vA);`,{order:4});let p=[],y="float n = texture2D(uNoise, q * .13 + vS * 7. + t * .012).r, e = length(q) + (n - .5) * .75, a = smoothstep(1., .15, e) * vA; vec3 c = mix(vec3(.80, .84, .92), vec3(1., .985, .96), smoothstep(-.6, .5, q.y - q.x * .5 + (n - .5))); col = vec4(c * mix(vec3(1.), vec3(.20, .25, .44), uNight), a);";for(let b of t){let S=Se.get(b.n)?.smoke;if(S){let _=e(b,S[0],S[2],-S[1]);for(let E=0;E<7;E++)p.push([_.x,_.y,_.z,n(),E/7,.8+n()*.5])}}c(p,"float k = fract(t * .115 + kk.x), s = at.w * 40.; vec3 c = at.xyz + vec3(k * k * 1.5 + sin(t * .8 + k * 6. + s) * .08 * k, k * 2.3 - .05, -k * .3); vA = smoothstep(0., .10, k) * smoothstep(1., .35, k) * .62; P = face(c, position.xy * (.30 + k * 1.05) * kk.y);",y,{order:4});let M=[];for(let b of r("falls"))for(let S=0;S<12;S++){let _=e(b,(n()-.5)*1.5,-.05,1.95+n()*.35);M.push([_.x,_.y,_.z,n(),S/12])}c(M,"float k = fract(t * .33 + kk.x), s = at.w * 40.; vA = smoothstep(0., .2, k) * smoothstep(1., .3, k) * .55; P = face(at.xyz + vec3(sin(s) * .35 * k, k * .55, k * .25), position.xy * (.45 + k * .75));",y,{order:4});for(let b of r("lighthouse")){let S=new ha(.22,2.6,17,14,1,!0).rotateX(-Math.PI/2).translate(0,0,8.5),_=new he({uniforms:Ot,transparent:!0,depthWrite:!1,side:pn,blending:Qi,vertexShader:`${ke}
varying float k; varying vec3 n; void main(){ k = position.z / 17.; n = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(hdBend(w.xyz), 1.); }`,fragmentShader:`#include <common>
${Ye}
varying float k; varying vec3 n; void main(){ float e = abs(dot(normalize(n), normalize(cameraPosition - vW))); gl_FragColor = vec4(vec3(1., .82, .46) * .20 * uNight * e * e * (1. - k) * (1. - k) * smoothstep(0., .03, k), 1.); }`}),E=new Ie;E.position.copy(e(b,0,4.9,0));for(let D of[0,Math.PI]){let L=new Ht(S,_);L.rotation.y=D,L.renderOrder=6,E.add(L)}s.add(E),i.fx.push(D=>{E.visible=Ot.uNight.value>.03,a||(E.rotation.y+=D*.32)})}let x=Pi(),R=b=>{let S=new Ie,_=En("gull",x),E=[1,-1].map(D=>{let L=En("wing",x);return L.position.set(D*.09,.05,.02),L.scale.x=D,S.add(L),L});return S.add(_),S.scale.setScalar(b),S.rotation.order="YXZ",s.add(S),{g:S,w:E}};if(!a)for(let[b,S,_,E,D]of[[-9,19,6,5.4,.3],[-9,19,6.6,6,.3],[21,13,6.5,5.8,-.26],[24,-10,5.5,7.6,.28],[-24,6,6,6.2,-.27]]){let L=R(1.15),F=n()*6;i.fx.push((W,V)=>{let q=V*D+F+(_>6.3?.5:0),z=_+Math.sin(V*.37+F)*1.4,et=Math.sin(V*.5+F)>-.2?Math.sin(V*7+F)*.5:.12;L.g.position.set(b+Math.cos(q)*z,E+Math.sin(V*.6+F)*.5,S+Math.sin(q)*z),L.g.rotation.set(0,-q+(D>0?0:Math.PI),D>0?-.35:.35),L.w[0].rotation.z=et,L.w[1].rotation.z=-et})}for(let[b,S,_,E,D]of[["pier",-.86,.57,3.6,2.2],["lighthouse",1.2,.42,-.5,.6]])for(let L of r(b)){let F=R(1),W=e(L,S,_,E),V=n()*9;F.g.position.set(W.x,W.y+.1,W.z),F.w[0].rotation.set(0,1.42,.15),F.w[1].rotation.set(0,-1.42,-.15),F.w.forEach(q=>{q.scale.multiplyScalar(.62),q.position.set(q.position.x*.8,.06,.08)}),i.fx.push((q,z)=>{F.g.rotation.y=D+Math.round(Math.sin(z*.23+V)*1.2)*.5*(1-Math.exp(-((z*.23+V)%1.57)*9))})}let w=(b,S)=>{let _=en(b,S);return _>.35&&_<2.2&&Ui(b,S)<-.1&&to(b,S)>.5},C=l(7,(b,S)=>S>1&&w(b,S)).map(([b,,S])=>{let _=En("crab",x);return s.add(_),{m:_,x:b,z:S,a:n()*6,wait:n()*3,v:0,tx:b,tz:S}});if(a?C.forEach(b=>b.m.position.set(b.x,Ve(b.x,b.z),b.z)):i.fx.push((b,S)=>{let _=i.hero;for(let E of C){let D=_?Math.hypot(_.x-E.x,_.z-E.z):9;if(E.wait-=b,D>22)continue;if(E.wait<0||D<1.7&&E.v<1){let q=D<1.7;for(let z=0;z<10;z++){let et=q?Math.atan2(E.z-_.z,E.x-_.x)+(Math.random()-.5)*2.2:Math.random()*6.28,at=q?1.8:.5+Math.random()*.9,ht=E.x+Math.cos(et)*at,Rt=E.z+Math.sin(et)*at;if(w(ht,Rt)){E.tx=ht,E.tz=Rt,E.v=q?2.6:.7;break}}E.wait=1.5+Math.random()*3.5}let L=E.tx-E.x,F=E.tz-E.z,W=Math.hypot(L,F),V=W>.03;if(V){let q=Math.min(W,E.v*b);E.x+=L/W*q,E.z+=F/W*q;let z=Math.atan2(-F,L);Math.cos(z)<0&&(z+=Math.PI),E.a+=Math.atan2(Math.sin(z-E.a),Math.cos(z-E.a))*Math.min(1,b*10)}else E.v=0;E.m.position.set(E.x,Ve(E.x,E.z)+(V?Math.abs(Math.sin(S*22))*.025:0),E.z),E.m.rotation.set(0,E.a,V?Math.sin(S*22)*.07:0)}}),!a){let b=En("fish",x),S=[0,1].map(()=>{let F=new Ht(new Xe(1,1).rotateX(-Math.PI/2),new he({uniforms:{...Ot,k:{value:1}},transparent:!0,depthWrite:!1,vertexShader:`${ke}
varying vec2 q; void main(){ q = uv * 2. - 1.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(hdBend(w.xyz), 1.); }`,fragmentShader:`#include <common>
${Ye}
uniform float k; varying vec2 q; void main(){ float d = length(q), a = smoothstep(.16, .0, abs(d - k * .85)) + .6 * smoothstep(.10, .0, abs(d - k * .5)); gl_FragColor = vec4(mix(vec3(1.), vec3(.35, .5, .8), uNight), a * (1. - k) * .9); }`}));return F.visible=!1,F.renderOrder=2,s.add(F),F});b.visible=!1,b.rotation.order="YXZ",s.add(b);let _=-2,E=0,D=0,L=0;i.fx.push(F=>{if(_+=F/.95,S.forEach((W,V)=>{let q=(_-(V?.92:.04))/.9;W.visible=q>0&&q<1,W.material.uniforms.k.value=q;let z=.5+q*1;W.scale.set(z,1,z)}),_>=0&&_<=1){b.visible=!0;let W=(_-.5)*1.5;b.position.set(E+Math.sin(L)*W,Vn-.25+1.15*4*_*(1-_),D+Math.cos(L)*W),b.rotation.set((_-.5)*2.4+Math.PI*0,L,Math.sin(_*9)*.15),b.rotation.y=L+Math.PI*0}else b.visible=!1;if(_>2.2){_=-1.5-Math.random()*3;let W=i.focus;for(let V=0;V<24;V++){let q=W[0].x+(Math.random()-.5)*20,z=W[2].x+(Math.random()-.5)*15;if(en(q,z)<-1.1&&en(q,z)>-5){E=q,D=z,L=Math.random()*6.28,S[0].position.set(E-Math.sin(L)*.7,Vn+.03,D-Math.cos(L)*.7),S[1].position.set(E+Math.sin(L)*.7,Vn+.03,D+Math.cos(L)*.7),_=-.4;break}}}})}return o.low=b=>{for(let S of o.swarms)S.geometry.instanceCount=S.all?S.full:Math.ceil(S.full*(b?1:.55))},Qe.level||o.low(0),o}function Xf(i,t){i.map?.depthTexture?.dispose(),i.map?.dispose();let e=new ts(t,t,Nn);e.compareFunction=Vr,e.minFilter=e.magFilter=ye,i.mapSize.set(t,t),i.map=new gn(t,t,{depthTexture:e}),i.camera.updateProjectionMatrix(),i.needsUpdate=!0,Ot.uShade.value=e}var Cy=(i,t,e)=>new U(i,t,e);function Ry(i){let t=Gn(20),e=[],n=i.map(o=>{let a=Se.get(o.n),c=o.s||1,l=a?a.box||[a.lo[0],a.hi[0],a.lo[2],a.hi[2]]:[0,.3,-.3,.3];return[o.x,o.z,rr.has(o.n)?.5:ai[o.n]?ai[o.n]*c+.15:Math.max(l[1],l[3],-l[2])*c*.92]}),s=Ri.map(o=>[o.x+Math.sin(o.r)*2.6,o.z+Math.cos(o.r)*2.6,1.9]);for(let[o,a,[c,l],u,[h,d],f]of Ih){let g=[],v=rr.has(o);for(let m=0,p=0;p<a&&m<a*40;m++){let y=(t()-.5)*54,M=(t()-.5)*42,x=v&&o!=="shell"&&o!=="rockB"?Ui(y,M)-.1:en(y,M);if(x<h||x>d||lr(y,M)<u||to(y,M)<.4)continue;let R=o.startsWith("tree")||o==="blossom";n.some(([w,C,b])=>Math.hypot(w-y,C-M)<b+(R?.75:v?.1:.4))||s.some(([w,C,b])=>Math.hypot(w-y,C-M)<b*(v?.5:1))||g.some(([w,C])=>Math.hypot(w-y,C-M)<f)||R&&M>4&&t()<.45||(g.push([y,M]),e.push({n:o,x:y,z:M,r:t()*6.28,s:c+(l-c)*t()}),p++,v||n.push([y,M,R?.9:.4]))}}for(let[o,a,c,l,u]of Ph)for(let h=0;h<l;h++){let d=h*2.4+t(),f=c*Math.sqrt((h+t())/l),g=o+Math.cos(d)*f*1.25,v=a+Math.sin(d)*f*.9;Ui(g,v)>1&&lr(g,v)>.1&&!n.some(([m,p,y])=>Math.hypot(m-g,p-v)<y+.1)&&e.push({n:t()<.12?"flowerW":u,x:g,z:v,r:t()*6.28,s:.85+.4*t()})}let r=o=>Ri.some(a=>{let c=o.x-a.x,l=o.z-a.z,u=c*Math.sin(a.r)+l*Math.cos(a.r);return u>0&&u<13&&Math.abs(c*Math.cos(a.r)-l*Math.sin(a.r))<2});return e.filter(o=>!/^(tree|blossom|palm|bush)/.test(o.n)||!r(o))}function Iy(i,t){let e=[],n=t.filter(s=>s.id||ai[s.n]>.9).map(s=>[s.x,s.z,(ai[s.n]||1.5)*(s.s||1)]);for(let s=0;s<46e3;s++){let r=(i()-.5)*54,o=(i()-.5)*42,a=Ui(r,o);if(a<.86||to(r,o)<.12)continue;let c=lr(r,o),l=Math.max(1-Math.abs(c-.1)/.16,1-Math.abs(a-1)/.16);(c<-.04?Di(r,o)<0||i()>.1:i()>(l>0?1:.4))||n.some(([u,h,d])=>Math.abs(u-r)<d&&Math.abs(h-o)<d&&Math.hypot(u-r,h-o)<d)||e.push([r,Ve(r,o),o,i()])}return e}var Jh={bigtree:"bigcrown",treehouse:"housecrown"};async function Py(){let i=new Ys,t=new kr,e=new Xe(1,1),n=new ts(1,1,Nn),s=ae.renderer;t.castShadow=!0,i.add(t,new Js),n.compareFunction=Vr;let r=new Oe,o=d=>{let f=new $s(e,d,1);return f.setColorAt(0,Yf),f};i.add(new Ht(e,Pi()),new Ht(e,Lh()),o(qh()),o(Yh()),new Ht(e,Fh()),new Ht(e,Oh()),new Ht(e,$h()),new Ht(e,$f()));let a=s.compileAsync(i,r),c=new Ys,l=new gn(1,1),u=d=>new Nr({depthPacking:mh,side:d});c.add(t.clone(),new Js,new Ht(e,u(1)),new Ht(e,u(2)),o(u(2))),s.setRenderTarget(l);let h=s.compileAsync(c,r);s.setRenderTarget(null),await Promise.all([a,h]),l.dispose()}var qf=class{constructor(){this.scene=new Ys,this.cam=new Oe(24,1,.5,420),this.walkers=new Set,this.fx=[],this.doors={},this.lods=[],this.crowds=[],this.grass=[],this.view(),this.ray=new ma,this.nightWant=null,this.night=new ve(0,1.2)}async lay(){ff();let t=this.warm=Py();this.data=Promise.all([yf(),pf()]),this.data.catch(()=>{}),cf();let e=this.fixed=[...Ri,...Rh.map(([r,o,a,c=0,l=1])=>({n:r,x:o,z:a,r:c,s:l}))],n=[];for(let r of e)r.n==="lamp"&&n.push([r.x,r.z,2.5,1]),r.n==="campfire"&&n.push([r.x,r.z,3.4,1.3]),r.n==="lights"&&n.push([r.x,r.z,2.8,.7]),r.n==="bigtree"&&n.push([r.x,r.z,4,.8]),r.id&&n.push([r.x+Math.sin(r.r)*1.9,r.z+Math.cos(r.r)*1.9,2.4,.8]),r.n.startsWith("cottage")&&n.push([r.x,r.z+1.2,1.7,.6]);mf(n),Uh(),this.ground=xf(),this.sea=vf(),this.scene.add(this.ground,this.sea),this.sun=new kr(16773328,2.6),this.sun.position.set(-22,34,33),this.sun.castShadow=!0;let s=this.sun.shadow;s.camera.left=-36,s.camera.right=36,s.camera.top=30,s.camera.bottom=-30,s.camera.near=1,s.camera.far=110,Xf(s,Qe.level===0?2048:4096),s.bias=-6e-4,s.normalBias=.05,s.autoUpdate=!1,this.sky=new Js(13627135,14206874,1.85),this.scene.add(this.sun,this.sun.target,this.sky),this.light(0),await t.catch(()=>{})}async load(){zf(),await this.data,await ln();let t=this.fixed,e=this.scene,n=Ry(t);await ln();let s=this.all=[...t,...n],r=(x,R,w)=>[x.x+(R*Math.cos(x.r||0)+w*Math.sin(x.r||0))*(x.s||1),x.z+(-R*Math.sin(x.r||0)+w*Math.cos(x.r||0))*(x.s||1)],o=[];for(let x of s){let R=en(x.x,x.z),w=R<0;if(x.y=x.n==="lily"?Vn+.02:x.n==="boat"&&w?Vn+.02:x.n.startsWith("bridge")?-.03:x.n==="pier"?.02:Ve(x.x,x.z)-(x.id?.04:.01),x.n==="pier")for(let C of[-.2,1.7,3.6,5.2])for(let b of[-.85,.85])o.push([...r(x,b,C),.17]);if(R<.4&&x.n.startsWith("rock")&&o.push([x.x,x.z,(x.n==="rockA"?.5:.2)*(x.s||1)]),x.n==="boat"&&w)for(let C of[-.6,-.2,.2,.6])o.push([...r(x,C,0),.4-Math.abs(C)*.25])}for(let x of s)if(x.n==="falls")for(let R of[-.45,0,.45])o.push([...r(x,R,2.05),.34]);Uh(o),await ln(),If(s),await ln();let a=Pi(),c=new Set(["clover","tulip","reed","flowerY","flowerP","flowerW","shell","starfish","lily","rockB"]),l=new Set(["cafe","parasol"]),u=new Map,h=new Map,d=Gn(77);for(let x of s){let R=kf[x.n];if(R||x.n==="treeC"||x.n==="hedge"){let C=R?R[Math.floor(d()*R.length)]:x.n;(h.get(C)||h.set(C,[]).get(C)).push(x);continue}Jh[x.n]&&h.set(Jh[x.n],[...h.get(Jh[x.n])||[],x]);let w=`${Math.floor(x.x/8)},${Math.floor(x.z/8)},${c.has(x.n)?1:l.has(x.n)?2:0}`;(u.get(w)||u.set(w,[]).get(w)).push(x)}let f=this.world=new Ie;e.add(f),this.sprout();let g=(x,R,w)=>{let C=new Ht(x,R);return C.castShadow=w,C.receiveShadow=!0,C.matrixAutoUpdate=!1,f.add(C),C},v=[];for(let x of Ff(Gn(5),v))g(x,a,!1);await ln();let m=([x])=>{let[R,w]=x.split(",").map(Number);return Math.hypot(R*8+4-Ii[0],w*8+4-Ii[1])};for(let[x,R]of[...u].sort((w,C)=>m(w)-m(C))){let w=Tf(R),C=Af(R),b=w.index,S=g(w,x.endsWith("2")?Lh():a,!x.endsWith("1")),_=E=>w.setIndex(E?C:b);w.computeBoundingSphere(),w.boundingSphere.radius+=3,_(this.afar),this.lods.push(_),this.grow(S,R[0].y),await ln()}let p=()=>new It().setHSL(.5,0,.5).setRGB(.92+d()*.16,.94+d()*.12,.9+d()*.16);for(let[x,R]of h){let w=new Ha(x,R,f,p);this.crowds.push(w),this.grow(w.m),await ln()}this.grass=Gf([...Iy(Gn(6),s),...v],f),await ln();for(let x of Ri){let R=Se.get(x.n).door,w=Math.cos(x.r),C=Math.sin(x.r),b=x.s||1,S=R[0]-R[3]/2,_=-R[1]+.012,E=En(x.n+".door",a);E.position.set(x.x+(S*w+_*C)*b,x.y+R[2]*b,x.z+(-S*C+_*w)*b),E.rotation.y=x.r,E.scale.setScalar(b),e.add(E),this.doors[x.id]={m:E,r:x.r,a:new ve(0,9)}}this.fx.push(x=>{for(let R in this.doors){let w=this.doors[R];w.m.rotation.y=w.r-w.a.step(x)}});let y=new Ie;this.scene=y,this.moving(s);let M=new Oa("tom",0,0);y.add(M.root),this.scene=e,await ln(),await ae.renderer.compileAsync(y,this.cam,e).catch(()=>{}),e.add(y),this.quality(Qe.level),await ln(),this.prime(),y.remove(M.root)}sprout(){this.shoots=new Set;let t=0;this.fx.push(e=>{if(this.shoots){for(let n of this.shoots){let s=n.s.step(e);n.m.scale.y=Math.max(.02,s),n.m.position.y=n.y*(1-n.m.scale.y),n.m.updateMatrix(),Math.abs(s-1)<.002&&Math.abs(n.s.v)<.02&&(n.m.scale.y=1,n.m.position.y=0,n.m.updateMatrix(),this.shoots.delete(n),t=0,this.shoots.size||this.shade())}this.shoots.size&&++t%12===0&&this.shade()}})}grow(t,e=0){if(On())return;let n=new ya(.02,9,.62);n.t=1,t.scale.y=.02,t.updateMatrix(),this.shoots.add({m:t,y:e,s:n})}shade(){this.shadeDue=this.sun.shadow.needsUpdate=!0}prime(){let t=ae.renderer,e=[],n=this.afar;for(let s of["uMat","uMap","uNoise"])t.initTexture(Ot[s].value);this.shade(),this.see(),this.scene.traverse(s=>{s.isMesh&&(e.push([s,s.frustumCulled,s.visible]),s.frustumCulled=!1,s.visible=!0)}),t.setViewport(0,0,1,1);for(let s of this.lods)s(!n);this.render(t);for(let s of this.lods)s(n);for(let[s,r,o]of e)s.frustumCulled=r,s.visible=o;t.setViewport(0,0,ae.w,ae.h)}moving(t){let e=o=>t.filter(a=>a.n===o),n=Pi(),s=(o,a,c,l)=>{let u=Math.cos(o.r||0),h=Math.sin(o.r||0),d=o.s||1;return Cy(o.x+(a*u+l*h)*d,o.y+c*d,o.z+(-a*h+l*u)*d)};for(let o of e("windmill")){let a=En("blades",n),c=new Ie;c.position.copy(s(o,0,2.55,1.28)),c.rotation.y=o.r,c.scale.setScalar(o.s),c.add(a),this.scene.add(c),this.fx.push(l=>{a.rotation.z-=l*.55})}for(let o of e("greenhouse")){let a=new Ht(new Xe(2.2,1,1,14),zn({key:"glass",tint:!1,grain:!1,params:{transparent:!0,opacity:.32,color:13235455,depthWrite:!1}})),c=a.geometry.attributes.position,l=a.geometry.attributes.normal;for(let u=0;u<c.count;u++){let h=(c.getY(u)+.5)*Math.PI;c.setXYZ(u,c.getX(u),.3+1.3*Math.sin(h)**.8,.72*Math.cos(h)),l.setXYZ(u,0,Math.sin(h),Math.cos(h))}a.position.set(o.x,o.y,o.z),a.rotation.y=o.r,a.renderOrder=3,this.scene.add(a)}for(let o of e("falls")){let a=new he({uniforms:Ot,vertexShader:`${ke}
varying vec2 q; void main(){ q = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(hdBend(w.xyz), 1.); }`,fragmentShader:`#include <common>
${Ye}
varying vec2 q; void main(){ float x = q.x + (texture2D(uNoise, vec2(q.x * .5, q.y * .3 + uTime * .25)).r - .5) * .10, a = texture2D(uNoise, vec2(x * 1.15, q.y * .16 + uTime * .36)).r, b = texture2D(uNoise, vec2(x * 2.6 + .3, q.y * .22 + uTime * .58)).r, s = a * .5 + b * .5, e = abs(q.x - .5) * 2.;
        if (e > .86 + (b - .5) * .55 + .10 * q.y) discard; vec3 c = mix(vec3(.05, .43, .60), vec3(.34, .80, .88), smoothstep(.34, .50, s)); c = mix(c, vec3(.96, 1., 1.), smoothstep(.50, .62, s + .10 * smoothstep(.5, 1., e))); c = mix(c, vec3(.10, .55, .68), smoothstep(.80, .98, q.y) * .55); c = mix(c, vec3(1.), smoothstep(.30, .02, q.y + (s - .5) * .5)); c *= .86 + .2 * smoothstep(1., .2, e); c *= mix(vec3(1.), vec3(.12, .2, .42), uNight); gl_FragColor = vec4(hdFog(c), 1.);
#include <colorspace_fragment>
}`}),c=new Xe(1.25,1,6,16),l=c.attributes.position;for(let h=0;h<l.count;h++){let d=l.getY(h)+.5;l.setXYZ(h,l.getX(h)*(1.15-.2*d),d*2.35-.2,2-.95*Te(.55,1.05,d)-.22*(l.getX(h)*1.6)**2+.1)}let u=new Ht(c,a);u.position.copy(s(o,0,0,0)),u.rotation.y=o.r,u.scale.setScalar(o.s),this.scene.add(u)}for(let o of e("campfire"))this.scene.add(Hy(s(o,0,.22,0),.62));this.life=Wf(this,t,s),Ef("cloud",.16);let r=Gn(9);this.clouds=Array.from({length:34},(o,a)=>{let c=En("cloud",$f());return c.position.set((r()-.5)*110,31+r()*22,(r()-.5)*74),c.scale.set(1.5+r()*1.5,1+r()*.7,1.3+r()),c.rotation.y=(r()-.5)*.9,c.renderOrder=6,this.scene.add(c),c}),this.puff=new ve(0,2.6),this.puff.t=1,this.fx.push(o=>{Ga.value=Math.min(Ga.value,this.puff.step(o));for(let a of this.clouds)a.position.x+=o*.35,a.position.x>62&&(a.position.x-=124),a.visible=this.camY>26&&Ga.value>.01})}doorOf(t){let e=Ri.find(c=>c.id===t),n=Se.get(e.n).door,s=e.s||1,r=-n[1]+.75,o=Math.cos(e.r),a=Math.sin(e.r);return{x:e.x+(n[0]*o+r*a)*s,z:e.z+(-n[0]*a+r*o)*s,r:e.r,b:e,top:Se.get(e.n).hi[1]*s,w:n[3]*s,h:n[4]*s,dx:e.x+(n[0]*o-n[1]*a)*s,dz:e.z+(-n[0]*a-n[1]*o)*s,y:e.y+n[2]*s}}quality(t){t&&Math.min(ae.w,ae.h)<600&&(t=1);let e=[.55,.8,1][t];this.leafK=e,this.grassK=[.42,.75,1][t],this.dens(),this.life?.low(t);let n=t?4096:2048,s=this.sun.shadow;s.mapSize.x!==n&&(Xf(s,n),this.shadeDue=!0)}dens(){let t=this.afar;for(let e of this.crowds)e.low(this.leafK*(t?.72:1));for(let e of this.grass)e.geometry.instanceCount=Math.ceil(e.full*this.grassK*(t?.5:1))}add(t){return this.walkers.add(t),this.scene.add(t.root),t}drop(t){this.walkers.delete(t),this.scene.remove(t.root)}view(){this.shot=null,this.shotK=0,this.toShot=0,this.from=null,this.mix=1,this.k0=0,this.over=0,this.dist=28,this.pose={},this.free={yaw:0},this.at=null,this.held=this.home=!1,this.focus=[new ve(Ii[0],5),new ve(0,5),new ve(Ii[1],5)],this.look=[new ve(di[0],5),new ve(di[1],5)],this.zoom=new ve(0,7)}lens(){let t=ae.w/ae.h,e=this.tan=Math.tan(this.cam.fov*Math.PI/360),n=this.zoom.t/this.far;this.base=(t<.8?25:t<1.2?27:28.5)*(ae.h<480?.8:1),this.near=Math.log(.55),this.far=Math.log(Math.max(88,24.5/(e*t))/this.base),this.wide=Math.log(Math.max(88,16.5/(e*t))/this.base),n>.5&&this.zoom.set(n*this.far)}unit(t=this.dist){return 2*this.tan*t/ae.h}fly(t,e=1.2,n=er.inOut){return this.shot={...this.shot||{},...t},this.blend(1,e,n)}land(t=1.2,e=er.inOut){return this.blend(0,t,e)}jump(t){this.moveCam?.stop(),this.shot=t,this.toShot=1,this.from=null,this.mix=1}blend(t,e,n){this.from=this.pose.dist?{...this.pose}:null,this.k0=this.shotK,this.toShot=t,this.moveCam?.stop(),this.mix=0,On()&&(this.from=null,this.fade());let s=this.moveCam=Mh(e,r=>{this.mix=r,r>=1&&(this.from=null)},{ease:n});return s.then(()=>s)}fade(){ae.renderer.domElement.animate([{opacity:0},{opacity:1}],260)}zoomTo(t,e=7,n=null){this.zoom.w=e,this.zoom.t=Ee(t,this.near,this.far),this.home=!1,this.at=n&&[n[0]-ae.w/2,n[1]-ae.h/2]}whole(t){if(this.zoomTo(t?this.wide:0,t?4.6:5.2),this.home=t,this.look.forEach((e,n)=>{e.w=4.6,t&&(e.t=di[n])}),On()){if(this.zoom.set(this.zoom.t),t)for(let e of this.look)e.set(e.t);this.fade()}}edge(t,e){let n=this.unit()*(t?ae.h/2/Math.sin(1):ae.w/2);return Math.max(0,(t?17:24)-n*.86)+e}pan(t,e){let n=this.unit();this.held=!0,this.at=null,[-t*n,-e*n/Math.sin(this.pose.pitch)].forEach((s,r)=>{let o=this.look[r],a=o.x-di[r],c=a*s>0?Math.max(0,Math.abs(a)-this.edge(r,5)):0;o.set(o.x+s/(1+c))})}glide(t,e){let n=this.unit();this.held=!1,[-t*n,-e*n/Math.sin(this.pose.pitch)].forEach((s,r)=>{let o=this.look[r],a=this.edge(r,5);o.w=4,o.v=s,o.t=di[r]+Ee(o.x+s/4-di[r],-a,a)})}camera(t){let e=this.focus,n=this.look,s=this.zoom,r=this.hero,o=this.pose;r&&(e[0].t=r.x+r.vx*.32,e[1].t=r.y.x,e[2].t=r.z+r.vz*.28);for(let b of e)b.step(t);let a=this.unit();s.step(t);let c=Ee(s.x/this.near),l=Math.max(0,s.x/this.far),u=this.dist=this.base*Math.exp(s.x),h=this.over=Te(.25,.68,l),d=a-this.unit();if(h<=0)n.forEach((b,S)=>{b.set(e[S*2].x),this.home&&(b.t=di[S])});else for(let b=0;b<2;b++){let S=n[b];if(this.at&&d){let _=this.at[b]*d*(b?1.2:1);S.x+=_,S.t+=_}if(!this.held&&Math.abs(s.x-s.t)>.004){let _=this.edge(b,0);S.t=di[b]+Ee(S.t-di[b],-_,_)}this.held||S.step(t)}let f=this.free;f.x=Ke(e[0].x,n[0].x,h),f.y=Ke(e[1].x+.5,0,h),f.z=Ke(e[2].x-.2,n[1].x,h),f.dist=u,f.pitch=.8-.2*Te(0,1,c)+.18*Te(0,1,l);let g=this.from,v=this.toShot?this.shot:f,m=g?this.mix:1;this.shotK=Math.max(h,Ke(this.k0,this.toShot,this.mix));for(let b of Ly)o[b]=g?Ke(g[b],v[b],m):v[b];o.dist=g?Math.exp(Ke(Math.log(g.dist),Math.log(v.dist),m)):v.dist;let{x:p,y,z:M,pitch:x,yaw:R,dist:w}=o;Ot.uFocus.value.set(p,y,M),Ot.uBend.value=.0022*(1-Te(34,80,w)),Ot.uFogRange.value.set(w+46,w+170),this.cam.position.set(p+Math.sin(R)*Math.cos(x)*w,y+Math.sin(x)*w,M+Math.cos(R)*Math.cos(x)*w),this.cam.lookAt(p,y,M),this.camY=this.cam.position.y;let C=w>(this.afar?54:60);if(ae.view(C?1:0),C!==this.afar){this.afar=C;for(let b of this.lods)b(C);this.dens()}this.cam.updateMatrixWorld()}light(t){let e=new Date().getHours()+new Date().getMinutes()/60,n=this.nightWant??(e<6||e>19?1:e>17.5?Te(17.5,19,e):e<7?1-Te(6,7,e):0);this.night.t=n,this.first!==!1&&(this.night.set(n),this.first=!1);let s=this.night.step(t);Ot.uNight.value=s,this.sun.color.set(16773328).lerp(Yf,s),this.sun.intensity=Ke(2.6,.62,s),this.sky.color.set(13627135).lerp(Oy,s),this.sky.groundColor.set(14206874).lerp(By,s),this.sky.intensity=Ke(1.85,.95,s),Ot.uFog.value.set(9428969).lerp(zy,s),Ot.uRim.value.set(16773839).lerp(ky,s),ae.renderer.setClearColor(Ot.uFog.value,1),Ot.uSunC.value.copy(this.sun.color).multiplyScalar(this.sun.intensity),Ot.uSkyC.value.copy(this.sky.color).multiplyScalar(this.sky.intensity),Ot.uGrdC.value.copy(this.sky.groundColor).multiplyScalar(this.sky.intensity),Ot.uShadeMat.value=this.sun.shadow.matrix}update(t,e){Ot.uTime.value=e,this.light(t),this.logic?.(t,e),this.camera(t),this.after?.(t,e),this.see();for(let n of this.fx)n(t,e)}resize(t,e){this.cam.aspect=t/e,this.cam.fov=t<e?27:24,this.cam.updateProjectionMatrix(),this.lens()}render(t){Ot.uIsle.value=1,t.render(this.scene,this.cam),Ot.uIsle.value=0,this.shadeDue=!1}see(){let t=this.hero,e=this.shotK<.3&&t;t&&Ot.uHero.value.set(t.x,t.y.x+.55+or(t.x,t.z),t.z),e||(Ot.uHero.value.y-=60);let n=Hf(this.cam);for(let s of this.crowds)this.shadeDue?s.all():s.cull(n,or,this.cam.position,e?Ot.uHero.value:null)}aim(t,e){return this.ray.setFromCamera(Dy.set(t/ae.w*2-1,1-e/ae.h*2),this.cam),this.ray.ray}pick(t,e){let{origin:n,direction:s}=this.aim(t,e),r=0;for(let o=0;o<160;o++){let a=n.x+s.x*r,c=n.y+s.y*r,l=n.z+s.z*r,u=Ve(a,l)+or(a,l),h=c-Math.max(u,Vn);if(h<.02)return[a,l];r+=Math.max(.03,h*.7)}return r=-n.y/Math.min(s.y,-.05),[n.x+s.x*r,n.z+s.z*r]}houses(){return this.shells||=Ri.map(t=>{let e=new Ht(hr(t.n),Fy()),n=e.a=new ve(0,11);return e.position.set(t.x,t.y,t.z),e.rotation.y=t.r,e.scale.setScalar(t.s||1),e.visible=!1,e.renderOrder=2,e.name=t.id,e.solid=Ny(Se.get(t.n)),this.scene.add(e),this.fx.push(s=>{e.material.uniforms.a.value=n.step(s),e.visible=n.x>.01}),e})}hit(t,e,n=0){let s=null,r=1e9;for(let o=0;o<(n?5:1)&&!s;o++){let{origin:a,direction:c}=this.aim(t+(o%2?n*(o-2):0),e+(o&&o%2===0?n*(o-3):0));for(let l of this.houses()){let u=l.position,h=l.scale.x,d=Math.cos(l.rotation.y),f=Math.sin(l.rotation.y),g=(a.x-u.x)/h,v=(a.y-u.y-or(u.x,u.z))/h,m=(a.z-u.z)/h,p=l.solid(g*d-m*f,v,g*f+m*d,c.x*d-c.z*f,c.y,c.x*f+c.z*d)*h;p<r&&(r=p,s=l.name)}}return s}glow(t){if(this.lit!==t){this.lit=t;for(let e of this.houses()){let n=e.name===t,s=this.doors[e.name].a;e.a.t=n?1:0,s.t<1&&(s.t=n?.5:0)}}}mark(t,e){(this.spot||=this.ring(()=>!this.hero?.path.length)).put(t,e)}hint(t,e){let n=this.lure||=this.ring(()=>!1);t===void 0?n.A.t=0:n.put(t,e)}ring(t){let e=new Ht(new Xe(1.5,1.5,6,6).rotateX(-Math.PI/2),new he({uniforms:{...Ot,a:{value:0},g:{value:0}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,vertexShader:`${ke}
varying vec2 q; void main(){ q = uv * 2. - 1.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(hdBend(w.xyz), 1.); }`,fragmentShader:`${Ye}
varying vec2 q; uniform float a, g; void main(){ float l = length(q), r = .42 * g, e = smoothstep(.09, .055, abs(l - r)); float o = smoothstep(.05, .02, abs(l - r - .30 * fract(uTime * .9))) * (1. - fract(uTime * .9)) * step(.9, g); gl_FragColor = vec4(1., .97, .86, a * (e * .95 + o * .6)); }`}));e.renderOrder=1,this.scene.add(e);let n=new ve(0,12),s=new ve(0,9),r=e.material.uniforms;return this.fx.push(o=>{t()&&(n.t=0),r.a.value=n.step(o),r.g.value=s.step(o),e.visible=n.x>.01,e.visible&&e.scale.setScalar(Math.max(1,this.pose.dist/42))}),{A:n,put(o,a){e.position.set(o,no(o,a)+.03,a),s.set(.1).t=1,s.v=14,n.set(.2).t=1}}}screen(t,e,n){let s=Uy.set(t,e+or(t,n),n).project(this.cam);return[(s.x+1)/2*ae.w,(1-s.y)/2*ae.h,s.z<1]}},di=[1,-.5],Ly=["x","y","z","pitch","yaw"],Dy=new rt,Uy=new U;function Ny({pos:i,idx:t,lo:e,hi:n}){let r=new Uint8Array(27e3),o=[0,1,2].map(l=>30/(n[l]-e[l]+.02)),a=(l,u,h)=>{let d=(l-e[0]+.01)*o[0]|0,f=(u-e[1]+.01)*o[1]|0,g=(h-e[2]+.01)*o[2]|0;return d<0||f<0||g<0||d>=30||f>=30||g>=30?-1:(f*30+g)*30+d},c=.5/Math.max(...o);for(let l=0;l<t.length;l+=3){let u=t[l]*3,h=t[l+1]*3,d=t[l+2]*3,f=Math.max(Math.hypot(i[u]-i[h],i[u+1]-i[h+1],i[u+2]-i[h+2]),Math.hypot(i[u]-i[d],i[u+1]-i[d+1],i[u+2]-i[d+2])),g=Math.ceil(f/c/1.6)||1;for(let v=0;v<=g;v++)for(let m=0;m<=g-v;m++){let p=v/g,y=m/g,M=1-p-y,x=a(i[u]*M+i[h]*p+i[d]*y,i[u+1]*M+i[h+1]*p+i[d+1]*y,i[u+2]*M+i[h+2]*p+i[d+2]*y);x>=0&&(r[x]=1)}}return(l,u,h,d,f,g)=>{let v=(y,M,x)=>{let R=(e[x]-y)/(M||1e-9),w=(n[x]-y)/(M||1e-9);m=Math.max(m,Math.min(R,w)),p=Math.min(p,Math.max(R,w))},m=0,p=1e9;v(l,d,0),v(u,f,1),v(h,g,2);for(let y=m;y<p;y+=c){let M=a(l+d*y,u+f*y,h+g*y);if(M>=0&&r[M])return y}return 1/0}}var Fy=()=>new he({uniforms:{...Ot,a:{value:0}},transparent:!0,depthWrite:!1,blending:Qi,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`${ke}
varying vec3 n, e; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; n = normalize(mat3(modelMatrix) * normal.xyz); e = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * vec4(hdBend(w.xyz), 1.); }`,fragmentShader:"varying vec3 n, e; uniform float a; void main(){ gl_FragColor = vec4(vec3(1., .82, .48) * a * (.07 + .26 * pow(1. - max(dot(normalize(n), normalize(e)), 0.), 2.)), 1.); }"}),Yf=new It(9417471),Oy=new It(4875192),By=new It(2568783),zy=new It(995157),ky=new It(8364799),Ga={value:1},Vy,$f=()=>Vy||=zn({key:"cloud",grain:!1,rim:!1,uniforms:{uCloud:Ga},fragmentHead:"uniform float uCloud;",color:"diffuseColor.rgb = mix(vec3(.66, .79, 1.), vec3(1., .995, .98), smoothstep(-1.1, .75, vO.y + (texture2D(uNoise, vO.xz * .11).r - .5) * 1.6)); hdGlow = .62 * (1. - uNight * .8); { float hd = length(vW - cameraPosition), fz = texture2D(uNoise, vO.xy * .23 + vO.z * .17).r - .5, ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))); if (smoothstep(8., 34., hd) * uCloud * smoothstep(.02, .60, dot(normalize(vNormal), normalize(vViewPosition)) + fz * .9) < ign) discard; }"});function Hy(i,t){let e=new Ht(new Xe(1.1,1.5).translate(0,.75,0),new he({uniforms:Ot,transparent:!0,depthWrite:!1,vertexShader:`${ke}
varying vec2 q; void main(){ q = uv; vec3 c = hdBend((modelMatrix * vec4(0., 0., 0., 1.)).xyz); float k = length(modelMatrix[0].xyz); vec4 v = viewMatrix * vec4(c, 1.); v.xy += position.xy * k; v.z += .3; vW = c; gl_Position = projectionMatrix * v; }`,fragmentShader:`#include <common>
${Ye}
varying vec2 q; void main(){ vec2 p = vec2((q.x - .5) * 2., q.y); float n = texture2D(uNoise, vec2(p.x * .12, p.y * .16 - uTime * .42)).r - .5; p.x += n * 1.1 * p.y; float w = .62 * sqrt(max(p.y + .03, 0.)) * (1. - p.y) * 1.9; float d = w - abs(p.x); if (d < 0.) discard; vec3 c = mix(vec3(1., .28, .06), vec3(1., .62, .08), smoothstep(.04, .14, d)); c = mix(c, vec3(1., .93, .55), smoothstep(.16, .30, d - p.y * .12)); gl_FragColor = vec4(c, smoothstep(0., .03, d));
#include <colorspace_fragment>
}`}));return e.position.copy(i),e.scale.setScalar(t),e.renderOrder=3,e}var Zf="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function Wa(i=5){let t="",e=crypto.getRandomValues(new Uint8Array(i));for(let n of e)t+=Zf[n%Zf.length];return t}function Jf(){let i=localStorage.getItem("sanren-id");return i||(i="u"+Wa(10).toLowerCase(),localStorage.setItem("sanren-id",i)),i}var $a=new URLSearchParams(location.search),so=($a.get("as")||"").slice(0,10),Kf=so?sessionStorage:localStorage,Cn={id:so?"dbg_"+so:Jf(),get name(){return so||localStorage.getItem("sanren-name")||""},set name(i){so||localStorage.setItem("sanren-name",i)},get who(){let i=Kf.getItem("hd-who");return Hh.includes(i)?i:Hh[[...this.id].reduce((t,e)=>t+e.charCodeAt(0),0)%8]},set who(i){Kf.setItem("hd-who",i)}},Qf="HOME",jf=i=>String(i||"").toUpperCase().replace(/[^A-Z0-9]/g,""),Xa=jf($a.get("town")),qa=jf($a.get("room"));Xa.length!==4&&qa.length===5&&(Xa=qa.slice(1));var Ya=Xa.length===4?Xa:Qf,BM=$a.get("at")||"",zM=qa.length===5?qa[0]:"",tp=(i,t)=>{let e=new URL(t);for(let n of["town","room","at","from"])e.searchParams.delete(n);return Ya!==Qf&&e.searchParams.set("town",Ya),i&&e.searchParams.set("at",i),e.href},Kh="",kM=()=>tp(Kh,location.origin+location.pathname),VM=i=>{Kh=i||"",history.replaceState(null,"",tp(Kh,location.href))};var tu=document.querySelector("#ui"),Ge=(i,t,...e)=>{let n=document.createElement(i);t&&(n.className=t);for(let s of e)s!=null&&n.append(s);return n},ep=(i,t="")=>{let e=Ge("img");return e.src=us(i+".webp"),e.alt=t,e.draggable=!1,e},Gy=CSS.supports("transition-timing-function","linear(0, 1)")?getComputedStyle(document.documentElement).getPropertyValue("--spring"):"cubic-bezier(.3, 1.5, .5, 1)",Za=(i,t,e)=>!i||On()?null:i.animate(t,{duration:520,easing:Gy,...e}),qM=(i,t=1.16)=>Za(i,[{scale:t},{scale:1}],{duration:620}),Qh={gear:[[{rotate:"0deg"},{rotate:"120deg"}],700],letter:[[{translate:"0 0"},{translate:"0 -14px",rotate:"-9deg",offset:.3,easing:"ease-in"},{translate:"0 0"}],560],sign:[[{rotate:"-13deg"},{rotate:"0deg"}],900],book:[[{rotate:"y 0deg"},{rotate:"y -46deg",offset:.35},{rotate:"y 0deg"}],640],door:[[{translate:"0 0"},{translate:"7px 0",offset:.3},{translate:"0 0"}],480]};function YM(i,t,e,{size:n=36,dur:s=620,delay:r=0,lift:o=90,from:a=.4,to:c=.7,spin:l=0}={}){let u=ep(i);u.className="spark",u.style.cssText=`width:${n}px;height:${n}px;left:${-n/2}px;top:${-n/2}px;opacity:0`,tu.append(u),On()&&(s=180);let h=[];for(let d=0;d<=16;d++){let f=d/16,g=f*f*(3-2*f);h.push({transform:`translate(${t[0]+(e[0]-t[0])*g}px,${t[1]+(e[1]-t[1])*g-Math.sin(f*Math.PI)*o}px) rotate(${l*f}deg) scale(${a+(1-a)*Math.min(1,f*4)-(1-c)*Math.max(0,f*3-2)})`,opacity:f<.06?f*16:1})}return u.animate(h,{duration:s,delay:r,fill:"both"}).finished.then(()=>u.remove(),()=>u.remove())}var $M=i=>{let t=i.getBoundingClientRect();return[t.left+t.width/2,t.top+t.height/2]},oo=null;addEventListener("pointerdown",i=>{oo=[i.clientX,i.clientY]},!0);addEventListener("keydown",()=>{oo=null},!0);function ZM(i,t,e="yellow"){let n=Ge("button",`btn ${e}`,Ge("span","",i));return n.type="button",n.onclick=s=>{s.stopPropagation(),wh.tap(),t(s)},n.label=s=>{n.querySelector("span").textContent!==s&&(n.querySelector("span").textContent=s)},n}function JM(i,t,e){let n=Ge("button","icon",ep("i-"+i));return n.type="button",n.setAttribute("aria-label",t),n.onclick=s=>{s.stopPropagation(),wh.tap();let r=Qh[i];r&&Za(n.firstChild,r[0],{duration:r[1]}),e(s)},n}var KM=i=>Za(i?.firstChild,Qh.sign[0],{duration:Qh.sign[1]}),QM=(...i)=>(i.forEach((t,e)=>t.style.setProperty("--i",e)),Ge("div","bar",...i)),np=(i,t=tu)=>(i.parentNode!==t&&t.append(i),i.offsetWidth,i.classList.add("on"),i),jh=(i,t=260)=>{i&&(i.classList.remove("on"),clearTimeout(i.t),i.t=setTimeout(()=>i.remove(),t))},ro;function jM(i){ro&&jh(ro,200),ro=np(Ge("div","toast",i)),ro.setAttribute("role","status");let t=ro;setTimeout(()=>jh(t),1900)}async function tS(i){try{return await navigator.clipboard.writeText(i),!0}catch{}let t=Ge("textarea");t.value=i,t.style.cssText="position:fixed;left:-999px",document.body.append(t),t.select();let e=!1;try{e=document.execCommand("copy")}catch{}return t.remove(),e}function eS(...i){i.forEach((s,r)=>s.style.setProperty("--i",r));let t=Ge("div","board",...i),e=Ge("div","veil",t);e.onclick=s=>{s.target.closest("button, input, label")||e.close()};let n=s=>{s.key==="Escape"&&e.close()};return addEventListener("keydown",n),oo&&(t.style.setProperty("--ox",`${oo[0]-innerWidth/2}px`),t.style.setProperty("--oy",`${oo[1]-innerHeight/2}px`)),e.close=()=>{removeEventListener("keydown",n),jh(e,280),e.onclose?.()},np(e)}function nS(i,t,e){let n=Ge("input");n.type="range",n.min=0,n.max=100,n.value=t*100,n.setAttribute("aria-label",i);let s=()=>n.style.setProperty("--p",n.value+"%");return s(),n.oninput=()=>{s(),e(n.value/100)},Ge("label","row",Ge("span","",i),n)}var iS=(i,t="")=>Ge("div",`tag ${t}`,i);function sS(){let i=Ge("div","acts"),t=null;return i.addEventListener("click",e=>{t=e.target.closest(".btn")},!0),i.set=(...e)=>{let n=new Map([...i.children].map(r=>[r,r.getBoundingClientRect()])),s=0;for(let[r,o]of n)if(!e.includes(r)){let a=r.cloneNode(!0);a.className+=" bye"+(r===t?" hit":""),a.style.cssText=`left:${o.left}px;top:${o.top}px;width:${o.width}px;height:${o.height}px`,a.disabled=!0,a.setAttribute("aria-hidden","true"),tu.append(a),setTimeout(()=>a.remove(),300),r.remove(),r.classList.remove("in")}t=null;for(let r of e)r.disabled=!1,i.append(r),n.has(r)||(r.style.setProperty("--i",s++),r.offsetWidth,r.classList.add("in"));for(let r of e){let o=n.get(r);if(!o)continue;let a=r.getBoundingClientRect(),c=o.left-a.left,l=o.top-a.top;Math.hypot(c,l)>2&&Za(r,[{translate:`${c}px ${l}px`},{translate:"0 0"}])}},i}var rS=(i,t="won")=>{let e=Ge("div",t);return[...i].forEach((n,s)=>{let r=Ge("span","",n);r.style.setProperty("--i",s),e.append(r)}),e.setAttribute("role","status"),e.setAttribute("aria-label",i),e};var Jy={};tc(Jy,{callAll:()=>$y,emote:()=>Yy,events:()=>mr,hostOf:()=>Zy,inside:()=>hp,joinTown:()=>Xy,peers:()=>zi,say:()=>Ja,settled:()=>qy,state:()=>un});var Wy=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"],rp="sanren-v1",gs=new Map,ao=new Map,fr=[],ip=null,eu={up:!1,onChange:null},sp=()=>{let i=fr.some(t=>t.connected);i!==eu.up&&(eu.up=i,eu.onChange?.(i))};function op(){return ip||=new Promise((i,t)=>{let e=document.createElement("script");e.src=new URL("./mqtt.min.js",import.meta.url).href,e.onload=i,e.onerror=()=>{ip=null,t(new Error("mqtt"))},document.head.append(e)}).then(()=>new Promise(i=>{for(let e of Wy){let n=window.mqtt.connect(e,{clientId:"sr_"+Wa(12),connectTimeout:8e3,reconnectPeriod:3e3,clean:!0,keepalive:20});fr.push(n),n.on("connect",()=>{for(let s of gs.keys())n.subscribe(s,{qos:1});sp(),i()}),n.on("close",sp),n.on("error",()=>{}),n.on("message",(s,r)=>{let o;try{o=JSON.parse(r.toString())}catch{return}if(!(!o?.mid||ao.has(o.mid))){if(ao.set(o.mid,Date.now()),ao.size>600){let a=Date.now()-6e4;for(let[c,l]of ao)l<a&&ao.delete(c)}for(let a of gs.get(s)||[])a(o)}})}let t=()=>{for(let e of fr)!e.connected&&!e.reconnecting&&e.reconnect()};document.addEventListener("visibilitychange",()=>{document.hidden||t()}),addEventListener("online",t)}))}function ap(i,t){let e=`${rp}/${i}`;if(!gs.has(e)){gs.set(e,new Set);for(let n of fr)n.connected&&n.subscribe(e,{qos:1})}return gs.get(e).add(t),()=>{let n=gs.get(e);if(n?.delete(t),n&&!n.size){gs.delete(e);for(let s of fr)s.connected&&s.unsubscribe(e)}}}function pr(i,t,e=1){let n=JSON.stringify({...t,mid:Wa(10)});for(let s of fr)s.connected&&s.publish(`${rp}/${i}`,n,{qos:e})}var zi=new Map,un={x:0,z:0,to:null,dir:null,in:"",host:!1,phase:"",n:0,tbl:1,sit:!1},gr=`town/${Ya}`,nu=0,Ka=!1,cp=0,lp="",mr={change:null,gone:null,call:null,emote:null};async function Xy(){Ka||(Ka=!0,ap(gr,i=>{if(i.id===Cn.id||!i.id)return;if(i.t==="who")return Ja(!0);if(i.t==="bye"){zi.delete(i.id)&&mr.gone?.(i.id);return}if(i.t==="call")return mr.call?.(i);if(i.t==="emote")return zi.has(i.id)&&mr.emote?.(i);if(i.t!=="here"||Math.abs(i.x)>40||Math.abs(i.z)>40)return;let t=!zi.has(i.id);zi.set(i.id,{...i,at:Date.now()}),mr.change?.(i,t)}),await op(),nu=Date.now(),pr(gr,{t:"who",id:Cn.id}),Ja(!0),setInterval(()=>{Ja(!0);let i=Date.now();for(let[t,e]of zi)i-e.at>17e3&&(zi.delete(t),mr.gone?.(t))},5e3),addEventListener("pagehide",()=>pr(gr,{t:"bye",id:Cn.id},0)))}function Ja(i){if(!Ka||!Cn.name)return;let t=performance.now(),e=JSON.stringify([un.to,un.dir,un.in,un.host,un.phase,un.n,un.tbl,un.sit]);!i&&(e===lp||t-cp<160)||(lp=e,cp=t,pr(gr,{t:"here",id:Cn.id,name:Cn.name,who:Cn.who,...un,x:+un.x.toFixed(2),z:+un.z.toFixed(2)},0))}var qy=()=>nu&&Date.now()-nu>1300,Yy=(i,t="",e="")=>{Ka&&Cn.name&&pr(gr,{t:"emote",id:Cn.id,k:i,to:t,text:String(e).slice(0,40)},0)},$y=i=>pr(gr,{t:"call",id:Cn.id,to:i,at:un.in}),hp=(i,t)=>[...zi.values()].filter(e=>e.in===i&&(!t||(e.tbl||1)===t)),Zy=(i,t=1)=>hp(i,t).filter(e=>e.host).sort((e,n)=>e.id<n.id?-1:1)[0];var l1={};tc(l1,{debug:()=>c1,musicOn:()=>t1,musicVolume:()=>e1,play:()=>ou,preload:()=>s1,setMusicOn:()=>o1,setMusicVolume:()=>a1,setNight:()=>r1,sting:()=>i1});var Ky=new URL("../assets/music/",import.meta.url).href,Qy="20261223201404",up={"island-day":[40,4,102],"island-night":[24,4,70],tavern:[64,3,134],bell:[40,4,124],spell:[32,4,86],holdem:[40,4,116],spy:[40,4,108]},iu=.3,dp=1.8,jy=32e3,Qa={get:i=>{try{return localStorage.getItem(i)}catch{return null}},set:(i,t)=>{try{localStorage.setItem(i,t)}catch{}}},pe=null,xs=null,Rn=Qa.get("hd-music")!=="0",co=Math.min(1,Math.max(0,+(Qa.get("hd-music-vol")??.35))),ki=null,fp=0,nn=null,su=0,fi=new Map,pp=new Map,t1=()=>Rn,e1=()=>co,lo=i=>i==="island"?fp>.5?"island-night":"island-day":up[i]?i:"tavern";function mp(i){if(fi.has(i)){let e=fi.get(i);return fi.delete(i),fi.set(i,e),e}let t=fetch(`${Ky}${i}.m4a?v=${Qy}`).then(e=>{if(!e.ok)throw new Error(`${i} ${e.status}`);return e.arrayBuffer()}).then(e=>new OfflineAudioContext(2,1,jy).decodeAudioData(e));fi.set(i,t),t.catch(()=>fi.delete(i));for(let e of fi.keys()){if(fi.size<=3)break;e!=="win"&&e!=="lose"&&fi.delete(e)}return t}function gp(){if(pe)return pe;try{pe=new(window.AudioContext||window.webkitAudioContext)}catch{return null}return xs=pe.createGain(),xs.gain.value=co,xs.connect(pe.destination),pe}var xp=(i,t)=>Float32Array.from({length:33},(e,n)=>{let s=n/32;return t>i?Math.sin(s*Math.PI/2):Math.cos(s*Math.PI/2)*i}),vp=i=>{let t=Math.min(1,(pe.currentTime-i.t0)/i.fade);return i.out?0:Math.sin(t*Math.PI/2)};function _p(i,t=dp){if(!i||i.out)return;let e=pe.currentTime,n=vp(i);i.out=!0,i.g.gain.cancelScheduledValues(0),i.g.gain.setValueCurveAtTime(xp(n,0),e,t),i.src.stop(e+t+.05),i.len&&pp.set(i.name,(i.at+e-i.t0)%i.len)}async function ru(i,t=dp,e=0){let n=++su,s;try{s=await mp(i)}catch(h){console.warn("\u914D\u4E50\u6CA1\u53D6\u5230",h.message);return}if(n!==su||!Rn||!gp()||nn&&!nn.out&&nn.name===i)return;_p(nn,t);let r=up[i],o=r?r[0]*r[1]*60/r[2]:0,a=pe.createBufferSource(),c=pe.createGain(),l=pe.currentTime+e,u=o&&pp.get(i)||0;a.buffer=s,a.connect(c).connect(xs),o&&(a.loop=!0,a.loopStart=iu/2,a.loopEnd=iu/2+o),o&&c.gain.setValueCurveAtTime(xp(0,1),l,t),a.start(l,o?iu+u:0),nn={name:i,src:a,g:c,t0:l,at:u,len:o,fade:o?t:.001},o||(a.onended=()=>{nn?.src===a&&Rn&&ki&&ru(lo(ki),2.4)})}function n1(i){if(!gp())return;if(pe.state==="running")return i();let t=["pointerdown","pointerup","keydown","touchend"],e=()=>pe.resume().then(()=>{if(pe.state==="running"){for(let n of t)removeEventListener(n,e,!0);i()}}).catch(()=>{});for(let n of t)addEventListener(n,e,!0);e()}function ou(i){ki=i,Rn&&n1(()=>{ki===i&&ru(lo(i))})}function i1(i){Rn&&pe?.state==="running"&&ru(i,.9,.05)}var s1=i=>{Rn&&mp(lo(i)).catch(()=>{})};function r1(i){let t=lo("island");fp=i,ki==="island"&&t!==lo("island")&&nn&&ou("island")}function o1(i){i=!!i,i!==Rn&&(Rn=i,Qa.set("hd-music",Rn?"1":"0"),Rn?ki&&ou(ki):(su++,_p(nn,.5)))}function a1(i){co=Math.min(1,Math.max(0,i)),Qa.set("hd-music-vol",String(co)),xs&&xs.gain.setTargetAtTime(co,pe.currentTime,.05)}document.addEventListener("visibilitychange",()=>{pe&&(document.hidden?pe.suspend():pe.resume()).catch(()=>{})});var c1=()=>({on:Rn,want:ki,name:nn?.name,state:pe?.state,level:nn&&pe?vp(nn):0,at:nn&&pe?nn.at+pe.currentTime-nn.t0:0,ac:pe,master:xs});export{tc as a,pn as b,Qi as c,Ep as d,Lp as e,Fc as f,Hs as g,mn as h,Fe as i,u1 as j,rt as k,xe as l,Fn as m,U as n,Jt as o,xn as p,It as q,Jo as r,Wt as s,Me as t,Ht as u,he as v,Oe as w,Xe as x,Ie as y,Ys as z,ri as A,$s as B,xd as C,_d as D,zl as E,Md as F,la as G,ha as H,ua as I,Ad as J,Ed as K,Td as L,Js as M,kr as N,Ks as O,ve as P,ya as Q,Ee as R,Ke as S,Te as T,er as U,p1 as V,On as W,Qe as X,ae as Y,Mh as Z,v1 as _,us as $,R1 as aa,I1 as ba,Se as ca,yf as da,hr as ea,En as fa,Ot as ga,ff as ha,or as ia,zn as ja,Pi as ka,sf as la,rf as ma,y1 as na,M1 as oa,S1 as pa,b1 as qa,wh as ra,E1 as sa,Ri as ta,Ii as ua,Zr as va,lr as wa,ay as xa,Oi as ya,Y1 as za,Lf as Aa,Hh as Ba,Oa as Ca,qf as Da,Ga as Ea,Hy as Fa,Kf as Ga,Cn as Ha,Ya as Ia,BM as Ja,zM as Ka,kM as La,VM as Ma,tu as Na,Ge as Oa,ep as Pa,qM as Qa,YM as Ra,$M as Sa,ZM as Ta,JM as Ua,KM as Va,QM as Wa,np as Xa,jh as Ya,jM as Za,tS as _a,eS as $a,nS as ab,iS as bb,sS as cb,rS as db,op as eb,ap as fb,pr as gb,zi as hb,un as ib,mr as jb,Xy as kb,Ja as lb,qy as mb,Yy as nb,$y as ob,hp as pb,Zy as qb,Jy as rb,t1 as sb,e1 as tb,ou as ub,i1 as vb,s1 as wb,r1 as xb,o1 as yb,a1 as zb,l1 as Ab};
