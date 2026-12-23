var Mp=Object.defineProperty;var Ja=(i,t)=>{for(var e in t)Mp(i,e,{get:t[e],enumerable:!0})};var Sp=0,hu=1,bp=2;var Ed=1,ih=2,Jn=3,bi=0,Je=1,dn=2,Mi=0,Si=1,Ji=2,uu=3,du=4,wp=5,Yi=100,Ap=101,Ep=102,Tp=103,Cp=104,Rp=200,Ip=201,Pp=202,Lp=203,Pc=204,Lc=205,Dp=206,Up=207,Np=208,Fp=209,Op=210,Bp=211,zp=212,kp=213,Vp=214,Dc=0,Uc=1,Nc=2,Bs=3,Fc=4,Oc=5,Bc=6,zc=7,sh=0,Hp=1,Gp=2,Dn=0,Wp=1,qp=2,Xp=3,Yp=4,$p=5,Zp=6,Jp=7;var Td=300,zs=301,ks=302,kc=303,Vc=304,pa=306,Vs=1e3,jn=1001,Hc=1002,an=1003,Kp=1004;var fo=1005;var _e=1006,Ka=1007;var fn=1008;var ni=1009,Cd=1010,Rd=1011,Pr=1012,rh=1013,Un=1014,Ln=1015,ns=1016,oh=1017,ah=1018,Hs=1020,Id=35902,Pd=1021,Ld=1022,Pe=1023,Dd=1024,Ud=1025,Ns=1026,Gs=1027,ch=1028,lh=1029,Nd=1030,hh=1031;var uh=1033,Vo=33776,Ho=33777,Go=33778,Wo=33779,Gc=35840,Wc=35841,qc=35842,Xc=35843,Yc=36196,$c=37492,Zc=37496,Jc=37808,Kc=37809,Qc=37810,jc=37811,tl=37812,el=37813,nl=37814,il=37815,sl=37816,rl=37817,ol=37818,al=37819,cl=37820,ll=37821,qo=36492,hl=36494,ul=36495,Fd=36283,dl=36284,fl=36285,pl=36286;var Xo=2300,ml=2301,Qa=2302,fu=2400,pu=2401,mu=2402;var Qp=3200,dh=3201;var Od=0,jp=1,Pn="",Oe="srgb",Ks="srgb-linear",ma="linear",ie="srgb";var vs=7680;var gu=519,tm=512,em=513,nm=514,Vr=515,im=516,sm=517,rm=518,om=519,xu=35044,c1=35048;var vu="300 es",ti=2e3,Yo=2001,wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ja=Math.PI/180,gl=180/Math.PI;function Qs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function am(i,t){return(i%t+t)%t}function tc(i,t,e){return(1-e)*i+e*t}function vr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var rt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],S=s[1],x=s[4],_=s[7],T=s[2],A=s[5],R=s[8];return r[0]=o*v+a*S+c*T,r[3]=o*m+a*x+c*A,r[6]=o*p+a*_+c*R,r[1]=l*v+h*S+u*T,r[4]=l*m+h*x+u*A,r[7]=l*p+h*_+u*R,r[2]=d*v+f*S+g*T,r[5]=d*m+f*x+g*A,r[8]=d*p+f*_+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ec.makeScale(t,e)),this}rotate(t){return this.premultiply(ec.makeRotation(-t)),this}translate(t,e){return this.premultiply(ec.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ec=new Ht;function Bd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cm(){let i=$o("canvas");return i.style.display="block",i}var _u={};function Ar(i){i in _u||(_u[i]=!0,console.warn(i))}function lm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function hm(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function um(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Zt={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ie&&(i.r=ei(i.r),i.g=ei(i.g),i.b=ei(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ie&&(i.r=Fs(i.r),i.g=Fs(i.g),i.b=Fs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Pn?ma:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var yu=[.64,.33,.3,.6,.15,.06],Mu=[.2126,.7152,.0722],Su=[.3127,.329],bu=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wu=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[Ks]:{primaries:yu,whitePoint:Su,transfer:ma,toXYZ:bu,fromXYZ:wu,luminanceCoefficients:Mu,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:yu,whitePoint:Su,transfer:ie,toXYZ:bu,fromXYZ:wu,luminanceCoefficients:Mu,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}});var _s,xl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{_s===void 0&&(_s=$o("canvas")),_s.width=t.width,_s.height=t.height;let n=_s.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=_s}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$o("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ei(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ei(e[n]/255)*255):e[n]=ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dm=0,Zo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Qs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nc(s[o].image)):r.push(nc(s[o]))}else r=nc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function nc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fm=0,ze=class i extends wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=jn,s=jn,r=_e,o=fn,a=Pe,c=ni,l=i.DEFAULT_ANISOTROPY,h=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Qs(),this.name="",this.source=new Zo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Td)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vs:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case Hc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vs:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case Hc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=Td;ze.DEFAULT_ANISOTROPY=1;var xe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,_=(f+1)/2,T=(p+1)/2,A=(h+d)/4,R=(u+v)/4,b=(g+m)/4;return x>_&&x>T?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=A/n,r=R/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=R/r,s=b/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-v)/S,this.z=(d-h)/S,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vl=class extends wi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_e,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Zo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends vl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ws=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _l=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=an,this.minFilter=an,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*v,S=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let T=Math.sqrt(x),A=Math.atan2(T,p*S);m=Math.sin(m*A)/T,a=Math.sin(a*A)/T}let _=a*S;if(c=c*m+d*_,l=l*m+f*_,h=h*m+g*_,u=u*m+v*_,m===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ic.copy(this).projectOnVector(t),this.sub(ic)}reflect(t){return this.sub(ic.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ic=new U,Au=new Nn,ii=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),po.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),po.copy(n.boundingBox)),po.applyMatrix4(t.matrixWorld),this.union(po)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),mo.subVectors(this.max,_r),ys.subVectors(t.a,_r),Ms.subVectors(t.b,_r),Ss.subVectors(t.c,_r),mi.subVectors(Ms,ys),gi.subVectors(Ss,Ms),ki.subVectors(ys,Ss);let e=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-ki.z,ki.y,mi.z,0,-mi.x,gi.z,0,-gi.x,ki.z,0,-ki.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-ki.y,ki.x,0];return!sc(e,ys,Ms,Ss,mo)||(e=[1,0,0,0,1,0,0,0,1],!sc(e,ys,Ms,Ss,mo))?!1:(go.crossVectors(mi,gi),e=[go.x,go.y,go.z],sc(e,ys,Ms,Ss,mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},qn=[new U,new U,new U,new U,new U,new U,new U,new U],Mn=new U,po=new ii,ys=new U,Ms=new U,Ss=new U,mi=new U,gi=new U,ki=new U,_r=new U,mo=new U,go=new U,Vi=new U;function sc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vi.fromArray(i,r);let a=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),c=t.dot(Vi),l=e.dot(Vi),h=n.dot(Vi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var pm=new ii,yr=new U,rc=new U,cn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(rc)),this.expandByPoint(yr.copy(t.center).sub(rc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Xn=new U,oc=new U,xo=new U,xi=new U,ac=new U,vo=new U,cc=new U,Lr=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oc.copy(t).add(e).multiplyScalar(.5),xo.copy(e).sub(t).normalize(),xi.copy(this.origin).sub(oc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(xo),a=xi.dot(this.direction),c=-xi.dot(xo),l=xi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(oc).addScaledVector(xo,d),f}intersectSphere(t,e){Xn.subVectors(t.center,this.origin);let n=Xn.dot(this.direction),s=Xn.dot(Xn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,n,s,r){ac.subVectors(e,t),vo.subVectors(n,t),cc.crossVectors(ac,vo);let o=this.direction.dot(cc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xi.subVectors(this.origin,t);let c=a*this.direction.dot(vo.crossVectors(xi,vo));if(c<0)return null;let l=a*this.direction.dot(ac.cross(xi));if(l<0||c+l>o)return null;let h=-a*xi.dot(cc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,v,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/bs.setFromMatrixColumn(t,0).length(),r=1/bs.setFromMatrixColumn(t,1).length(),o=1/bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,v=l*u;e[0]=d+v*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,v=l*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mm,t,gm)}lookAt(t,e,n){let s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),vi.crossVectors(n,rn),vi.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),vi.crossVectors(n,rn)),vi.normalize(),_o.crossVectors(rn,vi),s[0]=vi.x,s[4]=_o.x,s[8]=rn.x,s[1]=vi.y,s[5]=_o.y,s[9]=rn.y,s[2]=vi.z,s[6]=_o.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],S=n[3],x=n[7],_=n[11],T=n[15],A=s[0],R=s[4],b=s[8],M=s[12],y=s[1],C=s[5],D=s[9],L=s[13],F=s[2],W=s[6],V=s[10],X=s[14],z=s[3],et=s[7],at=s[11],ht=s[15];return r[0]=o*A+a*y+c*F+l*z,r[4]=o*R+a*C+c*W+l*et,r[8]=o*b+a*D+c*V+l*at,r[12]=o*M+a*L+c*X+l*ht,r[1]=h*A+u*y+d*F+f*z,r[5]=h*R+u*C+d*W+f*et,r[9]=h*b+u*D+d*V+f*at,r[13]=h*M+u*L+d*X+f*ht,r[2]=g*A+v*y+m*F+p*z,r[6]=g*R+v*C+m*W+p*et,r[10]=g*b+v*D+m*V+p*at,r[14]=g*M+v*L+m*X+p*ht,r[3]=S*A+x*y+_*F+T*z,r[7]=S*R+x*C+_*W+T*et,r[11]=S*b+x*D+_*V+T*at,r[15]=S*M+x*L+_*X+T*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+v*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],S=u*m*l-v*d*l+v*c*f-a*m*f-u*c*p+a*d*p,x=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,_=h*v*l-g*u*l+g*a*f-o*v*f-h*a*p+o*u*p,T=g*u*c-h*v*c-g*a*d+o*v*d+h*a*m-o*u*m,A=e*S+n*x+s*_+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=S*R,t[1]=(v*d*r-u*m*r-v*s*f+n*m*f+u*s*p-n*d*p)*R,t[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*p+n*c*p)*R,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*R,t[4]=x*R,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*R,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*R,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*R,t[8]=_*R,t[9]=(g*u*r-h*v*r-g*n*f+e*v*f+h*n*p-e*u*p)*R,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*R,t[12]=T*R,t[13]=(h*v*s-g*u*s+g*n*d-e*v*d-h*n*m+e*u*m)*R,t[14]=(g*a*s-o*v*s-g*n*c+e*v*c+o*n*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,v=o*h,m=o*u,p=a*u,S=c*l,x=c*h,_=c*u,T=n.x,A=n.y,R=n.z;return s[0]=(1-(v+p))*T,s[1]=(f+_)*T,s[2]=(g-x)*T,s[3]=0,s[4]=(f-_)*A,s[5]=(1-(d+p))*A,s[6]=(m+S)*A,s[7]=0,s[8]=(g+x)*R,s[9]=(m-S)*R,s[10]=(1-(d+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=bs.set(s[0],s[1],s[2]).length(),o=bs.set(s[4],s[5],s[6]).length(),a=bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Sn.copy(this);let l=1/r,h=1/o,u=1/a;return Sn.elements[0]*=l,Sn.elements[1]*=l,Sn.elements[2]*=l,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,e.setFromRotationMatrix(Sn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ti){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(a===ti)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Yo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ti){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*l,f=(n+s)*h,g,v;if(a===ti)g=(o+r)*u,v=-2*u;else if(a===Yo)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},bs=new U,Sn=new Jt,mm=new U(0,0,0),gm=new U(1,1,1),vi=new U,_o=new U,rn=new U,Eu=new Jt,Tu=new Nn,mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tu.setFromEuler(this),this.setFromQuaternion(Tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xm=0,Cu=new U,ws=new Nn,Yn=new Jt,yo=new U,Mr=new U,vm=new U,_m=new Nn,Ru=new U(1,0,0),Iu=new U(0,1,0),Pu=new U(0,0,1),Lu={type:"added"},ym={type:"removed"},As={type:"childadded",child:null},lc={type:"childremoved",child:null},ke=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new mn,n=new Nn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Ht}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(Ru,t)}rotateY(t){return this.rotateOnAxis(Iu,t)}rotateZ(t){return this.rotateOnAxis(Pu,t)}translateOnAxis(t,e){return Cu.copy(t).applyQuaternion(this.quaternion),this.position.add(Cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ru,t)}translateY(t){return this.translateOnAxis(Iu,t)}translateZ(t){return this.translateOnAxis(Pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yo.copy(t):yo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Mr,yo,this.up):Yn.lookAt(yo,Mr,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(Yn),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lu),As.child=t,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ym),lc.child=t,this.dispatchEvent(lc),lc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lu),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,vm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,_m,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ke.DEFAULT_UP=new U(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new U,$n=new U,hc=new U,Zn=new U,Es=new U,Ts=new U,Du=new U,uc=new U,dc=new U,fc=new U,pc=new xe,mc=new xe,gc=new xe,$i=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),$n.subVectors(n,e),hc.subVectors(t,e);let o=bn.dot(bn),a=bn.dot($n),c=bn.dot(hc),l=$n.dot($n),h=$n.dot(hc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Zn.x),c.addScaledVector(o,Zn.y),c.addScaledVector(a,Zn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return pc.setScalar(0),mc.setScalar(0),gc.setScalar(0),pc.fromBufferAttribute(t,e),mc.fromBufferAttribute(t,n),gc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(pc,r.x),o.addScaledVector(mc,r.y),o.addScaledVector(gc,r.z),o}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),$n.subVectors(t,e),bn.cross($n).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),bn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Es.subVectors(s,n),Ts.subVectors(r,n),uc.subVectors(t,n);let c=Es.dot(uc),l=Ts.dot(uc);if(c<=0&&l<=0)return e.copy(n);dc.subVectors(t,s);let h=Es.dot(dc),u=Ts.dot(dc);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Es,o);fc.subVectors(t,r);let f=Es.dot(fc),g=Ts.dot(fc);if(g>=0&&f<=g)return e.copy(r);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ts,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Du.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Du,a);let p=1/(m+v+d);return o=v*p,a=d*p,e.copy(n).addScaledVector(Es,o).addScaledVector(Ts,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function xc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=am(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=xc(o,r,t+1/3),this.g=xc(o,r,t),this.b=xc(o,r,t-1/3)}return Zt.toWorkingColorSpace(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=zd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return Zt.fromWorkingColorSpace(Fe.copy(this),t),Math.round(Re(Fe.r*255,0,255))*65536+Math.round(Re(Fe.g*255,0,255))*256+Math.round(Re(Fe.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Fe.copy(this),e);let n=Fe.r,s=Fe.g,r=Fe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Oe){Zt.fromWorkingColorSpace(Fe.copy(this),t);let e=Fe.r,n=Fe.g,s=Fe.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(Mo);let n=tc(_i.h,Mo.h,e),s=tc(_i.s,Mo.s,e),r=tc(_i.l,Mo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fe=new It;It.NAMES=zd;var Mm=0,Ai=class extends wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Qs(),this.name="",this.blending=Si,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Lc,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vs,this.stencilZFail=vs,this.stencilZPass=vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Si&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pc&&(n.blendSrc=this.blendSrc),this.blendDst!==Lc&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Jo=class extends Ai{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qn=Sm();function Sm(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function bm(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Re(i,-65504,65504),Qn.floatView[0]=i;let t=Qn.uint32View[0],e=t>>23&511;return Qn.baseTable[e]+((t&8388607)>>Qn.shiftTable[e])}function wm(i){let t=i>>10;return Qn.uint32View[0]=Qn.mantissaTable[Qn.offsetTable[t]+(i&1023)]+Qn.exponentTable[t],Qn.floatView[0]}var kd={toHalfFloat:bm,fromHalfFloat:wm},be=new U,So=new rt,Wt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xu,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)So.fromBufferAttribute(this,e),So.applyMatrix3(t),this.setXY(e,So.x,So.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),s=Ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),s=Ze(s,this.array),r=Ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xu&&(t.usage=this.usage),t}};var Ko=class extends Wt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Qo=class extends Wt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var me=class extends Wt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Am=0,un=new Jt,vc=new ke,Cs=new U,on=new ii,Sr=new ii,Ce=new U,we=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bd(t)?Qo:Ko)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return vc.lookAt(t),vc.updateMatrix(),this.applyMatrix4(vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new me(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Sr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(on.min,Sr.min),on.expandByPoint(Ce),Ce.addVectors(on.max,Sr.max),on.expandByPoint(Ce)):(on.expandByPoint(Sr.min),on.expandByPoint(Sr.max))}on.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ce.fromBufferAttribute(a,l),c&&(Cs.fromBufferAttribute(t,l),Ce.add(Cs)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let b=0;b<n.count;b++)a[b]=new U,c[b]=new U;let l=new U,h=new U,u=new U,d=new rt,f=new rt,g=new rt,v=new U,m=new U;function p(b,M,y){l.fromBufferAttribute(n,b),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,b),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[b].add(v),a[M].add(v),a[y].add(v),c[b].add(m),c[M].add(m),c[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let b=0,M=S.length;b<M;++b){let y=S[b],C=y.start,D=y.count;for(let L=C,F=C+D;L<F;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let x=new U,_=new U,T=new U,A=new U;function R(b){T.fromBufferAttribute(s,b),A.copy(T);let M=a[b];x.copy(M),x.sub(T.multiplyScalar(T.dot(M))).normalize(),_.crossVectors(A,M);let C=_.dot(c[b])<0?-1:1;o.setXYZW(b,x.x,x.y,x.z,C)}for(let b=0,M=S.length;b<M;++b){let y=S[b],C=y.start,D=y.count;for(let L=C,F=C+D;L<F;L+=3)R(t.getX(L+0)),R(t.getX(L+1)),R(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Wt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uu=new Jt,Hi=new Lr,bo=new cn,Nu=new U,wo=new U,Ao=new U,Eo=new U,_c=new U,To=new U,Fu=new U,Co=new U,Ot=class extends ke{constructor(t=new we,e=new Jo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){To.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(_c.fromBufferAttribute(u,t),o?To.addScaledVector(_c,h):To.addScaledVector(_c.sub(e),h))}e.add(To)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(r),Hi.copy(t.ray).recast(t.near),!(bo.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(bo,Nu)===null||Hi.origin.distanceToSquared(Nu)>(t.far-t.near)**2))&&(Uu.copy(r).invert(),Hi.copy(t.ray).applyMatrix4(Uu),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,T=x;_<T;_+=3){let A=a.getX(_),R=a.getX(_+1),b=a.getX(_+2);s=Ro(this,p,t,n,l,h,u,A,R,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let S=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);s=Ro(this,o,t,n,l,h,u,S,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,T=x;_<T;_+=3){let A=_,R=_+1,b=_+2;s=Ro(this,p,t,n,l,h,u,A,R,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let S=m,x=m+1,_=m+2;s=Ro(this,o,t,n,l,h,u,S,x,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Em(i,t,e,n,s,r,o,a){let c;if(t.side===Je?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===bi,a),c===null)return null;Co.copy(a),Co.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Co);return l<e.near||l>e.far?null:{distance:l,point:Co.clone(),object:i}}function Ro(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,wo),i.getVertexPosition(c,Ao),i.getVertexPosition(l,Eo);let h=Em(i,t,e,n,wo,Ao,Eo,Fu);if(h){let u=new U;$i.getBarycoord(Fu,wo,Ao,Eo,u),s&&(h.uv=$i.getInterpolatedAttribute(s,a,c,l,u,new rt)),r&&(h.uv1=$i.getInterpolatedAttribute(r,a,c,l,u,new rt)),o&&(h.normal=$i.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new U,materialIndex:0};$i.getNormal(wo,Ao,Eo,d.normal),h.face=d,h.barycoord=u}return h}var Ur=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(u,2));function g(v,m,p,S,x,_,T,A,R,b,M){let y=_/R,C=T/b,D=_/2,L=T/2,F=A/2,W=R+1,V=b+1,X=0,z=0,et=new U;for(let at=0;at<V;at++){let ht=at*C-L;for(let Rt=0;Rt<W;Rt++){let $t=Rt*y-D;et[v]=$t*S,et[m]=ht*x,et[p]=F,l.push(et.x,et.y,et.z),et[v]=0,et[m]=0,et[p]=A>0?1:-1,h.push(et.x,et.y,et.z),u.push(Rt/R),u.push(1-at/b),X+=1}}for(let at=0;at<b;at++)for(let ht=0;ht<R;ht++){let Rt=d+ht+W*at,$t=d+ht+W*(at+1),$=d+(ht+1)+W*(at+1),it=d+(ht+1)+W*at;c.push(Rt,$t,it),c.push($t,$,it),z+=6}a.addGroup(f,z,M),f+=z,d+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function qs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function qe(i){let t={};for(let e=0;e<i.length;e++){let n=qs(i[e]);for(let s in n)t[s]=n[s]}return t}function Tm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var Cm={clone:qs,merge:qe},Rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,re=class extends Ai{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rm,this.fragmentShader=Im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=Tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Xs=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yi=new U,Ou=new rt,Bu=new rt,Be=class extends Xs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ja*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gl*2*Math.atan(Math.tan(ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,Ou,Bu),e.subVectors(Bu,Ou)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ja*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Rs=-90,Is=1,yl=class extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(Rs,Is,t,e);s.layers=this.layers,this.add(s);let r=new Be(Rs,Is,t,e);r.layers=this.layers,this.add(r);let o=new Be(Rs,Is,t,e);o.layers=this.layers,this.add(o);let a=new Be(Rs,Is,t,e);a.layers=this.layers,this.add(a);let c=new Be(Rs,Is,t,e);c.layers=this.layers,this.add(c);let l=new Be(Rs,Is,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Yo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},jo=class extends ze{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:zs,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ml=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new jo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:_e}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ur(5,5,5),r=new re({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:Mi});r.uniforms.tEquirect.value=e;let o=new Ot(s,r),a=e.minFilter;return e.minFilter===fn&&(e.minFilter=_e),new yl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},yc=new U,Pm=new U,Lm=new Ht,Kn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=yc.subVectors(n,e).cross(Pm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(yc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Lm.getNormalMatrix(t),s=this.coplanarPoint(yc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new cn,Io=new U,Ki=class{constructor(t=new Kn,e=new Kn,n=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],S=s[13],x=s[14],_=s[15];if(n[0].setComponents(c-r,d-l,m-f,_-p).normalize(),n[1].setComponents(c+r,d+l,m+f,_+p).normalize(),n[2].setComponents(c+o,d+h,m+g,_+S).normalize(),n[3].setComponents(c-o,d-h,m-g,_-S).normalize(),n[4].setComponents(c-a,d-u,m-v,_-x).normalize(),e===ti)n[5].setComponents(c+a,d+u,m+v,_+x).normalize();else if(e===Yo)n[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Io.x=s.normal.x>0?t.max.x:t.min.x,Io.y=s.normal.y>0?t.max.y:t.min.y,Io.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Hd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Dm(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var De=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let S=p*d-o;for(let x=0;x<l;x++){let _=x*u-r;g.push(_,-S,0),v.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){let x=S+l*p,_=S+l*(p+1),T=S+1+l*(p+1),A=S+1+l*p;f.push(x,_,A),f.push(_,T,A)}this.setIndex(f),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(v,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nm=`#ifdef USE_ALPHAHASH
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
#endif`,Fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,km=`#ifdef USE_AOMAP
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
#endif`,Vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hm=`#ifdef USE_BATCHING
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
#endif`,Gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ym=`#ifdef USE_IRIDESCENCE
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
#endif`,$m=`#ifdef USE_BUMPMAP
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ig=`#define PI 3.141592653589793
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
} // validated`,sg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rg=`vec3 transformedNormal = objectNormal;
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
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mg=`#ifdef USE_GRADIENTMAP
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
}`,Sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ag=`uniform bool receiveShadow;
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
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pg=`PhysicalMaterial material;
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
#endif`,Lg=`struct PhysicalMaterial {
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
}`,Dg=`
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Og=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gg=`#if defined( USE_POINTS_UV )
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
#endif`,Wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$g=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,n0=`#ifdef USE_NORMALMAP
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
#endif`,i0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v0=`float getShadowMask() {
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
}`,_0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,M0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,b0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,C0=`#ifdef USE_TRANSMISSION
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,D0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U0=`uniform sampler2D t2D;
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`#include <common>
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
}`,k0=`#if DEPTH_PACKING == 3200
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
}`,V0=`#define DISTANCE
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
}`,H0=`#define DISTANCE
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`uniform float scale;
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
}`,X0=`uniform vec3 diffuse;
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
}`,Y0=`#include <common>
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
}`,$0=`uniform vec3 diffuse;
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
}`,Z0=`#define LAMBERT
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
}`,J0=`#define LAMBERT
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
}`,K0=`#define MATCAP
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
}`,Q0=`#define MATCAP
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
}`,j0=`#define NORMAL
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
}`,tx=`#define NORMAL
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
}`,ex=`#define PHONG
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
}`,nx=`#define PHONG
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
}`,ix=`#define STANDARD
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
}`,sx=`#define STANDARD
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
}`,rx=`#define TOON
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
}`,ox=`#define TOON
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
}`,ax=`uniform float size;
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
}`,cx=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,hx=`uniform vec3 color;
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
}`,ux=`uniform float rotation;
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
}`,dx=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:Um,alphahash_pars_fragment:Nm,alphamap_fragment:Fm,alphamap_pars_fragment:Om,alphatest_fragment:Bm,alphatest_pars_fragment:zm,aomap_fragment:km,aomap_pars_fragment:Vm,batching_pars_vertex:Hm,batching_vertex:Gm,begin_vertex:Wm,beginnormal_vertex:qm,bsdfs:Xm,iridescence_fragment:Ym,bumpmap_pars_fragment:$m,clipping_planes_fragment:Zm,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:Km,clipping_planes_vertex:Qm,color_fragment:jm,color_pars_fragment:tg,color_pars_vertex:eg,color_vertex:ng,common:ig,cube_uv_reflection_fragment:sg,defaultnormal_vertex:rg,displacementmap_pars_vertex:og,displacementmap_vertex:ag,emissivemap_fragment:cg,emissivemap_pars_fragment:lg,colorspace_fragment:hg,colorspace_pars_fragment:ug,envmap_fragment:dg,envmap_common_pars_fragment:fg,envmap_pars_fragment:pg,envmap_pars_vertex:mg,envmap_physical_pars_fragment:Eg,envmap_vertex:gg,fog_vertex:xg,fog_pars_vertex:vg,fog_fragment:_g,fog_pars_fragment:yg,gradientmap_pars_fragment:Mg,lightmap_pars_fragment:Sg,lights_lambert_fragment:bg,lights_lambert_pars_fragment:wg,lights_pars_begin:Ag,lights_toon_fragment:Tg,lights_toon_pars_fragment:Cg,lights_phong_fragment:Rg,lights_phong_pars_fragment:Ig,lights_physical_fragment:Pg,lights_physical_pars_fragment:Lg,lights_fragment_begin:Dg,lights_fragment_maps:Ug,lights_fragment_end:Ng,logdepthbuf_fragment:Fg,logdepthbuf_pars_fragment:Og,logdepthbuf_pars_vertex:Bg,logdepthbuf_vertex:zg,map_fragment:kg,map_pars_fragment:Vg,map_particle_fragment:Hg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Wg,metalnessmap_pars_fragment:qg,morphinstance_vertex:Xg,morphcolor_vertex:Yg,morphnormal_vertex:$g,morphtarget_pars_vertex:Zg,morphtarget_vertex:Jg,normal_fragment_begin:Kg,normal_fragment_maps:Qg,normal_pars_fragment:jg,normal_pars_vertex:t0,normal_vertex:e0,normalmap_pars_fragment:n0,clearcoat_normal_fragment_begin:i0,clearcoat_normal_fragment_maps:s0,clearcoat_pars_fragment:r0,iridescence_pars_fragment:o0,opaque_fragment:a0,packing:c0,premultiplied_alpha_fragment:l0,project_vertex:h0,dithering_fragment:u0,dithering_pars_fragment:d0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:p0,shadowmap_pars_fragment:m0,shadowmap_pars_vertex:g0,shadowmap_vertex:x0,shadowmask_pars_fragment:v0,skinbase_vertex:_0,skinning_pars_vertex:y0,skinning_vertex:M0,skinnormal_vertex:S0,specularmap_fragment:b0,specularmap_pars_fragment:w0,tonemapping_fragment:A0,tonemapping_pars_fragment:E0,transmission_fragment:T0,transmission_pars_fragment:C0,uv_pars_fragment:R0,uv_pars_vertex:I0,uv_vertex:P0,worldpos_vertex:L0,background_vert:D0,background_frag:U0,backgroundCube_vert:N0,backgroundCube_frag:F0,cube_vert:O0,cube_frag:B0,depth_vert:z0,depth_frag:k0,distanceRGBA_vert:V0,distanceRGBA_frag:H0,equirect_vert:G0,equirect_frag:W0,linedashed_vert:q0,linedashed_frag:X0,meshbasic_vert:Y0,meshbasic_frag:$0,meshlambert_vert:Z0,meshlambert_frag:J0,meshmatcap_vert:K0,meshmatcap_frag:Q0,meshnormal_vert:j0,meshnormal_frag:tx,meshphong_vert:ex,meshphong_frag:nx,meshphysical_vert:ix,meshphysical_frag:sx,meshtoon_vert:rx,meshtoon_frag:ox,points_vert:ax,points_frag:cx,shadow_vert:lx,shadow_frag:hx,sprite_vert:ux,sprite_frag:dx},lt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},In={basic:{uniforms:qe([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:qe([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new It(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:qe([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:qe([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:qe([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new It(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:qe([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:qe([lt.points,lt.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:qe([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:qe([lt.common,lt.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:qe([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:qe([lt.sprite,lt.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:qe([lt.common,lt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:qe([lt.lights,lt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};In.physical={uniforms:qe([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var Po={r:0,b:0,g:0},Wi=new mn,fx=new Jt;function px(i,t,e,n,s,r,o){let a=new It(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?e:t).get(x)),x}function v(S){let x=!1,_=g(S);_===null?p(a,c):_&&_.isColor&&(p(_,1),x=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,x){let _=g(x);_&&(_.isCubeTexture||_.mapping===pa)?(h===void 0&&(h=new Ot(new Ur(1,1,1),new re({name:"BackgroundCubeMaterial",uniforms:qs(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Wi.copy(x.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fx.makeRotationFromEuler(Wi)),h.material.toneMapped=Zt.getTransfer(_.colorSpace)!==ie,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ot(new De(2,2),new re({name:"BackgroundMaterial",uniforms:qs(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(_.colorSpace)!==ie,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,x){S.getRGB(Po,Vd(i)),n.buffers.color.setClear(Po.r,Po.g,Po.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(S,x=1){a.set(S),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:v,addToRenderList:m}}function mx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,C,D,L,F){let W=!1,V=u(L,D,C);r!==V&&(r=V,l(r.object)),W=f(y,L,D,F),W&&g(y,L,D,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(y,C,D,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,C,D){let L=D.wireframe===!0,F=n[y.id];F===void 0&&(F={},n[y.id]=F);let W=F[C.id];W===void 0&&(W={},F[C.id]=W);let V=W[L];return V===void 0&&(V=d(c()),W[L]=V),V}function d(y){let C=[],D=[],L=[];for(let F=0;F<e;F++)C[F]=0,D[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:L,object:y,attributes:{},index:null}}function f(y,C,D,L){let F=r.attributes,W=C.attributes,V=0,X=D.getAttributes();for(let z in X)if(X[z].location>=0){let at=F[z],ht=W[z];if(ht===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor)),at===void 0||at.attribute!==ht||ht&&at.data!==ht.data)return!0;V++}return r.attributesNum!==V||r.index!==L}function g(y,C,D,L){let F={},W=C.attributes,V=0,X=D.getAttributes();for(let z in X)if(X[z].location>=0){let at=W[z];at===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(at=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(at=y.instanceColor));let ht={};ht.attribute=at,at&&at.data&&(ht.data=at.data),F[z]=ht,V++}r.attributes=F,r.attributesNum=V,r.index=L}function v(){let y=r.newAttributes;for(let C=0,D=y.length;C<D;C++)y[C]=0}function m(y){p(y,0)}function p(y,C){let D=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;D[y]=1,L[y]===0&&(i.enableVertexAttribArray(y),L[y]=1),F[y]!==C&&(i.vertexAttribDivisor(y,C),F[y]=C)}function S(){let y=r.newAttributes,C=r.enabledAttributes;for(let D=0,L=C.length;D<L;D++)C[D]!==y[D]&&(i.disableVertexAttribArray(D),C[D]=0)}function x(y,C,D,L,F,W,V){V===!0?i.vertexAttribIPointer(y,C,D,F,W):i.vertexAttribPointer(y,C,D,L,F,W)}function _(y,C,D,L){v();let F=L.attributes,W=D.getAttributes(),V=C.defaultAttributeValues;for(let X in W){let z=W[X];if(z.location>=0){let et=F[X];if(et===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(et=y.instanceColor)),et!==void 0){let at=et.normalized,ht=et.itemSize,Rt=t.get(et);if(Rt===void 0)continue;let $t=Rt.buffer,$=Rt.type,it=Rt.bytesPerElement,_t=$===i.INT||$===i.UNSIGNED_INT||et.gpuType===rh;if(et.isInterleavedBufferAttribute){let tt=et.data,Ct=tt.stride,Ut=et.offset;if(tt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<z.locationSize;Pt++)p(z.location+Pt,tt.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Pt=0;Pt<z.locationSize;Pt++)m(z.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let Pt=0;Pt<z.locationSize;Pt++)x(z.location+Pt,ht/z.locationSize,$,at,Ct*it,(Ut+ht/z.locationSize*Pt)*it,_t)}else{if(et.isInstancedBufferAttribute){for(let tt=0;tt<z.locationSize;tt++)p(z.location+tt,et.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let tt=0;tt<z.locationSize;tt++)m(z.location+tt);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let tt=0;tt<z.locationSize;tt++)x(z.location+tt,ht/z.locationSize,$,at,ht*it,ht/z.locationSize*tt*it,_t)}}else if(V!==void 0){let at=V[X];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(z.location,at);break;case 3:i.vertexAttrib3fv(z.location,at);break;case 4:i.vertexAttrib4fv(z.location,at);break;default:i.vertexAttrib1fv(z.location,at)}}}}S()}function T(){b();for(let y in n){let C=n[y];for(let D in C){let L=C[D];for(let F in L)h(L[F].object),delete L[F];delete C[D]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;let C=n[y.id];for(let D in C){let L=C[D];for(let F in L)h(L[F].object),delete L[F];delete C[D]}delete n[y.id]}function R(y){for(let C in n){let D=n[C];if(D[y.id]===void 0)continue;let L=D[y.id];for(let F in L)h(L[F].object),delete L[F];delete D[y.id]}}function b(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:b,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function gx(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function xx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Pe&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let b=R===ns&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==ni&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Ln&&!b)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:T,maxSamples:A}}function vx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Kn,a=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let S=r?0:n,x=S*4,_=p.clippingState||null;c.value=_,_=h(g,d,x,f);for(let T=0;T!==x;++T)_[T]=e[T];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=f+v*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=f;x!==v;++x,_+=4)o.copy(u[x]).applyMatrix4(S,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function _x(i){let t=new WeakMap;function e(o,a){return a===kc?o.mapping=zs:a===Vc&&(o.mapping=ks),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===kc||a===Vc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ml(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ta=class extends Xs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ds=4,zu=[.125,.215,.35,.446,.526,.582],Zi=20,Mc=new ta,ku=new It,Sc=null,bc=0,wc=0,Ac=!1,Xi=(1+Math.sqrt(5))/2,Ps=1/Xi,Vu=[new U(-Xi,Ps,0),new U(Xi,Ps,0),new U(-Ps,0,Xi),new U(Ps,0,Xi),new U(0,Xi,-Ps),new U(0,Xi,Ps),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],ea=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Sc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),wc=this._renderer.getActiveMipmapLevel(),Ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sc,bc,wc),this._renderer.xr.enabled=Ac,t.scissorTest=!1,Lo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zs||t.mapping===ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sc=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),wc=this._renderer.getActiveMipmapLevel(),Ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:_e,minFilter:_e,generateMipmaps:!1,type:ns,format:Pe,colorSpace:Ks,depthBuffer:!1},s=Hu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yx(r)),this._blurMaterial=Mx(r,t,e)}return s}_compileMaterial(t){let e=new Ot(this._lodPlanes[0],t);this._renderer.compile(e,Mc)}_sceneToCubeUV(t,e,n,s){let a=new Be(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ku),h.toneMapping=Dn,h.autoClear=!1;let f=new Jo({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),g=new Ot(new Ur,f),v=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(ku),v=!0);for(let p=0;p<6;p++){let S=p%3;S===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):S===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let x=this._cubeSize;Lo(s,S*x,p>2?x:0,x,x),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===zs||t.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ot(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Lo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Mc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Vu[(s-r-1)%Vu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ot(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Zi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Zi;m>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zi}`);let p=[],S=0;for(let R=0;R<Zi;++R){let b=R/v,M=Math.exp(-b*b/2);p.push(M),R===0?S+=M:R<m&&(S+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;let _=this._sizeLods[s],T=3*_*(s>x-Ds?s-x+Ds:0),A=4*(this._cubeSize-_);Lo(e,T,A,3*_,2*_),c.setRenderTarget(e),c.render(u,Mc)}};function yx(i){let t=[],e=[],n=[],s=i,r=i-Ds+1+zu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ds?c=zu[o-i+Ds-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,S=new Float32Array(v*g*f),x=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let A=0;A<f;A++){let R=A%3*2/3-1,b=A>2?0:-1,M=[R,b,0,R+2/3,b,0,R+2/3,b+1,0,R,b,0,R+2/3,b+1,0,R,b+1,0];S.set(M,v*g*A),x.set(d,m*g*A);let y=[A,A,A,A,A,A];_.set(y,p*g*A)}let T=new we;T.setAttribute("position",new Wt(S,v)),T.setAttribute("uv",new Wt(x,m)),T.setAttribute("faceIndex",new Wt(_,p)),t.push(T),s>Ds&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Hu(i,t,e){let n=new pn(i,t,e);return n.texture.mapping=pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Mx(i,t,e){let n=new Float32Array(Zi),s=new U(0,1,0);return new re({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fh(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Gu(){return new re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fh(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Wu(){return new re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function fh(){return`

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
	`}function Sx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===kc||c===Vc,h=c===zs||c===ks;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ea(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new ea(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function bx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ar("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function wx(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let S=f.array;v=f.version;for(let x=0,_=S.length;x<_;x+=3){let T=S[x+0],A=S[x+1],R=S[x+2];d.push(T,A,A,R,R,T)}}else if(g!==void 0){let S=g.array;v=g.version;for(let x=0,_=S.length/3-1;x<_;x+=3){let T=x+0,A=x+1,R=x+2;d.push(T,A,A,R,R,T)}}else return;let m=new(Bd(d)?Qo:Ko)(d,1);m.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Ax(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*v[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ex(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Tx(i,t,e){let n=new WeakMap,s=new xe;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],x=0;f===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let _=a.attributes.position.count*x,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*T*4*u),R=new Ws(A,_,T,u);R.type=Ln,R.needsUpdate=!0;let b=x*4;for(let y=0;y<u;y++){let C=m[y],D=p[y],L=S[y],F=_*T*4*y;for(let W=0;W<C.count;W++){let V=W*b;f===!0&&(s.fromBufferAttribute(C,W),A[F+V+0]=s.x,A[F+V+1]=s.y,A[F+V+2]=s.z,A[F+V+3]=0),g===!0&&(s.fromBufferAttribute(D,W),A[F+V+4]=s.x,A[F+V+5]=s.y,A[F+V+6]=s.z,A[F+V+7]=0),v===!0&&(s.fromBufferAttribute(L,W),A[F+V+8]=s.x,A[F+V+9]=s.y,A[F+V+10]=s.z,A[F+V+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new rt(_,T)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Cx(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Qi=class extends ze{constructor(t,e,n,s,r,o,a,c,l,h=Ns){if(h!==Ns&&h!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ns&&(n=Un),n===void 0&&h===Gs&&(n=Hs),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:an,this.minFilter=c!==void 0?c:an,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Gd=new ze,qu=new Qi(1,1),Wd=new Ws,qd=new _l,Xd=new jo,Xu=[],Yu=[],$u=new Float32Array(16),Zu=new Float32Array(9),Ju=new Float32Array(4);function js(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Xu[s];if(r===void 0&&(r=new Float32Array(s),Xu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ee(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ga(i,t){let e=Yu[t];e===void 0&&(e=new Int32Array(t),Yu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Rx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Ee(e,t)}}function Px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Ee(e,t)}}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Ee(e,t)}}function Dx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(Ae(e,n))return;Ju.set(n),i.uniformMatrix2fv(this.addr,!1,Ju),Ee(e,n)}}function Ux(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(Ae(e,n))return;Zu.set(n),i.uniformMatrix3fv(this.addr,!1,Zu),Ee(e,n)}}function Nx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(Ae(e,n))return;$u.set(n),i.uniformMatrix4fv(this.addr,!1,$u),Ee(e,n)}}function Fx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Ee(e,t)}}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Ee(e,t)}}function zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Ee(e,t)}}function kx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Ee(e,t)}}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Ee(e,t)}}function Gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Ee(e,t)}}function Wx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(qu.compareFunction=Vr,r=qu):r=Gd,e.setTexture2D(t||r,s)}function qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||qd,s)}function Xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Xd,s)}function Yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wd,s)}function $x(i){switch(i){case 5126:return Rx;case 35664:return Ix;case 35665:return Px;case 35666:return Lx;case 35674:return Dx;case 35675:return Ux;case 35676:return Nx;case 5124:case 35670:return Fx;case 35667:case 35671:return Ox;case 35668:case 35672:return Bx;case 35669:case 35673:return zx;case 5125:return kx;case 36294:return Vx;case 36295:return Hx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return Yx}}function Zx(i,t){i.uniform1fv(this.addr,t)}function Jx(i,t){let e=js(t,this.size,2);i.uniform2fv(this.addr,e)}function Kx(i,t){let e=js(t,this.size,3);i.uniform3fv(this.addr,e)}function Qx(i,t){let e=js(t,this.size,4);i.uniform4fv(this.addr,e)}function jx(i,t){let e=js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function tv(i,t){let e=js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ev(i,t){let e=js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function nv(i,t){i.uniform1iv(this.addr,t)}function iv(i,t){i.uniform2iv(this.addr,t)}function sv(i,t){i.uniform3iv(this.addr,t)}function rv(i,t){i.uniform4iv(this.addr,t)}function ov(i,t){i.uniform1uiv(this.addr,t)}function av(i,t){i.uniform2uiv(this.addr,t)}function cv(i,t){i.uniform3uiv(this.addr,t)}function lv(i,t){i.uniform4uiv(this.addr,t)}function hv(i,t,e){let n=this.cache,s=t.length,r=ga(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Gd,r[o])}function uv(i,t,e){let n=this.cache,s=t.length,r=ga(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||qd,r[o])}function dv(i,t,e){let n=this.cache,s=t.length,r=ga(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Xd,r[o])}function fv(i,t,e){let n=this.cache,s=t.length,r=ga(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Wd,r[o])}function pv(i){switch(i){case 5126:return Zx;case 35664:return Jx;case 35665:return Kx;case 35666:return Qx;case 35674:return jx;case 35675:return tv;case 35676:return ev;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return sv;case 35669:case 35673:return rv;case 5125:return ov;case 36294:return av;case 36295:return cv;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return fv}}var Sl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$x(e.type)}},bl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=pv(e.type)}},wl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ec=/(\w+)(\])?(\[|\.)?/g;function Ku(i,t){i.seq.push(t),i.map[t.id]=t}function mv(i,t,e){let n=i.name,s=n.length;for(Ec.lastIndex=0;;){let r=Ec.exec(n),o=Ec.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ku(e,l===void 0?new Sl(a,i,t):new bl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new wl(a),Ku(e,u)),e=u}}}var Os=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);mv(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Qu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var gv=37297,xv=0;function vv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ju=new Ht;function _v(i){Zt._getMatrix(ju,Zt.workingColorSpace,i);let t=`mat3( ${ju.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case ma:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function td(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+vv(i.getShaderSource(t),o)}else return s}function yv(i,t){let e=_v(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Mv(i,t){let e;switch(t){case Wp:e="Linear";break;case qp:e="Reinhard";break;case Xp:e="Cineon";break;case Yp:e="ACESFilmic";break;case Zp:e="AgX";break;case Jp:e="Neutral";break;case $p:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Do=new U;function Sv(){Zt.getLuminanceCoefficients(Do);let i=Do.x.toFixed(4),t=Do.y.toFixed(4),e=Do.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function wv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Av(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Er(i){return i!==""}function ed(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function Al(i){return i.replace(Ev,Cv)}var Tv=new Map;function Cv(i,t){let e=zt[t];if(e===void 0){let n=Tv.get(t);if(n!==void 0)e=zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Al(e)}var Rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function id(i){return i.replace(Rv,Iv)}function Iv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Pv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ed?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ih?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function Lv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zs:case ks:t="ENVMAP_TYPE_CUBE";break;case pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Dv(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ks&&(t="ENVMAP_MODE_REFRACTION"),t}function Uv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sh:t="ENVMAP_BLENDING_MULTIPLY";break;case Hp:t="ENVMAP_BLENDING_MIX";break;case Gp:t="ENVMAP_BLENDING_ADD";break}return t}function Nv(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Fv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Pv(e),l=Lv(e),h=Dv(e),u=Uv(e),d=Nv(e),f=bv(e),g=wv(r),v=s.createProgram(),m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Er).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Er).join(`
`),p.length>0&&(p+=`
`)):(m=[sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),p=[sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Dn?"#define TONE_MAPPING":"",e.toneMapping!==Dn?zt.tonemapping_pars_fragment:"",e.toneMapping!==Dn?Mv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,yv("linearToOutputTexel",e.outputColorSpace),Sv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Er).join(`
`)),o=Al(o),o=ed(o,e),o=nd(o,e),a=Al(a),a=ed(a,e),a=nd(a,e),o=id(o),a=id(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=S+m+o,_=S+p+a,T=Qu(s,s.VERTEX_SHADER,x),A=Qu(s,s.FRAGMENT_SHADER,_);s.attachShader(v,T),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(v).trim(),L=s.getShaderInfoLog(T).trim(),F=s.getShaderInfoLog(A).trim(),W=!0,V=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,A);else{let X=td(s,T,"vertex"),z=td(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+X+`
`+z)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(L===""||F==="")&&(V=!1);V&&(C.diagnostics={runnable:W,programLog:D,vertexShader:{log:L,prefix:m},fragmentShader:{log:F,prefix:p}})}s.deleteShader(T),s.deleteShader(A),b=new Os(s,v),M=Av(s,v)}let b;this.getUniforms=function(){return b===void 0&&R(this),b};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,gv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=A,this}var Ov=0,El=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Tl(t),e.set(t,n)),n}},Tl=class{constructor(t){this.id=Ov++,this.code=t,this.usedTimes=0}};function Bv(i,t,e,n,s,r,o){let a=new Dr,c=new El,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,y,C,D,L){let F=D.fog,W=L.geometry,V=M.isMeshStandardMaterial?D.environment:null,X=(M.isMeshStandardMaterial?e:t).get(M.envMap||V),z=X&&X.mapping===pa?X.image.height:null,et=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let at=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ht=at!==void 0?at.length:0,Rt=0;W.morphAttributes.position!==void 0&&(Rt=1),W.morphAttributes.normal!==void 0&&(Rt=2),W.morphAttributes.color!==void 0&&(Rt=3);let $t,$,it,_t;if(et){let ne=In[et];$t=ne.vertexShader,$=ne.fragmentShader}else $t=M.vertexShader,$=M.fragmentShader,c.update(M),it=c.getVertexShaderID(M),_t=c.getFragmentShaderID(M);let tt=i.getRenderTarget(),Ct=i.state.buffers.depth.getReversed(),Ut=L.isInstancedMesh===!0,Pt=L.isBatchedMesh===!0,Xt=!!M.map,J=!!M.matcap,st=!!X,P=!!M.aoMap,Et=!!M.lightMap,j=!!M.bumpMap,vt=!!M.normalMap,ct=!!M.displacementMap,Lt=!!M.emissiveMap,gt=!!M.metalnessMap,I=!!M.roughnessMap,w=M.anisotropy>0,k=M.clearcoat>0,Y=M.dispersion>0,Q=M.iridescence>0,Z=M.sheen>0,St=M.transmission>0,ut=w&&!!M.anisotropyMap,xt=k&&!!M.clearcoatMap,qt=k&&!!M.clearcoatNormalMap,nt=k&&!!M.clearcoatRoughnessMap,yt=Q&&!!M.iridescenceMap,Dt=Q&&!!M.iridescenceThicknessMap,Nt=Z&&!!M.sheenColorMap,Mt=Z&&!!M.sheenRoughnessMap,Yt=!!M.specularMap,Gt=!!M.specularColorMap,oe=!!M.specularIntensityMap,N=St&&!!M.transmissionMap,dt=St&&!!M.thicknessMap,q=!!M.gradientMap,K=!!M.alphaMap,mt=M.alphaTest>0,ft=!!M.alphaHash,kt=!!M.extensions,ge=Dn;M.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(ge=i.toneMapping);let Ue={shaderID:et,shaderType:M.type,shaderName:M.name,vertexShader:$t,fragmentShader:$,defines:M.defines,customVertexShaderID:it,customFragmentShaderID:_t,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Pt,batchingColor:Pt&&L._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&L.instanceColor!==null,instancingMorph:Ut&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Ks,alphaToCoverage:!!M.alphaToCoverage,map:Xt,matcap:J,envMap:st,envMapMode:st&&X.mapping,envMapCubeUVHeight:z,aoMap:P,lightMap:Et,bumpMap:j,normalMap:vt,displacementMap:d&&ct,emissiveMap:Lt,normalMapObjectSpace:vt&&M.normalMapType===jp,normalMapTangentSpace:vt&&M.normalMapType===Od,metalnessMap:gt,roughnessMap:I,anisotropy:w,anisotropyMap:ut,clearcoat:k,clearcoatMap:xt,clearcoatNormalMap:qt,clearcoatRoughnessMap:nt,dispersion:Y,iridescence:Q,iridescenceMap:yt,iridescenceThicknessMap:Dt,sheen:Z,sheenColorMap:Nt,sheenRoughnessMap:Mt,specularMap:Yt,specularColorMap:Gt,specularIntensityMap:oe,transmission:St,transmissionMap:N,thicknessMap:dt,gradientMap:q,opaque:M.transparent===!1&&M.blending===Si&&M.alphaToCoverage===!1,alphaMap:K,alphaTest:mt,alphaHash:ft,combine:M.combine,mapUv:Xt&&v(M.map.channel),aoMapUv:P&&v(M.aoMap.channel),lightMapUv:Et&&v(M.lightMap.channel),bumpMapUv:j&&v(M.bumpMap.channel),normalMapUv:vt&&v(M.normalMap.channel),displacementMapUv:ct&&v(M.displacementMap.channel),emissiveMapUv:Lt&&v(M.emissiveMap.channel),metalnessMapUv:gt&&v(M.metalnessMap.channel),roughnessMapUv:I&&v(M.roughnessMap.channel),anisotropyMapUv:ut&&v(M.anisotropyMap.channel),clearcoatMapUv:xt&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:qt&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&v(M.sheenRoughnessMap.channel),specularMapUv:Yt&&v(M.specularMap.channel),specularColorMapUv:Gt&&v(M.specularColorMap.channel),specularIntensityMapUv:oe&&v(M.specularIntensityMap.channel),transmissionMapUv:N&&v(M.transmissionMap.channel),thicknessMapUv:dt&&v(M.thicknessMap.channel),alphaMapUv:K&&v(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(vt||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!W.attributes.uv&&(Xt||K),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ct,skinning:L.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Rt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:Xt&&M.map.isVideoTexture===!0&&Zt.getTransfer(M.map.colorSpace)===ie,decodeVideoTextureEmissive:Lt&&M.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(M.emissiveMap.colorSpace)===ie,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===dn,flipSided:M.side===Je,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:kt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&M.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function p(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)y.push(C),y.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(S(y,M),x(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function S(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function x(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let y=g[M.type],C;if(y){let D=In[y];C=Cm.clone(D.uniforms)}else C=M.uniforms;return C}function T(M,y){let C;for(let D=0,L=h.length;D<L;D++){let F=h[D];if(F.cacheKey===y){C=F,++C.usedTimes;break}}return C===void 0&&(C=new Fv(i,y,M,r),h.push(C)),C}function A(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function R(M){c.remove(M)}function b(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:b}}function zv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function kv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function rd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function od(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,d,f,g,v,m){let p=o(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,g,v,m){let p=o(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||kv),n.length>1&&n.sort(d||rd),s.length>1&&s.sort(d||rd)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Vv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new od,i.set(n,[o])):s>=r.length?(o=new od,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Hv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new It};break;case"SpotLight":e={position:new U,direction:new U,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Gv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Wv=0;function qv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Xv(i){let t=new Hv,e=Gv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new Jt,o=new Jt;function a(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,S=0,x=0,_=0,T=0,A=0,R=0;l.sort(qv);for(let M=0,y=l.length;M<y;M++){let C=l[M],D=C.color,L=C.intensity,F=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*L,u+=D.g*L,d+=D.b*L;else if(C.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(C.sh.coefficients[V],L);R++}else if(C.isDirectionalLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,z=e.get(C);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=C.shadow.matrix,S++}n.directional[f]=V,f++}else if(C.isSpotLight){let V=t.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(D).multiplyScalar(L),V.distance=F,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,n.spot[v]=V;let X=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,X.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[v]=X.matrix,C.castShadow){let z=e.get(C);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=W,_++}v++}else if(C.isRectAreaLight){let V=t.get(C);V.color.copy(D).multiplyScalar(L),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=V,m++}else if(C.isPointLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let X=C.shadow,z=e.get(C);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,z.shadowCameraNear=X.camera.near,z.shadowCameraFar=X.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=C.shadow.matrix,x++}n.point[g]=V,g++}else if(C.isHemisphereLight){let V=t.get(C);V.skyColor.copy(C.color).multiplyScalar(L),V.groundColor.copy(C.groundColor).multiplyScalar(L),n.hemi[p]=V,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let b=n.hash;(b.directionalLength!==f||b.pointLength!==g||b.spotLength!==v||b.rectAreaLength!==m||b.hemiLength!==p||b.numDirectionalShadows!==S||b.numPointShadows!==x||b.numSpotShadows!==_||b.numSpotMaps!==T||b.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,b.directionalLength=f,b.pointLength=g,b.spotLength=v,b.rectAreaLength=m,b.hemiLength=p,b.numDirectionalShadows=S,b.numPointShadows=x,b.numSpotShadows=_,b.numSpotMaps=T,b.numLightProbes=R,n.version=Wv++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){let x=l[p];if(x.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(x.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(x.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function ad(i){let t=new Xv(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Yv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ad(i),t.set(s,[a])):r>=o.length?(a=new ad(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Nr=class extends Ai{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cl=class extends Ai{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},$v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zv=`uniform sampler2D shadow_pass;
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
}`;function Jv(i,t,e){let n=new Ki,s=new rt,r=new rt,o=new xe,a=new Nr({depthPacking:dh}),c=new Cl,l={},h=e.maxTextureSize,u={[bi]:Je,[Je]:bi,[dn]:dn},d=new re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:$v,fragmentShader:Zv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new we;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ot(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ed;let p=this.type;this.render=function(A,R,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Mi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=p!==Jn&&this.type===Jn,F=p===Jn&&this.type!==Jn;for(let W=0,V=A.length;W<V;W++){let X=A[W],z=X.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let et=z.getFrameExtents();if(s.multiply(et),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,z.mapSize.y=r.y)),z.map===null||L===!0||F===!0){let ht=this.type!==Jn?{minFilter:an,magFilter:an}:{};z.map!==null&&z.map.dispose(),z.map=new pn(s.x,s.y,ht),z.map.texture.name=X.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let at=z.getViewportCount();for(let ht=0;ht<at;ht++){let Rt=z.getViewport(ht);o.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),D.viewport(o),z.updateMatrices(X,ht),n=z.getFrustum(),_(R,b,z.camera,X,this.type)}z.isPointLightShadow!==!0&&this.type===Jn&&S(z,b),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,y,C)};function S(A,R){let b=t.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new pn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,b,d,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,b,f,v,null)}function x(A,R,b,M){let y=null,C=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)y=C;else if(y=b.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let D=y.uuid,L=R.uuid,F=l[D];F===void 0&&(F={},l[D]=F);let W=F[L];W===void 0&&(W=y.clone(),F[L]=W,R.addEventListener("dispose",T)),y=W}if(y.visible=R.visible,y.wireframe=R.wireframe,M===Jn?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,b.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let D=i.properties.get(y);D.light=b}return y}function _(A,R,b,M,y){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Jn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let L=t.update(A),F=A.material;if(Array.isArray(F)){let W=L.groups;for(let V=0,X=W.length;V<X;V++){let z=W[V],et=F[z.materialIndex];if(et&&et.visible){let at=x(A,et,M,y);A.onBeforeShadow(i,A,R,b,L,at,z),i.renderBufferDirect(b,null,L,at,A,z),A.onAfterShadow(i,A,R,b,L,at,z)}}}else if(F.visible){let W=x(A,F,M,y);A.onBeforeShadow(i,A,R,b,L,W,null),i.renderBufferDirect(b,null,L,W,A,null),A.onAfterShadow(i,A,R,b,L,W,null)}}let D=A.children;for(let L=0,F=D.length;L<F;L++)_(D[L],R,b,M,y)}function T(A){A.target.removeEventListener("dispose",T);for(let b in l){let M=l[b],y=A.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var Kv={[Dc]:Uc,[Nc]:Bc,[Fc]:zc,[Bs]:Oc,[Uc]:Dc,[Bc]:Nc,[zc]:Fc,[Oc]:Bs};function Qv(i,t){function e(){let N=!1,dt=new xe,q=null,K=new xe(0,0,0,0);return{setMask:function(mt){q!==mt&&!N&&(i.colorMask(mt,mt,mt,mt),q=mt)},setLocked:function(mt){N=mt},setClear:function(mt,ft,kt,ge,Ue){Ue===!0&&(mt*=ge,ft*=ge,kt*=ge),dt.set(mt,ft,kt,ge),K.equals(dt)===!1&&(i.clearColor(mt,ft,kt,ge),K.copy(dt))},reset:function(){N=!1,q=null,K.set(-1,0,0,0)}}}function n(){let N=!1,dt=!1,q=null,K=null,mt=null;return{setReversed:function(ft){if(dt!==ft){let kt=t.get("EXT_clip_control");dt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);let ge=mt;mt=null,this.setClear(ge)}dt=ft},getReversed:function(){return dt},setTest:function(ft){ft?tt(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(ft){q!==ft&&!N&&(i.depthMask(ft),q=ft)},setFunc:function(ft){if(dt&&(ft=Kv[ft]),K!==ft){switch(ft){case Dc:i.depthFunc(i.NEVER);break;case Uc:i.depthFunc(i.ALWAYS);break;case Nc:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case Fc:i.depthFunc(i.EQUAL);break;case Oc:i.depthFunc(i.GEQUAL);break;case Bc:i.depthFunc(i.GREATER);break;case zc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=ft}},setLocked:function(ft){N=ft},setClear:function(ft){mt!==ft&&(dt&&(ft=1-ft),i.clearDepth(ft),mt=ft)},reset:function(){N=!1,q=null,K=null,mt=null,dt=!1}}}function s(){let N=!1,dt=null,q=null,K=null,mt=null,ft=null,kt=null,ge=null,Ue=null;return{setTest:function(ne){N||(ne?tt(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(ne){dt!==ne&&!N&&(i.stencilMask(ne),dt=ne)},setFunc:function(ne,_n,Gn){(q!==ne||K!==_n||mt!==Gn)&&(i.stencilFunc(ne,_n,Gn),q=ne,K=_n,mt=Gn)},setOp:function(ne,_n,Gn){(ft!==ne||kt!==_n||ge!==Gn)&&(i.stencilOp(ne,_n,Gn),ft=ne,kt=_n,ge=Gn)},setLocked:function(ne){N=ne},setClear:function(ne){Ue!==ne&&(i.clearStencil(ne),Ue=ne)},reset:function(){N=!1,dt=null,q=null,K=null,mt=null,ft=null,kt=null,ge=null,Ue=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,S=null,x=null,_=null,T=null,A=null,R=new It(0,0,0),b=0,M=!1,y=null,C=null,D=null,L=null,F=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,X=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(z)[1]),V=X>=1):z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),V=X>=2);let et=null,at={},ht=i.getParameter(i.SCISSOR_BOX),Rt=i.getParameter(i.VIEWPORT),$t=new xe().fromArray(ht),$=new xe().fromArray(Rt);function it(N,dt,q,K){let mt=new Uint8Array(4),ft=i.createTexture();i.bindTexture(N,ft),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<q;kt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(dt+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return ft}let _t={};_t[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),_t[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_t[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),o.setFunc(Bs),j(!1),vt(hu),tt(i.CULL_FACE),P(Mi);function tt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Ct(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ut(N,dt){return u[N]!==dt?(i.bindFramebuffer(N,dt),u[N]=dt,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=dt),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function Pt(N,dt){let q=f,K=!1;if(N){q=d.get(dt),q===void 0&&(q=[],d.set(dt,q));let mt=N.textures;if(q.length!==mt.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,kt=mt.length;ft<kt;ft++)q[ft]=i.COLOR_ATTACHMENT0+ft;q.length=mt.length,K=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,K=!0);K&&i.drawBuffers(q)}function Xt(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let J={[Yi]:i.FUNC_ADD,[Ap]:i.FUNC_SUBTRACT,[Ep]:i.FUNC_REVERSE_SUBTRACT};J[Tp]=i.MIN,J[Cp]=i.MAX;let st={[Rp]:i.ZERO,[Ip]:i.ONE,[Pp]:i.SRC_COLOR,[Pc]:i.SRC_ALPHA,[Op]:i.SRC_ALPHA_SATURATE,[Np]:i.DST_COLOR,[Dp]:i.DST_ALPHA,[Lp]:i.ONE_MINUS_SRC_COLOR,[Lc]:i.ONE_MINUS_SRC_ALPHA,[Fp]:i.ONE_MINUS_DST_COLOR,[Up]:i.ONE_MINUS_DST_ALPHA,[Bp]:i.CONSTANT_COLOR,[zp]:i.ONE_MINUS_CONSTANT_COLOR,[kp]:i.CONSTANT_ALPHA,[Vp]:i.ONE_MINUS_CONSTANT_ALPHA};function P(N,dt,q,K,mt,ft,kt,ge,Ue,ne){if(N===Mi){v===!0&&(Ct(i.BLEND),v=!1);return}if(v===!1&&(tt(i.BLEND),v=!0),N!==wp){if(N!==m||ne!==M){if((p!==Yi||_!==Yi)&&(i.blendEquation(i.FUNC_ADD),p=Yi,_=Yi),ne)switch(N){case Si:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFunc(i.ONE,i.ONE);break;case uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case du:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case du:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}S=null,x=null,T=null,A=null,R.set(0,0,0),b=0,m=N,M=ne}return}mt=mt||dt,ft=ft||q,kt=kt||K,(dt!==p||mt!==_)&&(i.blendEquationSeparate(J[dt],J[mt]),p=dt,_=mt),(q!==S||K!==x||ft!==T||kt!==A)&&(i.blendFuncSeparate(st[q],st[K],st[ft],st[kt]),S=q,x=K,T=ft,A=kt),(ge.equals(R)===!1||Ue!==b)&&(i.blendColor(ge.r,ge.g,ge.b,Ue),R.copy(ge),b=Ue),m=N,M=!1}function Et(N,dt){N.side===dn?Ct(i.CULL_FACE):tt(i.CULL_FACE);let q=N.side===Je;dt&&(q=!q),j(q),N.blending===Si&&N.transparent===!1?P(Mi):P(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let K=N.stencilWrite;a.setTest(K),K&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Lt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(N){y!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),y=N)}function vt(N){N!==Sp?(tt(i.CULL_FACE),N!==C&&(N===hu?i.cullFace(i.BACK):N===bp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),C=N}function ct(N){N!==D&&(V&&i.lineWidth(N),D=N)}function Lt(N,dt,q){N?(tt(i.POLYGON_OFFSET_FILL),(L!==dt||F!==q)&&(i.polygonOffset(dt,q),L=dt,F=q)):Ct(i.POLYGON_OFFSET_FILL)}function gt(N){N?tt(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function I(N){N===void 0&&(N=i.TEXTURE0+W-1),et!==N&&(i.activeTexture(N),et=N)}function w(N,dt,q){q===void 0&&(et===null?q=i.TEXTURE0+W-1:q=et);let K=at[q];K===void 0&&(K={type:void 0,texture:void 0},at[q]=K),(K.type!==N||K.texture!==dt)&&(et!==q&&(i.activeTexture(q),et=q),i.bindTexture(N,dt||_t[N]),K.type=N,K.texture=dt)}function k(){let N=at[et];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function qt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Nt(N){$t.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),$t.copy(N))}function Mt(N){$.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),$.copy(N))}function Yt(N,dt){let q=l.get(dt);q===void 0&&(q=new WeakMap,l.set(dt,q));let K=q.get(N);K===void 0&&(K=i.getUniformBlockIndex(dt,N.name),q.set(N,K))}function Gt(N,dt){let K=l.get(dt).get(N);c.get(dt)!==K&&(i.uniformBlockBinding(dt,K,N.__bindingPointIndex),c.set(dt,K))}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},et=null,at={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,S=null,x=null,_=null,T=null,A=null,R=new It(0,0,0),b=0,M=!1,y=null,C=null,D=null,L=null,F=null,$t.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:Ct,bindFramebuffer:Ut,drawBuffers:Pt,useProgram:Xt,setBlending:P,setMaterial:Et,setFlipSided:j,setCullFace:vt,setLineWidth:ct,setPolygonOffset:Lt,setScissorTest:gt,activeTexture:I,bindTexture:w,unbindTexture:k,compressedTexImage2D:Y,compressedTexImage3D:Q,texImage2D:yt,texImage3D:Dt,updateUBOMapping:Yt,uniformBlockBinding:Gt,texStorage2D:qt,texStorage3D:nt,texSubImage2D:Z,texSubImage3D:St,compressedTexSubImage2D:ut,compressedTexSubImage3D:xt,scissor:Nt,viewport:Mt,reset:oe}}function cd(i,t,e,n){let s=jv(n);switch(e){case Pd:return i*t;case Dd:return i*t;case Ud:return i*t*2;case ch:return i*t/s.components*s.byteLength;case lh:return i*t/s.components*s.byteLength;case Nd:return i*t*2/s.components*s.byteLength;case hh:return i*t*2/s.components*s.byteLength;case Ld:return i*t*3/s.components*s.byteLength;case Pe:return i*t*4/s.components*s.byteLength;case uh:return i*t*4/s.components*s.byteLength;case Vo:case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Go:case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wc:case Xc:return Math.max(i,16)*Math.max(t,8)/4;case Gc:case qc:return Math.max(i,8)*Math.max(t,8)/2;case Yc:case $c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qo:case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fd:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fl:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jv(i){switch(i){case ni:case Cd:return{byteLength:1,components:1};case Pr:case Rd:case ns:return{byteLength:2,components:1};case oh:case ah:return{byteLength:2,components:4};case Un:case rh:case Ln:return{byteLength:4,components:1};case Id:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function t_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return f?new OffscreenCanvas(I,w):$o("canvas")}function v(I,w,k){let Y=1,Q=gt(I);if((Q.width>k||Q.height>k)&&(Y=k/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Z=Math.floor(Y*Q.width),St=Math.floor(Y*Q.height);u===void 0&&(u=g(Z,St));let ut=w?g(Z,St):u;return ut.width=Z,ut.height=St,ut.getContext("2d").drawImage(I,0,0,Z,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+St+")."),ut}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(I,w,k,Y,Q=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Z=w;if(w===i.RED&&(k===i.FLOAT&&(Z=i.R32F),k===i.HALF_FLOAT&&(Z=i.R16F),k===i.UNSIGNED_BYTE&&(Z=i.R8)),w===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.R8UI),k===i.UNSIGNED_SHORT&&(Z=i.R16UI),k===i.UNSIGNED_INT&&(Z=i.R32UI),k===i.BYTE&&(Z=i.R8I),k===i.SHORT&&(Z=i.R16I),k===i.INT&&(Z=i.R32I)),w===i.RG&&(k===i.FLOAT&&(Z=i.RG32F),k===i.HALF_FLOAT&&(Z=i.RG16F),k===i.UNSIGNED_BYTE&&(Z=i.RG8)),w===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RG8UI),k===i.UNSIGNED_SHORT&&(Z=i.RG16UI),k===i.UNSIGNED_INT&&(Z=i.RG32UI),k===i.BYTE&&(Z=i.RG8I),k===i.SHORT&&(Z=i.RG16I),k===i.INT&&(Z=i.RG32I)),w===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),k===i.UNSIGNED_INT&&(Z=i.RGB32UI),k===i.BYTE&&(Z=i.RGB8I),k===i.SHORT&&(Z=i.RGB16I),k===i.INT&&(Z=i.RGB32I)),w===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),k===i.UNSIGNED_INT&&(Z=i.RGBA32UI),k===i.BYTE&&(Z=i.RGBA8I),k===i.SHORT&&(Z=i.RGBA16I),k===i.INT&&(Z=i.RGBA32I)),w===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),w===i.RGBA){let St=Q?ma:Zt.getTransfer(Y);k===i.FLOAT&&(Z=i.RGBA32F),k===i.HALF_FLOAT&&(Z=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Z=St===ie?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(I,w){let k;return I?w===null||w===Un||w===Hs?k=i.DEPTH24_STENCIL8:w===Ln?k=i.DEPTH32F_STENCIL8:w===Pr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Un||w===Hs?k=i.DEPTH_COMPONENT24:w===Ln?k=i.DEPTH_COMPONENT32F:w===Pr&&(k=i.DEPTH_COMPONENT16),k}function T(I,w){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==an&&I.minFilter!==_e?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function A(I){let w=I.target;w.removeEventListener("dispose",A),b(w),w.isVideoTexture&&h.delete(w)}function R(I){let w=I.target;w.removeEventListener("dispose",R),y(w)}function b(I){let w=n.get(I);if(w.__webglInit===void 0)return;let k=I.source,Y=d.get(k);if(Y){let Q=Y[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(I),Object.keys(Y).length===0&&d.delete(k)}n.remove(I)}function M(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let k=I.source,Y=d.get(k);delete Y[w.__cacheKey],o.memory.textures--}function y(I){let w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(w.__webglFramebuffer[Y]))for(let Q=0;Q<w.__webglFramebuffer[Y].length;Q++)i.deleteFramebuffer(w.__webglFramebuffer[Y][Q]);else i.deleteFramebuffer(w.__webglFramebuffer[Y]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Y])}else{if(Array.isArray(w.__webglFramebuffer))for(let Y=0;Y<w.__webglFramebuffer.length;Y++)i.deleteFramebuffer(w.__webglFramebuffer[Y]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Y=0;Y<w.__webglColorRenderbuffer.length;Y++)w.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Y]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let k=I.textures;for(let Y=0,Q=k.length;Y<Q;Y++){let Z=n.get(k[Y]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(k[Y])}n.remove(I)}let C=0;function D(){C=0}function L(){let I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function F(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function W(I,w){let k=n.get(I);if(I.isVideoTexture&&ct(I),I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){let Y=I.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,I,w);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+w)}function V(I,w){let k=n.get(I);if(I.version>0&&k.__version!==I.version){$(k,I,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+w)}function X(I,w){let k=n.get(I);if(I.version>0&&k.__version!==I.version){$(k,I,w);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+w)}function z(I,w){let k=n.get(I);if(I.version>0&&k.__version!==I.version){it(k,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+w)}let et={[Vs]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[Hc]:i.MIRRORED_REPEAT},at={[an]:i.NEAREST,[Kp]:i.NEAREST_MIPMAP_NEAREST,[fo]:i.NEAREST_MIPMAP_LINEAR,[_e]:i.LINEAR,[Ka]:i.LINEAR_MIPMAP_NEAREST,[fn]:i.LINEAR_MIPMAP_LINEAR},ht={[tm]:i.NEVER,[om]:i.ALWAYS,[em]:i.LESS,[Vr]:i.LEQUAL,[nm]:i.EQUAL,[rm]:i.GEQUAL,[im]:i.GREATER,[sm]:i.NOTEQUAL};function Rt(I,w){if(w.type===Ln&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===_e||w.magFilter===Ka||w.magFilter===fo||w.magFilter===fn||w.minFilter===_e||w.minFilter===Ka||w.minFilter===fo||w.minFilter===fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,et[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,et[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,et[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,at[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,at[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ht[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===an||w.minFilter!==fo&&w.minFilter!==fn||w.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function $t(I,w){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",A));let Y=w.source,Q=d.get(Y);Q===void 0&&(Q={},d.set(Y,Q));let Z=F(w);if(Z!==I.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),Q[Z].usedTimes++;let St=Q[I.__cacheKey];St!==void 0&&(Q[I.__cacheKey].usedTimes--,St.usedTimes===0&&M(w)),I.__cacheKey=Z,I.__webglTexture=Q[Z].texture}return k}function $(I,w,k){let Y=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Y=i.TEXTURE_3D);let Q=$t(I,w),Z=w.source;e.bindTexture(Y,I.__webglTexture,i.TEXTURE0+k);let St=n.get(Z);if(Z.version!==St.__version||Q===!0){e.activeTexture(i.TEXTURE0+k);let ut=Zt.getPrimaries(Zt.workingColorSpace),xt=w.colorSpace===Pn?null:Zt.getPrimaries(w.colorSpace),qt=w.colorSpace===Pn||ut===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let nt=v(w.image,!1,s.maxTextureSize);nt=Lt(w,nt);let yt=r.convert(w.format,w.colorSpace),Dt=r.convert(w.type),Nt=x(w.internalFormat,yt,Dt,w.colorSpace,w.isVideoTexture);Rt(Y,w);let Mt,Yt=w.mipmaps,Gt=w.isVideoTexture!==!0,oe=St.__version===void 0||Q===!0,N=Z.dataReady,dt=T(w,nt);if(w.isDepthTexture)Nt=_(w.format===Gs,w.type),oe&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,Nt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Nt,nt.width,nt.height,0,yt,Dt,null));else if(w.isDataTexture)if(Yt.length>0){Gt&&oe&&e.texStorage2D(i.TEXTURE_2D,dt,Nt,Yt[0].width,Yt[0].height);for(let q=0,K=Yt.length;q<K;q++)Mt=Yt[q],Gt?N&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Mt.width,Mt.height,yt,Dt,Mt.data):e.texImage2D(i.TEXTURE_2D,q,Nt,Mt.width,Mt.height,0,yt,Dt,Mt.data);w.generateMipmaps=!1}else Gt?(oe&&e.texStorage2D(i.TEXTURE_2D,dt,Nt,nt.width,nt.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,yt,Dt,nt.data)):e.texImage2D(i.TEXTURE_2D,0,Nt,nt.width,nt.height,0,yt,Dt,nt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Gt&&oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Nt,Yt[0].width,Yt[0].height,nt.depth);for(let q=0,K=Yt.length;q<K;q++)if(Mt=Yt[q],w.format!==Pe)if(yt!==null)if(Gt){if(N)if(w.layerUpdates.size>0){let mt=cd(Mt.width,Mt.height,w.format,w.type);for(let ft of w.layerUpdates){let kt=Mt.data.subarray(ft*mt/Mt.data.BYTES_PER_ELEMENT,(ft+1)*mt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,ft,Mt.width,Mt.height,1,yt,kt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Mt.width,Mt.height,nt.depth,yt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Nt,Mt.width,Mt.height,nt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Mt.width,Mt.height,nt.depth,yt,Dt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,Nt,Mt.width,Mt.height,nt.depth,0,yt,Dt,Mt.data)}else{Gt&&oe&&e.texStorage2D(i.TEXTURE_2D,dt,Nt,Yt[0].width,Yt[0].height);for(let q=0,K=Yt.length;q<K;q++)Mt=Yt[q],w.format!==Pe?yt!==null?Gt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Mt.width,Mt.height,yt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,q,Nt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?N&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,Mt.width,Mt.height,yt,Dt,Mt.data):e.texImage2D(i.TEXTURE_2D,q,Nt,Mt.width,Mt.height,0,yt,Dt,Mt.data)}else if(w.isDataArrayTexture)if(Gt){if(oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Nt,nt.width,nt.height,nt.depth),N)if(w.layerUpdates.size>0){let q=cd(nt.width,nt.height,w.format,w.type);for(let K of w.layerUpdates){let mt=nt.data.subarray(K*q/nt.data.BYTES_PER_ELEMENT,(K+1)*q/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,nt.width,nt.height,1,yt,Dt,mt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,yt,Dt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,nt.width,nt.height,nt.depth,0,yt,Dt,nt.data);else if(w.isData3DTexture)Gt?(oe&&e.texStorage3D(i.TEXTURE_3D,dt,Nt,nt.width,nt.height,nt.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,yt,Dt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,nt.width,nt.height,nt.depth,0,yt,Dt,nt.data);else if(w.isFramebufferTexture){if(oe)if(Gt)e.texStorage2D(i.TEXTURE_2D,dt,Nt,nt.width,nt.height);else{let q=nt.width,K=nt.height;for(let mt=0;mt<dt;mt++)e.texImage2D(i.TEXTURE_2D,mt,Nt,q,K,0,yt,Dt,null),q>>=1,K>>=1}}else if(Yt.length>0){if(Gt&&oe){let q=gt(Yt[0]);e.texStorage2D(i.TEXTURE_2D,dt,Nt,q.width,q.height)}for(let q=0,K=Yt.length;q<K;q++)Mt=Yt[q],Gt?N&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,yt,Dt,Mt):e.texImage2D(i.TEXTURE_2D,q,Nt,yt,Dt,Mt);w.generateMipmaps=!1}else if(Gt){if(oe){let q=gt(nt);e.texStorage2D(i.TEXTURE_2D,dt,Nt,q.width,q.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,Dt,nt)}else e.texImage2D(i.TEXTURE_2D,0,Nt,yt,Dt,nt);m(w)&&p(Y),St.__version=Z.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function it(I,w,k){if(w.image.length!==6)return;let Y=$t(I,w),Q=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+k);let Z=n.get(Q);if(Q.version!==Z.__version||Y===!0){e.activeTexture(i.TEXTURE0+k);let St=Zt.getPrimaries(Zt.workingColorSpace),ut=w.colorSpace===Pn?null:Zt.getPrimaries(w.colorSpace),xt=w.colorSpace===Pn||St===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let qt=w.isCompressedTexture||w.image[0].isCompressedTexture,nt=w.image[0]&&w.image[0].isDataTexture,yt=[];for(let K=0;K<6;K++)!qt&&!nt?yt[K]=v(w.image[K],!0,s.maxCubemapSize):yt[K]=nt?w.image[K].image:w.image[K],yt[K]=Lt(w,yt[K]);let Dt=yt[0],Nt=r.convert(w.format,w.colorSpace),Mt=r.convert(w.type),Yt=x(w.internalFormat,Nt,Mt,w.colorSpace),Gt=w.isVideoTexture!==!0,oe=Z.__version===void 0||Y===!0,N=Q.dataReady,dt=T(w,Dt);Rt(i.TEXTURE_CUBE_MAP,w);let q;if(qt){Gt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Yt,Dt.width,Dt.height);for(let K=0;K<6;K++){q=yt[K].mipmaps;for(let mt=0;mt<q.length;mt++){let ft=q[mt];w.format!==Pe?Nt!==null?Gt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,0,0,ft.width,ft.height,Nt,ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,Yt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,0,0,ft.width,ft.height,Nt,Mt,ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,Yt,ft.width,ft.height,0,Nt,Mt,ft.data)}}}else{if(q=w.mipmaps,Gt&&oe){q.length>0&&dt++;let K=gt(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Yt,K.width,K.height)}for(let K=0;K<6;K++)if(nt){Gt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,yt[K].width,yt[K].height,Nt,Mt,yt[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Yt,yt[K].width,yt[K].height,0,Nt,Mt,yt[K].data);for(let mt=0;mt<q.length;mt++){let kt=q[mt].image[K].image;Gt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,0,0,kt.width,kt.height,Nt,Mt,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,Yt,kt.width,kt.height,0,Nt,Mt,kt.data)}}else{Gt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Nt,Mt,yt[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Yt,Nt,Mt,yt[K]);for(let mt=0;mt<q.length;mt++){let ft=q[mt];Gt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,0,0,Nt,Mt,ft.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,Yt,Nt,Mt,ft.image[K])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),Z.__version=Q.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function _t(I,w,k,Y,Q,Z){let St=r.convert(k.format,k.colorSpace),ut=r.convert(k.type),xt=x(k.internalFormat,St,ut,k.colorSpace),qt=n.get(w),nt=n.get(k);if(nt.__renderTarget=w,!qt.__hasExternalTextures){let yt=Math.max(1,w.width>>Z),Dt=Math.max(1,w.height>>Z);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,Z,xt,yt,Dt,w.depth,0,St,ut,null):e.texImage2D(Q,Z,xt,yt,Dt,0,St,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),vt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,Q,nt.__webglTexture,0,j(w)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,Q,nt.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(I,w,k){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let Y=w.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,Z=_(w.stencilBuffer,Q),St=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=j(w);vt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,Z,w.width,w.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,Z,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Z,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,I)}else{let Y=w.textures;for(let Q=0;Q<Y.length;Q++){let Z=Y[Q],St=r.convert(Z.format,Z.colorSpace),ut=r.convert(Z.type),xt=x(Z.internalFormat,St,ut,Z.colorSpace),qt=j(w);k&&vt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,xt,w.width,w.height):vt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,xt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,xt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(w.depthTexture);Y.__renderTarget=w,(!Y.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),W(w.depthTexture,0);let Q=Y.__webglTexture,Z=j(w);if(w.depthTexture.format===Ns)vt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(w.depthTexture.format===Gs)vt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ut(I){let w=n.get(I),k=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let Y=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Y){let Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=Y}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Ct(w.__webglFramebuffer,I)}else if(k){w.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Y]),w.__webglDepthbuffer[Y]===void 0)w.__webglDepthbuffer[Y]=i.createRenderbuffer(),tt(w.__webglDepthbuffer[Y],I,!1);else{let Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),tt(w.__webglDepthbuffer,I,!1);else{let Y=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,Q)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(I,w,k){let Y=n.get(I);w!==void 0&&_t(Y.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ut(I)}function Xt(I){let w=I.texture,k=n.get(I),Y=n.get(w);I.addEventListener("dispose",R);let Q=I.textures,Z=I.isWebGLCubeRenderTarget===!0,St=Q.length>1;if(St||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=w.version,o.memory.textures++),Z){k.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer[ut]=[];for(let xt=0;xt<w.mipmaps.length;xt++)k.__webglFramebuffer[ut][xt]=i.createFramebuffer()}else k.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer=[];for(let ut=0;ut<w.mipmaps.length;ut++)k.__webglFramebuffer[ut]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(St)for(let ut=0,xt=Q.length;ut<xt;ut++){let qt=n.get(Q[ut]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&vt(I)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ut=0;ut<Q.length;ut++){let xt=Q[ut];k.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ut]);let qt=r.convert(xt.format,xt.colorSpace),nt=r.convert(xt.type),yt=x(xt.internalFormat,qt,nt,xt.colorSpace,I.isXRRenderTarget===!0),Dt=j(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,yt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,k.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(k.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,w);for(let ut=0;ut<6;ut++)if(w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)_t(k.__webglFramebuffer[ut][xt],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,xt);else _t(k.__webglFramebuffer[ut],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ut=0,xt=Q.length;ut<xt;ut++){let qt=Q[ut],nt=n.get(qt);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),Rt(i.TEXTURE_2D,qt),_t(k.__webglFramebuffer,I,qt,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),m(qt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ut=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,Y.__webglTexture),Rt(ut,w),w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)_t(k.__webglFramebuffer[xt],I,w,i.COLOR_ATTACHMENT0,ut,xt);else _t(k.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,ut,0);m(w)&&p(ut),e.unbindTexture()}I.depthBuffer&&Ut(I)}function J(I){let w=I.textures;for(let k=0,Y=w.length;k<Y;k++){let Q=w[k];if(m(Q)){let Z=S(I),St=n.get(Q).__webglTexture;e.bindTexture(Z,St),p(Z),e.unbindTexture()}}}let st=[],P=[];function Et(I){if(I.samples>0){if(vt(I)===!1){let w=I.textures,k=I.width,Y=I.height,Q=i.COLOR_BUFFER_BIT,Z=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(I),ut=w.length>1;if(ut)for(let xt=0;xt<w.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let xt=0;xt<w.length;xt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);let qt=n.get(w[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,k,Y,0,0,k,Y,Q,i.NEAREST),c===!0&&(st.length=0,P.length=0,st.push(i.COLOR_ATTACHMENT0+xt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(st.push(Z),P.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let xt=0;xt<w.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);let qt=n.get(w[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function j(I){return Math.min(s.maxSamples,I.samples)}function vt(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ct(I){let w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Lt(I,w){let k=I.colorSpace,Y=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==Ks&&k!==Pn&&(Zt.getTransfer(k)===ie?(Y!==Pe||Q!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),w}function gt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=D,this.setTexture2D=W,this.setTexture2DArray=V,this.setTexture3D=X,this.setTextureCube=z,this.rebindTextures=Pt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=vt}function e_(i,t){function e(n,s=Pn){let r,o=Zt.getTransfer(s);if(n===ni)return i.UNSIGNED_BYTE;if(n===oh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ah)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Id)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cd)return i.BYTE;if(n===Rd)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===rh)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===ns)return i.HALF_FLOAT;if(n===Pd)return i.ALPHA;if(n===Ld)return i.RGB;if(n===Pe)return i.RGBA;if(n===Dd)return i.LUMINANCE;if(n===Ud)return i.LUMINANCE_ALPHA;if(n===Ns)return i.DEPTH_COMPONENT;if(n===Gs)return i.DEPTH_STENCIL;if(n===ch)return i.RED;if(n===lh)return i.RED_INTEGER;if(n===Nd)return i.RG;if(n===hh)return i.RG_INTEGER;if(n===uh)return i.RGBA_INTEGER;if(n===Vo||n===Ho||n===Go||n===Wo)if(o===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gc||n===Wc||n===qc||n===Xc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yc||n===$c||n===Zc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yc||n===$c)return o===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zc)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jc||n===Kc||n===Qc||n===jc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jc)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kc)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qc)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jc)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tl)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===el)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nl)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===il)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sl)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rl)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ol)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===al)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cl)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ll)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qo||n===hl||n===ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qo)return o===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fd||n===dl||n===fl||n===pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Rl=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Le=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},n_={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(n_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},i_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s_=`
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

}`,Il=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new ze,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new re({vertexShader:i_,fragmentShader:s_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ot(new De(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pl=class extends wi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,v=new Il,m=e.getContextAttributes(),p=null,S=null,x=[],_=[],T=new rt,A=null,R=new Be;R.viewport=new xe;let b=new Be;b.viewport=new xe;let M=[R,b],y=new Rl,C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let it=x[$];return it===void 0&&(it=new Tr,x[$]=it),it.getTargetRaySpace()},this.getControllerGrip=function($){let it=x[$];return it===void 0&&(it=new Tr,x[$]=it),it.getGripSpace()},this.getHand=function($){let it=x[$];return it===void 0&&(it=new Tr,x[$]=it),it.getHandSpace()};function L($){let it=_.indexOf($.inputSource);if(it===-1)return;let _t=x[it];_t!==void 0&&(_t.update($.inputSource,$.frame,l||o),_t.dispatchEvent({type:$.type,data:$.inputSource}))}function F(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",W);for(let $=0;$<x.length;$++){let it=_[$];it!==null&&(_[$]=null,x[$].disconnect(it))}C=null,D=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,S=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",F),s.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){let it={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new pn(f.framebufferWidth,f.framebufferHeight,{format:Pe,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let it=null,_t=null,tt=null;m.depth&&(tt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=m.stencil?Gs:Ns,_t=m.stencil?Hs:Un);let Ct={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new pn(d.textureWidth,d.textureHeight,{format:Pe,type:ni,depthTexture:new Qi(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W($){for(let it=0;it<$.removed.length;it++){let _t=$.removed[it],tt=_.indexOf(_t);tt>=0&&(_[tt]=null,x[tt].disconnect(_t))}for(let it=0;it<$.added.length;it++){let _t=$.added[it],tt=_.indexOf(_t);if(tt===-1){for(let Ut=0;Ut<x.length;Ut++)if(Ut>=_.length){_.push(_t),tt=Ut;break}else if(_[Ut]===null){_[Ut]=_t,tt=Ut;break}if(tt===-1)break}let Ct=x[tt];Ct&&Ct.connect(_t)}}let V=new U,X=new U;function z($,it,_t){V.setFromMatrixPosition(it.matrixWorld),X.setFromMatrixPosition(_t.matrixWorld);let tt=V.distanceTo(X),Ct=it.projectionMatrix.elements,Ut=_t.projectionMatrix.elements,Pt=Ct[14]/(Ct[10]-1),Xt=Ct[14]/(Ct[10]+1),J=(Ct[9]+1)/Ct[5],st=(Ct[9]-1)/Ct[5],P=(Ct[8]-1)/Ct[0],Et=(Ut[8]+1)/Ut[0],j=Pt*P,vt=Pt*Et,ct=tt/(-P+Et),Lt=ct*-P;if(it.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Lt),$.translateZ(ct),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ct[10]===-1)$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let gt=Pt+ct,I=Xt+ct,w=j-Lt,k=vt+(tt-Lt),Y=J*Xt/I*gt,Q=st*Xt/I*gt;$.projectionMatrix.makePerspective(w,k,Y,Q,gt,I),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function et($,it){it===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(it.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let it=$.near,_t=$.far;v.texture!==null&&(v.depthNear>0&&(it=v.depthNear),v.depthFar>0&&(_t=v.depthFar)),y.near=b.near=R.near=it,y.far=b.far=R.far=_t,(C!==y.near||D!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,D=y.far),R.layers.mask=$.layers.mask|2,b.layers.mask=$.layers.mask|4,y.layers.mask=R.layers.mask|b.layers.mask;let tt=$.parent,Ct=y.cameras;et(y,tt);for(let Ut=0;Ut<Ct.length;Ut++)et(Ct[Ut],tt);Ct.length===2?z(y,R,b):y.projectionMatrix.copy(R.projectionMatrix),at($,y,tt)};function at($,it,_t){_t===null?$.matrix.copy(it.matrixWorld):($.matrix.copy(_t.matrixWorld),$.matrix.invert(),$.matrix.multiply(it.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=gl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let ht=null;function Rt($,it){if(h=it.getViewerPose(l||o),g=it,h!==null){let _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let tt=!1;_t.length!==y.cameras.length&&(y.cameras.length=0,tt=!0);for(let Ut=0;Ut<_t.length;Ut++){let Pt=_t[Ut],Xt=null;if(f!==null)Xt=f.getViewport(Pt);else{let st=u.getViewSubImage(d,Pt);Xt=st.viewport,Ut===0&&(t.setRenderTargetTextures(S,st.colorTexture,d.ignoreDepthValues?void 0:st.depthStencilTexture),t.setRenderTarget(S))}let J=M[Ut];J===void 0&&(J=new Be,J.layers.enable(Ut),J.viewport=new xe,M[Ut]=J),J.matrix.fromArray(Pt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Pt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),Ut===0&&(y.matrix.copy(J.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),tt===!0&&y.cameras.push(J)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){let Ut=u.getDepthInformation(_t[0]);Ut&&Ut.isValid&&Ut.texture&&v.init(t,Ut,s.renderState)}}for(let _t=0;_t<x.length;_t++){let tt=_[_t],Ct=x[_t];tt!==null&&Ct!==void 0&&Ct.update(tt,it,l||o)}ht&&ht($,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}let $t=new Hd;$t.setAnimationLoop(Rt),this.setAnimationLoop=function($){ht=$},this.dispose=function(){}}},qi=new mn,r_=new Jt;function o_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Vd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,S,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),x=S.envMap,_=S.envMapRotation;x&&(m.envMap.value=x,qi.copy(_),qi.x*=-1,qi.y*=-1,qi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),m.envMapRotation.value.setFromMatrix4(r_.makeRotationFromEuler(qi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function a_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,x){let _=x.program;n.uniformBlockBinding(S,_)}function l(S,x){let _=s[S.id];_===void 0&&(g(S),_=h(S),s[S.id]=_,S.addEventListener("dispose",m));let T=x.program;n.updateUBOMapping(S,T);let A=t.render.frame;r[S.id]!==A&&(d(S),r[S.id]=A)}function h(S){let x=u();S.__bindingPointIndex=x;let _=i.createBuffer(),T=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let x=s[S.id],_=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let A=0,R=_.length;A<R;A++){let b=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,y=b.length;M<y;M++){let C=b[M];if(f(C,A,M,T)===!0){let D=C.__offset,L=Array.isArray(C.value)?C.value:[C.value],F=0;for(let W=0;W<L.length;W++){let V=L[W],X=v(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,D+F,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,F),F+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,x,_,T){let A=S.value,R=x+"_"+_;if(T[R]===void 0)return typeof A=="number"||typeof A=="boolean"?T[R]=A:T[R]=A.clone(),!0;{let b=T[R];if(typeof A=="number"||typeof A=="boolean"){if(b!==A)return T[R]=A,!0}else if(b.equals(A)===!1)return b.copy(A),!0}return!1}function g(S){let x=S.uniforms,_=0,T=16;for(let R=0,b=x.length;R<b;R++){let M=Array.isArray(x[R])?x[R]:[x[R]];for(let y=0,C=M.length;y<C;y++){let D=M[y],L=Array.isArray(D.value)?D.value:[D.value];for(let F=0,W=L.length;F<W;F++){let V=L[F],X=v(V),z=_%T,et=z%X.boundary,at=z+et;_+=et,at!==0&&T-at<X.storage&&(_+=T-at),D.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=X.storage}}}let A=_%T;return A>0&&(_+=T-A),S.__size=_,S.__cache={},this}function v(S){let x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=48,x.storage=48):S.isMatrix4?(x.boundary=64,x.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),x}function m(S){let x=S.target;x.removeEventListener("dispose",m);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var na=class{constructor(t={}){let{canvas:e=cm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,S=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Oe,this.toneMapping=Dn,this.toneMappingExposure=1;let _=this,T=!1,A=0,R=0,b=null,M=-1,y=null,C=new xe,D=new xe,L=null,F=new It(0),W=0,V=e.width,X=e.height,z=1,et=null,at=null,ht=new xe(0,0,V,X),Rt=new xe(0,0,V,X),$t=!1,$=new Ki,it=!1,_t=!1,tt=new Jt,Ct=new Jt,Ut=new U,Pt=new xe,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function st(){return b===null?z:1}let P=n;function Et(E,O){return e.getContext(E,O)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),P===null){let O="webgl2";if(P=Et(O,E),P===null)throw Et(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let j,vt,ct,Lt,gt,I,w,k,Y,Q,Z,St,ut,xt,qt,nt,yt,Dt,Nt,Mt,Yt,Gt,oe,N;function dt(){j=new bx(P),j.init(),Gt=new e_(P,j),vt=new xx(P,j,t,Gt),ct=new Qv(P,j),vt.reverseDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),Lt=new Ex(P),gt=new zv,I=new t_(P,j,ct,gt,vt,Gt,Lt),w=new _x(_),k=new Sx(_),Y=new Dm(P),oe=new mx(P,Y),Q=new wx(P,Y,Lt,oe),Z=new Cx(P,Q,Y,Lt),Nt=new Tx(P,vt,I),nt=new vx(gt),St=new Bv(_,w,k,j,vt,oe,nt),ut=new o_(_,gt),xt=new Vv,qt=new Yv(j),Dt=new px(_,w,k,ct,Z,f,c),yt=new Jv(_,Z,vt),N=new a_(P,Lt,vt,ct),Mt=new gx(P,j,Lt),Yt=new Ax(P,j,Lt),Lt.programs=St.programs,_.capabilities=vt,_.extensions=j,_.properties=gt,_.renderLists=xt,_.shadowMap=yt,_.state=ct,_.info=Lt}dt();let q=new Pl(_,P);this.xr=q,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let E=j.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=j.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(E){E!==void 0&&(z=E,this.setSize(V,X,!1))},this.getSize=function(E){return E.set(V,X)},this.setSize=function(E,O,H=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,X=O,e.width=Math.floor(E*z),e.height=Math.floor(O*z),H===!0&&(e.style.width=E+"px",e.style.height=O+"px"),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(V*z,X*z).floor()},this.setDrawingBufferSize=function(E,O,H){V=E,X=O,z=H,e.width=Math.floor(E*H),e.height=Math.floor(O*H),this.setViewport(0,0,E,O)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(ht)},this.setViewport=function(E,O,H,G){E.isVector4?ht.set(E.x,E.y,E.z,E.w):ht.set(E,O,H,G),ct.viewport(C.copy(ht).multiplyScalar(z).round())},this.getScissor=function(E){return E.copy(Rt)},this.setScissor=function(E,O,H,G){E.isVector4?Rt.set(E.x,E.y,E.z,E.w):Rt.set(E,O,H,G),ct.scissor(D.copy(Rt).multiplyScalar(z).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(E){ct.setScissorTest($t=E)},this.setOpaqueSort=function(E){et=E},this.setTransparentSort=function(E){at=E},this.getClearColor=function(E){return E.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(E=!0,O=!0,H=!0){let G=0;if(E){let B=!1;if(b!==null){let ot=b.texture.format;B=ot===uh||ot===hh||ot===lh}if(B){let ot=b.texture.type,pt=ot===ni||ot===Un||ot===Pr||ot===Hs||ot===oh||ot===ah,bt=Dt.getClearColor(),wt=Dt.getClearAlpha(),Ft=bt.r,Vt=bt.g,At=bt.b;pt?(g[0]=Ft,g[1]=Vt,g[2]=At,g[3]=wt,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=Ft,v[1]=Vt,v[2]=At,v[3]=wt,P.clearBufferiv(P.COLOR,0,v))}else G|=P.COLOR_BUFFER_BIT}O&&(G|=P.DEPTH_BUFFER_BIT),H&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),xt.dispose(),qt.dispose(),gt.dispose(),w.dispose(),k.dispose(),Z.dispose(),oe.dispose(),N.dispose(),St.dispose(),q.dispose(),q.removeEventListener("sessionstart",nu),q.removeEventListener("sessionend",iu),zi.stop()};function K(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=Lt.autoReset,O=yt.enabled,H=yt.autoUpdate,G=yt.needsUpdate,B=yt.type;dt(),Lt.autoReset=E,yt.enabled=O,yt.autoUpdate=H,yt.needsUpdate=G,yt.type=B}function ft(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function kt(E){let O=E.target;O.removeEventListener("dispose",kt),ge(O)}function ge(E){Ue(E),gt.remove(E)}function Ue(E){let O=gt.get(E).programs;O!==void 0&&(O.forEach(function(H){St.releaseProgram(H)}),E.isShaderMaterial&&St.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,H,G,B,ot){O===null&&(O=Xt);let pt=B.isMesh&&B.matrixWorld.determinant()<0,bt=vp(E,O,H,G,B);ct.setMaterial(G,pt);let wt=H.index,Ft=1;if(G.wireframe===!0){if(wt=Q.getWireframeAttribute(H),wt===void 0)return;Ft=2}let Vt=H.drawRange,At=H.attributes.position,Kt=Vt.start*Ft,ae=(Vt.start+Vt.count)*Ft;ot!==null&&(Kt=Math.max(Kt,ot.start*Ft),ae=Math.min(ae,(ot.start+ot.count)*Ft)),wt!==null?(Kt=Math.max(Kt,0),ae=Math.min(ae,wt.count)):At!=null&&(Kt=Math.max(Kt,0),ae=Math.min(ae,At.count));let ce=ae-Kt;if(ce<0||ce===1/0)return;oe.setup(B,G,bt,H,wt);let $e,jt=Mt;if(wt!==null&&($e=Y.get(wt),jt=Yt,jt.setIndex($e)),B.isMesh)G.wireframe===!0?(ct.setLineWidth(G.wireframeLinewidth*st()),jt.setMode(P.LINES)):jt.setMode(P.TRIANGLES);else if(B.isLine){let Tt=G.linewidth;Tt===void 0&&(Tt=1),ct.setLineWidth(Tt*st()),B.isLineSegments?jt.setMode(P.LINES):B.isLineLoop?jt.setMode(P.LINE_LOOP):jt.setMode(P.LINE_STRIP)}else B.isPoints?jt.setMode(P.POINTS):B.isSprite&&jt.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)jt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))jt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Tt=B._multiDrawStarts,Wn=B._multiDrawCounts,te=B._multiDrawCount,yn=wt?Y.get(wt).bytesPerElement:1,xs=gt.get(G).currentProgram.getUniforms();for(let sn=0;sn<te;sn++)xs.setValue(P,"_gl_DrawID",sn),jt.render(Tt[sn]/yn,Wn[sn])}else if(B.isInstancedMesh)jt.renderInstances(Kt,ce,B.count);else if(H.isInstancedBufferGeometry){let Tt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Wn=Math.min(H.instanceCount,Tt);jt.renderInstances(Kt,ce,Wn)}else jt.render(Kt,ce)};function ne(E,O,H){E.transparent===!0&&E.side===dn&&E.forceSinglePass===!1?(E.side=Je,E.needsUpdate=!0,uo(E,O,H),E.side=bi,E.needsUpdate=!0,uo(E,O,H),E.side=dn):uo(E,O,H)}this.compile=function(E,O,H=null){H===null&&(H=E),p=qt.get(H),p.init(O),x.push(p),H.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),E!==H&&E.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let G=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ot=B.material;if(ot)if(Array.isArray(ot))for(let pt=0;pt<ot.length;pt++){let bt=ot[pt];ne(bt,H,B),G.add(bt)}else ne(ot,H,B),G.add(ot)}),x.pop(),p=null,G},this.compileAsync=function(E,O,H=null){let G=this.compile(E,O,H);return new Promise(B=>{function ot(){if(G.forEach(function(pt){gt.get(pt).currentProgram.isReady()&&G.delete(pt)}),G.size===0){B(E);return}setTimeout(ot,10)}j.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let _n=null;function Gn(E){_n&&_n(E)}function nu(){zi.stop()}function iu(){zi.start()}let zi=new Hd;zi.setAnimationLoop(Gn),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(E){_n=E,q.setAnimationLoop(E),E===null?zi.stop():zi.start()},q.addEventListener("sessionstart",nu),q.addEventListener("sessionend",iu),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(O),O=q.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,O,b),p=qt.get(E,x.length),p.init(O),x.push(p),Ct.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),$.setFromProjectionMatrix(Ct),_t=this.localClippingEnabled,it=nt.init(this.clippingPlanes,_t),m=xt.get(E,S.length),m.init(),S.push(m),q.enabled===!0&&q.isPresenting===!0){let ot=_.xr.getDepthSensingMesh();ot!==null&&Za(ot,O,-1/0,_.sortObjects)}Za(E,O,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(et,at),J=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,J&&Dt.addToRenderList(m,E),this.info.render.frame++,it===!0&&nt.beginShadows();let H=p.state.shadowsArray;yt.render(H,E,O),it===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){let ot=O.cameras;if(B.length>0)for(let pt=0,bt=ot.length;pt<bt;pt++){let wt=ot[pt];ru(G,B,E,wt)}J&&Dt.render(E);for(let pt=0,bt=ot.length;pt<bt;pt++){let wt=ot[pt];su(m,E,wt,wt.viewport)}}else B.length>0&&ru(G,B,E,O),J&&Dt.render(E),su(m,E,O);b!==null&&(I.updateMultisampleRenderTarget(b),I.updateRenderTargetMipmap(b)),E.isScene===!0&&E.onAfterRender(_,E,O),oe.resetDefaultState(),M=-1,y=null,x.pop(),x.length>0?(p=x[x.length-1],it===!0&&nt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Za(E,O,H,G){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||$.intersectsSprite(E)){G&&Pt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ct);let pt=Z.update(E),bt=E.material;bt.visible&&m.push(E,pt,bt,H,Pt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||$.intersectsObject(E))){let pt=Z.update(E),bt=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Pt.copy(E.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Pt.copy(pt.boundingSphere.center)),Pt.applyMatrix4(E.matrixWorld).applyMatrix4(Ct)),Array.isArray(bt)){let wt=pt.groups;for(let Ft=0,Vt=wt.length;Ft<Vt;Ft++){let At=wt[Ft],Kt=bt[At.materialIndex];Kt&&Kt.visible&&m.push(E,pt,Kt,H,Pt.z,At)}}else bt.visible&&m.push(E,pt,bt,H,Pt.z,null)}}let ot=E.children;for(let pt=0,bt=ot.length;pt<bt;pt++)Za(ot[pt],O,H,G)}function su(E,O,H,G){let B=E.opaque,ot=E.transmissive,pt=E.transparent;p.setupLightsView(H),it===!0&&nt.setGlobalState(_.clippingPlanes,H),G&&ct.viewport(C.copy(G)),B.length>0&&ho(B,O,H),ot.length>0&&ho(ot,O,H),pt.length>0&&ho(pt,O,H),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function ru(E,O,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new pn(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?ns:ni,minFilter:fn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));let ot=p.state.transmissionRenderTarget[G.id],pt=G.viewport||C;ot.setSize(pt.z,pt.w);let bt=_.getRenderTarget();_.setRenderTarget(ot),_.getClearColor(F),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),J&&Dt.render(H);let wt=_.toneMapping;_.toneMapping=Dn;let Ft=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),it===!0&&nt.setGlobalState(_.clippingPlanes,G),ho(E,H,G),I.updateMultisampleRenderTarget(ot),I.updateRenderTargetMipmap(ot),j.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let At=0,Kt=O.length;At<Kt;At++){let ae=O[At],ce=ae.object,$e=ae.geometry,jt=ae.material,Tt=ae.group;if(jt.side===dn&&ce.layers.test(G.layers)){let Wn=jt.side;jt.side=Je,jt.needsUpdate=!0,ou(ce,H,G,$e,jt,Tt),jt.side=Wn,jt.needsUpdate=!0,Vt=!0}}Vt===!0&&(I.updateMultisampleRenderTarget(ot),I.updateRenderTargetMipmap(ot))}_.setRenderTarget(bt),_.setClearColor(F,W),Ft!==void 0&&(G.viewport=Ft),_.toneMapping=wt}function ho(E,O,H){let G=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ot=E.length;B<ot;B++){let pt=E[B],bt=pt.object,wt=pt.geometry,Ft=G===null?pt.material:G,Vt=pt.group;bt.layers.test(H.layers)&&ou(bt,O,H,wt,Ft,Vt)}}function ou(E,O,H,G,B,ot){E.onBeforeRender(_,O,H,G,B,ot),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(_,O,H,G,E,ot),B.transparent===!0&&B.side===dn&&B.forceSinglePass===!1?(B.side=Je,B.needsUpdate=!0,_.renderBufferDirect(H,O,G,B,E,ot),B.side=bi,B.needsUpdate=!0,_.renderBufferDirect(H,O,G,B,E,ot),B.side=dn):_.renderBufferDirect(H,O,G,B,E,ot),E.onAfterRender(_,O,H,G,B,ot)}function uo(E,O,H){O.isScene!==!0&&(O=Xt);let G=gt.get(E),B=p.state.lights,ot=p.state.shadowsArray,pt=B.state.version,bt=St.getParameters(E,B.state,ot,O,H),wt=St.getProgramCacheKey(bt),Ft=G.programs;G.environment=E.isMeshStandardMaterial?O.environment:null,G.fog=O.fog,G.envMap=(E.isMeshStandardMaterial?k:w).get(E.envMap||G.environment),G.envMapRotation=G.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Ft===void 0&&(E.addEventListener("dispose",kt),Ft=new Map,G.programs=Ft);let Vt=Ft.get(wt);if(Vt!==void 0){if(G.currentProgram===Vt&&G.lightsStateVersion===pt)return cu(E,bt),Vt}else bt.uniforms=St.getUniforms(E),E.onBeforeCompile(bt,_),Vt=St.acquireProgram(bt,wt),Ft.set(wt,Vt),G.uniforms=bt.uniforms;let At=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(At.clippingPlanes=nt.uniform),cu(E,bt),G.needsLights=yp(E),G.lightsStateVersion=pt,G.needsLights&&(At.ambientLightColor.value=B.state.ambient,At.lightProbe.value=B.state.probe,At.directionalLights.value=B.state.directional,At.directionalLightShadows.value=B.state.directionalShadow,At.spotLights.value=B.state.spot,At.spotLightShadows.value=B.state.spotShadow,At.rectAreaLights.value=B.state.rectArea,At.ltc_1.value=B.state.rectAreaLTC1,At.ltc_2.value=B.state.rectAreaLTC2,At.pointLights.value=B.state.point,At.pointLightShadows.value=B.state.pointShadow,At.hemisphereLights.value=B.state.hemi,At.directionalShadowMap.value=B.state.directionalShadowMap,At.directionalShadowMatrix.value=B.state.directionalShadowMatrix,At.spotShadowMap.value=B.state.spotShadowMap,At.spotLightMatrix.value=B.state.spotLightMatrix,At.spotLightMap.value=B.state.spotLightMap,At.pointShadowMap.value=B.state.pointShadowMap,At.pointShadowMatrix.value=B.state.pointShadowMatrix),G.currentProgram=Vt,G.uniformsList=null,Vt}function au(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=Os.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function cu(E,O){let H=gt.get(E);H.outputColorSpace=O.outputColorSpace,H.batching=O.batching,H.batchingColor=O.batchingColor,H.instancing=O.instancing,H.instancingColor=O.instancingColor,H.instancingMorph=O.instancingMorph,H.skinning=O.skinning,H.morphTargets=O.morphTargets,H.morphNormals=O.morphNormals,H.morphColors=O.morphColors,H.morphTargetsCount=O.morphTargetsCount,H.numClippingPlanes=O.numClippingPlanes,H.numIntersection=O.numClipIntersection,H.vertexAlphas=O.vertexAlphas,H.vertexTangents=O.vertexTangents,H.toneMapping=O.toneMapping}function vp(E,O,H,G,B){O.isScene!==!0&&(O=Xt),I.resetTextureUnits();let ot=O.fog,pt=G.isMeshStandardMaterial?O.environment:null,bt=b===null?_.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Ks,wt=(G.isMeshStandardMaterial?k:w).get(G.envMap||pt),Ft=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Vt=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),At=!!H.morphAttributes.position,Kt=!!H.morphAttributes.normal,ae=!!H.morphAttributes.color,ce=Dn;G.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(ce=_.toneMapping);let $e=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,jt=$e!==void 0?$e.length:0,Tt=gt.get(G),Wn=p.state.lights;if(it===!0&&(_t===!0||E!==y)){let hn=E===y&&G.id===M;nt.setState(G,E,hn)}let te=!1;G.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==Wn.state.version||Tt.outputColorSpace!==bt||B.isBatchedMesh&&Tt.batching===!1||!B.isBatchedMesh&&Tt.batching===!0||B.isBatchedMesh&&Tt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Tt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Tt.instancing===!1||!B.isInstancedMesh&&Tt.instancing===!0||B.isSkinnedMesh&&Tt.skinning===!1||!B.isSkinnedMesh&&Tt.skinning===!0||B.isInstancedMesh&&Tt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Tt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Tt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Tt.instancingMorph===!1&&B.morphTexture!==null||Tt.envMap!==wt||G.fog===!0&&Tt.fog!==ot||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==nt.numPlanes||Tt.numIntersection!==nt.numIntersection)||Tt.vertexAlphas!==Ft||Tt.vertexTangents!==Vt||Tt.morphTargets!==At||Tt.morphNormals!==Kt||Tt.morphColors!==ae||Tt.toneMapping!==ce||Tt.morphTargetsCount!==jt)&&(te=!0):(te=!0,Tt.__version=G.version);let yn=Tt.currentProgram;te===!0&&(yn=uo(G,O,B));let xs=!1,sn=!1,gr=!1,le=yn.getUniforms(),Rn=Tt.uniforms;if(ct.useProgram(yn.program)&&(xs=!0,sn=!0,gr=!0),G.id!==M&&(M=G.id,sn=!0),xs||y!==E){ct.buffers.depth.getReversed()?(tt.copy(E.projectionMatrix),hm(tt),um(tt),le.setValue(P,"projectionMatrix",tt)):le.setValue(P,"projectionMatrix",E.projectionMatrix),le.setValue(P,"viewMatrix",E.matrixWorldInverse);let fi=le.map.cameraPosition;fi!==void 0&&fi.setValue(P,Ut.setFromMatrixPosition(E.matrixWorld)),vt.logarithmicDepthBuffer&&le.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&le.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,sn=!0,gr=!0)}if(B.isSkinnedMesh){le.setOptional(P,B,"bindMatrix"),le.setOptional(P,B,"bindMatrixInverse");let hn=B.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),le.setValue(P,"boneTexture",hn.boneTexture,I))}B.isBatchedMesh&&(le.setOptional(P,B,"batchingTexture"),le.setValue(P,"batchingTexture",B._matricesTexture,I),le.setOptional(P,B,"batchingIdTexture"),le.setValue(P,"batchingIdTexture",B._indirectTexture,I),le.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&le.setValue(P,"batchingColorTexture",B._colorsTexture,I));let xr=H.morphAttributes;if((xr.position!==void 0||xr.normal!==void 0||xr.color!==void 0)&&Nt.update(B,H,yn),(sn||Tt.receiveShadow!==B.receiveShadow)&&(Tt.receiveShadow=B.receiveShadow,le.setValue(P,"receiveShadow",B.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Rn.envMap.value=wt,Rn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&O.environment!==null&&(Rn.envMapIntensity.value=O.environmentIntensity),sn&&(le.setValue(P,"toneMappingExposure",_.toneMappingExposure),Tt.needsLights&&_p(Rn,gr),ot&&G.fog===!0&&ut.refreshFogUniforms(Rn,ot),ut.refreshMaterialUniforms(Rn,G,z,X,p.state.transmissionRenderTarget[E.id]),Os.upload(P,au(Tt),Rn,I)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Os.upload(P,au(Tt),Rn,I),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&le.setValue(P,"center",B.center),le.setValue(P,"modelViewMatrix",B.modelViewMatrix),le.setValue(P,"normalMatrix",B.normalMatrix),le.setValue(P,"modelMatrix",B.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let hn=G.uniformsGroups;for(let fi=0,pi=hn.length;fi<pi;fi++){let lu=hn[fi];N.update(lu,yn),N.bind(lu,yn)}}return yn}function _p(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function yp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(E,O,H){gt.get(E.texture).__webglTexture=O,gt.get(E.depthTexture).__webglTexture=H;let G=gt.get(E);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=H===void 0,G.__autoAllocateDepthBuffer||j.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,O){let H=gt.get(E);H.__webglFramebuffer=O,H.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,H=0){b=E,A=O,R=H;let G=!0,B=null,ot=!1,pt=!1;if(E){let wt=gt.get(E);if(wt.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(P.FRAMEBUFFER,null),G=!1;else if(wt.__webglFramebuffer===void 0)I.setupRenderTarget(E);else if(wt.__hasExternalTextures)I.rebindTextures(E,gt.get(E.texture).__webglTexture,gt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let At=E.depthTexture;if(wt.__boundDepthTexture!==At){if(At!==null&&gt.has(At)&&(E.width!==At.image.width||E.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(E)}}let Ft=E.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(pt=!0);let Vt=gt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Vt[O])?B=Vt[O][H]:B=Vt[O],ot=!0):E.samples>0&&I.useMultisampledRTT(E)===!1?B=gt.get(E).__webglMultisampledFramebuffer:Array.isArray(Vt)?B=Vt[H]:B=Vt,C.copy(E.viewport),D.copy(E.scissor),L=E.scissorTest}else C.copy(ht).multiplyScalar(z).floor(),D.copy(Rt).multiplyScalar(z).floor(),L=$t;if(ct.bindFramebuffer(P.FRAMEBUFFER,B)&&G&&ct.drawBuffers(E,B),ct.viewport(C),ct.scissor(D),ct.setScissorTest(L),ot){let wt=gt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,wt.__webglTexture,H)}else if(pt){let wt=gt.get(E.texture),Ft=O||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,wt.__webglTexture,H||0,Ft)}M=-1},this.readRenderTargetPixels=function(E,O,H,G,B,ot,pt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pt!==void 0&&(bt=bt[pt]),bt){ct.bindFramebuffer(P.FRAMEBUFFER,bt);try{let wt=E.texture,Ft=wt.format,Vt=wt.type;if(!vt.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!vt.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-G&&H>=0&&H<=E.height-B&&P.readPixels(O,H,G,B,Gt.convert(Ft),Gt.convert(Vt),ot)}finally{let wt=b!==null?gt.get(b).__webglFramebuffer:null;ct.bindFramebuffer(P.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(E,O,H,G,B,ot,pt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pt!==void 0&&(bt=bt[pt]),bt){let wt=E.texture,Ft=wt.format,Vt=wt.type;if(!vt.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!vt.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=E.width-G&&H>=0&&H<=E.height-B){ct.bindFramebuffer(P.FRAMEBUFFER,bt);let At=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,At),P.bufferData(P.PIXEL_PACK_BUFFER,ot.byteLength,P.STREAM_READ),P.readPixels(O,H,G,B,Gt.convert(Ft),Gt.convert(Vt),0);let Kt=b!==null?gt.get(b).__webglFramebuffer:null;ct.bindFramebuffer(P.FRAMEBUFFER,Kt);let ae=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await lm(P,ae,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,At),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ot),P.deleteBuffer(At),P.deleteSync(ae),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,O=null,H=0){E.isTexture!==!0&&(Ar("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,E=arguments[1]);let G=Math.pow(2,-H),B=Math.floor(E.image.width*G),ot=Math.floor(E.image.height*G),pt=O!==null?O.x:0,bt=O!==null?O.y:0;I.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,pt,bt,B,ot),ct.unbindTexture()},this.copyTextureToTexture=function(E,O,H=null,G=null,B=0){E.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,E=arguments[1],O=arguments[2],B=arguments[3]||0,H=null);let ot,pt,bt,wt,Ft,Vt,At,Kt,ae,ce=E.isCompressedTexture?E.mipmaps[B]:E.image;H!==null?(ot=H.max.x-H.min.x,pt=H.max.y-H.min.y,bt=H.isBox3?H.max.z-H.min.z:1,wt=H.min.x,Ft=H.min.y,Vt=H.isBox3?H.min.z:0):(ot=ce.width,pt=ce.height,bt=ce.depth||1,wt=0,Ft=0,Vt=0),G!==null?(At=G.x,Kt=G.y,ae=G.z):(At=0,Kt=0,ae=0);let $e=Gt.convert(O.format),jt=Gt.convert(O.type),Tt;O.isData3DTexture?(I.setTexture3D(O,0),Tt=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(I.setTexture2DArray(O,0),Tt=P.TEXTURE_2D_ARRAY):(I.setTexture2D(O,0),Tt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);let Wn=P.getParameter(P.UNPACK_ROW_LENGTH),te=P.getParameter(P.UNPACK_IMAGE_HEIGHT),yn=P.getParameter(P.UNPACK_SKIP_PIXELS),xs=P.getParameter(P.UNPACK_SKIP_ROWS),sn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ce.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ce.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,wt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ft),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Vt);let gr=E.isDataArrayTexture||E.isData3DTexture,le=O.isDataArrayTexture||O.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Rn=gt.get(E),xr=gt.get(O),hn=gt.get(Rn.__renderTarget),fi=gt.get(xr.__renderTarget);ct.bindFramebuffer(P.READ_FRAMEBUFFER,hn.__webglFramebuffer),ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,fi.__webglFramebuffer);for(let pi=0;pi<bt;pi++)gr&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.get(E).__webglTexture,B,Vt+pi),E.isDepthTexture?(le&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.get(O).__webglTexture,B,ae+pi),P.blitFramebuffer(wt,Ft,ot,pt,At,Kt,ot,pt,P.DEPTH_BUFFER_BIT,P.NEAREST)):le?P.copyTexSubImage3D(Tt,B,At,Kt,ae+pi,wt,Ft,ot,pt):P.copyTexSubImage2D(Tt,B,At,Kt,ae+pi,wt,Ft,ot,pt);ct.bindFramebuffer(P.READ_FRAMEBUFFER,null),ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else le?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(Tt,B,At,Kt,ae,ot,pt,bt,$e,jt,ce.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(Tt,B,At,Kt,ae,ot,pt,bt,$e,ce.data):P.texSubImage3D(Tt,B,At,Kt,ae,ot,pt,bt,$e,jt,ce):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,B,At,Kt,ot,pt,$e,jt,ce.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,B,At,Kt,ce.width,ce.height,$e,ce.data):P.texSubImage2D(P.TEXTURE_2D,B,At,Kt,ot,pt,$e,jt,ce);P.pixelStorei(P.UNPACK_ROW_LENGTH,Wn),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,te),P.pixelStorei(P.UNPACK_SKIP_PIXELS,yn),P.pixelStorei(P.UNPACK_SKIP_ROWS,xs),P.pixelStorei(P.UNPACK_SKIP_IMAGES,sn),B===0&&O.generateMipmaps&&P.generateMipmap(Tt),ct.unbindTexture()},this.copyTextureToTexture3D=function(E,O,H=null,G=null,B=0){return E.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,G=arguments[1]||null,E=arguments[2],O=arguments[3],B=arguments[4]||0),Ar('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,O,H,G,B)},this.initRenderTarget=function(E){gt.get(E).__webglFramebuffer===void 0&&I.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?I.setTextureCube(E,0):E.isData3DTexture?I.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?I.setTexture2DArray(E,0):I.setTexture2D(E,0),ct.unbindTexture()},this.resetState=function(){A=0,R=0,b=null,ct.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var Ei=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ti=class extends ze{constructor(t=null,e=1,n=1,s,r,o,a,c,l=an,h=an,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class extends Wt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ls=new Jt,ld=new Jt,Uo=[],hd=new ii,c_=new Jt,br=new Ot,wr=new cn,Ys=class extends Ot{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,c_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),hd.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(hd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),wr.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(n),t.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),ld.multiplyMatrices(n,Ls),br.matrixWorld=ld,br.raycast(t,Uo);for(let o=0,a=Uo.length;o<a;o++){let c=Uo[o];c.instanceId=r,c.object=this,e.push(c)}Uo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ti(new Float32Array(s*this.count),s,this.count,ch,Ln));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ll=class extends Ai{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ud=new Jt,Dl=new Lr,No=new cn,Fo=new U,dd=class extends ke{constructor(t=new we,e=new Ll){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(s),No.radius+=r,t.ray.intersectsSphere(No)===!1)return;ud.copy(s).invert(),Dl.copy(t.ray).applyMatrix4(ud);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,v=f;g<v;g++){let m=l.getX(g);Fo.fromBufferAttribute(u,m),fd(Fo,m,c,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,v=f;g<v;g++)Fo.fromBufferAttribute(u,g),fd(Fo,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fd(i,t,e,n,s,r,o){let a=Dl.distanceSqToPoint(i);if(a<e){let c=new U;Dl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var pd=class extends ze{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new rt:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new U,s=[],r=[],o=[],a=new U,c=new Jt;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Re(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Re(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Fr=class extends gn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ul=class extends Fr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ph(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Oo=new U,Tc=new ph,Cc=new ph,Rc=new ph,Nl=class extends gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Oo.subVectors(s[0],s[1]).add(s[0]),l=Oo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Oo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Oo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Tc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,m),Cc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,m),Rc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Tc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Cc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Rc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Tc.calc(c),Cc.calc(c),Rc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function md(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function l_(i,t){let e=1-i;return e*e*t}function h_(i,t){return 2*(1-i)*i*t}function u_(i,t){return i*i*t}function Cr(i,t,e,n){return l_(i,t)+h_(i,e)+u_(i,n)}function d_(i,t){let e=1-i;return e*e*e*t}function f_(i,t){let e=1-i;return 3*e*e*i*t}function p_(i,t){return 3*(1-i)*i*i*t}function m_(i,t){return i*i*i*t}function Rr(i,t,e,n,s){return d_(i,t)+f_(i,e)+p_(i,n)+m_(i,s)}var ia=class extends gn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(t,s.x,r.x,o.x,a.x),Rr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fl=class extends gn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(t,s.x,r.x,o.x,a.x),Rr(t,s.y,r.y,o.y,a.y),Rr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sa=class extends gn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ol=class extends gn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends gn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Cr(t,s.x,r.x,o.x),Cr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bl=class extends gn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Cr(t,s.x,r.x,o.x),Cr(t,s.y,r.y,o.y),Cr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(md(a,c.x,l.x,h.x,u.x),md(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},zl=Object.freeze({__proto__:null,ArcCurve:Ul,CatmullRomCurve3:Nl,CubicBezierCurve:ia,CubicBezierCurve3:Fl,EllipseCurve:Fr,LineCurve:sa,LineCurve3:Ol,QuadraticBezierCurve:ra,QuadraticBezierCurve3:Bl,SplineCurve:oa}),kl=class extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new zl[s.type]().fromJSON(s))}return this}},aa=class extends kl{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new sa(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ra(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ia(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new oa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Fr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},gd=class i extends we{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Re(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new U,d=new rt,f=new U,g=new U,v=new U,m=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let S=0;S<=e;S++){let x=n+S*h*s,_=Math.sin(x),T=Math.cos(x);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*_,u.y=t[A].y,u.z=t[A].x*T,o.push(u.x,u.y,u.z),d.x=S/e,d.y=A/(t.length-1),a.push(d.x,d.y);let R=c[3*A+0]*_,b=c[3*A+1],M=c[3*A+0]*T;l.push(R,b,M)}}for(let S=0;S<e;S++)for(let x=0;x<t.length-1;x++){let _=x+S*t.length,T=_,A=_+t.length,R=_+t.length+1,b=_+1;r.push(T,A,b),r.push(R,b,A)}this.setIndex(r),this.setAttribute("position",new me(o,3)),this.setAttribute("uv",new me(a,2)),this.setAttribute("normal",new me(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ca=class i extends we{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new U,h=new rt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(a,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},la=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,v=[],m=n/2,p=0;S(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(d,3)),this.setAttribute("uv",new me(f,2));function S(){let _=new U,T=new U,A=0,R=(e-t)/n;for(let b=0;b<=r;b++){let M=[],y=b/r,C=y*(e-t)+t;for(let D=0;D<=s;D++){let L=D/s,F=L*c+a,W=Math.sin(F),V=Math.cos(F);T.x=C*W,T.y=-y*n+m,T.z=C*V,u.push(T.x,T.y,T.z),_.set(W,R,V).normalize(),d.push(_.x,_.y,_.z),f.push(L,1-y),M.push(g++)}v.push(M)}for(let b=0;b<s;b++)for(let M=0;M<r;M++){let y=v[M][b],C=v[M+1][b],D=v[M+1][b+1],L=v[M][b+1];(t>0||M!==0)&&(h.push(y,C,L),A+=3),(e>0||M!==r-1)&&(h.push(C,D,L),A+=3)}l.addGroup(p,A,0),p+=A}function x(_){let T=g,A=new rt,R=new U,b=0,M=_===!0?t:e,y=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let C=g;for(let D=0;D<=s;D++){let F=D/s*c+a,W=Math.cos(F),V=Math.sin(F);R.x=M*V,R.y=m*y,R.z=M*W,u.push(R.x,R.y,R.z),d.push(0,y,0),A.x=W*.5+.5,A.y=V*.5*y+.5,f.push(A.x,A.y),g++}for(let D=0;D<s;D++){let L=T+D,F=C+D;_===!0?h.push(F,F+1,L):h.push(F+1,F,L),b+=3}l.addGroup(p,b,_===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Vl=class extends aa{constructor(t){super(t),this.uuid=Qs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new aa().fromJSON(s))}return this}},g_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Yd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(n&&(r=M_(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return Or(r,o,e,a,c,f,0),o}};function Yd(i,t,e,n,s){let r,o;if(s===L_(i,t,e,n)>0)for(r=t;r<e;r+=n)o=xd(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=xd(r,i[r],i[r+1],o);return o&&xa(o,o.next)&&(zr(o),o=o.next),o}function ji(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(xa(e,e.next)||pe(e.prev,e,e.next)===0)){if(zr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Or(i,t,e,n,s,r,o){if(!i)return;!o&&r&&E_(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?v_(i,n,s,r):x_(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),zr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=__(ji(i),t,e),Or(i,t,e,n,s,r,2)):o===2&&y_(i,t,e,n,s,r):Or(ji(i),t,e,n,s,r,1);break}}}function x_(i){let t=i.prev,e=i,n=i.next;if(pe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Us(s,a,r,c,o,l,g.x,g.y)&&pe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function v_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(pe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,v=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,p=Hl(f,g,t,e,n),S=Hl(v,m,t,e,n),x=i.prevZ,_=i.nextZ;for(;x&&x.z>=p&&_&&_.z<=S;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Us(a,h,c,u,l,d,x.x,x.y)&&pe(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Us(a,h,c,u,l,d,_.x,_.y)&&pe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Us(a,h,c,u,l,d,x.x,x.y)&&pe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=S;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Us(a,h,c,u,l,d,_.x,_.y)&&pe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function __(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!xa(s,r)&&$d(s,n,n.next,r)&&Br(s,r)&&Br(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),zr(n),zr(n.next),n=i=r),n=n.next}while(n!==i);return ji(n)}function y_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&R_(o,a)){let c=Zd(o,a);o=ji(o,o.next),c=ji(c,c.next),Or(o,t,e,n,s,r,0),Or(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function M_(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Yd(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(C_(l));for(s.sort(S_),r=0;r<s.length;r++)e=b_(s[r],e);return e}function S_(i,t){return i.x-t.x}function b_(i,t){let e=w_(i,t);if(!e)return t;let n=Zd(e,i);return ji(n,n.next),ji(e,e.next)}function w_(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Us(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Br(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&A_(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function A_(i,t){return pe(i.prev,i,t.prev)<0&&pe(t.next,i,i.next)<0}function E_(i,t,e,n){let s=i;do s.z===0&&(s.z=Hl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,T_(s)}function T_(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Hl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function C_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Us(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function R_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!I_(i,t)&&(Br(i,t)&&Br(t,i)&&P_(i,t)&&(pe(i.prev,i,t.prev)||pe(i,t.prev,t))||xa(i,t)&&pe(i.prev,i,i.next)>0&&pe(t.prev,t,t.next)>0)}function pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function xa(i,t){return i.x===t.x&&i.y===t.y}function $d(i,t,e,n){let s=zo(pe(i,t,e)),r=zo(pe(i,t,n)),o=zo(pe(e,n,i)),a=zo(pe(e,n,t));return!!(s!==r&&o!==a||s===0&&Bo(i,e,t)||r===0&&Bo(i,n,t)||o===0&&Bo(e,i,n)||a===0&&Bo(e,t,n))}function Bo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function zo(i){return i>0?1:i<0?-1:0}function I_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&$d(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Br(i,t){return pe(i.prev,i,i.next)<0?pe(i,t,i.next)>=0&&pe(i,i.prev,t)>=0:pe(i,t,i.prev)<0||pe(i,i.next,t)<0}function P_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Zd(i,t){let e=new Gl(i.i,i.x,i.y),n=new Gl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xd(i,t,e,n){let s=new Gl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function L_(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ir=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];vd(t),_d(n,t);let o=t.length;e.forEach(vd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,_d(n,e[c]);let a=g_.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function vd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _d(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var yd=class i extends we{constructor(t=new Vl([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new me(s,3)),this.setAttribute("uv",new me(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:D_,x,_=!1,T,A,R,b;p&&(x=p.getSpacedPoints(h),_=!0,d=!1,T=p.computeFrenetFrames(h,!1),A=new U,R=new U,b=new U),d||(m=0,f=0,g=0,v=0);let M=a.extractPoints(l),y=M.shape,C=M.holes;if(!Ir.isClockWise(y)){y=y.reverse();for(let J=0,st=C.length;J<st;J++){let P=C[J];Ir.isClockWise(P)&&(C[J]=P.reverse())}}let L=Ir.triangulateShape(y,C),F=y;for(let J=0,st=C.length;J<st;J++){let P=C[J];y=y.concat(P)}function W(J,st,P){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(st,P)}let V=y.length,X=L.length;function z(J,st,P){let Et,j,vt,ct=J.x-st.x,Lt=J.y-st.y,gt=P.x-J.x,I=P.y-J.y,w=ct*ct+Lt*Lt,k=ct*I-Lt*gt;if(Math.abs(k)>Number.EPSILON){let Y=Math.sqrt(w),Q=Math.sqrt(gt*gt+I*I),Z=st.x-Lt/Y,St=st.y+ct/Y,ut=P.x-I/Q,xt=P.y+gt/Q,qt=((ut-Z)*I-(xt-St)*gt)/(ct*I-Lt*gt);Et=Z+ct*qt-J.x,j=St+Lt*qt-J.y;let nt=Et*Et+j*j;if(nt<=2)return new rt(Et,j);vt=Math.sqrt(nt/2)}else{let Y=!1;ct>Number.EPSILON?gt>Number.EPSILON&&(Y=!0):ct<-Number.EPSILON?gt<-Number.EPSILON&&(Y=!0):Math.sign(Lt)===Math.sign(I)&&(Y=!0),Y?(Et=-Lt,j=ct,vt=Math.sqrt(w)):(Et=ct,j=Lt,vt=Math.sqrt(w/2))}return new rt(Et/vt,j/vt)}let et=[];for(let J=0,st=F.length,P=st-1,Et=J+1;J<st;J++,P++,Et++)P===st&&(P=0),Et===st&&(Et=0),et[J]=z(F[J],F[P],F[Et]);let at=[],ht,Rt=et.concat();for(let J=0,st=C.length;J<st;J++){let P=C[J];ht=[];for(let Et=0,j=P.length,vt=j-1,ct=Et+1;Et<j;Et++,vt++,ct++)vt===j&&(vt=0),ct===j&&(ct=0),ht[Et]=z(P[Et],P[vt],P[ct]);at.push(ht),Rt=Rt.concat(ht)}for(let J=0;J<m;J++){let st=J/m,P=f*Math.cos(st*Math.PI/2),Et=g*Math.sin(st*Math.PI/2)+v;for(let j=0,vt=F.length;j<vt;j++){let ct=W(F[j],et[j],Et);tt(ct.x,ct.y,-P)}for(let j=0,vt=C.length;j<vt;j++){let ct=C[j];ht=at[j];for(let Lt=0,gt=ct.length;Lt<gt;Lt++){let I=W(ct[Lt],ht[Lt],Et);tt(I.x,I.y,-P)}}}let $t=g+v;for(let J=0;J<V;J++){let st=d?W(y[J],Rt[J],$t):y[J];_?(R.copy(T.normals[0]).multiplyScalar(st.x),A.copy(T.binormals[0]).multiplyScalar(st.y),b.copy(x[0]).add(R).add(A),tt(b.x,b.y,b.z)):tt(st.x,st.y,0)}for(let J=1;J<=h;J++)for(let st=0;st<V;st++){let P=d?W(y[st],Rt[st],$t):y[st];_?(R.copy(T.normals[J]).multiplyScalar(P.x),A.copy(T.binormals[J]).multiplyScalar(P.y),b.copy(x[J]).add(R).add(A),tt(b.x,b.y,b.z)):tt(P.x,P.y,u/h*J)}for(let J=m-1;J>=0;J--){let st=J/m,P=f*Math.cos(st*Math.PI/2),Et=g*Math.sin(st*Math.PI/2)+v;for(let j=0,vt=F.length;j<vt;j++){let ct=W(F[j],et[j],Et);tt(ct.x,ct.y,u+P)}for(let j=0,vt=C.length;j<vt;j++){let ct=C[j];ht=at[j];for(let Lt=0,gt=ct.length;Lt<gt;Lt++){let I=W(ct[Lt],ht[Lt],Et);_?tt(I.x,I.y+x[h-1].y,x[h-1].x+P):tt(I.x,I.y,u+P)}}}$(),it();function $(){let J=s.length/3;if(d){let st=0,P=V*st;for(let Et=0;Et<X;Et++){let j=L[Et];Ct(j[2]+P,j[1]+P,j[0]+P)}st=h+m*2,P=V*st;for(let Et=0;Et<X;Et++){let j=L[Et];Ct(j[0]+P,j[1]+P,j[2]+P)}}else{for(let st=0;st<X;st++){let P=L[st];Ct(P[2],P[1],P[0])}for(let st=0;st<X;st++){let P=L[st];Ct(P[0]+V*h,P[1]+V*h,P[2]+V*h)}}n.addGroup(J,s.length/3-J,0)}function it(){let J=s.length/3,st=0;_t(F,st),st+=F.length;for(let P=0,Et=C.length;P<Et;P++){let j=C[P];_t(j,st),st+=j.length}n.addGroup(J,s.length/3-J,1)}function _t(J,st){let P=J.length;for(;--P>=0;){let Et=P,j=P-1;j<0&&(j=J.length-1);for(let vt=0,ct=h+m*2;vt<ct;vt++){let Lt=V*vt,gt=V*(vt+1),I=st+Et+Lt,w=st+j+Lt,k=st+j+gt,Y=st+Et+gt;Ut(I,w,k,Y)}}}function tt(J,st,P){c.push(J),c.push(st),c.push(P)}function Ct(J,st,P){Pt(J),Pt(st),Pt(P);let Et=s.length/3,j=S.generateTopUV(n,s,Et-3,Et-2,Et-1);Xt(j[0]),Xt(j[1]),Xt(j[2])}function Ut(J,st,P,Et){Pt(J),Pt(st),Pt(Et),Pt(st),Pt(P),Pt(Et);let j=s.length/3,vt=S.generateSideWallUV(n,s,j-6,j-3,j-2,j-1);Xt(vt[0]),Xt(vt[1]),Xt(vt[3]),Xt(vt[1]),Xt(vt[2]),Xt(vt[3])}function Pt(J){s.push(c[J*3+0]),s.push(c[J*3+1]),s.push(c[J*3+2])}function Xt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return U_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new zl[s.type]().fromJSON(s)),new i(n,t.options)}},D_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new rt(r,o),new rt(a,c),new rt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new rt(o,1-c),new rt(l,1-u),new rt(d,1-g),new rt(v,1-p)]:[new rt(a,1-c),new rt(h,1-u),new rt(f,1-g),new rt(m,1-p)]}};function U_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Md=class i extends we{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new U,g=new rt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){let m=v*(n+1);for(let p=0;p<n;p++){let S=p+m,x=S,_=S+n+1,T=S+n+2,A=S+1;a.push(x,_,A),a.push(_,T,A)}}this.setIndex(a),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(l,3)),this.setAttribute("uv",new me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ha=class extends Ai{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Od,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ko(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function N_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var $s=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wl=class extends $s{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fu,endingEnd:fu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case pu:r=t,a=2*e-n;break;case mu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case pu:o=t,c=2*n-e;break;case mu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,S=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,x=(-1-f)*m+(1.5+f)*v+.5*g,_=f*m-f*v;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+S*o[l+T]+x*o[c+T]+_*o[u+T];return r}},ql=class extends $s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Xl=class extends $s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ko(e,this.TimeBufferType),this.values=ko(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ko(t.times,Array),values:ko(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Xo:e=this.InterpolantFactoryMethodDiscrete;break;case ml:e=this.InterpolantFactoryMethodLinear;break;case Qa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xo;case this.InterpolantFactoryMethodLinear:return ml;case this.InterpolantFactoryMethodSmooth:return Qa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&N_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[d+g]||v!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=ml;var ts=class extends wn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Xo;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends wn{};Yl.prototype.ValueTypeName="color";var $l=class extends wn{};$l.prototype.ValueTypeName="number";var Zl=class extends $s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Nn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ua=class extends wn{InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends wn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Xo;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends wn{};Jl.prototype.ValueTypeName="vector";var Kl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},F_=new Kl,Ql=class{constructor(t){this.manager=t!==void 0?t:F_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var da=class extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Zs=class extends da{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ic=new Jt,Sd=new U,bd=new U,jl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Sd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sd),bd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bd),e.updateMatrixWorld(),Ic.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ic),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ic)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var th=class extends jl{constructor(){super(new ta(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends da{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new th}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Js=class extends we{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var mh="\\[\\]\\.:\\/",O_=new RegExp("["+mh+"]","g"),gh="[^"+mh+"]",B_="[^"+mh.replace("\\.","")+"]",z_=/((?:WC+[\/:])*)/.source.replace("WC",gh),k_=/(WCOD+)?/.source.replace("WCOD",B_),V_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gh),H_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gh),G_=new RegExp("^"+z_+k_+V_+H_+"$"),W_=["material","materials","bones","map"],eh=class{constructor(t,e,n){let s=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(O_,"")}static parseTrackName(t){let e=G_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);W_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=eh;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var l1=new Float32Array(1);var wd=new Jt,fa=class{constructor(t,e,n=0,s=1/0){this.ray=new Lr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return wd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wd),this}intersectObject(t,e=!0,n=[]){return nh(t,this,n,e),n.sort(Ad),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)nh(t[s],this,n,e);return n.sort(Ad),n}};function Ad(i,t){return i.distance-t.distance}function nh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)nh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ye=class{constructor(t=0,e=8){this.x=t,this.v=0,this.t=t,this.w=e}set(t){return this.x=this.t=t,this.v=0,this}step(t){let e=this.x-this.t,n=this.w,s=this.v+n*e,r=Math.exp(-n*t);return this.x=this.t+(e+s*t)*r,this.v=(this.v-n*s*t)*r,this.x}get still(){return Math.abs(this.x-this.t)<1e-4&&Math.abs(this.v)<.001}},Jd=class extends ye{constructor(t,e=12,n=.55){super(t,e),this.z=n}step(t){let{w:e,z:n}=this,s=this.x-this.t,r=e*Math.sqrt(1-n*n),o=Math.exp(-n*e*t),a=Math.cos(r*t),c=Math.sin(r*t),l=(this.v+n*e*s)/r;return this.x=this.t+o*(s*a+l*c),this.v=o*((l*r-n*e*s)*a-(s*r+n*e*l)*c),this.x}},Hr=class extends ye{aim(t){let e=(t-this.x)%(Math.PI*2);e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),this.t=this.x+e}},Me=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Ke=(i,t,e)=>i+(t-i)*e,Te=(i,t,e)=>{let n=Me((e-i)/(t-i));return n*n*(3-2*n)},Ci={inOut:i=>i*i*i*(i*(i*6-15)+10),out:i=>1-Math.pow(1-i,3.2),in:i=>i*i*i,outBack:i=>1+2.2*Math.pow(i-1,3)+1.2*Math.pow(i-1,2),irisIn:i=>1-Math.pow(1-i,2.2)*(1-.25*Math.sin(i*Math.PI)),irisOut:i=>i*i*(2.2-1.2*i),linear:i=>i},u1=i=>{let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};var Fn=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,xh=matchMedia("(pointer: coarse)").matches,Kd=localStorage.getItem("hd-quality"),Qe={mode:Kd||"auto",level:Kd==="low"?0:2},Qt={renderer:null,w:1,h:1,dpr:1,time:0,scenes:new Set,tweens:new Set,fps:60,frames:[],init(i){let t=this.renderer=new na({canvas:i,antialias:!xh||devicePixelRatio<2,powerPreference:"high-performance",stencil:!1});t.outputColorSpace=Oe,t.toneMapping=Dn,t.autoClear=!1,t.shadowMap.enabled=!0,t.shadowMap.type=ih,t.setClearColor(1685956,1),t.debug.checkShaderErrors=/[?&]check/.test(location.search),this.steps(),this.resize(),addEventListener("resize",()=>{this.steps(),this.resize()});let e=performance.now(),n=r=>{requestAnimationFrame(n);let o=(r-e)/1e3;e=r,this.frame(Math.min(o,1/20),o)};requestAnimationFrame(n);let s=null;document.addEventListener("visibilitychange",()=>{if(e=performance.now(),clearInterval(s),document.hidden){let r=performance.now();s=setInterval(()=>{let o=performance.now(),a=(o-r)/1e3;r=o;for(let c of[...this.tweens])c.step(a)},250)}})},v:0,at:[0,0,0],ripe:[0,0,0],tries:0,get step(){return this.at[this.v]},steps(){let i=devicePixelRatio||1,t=[2,1.75,1.5,1.25].filter(r=>r<=i&&(!xh||r>1.3)),e=t.length?t:[Math.min(i,1)],n=e[e.length-1];this.ladder=[...e.map(r=>[r,2]),[n,1],[Math.max(Math.min(n,1),xh?Math.min(i,1.2):0),0]];let s=this.ladder.length-1;if(Qe.mode==="auto"){try{this.at=JSON.parse(sessionStorage.getItem("hd-steps"))||this.at}catch{}this.at=this.at.map(r=>Math.min(r||0,s)),Qe.level=this.ladder[this.at[0]][1]}else this.at=this.at.fill(Qe.level?0:s)},view(i){if(i===this.v)return;i===1&&this.at[0]&&this.at[1]<=this.at[0]&&Qe.mode==="auto"&&(this.at[1]=Math.min(this.at[0]+1,this.ladder.length-1));let t=this.step;this.v=i,this.ripe[i]&&this.at[i]&&this.tries<3&&(this.at[i]--,this.tries++),this.ripe[i]=0,this.first=null,this.step!==t&&this.swap(),this.settle(.6)},settle(i){this.frames=[],this.calm=Math.max(this.calm||0,this.time+i)},go(i){this.at[this.v]=i;try{sessionStorage.setItem("hd-steps",JSON.stringify(this.at))}catch{}this.swap(),this.settle(.3)},swap(){this.due=()=>{let i=Qe.level;if(this.v<2&&(Qe.level=this.ladder[this.step][1]),this.dpr!==this.ladder[this.step][0]&&this.resize(),i!==Qe.level)for(let t of this.scenes)t.quality?.(Qe.level)}},resize(){this.w=innerWidth,this.h=innerHeight,this.dpr=this.ladder[this.step][0],this.renderer.setDrawingBufferSize(this.w,this.h,this.dpr);for(let i of this.scenes)i.resize?.(this.w,this.h)},frame(i,t){this.due?.(),this.due=null,this.time+=i;for(let n of[...this.tweens])n.step(i);for(let n of this.scenes)n.visible!==!1&&n.update?.(i,this.time);let e=this.renderer;e.clear();for(let n of this.scenes)n.visible!==!1&&n.render(e);Qd.k>0&&Qd.draw(e),this.watch(t)},watch(i){if(document.hidden||i>.25){this.frames=[];return}if(this.time<(this.calm||0)||(this.frames.push(i),this.frames.length<24))return;let t=this.frames.sort((s,r)=>s-r).slice(0,21),e=t.reduce((s,r)=>s+r)/21,n=t.filter(s=>s>1/48).length;if(this.fps=1/e,this.frames=[],!(Qe.mode!=="auto"||this.time<(this.rest||0)))if(e>1/54&&n>4){this.good=0,this.first||=[this.step,e];let s=this.ladder.length-1;if(this.step<s)return this.go(Math.min(s,this.step+(e>1/34?2:1)));e>this.first[1]*.92&&this.first[0]<s&&(this.rest=this.time+45,this.go(this.first[0])),this.first=null}else this.first=null,this.step&&++this.good>24&&(this.good=0,this.ripe[this.v]=1)},add(i){this.settle(1.2),this.scenes.add(i),i.resize?.(this.w,this.h)},remove(i){this.scenes.delete(i)}},Qd={k:0,at:[.5,.5],m:null,draw(i){if(!this.m){this.scene=new Ei,this.cam=new Xs,this.m=new re({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{c:{value:new rt},s:{value:new rt},q:{value:0},f:{value:0}},vertexShader:"varying vec2 p; void main(){ p = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:"varying vec2 p; uniform vec2 c, s; uniform float q, f; void main(){ vec2 d = (p - c) * s; vec2 m = max(c, 1. - c) * s; float R = length(m) * (1. - q); float a = mix(smoothstep(R - 1.5, R + 1.5, length(d)), q, f); if (q > .999) a = 1.; gl_FragColor = vec4(.085, .040, .018, a); }"});let e=new Ot(new De(2,2),this.m);e.frustumCulled=!1,this.scene.add(e)}let t=this.m.uniforms;t.c.value.set(this.at[0],1-this.at[1]),t.s.value.set(Qt.w,Qt.h),t.q.value=this.k,t.f.value=Fn()?1:0,i.render(this.scene,this.cam)},go(i,t,e=Qt.w/2,n=Qt.h/2){this.run?.stop(),this.at=[Me(e/Qt.w,.1,.9),Me(n/Qt.h,.1,.9)];let s=this.k,r=document.querySelector("#ui");return this.run=va(t,o=>{this.k=s+(i-s)*o,(i?this.k>.4:this.k<.55)&&r.classList.toggle("shut",!!i)},{ease:i?Ci.irisIn:Ci.irisOut})}};function va(i,t,{ease:e=Ci.inOut,delay:n=0}={}){let s,r=new Promise(a=>{s=a}),o={at:-n,over:!1,step(a){if(o.at+=a,o.at<0)return;let c=Me(o.at/i);t(e(c),c),c>=1&&o.finish(!1)},finish(a=!0){o.over||(o.over=!0,Qt.tweens.delete(o),a&&t(1,1),s(!0))},stop(){o.over||(o.over=!0,Qt.tweens.delete(o),s(!1))},then:(a,c)=>r.then(a,c)};return Fn()&&(i=Math.min(i,.18)),Qt.tweens.add(o),o}var m1=i=>va(Math.max(i,.001),()=>{},{ease:Ci.linear});var je=null,ss=null,Wr=null,Xr=null,rs=localStorage.getItem("tavern-sound")!=="0",qr=Math.min(1,Math.max(0,+(localStorage.getItem("tavern-vol")??.8))),jd=()=>rs,tf=()=>qr;function x1(i){qr=Math.min(1,Math.max(0,i)),localStorage.setItem("tavern-vol",String(qr)),ss&&(ss.gain.value=qr*1.1)}function v1(){return rs=!rs,localStorage.setItem("tavern-sound",rs?"1":"0"),rs}function ef(){if(!rs)return null;try{if(!je){je=new(window.AudioContext||window.webkitAudioContext);let i=je.createDynamicsCompressor();i.threshold.value=-10,i.knee.value=8,i.ratio.value=6,i.attack.value=.002,i.release.value=.18,ss=je.createGain(),ss.gain.value=qr*1.1,ss.connect(i).connect(je.destination),Wr=je.createConvolver(),Wr.buffer=q_(je,1.4,2.6);let t=je.createGain();t.gain.value=.32,Wr.connect(t).connect(ss),Xr=je.createBuffer(1,je.sampleRate*2,je.sampleRate);let e=Xr.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1}}catch{return null}return je.state==="suspended"&&je.resume(),je}addEventListener("pointerdown",()=>{rs&&ef()},{once:!0});function q_(i,t,e){let n=Math.floor(i.sampleRate*t),s=i.createBuffer(2,n,i.sampleRate);for(let r=0;r<2;r++){let o=s.getChannelData(r);for(let a=0;a<n;a++){let c=a/n,l=a<i.sampleRate*.04&&Math.random()<.012?3:1;o[a]=(Math.random()*2-1)*Math.pow(1-c,e)*l}}return s}function er(i,t,e=.25){if(t.connect(ss),e){let n=i.createGain();n.gain.value=e,t.connect(n).connect(Wr)}}function tr(i,t,e,n,s,r=0){i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(n,t+e),r&&i.gain.setValueAtTime(n,t+e+r),i.gain.exponentialRampToValueAtTime(1e-4,t+e+r+s)}function se(i,t,{dur:e=.1,type:n="bandpass",f:s=1e3,q:r=1,gain:o=.5,a=.001,sweep:c=0,send:l=.2}){let h=i.createBufferSource();h.buffer=Xr;let u=i.createBiquadFilter();u.type=n,u.frequency.setValueAtTime(s,t),u.Q.value=r,c&&u.frequency.exponentialRampToValueAtTime(Math.max(30,c),t+a+e);let d=i.createGain();tr(d,t,a,o,e),h.connect(u).connect(d),er(i,d,l),h.start(t,Math.random()*1.5),h.stop(t+a+e+.05)}function os(i,t,e,{dur:n=.08,gain:s=.12,send:r=.3}={}){let o=i.createGain();o.gain.value=1,er(i,o,r),e.forEach((a,c)=>{let l=i.createOscillator();l.type="sine",l.frequency.value=a;let h=i.createGain();tr(h,t,8e-4,s/(1+c*.5),n*(1-c*.12)),l.connect(h).connect(o),l.start(t),l.stop(t+n+.05)})}function xn(i,t,e,n,s,r,o=.2){let a=i.createOscillator();a.type="sine",a.frequency.setValueAtTime(e,t),a.frequency.exponentialRampToValueAtTime(n,t+s);let c=i.createGain();tr(c,t,.002,r,s),a.connect(c),er(i,c,o),a.start(t),a.stop(t+s+.05)}function X_(i,t,e,n,s,r="sine",o=0,a=.3){let c=i.createOscillator();c.type=r,c.frequency.setValueAtTime(e,t),o&&c.frequency.exponentialRampToValueAtTime(o,t+n);let l=i.createGain();tr(l,t,.01,s,n),c.connect(l),er(i,l,a),c.start(t),c.stop(t+n+.05)}function is(i,t,e,n=1.2,s=.25){let r=i.sampleRate,o=Math.floor(r*n),a=i.createBuffer(1,o,r),c=a.getChannelData(0),l=Math.max(2,Math.round(r/e)),h=new Float32Array(l);for(let v=0;v<l;v++)h[v]=Math.random()*2-1;let u=0;for(let v=0;v<o;v++){let m=v%l,p=h[m],S=.996*.5*(p+u);u=p,h[m]=S,c[v]=p}let d=i.createBufferSource();d.buffer=a;let f=i.createBiquadFilter();f.type="lowpass",f.frequency.value=3200;let g=i.createGain();g.gain.setValueAtTime(s,t),g.gain.exponentialRampToValueAtTime(1e-4,t+n),d.connect(f).connect(g),er(i,g,.35),d.start(t)}var Gr=null;function Y_(i){let t=i.createWaveShaper();if(Gr)return t.curve=Gr,t.oversample="4x",t;let e=2048;Gr=new Float32Array(e);for(let n=0;n<e;n++){let s=n/(e-1)*2-1;Gr[n]=Math.tanh(3.2*s)}return t.curve=Gr,t.oversample="4x",t}var de=i=>{let t=ef();t&&i(t,t.currentTime+.005)};function vh(i,t,e=1){se(i,t,{dur:.012,type:"highpass",f:3800,q:.7,gain:.55*e,send:.12}),se(i,t,{dur:.02,type:"bandpass",f:2300+Math.random()*300,q:6,gain:.35*e,send:.12}),os(i,t,[3150+Math.random()*120,4870,6420],{dur:.035,gain:.05*e,send:.1})}var _1={pickup:()=>de((i,t)=>{xn(i,t,180,90,.09,.5,.15),se(i,t,{dur:.05,type:"bandpass",f:900,q:1.2,gain:.35}),se(i,t+.03,{dur:.25,type:"bandpass",f:2600,q:.8,gain:.07,a:.05}),os(i,t+.015,[1870,2930,4410],{dur:.12,gain:.05})}),load:()=>de((i,t)=>{os(i,t,[2870,4310,6180],{dur:.18,gain:.08,send:.3}),se(i,t,{dur:.02,type:"highpass",f:3500,gain:.3,send:.1})}),spin:(i=1.5)=>de((t,e)=>{let n=0,s=.022,r=0;for(se(t,e,{dur:i*.8,type:"bandpass",f:1400,q:.9,gain:.05,a:.02,sweep:500,send:.05});n<i;)vh(t,e+n,Math.max(.45,1-n/i*.5)),n+=s*(1+(Math.random()-.5)*.12),s*=1.085,r++;vh(t,e+n+.02,1.3),xn(t,e+n+.02,260,140,.05,.25,.1)}),cock:()=>de((i,t)=>{vh(i,t,.7),se(i,t+.09,{dur:.025,type:"highpass",f:2500,q:.8,gain:.9,send:.25}),se(i,t+.09,{dur:.05,type:"bandpass",f:1750,q:4,gain:.6,send:.25}),os(i,t+.09,[2210,3530,5260,7010],{dur:.09,gain:.09,send:.25}),xn(i,t+.09,320,160,.04,.3,.1)}),trigger:()=>de((i,t)=>{se(i,t,{dur:.06,type:"bandpass",f:1200,q:2,gain:.12,a:.03,send:.05}),se(i,t+.085,{dur:.01,type:"highpass",f:4200,gain:.3,send:.05})}),click:()=>de((i,t)=>{se(i,t,{dur:.018,type:"highpass",f:3e3,gain:1,send:.4}),se(i,t,{dur:.06,type:"bandpass",f:1450,q:3,gain:.75,send:.4}),os(i,t,[1630,2710,4090,5880],{dur:.14,gain:.12,send:.4}),xn(i,t,210,95,.07,.55,.2)}),bang:()=>de((i,t)=>{let e=Y_(i),n=i.createGain();n.gain.value=1;let s=i.createGain();s.gain.value=.7,n.connect(e),e.connect(s),er(i,s,0);let r=i.createGain();r.gain.value=1.3,s.connect(r).connect(Wr);let o=i.createBufferSource();o.buffer=Xr;let a=i.createGain();tr(a,t,5e-4,2.2,.012),o.connect(a).connect(n),o.start(t,.3),o.stop(t+.05);let c=i.createBufferSource();c.buffer=Xr;let l=i.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(6e3,t),l.frequency.exponentialRampToValueAtTime(380,t+.35),l.Q.value=.5;let h=i.createGain();h.gain.setValueAtTime(1.6,t),h.gain.exponentialRampToValueAtTime(.25,t+.07),h.gain.exponentialRampToValueAtTime(1e-4,t+.55),c.connect(l).connect(h).connect(n),c.start(t,.8),c.stop(t+.6);let u=i.createOscillator();u.type="sine",u.frequency.setValueAtTime(95,t),u.frequency.exponentialRampToValueAtTime(32,t+.35);let d=i.createGain();tr(d,t,.003,1.4,.4),u.connect(d).connect(n),u.start(t),u.stop(t+.5),se(i,t+.02,{dur:1.6,type:"lowpass",f:900,q:.3,gain:.32,a:.03,sweep:120,send:.6}),se(i,t+.16,{dur:.5,type:"bandpass",f:600,q:.6,gain:.12,a:.02,send:.8}),X_(i,t+.15,3950,2.4,.018,"sine",0,0)}),heart:(i=2)=>de((t,e)=>{for(let n=0;n<i;n++)xn(t,e+n*.62,62,40,.14,.55,.02),xn(t,e+n*.62+.17,55,38,.12,.38,.02)}),phew:()=>de((i,t)=>{se(i,t,{dur:.7,type:"bandpass",f:900,q:.8,gain:.12,a:.12,sweep:500,send:.15}),[392,494,587].forEach((e,n)=>is(i,t+.1+n*.07,e,1.1,.16))}),fall:()=>de((i,t)=>{xn(i,t,120,45,.3,.8,.3),se(i,t,{dur:.25,type:"lowpass",f:500,q:.5,gain:.5,send:.3}),se(i,t+.12,{dur:.18,type:"lowpass",f:380,q:.5,gain:.3,send:.3})})},y1={tick:()=>de((i,t)=>se(i,t,{dur:.02,type:"bandpass",f:3e3,q:3,gain:.15,send:.05})),pick:()=>de((i,t)=>{se(i,t,{dur:.06,type:"bandpass",f:2200,q:1,gain:.22,send:.05})}),slide:(i=1)=>de((t,e)=>{for(let n=0;n<i;n++){let s=e+n*.09;se(t,s,{dur:.14,type:"bandpass",f:2600,q:.8,gain:.2,a:.03,sweep:1500,send:.08}),se(t,s+.15,{dur:.03,type:"bandpass",f:1300,q:1.2,gain:.3,send:.1})}}),deal:(i=5)=>de((t,e)=>{for(let n=0;n<i;n++)se(t,e+n*.07,{dur:.05,type:"bandpass",f:2800,q:1.5,gain:.2,send:.05}),se(t,e+n*.07+.05,{dur:.02,type:"bandpass",f:1400,q:2,gain:.18,send:.05})}),flip:()=>de((i,t)=>{se(i,t,{dur:.05,type:"bandpass",f:1800,q:.8,gain:.35,a:.01,sweep:3800,send:.1}),se(i,t+.055,{dur:.025,type:"highpass",f:2200,gain:.3,send:.15})}),slam:()=>de((i,t)=>{xn(i,t,140,55,.18,.9,.35),se(i,t,{dur:.12,type:"lowpass",f:900,q:.7,gain:.6,send:.35});for(let e=0;e<4;e++)os(i,t+.02+e*.045,[1240+e*60,2280],{dur:.05,gain:.03})}),caught:()=>de((i,t)=>{[196,247,294].forEach((e,n)=>is(i,t+n*.05,e,1.4,.3)),xn(i,t,90,50,.3,.5)}),honest:()=>de((i,t)=>{[220,208,185].forEach((e,n)=>is(i,t+n*.12,e,1.3,.26))}),coin:()=>de((i,t)=>{[0,.09,.15,.19,.22,.24].forEach((n,s)=>os(i,t+n,[4180,6230,9020],{dur:.22-s*.025,gain:.09*(1-s*.12),send:.2})),xn(i,t,400,300,.03,.12)}),turn:()=>de((i,t)=>{is(i,t,523,1,.22),is(i,t+.1,784,1.2,.2)}),page:()=>de((i,t)=>{se(i,t,{dur:.16,type:"bandpass",f:1500,q:.6,gain:.14,a:.04,sweep:3200,send:.1}),se(i,t+.12,{dur:.05,type:"highpass",f:2600,gain:.08,send:.1})}),nope:()=>de((i,t)=>{xn(i,t,180,90,.09,.35,.15),xn(i,t+.1,160,80,.08,.25,.15)}),win:()=>de((i,t)=>{[392,494,587,784,988].forEach((e,n)=>is(i,t+n*.11,e,1.6,.26))}),lose:()=>de((i,t)=>{[330,294,262,196].forEach((e,n)=>is(i,t+n*.18,e,1.6,.24))})};var On,nr,_a,ya=()=>{if(!jd())return null;if(!On){try{On=new AudioContext}catch{return null}nr=On.createGain(),nr.connect(On.destination),_a=On.createBuffer(1,On.sampleRate,On.sampleRate);let i=_a.getChannelData(0);for(let t=0;t<i.length;t++)i[t]=Math.random()*2-1}if(On.state==="suspended"){if(!navigator.userActivation?.hasBeenActive)return null;On.resume()}return nr.gain.value=tf(),On},nf=(i,t,e,n,s)=>{i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(n,t+e),i.gain.exponentialRampToValueAtTime(1e-4,t+e+s)};function as(i,t,e,n,s,r=0){let o=ya();if(!o)return;let a=o.currentTime+r,c=o.createBufferSource(),l=o.createBiquadFilter(),h=o.createGain();c.buffer=_a,l.type=t,l.frequency.value=e,l.Q.value=n,nf(h,a,.004,s,i),c.connect(l).connect(h).connect(nr),c.start(a,Math.random()*.5,i+.05)}function ri(i,t,e,n,s=0,r="sine"){let o=ya();if(!o)return;let a=o.currentTime+s,c=o.createOscillator(),l=o.createGain();c.type=r,c.frequency.setValueAtTime(i,a),c.frequency.exponentialRampToValueAtTime(t,a+e),nf(l,a,.005,n,e),c.connect(l).connect(nr),c.start(a),c.stop(a+e+.05)}var sf=()=>{ya()},yh={step(i){let t=.8+Math.random()*.4;i==="wood"?(ri(170*t,90,.07,.1),as(.03,"bandpass",900,1,.05)):i==="stone"?(as(.035,"bandpass",1900*t,1.6,.06),ri(240*t,150,.03,.03)):i==="sand"?as(.09,"bandpass",700*t,.7,.05):as(.06,"bandpass",1100*t,.6,.035)},tap(){ri(520,700,.06,.1)},pop(){ri(380,760,.09,.14)},pick(){as(.03,"bandpass",2400,.8,.05),ri(620,820,.045,.05)},door(){as(.05,"bandpass",400,2,.2),ri(190,120,.16,.12,.02),ri(520,430,.22,.025,.06,"triangle")},wave(){ri(660,880,.1,.09),ri(880,1175,.14,.08,.1)},swoosh(){as(.55,"bandpass",500,.5,.07)}},_h;function b1(i){let t=ya();if(t){if(!_h){let e=t.createBufferSource(),n=t.createBiquadFilter(),s=t.createGain(),r=t.createOscillator(),o=t.createGain();e.buffer=_a,e.loop=!0,n.type="lowpass",n.frequency.value=520,s.gain.value=0,r.frequency.value=.11,o.gain.value=.012,r.connect(o).connect(s.gain),e.connect(n).connect(s).connect(nr),e.start(),r.start(),_h=s}_h.gain.setTargetAtTime(i?.022:0,t.currentTime,.6)}}var Zr={};Ja(Zr,{POSTS:()=>ba,ROUND:()=>oi,SIZE:()=>Xe,SOFT:()=>ir,buildings:()=>ls,carpets:()=>Th,coast:()=>Mh,hills:()=>Sh,items:()=>Ah,paths:()=>Yr,plazas:()=>$r,ponds:()=>Sa,sands:()=>bh,scatter:()=>Eh,soil:()=>wh,spawn:()=>sr,stream:()=>Ma});var Xe={w:72,h:60},Mh=[[-25,-6],[-24.5,-12],[-20,-17.5],[-13,-19],[-6,-16.5],[-1,-17.5],[5,-16.5],[11,-18],[17,-16],[19.5,-11.5],[22.5,-9.5],[26.5,-8],[26.8,-4.5],[22.8,-2.4],[20.2,-.4],[20.8,1.6],[23,4.5],[23.4,9],[20.5,13.5],[15.5,15],[11.5,13.8],[8,15.2],[3.5,18.2],[-2,18.6],[-6,16.6],[-9.5,15],[-13,16.6],[-18,16.2],[-21.5,12.5],[-21.6,7.5],[-24,3.5],[-25.6,-1]],Ma={w:1.05,pts:[[-14,-11],[-12,-9.2],[-9,-7.6],[-5.6,-6.4],[-2,-6.6],[1.4,-5.6],[4.2,-3.4],[7,-1.2],[10,.6],[13.6,1.4],[17,.8],[20.5,.2],[26,0]]},Sa=[[-14.3,-11.2,1.9],[-15.4,11.6,1.7],[-14.1,12.4,1.3]],Sh=[[-14,-15,6,1],[-1,-12.5,5.5,.55],[12,-12,6,.7],[23.6,-6.5,3.2,.8],[-20.5,-5,5,.5],[2.5,11,4,.35],[-20,10,3.5,.35]],Yr=[{w:1,pts:[[-6.6,17.2],[-6.4,14],[-7,11.2],[-5.6,7.6],[-4.2,4.8]]},{w:.85,pts:[[-7,11.4],[-9.4,11.1],[-11.4,10.4]]},{w:.95,pts:[[-1.2,3.2],[1.6,5.4],[3.6,8.6],[6.4,9.4],[9,9.2]]},{w:.8,pts:[[9,9.4],[12.4,9.8],[14.6,8.6],[15.4,5.6],[14.2,3.4],[13.9,-.2]]},{w:.9,pts:[[-3.6,-1.2],[-3.2,-4],[-3.4,-6.5],[-2.6,-8],[-1,-8.7]]},{w:.85,pts:[[-1,-8.7],[2.6,-8.6],[6,-8.4],[9,-8.4],[10.4,-8.5]]},{w:.8,pts:[[10.4,-8.3],[12,-6],[12.6,-3],[13.9,-.2]]},{w:.65,dirt:1,pts:[[12.4,-4.4],[16.6,-5.2],[20,-6],[22.4,-5.4]]},{w:.8,pts:[[-6.6,1.2],[-10.4,.6],[-14,1.6],[-17.4,.4],[-19.8,.6]]},{w:.65,dirt:1,pts:[[-10.4,.6],[-11.6,-2.6],[-14.4,-4.8],[-17.6,-6.6]]},{w:.6,dirt:1,pts:[[-14.4,-4.8],[-13,-7.4],[-11.4,-8.6]]},{w:.65,dirt:1,pts:[[-14,1.8],[-14.6,5],[-16.6,8.4],[-17.6,11]]},{w:.6,dirt:1,pts:[[3.6,8.6],[2.2,11.6],[.6,14]]},{w:.6,pts:[[-2,1.6],[2.4,.9],[5,1.4],[5.2,2.6]]},{w:.55,dirt:1,pts:[[15.4,5.8],[18,5],[19.4,5.4]]}],$r=[[-4,1.6,3.5],[10.4,-8.3,2.3],[9,9.3,1.5],[-11,10.8,1.9],[-1,-8.6,1.3],[13.9,-.4,1.05],[-19.8,.4,1.2],[5.2,3,1.5]],bh=[[-17.6,14.6,2.7],[-20.6,12.4,1.9],[-13.4,15.6,1.5],[6.6,14.9,1.7],[8.8,14.2,1.2],[-2.6,18.1,1.5],[1.2,17.6,1.3],[22.3,10.6,1.7],[22.2,4.6,1.5],[-24.4,2,1.5],[24.6,-4.2,1.6],[-9.6,14.7,1]],wh=[[-20.3,4.2,2.1],[-17.4,4.6,1.5],[-1.5,14.9,1.55]],ls=[{n:"tavern",id:"tavern",x:9.2,z:6.6,r:-.1},{n:"bazaar",id:"bell",x:-11.4,z:8,r:.16},{n:"crooked",id:"spy",x:14.2,z:-2.6,r:-.18,s:.92},{n:"wizard",id:"spell",x:-1.2,z:-11.4,r:.06},{n:"hall",id:"holdem",x:10.8,z:-11.8,r:-.12}],cs=(i,t,e,n,s,r,o=0)=>Array.from({length:r},(a,c)=>[i,t+(n-t)*c/Math.max(1,r-1),e+(s-e)*c/Math.max(1,r-1),o]),rf=(i,t,e)=>{let n=[];for(let s=1;s<t.length;s++){let[r,o]=t[s-1],[a,c]=t[s],l=Math.hypot(a-r,c-o),h=Math.max(1,Math.round(l/e)),u=-Math.atan2(c-o,a-r);for(let d=0;d<h;d++)n.push([i,r+(a-r)*(d+.5)/h,o+(c-o)*(d+.5)/h,u,l/h/e])}return n};function $_(){let i=[],t=(n,s,r)=>i.push(["reed",n,s,r*2.4,.7+r*37%10*.05]),e=0;for(let[n,s,r]of Sa)for(let o of[.3,.62,1,2.9,3.3,4.6])t(n+Math.cos(o+r)*r*1,s+Math.sin(o+r)*r*1,e++);for(let[n,s,r]of[[-10.6,-8.3,1],[-7.4,-7,-1],[.2,-6,1],[3,-4.4,-1],[6.6,-1.4,1],[8.9,.1,-1],[11.6,1,1],[16,1.05,-1],[18.6,.5,1]])for(let o of[0,1,2])t(n+o*.34-.3,s+r*(.98+o%2*.12)+o*.2,e++);return i}var Ah=[["bigtree",-5.1,.3,.3,1.02],["board",-1.2,-.9,-.25],["cart",-7.7,3.7,.5],["cafe",-1.1,5.9,.2],["cafe",-3,7.4,1.1,.95],["cafe",.9,7.8,.5,.95],["lights",-5.4,4.7,.12],["lights",-.6,3.5,-.5],["lights",-8.1,.3,1.35],["lamp",-2,-2.2],["lamp",-7.6,2],["lamp",-5,7],["bench",-8.3,-1.3,.9],["bed",-6.9,-2.1,.3],["bed",1.3,3,-.5],["barrel",-8.8,3.2],["signpost",-5.4,6.1,.2],["well",2.4,-.9,.3],["barrel",6.2,8.5],["barrel",6.6,7.9],["barrel",5.8,7.8,0,1.1],["bench",12.6,7.9,-.6],["bunting",5.6,10.7,.2],["bunting",10,11.2,-.12],["lamp",7,10.6],["lamp",11.6,10.6],["firewood",12.2,5.6,.2],["firewood",12.4,4.9,.1],["crateA",12.9,6.7,.3],["cafe",4.7,6.2,.4,.9],["hedge",6,4.4,.1],["hedge",7.5,4.2,0],["bed",11.4,3.9,.1],["crateB",-14.4,9.6,.3],["crateA",-14,10.4,-.2],["crateB",-14.9,10.4,.1],["barrel",-8.3,8.9],["barrel",-8.7,9.5],["cart",-8.2,6.4,-.4],["pumpkin",-13.4,11.2],["pumpkin",-13.7,11.7,1,.75],["lamp",-9,12.5],["bunting",-12,5.1,.1],["mailbox",-8.7,11.9,.2],["hay",-15,6.3,.4],["hay",-14.5,7.2,1.2,.9],["laundry",17.5,-2.4,.25],["bed",11.7,-1.9,.2],["mailbox",12.6,.1,.3],["lamp",15.4,-.4],["hedge",16.4,-4.1,.1],["bench",16.2,-.2,.15],["flowerP",12.2,-.9],["veg",17.2,-3.6,.2,.8],["telescope",2.2,-11.2,.4,1.25],...cs("lavbed",-5.8,-10.2,-3.6,-9.7,2,.1),...cs("lavbed",-6.2,-11.2,-4.1,-11,2,.1),...cs("lavbed",-6,-12.4,-4.3,-12.4,2,0),...cs("lavbed",1.7,-9.7,3.3,-9.9,2,0),["lavbed",3.7,-10.8,.2],["lamp",.8,-7.5],["mushroom",-3.6,-13.6],["mushroom",2,-13.2,1,1.3],["rockA",4.4,-12.4],["hedge",7.6,-9.3,1.3],["hedge",7.3,-10.8,1.5],["hedge",13.6,-9.4,-1.2],["hedge",14.2,-10.8,-1.4],["fountain",6.2,-7,0,.85],["lamp",8.2,-7.1],["lamp",12.8,-7.9],["bed",9,-6.2,.1],["bench",11.6,-6.6,-.5],["bunting",8.6,-13.8,.15],["falls",-14.4,-13.6,.12,1.15],["cottageA",-10.6,-11.9,.25,.95],["mailbox",-9.2,-10.6],["fence",-9.1,-12.1,1.1],["treeC",-21.6,-8],["treeC",-19.6,-9.2],["treeC",-17.8,-8.6,1],["treeC",-20.8,-10.6,2],["treeC",-18.6,-11,3],["treeC",-22,-5.6,1.4],["crateB",-18.4,-7,.4],["crateB",-17.5,-7.6,.1],["bench",-16.2,-8,.6],["windmill",-20.6,-1.8,.22,1.15],["greenhouse",-16.6,-1.9,-.12],...cs("veg",-21.2,3.2,-19.5,3.3,2,.05),...cs("veg",-21.2,4.1,-19.5,4.2,2,.05),...cs("veg",-20.8,5,-19.2,5.1,2,.05),["pumpkin",-17.7,4.2],["pumpkin",-17.1,4.8,1,.8],["pumpkin",-17.9,5.1,2,.9],["pumpkin",-16.9,3.9,2,.7],["hay",-18.4,1.9,.2],["barrel",-18.6,-.7],...rf("fence",[[-22.4,2.3],[-18.9,2.5]],1.5),...rf("fence",[[-18.2,6.2],[-21.6,6.2]],1.5),["cottageB",-14,-2.2,.1],["mailbox",-12.6,-1.1],["bed",-15.6,-.6,.1],["cottageC",19.6,3.6,-.3,.95],["mailbox",18.2,4.2],["cottageA",.6,-2.6,.05,.92],["mailbox",1.9,-1.3],["fence",-1.2,-2.5,1.5],["bed",-.9,-.95,.1,.7],["balloon",17.2,-12,0,1.05],["picnic",6.2,1.1,.3,1.05],["picnic",-8.9,-4.6,.8],["crateA",18.9,-10.9,.4],["bench",15.2,-11.2,.4],["treehouse",4.6,12.9,.15,1.05],["swing",0,0,0,0],["campfire",-1.5,15,0,1.1],["logseat",-1.5,16.3,.05],["logseat",-.1,14.6,1.8],["logseat",-3,14.8,1.35],["logseat",-1.9,13.6,.1],["firewood",1,15.6,.7],["cinema",18.9,8.4,-.55,1.05],...[[15.8,9.6],[16.4,10.4],[17.2,11.1],[15.1,10.6],[15.9,11.5],[16.9,12.2]].map(([i,t],e)=>[e%2?"poufB":"poufA",i,t,e]),["lights",14,12.6,.7],["barrel",20.9,7.2],["pier",-6.7,17.6,.06],["boat",-4.2,20.4,.5],["boat",-15.2,17.7,2.7,.95],["parasol",-18.3,13.6,.3],["parasol",-16.2,14.8,1.2],["towel",-17.6,14.3,.3],["towel",-19.2,13.5,-.2],["towel",-15.5,15.4,.4],["castle",-13.2,15.1],["surf",-20.3,11.4,.5],["parasol",6.2,14.6,.3],["towel",6.9,14.6,.2],["castle",21.8,11,.4,.9],["boat",24.2,7.6,1.2],["crateA",-9.6,14.5,.3],["barrel",-8.8,14.6],["lamp",-5.1,15.4],["starfish",-10.6,15.1],["shell",-11.6,15.6,1],["shell",9.4,13.9],["starfish",21.5,5.4],["shell",2.4,17.5,2],["starfish",-19.9,14,1],["shell",21,12.4],["lighthouse",24,-6.4,-.15,1.1],["rockA",25.9,-5.4],["rockA",25.6,-8.3,1],["rockA",22.4,-8.8,2,1.2],["rockB",22,-4],["lamp",19.6,-5.1],["telescope",21.6,-6.9,-.6],["bridgeS",-3.35,-6.55,1.62,.92],["bridgeW",14.05,1.35,1.6,.95],["bridgeW",4.9,-2.75,.9,.85],["lily",-15.8,11.4],["lily",-14.4,12.6,1],["lily",-15.1,10.8,2,.8],["rockA",-17.3,12.2],["rockB",-13.2,11.2],["bench",-17.4,9.9,1.1],["rockB",-7,-7.9],["rockB",3.2,-5.2],["rockA",11.6,1.9,0,.8],["rockB",8.2,-1.2],["palm",-20.4,14.7,.4],["palm",-11.2,14.5,2.4],["palm",9.9,13,.9],["palm",21.6,9.8,2],["palm",1.6,17.2,.2],["palm",22.2,3.2,3],["palm",-13.8,14,0,.9],["palm",13.1,13.6,2.6,1.1],["palm",-22.5,8.4,1],["anchor",-10.6,15,.4],["driftwood",-19.4,15.4,.5],["driftwood",8.4,15.1,-.4,.9],["driftwood",22.7,12,1.2],["driftwood",-24.2,3,1.4,1.1],["driftwood",24.9,-3.4,.3,.8],["sack2",-19.2,-.9,.3],["sack2",-9.2,6.9,.8,.9],["sack2",7.1,8.6,2,.85],["fountain",5.2,3,.4,.55],["lamp",6.9,2.2],["logseat",-2.9,17.5,.12],["crateB",-1.7,17.9,.5],["bed",10.7,12.3,.12],["bench",12.7,11.8,2.9],["surf",21,12.9,-.5,.95],["parasol",22.6,8.4,2,.95],["towel",22,9.2,-.3],["bed",17.4,6.5,.5,.8],["bed",5.8,-11.4,.4,.9],["bench",6.6,-10.1,.5],["barrel",25.3,-6.9],["mushroom",-10.2,-4.2,0,1.4],["mushroom",-9.7,-4.6,2],["logseat",-11.8,-5.4,.7],["mushroom",16.6,-8.4,1,1.3],["rockA",19.4,-9.3,.6,.9],...$_()].filter(i=>i[0]!=="swing"),Eh=[["treeA",40,[.85,1.25],.9,[1.5,5.5],1.9],["treeB",18,[.8,1.2],.8,[1.2,6],1.5],["blossom",13,[.85,1.1],.8,[2,12],2],["treeA",12,[.75,1],.9,[5,15],2.6],["bush",60,[.7,1.25],.35,[1,14],.8],["flowerY",80,[.8,1.3],.2,[1.2,14],.35],["flowerP",70,[.8,1.3],.2,[1.2,14],.35],["flowerW",80,[.8,1.3],.2,[1.2,14],.35],["clover",130,[.8,1.7],.06,[1.05,15],.5],["tulip",46,[.8,1.15],.15,[1.2,14],.4],["mushroom",14,[.8,1.2],.5,[2,14],.6],["rockB",34,[.6,1.4],.3,[-.1,1.2],.8],["rockA",9,[.6,1],.8,[-.6,.3],2],["shell",12,[.7,1.1],.6,[.3,.9],1]],Th=[[-9.6,-3.2,1.3,16,"flowerY"],[3.6,-.2,1.1,12,"flowerW"],[12.2,12.6,1.4,18,"flowerP"],[18.4,11.6,1.2,14,"flowerY"],[5.4,-12.8,1.5,18,"flowerP"],[-12.2,3.4,1.2,14,"tulip"],[17.6,-7.2,1.3,14,"flowerW"],[-6.8,13,1,12,"tulip"],[2.6,10.2,1.2,14,"flowerW"],[-20.6,7.6,1.2,14,"flowerY"],[-15.6,-9.2,1.1,12,"flowerP"],[15.4,7.4,.9,10,"tulip"]],ir=new Set(["clover","tulip","reed","driftwood","flowerY","flowerP","flowerW","mushroom","shell","starfish","lily","cushion","poufA","poufB","picnic","towel","stone","pier","bridgeS","bridgeW"]),oi={treeA:.32,treeB:.3,treeC:.3,blossom:.3,palm:.28,bigtree:1.75,treehouse:.75,lamp:.18,parasol:.12,signpost:.15,mailbox:.2,bush:.35,balloon:.55,cafe:.95,castle:.5,wizard:1.62,hall:1.85,lighthouse:1.15,windmill:1.1,well:.55,fountain:1,campfire:.6,telescope:.35,barrel:.26,rockB:.2,rockA:.5},ba={lights:[-2,2],bunting:[-2,2],laundry:[-1.3,1.3]},sr=[-6.5,15.4];var Z_=new URL("../assets/v2/",import.meta.url).href,J_="20261223182024",hs=i=>`${Z_}${i}?v=${J_}`,wa=new Map;function E1(i,{srgb:t=!0,mips:e=!0,flip:n=!0,aniso:s=4}={}){let r=`${i}|${t}|${e}|${n}`;if(wa.has(r))return wa.get(r);let o=fetch(hs(i)).then(a=>{if(!a.ok)throw new Error(`${i} ${a.status}`);return a.blob()}).then(a=>createImageBitmap(a,{imageOrientation:n?"flipY":"none",premultiplyAlpha:"none",colorSpaceConversion:"none"})).then(a=>{let c=new ze(a);return c.flipY=!1,c.colorSpace=t?Oe:Pn,c.generateMipmaps=e,c.minFilter=e?fn:_e,c.magFilter=_e,c.wrapS=c.wrapT=jn,c.anisotropy=s,c.needsUpdate=!0,c.size=[a.width,a.height],c}).catch(a=>{throw wa.delete(r),a});return wa.set(r,o),o}var T1=()=>{let i=navigator.connection;return!!(i&&(i.saveData||/2g|3g/.test(i.effectiveType||"")))};function K_(i=512){let t=new Uint8Array(i*i*4),e=(()=>{let u=7;return()=>(u=u*1664525+1013904223>>>0,u/4294967296)})(),n=u=>{let d=Float32Array.from({length:u*u},e);return(f,g)=>{let v=Math.floor(f*u),m=Math.floor(g*u),p=f*u-v,S=g*u-m,x=p*p*(3-2*p),_=S*S*(3-2*S),T=(A,R)=>d[R%u*u+A%u];return(T(v,m)*(1-x)+T(v+1,m)*x)*(1-_)+(T(v,m+1)*(1-x)+T(v+1,m+1)*x)*_}},s=n(5),r=n(11),o=n(23),a=n(128),c=9,l=Array.from({length:c*c},()=>[e()*.72+.14,e()*.72+.14,e()]);for(let u=0;u<i;u++)for(let d=0;d<i;d++){let f=d/i,g=u/i,v=f*c,m=g*c,p=Math.floor(v),S=Math.floor(m),x=9,_=9,T=0;for(let R=-1;R<=1;R++)for(let b=-1;b<=1;b++){let M=l[(S+R+c)%c*c+(p+b+c)%c],y=p+b+M[0]-v,C=S+R+M[1]-m,D=Math.sqrt(y*y+C*C);D<x?(_=x,x=D,T=M[2]):D<_&&(_=D)}let A=(u*i+d)*4;t[A]=(s(f,g)*.55+r(f,g)*.3+o(f,g)*.15)*255,t[A+1]=Math.min(1,(_-x)*1.6)*255,t[A+2]=(a(f,g)*.6+e()*.4)*255,t[A+3]=T*255}let h=new Ti(t,i,i,Pe);return h.wrapS=h.wrapT=Vs,h.magFilter=_e,h.minFilter=fn,h.generateMipmaps=!0,h.needsUpdate=!0,h}var af=new Ti(new Uint8Array(4),1,1,Pe);af.needsUpdate=!0;var cf=(i,t,e)=>{let n=new Ws(i,t,t,e);return n.format=Pe,n.wrapS=n.wrapT=Vs,n.magFilter=_e,n.minFilter=t>1?fn:_e,n.generateMipmaps=t>1,n.needsUpdate=!0,n},Q_=cf(new Uint8Array(48).fill(128),1,12),Bt={uTime:{value:0},uNight:{value:0},uFocus:{value:new U},uBend:{value:.0022},uNoise:{value:null},uMat:{value:Q_},uMap:{value:af},uMapRect:{value:new rt(1,1)},uFog:{value:new It(10478574)},uFogRange:{value:new rt(60,160)},uRim:{value:new It(16773839)},uShade:{value:null},uShadeMat:{value:new Jt},uSunC:{value:new It},uSkyC:{value:new It},uGrdC:{value:new It},uIsle:{value:0},uSun:{value:new U(-.42,.65,.63)},uHero:{value:new U(0,-99,0)}};function lf(){Bt.uNoise.value||=K_()}var of,hf=()=>of||=(async()=>{let i=await createImageBitmap(await(await fetch(hs("mat.webp"))).blob(),{colorSpaceConversion:"none"}),t=i.width/4,e=document.createElement("canvas");e.width=i.width,e.height=i.height;let n=e.getContext("2d",{willReadFrequently:!0});n.drawImage(i,0,0);let s=new Uint8Array(t*t*4*12),r=new Uint8Array(t*t);for(let o=0;o<12;o++){let a=n.getImageData(o%4*t,(o>>2)*t,t,t).data,c=o*t*t*4;for(let l=0;l<r.length;l++)r[l]=a[l*4];for(let l=0;l<t;l++){let h=(l+t-1)%t*t,u=(l+1)%t*t,d=l*t;for(let f=0;f<t;f++){let g=(f+t-1)%t,v=(f+1)%t,m=c+(d+f)*4;s[m]=128+(r[d+g]-r[d+v])*.7,s[m+1]=128+(r[h+f]-r[u+f])*.7,s[m+2]=255,s[m+3]=r[d+f]}}}Bt.uMat.value=cf(s,t,12)})().catch(()=>{of=null}),rr=(i,t)=>{let e=t-Bt.uFocus.value.z,n=i-Bt.uFocus.value.x;return-Bt.uBend.value*(e*e+n*n*.35)},Ve=`
uniform float uTime, uBend; uniform vec3 uFocus; varying vec3 vW;
vec3 hdBend(vec3 p){ vec2 d = p.xz - uFocus.xz; p.y -= uBend * (d.y*d.y + d.x*d.x*.35); return p; }`,Ye=`
uniform float uTime, uNight, uIsle; uniform sampler2D uNoise, uMap; uniform mediump sampler2DArray uMat; uniform vec2 uMapRect, uFogRange; uniform vec3 uFog, uRim, uSun, uHero; varying vec3 vW;
vec4 hdMap(vec2 p){ return texture2D(uMap, p / uMapRect + .5); }
vec3 hdLamp(vec2 p, float y){ if (uNight < .004) return vec3(0.); return vec3(1., .60, .24) * hdMap(p).a * uNight * smoothstep(4.5, .0, y); }
float hdCloud(vec2 p){ return 1. - .34 * uIsle * (1. - uNight) * smoothstep(.50, .64, texture2D(uNoise, p * .0125 + uTime * vec2(-.0042, .0014)).r); }
// \u6750\u8D28\u56FE\u81EA\u5DF1\u7B97\u5C42\u7EA7\uFF1A\u5E26\u68AF\u5EA6\u7684\u91C7\u6837\u5728\u82F9\u679C\u663E\u5361\u4E0A\u6162\u56DB\u500D
float hdLod(vec2 a, vec2 b){ return .25 * log2(max(dot(a, a) * dot(b, b), 1e-20)) + log2(float(textureSize(uMat, 0).x)); }
vec3 hdFog(vec3 c){ float d = length(vW - cameraPosition); return mix(c, uFog, smoothstep(uFogRange.x, uFogRange.y, d)); }`,j_=`
const vec4 HD_M[9] = vec4[9](vec4(0.), vec4(.60, .50, .95, .10), vec4(.55, .34, 1.25, .04), vec4(.42, .15, .55, .0), vec4(.75, .34, .9, .10), vec4(1.1, .18, .6, .0), vec4(.9, .22, .7, .85), vec4(.55, .42, 1.2, .0), vec4(.8, .5, 1.3, .0));
float hdGloss = 0.;
void hdSurf(inout vec3 c, inout vec3 N, vec3 uvm, vec3 o, vec3 on){
  vec3 ox = dFdx(o), oy = dFdy(o), px = dFdx(vW), py = dFdy(vW); vec2 ux = dFdx(uvm.xy), uy = dFdy(uvm.xy), uv = uvm.xy; int L = int(uvm.z + .5); if (L < 1 || L > 8) return;
  vec4 M = HD_M[L]; if (L != 1 && L != 4 && L != 7) { vec3 a = abs(on); if (a.y > max(a.x, a.z)) { uv = o.xz; ux = ox.xz; uy = oy.xz; } else if (a.x > a.z) { uv = o.zy; ux = ox.zy; uy = oy.zy; } else { uv = o.xy; ux = ox.xy; uy = oy.xy; } }
  ux *= M.x; uy *= M.x; vec4 t = textureLod(uMat, vec3(uv * M.x, float(L - 1)), hdLod(ux, uy)); float k = (t.a - .5) * 2. * M.y;
  c *= 1. + k; c = pow(c, vec3(1. - k * .35)); hdGloss = M.w * (.6 + t.a * .8);
  vec3 q2 = cross(py, N), q1 = cross(N, px), T = q2 * ux.x + q1 * uy.x, B = q2 * ux.y + q1 * uy.y; float s = max(dot(T, T), dot(B, B)); vec2 n = (t.rg - .502) * 2. * M.z; if (s > 0.) N = normalize(N + (T * n.x + B * n.y) * inversesqrt(s)); }`,ty=`
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
uniform highp sampler2DShadow uShade;
float hdShade(vec2 size, float bias, vec4 c){ vec3 p = c.xyz / c.w; p.z += bias; if (p.z > 1. || p.x < 0. || p.x > 1. || p.y < 0. || p.y > 1.) return 1.; vec2 t = .75 / size;
  return (texture(uShade, p + vec3(-t.x, -t.y, 0.)) + texture(uShade, p + vec3(t.x, -t.y, 0.)) + texture(uShade, p + vec3(-t.x, t.y, 0.)) + texture(uShade, p + vec3(t.x, t.y, 0.))) * .25; }
#endif`,ey=zt.lights_fragment_begin.replace(/getShadow\( directionalShadowMap\[ i \], directionalLightShadow\.shadowMapSize, directionalLightShadow\.shadowIntensity, directionalLightShadow\.shadowBias, directionalLightShadow\.shadowRadius,/,"hdShade( directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias,");function Bn(i={}){let t=new ha({color:16777215,...i.params});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,Bt,i.uniforms||{});let n=i.tint!==!1;e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
${Ve}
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
${n?"varying vec4 vTint; varying vec3 vUvm, vO, vON;"+j_:"float hdGloss = 0.;"}
vec3 hdNudge = vec3(0.);
${i.fragmentHead||""}`).replace("#include <color_fragment>",`
        float hdGlow = 0.; vec3 hdWN = vec3(0., 1., 0.); ${n?"diffuseColor.rgb *= vTint.rgb; hdGlow = vTint.a;":""}
        #ifdef USE_INSTANCING_COLOR
          diffuseColor.rgb *= vColor;
        #endif
        ${i.fade?"{ vec3 hd = uHero - cameraPosition; float t = dot(vW - cameraPosition, hd) / dot(hd, hd), g = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))); if (t < .965 && smoothstep(.45, 1.25, length(vW - cameraPosition - hd * t)) * .92 + .08 < g) discard; }":""}
        ${i.grain===!1?"":(n?"if (uIsle < .5) ":"")+"diffuseColor.rgb *= .97 + .06 * texture2D(uNoise, vW.xz * .9 + vW.y * vec2(.7, 1.1)).b;"}
        ${i.color||""}`).replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
${ty}`).replace("#include <lights_fragment_begin>",ey).replace("#include <normal_fragment_begin>",i.leaf?"vec3 normal = normalize(vNormal), nonPerturbedNormal = normal;":"#include <normal_fragment_begin>").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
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
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>(i.key||"cartoon")+(i.fade?"-fade":""),t}var ny,iy,Ri=()=>ny||=Bn(),Ch=()=>iy||=Bn({fade:!0});var Ie=8,tn=Xe.w*Ie,ds=Xe.h*Ie,ai=Xe.w/2,ci=Xe.h/2,Kr=(i,t,e=.5)=>{let n=i.length,s=[],r=o=>t?i[(o+n)%n]:i[Me(o,0,n-1)];for(let o=0;o<(t?n:n-1);o++){let a=r(o-1),c=r(o),l=r(o+1),h=r(o+2),u=Math.max(2,Math.ceil(Math.hypot(l[0]-c[0],l[1]-c[1])/e));for(let d=0;d<u;d++){let f=d/u,g=v=>.5*(2*c[v]+(l[v]-a[v])*f+(2*a[v]-5*c[v]+4*l[v]-h[v])*f*f+(3*c[v]-a[v]-3*l[v]+h[v])*f*f*f);s.push([g(0),g(1)])}}return t||s.push(i[n-1]),s},zn=i=>new Float32Array(tn*ds).fill(i);function Jr(i,t,e,n,s){for(let r=0;r<t.length-(s?0:1);r++){let[o,a]=t[r],[c,l]=t[(r+1)%t.length],h=c-o,u=l-a,d=h*h+u*u||1,f=typeof e=="function"?e(r/t.length):e,g=Math.max(0,Math.floor((Math.min(o,c)-n+ai)*Ie)),v=Math.min(tn-1,Math.ceil((Math.max(o,c)+n+ai)*Ie)),m=Math.max(0,Math.floor((Math.min(a,l)-n+ci)*Ie)),p=Math.min(ds-1,Math.ceil((Math.max(a,l)+n+ci)*Ie));for(let S=m;S<=p;S++){let x=(S+.5)/Ie-ci-a,_=S*tn;for(let T=g;T<=v;T++){let A=(T+.5)/Ie-ai-o,R=(A*h+x*u)/d;R=R<0?0:R>1?1:R;let b=A-h*R,M=x-u*R,y=i[_+T]+f;if(y>0&&b*b+M*M>=y*y)continue;let C=Math.sqrt(b*b+M*M)-f;C<i[_+T]&&(i[_+T]=C)}}}}var or=(i,[t,e,n],s)=>Jr(i,[[t,e],[t+.001,e]],n,s+n),Ii,Qr,jr,Rh,Aa,Ea,us;function uf(i){let t=Kr(Mh,!0),e=zn(9);Jr(e,t,0,9,!0),Ii=zn(0),Ea=zn(3),Qr=zn(3),jr=zn(3),Rh=zn(0),Aa=zn(0);for(let r=0;r<ds;r++){let o=(r+.5)/Ie-ci,a=[];for(let c=0;c<t.length;c++){let[l,h]=t[c],[u,d]=t[(c+1)%t.length];h>o!=d>o&&a.push(l+(o-h)/(d-h)*(u-l))}a.sort((c,l)=>c-l);for(let c=0;c<tn;c++){let l=(c+.5)/Ie-ai,h=0;for(;h<a.length&&a[h]<l;)h++;Aa[r*tn+c]=(h%2?1:-1)*e[r*tn+c]}}let n=zn(9);Jr(n,Kr(Ma.pts),r=>Ma.w*(.8+.5*Te(.6,1,r)+.12*Math.sin(r*40)),9);for(let r of Sa)or(n,r,7);for(let r=0;r<Ii.length;r++)Ii[r]=Math.min(Aa[r],n[r]);for(let r of Yr){let o=Kr(r.pts);Jr(Qr,o,r.w,3+r.w),r.dirt||Jr(Ea,o,r.w,2+r.w)}for(let r of $r)or(Qr,r,3),or(Ea,r,2);for(let r of wh)or(jr,r,3);us=Ii.slice();let s=zn(3);for(let r of bh)or(s,r,1.2);for(let r=0;r<us.length;r++)us[r]>.55&&s[r]<.6&&(us[r]=Math.min(us[r],.55+.4*Te(-.5,.1,s[r])+Te(.05,.6,s[r])*3));for(let[r,o,a,c]of i){let l=Math.max(0,Math.floor((r-a*2+ai)*Ie)),h=Math.min(tn-1,(r+a*2+ai)*Ie),u=Math.max(0,Math.floor((o-a*2+ci)*Ie)),d=Math.min(ds-1,(o+a*2+ci)*Ie);for(let f=u;f<=d;f++)for(let g=l;g<=h;g++){let v=((g+.5)/Ie-ai-r)**2+((f+.5)/Ie-ci-o)**2;Rh[f*tn+g]+=c*Math.exp(-v/(a*a)*1.6)}}}function df(i=[]){let t=zn(3);for(let r of i)or(t,r,3);for(let r=0;r<Ii.length;r++)Ii[r]<.3&&(jr[r]=Math.min(t[r],3));let e=new Uint16Array(tn*ds*4),n=kd.toHalfFloat;for(let r=0;r<Ii.length;r++)e[r*4]=n(us[r]),e[r*4+1]=n(Qr[r]),e[r*4+2]=n(jr[r]),e[r*4+3]=n(Math.min(Rh[r],1.6));let s=new Ti(e,tn,ds,Pe,ns);s.magFilter=s.minFilter=_e,s.needsUpdate=!0,Bt.uMap.value=s,Bt.uMapRect.value.set(Xe.w,Xe.h)}var ar=(i,t,e)=>{let n=Me((t+ai)*Ie-.5,0,tn-1.001),s=Me((e+ci)*Ie-.5,0,ds-1.001),r=Math.floor(n),o=Math.floor(s),a=n-r,c=s-o,l=o*tn+r;return(i[l]*(1-a)+i[l+1]*a)*(1-c)+(i[l+tn]*(1-a)+i[l+tn+1]*a)*c},en=(i,t)=>ar(Ii,i,t),cr=(i,t)=>ar(Qr,i,t),sy=(i,t)=>ar(Aa,i,t),to=(i,t)=>ar(jr,i,t),Pi=(i,t)=>ar(Ea,i,t),Li=(i,t)=>ar(us,i,t),kn=-.16;function He(i,t){let e=en(i,t),n=sy(i,t),s=0;for(let[o,a,c,l]of Sh){let h=Math.hypot(i-o,t-a)/c;h<1&&(s+=l*(1-h*h)**2)}s*=Te(.4,3,e);let r=-.12+.12*Te(.2,2,n);return s+=.11*Te(.72,1.12,Li(i,t)),e>0?r+s-.22*(1-Te(0,.55,e)):-.34-.9*Te(0,2.2,-e)}var Ih=`
vec3 hdLawn(vec2 p){ vec4 a = texture2D(uNoise, p * .047), b = texture2D(uNoise, p * .19 + .37); float k = a.r * .72 + b.r * .28;
  vec3 c = mix(vec3(.115, .335, .062), vec3(.235, .470, .066), smoothstep(.34, .50, k)); c = mix(c, vec3(.400, .590, .100), smoothstep(.50, .68, k)); return mix(c, vec3(.52, .60, .15), smoothstep(.66, .80, b.r) * .35); }`,ff="float hdSwash(vec2 p){ return .085 * sin(uTime * .85 + textureLod(uNoise, p * .035, 0.).r * 16.); }",ry,oy,Ph=()=>ry||=Bn({key:"ground",tint:!1,rim:!1,grain:!1,surf:!0,fragmentHead:Ih+ff,color:`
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
    hdNudge = vec3(nd.x, 0., nd.y) * far; diffuseColor.rgb = c;`});function pf(){let t=Xe.w*4+1,e=Xe.h*4+1,n=new Float32Array(t*e),s=l=>l/4-ai,r=l=>l/4-ci;for(let l=0;l<e;l++)for(let h=0;h<t;h++)n[l*t+h]=He(s(h),r(l));let o=Ph(),a=new Le,c=48;for(let l=0;l<e-1;l+=c)for(let h=0;h<t-1;h+=c){let u=new Map,d=[],f=[],g=[],v=(S,x)=>{let _=x*t+S,T=u.get(_);if(T===void 0){T=d.length/3,u.set(_,T),d.push(s(S),n[_],r(x));let A=n[_-(S>0)],R=n[_+(S<t-1)],b=n[_-(x>0?t:0)],M=n[_+(x<e-1?t:0)],y=(A-R)*4/2,C=(b-M)*4/2,D=Math.hypot(y,1,C);f.push(y/D,1/D,C/D)}return T};for(let S=l;S<Math.min(l+c,e-1);S++)for(let x=h;x<Math.min(h+c,t-1);x++){if(en(s(x),r(S))<-2.6)continue;let _=v(x,S),T=v(x+1,S),A=v(x,S+1),R=v(x+1,S+1);(x+S)%2?g.push(_,A,T,T,A,R):g.push(_,A,R,_,R,T)}if(!g.length)continue;let m=new we;m.setAttribute("position",new Wt(new Float32Array(d),3)),m.setAttribute("normal",new Wt(new Float32Array(f),3)),m.setIndex(g),m.computeBoundingSphere(),m.boundingSphere.radius+=2;let p=new Ot(m,o);p.receiveShadow=!0,p.matrixAutoUpdate=!1,a.add(p)}return a}var Lh=()=>oy||=new re({uniforms:Bt,transparent:!0,depthWrite:!1,vertexShader:`${Ve}
void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(hdBend(w.xyz), 1.); }`,fragmentShader:`#include <common>
${Ye}
${ff}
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
    }`});function mf(){let i=new De(420,420,90,90).rotateX(-Math.PI/2),t=Lh(),e=new Ot(i,t);return e.position.y=kn,e.renderOrder=2,e.frustumCulled=!1,e}var Se=new Map,Ta=new Map,xf=(i="kit.bin")=>(Ta.has(i)||Ta.set(i,ay(i).catch(t=>{throw Ta.delete(i),t})),Ta.get(i));async function ay(i){let t=await fetch(hs(i));if(!t.ok)throw new Error(i+" "+t.status);let e=new Uint8Array(await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),n=new DataView(e.buffer).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(e.subarray(4,4+n))),r=4+n,o=(c,l)=>{let h=0;for(let u=0;u<c;u++)l(u,h=h+(e[r+u]|e[r+c+u]<<8)<<16>>16);r+=c*2},a=(c,l)=>{let h=0;for(let u=0;u<c;u++)l(u,h=h+e[r+u]&255);r+=c};for(let c of s){let l=c.v,h=c.ext/2/32767,u=new Float32Array(l*3),d=new Int8Array(l*4),f=new Uint8Array(l*4),g=new Float32Array(l),v=new Uint16Array(c.i);for(let p=0;p<3;p++)o(l,(S,x)=>{u[S*3+p]=x*h+c.mid[p]});if(o(l,(p,S)=>{g[p]=S/32767}),c.u>1){let p=_=>_<<24>>24,S=new Int8Array(l),x=new Uint8Array(l);a(l,(_,T)=>{S[_]=T}),a(l,(_,T)=>{let A=S[_]/31,R=p(T)/31,b=1-Math.abs(A)-Math.abs(R);if(b<0){let y=A;A=(1-Math.abs(R))*(A<0?-1:1),R=(1-Math.abs(y))*(R<0?-1:1)}let M=127/Math.hypot(A,R,b);d[_*4]=A*M,d[_*4+1]=R*M,d[_*4+2]=b*M}),a(l,(_,T)=>{x[_]=T,f[_*4+1]=T*3}),a(l,(_,T)=>{f[_*4]=(x[_]+p(T))*3}),a(l,(_,T)=>{f[_*4+2]=(x[_]+p(T))*3}),a(l,(_,T)=>{f[_*4+3]=T})}else{for(let p=0;p<3;p++)a(l,(S,x)=>{d[S*4+p]=x});for(let p=0;p<4;p++)a(l,(S,x)=>{f[S*4+p]=x})}o(c.i,(p,S)=>{v[p]=S});let m=new Int16Array(l*4);if(c.u){a(l,(p,S)=>{m[p*4+2]=S});for(let p=0;p<2;p++)o(l,(S,x)=>{m[S*4+p]=x})}Se.set(c.n,{...c,pos:u,nor:d,col:f,sway:g,idx:v,uvm:m})}return Se}function vf(i,t,e,n,s,r){let o=new we;return o.setAttribute("position",new Wt(i,3)),o.setAttribute("normal",new Wt(t,4,!0)),o.setAttribute("tint",new Wt(e,4,!0)),o.setAttribute("sway",new Wt(n,1)),o.setAttribute("uvm",new Wt(r,4)),o.setIndex(new Wt(s,1)),o}var Dh=new Map;function lr(i){if(!Dh.has(i)){let t=Se.get(i);if(!t)throw new Error("\u6CA1\u6709\u96F6\u4EF6 "+i);Dh.set(i,vf(t.pos,t.nor,t.col,t.sway,t.idx,t.uvm))}return Dh.get(i)}var An=(i,t)=>{let e=new Ot(lr(i),t);return e.name=i,e},cy=new Nn,ly=new mn,hy=new U,uy=new U,_f=i=>new Jt().compose(hy.set(i.x,i.y||0,i.z),cy.setFromEuler(ly.set(0,i.r||0,0)),uy.setScalar(i.s||1));function yf(i,t){let e=Math.round(t*8)||1;if(i.far||=new Map,i.far.has(e))return i.far.get(e);let n=Mf/(e/8),s=new Uint32Array(i.v),r=new Map,o=new Float32Array(i.v),a=i.pos,c=i.nor,l=i.col;for(let u=0;u<i.v;u++){let d=a[u*3]/n,f=a[u*3+1]/n,g=a[u*3+2]/n,v=Math.round(d),m=Math.round(f),p=Math.round(g),S=c[u*4],x=c[u*4+1],_=c[u*4+2],T=Math.abs(S),A=Math.abs(x),R=Math.abs(_),b=T>=A&&T>=R?S>0?0:1:A>=R?x>0?2:3:_>0?4:5,M=(((v+512)*1024+m+512)*1024+p+512)*384+(l[u*4]-l[u*4+1]+256>>6)*48+(l[u*4+1]-l[u*4+2]+256>>6)*6+b,y=(d-v)**2+(f-m)**2+(g-p)**2,C=r.get(M);(C===void 0||y<o[C])&&(r.set(M,u),o[u]=y),gf[u]=M}for(let u=0;u<i.v;u++)s[u]=r.get(gf[u]);let h=[];for(let u=0;u<i.i;u+=3){let d=s[i.idx[u]],f=s[i.idx[u+1]],g=s[i.idx[u+2]];d!==f&&f!==g&&d!==g&&h.push(d,f,g)}return i.far.set(e,h),h}var Mf=.085,gf=new Float64Array(65536);function Sf(i){let t=0,e=[];for(let n of i){let s=Se.get(n.n),r=yf(s,n.s||1);for(let o=0;o<r.length;o++)e.push(r[o]+t);t+=s.v}return new Wt(t>65535?new Uint32Array(e):new Uint16Array(e),1)}var bf=(i,t)=>{lr(i).setIndex(new Wt(new Uint16Array(yf(Se.get(i),Mf/t)),1))};function wf(i){let t=0,e=0;for(let u of i){let d=Se.get(u.n);t+=d.v,e+=d.i}let n=new Float32Array(t*3),s=new Int8Array(t*4),r=new Uint8Array(t*4),o=new Float32Array(t),a=new Int16Array(t*4),c=t>65535?new Uint32Array(e):new Uint16Array(e),l=0,h=0;for(let u of i){let d=Se.get(u.n),f=Math.cos(u.r||0),g=Math.sin(u.r||0),v=u.s||1,m=u.y||0;for(let p=0;p<d.v;p++){let S=p*3,x=p*4,_=(l+p)*3,T=(l+p)*4,A=d.pos[S],R=d.pos[S+2],b=d.nor[x],M=d.nor[x+2];n[_]=(A*f+R*g)*v+u.x,n[_+1]=d.pos[S+1]*v+m,n[_+2]=(-A*g+R*f)*v+u.z,s[T]=b*f+M*g,s[T+1]=d.nor[x+1],s[T+2]=-b*g+M*f}r.set(d.col,l*4),o.set(d.sway,l),a.set(d.uvm,l*4);for(let p=0;p<d.i;p++)c[h+p]=d.idx[p]+l;l+=d.v,h+=d.i}return vf(n,s,r,o,c,a)}var hr=4,he=Xe.w*hr,li=Xe.h*hr,Af=Xe.w/2,Ef=Xe.h/2,Ge=new Uint8Array(he*li),Fh=[],Pa=(i,t)=>[Me(Math.floor((i+Af)*hr),0,he-1),Me(Math.floor((t+Ef)*hr),0,li-1)],Da=(i,t)=>[(i+.5)/hr-Af,(t+.5)/hr-Ef],Ca=(i,t,e,n)=>{let[s,r]=Pa(i-e,t-e),[o,a]=Pa(i+e,t+e);for(let c=r;c<=a;c++)for(let l=s;l<=o;l++){let[h,u]=Da(l,c);n(c*he+l,h-i,u-t)}},eo=.2;function Tf(i){for(let r=0;r<li;r++)for(let o=0;o<he;o++){let[a,c]=Da(o,r);Ge[r*he+o]=en(a,c)>.3?1:0}Fh.length=0;for(let r of i){let o=r.s||1,a={bridgeS:[1.85,.5,.55],bridgeW:[1.75,.48,.4],pier:[.62,5.3,0]}[r.n];if(!a)continue;let c=Math.cos(r.r||0),l=Math.sin(r.r||0),h={...r,c,n:l,hx:a[0]*o,hz:a[1]*o,arc:a[2]*o,s:o};Fh.push(h),Ca(r.x,r.z,7,(u,d,f)=>{let[g,v]=Cf(h,d,f);(h.n==="pier"?Math.abs(g)<h.hx&&v>-1&&v<h.hz:Math.abs(g)<h.hx&&Math.abs(v)<h.hz)&&(Ge[u]=1)})}for(let r of i){if(ir.has(r.n))continue;let o=r.s||1;if(ba[r.n]){for(let p of ba[r.n]){let S=r.x+Math.cos(r.r||0)*p*o,x=r.z-Math.sin(r.r||0)*p*o;Ca(S,x,.3,(_,T,A)=>{Math.hypot(T,A)<.28&&(Ge[_]=0)})}continue}if(oi[r.n]){let p=oi[r.n]*o+eo;Ca(r.x,r.z,p,(S,x,_)=>{Math.hypot(x,_)<p&&(Ge[S]=0)});continue}let a=Se.get(r.n),c=Math.cos(r.r||0),l=Math.sin(r.r||0),h=r.n==="falls"?.84:["tavern","bazaar","crooked"].includes(r.n)||r.n.startsWith("cottage")?.88:1,u=a.box||[a.lo[0],a.hi[0],a.lo[2],a.hi[2]],d=u[0]*o*h-eo,f=u[1]*o*h+eo,g=u[2]*o*h-eo,v=u[3]*o*(h===.88?.86:h)+eo,m=Math.max(-d,f,-g,v)*1.45;Ca(r.x,r.z,m,(p,S,x)=>{let _=S*c-x*l,T=S*l+x*c;_>d&&_<f&&T>g&&T<v&&(Ge[p]=0)})}let t=new Uint8Array(he*li),[e,n]=La(...sr),s=[n*he+e];for(t[s[0]]=1;s.length;){let r=s.pop();for(let o of[1,-1,he,-he]){let a=r+o;a>0&&a<Ge.length&&Ge[a]&&!t[a]&&(t[a]=1,s.push(a))}}for(let r=0;r<Ge.length;r++)Ge[r]=Ge[r]&&t[r]?1:0}function Cf(i,t,e){return[t*i.c-e*i.n,t*i.n+e*i.c]}function no(i,t){let e=He(i,t)+.05*Te(.02,-.12,Pi(i,t));for(let n of Fh){let[s,r]=Cf(n,i-n.x,t-n.z);if(n.n==="pier")Math.abs(s)<.8&&r>-.7&&r<5.6&&(e=Math.max(e,.14+(n.y||0)));else if(Math.abs(s)<n.hx&&Math.abs(r)<n.hz+.25){let o=Me(s/(n.hx*2/1.05)+.5);e=Math.max(e,(n.y||0)+n.arc*Math.sin(o*Math.PI)+.07)}}return e}var Ni=(i,t)=>{let[e,n]=Pa(i,t);return!!Ge[n*he+e]};function La(i,t){let[e,n]=Pa(i,t);if(Ge[n*he+e])return[e,n];for(let s=1;s<40;s++){let r=null,o=1e9;for(let a=-s;a<=s;a++)for(let c=-s;c<=s;c++){if(Math.max(Math.abs(c),Math.abs(a))!==s)continue;let l=e+c,h=n+a;if(l<0||h<0||l>=he||h>=li||!Ge[h*he+l])continue;let u=c*c+a*a;u<o&&(o=u,r=[l,h])}if(r)return r}return[e,n]}var G1=(i,t)=>Ni(i,t)?[i,t]:Da(...La(i,t)),dy=(i,t,e,n)=>{let s=Math.ceil(Math.hypot(e-i,n-t)*6);for(let r=1;r<s;r++)if(!Ni(i+(e-i)*r/s,t+(n-t)*r/s))return!1;return!0},Ra=new Float32Array(he*li),Uh=new Int32Array(he*li),Ia=new Uint32Array(he*li),Nh=new Uint32Array(he*li),Di=new Int32Array(65536),En=new Float32Array(65536),Ui=0,fy=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];function Rf(i,t,e,n){let[s,r]=La(i,t),[o,a]=La(e,n),c=r*he+s,l=a*he+o;Ui++;let h=0,u=(m,p)=>{let S=h++;for(;S;){let x=S-1>>1;if(En[x]<=p)break;En[S]=En[x],Di[S]=Di[x],S=x}En[S]=p,Di[S]=m},d=()=>{let m=Di[0],p=En[--h],S=Di[h],x=0;for(;;){let _=x*2+1;if(_>=h||(_+1<h&&En[_+1]<En[_]&&_++,En[_]>=p))break;En[x]=En[_],Di[x]=Di[_],x=_}return En[x]=p,Di[x]=S,m};for(Ra[c]=0,Ia[c]=Ui,Uh[c]=-1,u(c,0);h&&h<65e3;){let m=d();if(m===l)break;if(Nh[m]===Ui)continue;Nh[m]=Ui;let p=m%he,S=m/he|0;for(let[x,_]of fy){let T=m+_*he+x;if(!Ge[T]||Nh[T]===Ui||x&&_&&(!Ge[m+x]||!Ge[m+_*he]))continue;let A=Ra[m]+(x&&_?1.414:1);if(Ia[T]===Ui&&A>=Ra[T])continue;Ra[T]=A,Ia[T]=Ui,Uh[T]=m;let R=Math.abs(p+x-o),b=Math.abs(S+_-a);u(T,A+(Math.max(R,b)+.414*Math.min(R,b))*1.12)}}if(Ia[l]!==Ui)return[];let f=[];for(let m=l;m>=0;m=Uh[m])f.push(Da(m%he,m/he|0));f.reverse(),f[0]=[i,t],Ni(e,n)&&(f[f.length-1]=[e,n]);let g=[],v=0;for(;v<f.length-1;){let m=Math.min(f.length-1,v+60);for(;m>v+1&&!dy(...f[v],...f[m]);)m--;g.push(f[m]),v=m}return g}var Oh=["maggie","tom","jorn","bard","karl","monk","knight","scholar"],py={maggie:.92,tom:1.12,jorn:1.22,bard:.9,karl:.88,monk:1.14,knight:1.1,scholar:.92},If,Pf,my=()=>{If||=new ca(.34,24).rotateX(-Math.PI/2),Pf||=new re({uniforms:Bt,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,vertexShader:`${Ve}
varying vec2 q; void main(){ q = position.xz / .34; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(hdBend(w.xyz), 1.); }`,fragmentShader:`${Ye}
varying vec2 q; void main(){ gl_FragColor = vec4(.08, .12, .10, .42 * smoothstep(1., .15, length(q))); }`});let i=new Ot(If,Pf);return i.renderOrder=1,i},Ua=class{constructor(t,e,n){this.who=t,this.x=e,this.z=n,this.vx=this.vz=0,this.path=[],this.goal=null,this.speed=3.1,this.root=new Le,this.rig=new Le,this.root.add(this.rig,my());let s=py[t],r=Ri(),o=a=>An(`${t}.${a}`,r);this.body=o("body"),this.head=o("head"),this.arms=[o("arm"),o("arm")],this.feet=[o("foot"),o("foot")],this.rig.add(this.body,...this.arms,...this.feet),this.body.add(this.head),this.head.position.y=.49,this.arms.forEach((a,c)=>{let l=c?-1:1;a.position.set(l*.175*s,.43,0),a.scale.x=l}),this.feet.forEach((a,c)=>a.position.set((c?-1:1)*.1*s,.185,.01)),this.turn=new Hr(0,11),this.y=new ye(no(e,n),16),this.gait=new ye(0,10),this.look=new Hr(0,6),this.phase=Math.random()*6,this.seed=Math.random()*50,this.mood=null,this.moodT=0,this.pop=new ye(1,12),this.sit=!1,this.sitK=new ye(0,9),this.spin=0,this.sync()}go(t,e,n){return this.path=Rf(this.x,this.z,t,e),this.goal=this.path.length&&n||null,!this.path.length&&n&&Math.hypot(this.x-t,this.z-e)<.6&&n(),this.path.length}halt(){this.path=[],this.goal=null}face(t){this.turn.aim(t)}play(t,e=1.6){this.mood=t,this.moodT=e,this.moodD=e}update(t,e,n){let s=0,r=0;if(n&&(n[0]||n[1]))this.halt(),s=n[0]*this.speed,r=n[1]*this.speed;else if(this.path.length){let[u,d]=this.path[0],f=Math.hypot(u-this.x,d-this.z),g=this.path.length===1;if(f<(g?.06:.22))if(this.path.shift(),g){let v=this.goal;this.goal=null,this.vx*=.3,this.vz*=.3,v?.()}else[u,d]=this.path[0],f=Math.hypot(u-this.x,d-this.z);if(this.path.length){let v=g?Math.min(this.speed,.5+f*4.2):this.speed;s=(u-this.x)/f*v,r=(d-this.z)/f*v}}let o=1-Math.exp(-t*(this.path.length?14:11));this.vx+=(s-this.vx)*o,this.vz+=(r-this.vz)*o;let a=this.x+this.vx*t,c=this.z+this.vz*t;this.path.length||this.ghost||Ni(a,c)?(this.x=a,this.z=c):Ni(a,this.z)?(this.x=a,this.vz=0):Ni(this.x,c)?(this.z=c,this.vx=0):(this.vx=this.vz=0,Ni(this.x,this.z)||(this.x=a,this.z=c));let h=Math.hypot(this.vx,this.vz);h>.4&&(this.sit=!1),h>.25&&this.turn.aim(Math.atan2(this.vx,this.vz)),this.pose(t,e,h)}pose(t,e,n){this.turn.step(t),this.y.t=no(this.x,this.z),this.y.step(t),this.gait.t=Me(n/3.1,0,1.2);let s=this.gait.step(t);this.pop.step(t);let r=Math.sin(this.phase);this.phase+=t*(4+n*3)*Me(s*4);let o=Math.sin(this.phase),a=Math.cos(this.phase),c=Math.sin(e*1.9+this.seed);this.stepped=s>.4&&r*o<0;let l=Math.abs(a)*s;if(this.rig.position.y=l*.055,this.rig.rotation.set(s*.09,0,o*.045*s),this.body.scale.set(1+c*.012*(1-s)-l*.02,1+-c*.014*(1-s)+l*.03,1+c*.012*(1-s)),this.feet.forEach((u,d)=>{let f=d?-o:o;u.rotation.x=-f*.95*s,u.position.y=.185+Math.max(0,d?-a:a)*.07*s,u.position.z=.01+f*.07*s}),this.arms.forEach((u,d)=>{let f=d?o:-o;u.rotation.set(-f*.85*s,0,(d?-1:1)*(.14+.03*c))}),this.look.step(t),this.head.rotation.set(-s*.05+c*.015,this.look.x,-o*.05*s),this.moodT>0){this.moodT-=t;let u=Math.min(1,(this.moodD-this.moodT)*5,this.moodT*5),d=e*11;if(this.mood==="wave"&&(this.arms[0].rotation.set(0,0,Ke(.14,2.6+Math.sin(d)*.35,u)),this.head.rotation.z+=Math.sin(d*.5)*.07*u),this.mood==="cheer"&&(this.arms.forEach((f,g)=>{f.rotation.z=(g?-1:1)*Ke(.14,2.7,u)}),this.rig.position.y+=Math.abs(Math.sin(d*.6))*.16*u),this.mood==="heart"&&(this.arms.forEach((f,g)=>{f.rotation.set(-1.5*u,(g?1:-1)*-.55*u,(g?-1:1)*.14)}),this.head.rotation.z+=Math.sin(d*.5)*.1*u,this.rig.position.y+=Math.abs(Math.sin(d*.4))*.05*u),this.mood==="mug"&&(this.arms[0].rotation.set(-Ke(.2,2.3+Math.max(0,Math.sin(d*.45))*.5,u),0,.1),this.head.rotation.x-=.22*u,this.rig.rotation.x-=.06*u),this.mood==="dance"){let f=Math.sin(d*.55),g=Math.abs(Math.cos(d*.55));this.spin=f*.55*u,this.rig.position.y+=g*.1*u,this.rig.rotation.z+=f*.13*u,this.arms.forEach((v,m)=>{v.rotation.set(0,0,(m?-1:1)*Ke(.14,1.7+(m?-f:f)*.9,u))}),this.feet.forEach((v,m)=>{v.position.y+=Math.max(0,m?-f:f)*.1*u}),this.head.rotation.z-=f*.16*u}this.mood==="nod"&&(this.head.rotation.x+=Math.sin(d*.8)*.16*u)}this.moodT<=0&&(this.spin*=.8),this.sitK.t=this.sit?1:0;let h=this.sitK.step(t);h>.01&&(this.rig.position.y-=.15*h,this.feet.forEach((u,d)=>{u.rotation.x-=1.25*h,u.position.y+=.04*h,u.position.z+=.1*h}),this.rig.rotation.x-=.06*h),this.sync()}sync(){this.root.position.set(this.x,this.y.x,this.z),this.rig.rotation.y=this.spin,this.root.rotation.y=this.turn.x,this.rig.scale.setScalar(1.06*this.pop.x)}};var Lf=[[232,206,164],[220,190,146],[238,216,180],[204,178,144],[228,192,156],[210,194,170],[214,170,134]];function Df(i,t){let e=[],n=new Map,s=(h,u)=>Math.floor(h)*1e3+Math.floor(u),r=(h,u,d)=>{for(let v=-1;v<=1;v++)for(let m=-1;m<=1;m++)for(let p of n.get(s(h+v,u+m))||[])if(Math.hypot(p[0]-h,p[1]-u)<d)return!1;let f=[h,u];e.push(f);let g=s(h,u);return(n.get(g)||n.set(g,[]).get(g)).push(f),!0};for(let[h,u,d]of $r)if(!(d<1.8))for(let f=.34,g=0;f<d+.7;f+=.6+.08*(g%2),g++){let v=Math.max(4,Math.round(f*6.28/(.62+.22*(g*7%3)/2)));for(let m=0;m<v;m++){let p=(m+g*.37+(i()-.5)*.22)/v*6.283,S=f+(i()-.5)*.07;r(h+Math.cos(p)*S,u+Math.sin(p)*S,.36)}}for(let h=0;h<52e3;h++){let u=(i()-.5)*54,d=(i()-.5)*42;Pi(u,d)<.75&&r(u,d,.44+.24*i())}let o={pos:[],nor:[],col:[],uvm:[],idx:[]},a=new Map,c=(h,u,d,f=.05)=>{let g=`${Math.floor(h/12)},${Math.floor(u/12)}`,v=a.get(g)||a.set(g,{pos:[],nor:[],col:[],uvm:[],idx:[]}).get(g),m=d.length,p=v.pos.length/3,S=He(h,u),x=(i()-.5)*.05,_=(i()-.5)*.05,T=Lf[Math.floor(i()*Lf.length)],A=.9+i()*.16,R=Math.floor(i()*900),b=Math.floor(i()*900),M=(y,C,D,L)=>d.forEach(([F,W],V)=>{let X=Math.hypot(F,W)||1,z=Math.max(0,X-y)/X,et=F*z,at=W*z,ht=He(h+et,u+at);v.pos.push(h+et,ht*.6+S*.4+C+et*x+at*_,u+at);let Rt=Math.hypot(1-L,L);v.nor.push(F/X*(1-L)/Rt*127,L/Rt*127,W/X*(1-L)/Rt*127,0),v.col.push(T[0]*A*D,T[1]*A*D*(D<.7?.94:1),T[2]*A*D*(D<.7?.86:1),0),v.uvm.push(et*256+R,at*256+b,2,0)});M(-.012,-.05,.42,.15),M(.004,f*.62,.84,.35),M(.03,f,1.1,.8),M(.085,f+.004,1,1);for(let y=0;y<3;y++)for(let C=0;C<m;C++){let D=(C+1)%m,L=p+y*m+C,F=p+y*m+D;v.idx.push(L,F,L+m,F,F+m,L+m)}for(let y=1;y<m-1;y++)v.idx.push(p+3*m,p+3*m+y,p+3*m+y+1)},l=h=>{let u=[];for(let d=0;d<h.length;d++){let f=h[d],g=h[(d+1)%h.length],v=Math.hypot(g[0]-f[0],g[1]-f[1]);if(v<.05){u.push([(f[0]+g[0])/2,(f[1]+g[1])/2]);continue}let m=Math.min(.3,.1/v);u.push([f[0]+(g[0]-f[0])*m,f[1]+(g[1]-f[1])*m],[g[0]-(g[0]-f[0])*m,g[1]-(g[1]-f[1])*m])}return u};for(let[h,u]of e){if(Pi(h,u)>-.06+(i()-.5)*.16||en(h,u)<.28)continue;let d=[[-.7,-.7],[-.7,.7],[.7,.7],[.7,-.7]];for(let g=-2;g<=2;g++)for(let v=-2;v<=2;v++)for(let m of n.get(s(h+g,u+v))||[]){let p=m[0]-h,S=m[1]-u,x=Math.hypot(p,S);if(x<1e-6||x>1.5)continue;let _=p/x,T=S/x,A=x/2-.026,R=[];for(let b=0;b<d.length;b++){let M=d[b],y=d[(b+1)%d.length],C=M[0]*_+M[1]*T-A,D=y[0]*_+y[1]*T-A;if(C<=0&&R.push(M),C*D<0){let L=C/(C-D);R.push([M[0]+(y[0]-M[0])*L,M[1]+(y[1]-M[1])*L])}}if(d=R,d.length<3)break}if(d.length<3)continue;let f=0;if(d.forEach((g,v)=>{let m=d[(v+1)%d.length];f+=g[0]*m[1]-g[1]*m[0]}),!(Math.abs(f)<.06)){c(h,u,l(d),.042+i()*.022);for(let[g,v]of d)if(i()<.13){let m=h+g*1.04,p=u+v*1.04;t.push([m,He(m,p)-.02,p,i()])}}}for(let h of Yr)if(h.dirt){let u=Kr(h.pts,!1,.1),d=.4,f=0;for(let g=1;g<u.length;g++){if(f+=Math.hypot(u[g][0]-u[g-1][0],u[g][1]-u[g-1][1]),f<d)continue;d=f+.62+i()*.16;let v=u[g][0]+(i()-.5)*.34,m=u[g][1]+(i()-.5)*.34;if(Pi(v,m)<.3||en(v,m)<.4)continue;let p=9,S=.2+i()*.09,x=i()*6,_=Array.from({length:p},(T,A)=>{let R=-A/p*6.283+x,b=S*(1+.16*Math.sin(R*2+x)+.07*(i()-.5));return[Math.cos(R)*b*1.15,Math.sin(R)*b]});c(v,m,_,.055)}}return[...a.values()].map(h=>{let u=new we,d=h.pos.length/3;return u.setAttribute("position",new Wt(new Float32Array(h.pos),3)),u.setAttribute("normal",new Wt(new Int8Array(h.nor),4,!0)),u.setAttribute("tint",new Wt(Uint8Array.from(h.col,f=>Math.min(255,f)),4,!0)),u.setAttribute("uvm",new Wt(new Int16Array(h.uvm),4)),u.setAttribute("sway",new Wt(new Float32Array(d),1)),u.setIndex(d>65535?new Wt(new Uint32Array(h.idx),1):new Wt(new Uint16Array(h.idx),1)),u.computeBoundingSphere(),u.boundingSphere.radius+=1,u})}var Hn=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Vn=i=>[i>>16,i>>8&255,i&255],ln=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),ur=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},ve=i=>{let t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},hi=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]];var ee=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],Fi=class{constructor(t,e){this.n=t,this.pos=[],this.nor=[],this.col=[],this.sway=[],this.uvm=[],this.idx=[],this.r=Hn(e)}v(t,e,n,s=0,r=[0,0,0]){return this.pos.push(...t),this.nor.push(e[0]*127,e[1]*127,e[2]*127,0),this.col.push(...n.map(o=>Math.min(255,Math.max(0,o))),0),this.sway.push(s),this.uvm.push(...r,0),this.pos.length/3-1}limb(t,e,n,s,{n:r=8,ridge:o=0,flare:a=0,sway:c=0,layer:l=7}={}){let h=t.length-1,u=[],d=0;for(let f=0;f<=h;f++){f&&(d+=Math.hypot(...ee(t[f],t[f-1],-1)));let g=ve(ee(t[Math.min(h,f+1)],t[Math.max(0,f-1)],-1)),v=ve(hi(g,Math.abs(g[1])>.9?[1,0,0]:[0,1,0])),m=hi(g,v),p=f/h,S=(e+(n-e)*p)*(1+o*(f%2));u.push([]);for(let x=0;x<r;x++){let _=x/r*6.283,T=S*(1+a*Math.max(0,1-p*3)*(.5+.5*Math.cos(_*3))),A=ee(ee([0,0,0],v,Math.cos(_)),m,Math.sin(_)),R=(.62+.38*ur(0,.5,t[f][1]))*(1+o*1.6*(f%2))*(1-.3*ur(.55,1,p)*(c?0:1));u[f].push(this.v(ee(t[f],A,T),A,s.map(b=>b*R),c*p,[Math.round(d*256),Math.round((Math.cos(_)+.62*Math.sin(_))*S*256),l]))}}for(let f=0;f<h;f++)for(let g=0;g<r;g++){let v=u[f][g],m=u[f][(g+1)%r],p=u[f+1][g],S=u[f+1][(g+1)%r];this.idx.push(v,m,p,m,S,p)}return this}ball(t,e,n,s=1,r=0,o=0,a=7,c=0){let l=Math.max(3,a-2),h=[];for(let u=0;u<=l;u++){h.push([]);for(let d=0;d<a;d++){let f=u/l*Math.PI,g=(d+u%2*.5)/a*6.283,v=[Math.sin(f)*Math.cos(g),Math.cos(f),Math.sin(f)*Math.sin(g)],m=e*(1+o*(this.r()-.5));h[u].push(this.v([t[0]+v[0]*m,t[1]+v[1]*m*s,t[2]+v[2]*m],v,n.map(p=>p*(.78+.3*v[1])),r,[0,0,c]))}}for(let u=0;u<l;u++)for(let d=0;d<a;d++){let f=(d+1)%a,g=h[u][d],v=h[u][f],m=h[u+1][d],p=h[u+1][f];u%2?this.idx.push(g,v,p,g,p,m):this.idx.push(g,v,m,v,p,m)}return this}leaf(t,e,n,s,r,o,a,c,l=.78,h=.22){let u=ve(hi(e,n)),d=hi(u,e),f=R=>ve(ee(n.map(b=>b*l),ee(d,u,R),1-l+.12)),g=(R,b,M)=>ee(ee(ee(t,e,s*R),u,r*b),d,r*M),v=ln(o,a,.5),m=this.v(t,f(0),o,c),p=this.v(g(.3,-.46,h),f(.9),ln(o,a,.45),c),S=this.v(g(.68,-.4,h*.7),f(.9),ln(o,a,.95),c),x=this.v(g(1,0,-.12),f(0),a,c*1.15),_=this.v(g(.68,.4,h*.7),f(-.9),ln(o,a,.78),c),T=this.v(g(.3,.46,h),f(-.9),ln(o,a,.3),c),A=this.v(g(.5,0,0),f(0),v.map(R=>R*.93),c);return this.leaves||=[],this.leaves.push(A,m,p,A,p,S,A,S,x,A,x,_,A,_,T,A,T,m),this}crown(t,e,{size:n=.25,dens:s=1,y0:r,y1:o,flowers:a,wid:c=.66,squash:l=.76,core:h=.8,down:u=1.42}={}){let[d,f,g,v]=e.map(Vn),m=this.r;r??=Math.min(...t.map(p=>p[1]-p[3]*.7)),o??=Math.max(...t.map(p=>p[1]+p[3]*.7));for(let[p,S,x,_]of t)this.ball([p,S-_*.06,x],_*h,ln(d,f,.45).map(T=>T*.92),l*.94,.2+S*.08,.16,7,8);for(let[p,[S,x,_,T]]of t.entries()){let A=Math.round(T*T*11/(n*n)*.86*s);for(let R=0;R<A;R++){let b=1-Math.pow((R+m()*.9)/A,.9)*u,M=R*2.39996+m()*.5,y=Math.sqrt(Math.max(0,1-b*b)),C=ve([y*Math.cos(M),b/l*.92,y*Math.sin(M)]),D=[S+y*Math.cos(M)*T,x+b*T*l,_+y*Math.sin(M)*T],L=0,F=0;for(let[tt,[Ct,Ut,Pt,Xt]]of t.entries()){if(tt===p)continue;let J=Math.hypot(D[0]-Ct,(D[1]-Ut)/l,D[2]-Pt)/Xt;if(J<.86){L=1;break}F=Math.max(F,ur(1.45,.86,J)*(Ut>x-.1?1:.45))}if(L)continue;let W=(m()-.5)*1.5,V=b>.93?ve([Math.cos(M+W),.1,Math.sin(M+W)]):ve(ee([0,-1,0],C,C[1])),X=hi(C,V),z=ve(ee(V,X,Math.tan(W*.55))),et=.3+m()*.38,at=ve(ee(z.map(tt=>tt*Math.cos(et)),C,Math.sin(et))),ht=ur(-.55,.95,b)*.58+ur(r,o,D[1])*.42,Rt=(1-.4*F)*(.8+.28*ht),$t=m(),$=ln(d,f,.35+ht*.65).map(tt=>tt*Rt*.92),it=ln(ln(f,g,ur(.25,.85,ht)*(.65+.5*$t)),v,$t>.86?.55*ht:0).map(tt=>tt*Rt*1.1),_t=n*(.82+m()*.42);this.leaf(ee(D,at,-_t*.42),at,C,_t,_t*c,$,it,.22+D[1]*.09),a&&b>-.25&&m()<a.p&&this.bloom(ee(D,C,n*.22),C,a.s*(.8+m()*.4),Vn(a.c[Math.floor(m()*a.c.length)]).map(tt=>tt*(.82+.2*ht)*(1-.3*F)),.22+D[1]*.09)}}return this}bloom(t,e,n,s,r){let o=ve(hi(e,[.3,.2,1])),a=hi(e,o),c=this.r()*6,l=this.v(ee(t,e,n*.02),e,[250,205,70],r);this.leaves||=[];for(let u=0;u<5;u++){let d=(S,x,_)=>ee(ee(ee(t,o,Math.cos(S)*n*x),a,Math.sin(S)*n*x),e,n*_),f=c+u*1.2566,g=this.v(d(f-.52,.72,.2),e,s,r),v=this.v(d(f,1.05,.12),e,s.map(S=>S*1.05),r),m=this.v(d(f+.52,.72,.2),e,s.map(S=>S*.9),r),p=this.v(d(f,.22,.02),e,s.map(S=>S*.72),r);this.leaves.push(p,g,v,p,v,m)}let h=[0,1,2,3,4].map(u=>this.v(ee(ee(ee(t,o,Math.cos(u*1.2566)*n*.28),a,Math.sin(u*1.2566)*n*.28),e,n*.16),e,[246,178,48],r));this.pos[l*3]+=e[0]*n*.2,this.pos[l*3+1]+=e[1]*n*.2,this.pos[l*3+2]+=e[2]*n*.2;for(let u=0;u<5;u++)this.leaves.push(l,h[u],h[(u+1)%5]);for(let u=0;u<9;u++)this.leaves.push(l);return this}done(t={}){let e=this.leaves||[],n=e.length/18|0;if(this.solidI=this.idx.length,this.shuffle!==!1&&n){let a=Array.from({length:n},(c,l)=>l);for(let c=n-1;c>0;c--){let l=Math.floor(this.r()*(c+1));[a[c],a[l]]=[a[l],a[c]]}for(let c of a)for(let l=0;l<18;l++)this.idx.push(e[c*18+l]);for(let c=n*18;c<e.length;c++)this.idx.push(e[c])}else this.idx.push(...e);let s=[9,9,9],r=[-9,-9,-9];this.pos.forEach((a,c)=>{s[c%3]=Math.min(s[c%3],a),r[c%3]=Math.max(r[c%3],a)});let o=this.pos.length/3;return Se.set(this.n,{n:this.n,v:o,i:this.idx.length,solidI:this.solidI,lo:s,hi:r,pos:new Float32Array(this.pos),nor:Int8Array.from(this.nor),col:Uint8Array.from(this.col),sway:new Float32Array(this.sway),idx:o>65535?new Uint32Array(this.idx):new Uint16Array(this.idx),uvm:new Int16Array(this.uvm),...t}),this}},Ba=[122,84,56],kh=[2912312,5810234,10016328,13955180],Na=[4160044,8042552,12378190,15529084],ps=[2912848,5219928,8834142,12380276],gy=[12606090,15765432,16762586,16774390];function fs(i,t,{h:e=1.25,R:n=.62,k:s=6,pal:r=kh,spread:o=.62,size:a,flowers:c,fruit:l,wid:h,lean:u=.1,top:d=.62,low:f=1}){let g=new Fi(i,t),v=g.r,m=v()*6,p=Math.cos(m)*u,S=Math.sin(m)*u;g.limb([[0,-.1,0],[p*.1,.1,S*.1],[p*.5,e*.4,S*.5],[p,e*.8,S],[p*1.2,e*1.25,S*1.2]],.235,.12,Ba,{n:9,flare:.55});for(let _=0;_<5;_++){let T=m+_*1.257+v()*.4,A=.34+v()*.16;g.limb([[Math.cos(T)*.08,.22,Math.sin(T)*.08],[Math.cos(T)*A*.62,.07,Math.sin(T)*A*.62],[Math.cos(T)*A,-.05,Math.sin(T)*A]],.1,.035,Ba,{n:6})}let x=[[p*1.3,e+d,S*1.3,n*1.12]];for(let _=0;_<s;_++){let T=m+_/s*6.283+(v()-.5)*.5,A=o*(.85+v()*.35),R=e+(_%2?.08:.3)+(v()-.5)*.14,b=n*(.72+v()*.28);x.push([p+Math.cos(T)*A,R*f,S+Math.sin(T)*A,b]),_%2&&g.limb([[p*.7,e*.62,S*.7],[p+Math.cos(T)*A*.5,e*.86,S+Math.sin(T)*A*.5],[p+Math.cos(T)*A*.8,R,S+Math.sin(T)*A*.8]],.085,.04,Ba,{n:6})}if(g.crown(x,r,{size:a||.25,flowers:c,wid:h}),l)for(let _=0;_<l.n;_++){let T=x[1+_%(x.length-1)],A=Math.atan2(T[2]-S,T[0]-p)+(v()-.5)*1.5,R=(v()-.65)*.8,b=T[3]*1.02*Math.sqrt(1-R*R);g.ball([T[0]+Math.cos(A)*b,T[1]+R*T[3]*.76,T[2]+Math.sin(A)*b],.095,Vn(l.c),.95,.3,0,7)}return g.done()}function Bh(i,t,e,n){let s=new Fi(i,t),r=s.r;s.limb([[0,-.1,0],[0,.12,0],[.02,.7,0],[0,e*.7,0]],.17,.06,Ba,{n:8,flare:.5});let o=6;for(let a=0;a<o;a++){let c=a/(o-1),l=.62+(e-.85)*Math.pow(c,.92),h=n*(1-c*.8),u=Math.round(15-7*c),[d,f,g,v]=ps.map(Vn);s.ball([0,l+.1,0],h*.56,d.map(m=>m*.95),.9,.2,.1,7);for(let m=0;m<2;m++)for(let p=0;p<u;p++){let S=(p+m*.5+r()*.3)/u*6.283,x=[Math.cos(S),0,Math.sin(S)],_=m?-.34:-.62,T=ve([x[0],_+r()*.14,x[2]]),A=h*(m?.66:.84)*(.88+r()*.26),R=(m?1:.74)*(.76+.3*c)*(.9+r()*.2),b=[x[0]*h*.2,l+(m?.26:.1)*(1.1-c*.5),x[2]*h*.2];s.leaf(b,T,ve([x[0]*.8,.75,x[2]*.8]),A,A*.52+.04,f.map(M=>M*R*.8),ln(g,v,r()*.5).map(M=>M*R),.15+l*.1,.62,-.2)}}for(let a=0;a<6;a++){let c=a*1.05;s.leaf([0,e-.28,0],ve([Math.cos(c)*.42,1,Math.sin(c)*.42]),ve([Math.cos(c),.4,Math.sin(c)]),.34,.13,Vn(ps[1]),Vn(ps[3]),.4)}return s.done()}function zh(i,t,e,n,s=10){let r=new Fi(i,t),o=r.r,a=[],c=15;r.shuffle=!1;for(let h=0;h<=c;h++){let u=h/c;a.push([n*u*u,-.08+(e+.08)*u,.1*Math.sin(u*3)])}r.limb(a,.175,.105,[176,134,92],{n:8,ridge:.15,flare:.3});let l=a[c];for(let h=0;h<5;h++){let u=h*1.257+.4;r.ball([l[0]+Math.cos(u)*.15,l[1]-.06-.05*(h%2),l[2]+Math.sin(u)*.15],.105,h%2?[128,84,48]:[150,168,72],1.12,.1,0,7)}for(let h=0;h<s;h++){let u=h/s*6.283+(o()-.5)*.35,d=h%3===0?.95:h%3===1?.55:.22,f=1.18+o()*.22,g=[Math.cos(u),0,Math.sin(u)],v=13,m=S=>{let x=f*S*(1-.16*S*S*(1.3-d));return[l[0]+g[0]*x,l[1]+.06+d*.62*S-(1.12-d*.22)*S*S*.86,l[2]+g[2]*x]},p=h%3===0?1.06:h%3===1?.94:.78;r.limb([0,.25,.5,.75,1].map(m),.032,.008,[150,170,76].map(S=>S*p),{n:4,sway:.7,layer:0});for(let S=1;S<=v;S++){let x=S/v,_=m(x),T=ve(ee(m(Math.min(1.02,x+.05)),m(x-.05),-1)),A=ve(hi(T,[0,1,0])),R=hi(A,T),b=Math.sin(Math.min(1,x*.92+.16)*Math.PI)**.7*.4+.06;for(let M of[-1,1]){let y=ve(ee(ee(ee([0,0,0],A,M),T,.55+x*.9),R,-.32-o()*.16)),C=p*(.9+o()*.18);r.leaf(_,y,ve(ee(R,A,M*.28)),b*(.9+o()*.2),.088,Vn(4889662).map(D=>D*C*.95),ln(Vn(9622090),Vn(14478448),x*.5*o()+.1).map(D=>D*C),.7*x+.08,.7,.1)}}}return r.done()}function Fa(i,t,e,n,s,r=.19){return new Fi(i,t).crown(e,n,{size:r,flowers:s,y0:-.1,squash:.84}).done()}var Uf=(i,t,e,n,s)=>new Fi(i,t).crown(e,n,s).done();function xy(i,t){let e=new Fi(i,t),n=e.r,[s,r,o,a]=ps.map(Vn),c=.62,l=.5,h=.21;e.ball([0,.22,0],.2,s.map(u=>u*.7),1,0,0,5),e.ball([-.34,.22,0],.24,s.map(u=>u*.62),1,0,0,6),e.ball([.34,.22,0],.24,s.map(u=>u*.62),1,0,0,6),e.ball([0,.22,0],.24,s.map(u=>u*.62),1,0,0,6);for(let u=0;u<330;u++){let d=n(),f=n()*2-1,g=n(),v=d<.42,m=d>.84,p=n()<.5?-1:1,S=v?[0,1,0]:m?[p,.15,0]:[0,.15,p],x=v?[f*c,l,(g*2-1)*h]:m?[p*c,g*l,f*h]:[f*c,g*l,p*h],_=Math.max(Math.abs(x[0])/c,0)**8*.3,T=ve(v?[n()-.5,.1,n()-.5]:[(n()-.5)*.9,-1,0]),A=ve(ee(T,S,.42)),R=v?1:g*.6,b=.62+.42*R;e.leaf(ee(x,A,-.06),A,ve(ee(S,[x[0]/c*.5,.3,x[2]/h*.5],.5)),.15+n()*.04,.105,ln(s,r,.3+R*.6).map(M=>M*b*.8),ln(r,o,R*(.4+n()*.6)).map(M=>M*b*(1+_)),.03)}return e.done()}function Ff(){if(Se.has("treeA1"))return;let i=(t,e,n=.075)=>({c:t,p:e,s:n});fs("treeA1",3,{h:1.6,R:.66,k:6}),fs("treeA2",14,{h:1.9,R:.6,k:7,spread:.6,top:.78,pal:Na,lean:.22}),fs("treeA3",27,{h:1.35,R:.56,k:5,spread:.5,top:.48,pal:ps,size:.23}),fs("treeA4",31,{h:1.65,R:.74,k:8,spread:.84,top:.6,lean:.16,size:.28}),Bh("treeB1",5,2.9,.84),Bh("treeB2",6,2.25,.74),Bh("treeB3",7,3.5,.92),fs("treeC",40,{h:1.2,R:.52,k:6,spread:.52,top:.46,pal:Na,size:.22,fruit:{n:13,c:15221039}}),fs("blossom1",50,{h:1.45,R:.58,k:6,spread:.6,top:.52,pal:gy,size:.19,wid:.86,lean:.26,flowers:i([16770028,16761560,16777215],.2,.085)}),fs("blossom2",57,{h:1.15,R:.48,k:5,spread:.5,top:.4,pal:[10902686,14457050,16174064,16773372],size:.18,wid:.86,lean:.2,flowers:i([16638975,15972590],.18,.08)}),zh("palm1",60,1.95,.62),zh("palm2",61,1.55,.3,9),zh("palm3",62,2.35,.95,11),Fa("bush1",70,[[0,.2,0,.4],[-.34,.13,.05,.28],[.33,.14,.03,.3]],kh),Fa("bush2",71,[[0,.19,0,.36],[.26,.13,.12,.26],[-.2,.12,-.14,.25]],ps,i([16752576,16765920],.3,.085)),Fa("bush3",72,[[0,.17,0,.32],[-.27,.12,.08,.24]],Na,i([16777215,16773828],.28,.08)),Fa("bush4",73,[[0,.2,0,.37],[.3,.15,-.04,.27],[-.25,.14,.1,.26]],ps,i([8825087,12175615,15000831],.42,.07)),xy("hedge",80),Uf("bigcrown",90,[[0,4.55,-.2,1.45],[-1.45,3.85,.1,1.18],[1.5,3.95,0,1.22],[-.75,3.75,1.05,.98],[.85,3.8,1,1.02],[.05,3.9,-1.35,1.15],[-2.25,3.35,-.35,.78],[2.3,3.45,-.3,.8],[-1.3,4.5,-.7,.85],[1.2,4.75,.4,.82],[-.2,4.7,.9,.8]],kh,{size:.31,dens:1.35,down:1.78,flowers:i([16774876,16771496],.05,.1)}),Uf("housecrown",91,[[-.95,3,-.55,.82],[.85,3.2,-.62,.9],[0,3.85,-.45,.92],[-1.25,2.45,-.35,.52],[1.35,2.7,-.2,.55],[-.5,3.6,.15,.52],[.62,3.65,.1,.5]],Na,{size:.27,dens:1.2,down:1.7})}var Of={treeA:["treeA1","treeA2","treeA3","treeA4"],treeB:["treeB1","treeB2","treeB3"],blossom:["blossom1","blossom2"],palm:["palm1","palm2","palm3"],bush:["bush1","bush2","bush3","bush4"]},vy,_y,Bf="hdW.y += sin(uTime * 3.1 + dot(hdW, vec3(5., 3., 4.))) * .014 * sway;",Vh=()=>vy||=Bn({key:"leaf",leaf:!0,grain:!1,wind:Bf,params:{side:2}}),Hh=()=>_y||=Bn({key:"leaf",leaf:!0,fade:!0,grain:!1,wind:Bf,params:{side:2}}),yy=new Jt,io=new cn,My=new Ki,Oa=new U,Nf=new U,za=class{constructor(t,e,n,s){let r=lr(t),o=Se.get(t);this.p=o,this.h=o.hi[1],this.list=e.map(c=>{let l=c.s||1;return{m:_f(c),c:new U(c.x,(c.y||0)+this.h*l*.5,c.z),r:this.h*l*.5+1.1,R:(o.hi[0]-o.lo[0])*.5*l,y:(c.y||0)+this.h*l*.66,tone:s?.(c)}});let a=c=>{let l=new Ys(r,c,e.length);return l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,l.count=0,l.setColorAt(0,new It(1,1,1)),n.add(l),l};this.m=a(Vh()),this.v=a(Hh()),this.v.castShadow=!1,this.sig="",this.all()}put(t,e){e.forEach((n,s)=>{t.setMatrixAt(s,n.m),t.setColorAt(s,n.tone||Sy)}),t.count=e.length,t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0,t.visible=e.length>0}all(){this.put(this.m,this.list),this.put(this.v,this.list.slice(0,1)),this.sig="all"}cull(t,e,n,s){let r="",o=[],a=[];this.list.forEach((c,l)=>{if(io.center.copy(c.c),io.center.y+=e(c.c.x,c.c.z),io.radius=c.r,!t.intersectsSphere(io))return;let h=0;if(s){Oa.copy(s).sub(n);let u=Nf.copy(io.center).setY(c.y+e(c.c.x,c.c.z)).sub(n).dot(Oa)/Oa.lengthSq();h=u<1&&u>0&&Nf.addScaledVector(Oa,-u).length()<c.R+.9}(h?a:o).push(c),r+=(h?"!":"")+l+","}),r!==this.sig&&(this.sig=r,this.put(this.m,o),this.put(this.v,a))}low(t){let e=this.m.geometry,n=this.p;e.setDrawRange(0,t>=1?1/0:n.solidI+Math.floor((n.i-n.solidI)*t/18)*18)}},Sy=new It(1,1,1),zf=i=>My.setFromProjectionMatrix(yy.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)),by,Gh=()=>by||=new re({uniforms:Bt,side:2,vertexShader:`#include <common>
${Ve}
attribute vec4 at; attribute vec2 k; uniform sampler2D uNoise, uMap; uniform vec2 uMapRect; uniform vec3 uHero, uSun, uSunC, uSkyC, uGrdC; uniform float uNight, uIsle; uniform mat4 uShadeMat; uniform highp sampler2DShadow uShade; varying vec3 vC; ${Ih}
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
}`});function kf(i,t){let e=[],n=[],s=[],r=Hn(4);for(let d=0;d<7;d++){let f=d*2.4+r(),g=.035+r()*.05,v=.13+r()*.09,m=.021+r()*.008,p=.06+r()*.07,S=Math.cos(f)*g,x=Math.sin(f)*g,_=Math.cos(f+1.57+(r()-.5))*m,T=Math.sin(f+1.57+(r()-.5))*m,A=e.length/3;e.push(S-_,-.02,x-T,S+_,-.02,x+T,S+Math.cos(f)*p*.35+_*.8,v*.55,x+Math.sin(f)*p*.35+T*.8,S+Math.cos(f)*p,v,x+Math.sin(f)*p);let R=r();n.push(0,R,0,R,.55,R,1,R),s.push(A,A+1,A+2,A,A+2,A+3)}let o=Gh(),a=new Map,c=new Wt(new Float32Array(e),3),l=new Wt(new Float32Array(n),2),h=new Wt(new Uint16Array(s),1),u=[];for(let d of i){let f=`${Math.floor(d[0]/9)},${Math.floor(d[2]/9)}`;(a.get(f)||a.set(f,[]).get(f)).push(d)}for(let d of a.values()){let f=new Js;f.setAttribute("position",c),f.setAttribute("k",l),f.setIndex(h),f.setAttribute("at",new si(new Float32Array(d.flat()),4)),f.instanceCount=d.length;let g=0,v=0,m=0;for(let S of d)g+=S[0],v+=S[1],m+=S[2];f.boundingSphere=new cn(new U(g/d.length,v/d.length,m/d.length),9);let p=new Ot(f,o);p.full=d.length,t.add(p),u.push(p)}return u}function wy(i,t,e,{add:n=!1,seg:s=1,order:r=3}={}){let o=new Js,a=new De(1,1,s,1);o.index=a.index,o.setAttribute("position",a.attributes.position),o.setAttribute("uv",a.attributes.uv),o.setAttribute("at",new si(new Float32Array(i.flatMap(l=>l.slice(0,4))),4)),o.setAttribute("kk",new si(new Float32Array(i.flatMap(l=>[l[4]||0,l[5]||0,l[6]||0,l[7]||0])),4)),o.instanceCount=i.length,o.boundingSphere=new cn(new U,80);let c=new Ot(o,new re({uniforms:Bt,transparent:!0,depthWrite:!1,side:dn,blending:n?Ji:Si,vertexShader:`${Ve}
uniform float uNight; attribute vec4 at, kk; varying vec2 q; varying vec4 vK; varying float vS, vA;
    vec3 face(vec3 c, vec2 s){ vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), u = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]); return c + r * s.x + u * s.y; }
    void main(){ q = uv * 2. - 1.; vK = kk; vS = at.w; vA = 1.; float t = uTime; vec3 P; ${t} vW = P; gl_Position = projectionMatrix * viewMatrix * vec4(hdBend(P), 1.); }`,fragmentShader:`#include <common>
${Ye}
varying vec2 q; varying vec4 vK; varying float vS, vA; void main(){ vec4 col; float t = uTime; ${e} if (col.a < .004) discard; gl_FragColor = vec4(${n?"col.rgb":"hdFog(col.rgb)"}, col.a);
#include <colorspace_fragment>
}`}));return c.renderOrder=r,c.frustumCulled=!1,c.full=i.length,c}var Wh=i=>`${i} * mix(vec3(1.), vec3(.34, .40, .62), uNight) + ${i} * hdLamp(vW.xz, vW.y)`;function Vf(i,t,e){let n=Hn(31),s=i.scene,r=b=>t.filter(M=>M.n===b),o={swarms:[]},a=Fn(),c=(b,...M)=>{if(!b.length)return null;let y=wy(b,...M);return s.add(y),o.swarms.push(y),y},l=(b,M,y=0)=>{let C=[];for(let D=0;D<b*60&&C.length<b;D++){let L=(n()-.5)*52,F=(n()-.5)*40;M(L,F)&&C.push([L,He(L,F)+y,F,n()])}return C},h=t.filter(b=>/^(flower|bed|lavbed|cart|tulip)/.test(b.n)),u=[];for(let b=0;b<34;b++){let M=h[Math.floor(n()*h.length)];u.push([M.x,M.y+.55,M.z,n(),Math.floor(n()*4)])}a||c(u,`float s = at.w * 60., T = t * (.55 + at.w * .3) + s; vec3 c = at.xyz + vec3(sin(T) * .9 + sin(T * 2.3) * .35, .22 * sin(T * 1.7) + .12 * sin(t * 5. + s), cos(T * .8) * .7 + sin(T * 1.9) * .3); vec2 d = normalize(vec2(cos(T) * .9 + cos(T * 2.3) * .8, -sin(T * .8) * .56 + cos(T * 1.9) * .57) + .001);
    float f = .25 + abs(sin(t * 9. + s * 3.)) * 1.05, w = abs(position.x) * .30; vec2 side = vec2(-d.y, d.x); vec3 up = vec3(0., 1., 0.); P = c + vec3(side.x, 0., side.y) * sign(position.x) * w * cos(f) + up * w * sin(f) + vec3(d.x, 0., d.y) * position.y * .24; vA = 1. - uNight;`,`vec2 p = vec2(abs(q.x), q.y); float a = length((p - vec2(.50, .34)) / vec2(.50, .56)), b = length((p - vec2(.36, -.42)) / vec2(.36, .46)), e = min(a, b); vec3 c = vK.x < .5 ? vec3(1., .72, .12) : vK.x < 1.5 ? vec3(1., .96, .88) : vK.x < 2.5 ? vec3(.36, .62, 1.) : vec3(1., .46, .52); c = pow(c, vec3(2.2)); c = mix(c, c * .22, smoothstep(.72, .95, e)); c = mix(c, vec3(.03, .02, .02), step(p.x, .07)); col = vec4(${Wh("c")}, step(e, 1.) * step(.02, vA));`,{seg:2}),c(l(170,(b,M)=>Li(b,M)>1&&cr(b,M)>.5&&n()<.6,.3),"float s = at.w * 90.; vec3 c = at.xyz + vec3(sin(t * .31 + s) * .8, .35 + .3 * sin(t * .47 + s * 2.), cos(t * .27 + s * 1.7) * .8); vA = uNight * smoothstep(.1, .9, sin(t * (.9 + at.w) + s)); P = face(c, position.xy * .46 * step(.01, vA));","float d = length(q); col = vec4(vec3(.72, 1., .30) * (exp(-d * d * 60.) * 1.6 + exp(-d * 5.) * .42 * smoothstep(1., .6, d)) * vA, 1.);",{add:!0});let d=[];for(let b of t){let M=(y,C,D,L,F=1)=>{let W=e(b,y,C,D);d.push([W.x,W.y,W.z,n(),L,F])};if(b.n==="lamp"&&M(0,1.63,0,2.7,.75),b.n==="campfire"&&M(0,.5,0,4.6,.8),b.n==="pier"&&M(.56,1.12,5.2,1.7,.7),b.n==="lights")for(let y=0;y<6;y++){let C=(y+.5)/6;M((C-.5)*4,1.92-.5*Math.sin(C*3.14),0,1.1,.5)}if(b.n==="bigtree")for(let y=0;y<9;y++){let C=y*.7,D=1.1+y%3*.55;M(D*Math.cos(C),2.65,D*Math.sin(C),1.35,.42)}if(b.id){let y=i.doorOf(b.id);d.push([y.x-Math.sin(b.r)*.55,b.y+.95,y.z-Math.cos(b.r)*.55,n(),3.4,.42])}}c(d,"vA = uNight * kk.y; P = face(at.xyz, position.xy * kk.x); P += normalize(cameraPosition - P) * .45;","float d = length(q); col = vec4(vec3(1., .56, .20) * (exp(-d * d * 6.) * .30 + exp(-d * d * 70.) * .42) * smoothstep(1., .5, d) * vA, 1.);",{add:!0,order:5}).all=!0;let f=[],g=[];for(let b of r("blossom")){let M=b.s||1;for(let y=0;y<8;y++){let C=n()*6.28,D=Math.sqrt(n())*1.1*M;f.push([b.x+Math.cos(C)*D,b.y,b.z+Math.sin(C)*D,n(),1.9*M])}for(let y=0;y<44;y++){let C=n()*6.28,D=Math.sqrt(n())*1.75*M,L=b.x+Math.cos(C)*D,F=b.z+Math.sin(C)*D;g.push([L,Math.max(He(L,F)+.055,kn+.02),F,n(),n()*6.28])}}let v=`float e = length(vec2(q.x * (1.25 - .35 * q.y), q.y)); vec3 c = mix(vec3(.98, .52, .66), vec3(1., .86, .90), .5 + .5 * q.y) * (.86 + .2 * vS); col = vec4(${Wh("c")} , step(e, .92));`;c(g,"float c = cos(kk.x), s = sin(kk.x); vec2 d = position.xy * vec2(.085, .115) * (.8 + .5 * at.w); P = at.xyz + vec3(d.x * c - d.y * s, .012 * at.w, d.x * s + d.y * c);",v,{order:1}),a||c(f,"float k = fract(t * .085 * (.8 + at.w * .5) + at.w * 7.), s = at.w * 50.; vec3 c = at.xyz + vec3(k * 1.3 + sin(t * 1.3 + s) * .22, kk.x * (1. - k) + .05, sin(t * 1.1 + s * 2.) * .22 + k * .3); float a = t * 2.2 + s, b = t * 1.7 + s; vec2 d = position.xy * vec2(.10, .13) * smoothstep(0., .06, k) * smoothstep(1., .95, k); P = c + vec3(cos(a) * d.x, sin(a) * d.x + sin(b) * d.y, cos(b) * d.y);",v,{order:2});let m=[];for(let b of r("fountain")){let M=e(b,0,1.2,0);for(let y=0;y<90;y++)m.push([M.x,M.y,M.z,n(),y*2.39996,y%3?.34:.62,b.s||1])}c(m,"float k = fract(t * (.9 + at.w * .25) + at.w * 13.), R = kk.y * kk.z; P = at.xyz + vec3(cos(kk.x) * R * k, (.95 * k - (kk.y > .5 ? 1.85 : 1.35) * k * k) * kk.z, sin(kk.x) * R * k); vA = smoothstep(0., .1, k) * smoothstep(1., .8, k); P = face(P, position.xy * vec2(.055, .085) * (1.2 - k * .4));",`float e = length(q); vec3 c = vec3(.86, .97, 1.); col = vec4(${Wh("c")}, smoothstep(1., .5, e) * .85 * vA);`,{order:4});let p=[],S="float n = texture2D(uNoise, q * .13 + vS * 7. + t * .012).r, e = length(q) + (n - .5) * .75, a = smoothstep(1., .15, e) * vA; vec3 c = mix(vec3(.80, .84, .92), vec3(1., .985, .96), smoothstep(-.6, .5, q.y - q.x * .5 + (n - .5))); col = vec4(c * mix(vec3(1.), vec3(.20, .25, .44), uNight), a);";for(let b of t){let M=Se.get(b.n)?.smoke;if(M){let y=e(b,M[0],M[2],-M[1]);for(let C=0;C<7;C++)p.push([y.x,y.y,y.z,n(),C/7,.8+n()*.5])}}c(p,"float k = fract(t * .115 + kk.x), s = at.w * 40.; vec3 c = at.xyz + vec3(k * k * 1.5 + sin(t * .8 + k * 6. + s) * .08 * k, k * 2.3 - .05, -k * .3); vA = smoothstep(0., .10, k) * smoothstep(1., .35, k) * .62; P = face(c, position.xy * (.30 + k * 1.05) * kk.y);",S,{order:4});let x=[];for(let b of r("falls"))for(let M=0;M<12;M++){let y=e(b,(n()-.5)*1.5,-.05,1.95+n()*.35);x.push([y.x,y.y,y.z,n(),M/12])}c(x,"float k = fract(t * .33 + kk.x), s = at.w * 40.; vA = smoothstep(0., .2, k) * smoothstep(1., .3, k) * .55; P = face(at.xyz + vec3(sin(s) * .35 * k, k * .55, k * .25), position.xy * (.45 + k * .75));",S,{order:4});for(let b of r("lighthouse")){let M=new la(.22,2.6,17,14,1,!0).rotateX(-Math.PI/2).translate(0,0,8.5),y=new re({uniforms:Bt,transparent:!0,depthWrite:!1,side:dn,blending:Ji,vertexShader:`${Ve}
varying float k; varying vec3 n; void main(){ k = position.z / 17.; n = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(hdBend(w.xyz), 1.); }`,fragmentShader:`#include <common>
${Ye}
varying float k; varying vec3 n; void main(){ float e = abs(dot(normalize(n), normalize(cameraPosition - vW))); gl_FragColor = vec4(vec3(1., .82, .46) * .20 * uNight * e * e * (1. - k) * (1. - k) * smoothstep(0., .03, k), 1.); }`}),C=new Le;C.position.copy(e(b,0,4.9,0));for(let D of[0,Math.PI]){let L=new Ot(M,y);L.rotation.y=D,L.renderOrder=6,C.add(L)}s.add(C),i.fx.push(D=>{C.visible=Bt.uNight.value>.03,a||(C.rotation.y+=D*.32)})}let _=Ri(),T=b=>{let M=new Le,y=An("gull",_),C=[1,-1].map(D=>{let L=An("wing",_);return L.position.set(D*.09,.05,.02),L.scale.x=D,M.add(L),L});return M.add(y),M.scale.setScalar(b),M.rotation.order="YXZ",s.add(M),{g:M,w:C}};if(!a)for(let[b,M,y,C,D]of[[-9,19,6,5.4,.3],[-9,19,6.6,6,.3],[21,13,6.5,5.8,-.26],[24,-10,5.5,7.6,.28],[-24,6,6,6.2,-.27]]){let L=T(1.15),F=n()*6;i.fx.push((W,V)=>{let X=V*D+F+(y>6.3?.5:0),z=y+Math.sin(V*.37+F)*1.4,et=Math.sin(V*.5+F)>-.2?Math.sin(V*7+F)*.5:.12;L.g.position.set(b+Math.cos(X)*z,C+Math.sin(V*.6+F)*.5,M+Math.sin(X)*z),L.g.rotation.set(0,-X+(D>0?0:Math.PI),D>0?-.35:.35),L.w[0].rotation.z=et,L.w[1].rotation.z=-et})}for(let[b,M,y,C,D]of[["pier",-.86,.57,3.6,2.2],["lighthouse",1.2,.42,-.5,.6]])for(let L of r(b)){let F=T(1),W=e(L,M,y,C),V=n()*9;F.g.position.set(W.x,W.y+.1,W.z),F.w[0].rotation.set(0,1.42,.15),F.w[1].rotation.set(0,-1.42,-.15),F.w.forEach(X=>{X.scale.multiplyScalar(.62),X.position.set(X.position.x*.8,.06,.08)}),i.fx.push((X,z)=>{F.g.rotation.y=D+Math.round(Math.sin(z*.23+V)*1.2)*.5*(1-Math.exp(-((z*.23+V)%1.57)*9))})}let A=(b,M)=>{let y=en(b,M);return y>.35&&y<2.2&&Li(b,M)<-.1&&to(b,M)>.5},R=l(7,(b,M)=>M>1&&A(b,M)).map(([b,,M])=>{let y=An("crab",_);return s.add(y),{m:y,x:b,z:M,a:n()*6,wait:n()*3,v:0,tx:b,tz:M}});if(a?R.forEach(b=>b.m.position.set(b.x,He(b.x,b.z),b.z)):i.fx.push((b,M)=>{let y=i.hero;for(let C of R){let D=y?Math.hypot(y.x-C.x,y.z-C.z):9;if(C.wait-=b,D>22)continue;if(C.wait<0||D<1.7&&C.v<1){let X=D<1.7;for(let z=0;z<10;z++){let et=X?Math.atan2(C.z-y.z,C.x-y.x)+(Math.random()-.5)*2.2:Math.random()*6.28,at=X?1.8:.5+Math.random()*.9,ht=C.x+Math.cos(et)*at,Rt=C.z+Math.sin(et)*at;if(A(ht,Rt)){C.tx=ht,C.tz=Rt,C.v=X?2.6:.7;break}}C.wait=1.5+Math.random()*3.5}let L=C.tx-C.x,F=C.tz-C.z,W=Math.hypot(L,F),V=W>.03;if(V){let X=Math.min(W,C.v*b);C.x+=L/W*X,C.z+=F/W*X;let z=Math.atan2(-F,L);Math.cos(z)<0&&(z+=Math.PI),C.a+=Math.atan2(Math.sin(z-C.a),Math.cos(z-C.a))*Math.min(1,b*10)}else C.v=0;C.m.position.set(C.x,He(C.x,C.z)+(V?Math.abs(Math.sin(M*22))*.025:0),C.z),C.m.rotation.set(0,C.a,V?Math.sin(M*22)*.07:0)}}),!a){let b=An("fish",_),M=[0,1].map(()=>{let F=new Ot(new De(1,1).rotateX(-Math.PI/2),new re({uniforms:{...Bt,k:{value:1}},transparent:!0,depthWrite:!1,vertexShader:`${Ve}
varying vec2 q; void main(){ q = uv * 2. - 1.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(hdBend(w.xyz), 1.); }`,fragmentShader:`#include <common>
${Ye}
uniform float k; varying vec2 q; void main(){ float d = length(q), a = smoothstep(.16, .0, abs(d - k * .85)) + .6 * smoothstep(.10, .0, abs(d - k * .5)); gl_FragColor = vec4(mix(vec3(1.), vec3(.35, .5, .8), uNight), a * (1. - k) * .9); }`}));return F.visible=!1,F.renderOrder=2,s.add(F),F});b.visible=!1,b.rotation.order="YXZ",s.add(b);let y=-2,C=0,D=0,L=0;i.fx.push(F=>{if(y+=F/.95,M.forEach((W,V)=>{let X=(y-(V?.92:.04))/.9;W.visible=X>0&&X<1,W.material.uniforms.k.value=X;let z=.5+X*1;W.scale.set(z,1,z)}),y>=0&&y<=1){b.visible=!0;let W=(y-.5)*1.5;b.position.set(C+Math.sin(L)*W,kn-.25+1.15*4*y*(1-y),D+Math.cos(L)*W),b.rotation.set((y-.5)*2.4+Math.PI*0,L,Math.sin(y*9)*.15),b.rotation.y=L+Math.PI*0}else b.visible=!1;if(y>2.2){y=-1.5-Math.random()*3;let W=i.focus;for(let V=0;V<24;V++){let X=W[0].x+(Math.random()-.5)*20,z=W[2].x+(Math.random()-.5)*15;if(en(X,z)<-1.1&&en(X,z)>-5){C=X,D=z,L=Math.random()*6.28,M[0].position.set(C-Math.sin(L)*.7,kn+.03,D-Math.cos(L)*.7),M[1].position.set(C+Math.sin(L)*.7,kn+.03,D+Math.cos(L)*.7),y=-.4;break}}}})}return o.low=b=>{for(let M of o.swarms)M.geometry.instanceCount=M.all?M.full:Math.ceil(M.full*(b?1:.55))},Qe.level||o.low(0),o}function Hf(i,t){i.map?.depthTexture?.dispose(),i.map?.dispose();let e=new Qi(t,t,Un);e.compareFunction=Vr,e.minFilter=e.magFilter=_e,i.mapSize.set(t,t),i.map=new pn(t,t,{depthTexture:e}),i.camera.updateProjectionMatrix(),i.needsUpdate=!0,Bt.uShade.value=e}var Ay=(i,t,e)=>new U(i,t,e);function Ey(i){let t=Hn(20),e=[],n=i.map(r=>{let o=Se.get(r.n),a=r.s||1,c=o?o.box||[o.lo[0],o.hi[0],o.lo[2],o.hi[2]]:[0,.3,-.3,.3];return[r.x,r.z,ir.has(r.n)?.5:oi[r.n]?oi[r.n]*a+.15:Math.max(c[1],c[3],-c[2])*a*.92]}),s=ls.map(r=>[r.x+Math.sin(r.r)*2.6,r.z+Math.cos(r.r)*2.6,1.9]);for(let[r,o,[a,c],l,[h,u],d]of Eh){let f=[],g=ir.has(r);for(let v=0,m=0;m<o&&v<o*40;v++){let p=(t()-.5)*54,S=(t()-.5)*42,x=g&&r!=="shell"&&r!=="rockB"?Li(p,S)-.1:en(p,S);if(x<h||x>u||cr(p,S)<l||to(p,S)<.4)continue;let _=r.startsWith("tree")||r==="blossom";n.some(([T,A,R])=>Math.hypot(T-p,A-S)<R+(_?.75:g?.1:.4))||s.some(([T,A,R])=>Math.hypot(T-p,A-S)<R*(g?.5:1))||f.some(([T,A])=>Math.hypot(T-p,A-S)<d)||_&&S>4&&t()<.45||(f.push([p,S]),e.push({n:r,x:p,z:S,r:t()*6.28,s:a+(c-a)*t()}),m++,g||n.push([p,S,_?.9:.4]))}}for(let[r,o,a,c,l]of Th)for(let h=0;h<c;h++){let u=h*2.4+t(),d=a*Math.sqrt((h+t())/c),f=r+Math.cos(u)*d*1.25,g=o+Math.sin(u)*d*.9;Li(f,g)>1&&cr(f,g)>.1&&!n.some(([v,m,p])=>Math.hypot(v-f,m-g)<p+.1)&&e.push({n:t()<.12?"flowerW":l,x:f,z:g,r:t()*6.28,s:.85+.4*t()})}return e}function Ty(i,t){let e=[],n=t.filter(s=>s.id||oi[s.n]>.9).map(s=>[s.x,s.z,(oi[s.n]||1.5)*(s.s||1)]);for(let s=0;s<46e3;s++){let r=(i()-.5)*54,o=(i()-.5)*42,a=Li(r,o);if(a<.86||to(r,o)<.12)continue;let c=cr(r,o),l=Math.max(1-Math.abs(c-.1)/.16,1-Math.abs(a-1)/.16);(c<-.04?Pi(r,o)<0||i()>.1:i()>(l>0?1:.4))||n.some(([h,u,d])=>Math.abs(h-r)<d&&Math.abs(u-o)<d&&Math.hypot(h-r,u-o)<d)||e.push([r,He(r,o),o,i()])}return e}var qh={bigtree:"bigcrown",treehouse:"housecrown"};async function Cy(){let i=new Ei,t=new kr,e=new De(1,1),n=new Qi(1,1,Un),s=Qt.renderer;t.castShadow=!0,i.add(t,new Zs),n.compareFunction=Vr;let r=new Be,o=d=>{let f=new Ys(e,d,1);return f.setColorAt(0,Wf),f};i.add(new Ot(e,Ri()),new Ot(e,Ch()),o(Vh()),o(Hh()),new Ot(e,Ph()),new Ot(e,Lh()),new Ot(e,Gh()),new Ot(e,Xf()));let a=s.compileAsync(i,r),c=new Ei,l=new pn(1,1),h=d=>new Nr({depthPacking:dh,side:d});c.add(t.clone(),new Zs,new Ot(e,h(1)),new Ot(e,h(2)),o(h(2))),s.setRenderTarget(l);let u=s.compileAsync(c,r);s.setRenderTarget(null),await Promise.all([a,u]),l.dispose()}var Gf=class{constructor(){this.scene=new Ei,this.cam=new Be(24,1,.5,420),this.walkers=new Set,this.fx=[],this.doors={},this.view(),this.ray=new fa,this.nightWant=null,this.night=new ye(0,1.2)}async load(t){lf();let e=Cy(),n=Promise.all([xf(),hf()]);sf(),Ff();let s=[...ls,...Ah.map(([x,_,T,A=0,R=1])=>({n:x,x:_,z:T,r:A,s:R}))],r=[];for(let x of s)x.n==="lamp"&&r.push([x.x,x.z,2.5,1]),x.n==="campfire"&&r.push([x.x,x.z,3.4,1.3]),x.n==="lights"&&r.push([x.x,x.z,2.8,.7]),x.n==="bigtree"&&r.push([x.x,x.z,4,.8]),x.id&&r.push([x.x+Math.sin(x.r)*1.9,x.z+Math.cos(x.r)*1.9,2.4,.8]),x.n.startsWith("cottage")&&r.push([x.x,x.z+1.2,1.7,.6]);uf(r),await n,t?.(.5);let o=[...s,...Ey(s)],a=(x,_,T)=>[x.x+(_*Math.cos(x.r||0)+T*Math.sin(x.r||0))*(x.s||1),x.z+(-_*Math.sin(x.r||0)+T*Math.cos(x.r||0))*(x.s||1)],c=[];for(let x of o){let _=en(x.x,x.z),T=_<0;if(x.y=x.n==="lily"?kn+.02:x.n==="boat"&&T?kn+.02:x.n.startsWith("bridge")?-.03:x.n==="pier"?.02:He(x.x,x.z)-(x.id?.04:.01),x.n==="pier")for(let A of[-.2,1.7,3.6,5.2])for(let R of[-.85,.85])c.push([...a(x,R,A),.17]);if(_<.4&&x.n.startsWith("rock")&&c.push([x.x,x.z,(x.n==="rockA"?.5:.2)*(x.s||1)]),x.n==="boat"&&T)for(let A of[-.6,-.2,.2,.6])c.push([...a(x,A,0),.4-Math.abs(A)*.25])}for(let x of o)if(x.n==="falls")for(let _ of[-.45,0,.45])c.push([...a(x,_,2.05),.34]);df(c),this.all=o,Tf(o);let l=Ri(),h=new Set(["clover","tulip","reed","flowerY","flowerP","flowerW","shell","starfish","lily","rockB"]),u=new Set(["cafe","parasol"]),d=new Map,f=new Map,g=Hn(77);for(let x of o){let _=Of[x.n];if(_||x.n==="treeC"||x.n==="hedge"){let A=_?_[Math.floor(g()*_.length)]:x.n;(f.get(A)||f.set(A,[]).get(A)).push(x);continue}qh[x.n]&&f.set(qh[x.n],[...f.get(qh[x.n])||[],x]);let T=`${Math.floor(x.x/8)},${Math.floor(x.z/8)},${h.has(x.n)?1:u.has(x.n)?2:0}`;(d.get(T)||d.set(T,[]).get(T)).push(x)}this.world=new Le,this.scene.add(this.world);let v=(x,_,T)=>{let A=new Ot(x,_);return A.castShadow=T,A.receiveShadow=!0,A.matrixAutoUpdate=!1,this.world.add(A),A};this.lods=[];for(let[x,_]of d){let T=v(wf(_),x.endsWith("2")?Ch():l,!x.endsWith("1"));T.geometry.computeBoundingSphere(),T.geometry.boundingSphere.radius+=3;let A=T.geometry.index,R=Sf(_);this.lods.push(b=>T.geometry.setIndex(b?R:A))}let m=[];for(let x of Df(Hn(5),m))v(x,l,!1);this.crowds=[...f].map(([x,_])=>new za(x,_,this.world,()=>new It().setHSL(.5,0,.5).setRGB(.92+g()*.16,.94+g()*.12,.9+g()*.16))),this.grass=kf([...Ty(Hn(6),o),...m],this.world),this.shadeDue=!0,this.ground=pf(),this.sea=mf(),this.scene.add(this.ground,this.sea),this.sun=new kr(16773328,2.6),this.sun.position.set(-22,34,33),this.sun.castShadow=!0;let p=this.sun.shadow;p.camera.left=-36,p.camera.right=36,p.camera.top=30,p.camera.bottom=-30,p.camera.near=1,p.camera.far=110,Hf(p,Qe.level===0?2048:4096),p.bias=-6e-4,p.normalBias=.05,p.autoUpdate=!1,this.sky=new Zs(13627135,14206874,1.85),this.scene.add(this.sun,this.sun.target,this.sky);for(let x of ls){let _=Se.get(x.n).door,T=Math.cos(x.r),A=Math.sin(x.r),R=x.s||1,b=_[0]-_[3]/2,M=-_[1]+.012,y=An(x.n+".door",l);y.position.set(x.x+(b*T+M*A)*R,x.y+_[2]*R,x.z+(-b*A+M*T)*R),y.rotation.y=x.r,y.scale.setScalar(R),this.scene.add(y),this.doors[x.id]={m:y,r:x.r,a:new ye(0,9)}}this.fx.push(x=>{for(let _ in this.doors){let T=this.doors[_];T.m.rotation.y=T.r-T.a.step(x)}}),this.moving(o),this.quality(Qe.level),this.light(0);let S=new Ua("tom",0,0);this.scene.add(S.root),await Promise.all([e,Qt.renderer.compileAsync(this.scene,this.cam)]).catch(()=>{}),this.prime(),this.scene.remove(S.root),t?.(1)}prime(){let t=Qt.renderer,e=[];for(let n of["uMat","uMap","uNoise"])t.initTexture(Bt[n].value);this.camera(0),this.see(),this.scene.traverse(n=>{n.isMesh&&(e.push([n,n.frustumCulled,n.visible]),n.frustumCulled=!1,n.visible=!0)}),t.setViewport(0,0,1,1);for(let n of[!0,!1]){for(let s of this.lods)s(n);this.render(t)}for(let[n,s,r]of e)n.frustumCulled=s,n.visible=r;t.setViewport(0,0,Qt.w,Qt.h),this.afar=!1}moving(t){let e=o=>t.filter(a=>a.n===o),n=Ri(),s=(o,a,c,l)=>{let h=Math.cos(o.r||0),u=Math.sin(o.r||0),d=o.s||1;return Ay(o.x+(a*h+l*u)*d,o.y+c*d,o.z+(-a*u+l*h)*d)};for(let o of e("windmill")){let a=An("blades",n),c=new Le;c.position.copy(s(o,0,2.55,1.28)),c.rotation.y=o.r,c.scale.setScalar(o.s),c.add(a),this.scene.add(c),this.fx.push(l=>{a.rotation.z-=l*.55})}for(let o of e("greenhouse")){let a=new Ot(new De(2.2,1,1,14),Bn({key:"glass",tint:!1,grain:!1,params:{transparent:!0,opacity:.32,color:13235455,depthWrite:!1}})),c=a.geometry.attributes.position,l=a.geometry.attributes.normal;for(let h=0;h<c.count;h++){let u=(c.getY(h)+.5)*Math.PI;c.setXYZ(h,c.getX(h),.3+1.3*Math.sin(u)**.8,.72*Math.cos(u)),l.setXYZ(h,0,Math.sin(u),Math.cos(u))}a.position.set(o.x,o.y,o.z),a.rotation.y=o.r,a.renderOrder=3,this.scene.add(a)}for(let o of e("falls")){let a=new re({uniforms:Bt,vertexShader:`${Ve}
varying vec2 q; void main(){ q = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(hdBend(w.xyz), 1.); }`,fragmentShader:`#include <common>
${Ye}
varying vec2 q; void main(){ float x = q.x + (texture2D(uNoise, vec2(q.x * .5, q.y * .3 + uTime * .25)).r - .5) * .10, a = texture2D(uNoise, vec2(x * 1.15, q.y * .16 + uTime * .36)).r, b = texture2D(uNoise, vec2(x * 2.6 + .3, q.y * .22 + uTime * .58)).r, s = a * .5 + b * .5, e = abs(q.x - .5) * 2.;
        if (e > .86 + (b - .5) * .55 + .10 * q.y) discard; vec3 c = mix(vec3(.05, .43, .60), vec3(.34, .80, .88), smoothstep(.34, .50, s)); c = mix(c, vec3(.96, 1., 1.), smoothstep(.50, .62, s + .10 * smoothstep(.5, 1., e))); c = mix(c, vec3(.10, .55, .68), smoothstep(.80, .98, q.y) * .55); c = mix(c, vec3(1.), smoothstep(.30, .02, q.y + (s - .5) * .5)); c *= .86 + .2 * smoothstep(1., .2, e); c *= mix(vec3(1.), vec3(.12, .2, .42), uNight); gl_FragColor = vec4(hdFog(c), 1.);
#include <colorspace_fragment>
}`}),c=new De(1.25,1,6,16),l=c.attributes.position;for(let u=0;u<l.count;u++){let d=l.getY(u)+.5;l.setXYZ(u,l.getX(u)*(1.15-.2*d),d*2.35-.2,2-.95*Te(.55,1.05,d)-.22*(l.getX(u)*1.6)**2+.1)}let h=new Ot(c,a);h.position.copy(s(o,0,0,0)),h.rotation.y=o.r,h.scale.setScalar(o.s),this.scene.add(h)}for(let o of e("campfire"))this.scene.add(zy(s(o,0,.22,0),.62));this.life=Vf(this,t,s),bf("cloud",.16);let r=Hn(9);this.clouds=Array.from({length:34},(o,a)=>{let c=An("cloud",Xf());return c.position.set((r()-.5)*110,31+r()*22,(r()-.5)*74),c.scale.set(1.5+r()*1.5,1+r()*.7,1.3+r()),c.rotation.y=(r()-.5)*.9,c.renderOrder=6,this.scene.add(c),c}),this.fx.push(o=>{for(let a of this.clouds)a.position.x+=o*.35,a.position.x>62&&(a.position.x-=124),a.visible=this.camY>26&&qf.value>.01})}doorOf(t){let e=ls.find(c=>c.id===t),n=Se.get(e.n).door,s=e.s||1,r=-n[1]+.75,o=Math.cos(e.r),a=Math.sin(e.r);return{x:e.x+(n[0]*o+r*a)*s,z:e.z+(-n[0]*a+r*o)*s,r:e.r,b:e,top:Se.get(e.n).hi[1]*s,w:n[3]*s,h:n[4]*s,dx:e.x+(n[0]*o-n[1]*a)*s,dz:e.z+(-n[0]*a-n[1]*o)*s,y:e.y+n[2]*s}}quality(t){t&&Math.min(Qt.w,Qt.h)<600&&(t=1);let e=[.55,.8,1][t];this.leafK=e,this.grassK=[.42,.75,1][t],this.dens(),this.life?.low(t);let n=t?4096:2048,s=this.sun.shadow;s.mapSize.x!==n&&(Hf(s,n),this.shadeDue=!0)}dens(){let t=this.afar;for(let e of this.crowds)e.low(this.leafK*(t?.72:1));for(let e of this.grass)e.geometry.instanceCount=Math.ceil(e.full*this.grassK*(t?.5:1))}add(t){return this.walkers.add(t),this.scene.add(t.root),t}drop(t){this.walkers.delete(t),this.scene.remove(t.root)}view(){this.shot=null,this.shotK=0,this.toShot=0,this.from=null,this.mix=1,this.k0=0,this.over=0,this.dist=28,this.pose={},this.free={yaw:0},this.at=null,this.held=this.home=!1,this.focus=[new ye(sr[0],5),new ye(0,5),new ye(sr[1],5)],this.look=[new ye(ui[0],5),new ye(ui[1],5)],this.zoom=new ye(0,7)}lens(){let t=Qt.w/Qt.h,e=this.tan=Math.tan(this.cam.fov*Math.PI/360),n=this.zoom.t/this.far;this.base=(t<.8?25:t<1.2?27:28.5)*(Qt.h<480?.8:1),this.near=Math.log(.55),this.far=Math.log(Math.max(88,24.5/(e*t))/this.base),this.wide=Math.log(Math.max(88,16.5/(e*t))/this.base),n>.5&&this.zoom.set(n*this.far)}unit(t=this.dist){return 2*this.tan*t/Qt.h}fly(t,e=1.2,n=Ci.inOut){return this.shot={...this.shot||{},...t},this.blend(1,e,n)}land(t=1.2,e=Ci.inOut){return this.blend(0,t,e)}jump(t){this.moveCam?.stop(),this.shot=t,this.toShot=1,this.from=null,this.mix=1}blend(t,e,n){this.from=this.pose.dist?{...this.pose}:null,this.k0=this.shotK,this.toShot=t,this.moveCam?.stop(),this.mix=0,Fn()&&(this.from=null,this.fade());let s=this.moveCam=va(e,r=>{this.mix=r,r>=1&&(this.from=null)},{ease:n});return s.then(()=>s)}fade(){Qt.renderer.domElement.animate([{opacity:0},{opacity:1}],260)}zoomTo(t,e=7,n=null){this.zoom.w=e,this.zoom.t=Me(t,this.near,this.far),this.home=!1,this.at=n&&[n[0]-Qt.w/2,n[1]-Qt.h/2]}whole(t){if(this.zoomTo(t?this.wide:0,t?4.6:5.2),this.home=t,this.look.forEach((e,n)=>{e.w=4.6,t&&(e.t=ui[n])}),Fn()){if(this.zoom.set(this.zoom.t),t)for(let e of this.look)e.set(e.t);this.fade()}}edge(t,e){let n=this.unit()*(t?Qt.h/2/Math.sin(1):Qt.w/2);return Math.max(0,(t?17:24)-n*.86)+e}pan(t,e){let n=this.unit();this.held=!0,this.at=null,[-t*n,-e*n/Math.sin(this.pose.pitch)].forEach((s,r)=>{let o=this.look[r],a=o.x-ui[r],c=a*s>0?Math.max(0,Math.abs(a)-this.edge(r,5)):0;o.set(o.x+s/(1+c))})}glide(t,e){let n=this.unit();this.held=!1,[-t*n,-e*n/Math.sin(this.pose.pitch)].forEach((s,r)=>{let o=this.look[r],a=this.edge(r,5);o.w=4,o.v=s,o.t=ui[r]+Me(o.x+s/4-ui[r],-a,a)})}camera(t){let e=this.focus,n=this.look,s=this.zoom,r=this.hero,o=this.pose;r&&(e[0].t=r.x+r.vx*.32,e[1].t=r.y.x,e[2].t=r.z+r.vz*.28);for(let b of e)b.step(t);let a=this.unit();s.step(t);let c=Me(s.x/this.near),l=Math.max(0,s.x/this.far),h=this.dist=this.base*Math.exp(s.x),u=this.over=Te(.25,.68,l),d=a-this.unit();if(u<=0)n.forEach((b,M)=>{b.set(e[M*2].x),this.home&&(b.t=ui[M])});else for(let b=0;b<2;b++){let M=n[b];if(this.at&&d){let y=this.at[b]*d*(b?1.2:1);M.x+=y,M.t+=y}if(!this.held&&Math.abs(s.x-s.t)>.004){let y=this.edge(b,0);M.t=ui[b]+Me(M.t-ui[b],-y,y)}this.held||M.step(t)}let f=this.free;f.x=Ke(e[0].x,n[0].x,u),f.y=Ke(e[1].x+.5,0,u),f.z=Ke(e[2].x-.2,n[1].x,u),f.dist=h,f.pitch=.8-.2*Te(0,1,c)+.18*Te(0,1,l);let g=this.from,v=this.toShot?this.shot:f,m=g?this.mix:1;this.shotK=Math.max(u,Ke(this.k0,this.toShot,this.mix));for(let b of Ry)o[b]=g?Ke(g[b],v[b],m):v[b];o.dist=g?Math.exp(Ke(Math.log(g.dist),Math.log(v.dist),m)):v.dist;let{x:p,y:S,z:x,pitch:_,yaw:T,dist:A}=o;Bt.uFocus.value.set(p,S,x),Bt.uBend.value=.0022*(1-Te(34,80,A)),Bt.uFogRange.value.set(A+46,A+170),this.cam.position.set(p+Math.sin(T)*Math.cos(_)*A,S+Math.sin(_)*A,x+Math.cos(T)*Math.cos(_)*A),this.cam.lookAt(p,S,x),this.camY=this.cam.position.y;let R=A>(this.afar?54:60);if(Qt.view(R?1:0),R!==this.afar){this.afar=R;for(let b of this.lods)b(R);this.dens()}this.cam.updateMatrixWorld()}light(t){let e=new Date().getHours()+new Date().getMinutes()/60,n=this.nightWant??(e<6||e>19?1:e>17.5?Te(17.5,19,e):e<7?1-Te(6,7,e):0);this.night.t=n,this.first!==!1&&(this.night.set(n),this.first=!1);let s=this.night.step(t);Bt.uNight.value=s,this.sun.color.set(16773328).lerp(Wf,s),this.sun.intensity=Ke(2.6,.62,s),this.sky.color.set(13627135).lerp(Uy,s),this.sky.groundColor.set(14206874).lerp(Ny,s),this.sky.intensity=Ke(1.85,.95,s),Bt.uFog.value.set(9428969).lerp(Fy,s),Bt.uRim.value.set(16773839).lerp(Oy,s),Qt.renderer.setClearColor(Bt.uFog.value,1),Bt.uSunC.value.copy(this.sun.color).multiplyScalar(this.sun.intensity),Bt.uSkyC.value.copy(this.sky.color).multiplyScalar(this.sky.intensity),Bt.uGrdC.value.copy(this.sky.groundColor).multiplyScalar(this.sky.intensity),Bt.uShadeMat.value=this.sun.shadow.matrix}update(t,e){Bt.uTime.value=e,this.light(t),this.logic?.(t,e),this.camera(t),this.after?.(t,e),this.see();for(let n of this.fx)n(t,e)}resize(t,e){this.cam.aspect=t/e,this.cam.fov=t<e?27:24,this.cam.updateProjectionMatrix(),this.lens()}render(t){Bt.uIsle.value=1,t.render(this.scene,this.cam),Bt.uIsle.value=0,this.shadeDue=!1}see(){let t=this.hero,e=this.shotK<.3&&t;t&&Bt.uHero.value.set(t.x,t.y.x+.55+rr(t.x,t.z),t.z),e||(Bt.uHero.value.y-=60);let n=zf(this.cam);for(let s of this.crowds)this.shadeDue?s.all():s.cull(n,rr,this.cam.position,e?Bt.uHero.value:null)}aim(t,e){return this.ray.setFromCamera(Iy.set(t/Qt.w*2-1,1-e/Qt.h*2),this.cam),this.ray.ray}pick(t,e){let{origin:n,direction:s}=this.aim(t,e),r=0;for(let o=0;o<160;o++){let a=n.x+s.x*r,c=n.y+s.y*r,l=n.z+s.z*r,h=He(a,l)+rr(a,l),u=c-Math.max(h,kn);if(u<.02)return[a,l];r+=Math.max(.03,u*.7)}return r=-n.y/Math.min(s.y,-.05),[n.x+s.x*r,n.z+s.z*r]}houses(){return this.shells||=ls.map(t=>{let e=new Ot(lr(t.n),Dy()),n=e.a=new ye(0,11);return e.position.set(t.x,t.y,t.z),e.rotation.y=t.r,e.scale.setScalar(t.s||1),e.visible=!1,e.renderOrder=2,e.name=t.id,e.solid=Ly(Se.get(t.n)),this.scene.add(e),this.fx.push(s=>{e.material.uniforms.a.value=n.step(s),e.visible=n.x>.01}),e})}hit(t,e,n=0){let s=null,r=1e9;for(let o=0;o<(n?5:1)&&!s;o++){let{origin:a,direction:c}=this.aim(t+(o%2?n*(o-2):0),e+(o&&o%2===0?n*(o-3):0));for(let l of this.houses()){let h=l.position,u=l.scale.x,d=Math.cos(l.rotation.y),f=Math.sin(l.rotation.y),g=(a.x-h.x)/u,v=(a.y-h.y-rr(h.x,h.z))/u,m=(a.z-h.z)/u,p=l.solid(g*d-m*f,v,g*f+m*d,c.x*d-c.z*f,c.y,c.x*f+c.z*d)*u;p<r&&(r=p,s=l.name)}}return s}glow(t){if(this.lit!==t){this.lit=t;for(let e of this.houses()){let n=e.name===t,s=this.doors[e.name].a;e.a.t=n?1:0,s.t<1&&(s.t=n?.5:0)}}}mark(t,e){(this.spot||=this.ring(()=>!this.hero?.path.length)).put(t,e)}hint(t,e){let n=this.lure||=this.ring(()=>!1);t===void 0?n.A.t=0:n.put(t,e)}ring(t){let e=new Ot(new De(1.5,1.5,6,6).rotateX(-Math.PI/2),new re({uniforms:{...Bt,a:{value:0},g:{value:0}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,vertexShader:`${Ve}
varying vec2 q; void main(){ q = uv * 2. - 1.; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(hdBend(w.xyz), 1.); }`,fragmentShader:`${Ye}
varying vec2 q; uniform float a, g; void main(){ float l = length(q), r = .42 * g, e = smoothstep(.09, .055, abs(l - r)); float o = smoothstep(.05, .02, abs(l - r - .30 * fract(uTime * .9))) * (1. - fract(uTime * .9)) * step(.9, g); gl_FragColor = vec4(1., .97, .86, a * (e * .95 + o * .6)); }`}));e.renderOrder=1,this.scene.add(e);let n=new ye(0,12),s=new ye(0,9),r=e.material.uniforms;return this.fx.push(o=>{t()&&(n.t=0),r.a.value=n.step(o),r.g.value=s.step(o),e.visible=n.x>.01,e.visible&&e.scale.setScalar(Math.max(1,this.pose.dist/42))}),{A:n,put(o,a){e.position.set(o,no(o,a)+.03,a),s.set(.1).t=1,s.v=14,n.set(.2).t=1}}}screen(t,e,n){let s=Py.set(t,e+rr(t,n),n).project(this.cam);return[(s.x+1)/2*Qt.w,(1-s.y)/2*Qt.h,s.z<1]}},ui=[1,-.5],Ry=["x","y","z","pitch","yaw"],Iy=new rt,Py=new U;function Ly({pos:i,idx:t,lo:e,hi:n}){let r=new Uint8Array(27e3),o=[0,1,2].map(l=>30/(n[l]-e[l]+.02)),a=(l,h,u)=>{let d=(l-e[0]+.01)*o[0]|0,f=(h-e[1]+.01)*o[1]|0,g=(u-e[2]+.01)*o[2]|0;return d<0||f<0||g<0||d>=30||f>=30||g>=30?-1:(f*30+g)*30+d},c=.5/Math.max(...o);for(let l=0;l<t.length;l+=3){let h=t[l]*3,u=t[l+1]*3,d=t[l+2]*3,f=Math.max(Math.hypot(i[h]-i[u],i[h+1]-i[u+1],i[h+2]-i[u+2]),Math.hypot(i[h]-i[d],i[h+1]-i[d+1],i[h+2]-i[d+2])),g=Math.ceil(f/c/1.6)||1;for(let v=0;v<=g;v++)for(let m=0;m<=g-v;m++){let p=v/g,S=m/g,x=1-p-S,_=a(i[h]*x+i[u]*p+i[d]*S,i[h+1]*x+i[u+1]*p+i[d+1]*S,i[h+2]*x+i[u+2]*p+i[d+2]*S);_>=0&&(r[_]=1)}}return(l,h,u,d,f,g)=>{let v=(S,x,_)=>{let T=(e[_]-S)/(x||1e-9),A=(n[_]-S)/(x||1e-9);m=Math.max(m,Math.min(T,A)),p=Math.min(p,Math.max(T,A))},m=0,p=1e9;v(l,d,0),v(h,f,1),v(u,g,2);for(let S=m;S<p;S+=c){let x=a(l+d*S,h+f*S,u+g*S);if(x>=0&&r[x])return S}return 1/0}}var Dy=()=>new re({uniforms:{...Bt,a:{value:0}},transparent:!0,depthWrite:!1,blending:Ji,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:`${Ve}
varying vec3 n, e; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; n = normalize(mat3(modelMatrix) * normal.xyz); e = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * vec4(hdBend(w.xyz), 1.); }`,fragmentShader:"varying vec3 n, e; uniform float a; void main(){ gl_FragColor = vec4(vec3(1., .82, .48) * a * (.07 + .26 * pow(1. - max(dot(normalize(n), normalize(e)), 0.), 2.)), 1.); }"}),Wf=new It(9417471),Uy=new It(4875192),Ny=new It(2568783),Fy=new It(995157),Oy=new It(8364799),qf={value:1},By,Xf=()=>By||=Bn({key:"cloud",grain:!1,rim:!1,uniforms:{uCloud:qf},fragmentHead:"uniform float uCloud;",color:"diffuseColor.rgb = mix(vec3(.66, .79, 1.), vec3(1., .995, .98), smoothstep(-1.1, .75, vO.y + (texture2D(uNoise, vO.xz * .11).r - .5) * 1.6)); hdGlow = .62 * (1. - uNight * .8); { float hd = length(vW - cameraPosition), fz = texture2D(uNoise, vO.xy * .23 + vO.z * .17).r - .5, ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))); if (smoothstep(8., 34., hd) * uCloud * smoothstep(.02, .60, dot(normalize(vNormal), normalize(vViewPosition)) + fz * .9) < ign) discard; }"});function zy(i,t){let e=new Ot(new De(1.1,1.5).translate(0,.75,0),new re({uniforms:Bt,transparent:!0,depthWrite:!1,vertexShader:`${Ve}
varying vec2 q; void main(){ q = uv; vec3 c = hdBend((modelMatrix * vec4(0., 0., 0., 1.)).xyz); float k = length(modelMatrix[0].xyz); vec4 v = viewMatrix * vec4(c, 1.); v.xy += position.xy * k; v.z += .3; vW = c; gl_Position = projectionMatrix * v; }`,fragmentShader:`#include <common>
${Ye}
varying vec2 q; void main(){ vec2 p = vec2((q.x - .5) * 2., q.y); float n = texture2D(uNoise, vec2(p.x * .12, p.y * .16 - uTime * .42)).r - .5; p.x += n * 1.1 * p.y; float w = .62 * sqrt(max(p.y + .03, 0.)) * (1. - p.y) * 1.9; float d = w - abs(p.x); if (d < 0.) discard; vec3 c = mix(vec3(1., .28, .06), vec3(1., .62, .08), smoothstep(.04, .14, d)); c = mix(c, vec3(1., .93, .55), smoothstep(.16, .30, d - p.y * .12)); gl_FragColor = vec4(c, smoothstep(0., .03, d));
#include <colorspace_fragment>
}`}));return e.position.copy(i),e.scale.setScalar(t),e.renderOrder=3,e}var Yf="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function ka(i=5){let t="",e=crypto.getRandomValues(new Uint8Array(i));for(let n of e)t+=Yf[n%Yf.length];return t}function $f(){let i=localStorage.getItem("sanren-id");return i||(i="u"+ka(10).toLowerCase(),localStorage.setItem("sanren-id",i)),i}var Wa=new URLSearchParams(location.search),so=(Wa.get("as")||"").slice(0,10),Zf=so?sessionStorage:localStorage,Tn={id:so?"dbg_"+so:$f(),get name(){return so||localStorage.getItem("sanren-name")||""},set name(i){so||localStorage.setItem("sanren-name",i)},get who(){let i=Zf.getItem("hd-who");return Oh.includes(i)?i:Oh[[...this.id].reduce((t,e)=>t+e.charCodeAt(0),0)%8]},set who(i){Zf.setItem("hd-who",i)}},Jf="HOME",Kf=i=>String(i||"").toUpperCase().replace(/[^A-Z0-9]/g,""),Va=Kf(Wa.get("town")),Ha=Kf(Wa.get("room"));Va.length!==4&&Ha.length===5&&(Va=Ha.slice(1));var Ga=Va.length===4?Va:Jf,UM=Wa.get("at")||"",NM=Ha.length===5?Ha[0]:"",Qf=(i,t)=>{let e=new URL(t);for(let n of["town","room","at","from"])e.searchParams.delete(n);return Ga!==Jf&&e.searchParams.set("town",Ga),i&&e.searchParams.set("at",i),e.href},Xh="",FM=()=>Qf(Xh,location.origin+location.pathname),OM=i=>{Xh=i||"",history.replaceState(null,"",Qf(Xh,location.href))};var Zh=document.querySelector("#ui"),We=(i,t,...e)=>{let n=document.createElement(i);t&&(n.className=t);for(let s of e)s!=null&&n.append(s);return n},jf=(i,t="")=>{let e=We("img");return e.src=hs(i+".webp"),e.alt=t,e.draggable=!1,e},ky=CSS.supports("transition-timing-function","linear(0, 1)")?getComputedStyle(document.documentElement).getPropertyValue("--spring"):"cubic-bezier(.3, 1.5, .5, 1)",qa=(i,t,e)=>!i||Fn()?null:i.animate(t,{duration:520,easing:ky,...e}),HM=(i,t=1.16)=>qa(i,[{scale:t},{scale:1}],{duration:620}),Yh={gear:[[{rotate:"0deg"},{rotate:"120deg"}],700],letter:[[{translate:"0 0"},{translate:"0 -14px",rotate:"-9deg",offset:.3,easing:"ease-in"},{translate:"0 0"}],560],sign:[[{rotate:"-13deg"},{rotate:"0deg"}],900],book:[[{rotate:"y 0deg"},{rotate:"y -46deg",offset:.35},{rotate:"y 0deg"}],640],door:[[{translate:"0 0"},{translate:"7px 0",offset:.3},{translate:"0 0"}],480]};function GM(i,t,e,{size:n=36,dur:s=620,delay:r=0,lift:o=90,from:a=.4,to:c=.7,spin:l=0}={}){let h=jf(i);h.className="spark",h.style.cssText=`width:${n}px;height:${n}px;left:${-n/2}px;top:${-n/2}px;opacity:0`,Zh.append(h),Fn()&&(s=180);let u=[];for(let d=0;d<=16;d++){let f=d/16,g=f*f*(3-2*f);u.push({transform:`translate(${t[0]+(e[0]-t[0])*g}px,${t[1]+(e[1]-t[1])*g-Math.sin(f*Math.PI)*o}px) rotate(${l*f}deg) scale(${a+(1-a)*Math.min(1,f*4)-(1-c)*Math.max(0,f*3-2)})`,opacity:f<.06?f*16:1})}return h.animate(u,{duration:s,delay:r,fill:"both"}).finished.then(()=>h.remove(),()=>h.remove())}var WM=i=>{let t=i.getBoundingClientRect();return[t.left+t.width/2,t.top+t.height/2]},oo=null;addEventListener("pointerdown",i=>{oo=[i.clientX,i.clientY]},!0);addEventListener("keydown",()=>{oo=null},!0);function qM(i,t,e="yellow"){let n=We("button",`btn ${e}`,We("span","",i));return n.type="button",n.onclick=s=>{s.stopPropagation(),yh.tap(),t(s)},n.label=s=>{n.querySelector("span").textContent!==s&&(n.querySelector("span").textContent=s)},n}function XM(i,t,e){let n=We("button","icon",jf("i-"+i));return n.type="button",n.setAttribute("aria-label",t),n.onclick=s=>{s.stopPropagation(),yh.tap();let r=Yh[i];r&&qa(n.firstChild,r[0],{duration:r[1]}),e(s)},n}var YM=i=>qa(i?.firstChild,Yh.sign[0],{duration:Yh.sign[1]}),$M=(...i)=>(i.forEach((t,e)=>t.style.setProperty("--i",e)),We("div","bar",...i)),tp=(i,t=Zh)=>(i.parentNode!==t&&t.append(i),i.offsetWidth,i.classList.add("on"),i),$h=(i,t=260)=>{i&&(i.classList.remove("on"),clearTimeout(i.t),i.t=setTimeout(()=>i.remove(),t))},ro;function ZM(i){ro&&$h(ro,200),ro=tp(We("div","toast",i)),ro.setAttribute("role","status");let t=ro;setTimeout(()=>$h(t),1900)}async function JM(i){try{return await navigator.clipboard.writeText(i),!0}catch{}let t=We("textarea");t.value=i,t.style.cssText="position:fixed;left:-999px",document.body.append(t),t.select();let e=!1;try{e=document.execCommand("copy")}catch{}return t.remove(),e}function KM(...i){i.forEach((s,r)=>s.style.setProperty("--i",r));let t=We("div","board",...i),e=We("div","veil",t);e.onclick=s=>{s.target.closest("button, input, label")||e.close()};let n=s=>{s.key==="Escape"&&e.close()};return addEventListener("keydown",n),oo&&(t.style.setProperty("--ox",`${oo[0]-innerWidth/2}px`),t.style.setProperty("--oy",`${oo[1]-innerHeight/2}px`)),e.close=()=>{removeEventListener("keydown",n),$h(e,280),e.onclose?.()},tp(e)}function QM(i,t,e){let n=We("input");n.type="range",n.min=0,n.max=100,n.value=t*100,n.setAttribute("aria-label",i);let s=()=>n.style.setProperty("--p",n.value+"%");return s(),n.oninput=()=>{s(),e(n.value/100)},We("label","row",We("span","",i),n)}var jM=(i,t="")=>We("div",`tag ${t}`,i);function tS(){let i=We("div","acts"),t=null;return i.addEventListener("click",e=>{t=e.target.closest(".btn")},!0),i.set=(...e)=>{let n=new Map([...i.children].map(r=>[r,r.getBoundingClientRect()])),s=0;for(let[r,o]of n)if(!e.includes(r)){let a=r.cloneNode(!0);a.className+=" bye"+(r===t?" hit":""),a.style.cssText=`left:${o.left}px;top:${o.top}px;width:${o.width}px;height:${o.height}px`,a.disabled=!0,a.setAttribute("aria-hidden","true"),Zh.append(a),setTimeout(()=>a.remove(),300),r.remove(),r.classList.remove("in")}t=null;for(let r of e)r.disabled=!1,i.append(r),n.has(r)||(r.style.setProperty("--i",s++),r.offsetWidth,r.classList.add("in"));for(let r of e){let o=n.get(r);if(!o)continue;let a=r.getBoundingClientRect(),c=o.left-a.left,l=o.top-a.top;Math.hypot(c,l)>2&&qa(r,[{translate:`${c}px ${l}px`},{translate:"0 0"}])}},i}var eS=(i,t="won")=>{let e=We("div",t);return[...i].forEach((n,s)=>{let r=We("span","",n);r.style.setProperty("--i",s),e.append(r)}),e.setAttribute("role","status"),e.setAttribute("aria-label",i),e};var Yy={};Ja(Yy,{callAll:()=>qy,emote:()=>Wy,events:()=>pr,hostOf:()=>Xy,inside:()=>cp,joinTown:()=>Hy,peers:()=>Oi,say:()=>Xa,settled:()=>Gy,state:()=>vn});var Vy=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"],ip="sanren-v1",ms=new Map,ao=new Map,dr=[],ep=null,Jh={up:!1,onChange:null},np=()=>{let i=dr.some(t=>t.connected);i!==Jh.up&&(Jh.up=i,Jh.onChange?.(i))};function sp(){return ep||=new Promise((i,t)=>{let e=document.createElement("script");e.src=new URL("./mqtt.min.js",import.meta.url).href,e.onload=i,e.onerror=()=>{ep=null,t(new Error("mqtt"))},document.head.append(e)}).then(()=>new Promise(i=>{for(let e of Vy){let n=window.mqtt.connect(e,{clientId:"sr_"+ka(12),connectTimeout:8e3,reconnectPeriod:3e3,clean:!0,keepalive:20});dr.push(n),n.on("connect",()=>{for(let s of ms.keys())n.subscribe(s,{qos:1});np(),i()}),n.on("close",np),n.on("error",()=>{}),n.on("message",(s,r)=>{let o;try{o=JSON.parse(r.toString())}catch{return}if(!(!o?.mid||ao.has(o.mid))){if(ao.set(o.mid,Date.now()),ao.size>600){let a=Date.now()-6e4;for(let[c,l]of ao)l<a&&ao.delete(c)}for(let a of ms.get(s)||[])a(o)}})}let t=()=>{for(let e of dr)!e.connected&&!e.reconnecting&&e.reconnect()};document.addEventListener("visibilitychange",()=>{document.hidden||t()}),addEventListener("online",t)}))}function rp(i,t){let e=`${ip}/${i}`;if(!ms.has(e)){ms.set(e,new Set);for(let n of dr)n.connected&&n.subscribe(e,{qos:1})}return ms.get(e).add(t),()=>{let n=ms.get(e);if(n?.delete(t),n&&!n.size){ms.delete(e);for(let s of dr)s.connected&&s.unsubscribe(e)}}}function fr(i,t,e=1){let n=JSON.stringify({...t,mid:ka(10)});for(let s of dr)s.connected&&s.publish(`${ip}/${i}`,n,{qos:e})}var Oi=new Map,vn={x:0,z:0,to:null,dir:null,in:"",host:!1,phase:"",n:0,tbl:1,sit:!1},mr=`town/${Ga}`,Kh=0,Ya=!1,op=0,ap="",pr={change:null,gone:null,call:null,emote:null};async function Hy(){Ya||(Ya=!0,rp(mr,i=>{if(i.id===Tn.id||!i.id)return;if(i.t==="who")return Xa(!0);if(i.t==="bye"){Oi.delete(i.id)&&pr.gone?.(i.id);return}if(i.t==="call")return pr.call?.(i);if(i.t==="emote")return Oi.has(i.id)&&pr.emote?.(i);if(i.t!=="here"||Math.abs(i.x)>40||Math.abs(i.z)>40)return;let t=!Oi.has(i.id);Oi.set(i.id,{...i,at:Date.now()}),pr.change?.(i,t)}),await sp(),Kh=Date.now(),fr(mr,{t:"who",id:Tn.id}),Xa(!0),setInterval(()=>{Xa(!0);let i=Date.now();for(let[t,e]of Oi)i-e.at>17e3&&(Oi.delete(t),pr.gone?.(t))},5e3),addEventListener("pagehide",()=>fr(mr,{t:"bye",id:Tn.id},0)))}function Xa(i){if(!Ya||!Tn.name)return;let t=performance.now(),e=JSON.stringify([vn.to,vn.dir,vn.in,vn.host,vn.phase,vn.n,vn.tbl,vn.sit]);!i&&(e===ap||t-op<160)||(ap=e,op=t,fr(mr,{t:"here",id:Tn.id,name:Tn.name,who:Tn.who,...vn,x:+vn.x.toFixed(2),z:+vn.z.toFixed(2)},0))}var Gy=()=>Kh&&Date.now()-Kh>1300,Wy=(i,t="",e="")=>{Ya&&Tn.name&&fr(mr,{t:"emote",id:Tn.id,k:i,to:t,text:String(e).slice(0,40)},0)},qy=i=>fr(mr,{t:"call",id:Tn.id,to:i}),cp=(i,t)=>[...Oi.values()].filter(e=>e.in===i&&(!t||(e.tbl||1)===t)),Xy=(i,t=1)=>cp(i,t).filter(e=>e.host).sort((e,n)=>e.id<n.id?-1:1)[0];var o1={};Ja(o1,{debug:()=>r1,musicOn:()=>Ky,musicVolume:()=>Qy,play:()=>eu,preload:()=>e1,setMusicOn:()=>i1,setMusicVolume:()=>s1,setNight:()=>n1,sting:()=>t1});var $y=new URL("../assets/music/",import.meta.url).href,Zy="20261223182024",lp={"island-day":[40,4,102],"island-night":[24,4,70],tavern:[64,3,134],bell:[40,4,124],spell:[32,4,86],holdem:[40,4,116],spy:[40,4,108]},Qh=.3,hp=1.8,Jy=32e3,$a={get:i=>{try{return localStorage.getItem(i)}catch{return null}},set:(i,t)=>{try{localStorage.setItem(i,t)}catch{}}},fe=null,gs=null,Cn=$a.get("hd-music")!=="0",co=Math.min(1,Math.max(0,+($a.get("hd-music-vol")??.35))),Bi=null,up=0,nn=null,jh=0,di=new Map,dp=new Map,Ky=()=>Cn,Qy=()=>co,lo=i=>i==="island"?up>.5?"island-night":"island-day":lp[i]?i:"tavern";function fp(i){if(di.has(i)){let e=di.get(i);return di.delete(i),di.set(i,e),e}let t=fetch(`${$y}${i}.m4a?v=${Zy}`).then(e=>{if(!e.ok)throw new Error(`${i} ${e.status}`);return e.arrayBuffer()}).then(e=>new OfflineAudioContext(2,1,Jy).decodeAudioData(e));di.set(i,t),t.catch(()=>di.delete(i));for(let e of di.keys()){if(di.size<=3)break;e!=="win"&&e!=="lose"&&di.delete(e)}return t}function pp(){if(fe)return fe;try{fe=new(window.AudioContext||window.webkitAudioContext)}catch{return null}return gs=fe.createGain(),gs.gain.value=co,gs.connect(fe.destination),fe}var mp=(i,t)=>Float32Array.from({length:33},(e,n)=>{let s=n/32;return t>i?Math.sin(s*Math.PI/2):Math.cos(s*Math.PI/2)*i}),gp=i=>{let t=Math.min(1,(fe.currentTime-i.t0)/i.fade);return i.out?0:Math.sin(t*Math.PI/2)};function xp(i,t=hp){if(!i||i.out)return;let e=fe.currentTime,n=gp(i);i.out=!0,i.g.gain.cancelScheduledValues(0),i.g.gain.setValueCurveAtTime(mp(n,0),e,t),i.src.stop(e+t+.05),i.len&&dp.set(i.name,(i.at+e-i.t0)%i.len)}async function tu(i,t=hp,e=0){let n=++jh,s;try{s=await fp(i)}catch(u){console.warn("\u914D\u4E50\u6CA1\u53D6\u5230",u.message);return}if(n!==jh||!Cn||!pp()||nn&&!nn.out&&nn.name===i)return;xp(nn,t);let r=lp[i],o=r?r[0]*r[1]*60/r[2]:0,a=fe.createBufferSource(),c=fe.createGain(),l=fe.currentTime+e,h=o&&dp.get(i)||0;a.buffer=s,a.connect(c).connect(gs),o&&(a.loop=!0,a.loopStart=Qh/2,a.loopEnd=Qh/2+o),o&&c.gain.setValueCurveAtTime(mp(0,1),l,t),a.start(l,o?Qh+h:0),nn={name:i,src:a,g:c,t0:l,at:h,len:o,fade:o?t:.001},o||(a.onended=()=>{nn?.src===a&&Cn&&Bi&&tu(lo(Bi),2.4)})}function jy(i){if(!pp())return;if(fe.state==="running")return i();let t=["pointerdown","pointerup","keydown","touchend"],e=()=>fe.resume().then(()=>{if(fe.state==="running"){for(let n of t)removeEventListener(n,e,!0);i()}}).catch(()=>{});for(let n of t)addEventListener(n,e,!0);e()}function eu(i){Bi=i,Cn&&jy(()=>{Bi===i&&tu(lo(i))})}function t1(i){Cn&&fe?.state==="running"&&tu(i,.9,.05)}var e1=i=>{Cn&&fp(lo(i)).catch(()=>{})};function n1(i){let t=lo("island");up=i,Bi==="island"&&t!==lo("island")&&nn&&eu("island")}function i1(i){i=!!i,i!==Cn&&(Cn=i,$a.set("hd-music",Cn?"1":"0"),Cn?Bi&&eu(Bi):(jh++,xp(nn,.5)))}function s1(i){co=Math.min(1,Math.max(0,i)),$a.set("hd-music-vol",String(co)),gs&&gs.gain.setTargetAtTime(co,fe.currentTime,.05)}document.addEventListener("visibilitychange",()=>{fe&&(document.hidden?fe.suspend():fe.resume()).catch(()=>{})});var r1=()=>({on:Cn,want:Bi,name:nn?.name,state:fe?.state,level:nn&&fe?gp(nn):0,at:nn&&fe?nn.at+fe.currentTime-nn.t0:0,ac:fe,master:gs});export{Ja as a,dn as b,Ji as c,wp as d,Ip as e,Lc as f,Vs as g,fn as h,Oe as i,c1 as j,rt as k,xe as l,Nn as m,U as n,Jt as o,mn as p,It as q,Jo as r,Wt as s,we as t,Ot as u,re as v,Be as w,De as x,Le as y,Ei as z,si as A,Ys as B,dd as C,pd as D,Nl as E,gd as F,ca as G,la as H,Vl as I,yd as J,Md as K,Zs as L,kr as M,Js as N,ye as O,Jd as P,Me as Q,Ke as R,Te as S,Ci as T,u1 as U,Fn as V,Qe as W,Qt as X,Qd as Y,va as Z,m1 as _,jd as $,tf as aa,x1 as ba,v1 as ca,_1 as da,y1 as ea,yh as fa,b1 as ga,sr as ha,Zr as ia,hs as ja,E1 as ka,T1 as la,xf as ma,lr as na,An as oa,Bt as pa,lf as qa,Bn as ra,Ri as sa,cr as ta,sy as ua,Ni as va,G1 as wa,Rf as xa,Oh as ya,Ua as za,Gf as Aa,qf as Ba,zy as Ca,Zf as Da,Tn as Ea,Ga as Fa,UM as Ga,NM as Ha,FM as Ia,OM as Ja,Zh as Ka,We as La,jf as Ma,HM as Na,GM as Oa,WM as Pa,qM as Qa,XM as Ra,YM as Sa,$M as Ta,tp as Ua,$h as Va,ZM as Wa,JM as Xa,KM as Ya,QM as Za,jM as _a,tS as $a,eS as ab,sp as bb,rp as cb,fr as db,Oi as eb,vn as fb,pr as gb,Hy as hb,Xa as ib,Gy as jb,Wy as kb,qy as lb,cp as mb,Xy as nb,Yy as ob,Ky as pb,Qy as qb,eu as rb,t1 as sb,e1 as tb,n1 as ub,i1 as vb,s1 as wb,o1 as xb};
