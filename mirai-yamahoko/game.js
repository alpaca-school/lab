(()=>{var D_=Object.create;var Ip=Object.defineProperty;var U_=Object.getOwnPropertyDescriptor;var O_=Object.getOwnPropertyNames;var F_=Object.getPrototypeOf,k_=Object.prototype.hasOwnProperty;var Ir=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}};var z_=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of O_(e))!k_.call(t,r)&&r!==n&&Ip(t,r,{get:()=>e[r],enumerable:!(i=U_(e,r))||i.enumerable});return t};var Au=(t,e,n)=>(n=t!=null?D_(F_(t)):{},z_(e||!t||!t.__esModule?Ip(n,"default",{value:t,enumerable:!0}):n,t));var Wp=Ir(Je=>{"use strict";var bo=Symbol.for("react.element"),B_=Symbol.for("react.portal"),H_=Symbol.for("react.fragment"),V_=Symbol.for("react.strict_mode"),G_=Symbol.for("react.profiler"),W_=Symbol.for("react.provider"),X_=Symbol.for("react.context"),Y_=Symbol.for("react.forward_ref"),q_=Symbol.for("react.suspense"),$_=Symbol.for("react.memo"),Z_=Symbol.for("react.lazy"),Np=Symbol.iterator;function J_(t){return t===null||typeof t!="object"?null:(t=Np&&t[Np]||t["@@iterator"],typeof t=="function"?t:null)}var Op={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Fp=Object.assign,kp={};function hs(t,e,n){this.props=t,this.context=e,this.refs=kp,this.updater=n||Op}hs.prototype.isReactComponent={};hs.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};hs.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function zp(){}zp.prototype=hs.prototype;function Ru(t,e,n){this.props=t,this.context=e,this.refs=kp,this.updater=n||Op}var Pu=Ru.prototype=new zp;Pu.constructor=Ru;Fp(Pu,hs.prototype);Pu.isPureReactComponent=!0;var Dp=Array.isArray,Bp=Object.prototype.hasOwnProperty,Lu={current:null},Hp={key:!0,ref:!0,__self:!0,__source:!0};function Vp(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Bp.call(e,i)&&!Hp.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:bo,type:t,key:s,ref:o,props:r,_owner:Lu.current}}function j_(t,e){return{$$typeof:bo,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Iu(t){return typeof t=="object"&&t!==null&&t.$$typeof===bo}function K_(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Up=/\/+/g;function Cu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?K_(""+t.key):e.toString(36)}function Xa(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case bo:case B_:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+Cu(o,0):i,Dp(r)?(n="",t!=null&&(n=t.replace(Up,"$&/")+"/"),Xa(r,e,n,"",function(c){return c})):r!=null&&(Iu(r)&&(r=j_(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Up,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Dp(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+Cu(s,a);o+=Xa(s,e,n,l,r)}else if(l=J_(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+Cu(s,a++),o+=Xa(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Wa(t,e,n){if(t==null)return t;var i=[],r=0;return Xa(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Q_(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var ln={current:null},Ya={transition:null},ex={ReactCurrentDispatcher:ln,ReactCurrentBatchConfig:Ya,ReactCurrentOwner:Lu};function Gp(){throw Error("act(...) is not supported in production builds of React.")}Je.Children={map:Wa,forEach:function(t,e,n){Wa(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Wa(t,function(){e++}),e},toArray:function(t){return Wa(t,function(e){return e})||[]},only:function(t){if(!Iu(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Je.Component=hs;Je.Fragment=H_;Je.Profiler=G_;Je.PureComponent=Ru;Je.StrictMode=V_;Je.Suspense=q_;Je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ex;Je.act=Gp;Je.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Fp({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Lu.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)Bp.call(e,l)&&!Hp.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:bo,type:t.type,key:r,ref:s,props:i,_owner:o}};Je.createContext=function(t){return t={$$typeof:X_,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:W_,_context:t},t.Consumer=t};Je.createElement=Vp;Je.createFactory=function(t){var e=Vp.bind(null,t);return e.type=t,e};Je.createRef=function(){return{current:null}};Je.forwardRef=function(t){return{$$typeof:Y_,render:t}};Je.isValidElement=Iu;Je.lazy=function(t){return{$$typeof:Z_,_payload:{_status:-1,_result:t},_init:Q_}};Je.memo=function(t,e){return{$$typeof:$_,type:t,compare:e===void 0?null:e}};Je.startTransition=function(t){var e=Ya.transition;Ya.transition={};try{t()}finally{Ya.transition=e}};Je.unstable_act=Gp;Je.useCallback=function(t,e){return ln.current.useCallback(t,e)};Je.useContext=function(t){return ln.current.useContext(t)};Je.useDebugValue=function(){};Je.useDeferredValue=function(t){return ln.current.useDeferredValue(t)};Je.useEffect=function(t,e){return ln.current.useEffect(t,e)};Je.useId=function(){return ln.current.useId()};Je.useImperativeHandle=function(t,e,n){return ln.current.useImperativeHandle(t,e,n)};Je.useInsertionEffect=function(t,e){return ln.current.useInsertionEffect(t,e)};Je.useLayoutEffect=function(t,e){return ln.current.useLayoutEffect(t,e)};Je.useMemo=function(t,e){return ln.current.useMemo(t,e)};Je.useReducer=function(t,e,n){return ln.current.useReducer(t,e,n)};Je.useRef=function(t){return ln.current.useRef(t)};Je.useState=function(t){return ln.current.useState(t)};Je.useSyncExternalStore=function(t,e,n){return ln.current.useSyncExternalStore(t,e,n)};Je.useTransition=function(){return ln.current.useTransition()};Je.version="18.3.1"});var qa=Ir((zA,Xp)=>{"use strict";Xp.exports=Wp()});var tm=Ir(lt=>{"use strict";function Ou(t,e){var n=t.length;t.push(e);e:for(;0<n;){var i=n-1>>>1,r=t[i];if(0<$a(r,e))t[i]=e,t[n]=r,n=i;else break e}}function qn(t){return t.length===0?null:t[0]}function Ja(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;e:for(var i=0,r=t.length,s=r>>>1;i<s;){var o=2*(i+1)-1,a=t[o],l=o+1,c=t[l];if(0>$a(a,n))l<r&&0>$a(c,a)?(t[i]=c,t[l]=n,i=l):(t[i]=a,t[o]=n,i=o);else if(l<r&&0>$a(c,n))t[i]=c,t[l]=n,i=l;else break e}}return e}function $a(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}typeof performance=="object"&&typeof performance.now=="function"?(Yp=performance,lt.unstable_now=function(){return Yp.now()}):(Nu=Date,qp=Nu.now(),lt.unstable_now=function(){return Nu.now()-qp});var Yp,Nu,qp,pi=[],$i=[],tx=1,On=null,jt=3,ja=!1,Nr=!1,Co=!1,Jp=typeof setTimeout=="function"?setTimeout:null,jp=typeof clearTimeout=="function"?clearTimeout:null,$p=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Fu(t){for(var e=qn($i);e!==null;){if(e.callback===null)Ja($i);else if(e.startTime<=t)Ja($i),e.sortIndex=e.expirationTime,Ou(pi,e);else break;e=qn($i)}}function ku(t){if(Co=!1,Fu(t),!Nr)if(qn(pi)!==null)Nr=!0,Bu(zu);else{var e=qn($i);e!==null&&Hu(ku,e.startTime-t)}}function zu(t,e){Nr=!1,Co&&(Co=!1,jp(Ro),Ro=-1),ja=!0;var n=jt;try{for(Fu(e),On=qn(pi);On!==null&&(!(On.expirationTime>e)||t&&!em());){var i=On.callback;if(typeof i=="function"){On.callback=null,jt=On.priorityLevel;var r=i(On.expirationTime<=e);e=lt.unstable_now(),typeof r=="function"?On.callback=r:On===qn(pi)&&Ja(pi),Fu(e)}else Ja(pi);On=qn(pi)}if(On!==null)var s=!0;else{var o=qn($i);o!==null&&Hu(ku,o.startTime-e),s=!1}return s}finally{On=null,jt=n,ja=!1}}var Ka=!1,Za=null,Ro=-1,Kp=5,Qp=-1;function em(){return!(lt.unstable_now()-Qp<Kp)}function Du(){if(Za!==null){var t=lt.unstable_now();Qp=t;var e=!0;try{e=Za(!0,t)}finally{e?Ao():(Ka=!1,Za=null)}}else Ka=!1}var Ao;typeof $p=="function"?Ao=function(){$p(Du)}:typeof MessageChannel<"u"?(Uu=new MessageChannel,Zp=Uu.port2,Uu.port1.onmessage=Du,Ao=function(){Zp.postMessage(null)}):Ao=function(){Jp(Du,0)};var Uu,Zp;function Bu(t){Za=t,Ka||(Ka=!0,Ao())}function Hu(t,e){Ro=Jp(function(){t(lt.unstable_now())},e)}lt.unstable_IdlePriority=5;lt.unstable_ImmediatePriority=1;lt.unstable_LowPriority=4;lt.unstable_NormalPriority=3;lt.unstable_Profiling=null;lt.unstable_UserBlockingPriority=2;lt.unstable_cancelCallback=function(t){t.callback=null};lt.unstable_continueExecution=function(){Nr||ja||(Nr=!0,Bu(zu))};lt.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Kp=0<t?Math.floor(1e3/t):5};lt.unstable_getCurrentPriorityLevel=function(){return jt};lt.unstable_getFirstCallbackNode=function(){return qn(pi)};lt.unstable_next=function(t){switch(jt){case 1:case 2:case 3:var e=3;break;default:e=jt}var n=jt;jt=e;try{return t()}finally{jt=n}};lt.unstable_pauseExecution=function(){};lt.unstable_requestPaint=function(){};lt.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=jt;jt=t;try{return e()}finally{jt=n}};lt.unstable_scheduleCallback=function(t,e,n){var i=lt.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,t){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=n+r,t={id:tx++,callback:e,priorityLevel:t,startTime:n,expirationTime:r,sortIndex:-1},n>i?(t.sortIndex=n,Ou($i,t),qn(pi)===null&&t===qn($i)&&(Co?(jp(Ro),Ro=-1):Co=!0,Hu(ku,n-i))):(t.sortIndex=r,Ou(pi,t),Nr||ja||(Nr=!0,Bu(zu))),t};lt.unstable_shouldYield=em;lt.unstable_wrapCallback=function(t){var e=jt;return function(){var n=jt;jt=e;try{return t.apply(this,arguments)}finally{jt=n}}}});var im=Ir((HA,nm)=>{"use strict";nm.exports=tm()});var av=Ir(Pn=>{"use strict";var nx=qa(),Cn=im();function ie(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var u0=new Set,jo={};function Yr(t,e){Is(t,e),Is(t+"Capture",e)}function Is(t,e){for(jo[t]=e,t=0;t<e.length;t++)u0.add(e[t])}var Ri=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),uh=Object.prototype.hasOwnProperty,ix=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,rm={},sm={};function rx(t){return uh.call(sm,t)?!0:uh.call(rm,t)?!1:ix.test(t)?sm[t]=!0:(rm[t]=!0,!1)}function sx(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function ox(t,e,n,i){if(e===null||typeof e>"u"||sx(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function hn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var Yt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Yt[t]=new hn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Yt[e]=new hn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Yt[t]=new hn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Yt[t]=new hn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Yt[t]=new hn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Yt[t]=new hn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Yt[t]=new hn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Yt[t]=new hn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Yt[t]=new hn(t,5,!1,t.toLowerCase(),null,!1,!1)});var nd=/[\-:]([a-z])/g;function id(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(nd,id);Yt[e]=new hn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(nd,id);Yt[e]=new hn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(nd,id);Yt[e]=new hn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Yt[t]=new hn(t,1,!1,t.toLowerCase(),null,!1,!1)});Yt.xlinkHref=new hn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Yt[t]=new hn(t,1,!1,t.toLowerCase(),null,!0,!0)});function rd(t,e,n,i){var r=Yt.hasOwnProperty(e)?Yt[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(ox(e,n,r,i)&&(n=null),i||r===null?rx(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Ni=nx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Qa=Symbol.for("react.element"),ps=Symbol.for("react.portal"),ms=Symbol.for("react.fragment"),sd=Symbol.for("react.strict_mode"),hh=Symbol.for("react.profiler"),h0=Symbol.for("react.provider"),d0=Symbol.for("react.context"),od=Symbol.for("react.forward_ref"),dh=Symbol.for("react.suspense"),fh=Symbol.for("react.suspense_list"),ad=Symbol.for("react.memo"),Ji=Symbol.for("react.lazy"),f0=Symbol.for("react.offscreen"),om=Symbol.iterator;function Po(t){return t===null||typeof t!="object"?null:(t=om&&t[om]||t["@@iterator"],typeof t=="function"?t:null)}var _t=Object.assign,Vu;function ko(t){if(Vu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Vu=e&&e[1]||""}return`
`+Vu+t}var Gu=!1;function Wu(t,e){if(!t||Gu)return"";Gu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{Gu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?ko(t):""}function ax(t){switch(t.tag){case 5:return ko(t.type);case 16:return ko("Lazy");case 13:return ko("Suspense");case 19:return ko("SuspenseList");case 0:case 2:case 15:return t=Wu(t.type,!1),t;case 11:return t=Wu(t.type.render,!1),t;case 1:return t=Wu(t.type,!0),t;default:return""}}function ph(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ms:return"Fragment";case ps:return"Portal";case hh:return"Profiler";case sd:return"StrictMode";case dh:return"Suspense";case fh:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case d0:return(t.displayName||"Context")+".Consumer";case h0:return(t._context.displayName||"Context")+".Provider";case od:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ad:return e=t.displayName||null,e!==null?e:ph(t.type)||"Memo";case Ji:e=t._payload,t=t._init;try{return ph(t(e))}catch{}}return null}function lx(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ph(e);case 8:return e===sd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function ur(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function p0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function cx(t){var e=p0(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function el(t){t._valueTracker||(t._valueTracker=cx(t))}function m0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=p0(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Cl(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function mh(t,e){var n=e.checked;return _t({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function am(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=ur(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function g0(t,e){e=e.checked,e!=null&&rd(t,"checked",e,!1)}function gh(t,e){g0(t,e);var n=ur(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?vh(t,e.type,n):e.hasOwnProperty("defaultValue")&&vh(t,e.type,ur(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function lm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function vh(t,e,n){(e!=="number"||Cl(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var zo=Array.isArray;function bs(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+ur(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function yh(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ie(91));return _t({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function cm(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(ie(92));if(zo(n)){if(1<n.length)throw Error(ie(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:ur(n)}}function v0(t,e){var n=ur(e.value),i=ur(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function um(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function y0(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function _h(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?y0(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var tl,_0=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t})(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(tl=tl||document.createElement("div"),tl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=tl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Ko(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Vo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ux=["Webkit","ms","Moz","O"];Object.keys(Vo).forEach(function(t){ux.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Vo[e]=Vo[t]})});function x0(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Vo.hasOwnProperty(t)&&Vo[t]?(""+e).trim():e+"px"}function M0(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=x0(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var hx=_t({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function xh(t,e){if(e){if(hx[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ie(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ie(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ie(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ie(62))}}function Mh(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Sh=null;function ld(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Eh=null,As=null,Cs=null;function hm(t){if(t=ga(t)){if(typeof Eh!="function")throw Error(ie(280));var e=t.stateNode;e&&(e=nc(e),Eh(t.stateNode,t.type,e))}}function S0(t){As?Cs?Cs.push(t):Cs=[t]:As=t}function E0(){if(As){var t=As,e=Cs;if(Cs=As=null,hm(t),e)for(t=0;t<e.length;t++)hm(e[t])}}function w0(t,e){return t(e)}function T0(){}var Xu=!1;function b0(t,e,n){if(Xu)return t(e,n);Xu=!0;try{return w0(t,e,n)}finally{Xu=!1,(As!==null||Cs!==null)&&(T0(),E0())}}function Qo(t,e){var n=t.stateNode;if(n===null)return null;var i=nc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ie(231,e,typeof n));return n}var wh=!1;if(Ri)try{ds={},Object.defineProperty(ds,"passive",{get:function(){wh=!0}}),window.addEventListener("test",ds,ds),window.removeEventListener("test",ds,ds)}catch{wh=!1}var ds;function dx(t,e,n,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(h){this.onError(h)}}var Go=!1,Rl=null,Pl=!1,Th=null,fx={onError:function(t){Go=!0,Rl=t}};function px(t,e,n,i,r,s,o,a,l){Go=!1,Rl=null,dx.apply(fx,arguments)}function mx(t,e,n,i,r,s,o,a,l){if(px.apply(this,arguments),Go){if(Go){var c=Rl;Go=!1,Rl=null}else throw Error(ie(198));Pl||(Pl=!0,Th=c)}}function qr(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function A0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function dm(t){if(qr(t)!==t)throw Error(ie(188))}function gx(t){var e=t.alternate;if(!e){if(e=qr(t),e===null)throw Error(ie(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return dm(r),t;if(s===i)return dm(r),e;s=s.sibling}throw Error(ie(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(ie(189))}}if(n.alternate!==i)throw Error(ie(190))}if(n.tag!==3)throw Error(ie(188));return n.stateNode.current===n?t:e}function C0(t){return t=gx(t),t!==null?R0(t):null}function R0(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=R0(t);if(e!==null)return e;t=t.sibling}return null}var P0=Cn.unstable_scheduleCallback,fm=Cn.unstable_cancelCallback,vx=Cn.unstable_shouldYield,yx=Cn.unstable_requestPaint,bt=Cn.unstable_now,_x=Cn.unstable_getCurrentPriorityLevel,cd=Cn.unstable_ImmediatePriority,L0=Cn.unstable_UserBlockingPriority,Ll=Cn.unstable_NormalPriority,xx=Cn.unstable_LowPriority,I0=Cn.unstable_IdlePriority,Kl=null,yi=null;function Mx(t){if(yi&&typeof yi.onCommitFiberRoot=="function")try{yi.onCommitFiberRoot(Kl,t,void 0,(t.current.flags&128)===128)}catch{}}var Kn=Math.clz32?Math.clz32:wx,Sx=Math.log,Ex=Math.LN2;function wx(t){return t>>>=0,t===0?32:31-(Sx(t)/Ex|0)|0}var nl=64,il=4194304;function Bo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Il(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=Bo(a):(s&=o,s!==0&&(i=Bo(s)))}else o=n&~r,o!==0?i=Bo(o):s!==0&&(i=Bo(s));if(i===0)return 0;if(e!==0&&e!==i&&(e&r)===0&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if((i&4)!==0&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Kn(e),r=1<<n,i|=t[n],e&=~r;return i}function Tx(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bx(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-Kn(s),a=1<<o,l=r[o];l===-1?((a&n)===0||(a&i)!==0)&&(r[o]=Tx(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function bh(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function N0(){var t=nl;return nl<<=1,(nl&4194240)===0&&(nl=64),t}function Yu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function pa(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Kn(e),t[e]=n}function Ax(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Kn(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function ud(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Kn(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var tt=0;function D0(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var U0,hd,O0,F0,k0,Ah=!1,rl=[],nr=null,ir=null,rr=null,ea=new Map,ta=new Map,Ki=[],Cx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function pm(t,e){switch(t){case"focusin":case"focusout":nr=null;break;case"dragenter":case"dragleave":ir=null;break;case"mouseover":case"mouseout":rr=null;break;case"pointerover":case"pointerout":ea.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ta.delete(e.pointerId)}}function Lo(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=ga(e),e!==null&&hd(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function Rx(t,e,n,i,r){switch(e){case"focusin":return nr=Lo(nr,t,e,n,i,r),!0;case"dragenter":return ir=Lo(ir,t,e,n,i,r),!0;case"mouseover":return rr=Lo(rr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return ea.set(s,Lo(ea.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,ta.set(s,Lo(ta.get(s)||null,t,e,n,i,r)),!0}return!1}function z0(t){var e=Or(t.target);if(e!==null){var n=qr(e);if(n!==null){if(e=n.tag,e===13){if(e=A0(n),e!==null){t.blockedOn=e,k0(t.priority,function(){O0(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function yl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Ch(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Sh=i,n.target.dispatchEvent(i),Sh=null}else return e=ga(n),e!==null&&hd(e),t.blockedOn=n,!1;e.shift()}return!0}function mm(t,e,n){yl(t)&&n.delete(e)}function Px(){Ah=!1,nr!==null&&yl(nr)&&(nr=null),ir!==null&&yl(ir)&&(ir=null),rr!==null&&yl(rr)&&(rr=null),ea.forEach(mm),ta.forEach(mm)}function Io(t,e){t.blockedOn===e&&(t.blockedOn=null,Ah||(Ah=!0,Cn.unstable_scheduleCallback(Cn.unstable_NormalPriority,Px)))}function na(t){function e(r){return Io(r,t)}if(0<rl.length){Io(rl[0],t);for(var n=1;n<rl.length;n++){var i=rl[n];i.blockedOn===t&&(i.blockedOn=null)}}for(nr!==null&&Io(nr,t),ir!==null&&Io(ir,t),rr!==null&&Io(rr,t),ea.forEach(e),ta.forEach(e),n=0;n<Ki.length;n++)i=Ki[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Ki.length&&(n=Ki[0],n.blockedOn===null);)z0(n),n.blockedOn===null&&Ki.shift()}var Rs=Ni.ReactCurrentBatchConfig,Nl=!0;function Lx(t,e,n,i){var r=tt,s=Rs.transition;Rs.transition=null;try{tt=1,dd(t,e,n,i)}finally{tt=r,Rs.transition=s}}function Ix(t,e,n,i){var r=tt,s=Rs.transition;Rs.transition=null;try{tt=4,dd(t,e,n,i)}finally{tt=r,Rs.transition=s}}function dd(t,e,n,i){if(Nl){var r=Ch(t,e,n,i);if(r===null)Qu(t,e,i,Dl,n),pm(t,i);else if(Rx(r,t,e,n,i))i.stopPropagation();else if(pm(t,i),e&4&&-1<Cx.indexOf(t)){for(;r!==null;){var s=ga(r);if(s!==null&&U0(s),s=Ch(t,e,n,i),s===null&&Qu(t,e,i,Dl,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Qu(t,e,i,null,n)}}var Dl=null;function Ch(t,e,n,i){if(Dl=null,t=ld(i),t=Or(t),t!==null)if(e=qr(t),e===null)t=null;else if(n=e.tag,n===13){if(t=A0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Dl=t,null}function B0(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(_x()){case cd:return 1;case L0:return 4;case Ll:case xx:return 16;case I0:return 536870912;default:return 16}default:return 16}}var er=null,fd=null,_l=null;function H0(){if(_l)return _l;var t,e=fd,n=e.length,i,r="value"in er?er.value:er.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return _l=r.slice(t,1<i?1-i:void 0)}function xl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function sl(){return!0}function gm(){return!1}function Rn(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?sl:gm,this.isPropagationStopped=gm,this}return _t(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=sl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=sl)},persist:function(){},isPersistent:sl}),e}var zs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},pd=Rn(zs),ma=_t({},zs,{view:0,detail:0}),Nx=Rn(ma),qu,$u,No,Ql=_t({},ma,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:md,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==No&&(No&&t.type==="mousemove"?(qu=t.screenX-No.screenX,$u=t.screenY-No.screenY):$u=qu=0,No=t),qu)},movementY:function(t){return"movementY"in t?t.movementY:$u}}),vm=Rn(Ql),Dx=_t({},Ql,{dataTransfer:0}),Ux=Rn(Dx),Ox=_t({},ma,{relatedTarget:0}),Zu=Rn(Ox),Fx=_t({},zs,{animationName:0,elapsedTime:0,pseudoElement:0}),kx=Rn(Fx),zx=_t({},zs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Bx=Rn(zx),Hx=_t({},zs,{data:0}),ym=Rn(Hx),Vx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Gx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Wx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Xx(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Wx[t])?!!e[t]:!1}function md(){return Xx}var Yx=_t({},ma,{key:function(t){if(t.key){var e=Vx[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=xl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Gx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:md,charCode:function(t){return t.type==="keypress"?xl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?xl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),qx=Rn(Yx),$x=_t({},Ql,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),_m=Rn($x),Zx=_t({},ma,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:md}),Jx=Rn(Zx),jx=_t({},zs,{propertyName:0,elapsedTime:0,pseudoElement:0}),Kx=Rn(jx),Qx=_t({},Ql,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),e1=Rn(Qx),t1=[9,13,27,32],gd=Ri&&"CompositionEvent"in window,Wo=null;Ri&&"documentMode"in document&&(Wo=document.documentMode);var n1=Ri&&"TextEvent"in window&&!Wo,V0=Ri&&(!gd||Wo&&8<Wo&&11>=Wo),xm=" ",Mm=!1;function G0(t,e){switch(t){case"keyup":return t1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function W0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var gs=!1;function i1(t,e){switch(t){case"compositionend":return W0(e);case"keypress":return e.which!==32?null:(Mm=!0,xm);case"textInput":return t=e.data,t===xm&&Mm?null:t;default:return null}}function r1(t,e){if(gs)return t==="compositionend"||!gd&&G0(t,e)?(t=H0(),_l=fd=er=null,gs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return V0&&e.locale!=="ko"?null:e.data;default:return null}}var s1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Sm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!s1[t.type]:e==="textarea"}function X0(t,e,n,i){S0(i),e=Ul(e,"onChange"),0<e.length&&(n=new pd("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Xo=null,ia=null;function o1(t){ng(t,0)}function ec(t){var e=_s(t);if(m0(e))return t}function a1(t,e){if(t==="change")return e}var Y0=!1;Ri&&(Ri?(al="oninput"in document,al||(Ju=document.createElement("div"),Ju.setAttribute("oninput","return;"),al=typeof Ju.oninput=="function"),ol=al):ol=!1,Y0=ol&&(!document.documentMode||9<document.documentMode));var ol,al,Ju;function Em(){Xo&&(Xo.detachEvent("onpropertychange",q0),ia=Xo=null)}function q0(t){if(t.propertyName==="value"&&ec(ia)){var e=[];X0(e,ia,t,ld(t)),b0(o1,e)}}function l1(t,e,n){t==="focusin"?(Em(),Xo=e,ia=n,Xo.attachEvent("onpropertychange",q0)):t==="focusout"&&Em()}function c1(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ec(ia)}function u1(t,e){if(t==="click")return ec(e)}function h1(t,e){if(t==="input"||t==="change")return ec(e)}function d1(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ei=typeof Object.is=="function"?Object.is:d1;function ra(t,e){if(ei(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!uh.call(e,r)||!ei(t[r],e[r]))return!1}return!0}function wm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Tm(t,e){var n=wm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=wm(n)}}function $0(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?$0(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Z0(){for(var t=window,e=Cl();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Cl(t.document)}return e}function vd(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function f1(t){var e=Z0(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&$0(n.ownerDocument.documentElement,n)){if(i!==null&&vd(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Tm(n,s);var o=Tm(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var p1=Ri&&"documentMode"in document&&11>=document.documentMode,vs=null,Rh=null,Yo=null,Ph=!1;function bm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ph||vs==null||vs!==Cl(i)||(i=vs,"selectionStart"in i&&vd(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Yo&&ra(Yo,i)||(Yo=i,i=Ul(Rh,"onSelect"),0<i.length&&(e=new pd("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=vs)))}function ll(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var ys={animationend:ll("Animation","AnimationEnd"),animationiteration:ll("Animation","AnimationIteration"),animationstart:ll("Animation","AnimationStart"),transitionend:ll("Transition","TransitionEnd")},ju={},J0={};Ri&&(J0=document.createElement("div").style,"AnimationEvent"in window||(delete ys.animationend.animation,delete ys.animationiteration.animation,delete ys.animationstart.animation),"TransitionEvent"in window||delete ys.transitionend.transition);function tc(t){if(ju[t])return ju[t];if(!ys[t])return t;var e=ys[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in J0)return ju[t]=e[n];return t}var j0=tc("animationend"),K0=tc("animationiteration"),Q0=tc("animationstart"),eg=tc("transitionend"),tg=new Map,Am="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function dr(t,e){tg.set(t,e),Yr(e,[t])}for(cl=0;cl<Am.length;cl++)ul=Am[cl],Cm=ul.toLowerCase(),Rm=ul[0].toUpperCase()+ul.slice(1),dr(Cm,"on"+Rm);var ul,Cm,Rm,cl;dr(j0,"onAnimationEnd");dr(K0,"onAnimationIteration");dr(Q0,"onAnimationStart");dr("dblclick","onDoubleClick");dr("focusin","onFocus");dr("focusout","onBlur");dr(eg,"onTransitionEnd");Is("onMouseEnter",["mouseout","mouseover"]);Is("onMouseLeave",["mouseout","mouseover"]);Is("onPointerEnter",["pointerout","pointerover"]);Is("onPointerLeave",["pointerout","pointerover"]);Yr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Yr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Yr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Yr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Yr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Yr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ho="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),m1=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ho));function Pm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,mx(i,e,void 0,t),t.currentTarget=null}function ng(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Pm(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Pm(r,a,c),s=l}}}if(Pl)throw t=Th,Pl=!1,Th=null,t}function ut(t,e){var n=e[Uh];n===void 0&&(n=e[Uh]=new Set);var i=t+"__bubble";n.has(i)||(ig(e,t,2,!1),n.add(i))}function Ku(t,e,n){var i=0;e&&(i|=4),ig(n,t,i,e)}var hl="_reactListening"+Math.random().toString(36).slice(2);function sa(t){if(!t[hl]){t[hl]=!0,u0.forEach(function(n){n!=="selectionchange"&&(m1.has(n)||Ku(n,!1,t),Ku(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[hl]||(e[hl]=!0,Ku("selectionchange",!1,e))}}function ig(t,e,n,i){switch(B0(e)){case 1:var r=Lx;break;case 4:r=Ix;break;default:r=dd}n=r.bind(null,e,n,t),r=void 0,!wh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Qu(t,e,n,i,r){var s=i;if((e&1)===0&&(e&2)===0&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Or(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}b0(function(){var c=s,h=ld(n),f=[];e:{var d=tg.get(t);if(d!==void 0){var g=pd,y=t;switch(t){case"keypress":if(xl(n)===0)break e;case"keydown":case"keyup":g=qx;break;case"focusin":y="focus",g=Zu;break;case"focusout":y="blur",g=Zu;break;case"beforeblur":case"afterblur":g=Zu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=vm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=Ux;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=Jx;break;case j0:case K0:case Q0:g=kx;break;case eg:g=Kx;break;case"scroll":g=Nx;break;case"wheel":g=e1;break;case"copy":case"cut":case"paste":g=Bx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=_m}var _=(e&4)!==0,v=!_&&t==="scroll",u=_?d!==null?d+"Capture":null:d;_=[];for(var m=c,p;m!==null;){p=m;var x=p.stateNode;if(p.tag===5&&x!==null&&(p=x,u!==null&&(x=Qo(m,u),x!=null&&_.push(oa(m,x,p)))),v)break;m=m.return}0<_.length&&(d=new g(d,y,null,n,h),f.push({event:d,listeners:_}))}}if((e&7)===0){e:{if(d=t==="mouseover"||t==="pointerover",g=t==="mouseout"||t==="pointerout",d&&n!==Sh&&(y=n.relatedTarget||n.fromElement)&&(Or(y)||y[Pi]))break e;if((g||d)&&(d=h.window===h?h:(d=h.ownerDocument)?d.defaultView||d.parentWindow:window,g?(y=n.relatedTarget||n.toElement,g=c,y=y?Or(y):null,y!==null&&(v=qr(y),y!==v||y.tag!==5&&y.tag!==6)&&(y=null)):(g=null,y=c),g!==y)){if(_=vm,x="onMouseLeave",u="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(_=_m,x="onPointerLeave",u="onPointerEnter",m="pointer"),v=g==null?d:_s(g),p=y==null?d:_s(y),d=new _(x,m+"leave",g,n,h),d.target=v,d.relatedTarget=p,x=null,Or(h)===c&&(_=new _(u,m+"enter",y,n,h),_.target=p,_.relatedTarget=v,x=_),v=x,g&&y)t:{for(_=g,u=y,m=0,p=_;p;p=fs(p))m++;for(p=0,x=u;x;x=fs(x))p++;for(;0<m-p;)_=fs(_),m--;for(;0<p-m;)u=fs(u),p--;for(;m--;){if(_===u||u!==null&&_===u.alternate)break t;_=fs(_),u=fs(u)}_=null}else _=null;g!==null&&Lm(f,d,g,_,!1),y!==null&&v!==null&&Lm(f,v,y,_,!0)}}e:{if(d=c?_s(c):window,g=d.nodeName&&d.nodeName.toLowerCase(),g==="select"||g==="input"&&d.type==="file")var T=a1;else if(Sm(d))if(Y0)T=h1;else{T=c1;var b=l1}else(g=d.nodeName)&&g.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(T=u1);if(T&&(T=T(t,c))){X0(f,T,n,h);break e}b&&b(t,d,c),t==="focusout"&&(b=d._wrapperState)&&b.controlled&&d.type==="number"&&vh(d,"number",d.value)}switch(b=c?_s(c):window,t){case"focusin":(Sm(b)||b.contentEditable==="true")&&(vs=b,Rh=c,Yo=null);break;case"focusout":Yo=Rh=vs=null;break;case"mousedown":Ph=!0;break;case"contextmenu":case"mouseup":case"dragend":Ph=!1,bm(f,n,h);break;case"selectionchange":if(p1)break;case"keydown":case"keyup":bm(f,n,h)}var C;if(gd)e:{switch(t){case"compositionstart":var N="onCompositionStart";break e;case"compositionend":N="onCompositionEnd";break e;case"compositionupdate":N="onCompositionUpdate";break e}N=void 0}else gs?G0(t,n)&&(N="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(N="onCompositionStart");N&&(V0&&n.locale!=="ko"&&(gs||N!=="onCompositionStart"?N==="onCompositionEnd"&&gs&&(C=H0()):(er=h,fd="value"in er?er.value:er.textContent,gs=!0)),b=Ul(c,N),0<b.length&&(N=new ym(N,t,null,n,h),f.push({event:N,listeners:b}),C?N.data=C:(C=W0(n),C!==null&&(N.data=C)))),(C=n1?i1(t,n):r1(t,n))&&(c=Ul(c,"onBeforeInput"),0<c.length&&(h=new ym("onBeforeInput","beforeinput",null,n,h),f.push({event:h,listeners:c}),h.data=C))}ng(f,e)})}function oa(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Ul(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Qo(t,n),s!=null&&i.unshift(oa(t,s,r)),s=Qo(t,e),s!=null&&i.push(oa(t,s,r))),t=t.return}return i}function fs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Lm(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=Qo(n,s),l!=null&&o.unshift(oa(n,l,a))):r||(l=Qo(n,s),l!=null&&o.push(oa(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var g1=/\r\n?/g,v1=/\u0000|\uFFFD/g;function Im(t){return(typeof t=="string"?t:""+t).replace(g1,`
`).replace(v1,"")}function dl(t,e,n){if(e=Im(e),Im(t)!==e&&n)throw Error(ie(425))}function Ol(){}var Lh=null,Ih=null;function Nh(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Dh=typeof setTimeout=="function"?setTimeout:void 0,y1=typeof clearTimeout=="function"?clearTimeout:void 0,Nm=typeof Promise=="function"?Promise:void 0,_1=typeof queueMicrotask=="function"?queueMicrotask:typeof Nm<"u"?function(t){return Nm.resolve(null).then(t).catch(x1)}:Dh;function x1(t){setTimeout(function(){throw t})}function eh(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),na(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);na(e)}function sr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Dm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Bs=Math.random().toString(36).slice(2),vi="__reactFiber$"+Bs,aa="__reactProps$"+Bs,Pi="__reactContainer$"+Bs,Uh="__reactEvents$"+Bs,M1="__reactListeners$"+Bs,S1="__reactHandles$"+Bs;function Or(t){var e=t[vi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Pi]||n[vi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Dm(t);t!==null;){if(n=t[vi])return n;t=Dm(t)}return e}t=n,n=t.parentNode}return null}function ga(t){return t=t[vi]||t[Pi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function _s(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(ie(33))}function nc(t){return t[aa]||null}var Oh=[],xs=-1;function fr(t){return{current:t}}function ht(t){0>xs||(t.current=Oh[xs],Oh[xs]=null,xs--)}function ct(t,e){xs++,Oh[xs]=t.current,t.current=e}var hr={},tn=fr(hr),_n=fr(!1),Hr=hr;function Ns(t,e){var n=t.type.contextTypes;if(!n)return hr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function xn(t){return t=t.childContextTypes,t!=null}function Fl(){ht(_n),ht(tn)}function Um(t,e,n){if(tn.current!==hr)throw Error(ie(168));ct(tn,e),ct(_n,n)}function rg(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ie(108,lx(t)||"Unknown",r));return _t({},n,i)}function kl(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||hr,Hr=tn.current,ct(tn,t),ct(_n,_n.current),!0}function Om(t,e,n){var i=t.stateNode;if(!i)throw Error(ie(169));n?(t=rg(t,e,Hr),i.__reactInternalMemoizedMergedChildContext=t,ht(_n),ht(tn),ct(tn,t)):ht(_n),ct(_n,n)}var Ti=null,ic=!1,th=!1;function sg(t){Ti===null?Ti=[t]:Ti.push(t)}function E1(t){ic=!0,sg(t)}function pr(){if(!th&&Ti!==null){th=!0;var t=0,e=tt;try{var n=Ti;for(tt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Ti=null,ic=!1}catch(r){throw Ti!==null&&(Ti=Ti.slice(t+1)),P0(cd,pr),r}finally{tt=e,th=!1}}return null}var Ms=[],Ss=0,zl=null,Bl=0,Fn=[],kn=0,Vr=null,bi=1,Ai="";function Dr(t,e){Ms[Ss++]=Bl,Ms[Ss++]=zl,zl=t,Bl=e}function og(t,e,n){Fn[kn++]=bi,Fn[kn++]=Ai,Fn[kn++]=Vr,Vr=t;var i=bi;t=Ai;var r=32-Kn(i)-1;i&=~(1<<r),n+=1;var s=32-Kn(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,bi=1<<32-Kn(e)+r|n<<r|i,Ai=s+t}else bi=1<<s|n<<r|i,Ai=t}function yd(t){t.return!==null&&(Dr(t,1),og(t,1,0))}function _d(t){for(;t===zl;)zl=Ms[--Ss],Ms[Ss]=null,Bl=Ms[--Ss],Ms[Ss]=null;for(;t===Vr;)Vr=Fn[--kn],Fn[kn]=null,Ai=Fn[--kn],Fn[kn]=null,bi=Fn[--kn],Fn[kn]=null}var An=null,bn=null,ft=!1,jn=null;function ag(t,e){var n=zn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Fm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,An=t,bn=sr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,An=t,bn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Vr!==null?{id:bi,overflow:Ai}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=zn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,An=t,bn=null,!0):!1;default:return!1}}function Fh(t){return(t.mode&1)!==0&&(t.flags&128)===0}function kh(t){if(ft){var e=bn;if(e){var n=e;if(!Fm(t,e)){if(Fh(t))throw Error(ie(418));e=sr(n.nextSibling);var i=An;e&&Fm(t,e)?ag(i,n):(t.flags=t.flags&-4097|2,ft=!1,An=t)}}else{if(Fh(t))throw Error(ie(418));t.flags=t.flags&-4097|2,ft=!1,An=t}}}function km(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;An=t}function fl(t){if(t!==An)return!1;if(!ft)return km(t),ft=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Nh(t.type,t.memoizedProps)),e&&(e=bn)){if(Fh(t))throw lg(),Error(ie(418));for(;e;)ag(t,e),e=sr(e.nextSibling)}if(km(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ie(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){bn=sr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}bn=null}}else bn=An?sr(t.stateNode.nextSibling):null;return!0}function lg(){for(var t=bn;t;)t=sr(t.nextSibling)}function Ds(){bn=An=null,ft=!1}function xd(t){jn===null?jn=[t]:jn.push(t)}var w1=Ni.ReactCurrentBatchConfig;function Do(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(ie(309));var i=n.stateNode}if(!i)throw Error(ie(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(ie(284));if(!n._owner)throw Error(ie(290,t))}return t}function pl(t,e){throw t=Object.prototype.toString.call(e),Error(ie(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function zm(t){var e=t._init;return e(t._payload)}function cg(t){function e(u,m){if(t){var p=u.deletions;p===null?(u.deletions=[m],u.flags|=16):p.push(m)}}function n(u,m){if(!t)return null;for(;m!==null;)e(u,m),m=m.sibling;return null}function i(u,m){for(u=new Map;m!==null;)m.key!==null?u.set(m.key,m):u.set(m.index,m),m=m.sibling;return u}function r(u,m){return u=cr(u,m),u.index=0,u.sibling=null,u}function s(u,m,p){return u.index=p,t?(p=u.alternate,p!==null?(p=p.index,p<m?(u.flags|=2,m):p):(u.flags|=2,m)):(u.flags|=1048576,m)}function o(u){return t&&u.alternate===null&&(u.flags|=2),u}function a(u,m,p,x){return m===null||m.tag!==6?(m=lh(p,u.mode,x),m.return=u,m):(m=r(m,p),m.return=u,m)}function l(u,m,p,x){var T=p.type;return T===ms?h(u,m,p.props.children,x,p.key):m!==null&&(m.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Ji&&zm(T)===m.type)?(x=r(m,p.props),x.ref=Do(u,m,p),x.return=u,x):(x=Al(p.type,p.key,p.props,null,u.mode,x),x.ref=Do(u,m,p),x.return=u,x)}function c(u,m,p,x){return m===null||m.tag!==4||m.stateNode.containerInfo!==p.containerInfo||m.stateNode.implementation!==p.implementation?(m=ch(p,u.mode,x),m.return=u,m):(m=r(m,p.children||[]),m.return=u,m)}function h(u,m,p,x,T){return m===null||m.tag!==7?(m=Br(p,u.mode,x,T),m.return=u,m):(m=r(m,p),m.return=u,m)}function f(u,m,p){if(typeof m=="string"&&m!==""||typeof m=="number")return m=lh(""+m,u.mode,p),m.return=u,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Qa:return p=Al(m.type,m.key,m.props,null,u.mode,p),p.ref=Do(u,null,m),p.return=u,p;case ps:return m=ch(m,u.mode,p),m.return=u,m;case Ji:var x=m._init;return f(u,x(m._payload),p)}if(zo(m)||Po(m))return m=Br(m,u.mode,p,null),m.return=u,m;pl(u,m)}return null}function d(u,m,p,x){var T=m!==null?m.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return T!==null?null:a(u,m,""+p,x);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Qa:return p.key===T?l(u,m,p,x):null;case ps:return p.key===T?c(u,m,p,x):null;case Ji:return T=p._init,d(u,m,T(p._payload),x)}if(zo(p)||Po(p))return T!==null?null:h(u,m,p,x,null);pl(u,p)}return null}function g(u,m,p,x,T){if(typeof x=="string"&&x!==""||typeof x=="number")return u=u.get(p)||null,a(m,u,""+x,T);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Qa:return u=u.get(x.key===null?p:x.key)||null,l(m,u,x,T);case ps:return u=u.get(x.key===null?p:x.key)||null,c(m,u,x,T);case Ji:var b=x._init;return g(u,m,p,b(x._payload),T)}if(zo(x)||Po(x))return u=u.get(p)||null,h(m,u,x,T,null);pl(m,x)}return null}function y(u,m,p,x){for(var T=null,b=null,C=m,N=m=0,M=null;C!==null&&N<p.length;N++){C.index>N?(M=C,C=null):M=C.sibling;var w=d(u,C,p[N],x);if(w===null){C===null&&(C=M);break}t&&C&&w.alternate===null&&e(u,C),m=s(w,m,N),b===null?T=w:b.sibling=w,b=w,C=M}if(N===p.length)return n(u,C),ft&&Dr(u,N),T;if(C===null){for(;N<p.length;N++)C=f(u,p[N],x),C!==null&&(m=s(C,m,N),b===null?T=C:b.sibling=C,b=C);return ft&&Dr(u,N),T}for(C=i(u,C);N<p.length;N++)M=g(C,u,N,p[N],x),M!==null&&(t&&M.alternate!==null&&C.delete(M.key===null?N:M.key),m=s(M,m,N),b===null?T=M:b.sibling=M,b=M);return t&&C.forEach(function(k){return e(u,k)}),ft&&Dr(u,N),T}function _(u,m,p,x){var T=Po(p);if(typeof T!="function")throw Error(ie(150));if(p=T.call(p),p==null)throw Error(ie(151));for(var b=T=null,C=m,N=m=0,M=null,w=p.next();C!==null&&!w.done;N++,w=p.next()){C.index>N?(M=C,C=null):M=C.sibling;var k=d(u,C,w.value,x);if(k===null){C===null&&(C=M);break}t&&C&&k.alternate===null&&e(u,C),m=s(k,m,N),b===null?T=k:b.sibling=k,b=k,C=M}if(w.done)return n(u,C),ft&&Dr(u,N),T;if(C===null){for(;!w.done;N++,w=p.next())w=f(u,w.value,x),w!==null&&(m=s(w,m,N),b===null?T=w:b.sibling=w,b=w);return ft&&Dr(u,N),T}for(C=i(u,C);!w.done;N++,w=p.next())w=g(C,u,N,w.value,x),w!==null&&(t&&w.alternate!==null&&C.delete(w.key===null?N:w.key),m=s(w,m,N),b===null?T=w:b.sibling=w,b=w);return t&&C.forEach(function(Y){return e(u,Y)}),ft&&Dr(u,N),T}function v(u,m,p,x){if(typeof p=="object"&&p!==null&&p.type===ms&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case Qa:e:{for(var T=p.key,b=m;b!==null;){if(b.key===T){if(T=p.type,T===ms){if(b.tag===7){n(u,b.sibling),m=r(b,p.props.children),m.return=u,u=m;break e}}else if(b.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Ji&&zm(T)===b.type){n(u,b.sibling),m=r(b,p.props),m.ref=Do(u,b,p),m.return=u,u=m;break e}n(u,b);break}else e(u,b);b=b.sibling}p.type===ms?(m=Br(p.props.children,u.mode,x,p.key),m.return=u,u=m):(x=Al(p.type,p.key,p.props,null,u.mode,x),x.ref=Do(u,m,p),x.return=u,u=x)}return o(u);case ps:e:{for(b=p.key;m!==null;){if(m.key===b)if(m.tag===4&&m.stateNode.containerInfo===p.containerInfo&&m.stateNode.implementation===p.implementation){n(u,m.sibling),m=r(m,p.children||[]),m.return=u,u=m;break e}else{n(u,m);break}else e(u,m);m=m.sibling}m=ch(p,u.mode,x),m.return=u,u=m}return o(u);case Ji:return b=p._init,v(u,m,b(p._payload),x)}if(zo(p))return y(u,m,p,x);if(Po(p))return _(u,m,p,x);pl(u,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,m!==null&&m.tag===6?(n(u,m.sibling),m=r(m,p),m.return=u,u=m):(n(u,m),m=lh(p,u.mode,x),m.return=u,u=m),o(u)):n(u,m)}return v}var Us=cg(!0),ug=cg(!1),Hl=fr(null),Vl=null,Es=null,Md=null;function Sd(){Md=Es=Vl=null}function Ed(t){var e=Hl.current;ht(Hl),t._currentValue=e}function zh(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Ps(t,e){Vl=t,Md=Es=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&e)!==0&&(yn=!0),t.firstContext=null)}function Hn(t){var e=t._currentValue;if(Md!==t)if(t={context:t,memoizedValue:e,next:null},Es===null){if(Vl===null)throw Error(ie(308));Es=t,Vl.dependencies={lanes:0,firstContext:t}}else Es=Es.next=t;return e}var Fr=null;function wd(t){Fr===null?Fr=[t]:Fr.push(t)}function hg(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,wd(e)):(n.next=r.next,r.next=n),e.interleaved=n,Li(t,i)}function Li(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var ji=!1;function Td(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function dg(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ci(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function or(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,(Ke&2)!==0){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Li(t,n)}return r=i.interleaved,r===null?(e.next=e,wd(i)):(e.next=r.next,r.next=e),i.interleaved=e,Li(t,n)}function Ml(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,ud(t,n)}}function Bm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Gl(t,e,n,i){var r=t.updateQueue;ji=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var h=t.alternate;h!==null&&(h=h.updateQueue,a=h.lastBaseUpdate,a!==o&&(a===null?h.firstBaseUpdate=c:a.next=c,h.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;o=0,h=c=l=null,a=s;do{var d=a.lane,g=a.eventTime;if((i&d)===d){h!==null&&(h=h.next={eventTime:g,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var y=t,_=a;switch(d=e,g=n,_.tag){case 1:if(y=_.payload,typeof y=="function"){f=y.call(g,f,d);break e}f=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=_.payload,d=typeof y=="function"?y.call(g,f,d):y,d==null)break e;f=_t({},f,d);break e;case 2:ji=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else g={eventTime:g,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},h===null?(c=h=g,l=f):h=h.next=g,o|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(h===null&&(l=f),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=h,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Wr|=o,t.lanes=o,t.memoizedState=f}}function Hm(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(ie(191,r));r.call(i)}}}var va={},_i=fr(va),la=fr(va),ca=fr(va);function kr(t){if(t===va)throw Error(ie(174));return t}function bd(t,e){switch(ct(ca,e),ct(la,t),ct(_i,va),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:_h(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=_h(e,t)}ht(_i),ct(_i,e)}function Os(){ht(_i),ht(la),ht(ca)}function fg(t){kr(ca.current);var e=kr(_i.current),n=_h(e,t.type);e!==n&&(ct(la,t),ct(_i,n))}function Ad(t){la.current===t&&(ht(_i),ht(la))}var vt=fr(0);function Wl(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var nh=[];function Cd(){for(var t=0;t<nh.length;t++)nh[t]._workInProgressVersionPrimary=null;nh.length=0}var Sl=Ni.ReactCurrentDispatcher,ih=Ni.ReactCurrentBatchConfig,Gr=0,yt=null,Lt=null,kt=null,Xl=!1,qo=!1,ua=0,T1=0;function Kt(){throw Error(ie(321))}function Rd(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!ei(t[n],e[n]))return!1;return!0}function Pd(t,e,n,i,r,s){if(Gr=s,yt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Sl.current=t===null||t.memoizedState===null?R1:P1,t=n(i,r),qo){s=0;do{if(qo=!1,ua=0,25<=s)throw Error(ie(301));s+=1,kt=Lt=null,e.updateQueue=null,Sl.current=L1,t=n(i,r)}while(qo)}if(Sl.current=Yl,e=Lt!==null&&Lt.next!==null,Gr=0,kt=Lt=yt=null,Xl=!1,e)throw Error(ie(300));return t}function Ld(){var t=ua!==0;return ua=0,t}function gi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return kt===null?yt.memoizedState=kt=t:kt=kt.next=t,kt}function Vn(){if(Lt===null){var t=yt.alternate;t=t!==null?t.memoizedState:null}else t=Lt.next;var e=kt===null?yt.memoizedState:kt.next;if(e!==null)kt=e,Lt=t;else{if(t===null)throw Error(ie(310));Lt=t,t={memoizedState:Lt.memoizedState,baseState:Lt.baseState,baseQueue:Lt.baseQueue,queue:Lt.queue,next:null},kt===null?yt.memoizedState=kt=t:kt=kt.next=t}return kt}function ha(t,e){return typeof e=="function"?e(t):e}function rh(t){var e=Vn(),n=e.queue;if(n===null)throw Error(ie(311));n.lastRenderedReducer=t;var i=Lt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var h=c.lane;if((Gr&h)===h)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var f={lane:h,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=f,o=i):l=l.next=f,yt.lanes|=h,Wr|=h}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,ei(i,e.memoizedState)||(yn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,yt.lanes|=s,Wr|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function sh(t){var e=Vn(),n=e.queue;if(n===null)throw Error(ie(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);ei(s,e.memoizedState)||(yn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function pg(){}function mg(t,e){var n=yt,i=Vn(),r=e(),s=!ei(i.memoizedState,r);if(s&&(i.memoizedState=r,yn=!0),i=i.queue,Id(yg.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||kt!==null&&kt.memoizedState.tag&1){if(n.flags|=2048,da(9,vg.bind(null,n,i,r,e),void 0,null),zt===null)throw Error(ie(349));(Gr&30)!==0||gg(n,e,r)}return r}function gg(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=yt.updateQueue,e===null?(e={lastEffect:null,stores:null},yt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function vg(t,e,n,i){e.value=n,e.getSnapshot=i,_g(e)&&xg(t)}function yg(t,e,n){return n(function(){_g(e)&&xg(t)})}function _g(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!ei(t,n)}catch{return!0}}function xg(t){var e=Li(t,1);e!==null&&Qn(e,t,1,-1)}function Vm(t){var e=gi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:t},e.queue=t,t=t.dispatch=C1.bind(null,yt,t),[e.memoizedState,t]}function da(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=yt.updateQueue,e===null?(e={lastEffect:null,stores:null},yt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Mg(){return Vn().memoizedState}function El(t,e,n,i){var r=gi();yt.flags|=t,r.memoizedState=da(1|e,n,void 0,i===void 0?null:i)}function rc(t,e,n,i){var r=Vn();i=i===void 0?null:i;var s=void 0;if(Lt!==null){var o=Lt.memoizedState;if(s=o.destroy,i!==null&&Rd(i,o.deps)){r.memoizedState=da(e,n,s,i);return}}yt.flags|=t,r.memoizedState=da(1|e,n,s,i)}function Gm(t,e){return El(8390656,8,t,e)}function Id(t,e){return rc(2048,8,t,e)}function Sg(t,e){return rc(4,2,t,e)}function Eg(t,e){return rc(4,4,t,e)}function wg(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Tg(t,e,n){return n=n!=null?n.concat([t]):null,rc(4,4,wg.bind(null,e,t),n)}function Nd(){}function bg(t,e){var n=Vn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Rd(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Ag(t,e){var n=Vn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Rd(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Cg(t,e,n){return(Gr&21)===0?(t.baseState&&(t.baseState=!1,yn=!0),t.memoizedState=n):(ei(n,e)||(n=N0(),yt.lanes|=n,Wr|=n,t.baseState=!0),e)}function b1(t,e){var n=tt;tt=n!==0&&4>n?n:4,t(!0);var i=ih.transition;ih.transition={};try{t(!1),e()}finally{tt=n,ih.transition=i}}function Rg(){return Vn().memoizedState}function A1(t,e,n){var i=lr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Pg(t))Lg(e,n);else if(n=hg(t,e,n,i),n!==null){var r=un();Qn(n,t,i,r),Ig(n,e,i)}}function C1(t,e,n){var i=lr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Pg(t))Lg(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,ei(a,o)){var l=e.interleaved;l===null?(r.next=r,wd(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}n=hg(t,e,r,i),n!==null&&(r=un(),Qn(n,t,i,r),Ig(n,e,i))}}function Pg(t){var e=t.alternate;return t===yt||e!==null&&e===yt}function Lg(t,e){qo=Xl=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Ig(t,e,n){if((n&4194240)!==0){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,ud(t,n)}}var Yl={readContext:Hn,useCallback:Kt,useContext:Kt,useEffect:Kt,useImperativeHandle:Kt,useInsertionEffect:Kt,useLayoutEffect:Kt,useMemo:Kt,useReducer:Kt,useRef:Kt,useState:Kt,useDebugValue:Kt,useDeferredValue:Kt,useTransition:Kt,useMutableSource:Kt,useSyncExternalStore:Kt,useId:Kt,unstable_isNewReconciler:!1},R1={readContext:Hn,useCallback:function(t,e){return gi().memoizedState=[t,e===void 0?null:e],t},useContext:Hn,useEffect:Gm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,El(4194308,4,wg.bind(null,e,t),n)},useLayoutEffect:function(t,e){return El(4194308,4,t,e)},useInsertionEffect:function(t,e){return El(4,2,t,e)},useMemo:function(t,e){var n=gi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=gi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=A1.bind(null,yt,t),[i.memoizedState,t]},useRef:function(t){var e=gi();return t={current:t},e.memoizedState=t},useState:Vm,useDebugValue:Nd,useDeferredValue:function(t){return gi().memoizedState=t},useTransition:function(){var t=Vm(!1),e=t[0];return t=b1.bind(null,t[1]),gi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=yt,r=gi();if(ft){if(n===void 0)throw Error(ie(407));n=n()}else{if(n=e(),zt===null)throw Error(ie(349));(Gr&30)!==0||gg(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Gm(yg.bind(null,i,s,t),[t]),i.flags|=2048,da(9,vg.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=gi(),e=zt.identifierPrefix;if(ft){var n=Ai,i=bi;n=(i&~(1<<32-Kn(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=ua++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=T1++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},P1={readContext:Hn,useCallback:bg,useContext:Hn,useEffect:Id,useImperativeHandle:Tg,useInsertionEffect:Sg,useLayoutEffect:Eg,useMemo:Ag,useReducer:rh,useRef:Mg,useState:function(){return rh(ha)},useDebugValue:Nd,useDeferredValue:function(t){var e=Vn();return Cg(e,Lt.memoizedState,t)},useTransition:function(){var t=rh(ha)[0],e=Vn().memoizedState;return[t,e]},useMutableSource:pg,useSyncExternalStore:mg,useId:Rg,unstable_isNewReconciler:!1},L1={readContext:Hn,useCallback:bg,useContext:Hn,useEffect:Id,useImperativeHandle:Tg,useInsertionEffect:Sg,useLayoutEffect:Eg,useMemo:Ag,useReducer:sh,useRef:Mg,useState:function(){return sh(ha)},useDebugValue:Nd,useDeferredValue:function(t){var e=Vn();return Lt===null?e.memoizedState=t:Cg(e,Lt.memoizedState,t)},useTransition:function(){var t=sh(ha)[0],e=Vn().memoizedState;return[t,e]},useMutableSource:pg,useSyncExternalStore:mg,useId:Rg,unstable_isNewReconciler:!1};function Zn(t,e){if(t&&t.defaultProps){e=_t({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Bh(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:_t({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var sc={isMounted:function(t){return(t=t._reactInternals)?qr(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=un(),r=lr(t),s=Ci(i,r);s.payload=e,n!=null&&(s.callback=n),e=or(t,s,r),e!==null&&(Qn(e,t,r,i),Ml(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=un(),r=lr(t),s=Ci(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=or(t,s,r),e!==null&&(Qn(e,t,r,i),Ml(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=un(),i=lr(t),r=Ci(n,i);r.tag=2,e!=null&&(r.callback=e),e=or(t,r,i),e!==null&&(Qn(e,t,i,n),Ml(e,t,i))}};function Wm(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!ra(n,i)||!ra(r,s):!0}function Ng(t,e,n){var i=!1,r=hr,s=e.contextType;return typeof s=="object"&&s!==null?s=Hn(s):(r=xn(e)?Hr:tn.current,i=e.contextTypes,s=(i=i!=null)?Ns(t,r):hr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=sc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Xm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&sc.enqueueReplaceState(e,e.state,null)}function Hh(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Td(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Hn(s):(s=xn(e)?Hr:tn.current,r.context=Ns(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Bh(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&sc.enqueueReplaceState(r,r.state,null),Gl(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Fs(t,e){try{var n="",i=e;do n+=ax(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function oh(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Vh(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var I1=typeof WeakMap=="function"?WeakMap:Map;function Dg(t,e,n){n=Ci(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){$l||($l=!0,Kh=i),Vh(t,e)},n}function Ug(t,e,n){n=Ci(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Vh(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Vh(t,e),typeof i!="function"&&(ar===null?ar=new Set([this]):ar.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function Ym(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new I1;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=Y1.bind(null,t,e,n),e.then(t,t))}function qm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function $m(t,e,n,i,r){return(t.mode&1)===0?(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Ci(-1,1),e.tag=2,or(n,e,1))),n.lanes|=1),t):(t.flags|=65536,t.lanes=r,t)}var N1=Ni.ReactCurrentOwner,yn=!1;function cn(t,e,n,i){e.child=t===null?ug(e,null,n,i):Us(e,t.child,n,i)}function Zm(t,e,n,i,r){n=n.render;var s=e.ref;return Ps(e,r),i=Pd(t,e,n,i,s,r),n=Ld(),t!==null&&!yn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ii(t,e,r)):(ft&&n&&yd(e),e.flags|=1,cn(t,e,i,r),e.child)}function Jm(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Hd(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,Og(t,e,s,i,r)):(t=Al(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,(t.lanes&r)===0){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:ra,n(o,i)&&t.ref===e.ref)return Ii(t,e,r)}return e.flags|=1,t=cr(s,i),t.ref=e.ref,t.return=e,e.child=t}function Og(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(ra(s,i)&&t.ref===e.ref)if(yn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)(t.flags&131072)!==0&&(yn=!0);else return e.lanes=t.lanes,Ii(t,e,r)}return Gh(t,e,n,i,r)}function Fg(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if((e.mode&1)===0)e.memoizedState={baseLanes:0,cachePool:null,transitions:null},ct(Ts,Tn),Tn|=n;else{if((n&1073741824)===0)return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,ct(Ts,Tn),Tn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,ct(Ts,Tn),Tn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,ct(Ts,Tn),Tn|=i;return cn(t,e,r,n),e.child}function kg(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Gh(t,e,n,i,r){var s=xn(n)?Hr:tn.current;return s=Ns(e,s),Ps(e,r),n=Pd(t,e,n,i,s,r),i=Ld(),t!==null&&!yn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ii(t,e,r)):(ft&&i&&yd(e),e.flags|=1,cn(t,e,n,r),e.child)}function jm(t,e,n,i,r){if(xn(n)){var s=!0;kl(e)}else s=!1;if(Ps(e,r),e.stateNode===null)wl(t,e),Ng(e,n,i),Hh(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=Hn(c):(c=xn(n)?Hr:tn.current,c=Ns(e,c));var h=n.getDerivedStateFromProps,f=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&Xm(e,o,i,c),ji=!1;var d=e.memoizedState;o.state=d,Gl(e,i,o,r),l=e.memoizedState,a!==i||d!==l||_n.current||ji?(typeof h=="function"&&(Bh(e,n,h,i),l=e.memoizedState),(a=ji||Wm(e,n,a,i,d,l,c))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,dg(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:Zn(e.type,a),o.props=c,f=e.pendingProps,d=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=Hn(l):(l=xn(n)?Hr:tn.current,l=Ns(e,l));var g=n.getDerivedStateFromProps;(h=typeof g=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||d!==l)&&Xm(e,o,i,l),ji=!1,d=e.memoizedState,o.state=d,Gl(e,i,o,r);var y=e.memoizedState;a!==f||d!==y||_n.current||ji?(typeof g=="function"&&(Bh(e,n,g,i),y=e.memoizedState),(c=ji||Wm(e,n,c,i,d,y,l)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,y,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,y,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=y),o.props=i,o.state=y,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return Wh(t,e,n,i,s,r)}function Wh(t,e,n,i,r,s){kg(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Om(e,n,!1),Ii(t,e,s);i=e.stateNode,N1.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=Us(e,t.child,null,s),e.child=Us(e,null,a,s)):cn(t,e,a,s),e.memoizedState=i.state,r&&Om(e,n,!0),e.child}function zg(t){var e=t.stateNode;e.pendingContext?Um(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Um(t,e.context,!1),bd(t,e.containerInfo)}function Km(t,e,n,i,r){return Ds(),xd(r),e.flags|=256,cn(t,e,n,i),e.child}var Xh={dehydrated:null,treeContext:null,retryLane:0};function Yh(t){return{baseLanes:t,cachePool:null,transitions:null}}function Bg(t,e,n){var i=e.pendingProps,r=vt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),ct(vt,r&1),t===null)return kh(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((e.mode&1)===0?e.lanes=1:t.data==="$!"?e.lanes=8:e.lanes=1073741824,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},(i&1)===0&&s!==null?(s.childLanes=0,s.pendingProps=o):s=lc(o,i,0,null),t=Br(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Yh(n),e.memoizedState=Xh,t):Dd(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return D1(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return(o&1)===0&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=cr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=cr(a,s):(s=Br(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?Yh(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=Xh,i}return s=t.child,t=s.sibling,i=cr(s,{mode:"visible",children:i.children}),(e.mode&1)===0&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Dd(t,e){return e=lc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function ml(t,e,n,i){return i!==null&&xd(i),Us(e,t.child,null,n),t=Dd(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function D1(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=oh(Error(ie(422))),ml(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=lc({mode:"visible",children:i.children},r,0,null),s=Br(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,(e.mode&1)!==0&&Us(e,t.child,null,o),e.child.memoizedState=Yh(o),e.memoizedState=Xh,s);if((e.mode&1)===0)return ml(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(ie(419)),i=oh(s,i,void 0),ml(t,e,o,i)}if(a=(o&t.childLanes)!==0,yn||a){if(i=zt,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=(r&(i.suspendedLanes|o))!==0?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Li(t,r),Qn(i,t,r,-1))}return Bd(),i=oh(Error(ie(421))),ml(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=q1.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,bn=sr(r.nextSibling),An=e,ft=!0,jn=null,t!==null&&(Fn[kn++]=bi,Fn[kn++]=Ai,Fn[kn++]=Vr,bi=t.id,Ai=t.overflow,Vr=e),e=Dd(e,i.children),e.flags|=4096,e)}function Qm(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),zh(t.return,e,n)}function ah(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function Hg(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(cn(t,e,i.children,n),i=vt.current,(i&2)!==0)i=i&1|2,e.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Qm(t,n,e);else if(t.tag===19)Qm(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(ct(vt,i),(e.mode&1)===0)e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Wl(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),ah(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Wl(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}ah(e,!0,n,null,s);break;case"together":ah(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function wl(t,e){(e.mode&1)===0&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Ii(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Wr|=e.lanes,(n&e.childLanes)===0)return null;if(t!==null&&e.child!==t.child)throw Error(ie(153));if(e.child!==null){for(t=e.child,n=cr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=cr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function U1(t,e,n){switch(e.tag){case 3:zg(e),Ds();break;case 5:fg(e);break;case 1:xn(e.type)&&kl(e);break;case 4:bd(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;ct(Hl,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(ct(vt,vt.current&1),e.flags|=128,null):(n&e.child.childLanes)!==0?Bg(t,e,n):(ct(vt,vt.current&1),t=Ii(t,e,n),t!==null?t.sibling:null);ct(vt,vt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,(t.flags&128)!==0){if(i)return Hg(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),ct(vt,vt.current),i)break;return null;case 22:case 23:return e.lanes=0,Fg(t,e,n)}return Ii(t,e,n)}var Vg,qh,Gg,Wg;Vg=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};qh=function(){};Gg=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,kr(_i.current);var s=null;switch(n){case"input":r=mh(t,r),i=mh(t,i),s=[];break;case"select":r=_t({},r,{value:void 0}),i=_t({},i,{value:void 0}),s=[];break;case"textarea":r=yh(t,r),i=yh(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Ol)}xh(n,i);var o;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(jo.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r?.[c],i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(jo.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&ut("scroll",t),s||a===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};Wg=function(t,e,n,i){n!==i&&(e.flags|=4)};function Uo(t,e){if(!ft)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Qt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function O1(t,e,n){var i=e.pendingProps;switch(_d(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qt(e),null;case 1:return xn(e.type)&&Fl(),Qt(e),null;case 3:return i=e.stateNode,Os(),ht(_n),ht(tn),Cd(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(fl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,jn!==null&&(td(jn),jn=null))),qh(t,e),Qt(e),null;case 5:Ad(e);var r=kr(ca.current);if(n=e.type,t!==null&&e.stateNode!=null)Gg(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ie(166));return Qt(e),null}if(t=kr(_i.current),fl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[vi]=e,i[aa]=s,t=(e.mode&1)!==0,n){case"dialog":ut("cancel",i),ut("close",i);break;case"iframe":case"object":case"embed":ut("load",i);break;case"video":case"audio":for(r=0;r<Ho.length;r++)ut(Ho[r],i);break;case"source":ut("error",i);break;case"img":case"image":case"link":ut("error",i),ut("load",i);break;case"details":ut("toggle",i);break;case"input":am(i,s),ut("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},ut("invalid",i);break;case"textarea":cm(i,s),ut("invalid",i)}xh(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&dl(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&dl(i.textContent,a,t),r=["children",""+a]):jo.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&ut("scroll",i)}switch(n){case"input":el(i),lm(i,s,!0);break;case"textarea":el(i),um(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Ol)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=y0(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[vi]=e,t[aa]=i,Vg(t,e,!1,!1),e.stateNode=t;e:{switch(o=Mh(n,i),n){case"dialog":ut("cancel",t),ut("close",t),r=i;break;case"iframe":case"object":case"embed":ut("load",t),r=i;break;case"video":case"audio":for(r=0;r<Ho.length;r++)ut(Ho[r],t);r=i;break;case"source":ut("error",t),r=i;break;case"img":case"image":case"link":ut("error",t),ut("load",t),r=i;break;case"details":ut("toggle",t),r=i;break;case"input":am(t,i),r=mh(t,i),ut("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=_t({},i,{value:void 0}),ut("invalid",t);break;case"textarea":cm(t,i),r=yh(t,i),ut("invalid",t);break;default:r=i}xh(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?M0(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&_0(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Ko(t,l):typeof l=="number"&&Ko(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(jo.hasOwnProperty(s)?l!=null&&s==="onScroll"&&ut("scroll",t):l!=null&&rd(t,s,l,o))}switch(n){case"input":el(t),lm(t,i,!1);break;case"textarea":el(t),um(t);break;case"option":i.value!=null&&t.setAttribute("value",""+ur(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?bs(t,!!i.multiple,s,!1):i.defaultValue!=null&&bs(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Ol)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Qt(e),null;case 6:if(t&&e.stateNode!=null)Wg(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ie(166));if(n=kr(ca.current),kr(_i.current),fl(e)){if(i=e.stateNode,n=e.memoizedProps,i[vi]=e,(s=i.nodeValue!==n)&&(t=An,t!==null))switch(t.tag){case 3:dl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&dl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[vi]=e,e.stateNode=i}return Qt(e),null;case 13:if(ht(vt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(ft&&bn!==null&&(e.mode&1)!==0&&(e.flags&128)===0)lg(),Ds(),e.flags|=98560,s=!1;else if(s=fl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(ie(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ie(317));s[vi]=e}else Ds(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Qt(e),s=!1}else jn!==null&&(td(jn),jn=null),s=!0;if(!s)return e.flags&65536?e:null}return(e.flags&128)!==0?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,(e.mode&1)!==0&&(t===null||(vt.current&1)!==0?It===0&&(It=3):Bd())),e.updateQueue!==null&&(e.flags|=4),Qt(e),null);case 4:return Os(),qh(t,e),t===null&&sa(e.stateNode.containerInfo),Qt(e),null;case 10:return Ed(e.type._context),Qt(e),null;case 17:return xn(e.type)&&Fl(),Qt(e),null;case 19:if(ht(vt),s=e.memoizedState,s===null)return Qt(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Uo(s,!1);else{if(It!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(o=Wl(t),o!==null){for(e.flags|=128,Uo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return ct(vt,vt.current&1|2),e.child}t=t.sibling}s.tail!==null&&bt()>ks&&(e.flags|=128,i=!0,Uo(s,!1),e.lanes=4194304)}else{if(!i)if(t=Wl(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Uo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!ft)return Qt(e),null}else 2*bt()-s.renderingStartTime>ks&&n!==1073741824&&(e.flags|=128,i=!0,Uo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=bt(),e.sibling=null,n=vt.current,ct(vt,i?n&1|2:n&1),e):(Qt(e),null);case 22:case 23:return zd(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&(e.mode&1)!==0?(Tn&1073741824)!==0&&(Qt(e),e.subtreeFlags&6&&(e.flags|=8192)):Qt(e),null;case 24:return null;case 25:return null}throw Error(ie(156,e.tag))}function F1(t,e){switch(_d(e),e.tag){case 1:return xn(e.type)&&Fl(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Os(),ht(_n),ht(tn),Cd(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 5:return Ad(e),null;case 13:if(ht(vt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ie(340));Ds()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return ht(vt),null;case 4:return Os(),null;case 10:return Ed(e.type._context),null;case 22:case 23:return zd(),null;case 24:return null;default:return null}}var gl=!1,en=!1,k1=typeof WeakSet=="function"?WeakSet:Set,ge=null;function ws(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Et(t,e,i)}else n.current=null}function $h(t,e,n){try{n()}catch(i){Et(t,e,i)}}var e0=!1;function z1(t,e){if(Lh=Nl,t=Z0(),vd(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,c=0,h=0,f=t,d=null;t:for(;;){for(var g;f!==n||r!==0&&f.nodeType!==3||(a=o+r),f!==s||i!==0&&f.nodeType!==3||(l=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(g=f.firstChild)!==null;)d=f,f=g;for(;;){if(f===t)break t;if(d===n&&++c===r&&(a=o),d===s&&++h===i&&(l=o),(g=f.nextSibling)!==null)break;f=d,d=f.parentNode}f=g}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ih={focusedElem:t,selectionRange:n},Nl=!1,ge=e;ge!==null;)if(e=ge,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,ge=t;else for(;ge!==null;){e=ge;try{var y=e.alternate;if((e.flags&1024)!==0)switch(e.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var _=y.memoizedProps,v=y.memoizedState,u=e.stateNode,m=u.getSnapshotBeforeUpdate(e.elementType===e.type?_:Zn(e.type,_),v);u.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var p=e.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ie(163))}}catch(x){Et(e,e.return,x)}if(t=e.sibling,t!==null){t.return=e.return,ge=t;break}ge=e.return}return y=e0,e0=!1,y}function $o(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&$h(e,n,s)}r=r.next}while(r!==i)}}function oc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Zh(t){var e=t.ref;if(e!==null){var n=t.stateNode;t.tag,t=n,typeof e=="function"?e(t):e.current=t}}function Xg(t){var e=t.alternate;e!==null&&(t.alternate=null,Xg(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[vi],delete e[aa],delete e[Uh],delete e[M1],delete e[S1])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Yg(t){return t.tag===5||t.tag===3||t.tag===4}function t0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Yg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Jh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Ol));else if(i!==4&&(t=t.child,t!==null))for(Jh(t,e,n),t=t.sibling;t!==null;)Jh(t,e,n),t=t.sibling}function jh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(jh(t,e,n),t=t.sibling;t!==null;)jh(t,e,n),t=t.sibling}var Wt=null,Jn=!1;function Zi(t,e,n){for(n=n.child;n!==null;)qg(t,e,n),n=n.sibling}function qg(t,e,n){if(yi&&typeof yi.onCommitFiberUnmount=="function")try{yi.onCommitFiberUnmount(Kl,n)}catch{}switch(n.tag){case 5:en||ws(n,e);case 6:var i=Wt,r=Jn;Wt=null,Zi(t,e,n),Wt=i,Jn=r,Wt!==null&&(Jn?(t=Wt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Wt.removeChild(n.stateNode));break;case 18:Wt!==null&&(Jn?(t=Wt,n=n.stateNode,t.nodeType===8?eh(t.parentNode,n):t.nodeType===1&&eh(t,n),na(t)):eh(Wt,n.stateNode));break;case 4:i=Wt,r=Jn,Wt=n.stateNode.containerInfo,Jn=!0,Zi(t,e,n),Wt=i,Jn=r;break;case 0:case 11:case 14:case 15:if(!en&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&((s&2)!==0||(s&4)!==0)&&$h(n,e,o),r=r.next}while(r!==i)}Zi(t,e,n);break;case 1:if(!en&&(ws(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Et(n,e,a)}Zi(t,e,n);break;case 21:Zi(t,e,n);break;case 22:n.mode&1?(en=(i=en)||n.memoizedState!==null,Zi(t,e,n),en=i):Zi(t,e,n);break;default:Zi(t,e,n)}}function n0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new k1),e.forEach(function(i){var r=$1.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function $n(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Wt=a.stateNode,Jn=!1;break e;case 3:Wt=a.stateNode.containerInfo,Jn=!0;break e;case 4:Wt=a.stateNode.containerInfo,Jn=!0;break e}a=a.return}if(Wt===null)throw Error(ie(160));qg(s,o,r),Wt=null,Jn=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Et(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)$g(e,t),e=e.sibling}function $g(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if($n(e,t),mi(t),i&4){try{$o(3,t,t.return),oc(3,t)}catch(_){Et(t,t.return,_)}try{$o(5,t,t.return)}catch(_){Et(t,t.return,_)}}break;case 1:$n(e,t),mi(t),i&512&&n!==null&&ws(n,n.return);break;case 5:if($n(e,t),mi(t),i&512&&n!==null&&ws(n,n.return),t.flags&32){var r=t.stateNode;try{Ko(r,"")}catch(_){Et(t,t.return,_)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&g0(r,s),Mh(a,o);var c=Mh(a,s);for(o=0;o<l.length;o+=2){var h=l[o],f=l[o+1];h==="style"?M0(r,f):h==="dangerouslySetInnerHTML"?_0(r,f):h==="children"?Ko(r,f):rd(r,h,f,c)}switch(a){case"input":gh(r,s);break;case"textarea":v0(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var g=s.value;g!=null?bs(r,!!s.multiple,g,!1):d!==!!s.multiple&&(s.defaultValue!=null?bs(r,!!s.multiple,s.defaultValue,!0):bs(r,!!s.multiple,s.multiple?[]:"",!1))}r[aa]=s}catch(_){Et(t,t.return,_)}}break;case 6:if($n(e,t),mi(t),i&4){if(t.stateNode===null)throw Error(ie(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(_){Et(t,t.return,_)}}break;case 3:if($n(e,t),mi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{na(e.containerInfo)}catch(_){Et(t,t.return,_)}break;case 4:$n(e,t),mi(t);break;case 13:$n(e,t),mi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Fd=bt())),i&4&&n0(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(en=(c=en)||h,$n(e,t),en=c):$n(e,t),mi(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!h&&(t.mode&1)!==0)for(ge=t,h=t.child;h!==null;){for(f=ge=h;ge!==null;){switch(d=ge,g=d.child,d.tag){case 0:case 11:case 14:case 15:$o(4,d,d.return);break;case 1:ws(d,d.return);var y=d.stateNode;if(typeof y.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,y.props=e.memoizedProps,y.state=e.memoizedState,y.componentWillUnmount()}catch(_){Et(i,n,_)}}break;case 5:ws(d,d.return);break;case 22:if(d.memoizedState!==null){r0(f);continue}}g!==null?(g.return=d,ge=g):r0(f)}h=h.sibling}e:for(h=null,f=t;;){if(f.tag===5){if(h===null){h=f;try{r=f.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=x0("display",o))}catch(_){Et(t,t.return,_)}}}else if(f.tag===6){if(h===null)try{f.stateNode.nodeValue=c?"":f.memoizedProps}catch(_){Et(t,t.return,_)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;h===f&&(h=null),f=f.return}h===f&&(h=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:$n(e,t),mi(t),i&4&&n0(t);break;case 21:break;default:$n(e,t),mi(t)}}function mi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(Yg(n)){var i=n;break e}n=n.return}throw Error(ie(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ko(r,""),i.flags&=-33);var s=t0(t);jh(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=t0(t);Jh(t,a,o);break;default:throw Error(ie(161))}}catch(l){Et(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function B1(t,e,n){ge=t,Zg(t,e,n)}function Zg(t,e,n){for(var i=(t.mode&1)!==0;ge!==null;){var r=ge,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||gl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||en;a=gl;var c=en;if(gl=o,(en=l)&&!c)for(ge=r;ge!==null;)o=ge,l=o.child,o.tag===22&&o.memoizedState!==null?s0(r):l!==null?(l.return=o,ge=l):s0(r);for(;s!==null;)ge=s,Zg(s,e,n),s=s.sibling;ge=r,gl=a,en=c}i0(t,e,n)}else(r.subtreeFlags&8772)!==0&&s!==null?(s.return=r,ge=s):i0(t,e,n)}}function i0(t){for(;ge!==null;){var e=ge;if((e.flags&8772)!==0){var n=e.alternate;try{if((e.flags&8772)!==0)switch(e.tag){case 0:case 11:case 15:en||oc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!en)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Zn(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Hm(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Hm(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var h=c.memoizedState;if(h!==null){var f=h.dehydrated;f!==null&&na(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ie(163))}en||e.flags&512&&Zh(e)}catch(d){Et(e,e.return,d)}}if(e===t){ge=null;break}if(n=e.sibling,n!==null){n.return=e.return,ge=n;break}ge=e.return}}function r0(t){for(;ge!==null;){var e=ge;if(e===t){ge=null;break}var n=e.sibling;if(n!==null){n.return=e.return,ge=n;break}ge=e.return}}function s0(t){for(;ge!==null;){var e=ge;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{oc(4,e)}catch(l){Et(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Et(e,r,l)}}var s=e.return;try{Zh(e)}catch(l){Et(e,s,l)}break;case 5:var o=e.return;try{Zh(e)}catch(l){Et(e,o,l)}}}catch(l){Et(e,e.return,l)}if(e===t){ge=null;break}var a=e.sibling;if(a!==null){a.return=e.return,ge=a;break}ge=e.return}}var H1=Math.ceil,ql=Ni.ReactCurrentDispatcher,Ud=Ni.ReactCurrentOwner,Bn=Ni.ReactCurrentBatchConfig,Ke=0,zt=null,Rt=null,Xt=0,Tn=0,Ts=fr(0),It=0,fa=null,Wr=0,ac=0,Od=0,Zo=null,vn=null,Fd=0,ks=1/0,wi=null,$l=!1,Kh=null,ar=null,vl=!1,tr=null,Zl=0,Jo=0,Qh=null,Tl=-1,bl=0;function un(){return(Ke&6)!==0?bt():Tl!==-1?Tl:Tl=bt()}function lr(t){return(t.mode&1)===0?1:(Ke&2)!==0&&Xt!==0?Xt&-Xt:w1.transition!==null?(bl===0&&(bl=N0()),bl):(t=tt,t!==0||(t=window.event,t=t===void 0?16:B0(t.type)),t)}function Qn(t,e,n,i){if(50<Jo)throw Jo=0,Qh=null,Error(ie(185));pa(t,n,i),((Ke&2)===0||t!==zt)&&(t===zt&&((Ke&2)===0&&(ac|=n),It===4&&Qi(t,Xt)),Mn(t,i),n===1&&Ke===0&&(e.mode&1)===0&&(ks=bt()+500,ic&&pr()))}function Mn(t,e){var n=t.callbackNode;bx(t,e);var i=Il(t,t===zt?Xt:0);if(i===0)n!==null&&fm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&fm(n),e===1)t.tag===0?E1(o0.bind(null,t)):sg(o0.bind(null,t)),_1(function(){(Ke&6)===0&&pr()}),n=null;else{switch(D0(i)){case 1:n=cd;break;case 4:n=L0;break;case 16:n=Ll;break;case 536870912:n=I0;break;default:n=Ll}n=iv(n,Jg.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function Jg(t,e){if(Tl=-1,bl=0,(Ke&6)!==0)throw Error(ie(327));var n=t.callbackNode;if(Ls()&&t.callbackNode!==n)return null;var i=Il(t,t===zt?Xt:0);if(i===0)return null;if((i&30)!==0||(i&t.expiredLanes)!==0||e)e=Jl(t,i);else{e=i;var r=Ke;Ke|=2;var s=Kg();(zt!==t||Xt!==e)&&(wi=null,ks=bt()+500,zr(t,e));do try{W1();break}catch(a){jg(t,a)}while(!0);Sd(),ql.current=s,Ke=r,Rt!==null?e=0:(zt=null,Xt=0,e=It)}if(e!==0){if(e===2&&(r=bh(t),r!==0&&(i=r,e=ed(t,r))),e===1)throw n=fa,zr(t,0),Qi(t,i),Mn(t,bt()),n;if(e===6)Qi(t,i);else{if(r=t.current.alternate,(i&30)===0&&!V1(r)&&(e=Jl(t,i),e===2&&(s=bh(t),s!==0&&(i=s,e=ed(t,s))),e===1))throw n=fa,zr(t,0),Qi(t,i),Mn(t,bt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(ie(345));case 2:Ur(t,vn,wi);break;case 3:if(Qi(t,i),(i&130023424)===i&&(e=Fd+500-bt(),10<e)){if(Il(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){un(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Dh(Ur.bind(null,t,vn,wi),e);break}Ur(t,vn,wi);break;case 4:if(Qi(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-Kn(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=bt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*H1(i/1960))-i,10<i){t.timeoutHandle=Dh(Ur.bind(null,t,vn,wi),i);break}Ur(t,vn,wi);break;case 5:Ur(t,vn,wi);break;default:throw Error(ie(329))}}}return Mn(t,bt()),t.callbackNode===n?Jg.bind(null,t):null}function ed(t,e){var n=Zo;return t.current.memoizedState.isDehydrated&&(zr(t,e).flags|=256),t=Jl(t,e),t!==2&&(e=vn,vn=n,e!==null&&td(e)),t}function td(t){vn===null?vn=t:vn.push.apply(vn,t)}function V1(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!ei(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Qi(t,e){for(e&=~Od,e&=~ac,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Kn(e),i=1<<n;t[n]=-1,e&=~i}}function o0(t){if((Ke&6)!==0)throw Error(ie(327));Ls();var e=Il(t,0);if((e&1)===0)return Mn(t,bt()),null;var n=Jl(t,e);if(t.tag!==0&&n===2){var i=bh(t);i!==0&&(e=i,n=ed(t,i))}if(n===1)throw n=fa,zr(t,0),Qi(t,e),Mn(t,bt()),n;if(n===6)throw Error(ie(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Ur(t,vn,wi),Mn(t,bt()),null}function kd(t,e){var n=Ke;Ke|=1;try{return t(e)}finally{Ke=n,Ke===0&&(ks=bt()+500,ic&&pr())}}function Xr(t){tr!==null&&tr.tag===0&&(Ke&6)===0&&Ls();var e=Ke;Ke|=1;var n=Bn.transition,i=tt;try{if(Bn.transition=null,tt=1,t)return t()}finally{tt=i,Bn.transition=n,Ke=e,(Ke&6)===0&&pr()}}function zd(){Tn=Ts.current,ht(Ts)}function zr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,y1(n)),Rt!==null)for(n=Rt.return;n!==null;){var i=n;switch(_d(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Fl();break;case 3:Os(),ht(_n),ht(tn),Cd();break;case 5:Ad(i);break;case 4:Os();break;case 13:ht(vt);break;case 19:ht(vt);break;case 10:Ed(i.type._context);break;case 22:case 23:zd()}n=n.return}if(zt=t,Rt=t=cr(t.current,null),Xt=Tn=e,It=0,fa=null,Od=ac=Wr=0,vn=Zo=null,Fr!==null){for(e=0;e<Fr.length;e++)if(n=Fr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}Fr=null}return t}function jg(t,e){do{var n=Rt;try{if(Sd(),Sl.current=Yl,Xl){for(var i=yt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Xl=!1}if(Gr=0,kt=Lt=yt=null,qo=!1,ua=0,Ud.current=null,n===null||n.return===null){It=1,fa=e,Rt=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=Xt,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,h=a,f=h.tag;if((h.mode&1)===0&&(f===0||f===11||f===15)){var d=h.alternate;d?(h.updateQueue=d.updateQueue,h.memoizedState=d.memoizedState,h.lanes=d.lanes):(h.updateQueue=null,h.memoizedState=null)}var g=qm(o);if(g!==null){g.flags&=-257,$m(g,o,a,s,e),g.mode&1&&Ym(s,c,e),e=g,l=c;var y=e.updateQueue;if(y===null){var _=new Set;_.add(l),e.updateQueue=_}else y.add(l);break e}else{if((e&1)===0){Ym(s,c,e),Bd();break e}l=Error(ie(426))}}else if(ft&&a.mode&1){var v=qm(o);if(v!==null){(v.flags&65536)===0&&(v.flags|=256),$m(v,o,a,s,e),xd(Fs(l,a));break e}}s=l=Fs(l,a),It!==4&&(It=2),Zo===null?Zo=[s]:Zo.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var u=Dg(s,l,e);Bm(s,u);break e;case 1:a=l;var m=s.type,p=s.stateNode;if((s.flags&128)===0&&(typeof m.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(ar===null||!ar.has(p)))){s.flags|=65536,e&=-e,s.lanes|=e;var x=Ug(s,a,e);Bm(s,x);break e}}s=s.return}while(s!==null)}ev(n)}catch(T){e=T,Rt===n&&n!==null&&(Rt=n=n.return);continue}break}while(!0)}function Kg(){var t=ql.current;return ql.current=Yl,t===null?Yl:t}function Bd(){(It===0||It===3||It===2)&&(It=4),zt===null||(Wr&268435455)===0&&(ac&268435455)===0||Qi(zt,Xt)}function Jl(t,e){var n=Ke;Ke|=2;var i=Kg();(zt!==t||Xt!==e)&&(wi=null,zr(t,e));do try{G1();break}catch(r){jg(t,r)}while(!0);if(Sd(),Ke=n,ql.current=i,Rt!==null)throw Error(ie(261));return zt=null,Xt=0,It}function G1(){for(;Rt!==null;)Qg(Rt)}function W1(){for(;Rt!==null&&!vx();)Qg(Rt)}function Qg(t){var e=nv(t.alternate,t,Tn);t.memoizedProps=t.pendingProps,e===null?ev(t):Rt=e,Ud.current=null}function ev(t){var e=t;do{var n=e.alternate;if(t=e.return,(e.flags&32768)===0){if(n=O1(n,e,Tn),n!==null){Rt=n;return}}else{if(n=F1(n,e),n!==null){n.flags&=32767,Rt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{It=6,Rt=null;return}}if(e=e.sibling,e!==null){Rt=e;return}Rt=e=t}while(e!==null);It===0&&(It=5)}function Ur(t,e,n){var i=tt,r=Bn.transition;try{Bn.transition=null,tt=1,X1(t,e,n,i)}finally{Bn.transition=r,tt=i}return null}function X1(t,e,n,i){do Ls();while(tr!==null);if((Ke&6)!==0)throw Error(ie(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(ie(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(Ax(t,s),t===zt&&(Rt=zt=null,Xt=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||vl||(vl=!0,iv(Ll,function(){return Ls(),null})),s=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||s){s=Bn.transition,Bn.transition=null;var o=tt;tt=1;var a=Ke;Ke|=4,Ud.current=null,z1(t,n),$g(n,t),f1(Ih),Nl=!!Lh,Ih=Lh=null,t.current=n,B1(n,t,r),yx(),Ke=a,tt=o,Bn.transition=s}else t.current=n;if(vl&&(vl=!1,tr=t,Zl=r),s=t.pendingLanes,s===0&&(ar=null),Mx(n.stateNode,i),Mn(t,bt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if($l)throw $l=!1,t=Kh,Kh=null,t;return(Zl&1)!==0&&t.tag!==0&&Ls(),s=t.pendingLanes,(s&1)!==0?t===Qh?Jo++:(Jo=0,Qh=t):Jo=0,pr(),null}function Ls(){if(tr!==null){var t=D0(Zl),e=Bn.transition,n=tt;try{if(Bn.transition=null,tt=16>t?16:t,tr===null)var i=!1;else{if(t=tr,tr=null,Zl=0,(Ke&6)!==0)throw Error(ie(331));var r=Ke;for(Ke|=4,ge=t.current;ge!==null;){var s=ge,o=s.child;if((ge.flags&16)!==0){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(ge=c;ge!==null;){var h=ge;switch(h.tag){case 0:case 11:case 15:$o(8,h,s)}var f=h.child;if(f!==null)f.return=h,ge=f;else for(;ge!==null;){h=ge;var d=h.sibling,g=h.return;if(Xg(h),h===c){ge=null;break}if(d!==null){d.return=g,ge=d;break}ge=g}}}var y=s.alternate;if(y!==null){var _=y.child;if(_!==null){y.child=null;do{var v=_.sibling;_.sibling=null,_=v}while(_!==null)}}ge=s}}if((s.subtreeFlags&2064)!==0&&o!==null)o.return=s,ge=o;else e:for(;ge!==null;){if(s=ge,(s.flags&2048)!==0)switch(s.tag){case 0:case 11:case 15:$o(9,s,s.return)}var u=s.sibling;if(u!==null){u.return=s.return,ge=u;break e}ge=s.return}}var m=t.current;for(ge=m;ge!==null;){o=ge;var p=o.child;if((o.subtreeFlags&2064)!==0&&p!==null)p.return=o,ge=p;else e:for(o=m;ge!==null;){if(a=ge,(a.flags&2048)!==0)try{switch(a.tag){case 0:case 11:case 15:oc(9,a)}}catch(T){Et(a,a.return,T)}if(a===o){ge=null;break e}var x=a.sibling;if(x!==null){x.return=a.return,ge=x;break e}ge=a.return}}if(Ke=r,pr(),yi&&typeof yi.onPostCommitFiberRoot=="function")try{yi.onPostCommitFiberRoot(Kl,t)}catch{}i=!0}return i}finally{tt=n,Bn.transition=e}}return!1}function a0(t,e,n){e=Fs(n,e),e=Dg(t,e,1),t=or(t,e,1),e=un(),t!==null&&(pa(t,1,e),Mn(t,e))}function Et(t,e,n){if(t.tag===3)a0(t,t,n);else for(;e!==null;){if(e.tag===3){a0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(ar===null||!ar.has(i))){t=Fs(n,t),t=Ug(e,t,1),e=or(e,t,1),t=un(),e!==null&&(pa(e,1,t),Mn(e,t));break}}e=e.return}}function Y1(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=un(),t.pingedLanes|=t.suspendedLanes&n,zt===t&&(Xt&n)===n&&(It===4||It===3&&(Xt&130023424)===Xt&&500>bt()-Fd?zr(t,0):Od|=n),Mn(t,e)}function tv(t,e){e===0&&((t.mode&1)===0?e=1:(e=il,il<<=1,(il&130023424)===0&&(il=4194304)));var n=un();t=Li(t,e),t!==null&&(pa(t,e,n),Mn(t,n))}function q1(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),tv(t,n)}function $1(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(ie(314))}i!==null&&i.delete(e),tv(t,n)}var nv;nv=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||_n.current)yn=!0;else{if((t.lanes&n)===0&&(e.flags&128)===0)return yn=!1,U1(t,e,n);yn=(t.flags&131072)!==0}else yn=!1,ft&&(e.flags&1048576)!==0&&og(e,Bl,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;wl(t,e),t=e.pendingProps;var r=Ns(e,tn.current);Ps(e,n),r=Pd(null,e,i,t,r,n);var s=Ld();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,xn(i)?(s=!0,kl(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Td(e),r.updater=sc,e.stateNode=r,r._reactInternals=e,Hh(e,i,t,n),e=Wh(null,e,i,!0,s,n)):(e.tag=0,ft&&s&&yd(e),cn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(wl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=J1(i),t=Zn(i,t),r){case 0:e=Gh(null,e,i,t,n);break e;case 1:e=jm(null,e,i,t,n);break e;case 11:e=Zm(null,e,i,t,n);break e;case 14:e=Jm(null,e,i,Zn(i.type,t),n);break e}throw Error(ie(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Zn(i,r),Gh(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Zn(i,r),jm(t,e,i,r,n);case 3:e:{if(zg(e),t===null)throw Error(ie(387));i=e.pendingProps,s=e.memoizedState,r=s.element,dg(t,e),Gl(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Fs(Error(ie(423)),e),e=Km(t,e,i,n,r);break e}else if(i!==r){r=Fs(Error(ie(424)),e),e=Km(t,e,i,n,r);break e}else for(bn=sr(e.stateNode.containerInfo.firstChild),An=e,ft=!0,jn=null,n=ug(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ds(),i===r){e=Ii(t,e,n);break e}cn(t,e,i,n)}e=e.child}return e;case 5:return fg(e),t===null&&kh(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Nh(i,r)?o=null:s!==null&&Nh(i,s)&&(e.flags|=32),kg(t,e),cn(t,e,o,n),e.child;case 6:return t===null&&kh(e),null;case 13:return Bg(t,e,n);case 4:return bd(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Us(e,null,i,n):cn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Zn(i,r),Zm(t,e,i,r,n);case 7:return cn(t,e,e.pendingProps,n),e.child;case 8:return cn(t,e,e.pendingProps.children,n),e.child;case 12:return cn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,ct(Hl,i._currentValue),i._currentValue=o,s!==null)if(ei(s.value,o)){if(s.children===r.children&&!_n.current){e=Ii(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Ci(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var h=c.pending;h===null?l.next=l:(l.next=h.next,h.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),zh(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(ie(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),zh(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}cn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Ps(e,n),r=Hn(r),i=i(r),e.flags|=1,cn(t,e,i,n),e.child;case 14:return i=e.type,r=Zn(i,e.pendingProps),r=Zn(i.type,r),Jm(t,e,i,r,n);case 15:return Og(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Zn(i,r),wl(t,e),e.tag=1,xn(i)?(t=!0,kl(e)):t=!1,Ps(e,n),Ng(e,i,r),Hh(e,i,r,n),Wh(null,e,i,!0,t,n);case 19:return Hg(t,e,n);case 22:return Fg(t,e,n)}throw Error(ie(156,e.tag))};function iv(t,e){return P0(t,e)}function Z1(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function zn(t,e,n,i){return new Z1(t,e,n,i)}function Hd(t){return t=t.prototype,!(!t||!t.isReactComponent)}function J1(t){if(typeof t=="function")return Hd(t)?1:0;if(t!=null){if(t=t.$$typeof,t===od)return 11;if(t===ad)return 14}return 2}function cr(t,e){var n=t.alternate;return n===null?(n=zn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Al(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")Hd(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case ms:return Br(n.children,r,s,e);case sd:o=8,r|=8;break;case hh:return t=zn(12,n,e,r|2),t.elementType=hh,t.lanes=s,t;case dh:return t=zn(13,n,e,r),t.elementType=dh,t.lanes=s,t;case fh:return t=zn(19,n,e,r),t.elementType=fh,t.lanes=s,t;case f0:return lc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case h0:o=10;break e;case d0:o=9;break e;case od:o=11;break e;case ad:o=14;break e;case Ji:o=16,i=null;break e}throw Error(ie(130,t==null?t:typeof t,""))}return e=zn(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Br(t,e,n,i){return t=zn(7,t,i,e),t.lanes=n,t}function lc(t,e,n,i){return t=zn(22,t,i,e),t.elementType=f0,t.lanes=n,t.stateNode={isHidden:!1},t}function lh(t,e,n){return t=zn(6,t,null,e),t.lanes=n,t}function ch(t,e,n){return e=zn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function j1(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Yu(0),this.expirationTimes=Yu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Yu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Vd(t,e,n,i,r,s,o,a,l){return t=new j1(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=zn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Td(s),t}function K1(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ps,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function rv(t){if(!t)return hr;t=t._reactInternals;e:{if(qr(t)!==t||t.tag!==1)throw Error(ie(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(xn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ie(171))}if(t.tag===1){var n=t.type;if(xn(n))return rg(t,n,e)}return e}function sv(t,e,n,i,r,s,o,a,l){return t=Vd(n,i,!0,t,r,s,o,a,l),t.context=rv(null),n=t.current,i=un(),r=lr(n),s=Ci(i,r),s.callback=e??null,or(n,s,r),t.current.lanes=r,pa(t,r,i),Mn(t,i),t}function cc(t,e,n,i){var r=e.current,s=un(),o=lr(r);return n=rv(n),e.context===null?e.context=n:e.pendingContext=n,e=Ci(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=or(r,e,o),t!==null&&(Qn(t,r,o,s),Ml(t,r,o)),o}function jl(t){return t=t.current,t.child?(t.child.tag===5,t.child.stateNode):null}function l0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Gd(t,e){l0(t,e),(t=t.alternate)&&l0(t,e)}function Q1(){return null}var ov=typeof reportError=="function"?reportError:function(t){console.error(t)};function Wd(t){this._internalRoot=t}uc.prototype.render=Wd.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ie(409));cc(t,e,null,null)};uc.prototype.unmount=Wd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Xr(function(){cc(null,t,null,null)}),e[Pi]=null}};function uc(t){this._internalRoot=t}uc.prototype.unstable_scheduleHydration=function(t){if(t){var e=F0();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Ki.length&&e!==0&&e<Ki[n].priority;n++);Ki.splice(n,0,t),n===0&&z0(t)}};function Xd(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function hc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function c0(){}function eM(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=jl(o);s.call(c)}}var o=sv(e,i,t,0,null,!1,!1,"",c0);return t._reactRootContainer=o,t[Pi]=o.current,sa(t.nodeType===8?t.parentNode:t),Xr(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=jl(l);a.call(c)}}var l=Vd(t,0,!1,null,null,!1,!1,"",c0);return t._reactRootContainer=l,t[Pi]=l.current,sa(t.nodeType===8?t.parentNode:t),Xr(function(){cc(e,l,n,i)}),l}function dc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=jl(o);a.call(l)}}cc(e,o,t,r)}else o=eM(n,e,t,r,i);return jl(o)}U0=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Bo(e.pendingLanes);n!==0&&(ud(e,n|1),Mn(e,bt()),(Ke&6)===0&&(ks=bt()+500,pr()))}break;case 13:Xr(function(){var i=Li(t,1);if(i!==null){var r=un();Qn(i,t,1,r)}}),Gd(t,1)}};hd=function(t){if(t.tag===13){var e=Li(t,134217728);if(e!==null){var n=un();Qn(e,t,134217728,n)}Gd(t,134217728)}};O0=function(t){if(t.tag===13){var e=lr(t),n=Li(t,e);if(n!==null){var i=un();Qn(n,t,e,i)}Gd(t,e)}};F0=function(){return tt};k0=function(t,e){var n=tt;try{return tt=t,e()}finally{tt=n}};Eh=function(t,e,n){switch(e){case"input":if(gh(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=nc(i);if(!r)throw Error(ie(90));m0(i),gh(i,r)}}}break;case"textarea":v0(t,n);break;case"select":e=n.value,e!=null&&bs(t,!!n.multiple,e,!1)}};w0=kd;T0=Xr;var tM={usingClientEntryPoint:!1,Events:[ga,_s,nc,S0,E0,kd]},Oo={findFiberByHostInstance:Or,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},nM={bundleType:Oo.bundleType,version:Oo.version,rendererPackageName:Oo.rendererPackageName,rendererConfig:Oo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ni.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=C0(t),t===null?null:t.stateNode},findFiberByHostInstance:Oo.findFiberByHostInstance||Q1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Fo=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Fo.isDisabled&&Fo.supportsFiber))try{Kl=Fo.inject(nM),yi=Fo}catch{}var Fo;Pn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=tM;Pn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Xd(e))throw Error(ie(200));return K1(t,e,null,n)};Pn.createRoot=function(t,e){if(!Xd(t))throw Error(ie(299));var n=!1,i="",r=ov;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Vd(t,1,!1,null,null,n,!1,i,r),t[Pi]=e.current,sa(t.nodeType===8?t.parentNode:t),new Wd(e)};Pn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ie(188)):(t=Object.keys(t).join(","),Error(ie(268,t)));return t=C0(e),t=t===null?null:t.stateNode,t};Pn.flushSync=function(t){return Xr(t)};Pn.hydrate=function(t,e,n){if(!hc(e))throw Error(ie(200));return dc(null,t,e,!0,n)};Pn.hydrateRoot=function(t,e,n){if(!Xd(t))throw Error(ie(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=ov;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=sv(e,null,t,1,n??null,r,!1,s,o),t[Pi]=e.current,sa(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new uc(e)};Pn.render=function(t,e,n){if(!hc(e))throw Error(ie(200));return dc(null,t,e,!1,n)};Pn.unmountComponentAtNode=function(t){if(!hc(t))throw Error(ie(40));return t._reactRootContainer?(Xr(function(){dc(null,null,t,!1,function(){t._reactRootContainer=null,t[Pi]=null})}),!0):!1};Pn.unstable_batchedUpdates=kd;Pn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!hc(n))throw Error(ie(200));if(t==null||t._reactInternals===void 0)throw Error(ie(38));return dc(t,e,n,!1,i)};Pn.version="18.3.1-next-f1338f8080-20240426"});var uv=Ir((GA,cv)=>{"use strict";function lv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(lv)}catch(t){console.error(t)}}lv(),cv.exports=av()});var dv=Ir(Yd=>{"use strict";var hv=uv();Yd.createRoot=hv.createRoot,Yd.hydrateRoot=hv.hydrateRoot;var WA});var A_=Au(qa()),C_=Au(dv());var S=Au(qa());var iM=0,fv=1,rM=2;var By=1,sM=2,zi=3,Tr=0,Sn=1,Nn=2;var Sr=0,uo=1,pv=2,mv=3,gv=4,oM=5,Qr=100,aM=101,lM=102,vv=103,yv=104,cM=200,uM=201,hM=202,dM=203,Tf=204,bf=205,fM=206,pM=207,mM=208,gM=209,vM=210,yM=211,_M=212,xM=213,MM=214,SM=0,EM=1,wM=2,Bc=3,TM=4,bM=5,AM=6,CM=7,up=0,RM=1,PM=2,Er=0,LM=1,IM=2,NM=3,DM=4,UM=5,OM=6;var Hy=300,po=301,mo=302,Af=303,Cf=304,vu=306,Rf=1e3,ri=1001,Pf=1002,pn=1003,_v=1004;var qd=1005;var Wn=1006,FM=1007;var La=1008;var wr=1009,kM=1010,zM=1011,hp=1012,Vy=1013,xr=1014,Mr=1015,Ia=1016,Gy=1017,Wy=1018,ns=1020,BM=1021,si=1023,HM=1024,VM=1025,is=1026,go=1027,GM=1028,Xy=1029,WM=1030,Yy=1031,qy=1033,$d=33776,Zd=33777,Jd=33778,jd=33779,xv=35840,Mv=35841,Sv=35842,Ev=35843,$y=36196,wv=37492,Tv=37496,bv=37808,Av=37809,Cv=37810,Rv=37811,Pv=37812,Lv=37813,Iv=37814,Nv=37815,Dv=37816,Uv=37817,Ov=37818,Fv=37819,kv=37820,zv=37821,Kd=36492,Bv=36494,Hv=36495,XM=36283,Vv=36284,Gv=36285,Wv=36286;var Hc=2300,Vc=2301,Qd=2302,Xv=2400,Yv=2401,qv=2402;var Zy=3e3,rs=3001,YM=3200,qM=3201,Jy=0,$M=1,Xn="",At="srgb",Gi="srgb-linear",dp="display-p3",yu="display-p3-linear",Gc="linear",dt="srgb",Wc="rec709",Xc="p3";var Hs=7680;var $v=519,ZM=512,JM=513,jM=514,jy=515,KM=516,QM=517,eS=518,tS=519,Lf=35044;var Zv="300 es",If=1035,Hi=2e3,Yc=2001,br=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jv=1234567,Aa=Math.PI/180,Na=180/Math.PI;function Vi(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[t&255]+nn[t>>8&255]+nn[t>>16&255]+nn[t>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[n&63|128]+nn[n>>8&255]+"-"+nn[n>>16&255]+nn[n>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function mn(t,e,n){return Math.max(e,Math.min(n,t))}function fp(t,e){return(t%e+e)%e}function nS(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function iS(t,e,n){return t!==e?(n-t)/(e-t):0}function Ca(t,e,n){return(1-n)*t+n*e}function rS(t,e,n,i){return Ca(t,e,1-Math.exp(-n*i))}function sS(t,e=1){return e-Math.abs(fp(t,e*2)-e)}function oS(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function aS(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function lS(t,e){return t+Math.floor(Math.random()*(e-t+1))}function cS(t,e){return t+Math.random()*(e-t)}function uS(t){return t*(.5-Math.random())}function hS(t){t!==void 0&&(Jv=t);let e=Jv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dS(t){return t*Aa}function fS(t){return t*Na}function Nf(t){return(t&t-1)===0&&t!==0}function pS(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function qc(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function mS(t,e,n,i,r){let s=Math.cos,o=Math.sin,a=s(n/2),l=o(n/2),c=s((e+i)/2),h=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),g=s((i-e)/2),y=o((i-e)/2);switch(r){case"XYX":t.set(a*h,l*f,l*d,a*c);break;case"YZY":t.set(l*d,a*h,l*f,a*c);break;case"ZXZ":t.set(l*f,l*d,a*h,a*c);break;case"XZX":t.set(a*h,l*y,l*g,a*c);break;case"YXY":t.set(l*g,a*h,l*y,a*c);break;case"ZYZ":t.set(l*y,l*g,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Mi(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function it(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var Ky={DEG2RAD:Aa,RAD2DEG:Na,generateUUID:Vi,clamp:mn,euclideanModulo:fp,mapLinear:nS,inverseLerp:iS,lerp:Ca,damp:rS,pingpong:sS,smoothstep:oS,smootherstep:aS,randInt:lS,randFloat:cS,randFloatSpread:uS,seededRandom:hS,degToRad:dS,radToDeg:fS,isPowerOfTwo:Nf,ceilPowerOfTwo:pS,floorPowerOfTwo:qc,setQuaternionFromProperEuler:mS,normalize:it,denormalize:Mi},ke=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(mn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class t{constructor(e,n,i,r,s,o,a,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],g=i[5],y=i[8],_=r[0],v=r[3],u=r[6],m=r[1],p=r[4],x=r[7],T=r[2],b=r[5],C=r[8];return s[0]=o*_+a*m+l*T,s[3]=o*v+a*p+l*b,s[6]=o*u+a*x+l*C,s[1]=c*_+h*m+f*T,s[4]=c*v+h*p+f*b,s[7]=c*u+h*x+f*C,s[2]=d*_+g*m+y*T,s[5]=d*v+g*p+y*b,s[8]=d*u+g*x+y*C,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return n*o*h-n*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,d=a*l-h*s,g=c*s-o*l,y=n*f+i*d+r*g;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/y;return e[0]=f*_,e[1]=(r*c-h*i)*_,e[2]=(a*i-r*o)*_,e[3]=d*_,e[4]=(h*n-r*l)*_,e[5]=(r*s-a*n)*_,e[6]=g*_,e[7]=(i*l-c*n)*_,e[8]=(o*n-i*s)*_,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(ef.makeScale(e,n)),this}rotate(e){return this.premultiply(ef.makeRotation(-e)),this}translate(e,n){return this.premultiply(ef.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ef=new $e;function Qy(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function $c(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function gS(){let t=$c("canvas");return t.style.display="block",t}var jv={};function Ra(t){t in jv||(jv[t]=!0,console.warn(t))}var Kv=new $e().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Qv=new $e().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),fc={[Gi]:{transfer:Gc,primaries:Wc,toReference:t=>t,fromReference:t=>t},[At]:{transfer:dt,primaries:Wc,toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[yu]:{transfer:Gc,primaries:Xc,toReference:t=>t.applyMatrix3(Qv),fromReference:t=>t.applyMatrix3(Kv)},[dp]:{transfer:dt,primaries:Xc,toReference:t=>t.convertSRGBToLinear().applyMatrix3(Qv),fromReference:t=>t.applyMatrix3(Kv).convertLinearToSRGB()}},vS=new Set([Gi,yu]),rt={enabled:!0,_workingColorSpace:Gi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!vS.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;let i=fc[e].toReference,r=fc[n].fromReference;return r(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return fc[t].primaries},getTransfer:function(t){return t===Xn?Gc:fc[t].transfer}};function ho(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function tf(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Vs,Zc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vs===void 0&&(Vs=$c("canvas")),Vs.width=e.width,Vs.height=e.height;let i=Vs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Vs}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=$c("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ho(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ho(n[i]/255)*255):n[i]=ho(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yS=0,Jc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yS++}),this.uuid=Vi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(nf(r[o].image)):s.push(nf(r[o]))}else s=nf(r);i.url=s}return n||(e.images[this.uuid]=i),i}};function nf(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Zc.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _S=0,Yn=class t extends br{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=ri,r=ri,s=Wn,o=La,a=si,l=wr,c=t.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_S++}),this.uuid=Vi(),this.name="",this.source=new Jc(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Ra("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===rs?At:Xn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rf:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case Pf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rf:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case Pf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ra("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===At?rs:Zy}set encoding(e){Ra("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===rs?At:Xn}};Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=Hy;Yn.DEFAULT_ANISOTROPY=1;var Ht=class t{constructor(e=0,n=0,i=0,r=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],g=l[5],y=l[9],_=l[2],v=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(y-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(y+v)<.1&&Math.abs(c+g+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let p=(c+1)/2,x=(g+1)/2,T=(u+1)/2,b=(h+d)/4,C=(f+_)/4,N=(y+v)/4;return p>x&&p>T?p<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(p),r=b/i,s=C/i):x>T?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=b/r,s=N/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=C/s,r=N/s),this.set(i,r,s,n),this}let m=Math.sqrt((v-y)*(v-y)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(m)<.001&&(m=1),this.x=(v-y)/m,this.y=(f-_)/m,this.z=(d-h)/m,this.w=Math.acos((c+g+u-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Df=class extends br{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Ht(0,0,e,n),this.scissorTest=!1,this.viewport=new Ht(0,0,e,n);let r={width:e,height:n,depth:1};i.encoding!==void 0&&(Ra("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===rs?At:Xn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Yn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,n,i=1){(this.width!==e||this.height!==n||this.depth!==i)&&(this.width=e,this.height=n,this.depth=i,this.texture.image.width=e,this.texture.image.height=n,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let n=Object.assign({},e.texture.image);return this.texture.source=new Jc(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wi=class extends Df{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},jc=class extends Yn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Uf=class extends Yn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ar=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3],d=s[o+0],g=s[o+1],y=s[o+2],_=s[o+3];if(a===0){e[n+0]=l,e[n+1]=c,e[n+2]=h,e[n+3]=f;return}if(a===1){e[n+0]=d,e[n+1]=g,e[n+2]=y,e[n+3]=_;return}if(f!==_||l!==d||c!==g||h!==y){let v=1-a,u=l*d+c*g+h*y+f*_,m=u>=0?1:-1,p=1-u*u;if(p>Number.EPSILON){let T=Math.sqrt(p),b=Math.atan2(T,u*m);v=Math.sin(v*b)/T,a=Math.sin(a*b)/T}let x=a*m;if(l=l*v+d*x,c=c*v+g*x,h=h*v+y*x,f=f*v+_*x,v===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=T,c*=T,h*=T,f*=T}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[o],d=s[o+1],g=s[o+2],y=s[o+3];return e[n]=a*y+h*f+l*g-c*d,e[n+1]=l*y+h*d+c*f-a*g,e[n+2]=c*y+h*g+a*d-l*f,e[n+3]=h*y-a*f-l*d-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),f=a(s/2),d=l(i/2),g=l(r/2),y=l(s/2);switch(o){case"XYZ":this._x=d*h*f+c*g*y,this._y=c*g*f-d*h*y,this._z=c*h*y+d*g*f,this._w=c*h*f-d*g*y;break;case"YXZ":this._x=d*h*f+c*g*y,this._y=c*g*f-d*h*y,this._z=c*h*y-d*g*f,this._w=c*h*f+d*g*y;break;case"ZXY":this._x=d*h*f-c*g*y,this._y=c*g*f+d*h*y,this._z=c*h*y+d*g*f,this._w=c*h*f-d*g*y;break;case"ZYX":this._x=d*h*f-c*g*y,this._y=c*g*f+d*h*y,this._z=c*h*y-d*g*f,this._w=c*h*f+d*g*y;break;case"YZX":this._x=d*h*f+c*g*y,this._y=c*g*f+d*h*y,this._z=c*h*y-d*g*f,this._w=c*h*f-d*g*y;break;case"XZY":this._x=d*h*f-c*g*y,this._y=c*g*f-d*h*y,this._z=c*h*y+d*g*f,this._w=c*h*f+d*g*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],f=n[10],d=i+a+f;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(h-l)*g,this._y=(s-c)*g,this._z=(o-r)*g}else if(i>a&&i>f){let g=2*Math.sqrt(1+i-a-f);this._w=(h-l)/g,this._x=.25*g,this._y=(r+o)/g,this._z=(s+c)/g}else if(a>f){let g=2*Math.sqrt(1+a-i-f);this._w=(s-c)/g,this._x=(r+o)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+f-i-a);this._w=(o-r)/g,this._x=(s+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mn(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let g=1-n;return this._w=g*o+n*this._w,this._x=g*i+n*this._x,this._y=g*r+n*this._y,this._z=g*s+n*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-n)*h)/c,d=Math.sin(n*h)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=Math.random(),n=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(n*Math.cos(r),i*Math.sin(s),i*Math.cos(s),n*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(ey.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(ey.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*n-s*r),f=2*(s*i-o*n);return this.x=n+l*c+o*f-a*h,this.y=i+l*h+a*c-s*f,this.z=r+l*f+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return rf.copy(this).projectOnVector(e),this.sub(rf)}reflect(e){return this.sub(rf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(mn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(n),this.y=i*Math.sin(n),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rf=new U,ey=new Ar,Xi=class{constructor(e=new U(1/0,1/0,1/0),n=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ti.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ti.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=ti.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ti):ti.fromBufferAttribute(s,o),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pc.copy(i.boundingBox)),pc.applyMatrix4(e.matrixWorld),this.union(pc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ya),mc.subVectors(this.max,ya),Gs.subVectors(e.a,ya),Ws.subVectors(e.b,ya),Xs.subVectors(e.c,ya),mr.subVectors(Ws,Gs),gr.subVectors(Xs,Ws),$r.subVectors(Gs,Xs);let n=[0,-mr.z,mr.y,0,-gr.z,gr.y,0,-$r.z,$r.y,mr.z,0,-mr.x,gr.z,0,-gr.x,$r.z,0,-$r.x,-mr.y,mr.x,0,-gr.y,gr.x,0,-$r.y,$r.x,0];return!sf(n,Gs,Ws,Xs,mc)||(n=[1,0,0,0,1,0,0,0,1],!sf(n,Gs,Ws,Xs,mc))?!1:(gc.crossVectors(mr,gr),n=[gc.x,gc.y,gc.z],sf(n,Gs,Ws,Xs,mc))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Di=[new U,new U,new U,new U,new U,new U,new U,new U],ti=new U,pc=new Xi,Gs=new U,Ws=new U,Xs=new U,mr=new U,gr=new U,$r=new U,ya=new U,mc=new U,gc=new U,Zr=new U;function sf(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Zr.fromArray(t,s);let a=r.x*Math.abs(Zr.x)+r.y*Math.abs(Zr.y)+r.z*Math.abs(Zr.z),l=e.dot(Zr),c=n.dot(Zr),h=i.dot(Zr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var xS=new Xi,_a=new U,of=new U,ss=class{constructor(e=new U,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):xS.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_a.subVectors(e,this.center);let n=_a.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(_a,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(of.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_a.copy(e.center).add(of)),this.expandByPoint(_a.copy(e.center).sub(of))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ui=new U,af=new U,vc=new U,vr=new U,lf=new U,yc=new U,cf=new U,Of=class{constructor(e=new U,n=new U(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Ui.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,n),Ui.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){af.copy(e).add(n).multiplyScalar(.5),vc.copy(n).sub(e).normalize(),vr.copy(this.origin).sub(af);let s=e.distanceTo(n)*.5,o=-this.direction.dot(vc),a=vr.dot(this.direction),l=-vr.dot(vc),c=vr.lengthSq(),h=Math.abs(1-o*o),f,d,g,y;if(h>0)if(f=o*l-a,d=o*a-l,y=s*h,f>=0)if(d>=-y)if(d<=y){let _=1/h;f*=_,d*=_,g=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*l)+c;else d<=-y?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),g=-f*f+d*(d+2*l)+c):d<=y?(f=0,d=Math.min(Math.max(-s,-l),s),g=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),g=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(af).addScaledVector(vc,d),g}intersectSphere(e,n){Ui.subVectors(e.center,this.origin);let i=Ui.dot(this.direction),r=Ui.dot(Ui)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,n,i,r,s){lf.subVectors(n,e),yc.subVectors(i,e),cf.crossVectors(lf,yc);let o=this.direction.dot(cf),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vr.subVectors(this.origin,e);let l=a*this.direction.dot(yc.crossVectors(vr,yc));if(l<0)return null;let c=a*this.direction.dot(lf.cross(vr));if(c<0||l+c>o)return null;let h=-a*vr.dot(cf);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class t{constructor(e,n,i,r,s,o,a,l,c,h,f,d,g,y,_,v){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,h,f,d,g,y,_,v)}set(e,n,i,r,s,o,a,l,c,h,f,d,g,y,_,v){let u=this.elements;return u[0]=e,u[4]=n,u[8]=i,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=g,u[7]=y,u[11]=_,u[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,r=1/Ys.setFromMatrixColumn(e,0).length(),s=1/Ys.setFromMatrixColumn(e,1).length(),o=1/Ys.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*h,g=o*f,y=a*h,_=a*f;n[0]=l*h,n[4]=-l*f,n[8]=c,n[1]=g+y*c,n[5]=d-_*c,n[9]=-a*l,n[2]=_-d*c,n[6]=y+g*c,n[10]=o*l}else if(e.order==="YXZ"){let d=l*h,g=l*f,y=c*h,_=c*f;n[0]=d+_*a,n[4]=y*a-g,n[8]=o*c,n[1]=o*f,n[5]=o*h,n[9]=-a,n[2]=g*a-y,n[6]=_+d*a,n[10]=o*l}else if(e.order==="ZXY"){let d=l*h,g=l*f,y=c*h,_=c*f;n[0]=d-_*a,n[4]=-o*f,n[8]=y+g*a,n[1]=g+y*a,n[5]=o*h,n[9]=_-d*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){let d=o*h,g=o*f,y=a*h,_=a*f;n[0]=l*h,n[4]=y*c-g,n[8]=d*c+_,n[1]=l*f,n[5]=_*c+d,n[9]=g*c-y,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){let d=o*l,g=o*c,y=a*l,_=a*c;n[0]=l*h,n[4]=_-d*f,n[8]=y*f+g,n[1]=f,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=g*f+y,n[10]=d-_*f}else if(e.order==="XZY"){let d=o*l,g=o*c,y=a*l,_=a*c;n[0]=l*h,n[4]=-f,n[8]=c*h,n[1]=d*f+_,n[5]=o*h,n[9]=g*f-y,n[2]=y*f-g,n[6]=a*h,n[10]=_*f+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(MS,e,SS)}lookAt(e,n,i){let r=this.elements;return Ln.subVectors(e,n),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),yr.crossVectors(i,Ln),yr.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),yr.crossVectors(i,Ln)),yr.normalize(),_c.crossVectors(Ln,yr),r[0]=yr.x,r[4]=_c.x,r[8]=Ln.x,r[1]=yr.y,r[5]=_c.y,r[9]=Ln.y,r[2]=yr.z,r[6]=_c.z,r[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],g=i[13],y=i[2],_=i[6],v=i[10],u=i[14],m=i[3],p=i[7],x=i[11],T=i[15],b=r[0],C=r[4],N=r[8],M=r[12],w=r[1],k=r[5],Y=r[9],ee=r[13],D=r[2],L=r[6],X=r[10],J=r[14],Z=r[3],z=r[7],$=r[11],Q=r[15];return s[0]=o*b+a*w+l*D+c*Z,s[4]=o*C+a*k+l*L+c*z,s[8]=o*N+a*Y+l*X+c*$,s[12]=o*M+a*ee+l*J+c*Q,s[1]=h*b+f*w+d*D+g*Z,s[5]=h*C+f*k+d*L+g*z,s[9]=h*N+f*Y+d*X+g*$,s[13]=h*M+f*ee+d*J+g*Q,s[2]=y*b+_*w+v*D+u*Z,s[6]=y*C+_*k+v*L+u*z,s[10]=y*N+_*Y+v*X+u*$,s[14]=y*M+_*ee+v*J+u*Q,s[3]=m*b+p*w+x*D+T*Z,s[7]=m*C+p*k+x*L+T*z,s[11]=m*N+p*Y+x*X+T*$,s[15]=m*M+p*ee+x*J+T*Q,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],g=e[14],y=e[3],_=e[7],v=e[11],u=e[15];return y*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*g-i*l*g)+_*(+n*l*g-n*c*d+s*o*d-r*o*g+r*c*h-s*l*h)+v*(+n*c*f-n*a*g-s*o*f+i*o*g+s*a*h-i*c*h)+u*(-r*a*h-n*l*f+n*a*d+r*o*f-i*o*d+i*l*h)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],g=e[11],y=e[12],_=e[13],v=e[14],u=e[15],m=f*v*c-_*d*c+_*l*g-a*v*g-f*l*u+a*d*u,p=y*d*c-h*v*c-y*l*g+o*v*g+h*l*u-o*d*u,x=h*_*c-y*f*c+y*a*g-o*_*g-h*a*u+o*f*u,T=y*f*l-h*_*l-y*a*d+o*_*d+h*a*v-o*f*v,b=n*m+i*p+r*x+s*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/b;return e[0]=m*C,e[1]=(_*d*s-f*v*s-_*r*g+i*v*g+f*r*u-i*d*u)*C,e[2]=(a*v*s-_*l*s+_*r*c-i*v*c-a*r*u+i*l*u)*C,e[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*g-i*l*g)*C,e[4]=p*C,e[5]=(h*v*s-y*d*s+y*r*g-n*v*g-h*r*u+n*d*u)*C,e[6]=(y*l*s-o*v*s-y*r*c+n*v*c+o*r*u-n*l*u)*C,e[7]=(o*d*s-h*l*s+h*r*c-n*d*c-o*r*g+n*l*g)*C,e[8]=x*C,e[9]=(y*f*s-h*_*s-y*i*g+n*_*g+h*i*u-n*f*u)*C,e[10]=(o*_*s-y*a*s+y*i*c-n*_*c-o*i*u+n*a*u)*C,e[11]=(h*a*s-o*f*s-h*i*c+n*f*c+o*i*g-n*a*g)*C,e[12]=T*C,e[13]=(h*_*r-y*f*r+y*i*d-n*_*d-h*i*v+n*f*v)*C,e[14]=(y*a*r-o*_*r-y*i*l+n*_*l+o*i*v-n*a*v)*C,e[15]=(o*f*r-h*a*r+h*i*l-n*f*l-o*i*d+n*a*d)*C,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,h=o+o,f=a+a,d=s*c,g=s*h,y=s*f,_=o*h,v=o*f,u=a*f,m=l*c,p=l*h,x=l*f,T=i.x,b=i.y,C=i.z;return r[0]=(1-(_+u))*T,r[1]=(g+x)*T,r[2]=(y-p)*T,r[3]=0,r[4]=(g-x)*b,r[5]=(1-(d+u))*b,r[6]=(v+m)*b,r[7]=0,r[8]=(y+p)*C,r[9]=(v-m)*C,r[10]=(1-(d+_))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements,s=Ys.set(r[0],r[1],r[2]).length(),o=Ys.set(r[4],r[5],r[6]).length(),a=Ys.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ni.copy(this);let c=1/s,h=1/o,f=1/a;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=f,ni.elements[9]*=f,ni.elements[10]*=f,n.setFromRotationMatrix(ni),i.x=s,i.y=o,i.z=a,this}makePerspective(e,n,i,r,s,o,a=Hi){let l=this.elements,c=2*s/(n-e),h=2*s/(i-r),f=(n+e)/(n-e),d=(i+r)/(i-r),g,y;if(a===Hi)g=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Yc)g=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Hi){let l=this.elements,c=1/(n-e),h=1/(i-r),f=1/(o-s),d=(n+e)*c,g=(i+r)*h,y,_;if(a===Hi)y=(o+s)*f,_=-2*f;else if(a===Yc)y=s*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=_,l[14]=-y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},Ys=new U,ni=new wt,MS=new U(0,0,0),SS=new U(1,1,1),yr=new U,_c=new U,Ln=new U,ty=new wt,ny=new Ar,Kc=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],d=r[6],g=r[10];switch(n){case"XYZ":this._y=Math.asin(mn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(mn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-mn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return ty.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ty,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return ny.setFromEuler(this),this.setFromQuaternion(ny,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kc.DEFAULT_ORDER="XYZ";var Qc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ES=0,iy=new U,qs=new Ar,Oi=new wt,xc=new U,xa=new U,wS=new U,TS=new Ar,ry=new U(1,0,0),sy=new U(0,1,0),oy=new U(0,0,1),bS={type:"added"},AS={type:"removed"},Vt=class t extends br{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ES++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new U,n=new Kc,i=new Ar,r=new U(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new wt},normalMatrix:{value:new $e}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return qs.setFromAxisAngle(e,n),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,n){return qs.setFromAxisAngle(e,n),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(ry,e)}rotateY(e){return this.rotateOnAxis(sy,e)}rotateZ(e){return this.rotateOnAxis(oy,e)}translateOnAxis(e,n){return iy.copy(e).applyQuaternion(this.quaternion),this.position.add(iy.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(ry,e)}translateY(e){return this.translateOnAxis(sy,e)}translateZ(e){return this.translateOnAxis(oy,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?xc.copy(e):xc.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(xa,xc,this.up):Oi.lookAt(xc,xa,this.up),this.quaternion.setFromRotationMatrix(Oi),r&&(Oi.extractRotation(r.matrixWorld),qs.setFromRotationMatrix(Oi),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(bS)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(AS)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,e,wS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,TS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++){let s=n[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++){let a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),g=o(e.animations),y=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),y.length>0&&(i.nodes=y)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Vt.DEFAULT_UP=new U(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new U,Fi=new U,uf=new U,ki=new U,$s=new U,Zs=new U,ay=new U,hf=new U,df=new U,ff=new U,Mc=!1,ts=class t{constructor(e=new U,n=new U,i=new U){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),ii.subVectors(e,n),r.cross(ii);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){ii.subVectors(r,n),Fi.subVectors(i,n),uf.subVectors(e,n);let o=ii.dot(ii),a=ii.dot(Fi),l=ii.dot(uf),c=Fi.dot(Fi),h=Fi.dot(uf),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,g=(c*l-a*h)*d,y=(o*h-a*l)*d;return s.set(1-g-y,y,g)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getUV(e,n,i,r,s,o,a,l){return Mc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Mc=!0),this.getInterpolation(e,n,i,r,s,o,a,l)}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ki.x),l.addScaledVector(o,ki.y),l.addScaledVector(a,ki.z),l)}static isFrontFacing(e,n,i,r){return ii.subVectors(i,n),Fi.subVectors(e,n),ii.cross(Fi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ii.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getUV(e,n,i,r,s){return Mc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Mc=!0),t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}getInterpolation(e,n,i,r,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,s=this.c,o,a;$s.subVectors(r,i),Zs.subVectors(s,i),hf.subVectors(e,i);let l=$s.dot(hf),c=Zs.dot(hf);if(l<=0&&c<=0)return n.copy(i);df.subVectors(e,r);let h=$s.dot(df),f=Zs.dot(df);if(h>=0&&f<=h)return n.copy(r);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector($s,o);ff.subVectors(e,s);let g=$s.dot(ff),y=Zs.dot(ff);if(y>=0&&g<=y)return n.copy(s);let _=g*c-l*y;if(_<=0&&c>=0&&y<=0)return a=c/(c-y),n.copy(i).addScaledVector(Zs,a);let v=h*y-g*f;if(v<=0&&f-h>=0&&g-y>=0)return ay.subVectors(s,r),a=(f-h)/(f-h+(g-y)),n.copy(r).addScaledVector(ay,a);let u=1/(v+_+d);return o=_*u,a=d*u,n.copy(i).addScaledVector($s,o).addScaledVector(Zs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},e_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},Sc={h:0,s:0,l:0};function pf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var Xe=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=rt.workingColorSpace){return this.r=e,this.g=n,this.b=i,rt.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=rt.workingColorSpace){if(e=fp(e,1),n=mn(n,0,1),i=mn(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=pf(o,s,e+1/3),this.g=pf(o,s,e),this.b=pf(o,s,e-1/3)}return rt.toWorkingColorSpace(this,r),this}setStyle(e,n=At){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=At){let i=e_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ho(e.r),this.g=ho(e.g),this.b=ho(e.b),this}copyLinearToSRGB(e){return this.r=tf(e.r),this.g=tf(e.g),this.b=tf(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return rt.fromWorkingColorSpace(rn.copy(this),e),Math.round(mn(rn.r*255,0,255))*65536+Math.round(mn(rn.g*255,0,255))*256+Math.round(mn(rn.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=rt.workingColorSpace){rt.fromWorkingColorSpace(rn.copy(this),n);let i=rn.r,r=rn.g,s=rn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=rt.workingColorSpace){return rt.fromWorkingColorSpace(rn.copy(this),n),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=At){rt.fromWorkingColorSpace(rn.copy(this),e);let n=rn.r,i=rn.g,r=rn.b;return e!==At?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(_r),this.setHSL(_r.h+e,_r.s+n,_r.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(_r),e.getHSL(Sc);let i=Ca(_r.h,Sc.h,n),r=Ca(_r.s,Sc.s,n),s=Ca(_r.l,Sc.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Xe;Xe.NAMES=e_;var CS=0,Cr=class extends br{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:CS++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=uo,this.side=Tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tf,this.blendDst=bf,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Bc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$v,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==uo&&(i.blending=this.blending),this.side!==Tr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Tf&&(i.blendSrc=this.blendSrc),this.blendDst!==bf&&(i.blendDst=this.blendDst),this.blendEquation!==Qr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Bc&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$v&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(n){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qt=class extends Cr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=up,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Pt=new U,Ec=new ke,En=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Lf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Mr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Ec.fromBufferAttribute(this,n),Ec.applyMatrix3(e),this.setXY(n,Ec.x,Ec.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Pt.fromBufferAttribute(this,n),Pt.applyMatrix3(e),this.setXYZ(n,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Pt.fromBufferAttribute(this,n),Pt.applyMatrix4(e),this.setXYZ(n,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Pt.fromBufferAttribute(this,n),Pt.applyNormalMatrix(e),this.setXYZ(n,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Pt.fromBufferAttribute(this,n),Pt.transformDirection(e),this.setXYZ(n,Pt.x,Pt.y,Pt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Mi(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=it(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Mi(n,this.array)),n}setX(e,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Mi(n,this.array)),n}setY(e,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Mi(n,this.array)),n}setZ(e,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Mi(n,this.array)),n}setW(e,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=it(n,this.array),i=it(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=it(n,this.array),i=it(i,this.array),r=it(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=it(n,this.array),i=it(i,this.array),r=it(r,this.array),s=it(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lf&&(e.usage=this.usage),e}};var eu=class extends En{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var tu=class extends En{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var mt=class extends En{constructor(e,n,i){super(new Float32Array(e),n,i)}};var RS=0,Gn=new wt,mf=new Vt,Js=new U,In=new Xi,Ma=new Xi,Bt=new U,Dn=class t extends br{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:RS++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qy(e)?tu:eu)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new $e().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,n,i){return Gn.makeTranslation(e,n,i),this.applyMatrix4(Gn),this}scale(e,n,i){return Gn.makeScale(e,n,i),this.applyMatrix4(Gn),this}lookAt(e){return mf.lookAt(e),mf.updateMatrix(),this.applyMatrix4(mf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){let n=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];n.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new mt(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];In.setFromBufferAttribute(s),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(In.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){let a=n[s];Ma.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(In.min,Ma.min),In.expandByPoint(Bt),Bt.addVectors(In.max,Ma.max),In.expandByPoint(Bt)):(In.expandByPoint(Ma.min),In.expandByPoint(Ma.max))}In.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Bt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Bt));if(n)for(let s=0,o=n.length;s<o;s++){let a=n[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Bt.fromBufferAttribute(a,c),l&&(Js.fromBufferAttribute(e,c),Bt.add(Js)),r=Math.max(r,i.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,r=n.position.array,s=n.normal.array,o=n.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new En(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let w=0;w<a;w++)c[w]=new U,h[w]=new U;let f=new U,d=new U,g=new U,y=new ke,_=new ke,v=new ke,u=new U,m=new U;function p(w,k,Y){f.fromArray(r,w*3),d.fromArray(r,k*3),g.fromArray(r,Y*3),y.fromArray(o,w*2),_.fromArray(o,k*2),v.fromArray(o,Y*2),d.sub(f),g.sub(f),_.sub(y),v.sub(y);let ee=1/(_.x*v.y-v.x*_.y);isFinite(ee)&&(u.copy(d).multiplyScalar(v.y).addScaledVector(g,-_.y).multiplyScalar(ee),m.copy(g).multiplyScalar(_.x).addScaledVector(d,-v.x).multiplyScalar(ee),c[w].add(u),c[k].add(u),c[Y].add(u),h[w].add(m),h[k].add(m),h[Y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:i.length}]);for(let w=0,k=x.length;w<k;++w){let Y=x[w],ee=Y.start,D=Y.count;for(let L=ee,X=ee+D;L<X;L+=3)p(i[L+0],i[L+1],i[L+2])}let T=new U,b=new U,C=new U,N=new U;function M(w){C.fromArray(s,w*3),N.copy(C);let k=c[w];T.copy(k),T.sub(C.multiplyScalar(C.dot(k))).normalize(),b.crossVectors(N,k);let ee=b.dot(h[w])<0?-1:1;l[w*4]=T.x,l[w*4+1]=T.y,l[w*4+2]=T.z,l[w*4+3]=ee}for(let w=0,k=x.length;w<k;++w){let Y=x[w],ee=Y.start,D=Y.count;for(let L=ee,X=ee+D;L<X;L+=3)M(i[L+0]),M(i[L+1]),M(i[L+2])}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new En(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let r=new U,s=new U,o=new U,a=new U,l=new U,c=new U,h=new U,f=new U;if(e)for(let d=0,g=e.count;d<g;d+=3){let y=e.getX(d+0),_=e.getX(d+1),v=e.getX(d+2);r.fromBufferAttribute(n,y),s.fromBufferAttribute(n,_),o.fromBufferAttribute(n,v),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,y),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,v),a.add(h),l.add(h),c.add(h),i.setXYZ(y,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,g=n.count;d<g;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Bt.fromBufferAttribute(e,n),Bt.normalize(),e.setXYZ(n,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),g=0,y=0;for(let _=0,v=l.length;_<v;_++){a.isInterleavedBufferAttribute?g=l[_]*a.data.stride+a.offset:g=l[_]*h;for(let u=0;u<h;u++)d[y++]=c[g++]}return new En(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);n.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],g=e(d,i);l.push(g)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let g=c[f];h.push(g.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(n));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(n))}let s=e.morphAttributes;for(let c in s){let h=[],f=s[c];for(let d=0,g=f.length;d<g;d++)h.push(f[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ly=new wt,Jr=new Of,wc=new ss,cy=new U,js=new U,Ks=new U,Qs=new U,gf=new U,Tc=new U,bc=new ke,Ac=new ke,Cc=new ke,uy=new U,hy=new U,dy=new U,Rc=new U,Pc=new U,ve=class extends Vt{constructor(e=new Dn,n=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Tc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],f=s[l];h!==0&&(gf.fromBufferAttribute(f,e),o?Tc.addScaledVector(gf,h):Tc.addScaledVector(gf.sub(n),h))}n.add(Tc)}return n}raycast(e,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wc.copy(i.boundingSphere),wc.applyMatrix4(s),Jr.copy(e.ray).recast(e.near),!(wc.containsPoint(Jr.origin)===!1&&(Jr.intersectSphere(wc,cy)===null||Jr.origin.distanceToSquared(cy)>(e.far-e.near)**2))&&(ly.copy(s).invert(),Jr.copy(e.ray).applyMatrix4(ly),!(i.boundingBox!==null&&Jr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Jr)))}_computeIntersections(e,n,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,g=s.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,_=d.length;y<_;y++){let v=d[y],u=o[v.materialIndex],m=Math.max(v.start,g.start),p=Math.min(a.count,Math.min(v.start+v.count,g.start+g.count));for(let x=m,T=p;x<T;x+=3){let b=a.getX(x),C=a.getX(x+1),N=a.getX(x+2);r=Lc(this,u,e,i,c,h,f,b,C,N),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{let y=Math.max(0,g.start),_=Math.min(a.count,g.start+g.count);for(let v=y,u=_;v<u;v+=3){let m=a.getX(v),p=a.getX(v+1),x=a.getX(v+2);r=Lc(this,o,e,i,c,h,f,m,p,x),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let y=0,_=d.length;y<_;y++){let v=d[y],u=o[v.materialIndex],m=Math.max(v.start,g.start),p=Math.min(l.count,Math.min(v.start+v.count,g.start+g.count));for(let x=m,T=p;x<T;x+=3){let b=x,C=x+1,N=x+2;r=Lc(this,u,e,i,c,h,f,b,C,N),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{let y=Math.max(0,g.start),_=Math.min(l.count,g.start+g.count);for(let v=y,u=_;v<u;v+=3){let m=v,p=v+1,x=v+2;r=Lc(this,o,e,i,c,h,f,m,p,x),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}}};function PS(t,e,n,i,r,s,o,a){let l;if(e.side===Sn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Tr,a),l===null)return null;Pc.copy(a),Pc.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Pc);return c<n.near||c>n.far?null:{distance:c,point:Pc.clone(),object:t}}function Lc(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,js),t.getVertexPosition(l,Ks),t.getVertexPosition(c,Qs);let h=PS(t,e,n,i,js,Ks,Qs,Rc);if(h){r&&(bc.fromBufferAttribute(r,a),Ac.fromBufferAttribute(r,l),Cc.fromBufferAttribute(r,c),h.uv=ts.getInterpolation(Rc,js,Ks,Qs,bc,Ac,Cc,new ke)),s&&(bc.fromBufferAttribute(s,a),Ac.fromBufferAttribute(s,l),Cc.fromBufferAttribute(s,c),h.uv1=ts.getInterpolation(Rc,js,Ks,Qs,bc,Ac,Cc,new ke),h.uv2=h.uv1),o&&(uy.fromBufferAttribute(o,a),hy.fromBufferAttribute(o,l),dy.fromBufferAttribute(o,c),h.normal=ts.getInterpolation(Rc,js,Ks,Qs,uy,hy,dy,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};ts.getNormal(js,Ks,Qs,f.normal),h.face=f}return h}var Si=class t extends Dn{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,g=0;y("z","y","x",-1,-1,i,n,e,o,s,0),y("z","y","x",1,-1,i,n,-e,o,s,1),y("x","z","y",1,1,e,i,n,r,o,2),y("x","z","y",1,-1,e,i,-n,r,o,3),y("x","y","z",1,-1,e,n,i,r,s,4),y("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(f,2));function y(_,v,u,m,p,x,T,b,C,N,M){let w=x/C,k=T/N,Y=x/2,ee=T/2,D=b/2,L=C+1,X=N+1,J=0,Z=0,z=new U;for(let $=0;$<X;$++){let Q=$*k-ee;for(let ce=0;ce<L;ce++){let q=ce*w-Y;z[_]=q*m,z[v]=Q*p,z[u]=D,c.push(z.x,z.y,z.z),z[_]=0,z[v]=0,z[u]=b>0?1:-1,h.push(z.x,z.y,z.z),f.push(ce/C),f.push(1-$/N),J+=1}}for(let $=0;$<N;$++)for(let Q=0;Q<C;Q++){let ce=d+Q+L*$,q=d+Q+L*($+1),K=d+(Q+1)+L*($+1),de=d+(Q+1)+L*$;l.push(ce,q,de),l.push(q,K,de),Z+=6}a.addGroup(g,Z,M),g+=Z,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function vo(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function fn(t){let e={};for(let n=0;n<t.length;n++){let i=vo(t[n]);for(let r in i)e[r]=i[r]}return e}function LS(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function t_(t){return t.getRenderTarget()===null?t.outputColorSpace:rt.workingColorSpace}var IS={clone:vo,merge:fn},NS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,DS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yi=class extends Cr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=NS,this.fragmentShader=DS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vo(e.uniforms),this.uniformsGroups=LS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},nu=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Hi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gn=class extends nu{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=Na*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Na*2*Math.atan(Math.tan(Aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Aa*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},eo=-90,to=1,Ff=class extends Vt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gn(eo,to,e,n);r.layers=this.layers,this.add(r);let s=new gn(eo,to,e,n);s.layers=this.layers,this.add(s);let o=new gn(eo,to,e,n);o.layers=this.layers,this.add(o);let a=new gn(eo,to,e,n);a.layers=this.layers,this.add(a);let l=new gn(eo,to,e,n);l.layers=this.layers,this.add(l);let c=new gn(eo,to,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(let c of n)this.remove(c);if(e===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Yc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,o),e.setRenderTarget(i,2,r),e.render(n,a),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(n,h),e.setRenderTarget(f,d,g),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},iu=class extends Yn{constructor(e,n,i,r,s,o,a,l,c,h){e=e!==void 0?e:[],n=n!==void 0?n:po,super(e,n,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},kf=class extends Wi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];n.encoding!==void 0&&(Ra("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===rs?At:Xn),this.texture=new iu(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Wn}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Si(5,5,5),s=new Yi({name:"CubemapFromEquirect",uniforms:vo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:Sr});s.uniforms.tEquirect.value=n;let o=new ve(r,s),a=n.minFilter;return n.minFilter===La&&(n.minFilter=Wn),new Ff(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n,i,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}},vf=new U,US=new U,OS=new $e,Bi=class{constructor(e=new U(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=vf.subVectors(i,n).cross(US.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(vf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||OS.getNormalMatrix(e),r=this.coplanarPoint(vf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},jr=new ss,Ic=new U,Da=class{constructor(e=new Bi,n=new Bi,i=new Bi,r=new Bi,s=new Bi,o=new Bi){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Hi){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],f=r[6],d=r[7],g=r[8],y=r[9],_=r[10],v=r[11],u=r[12],m=r[13],p=r[14],x=r[15];if(i[0].setComponents(l-s,d-c,v-g,x-u).normalize(),i[1].setComponents(l+s,d+c,v+g,x+u).normalize(),i[2].setComponents(l+o,d+h,v+y,x+m).normalize(),i[3].setComponents(l-o,d-h,v-y,x-m).normalize(),i[4].setComponents(l-a,d-f,v-_,x-p).normalize(),n===Hi)i[5].setComponents(l+a,d+f,v+_,x+p).normalize();else if(n===Yc)i[5].setComponents(a,f,_,p).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(jr)}intersectsSprite(e){return jr.center.set(0,0,0),jr.radius=.7071067811865476,jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(jr)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(Ic.x=r.normal.x>0?e.max.x:e.min.x,Ic.y=r.normal.y>0?e.max.y:e.min.y,Ic.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ic)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function n_(){let t=null,e=!1,n=null,i=null;function r(s,o){n(s,o),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function FS(t,e){let n=e.isWebGL2,i=new WeakMap;function r(c,h){let f=c.array,d=c.usage,g=f.byteLength,y=t.createBuffer();t.bindBuffer(h,y),t.bufferData(h,f,d),c.onUploadCallback();let _;if(f instanceof Float32Array)_=t.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(n)_=t.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=t.UNSIGNED_SHORT;else if(f instanceof Int16Array)_=t.SHORT;else if(f instanceof Uint32Array)_=t.UNSIGNED_INT;else if(f instanceof Int32Array)_=t.INT;else if(f instanceof Int8Array)_=t.BYTE;else if(f instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:y,type:_,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:g}}function s(c,h,f){let d=h.array,g=h._updateRange,y=h.updateRanges;if(t.bindBuffer(f,c),g.count===-1&&y.length===0&&t.bufferSubData(f,0,d),y.length!==0){for(let _=0,v=y.length;_<v;_++){let u=y[_];n?t.bufferSubData(f,u.start*d.BYTES_PER_ELEMENT,d,u.start,u.count):t.bufferSubData(f,u.start*d.BYTES_PER_ELEMENT,d.subarray(u.start,u.start+u.count))}h.clearUpdateRanges()}g.count!==-1&&(n?t.bufferSubData(f,g.offset*d.BYTES_PER_ELEMENT,d,g.offset,g.count):t.bufferSubData(f,g.offset*d.BYTES_PER_ELEMENT,d.subarray(g.offset,g.offset+g.count)),g.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(t.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let f=i.get(c);if(f===void 0)i.set(c,r(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(f.buffer,c,h),f.version=c.version}}return{get:o,remove:a,update:l}}var yo=class t extends Dn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,f=e/a,d=n/l,g=[],y=[],_=[],v=[];for(let u=0;u<h;u++){let m=u*d-o;for(let p=0;p<c;p++){let x=p*f-s;y.push(x,-m,0),_.push(0,0,1),v.push(p/a),v.push(1-u/l)}}for(let u=0;u<l;u++)for(let m=0;m<a;m++){let p=m+c*u,x=m+c*(u+1),T=m+1+c*(u+1),b=m+1+c*u;g.push(p,x,b),g.push(x,T,b)}this.setIndex(g),this.setAttribute("position",new mt(y,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},kS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zS=`#ifdef USE_ALPHAHASH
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
#endif`,BS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,HS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,VS=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,GS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,WS=`#ifdef USE_AOMAP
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
#endif`,XS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,YS=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,qS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,$S=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ZS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,JS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jS=`#ifdef USE_IRIDESCENCE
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
#endif`,KS=`#ifdef USE_BUMPMAP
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
#endif`,QS=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,eE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,oE=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,aE=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,lE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cE=`vec3 transformedNormal = objectNormal;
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
#endif`,uE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pE="gl_FragColor = linearToOutputTexel( gl_FragColor );",mE=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,gE=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,vE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yE=`#ifdef USE_ENVMAP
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
#endif`,_E=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xE=`#ifdef USE_ENVMAP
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
#endif`,ME=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,SE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,EE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,TE=`#ifdef USE_GRADIENTMAP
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
}`,bE=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,AE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,CE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,RE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,PE=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,LE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,IE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,NE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,DE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,UE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,OE=`PhysicalMaterial material;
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
#endif`,FE=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,kE=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,zE=`#if defined( RE_IndirectDiffuse )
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
#endif`,BE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,HE=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,VE=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GE=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,WE=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,XE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,YE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$E=`#if defined( USE_POINTS_UV )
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
#endif`,ZE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,JE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jE=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,KE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,QE=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,ew=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,tw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,iw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ow=`#ifdef USE_NORMALMAP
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
#endif`,aw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dw=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,fw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_w=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,xw=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Mw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sw=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ew=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ww=`#ifdef USE_SKINNING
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
#endif`,Tw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bw=`#ifdef USE_SKINNING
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
#endif`,Aw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pw=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lw=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Iw=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Nw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ow=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kw=`uniform sampler2D t2D;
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
}`,zw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bw=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gw=`#include <common>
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
}`,Ww=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,Xw=`#define DISTANCE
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
}`,Yw=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,qw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$w=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zw=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jw=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jw=`#include <common>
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
}`,Kw=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Qw=`#define LAMBERT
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
}`,eT=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,tT=`#define MATCAP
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
}`,nT=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,iT=`#define NORMAL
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
}`,rT=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,sT=`#define PHONG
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
}`,oT=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,aT=`#define STANDARD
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
}`,lT=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,cT=`#define TOON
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
}`,uT=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,hT=`uniform float size;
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
}`,dT=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,fT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,pT=`uniform vec3 color;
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
}`,mT=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,gT=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ve={alphahash_fragment:kS,alphahash_pars_fragment:zS,alphamap_fragment:BS,alphamap_pars_fragment:HS,alphatest_fragment:VS,alphatest_pars_fragment:GS,aomap_fragment:WS,aomap_pars_fragment:XS,batching_pars_vertex:YS,batching_vertex:qS,begin_vertex:$S,beginnormal_vertex:ZS,bsdfs:JS,iridescence_fragment:jS,bumpmap_pars_fragment:KS,clipping_planes_fragment:QS,clipping_planes_pars_fragment:eE,clipping_planes_pars_vertex:tE,clipping_planes_vertex:nE,color_fragment:iE,color_pars_fragment:rE,color_pars_vertex:sE,color_vertex:oE,common:aE,cube_uv_reflection_fragment:lE,defaultnormal_vertex:cE,displacementmap_pars_vertex:uE,displacementmap_vertex:hE,emissivemap_fragment:dE,emissivemap_pars_fragment:fE,colorspace_fragment:pE,colorspace_pars_fragment:mE,envmap_fragment:gE,envmap_common_pars_fragment:vE,envmap_pars_fragment:yE,envmap_pars_vertex:_E,envmap_physical_pars_fragment:LE,envmap_vertex:xE,fog_vertex:ME,fog_pars_vertex:SE,fog_fragment:EE,fog_pars_fragment:wE,gradientmap_pars_fragment:TE,lightmap_fragment:bE,lightmap_pars_fragment:AE,lights_lambert_fragment:CE,lights_lambert_pars_fragment:RE,lights_pars_begin:PE,lights_toon_fragment:IE,lights_toon_pars_fragment:NE,lights_phong_fragment:DE,lights_phong_pars_fragment:UE,lights_physical_fragment:OE,lights_physical_pars_fragment:FE,lights_fragment_begin:kE,lights_fragment_maps:zE,lights_fragment_end:BE,logdepthbuf_fragment:HE,logdepthbuf_pars_fragment:VE,logdepthbuf_pars_vertex:GE,logdepthbuf_vertex:WE,map_fragment:XE,map_pars_fragment:YE,map_particle_fragment:qE,map_particle_pars_fragment:$E,metalnessmap_fragment:ZE,metalnessmap_pars_fragment:JE,morphcolor_vertex:jE,morphnormal_vertex:KE,morphtarget_pars_vertex:QE,morphtarget_vertex:ew,normal_fragment_begin:tw,normal_fragment_maps:nw,normal_pars_fragment:iw,normal_pars_vertex:rw,normal_vertex:sw,normalmap_pars_fragment:ow,clearcoat_normal_fragment_begin:aw,clearcoat_normal_fragment_maps:lw,clearcoat_pars_fragment:cw,iridescence_pars_fragment:uw,opaque_fragment:hw,packing:dw,premultiplied_alpha_fragment:fw,project_vertex:pw,dithering_fragment:mw,dithering_pars_fragment:gw,roughnessmap_fragment:vw,roughnessmap_pars_fragment:yw,shadowmap_pars_fragment:_w,shadowmap_pars_vertex:xw,shadowmap_vertex:Mw,shadowmask_pars_fragment:Sw,skinbase_vertex:Ew,skinning_pars_vertex:ww,skinning_vertex:Tw,skinnormal_vertex:bw,specularmap_fragment:Aw,specularmap_pars_fragment:Cw,tonemapping_fragment:Rw,tonemapping_pars_fragment:Pw,transmission_fragment:Lw,transmission_pars_fragment:Iw,uv_pars_fragment:Nw,uv_pars_vertex:Dw,uv_vertex:Uw,worldpos_vertex:Ow,background_vert:Fw,background_frag:kw,backgroundCube_vert:zw,backgroundCube_frag:Bw,cube_vert:Hw,cube_frag:Vw,depth_vert:Gw,depth_frag:Ww,distanceRGBA_vert:Xw,distanceRGBA_frag:Yw,equirect_vert:qw,equirect_frag:$w,linedashed_vert:Zw,linedashed_frag:Jw,meshbasic_vert:jw,meshbasic_frag:Kw,meshlambert_vert:Qw,meshlambert_frag:eT,meshmatcap_vert:tT,meshmatcap_frag:nT,meshnormal_vert:iT,meshnormal_frag:rT,meshphong_vert:sT,meshphong_frag:oT,meshphysical_vert:aT,meshphysical_frag:lT,meshtoon_vert:cT,meshtoon_frag:uT,points_vert:hT,points_frag:dT,shadow_vert:fT,shadow_frag:pT,sprite_vert:mT,sprite_frag:gT},ae={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},xi={basic:{uniforms:fn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:fn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:fn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:fn([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:fn([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:fn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:fn([ae.points,ae.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:fn([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:fn([ae.common,ae.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:fn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:fn([ae.sprite,ae.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:fn([ae.common,ae.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:fn([ae.lights,ae.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};xi.physical={uniforms:fn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var Nc={r:0,b:0,g:0};function vT(t,e,n,i,r,s,o){let a=new Xe(0),l=s===!0?0:1,c,h,f=null,d=0,g=null;function y(v,u){let m=!1,p=u.isScene===!0?u.background:null;p&&p.isTexture&&(p=(u.backgroundBlurriness>0?n:e).get(p)),p===null?_(a,l):p&&p.isColor&&(_(p,1),m=!0);let x=t.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,o):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||m)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),p&&(p.isCubeTexture||p.mapping===vu)?(h===void 0&&(h=new ve(new Si(1,1,1),new Yi({name:"BackgroundCubeMaterial",uniforms:vo(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,b,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=p,h.material.uniforms.flipEnvMap.value=p.isCubeTexture&&p.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,h.material.toneMapped=rt.getTransfer(p.colorSpace)!==dt,(f!==p||d!==p.version||g!==t.toneMapping)&&(h.material.needsUpdate=!0,f=p,d=p.version,g=t.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new ve(new yo(2,2),new Yi({name:"BackgroundMaterial",uniforms:vo(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Tr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,c.material.toneMapped=rt.getTransfer(p.colorSpace)!==dt,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(f!==p||d!==p.version||g!==t.toneMapping)&&(c.material.needsUpdate=!0,f=p,d=p.version,g=t.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function _(v,u){v.getRGB(Nc,t_(t)),i.buffers.color.setClear(Nc.r,Nc.g,Nc.b,u,o)}return{getClearColor:function(){return a},setClearColor:function(v,u=1){a.set(v),l=u,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,_(a,l)},render:y}}function yT(t,e,n,i){let r=t.getParameter(t.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||s!==null,a={},l=v(null),c=l,h=!1;function f(D,L,X,J,Z){let z=!1;if(o){let $=_(J,X,L);c!==$&&(c=$,g(c.object)),z=u(D,J,X,Z),z&&m(D,J,X,Z)}else{let $=L.wireframe===!0;(c.geometry!==J.id||c.program!==X.id||c.wireframe!==$)&&(c.geometry=J.id,c.program=X.id,c.wireframe=$,z=!0)}Z!==null&&n.update(Z,t.ELEMENT_ARRAY_BUFFER),(z||h)&&(h=!1,N(D,L,X,J),Z!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(Z).buffer))}function d(){return i.isWebGL2?t.createVertexArray():s.createVertexArrayOES()}function g(D){return i.isWebGL2?t.bindVertexArray(D):s.bindVertexArrayOES(D)}function y(D){return i.isWebGL2?t.deleteVertexArray(D):s.deleteVertexArrayOES(D)}function _(D,L,X){let J=X.wireframe===!0,Z=a[D.id];Z===void 0&&(Z={},a[D.id]=Z);let z=Z[L.id];z===void 0&&(z={},Z[L.id]=z);let $=z[J];return $===void 0&&($=v(d()),z[J]=$),$}function v(D){let L=[],X=[],J=[];for(let Z=0;Z<r;Z++)L[Z]=0,X[Z]=0,J[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:X,attributeDivisors:J,object:D,attributes:{},index:null}}function u(D,L,X,J){let Z=c.attributes,z=L.attributes,$=0,Q=X.getAttributes();for(let ce in Q)if(Q[ce].location>=0){let K=Z[ce],de=z[ce];if(de===void 0&&(ce==="instanceMatrix"&&D.instanceMatrix&&(de=D.instanceMatrix),ce==="instanceColor"&&D.instanceColor&&(de=D.instanceColor)),K===void 0||K.attribute!==de||de&&K.data!==de.data)return!0;$++}return c.attributesNum!==$||c.index!==J}function m(D,L,X,J){let Z={},z=L.attributes,$=0,Q=X.getAttributes();for(let ce in Q)if(Q[ce].location>=0){let K=z[ce];K===void 0&&(ce==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),ce==="instanceColor"&&D.instanceColor&&(K=D.instanceColor));let de={};de.attribute=K,K&&K.data&&(de.data=K.data),Z[ce]=de,$++}c.attributes=Z,c.attributesNum=$,c.index=J}function p(){let D=c.newAttributes;for(let L=0,X=D.length;L<X;L++)D[L]=0}function x(D){T(D,0)}function T(D,L){let X=c.newAttributes,J=c.enabledAttributes,Z=c.attributeDivisors;X[D]=1,J[D]===0&&(t.enableVertexAttribArray(D),J[D]=1),Z[D]!==L&&((i.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,L),Z[D]=L)}function b(){let D=c.newAttributes,L=c.enabledAttributes;for(let X=0,J=L.length;X<J;X++)L[X]!==D[X]&&(t.disableVertexAttribArray(X),L[X]=0)}function C(D,L,X,J,Z,z,$){$===!0?t.vertexAttribIPointer(D,L,X,Z,z):t.vertexAttribPointer(D,L,X,J,Z,z)}function N(D,L,X,J){if(i.isWebGL2===!1&&(D.isInstancedMesh||J.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;p();let Z=J.attributes,z=X.getAttributes(),$=L.defaultAttributeValues;for(let Q in z){let ce=z[Q];if(ce.location>=0){let q=Z[Q];if(q===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(q=D.instanceColor)),q!==void 0){let K=q.normalized,de=q.itemSize,Se=n.get(q);if(Se===void 0)continue;let Me=Se.buffer,De=Se.type,Oe=Se.bytesPerElement,O=i.isWebGL2===!0&&(De===t.INT||De===t.UNSIGNED_INT||q.gpuType===Vy);if(q.isInterleavedBufferAttribute){let G=q.data,P=G.stride,Re=q.offset;if(G.isInstancedInterleavedBuffer){for(let le=0;le<ce.locationSize;le++)T(ce.location+le,G.meshPerAttribute);D.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let le=0;le<ce.locationSize;le++)x(ce.location+le);t.bindBuffer(t.ARRAY_BUFFER,Me);for(let le=0;le<ce.locationSize;le++)C(ce.location+le,de/ce.locationSize,De,K,P*Oe,(Re+de/ce.locationSize*le)*Oe,O)}else{if(q.isInstancedBufferAttribute){for(let G=0;G<ce.locationSize;G++)T(ce.location+G,q.meshPerAttribute);D.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let G=0;G<ce.locationSize;G++)x(ce.location+G);t.bindBuffer(t.ARRAY_BUFFER,Me);for(let G=0;G<ce.locationSize;G++)C(ce.location+G,de/ce.locationSize,De,K,de*Oe,de/ce.locationSize*G*Oe,O)}}else if($!==void 0){let K=$[Q];if(K!==void 0)switch(K.length){case 2:t.vertexAttrib2fv(ce.location,K);break;case 3:t.vertexAttrib3fv(ce.location,K);break;case 4:t.vertexAttrib4fv(ce.location,K);break;default:t.vertexAttrib1fv(ce.location,K)}}}}b()}function M(){Y();for(let D in a){let L=a[D];for(let X in L){let J=L[X];for(let Z in J)y(J[Z].object),delete J[Z];delete L[X]}delete a[D]}}function w(D){if(a[D.id]===void 0)return;let L=a[D.id];for(let X in L){let J=L[X];for(let Z in J)y(J[Z].object),delete J[Z];delete L[X]}delete a[D.id]}function k(D){for(let L in a){let X=a[L];if(X[D.id]===void 0)continue;let J=X[D.id];for(let Z in J)y(J[Z].object),delete J[Z];delete X[D.id]}}function Y(){ee(),h=!0,c!==l&&(c=l,g(c.object))}function ee(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:Y,resetDefaultState:ee,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:k,initAttributes:p,enableAttribute:x,disableUnusedAttributes:b}}function _T(t,e,n,i){let r=i.isWebGL2,s;function o(h){s=h}function a(h,f){t.drawArrays(s,h,f),n.update(f,s,1)}function l(h,f,d){if(d===0)return;let g,y;if(r)g=t,y="drawArraysInstanced";else if(g=e.get("ANGLE_instanced_arrays"),y="drawArraysInstancedANGLE",g===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[y](s,h,f,d),n.update(f,s,d)}function c(h,f,d){if(d===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let y=0;y<d;y++)this.render(h[y],f[y]);else{g.multiDrawArraysWEBGL(s,h,0,f,0,d);let y=0;for(let _=0;_<d;_++)y+=f[_];n.update(y,s,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function xT(t,e,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(C){if(C==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&t.constructor.name==="WebGL2RenderingContext",a=n.precision!==void 0?n.precision:"highp",l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=n.logarithmicDepthBuffer===!0,f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),d=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_TEXTURE_SIZE),y=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),_=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),u=t.getParameter(t.MAX_VARYING_VECTORS),m=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),p=d>0,x=o||e.has("OES_texture_float"),T=p&&x,b=o?t.getParameter(t.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:v,maxVaryings:u,maxFragmentUniforms:m,vertexTextures:p,floatFragmentTextures:x,floatVertexTextures:T,maxSamples:b}}function MT(t){let e=this,n=null,i=0,r=!1,s=!1,o=new Bi,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let g=f.length!==0||d||i!==0||r;return r=d,i=f.length,g},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){n=h(f,d,0)},this.setState=function(f,d,g){let y=f.clippingPlanes,_=f.clipIntersection,v=f.clipShadows,u=t.get(f);if(!r||y===null||y.length===0||s&&!v)s?h(null):c();else{let m=s?0:i,p=m*4,x=u.clippingState||null;l.value=x,x=h(y,d,p,g);for(let T=0;T!==p;++T)x[T]=n[T];u.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,g,y){let _=f!==null?f.length:0,v=null;if(_!==0){if(v=l.value,y!==!0||v===null){let u=g+_*4,m=d.matrixWorldInverse;a.getNormalMatrix(m),(v===null||v.length<u)&&(v=new Float32Array(u));for(let p=0,x=g;p!==_;++p,x+=4)o.copy(f[p]).applyMatrix4(m,a),o.normal.toArray(v,x),v[x+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}function ST(t){let e=new WeakMap;function n(o,a){return a===Af?o.mapping=po:a===Cf&&(o.mapping=mo),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Af||a===Cf)if(e.has(o)){let l=e.get(o).texture;return n(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new kf(l.height/2);return c.fromEquirectangularTexture(t,o),e.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var ru=class extends nu{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},lo=4,fy=[.125,.215,.35,.446,.526,.582],es=20,yf=new ru,py=new Xe,_f=null,xf=0,Mf=0,Kr=(1+Math.sqrt(5))/2,no=1/Kr,my=[new U(1,1,1),new U(-1,1,1),new U(1,1,-1),new U(-1,1,-1),new U(0,Kr,no),new U(0,Kr,-no),new U(no,0,Kr),new U(-no,0,Kr),new U(Kr,no,0),new U(-Kr,no,0)],su=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){_f=this._renderer.getRenderTarget(),xf=this._renderer.getActiveCubeFace(),Mf=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_f,xf,Mf),e.scissorTest=!1,Dc(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===po||e.mapping===mo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_f=this._renderer.getRenderTarget(),xf=this._renderer.getActiveCubeFace(),Mf=this._renderer.getActiveMipmapLevel();let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Wn,minFilter:Wn,generateMipmaps:!1,type:Ia,format:si,colorSpace:Gi,depthBuffer:!1},r=gy(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gy(e,n,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ET(s)),this._blurMaterial=wT(s,e,n)}return r}_compileMaterial(e){let n=new ve(this._lodPlanes[0],e);this._renderer.compile(n,yf)}_sceneToCubeUV(e,n,i,r){let a=new gn(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(py),h.toneMapping=Er,h.autoClear=!1;let g=new qt({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),y=new ve(new Si,g),_=!1,v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,_=!0):(g.color.copy(py),_=!0);for(let u=0;u<6;u++){let m=u%3;m===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):m===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let p=this._cubeSize;Dc(r,m*p,u>2?p:0,p,p),h.setRenderTarget(r),_&&h.render(y,a),h.render(e,a)}y.geometry.dispose(),y.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=v}_textureToCubeUV(e,n){let i=this._renderer,r=e.mapping===po||e.mapping===mo;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=yy()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vy());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ve(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Dc(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,yf)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=my[(r-1)%my.length];this._blur(e,r-1,r,s,o)}n.autoClear=i}_blur(e,n,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ve(this._lodPlanes[r],c),d=c.uniforms,g=this._sizeLods[i]-1,y=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*es-1),_=s/y,v=isFinite(s)?1+Math.floor(h*_):es;v>es&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${es}`);let u=[],m=0;for(let C=0;C<es;++C){let N=C/_,M=Math.exp(-N*N/2);u.push(M),C===0?m+=M:C<v&&(m+=2*M)}for(let C=0;C<u.length;C++)u[C]=u[C]/m;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:p}=this;d.dTheta.value=y,d.mipInt.value=p-i;let x=this._sizeLods[r],T=3*x*(r>p-lo?r-p+lo:0),b=4*(this._cubeSize-x);Dc(n,T,b,3*x,2*x),l.setRenderTarget(n),l.render(f,yf)}};function ET(t){let e=[],n=[],i=[],r=t,s=t-lo+1+fy.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);n.push(a);let l=1/a;o>t-lo?l=fy[o-t+lo-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],g=6,y=6,_=3,v=2,u=1,m=new Float32Array(_*y*g),p=new Float32Array(v*y*g),x=new Float32Array(u*y*g);for(let b=0;b<g;b++){let C=b%3*2/3-1,N=b>2?0:-1,M=[C,N,0,C+2/3,N,0,C+2/3,N+1,0,C,N,0,C+2/3,N+1,0,C,N+1,0];m.set(M,_*y*b),p.set(d,v*y*b);let w=[b,b,b,b,b,b];x.set(w,u*y*b)}let T=new Dn;T.setAttribute("position",new En(m,_)),T.setAttribute("uv",new En(p,v)),T.setAttribute("faceIndex",new En(x,u)),e.push(T),r>lo&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function gy(t,e,n){let i=new Wi(t,e,n);return i.texture.mapping=vu,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Dc(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function wT(t,e,n){let i=new Float32Array(es),r=new U(0,1,0);return new Yi({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:pp(),fragmentShader:`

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
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function vy(){return new Yi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pp(),fragmentShader:`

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
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function yy(){return new Yi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function pp(){return`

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
	`}function TT(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Af||l===Cf,h=l===po||l===mo;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=e.get(a);return n===null&&(n=new su(t)),f=c?n.fromEquirectangular(a,f):n.fromCubemap(a,f),e.set(a,f),f.texture}else{if(e.has(a))return e.get(a).texture;{let f=a.image;if(c&&f&&f.height>0||h&&f&&r(f)){n===null&&(n=new su(t));let d=c?n.fromEquirectangular(a):n.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",s),d.texture}else return null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function bT(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){let r=n(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function AT(t,e,n,i){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let y in d.attributes)e.remove(d.attributes[y]);for(let y in d.morphAttributes){let _=d.morphAttributes[y];for(let v=0,u=_.length;v<u;v++)e.remove(_[v])}d.removeEventListener("dispose",o),delete r[d.id];let g=s.get(d);g&&(e.remove(g),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,n.memory.geometries++),d}function l(f){let d=f.attributes;for(let y in d)e.update(d[y],t.ARRAY_BUFFER);let g=f.morphAttributes;for(let y in g){let _=g[y];for(let v=0,u=_.length;v<u;v++)e.update(_[v],t.ARRAY_BUFFER)}}function c(f){let d=[],g=f.index,y=f.attributes.position,_=0;if(g!==null){let m=g.array;_=g.version;for(let p=0,x=m.length;p<x;p+=3){let T=m[p+0],b=m[p+1],C=m[p+2];d.push(T,b,b,C,C,T)}}else if(y!==void 0){let m=y.array;_=y.version;for(let p=0,x=m.length/3-1;p<x;p+=3){let T=p+0,b=p+1,C=p+2;d.push(T,b,b,C,C,T)}}else return;let v=new(Qy(d)?tu:eu)(d,1);v.version=_;let u=s.get(f);u&&e.remove(u),s.set(f,v)}function h(f){let d=s.get(f);if(d){let g=f.index;g!==null&&d.version<g.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function CT(t,e,n,i){let r=i.isWebGL2,s;function o(g){s=g}let a,l;function c(g){a=g.type,l=g.bytesPerElement}function h(g,y){t.drawElements(s,y,a,g*l),n.update(y,s,1)}function f(g,y,_){if(_===0)return;let v,u;if(r)v=t,u="drawElementsInstanced";else if(v=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",v===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}v[u](s,y,a,g*l,_),n.update(y,s,_)}function d(g,y,_){if(_===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let u=0;u<_;u++)this.render(g[u]/l,y[u]);else{v.multiDrawElementsWEBGL(s,y,0,a,g,0,_);let u=0;for(let m=0;m<_;m++)u+=y[m];n.update(u,s,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=f,this.renderMultiDraw=d}function RT(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function PT(t,e){return t[0]-e[0]}function LT(t,e){return Math.abs(e[1])-Math.abs(t[1])}function IT(t,e,n){let i={},r=new Float32Array(8),s=new WeakMap,o=new Ht,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,f){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,y=g!==void 0?g.length:0,_=s.get(h);if(_===void 0||_.count!==y){let D=function(){Y.dispose(),s.delete(h),h.removeEventListener("dispose",D)};_!==void 0&&_.texture.dispose();let m=h.morphAttributes.position!==void 0,p=h.morphAttributes.normal!==void 0,x=h.morphAttributes.color!==void 0,T=h.morphAttributes.position||[],b=h.morphAttributes.normal||[],C=h.morphAttributes.color||[],N=0;m===!0&&(N=1),p===!0&&(N=2),x===!0&&(N=3);let M=h.attributes.position.count*N,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let k=new Float32Array(M*w*4*y),Y=new jc(k,M,w,y);Y.type=Mr,Y.needsUpdate=!0;let ee=N*4;for(let L=0;L<y;L++){let X=T[L],J=b[L],Z=C[L],z=M*w*4*L;for(let $=0;$<X.count;$++){let Q=$*ee;m===!0&&(o.fromBufferAttribute(X,$),k[z+Q+0]=o.x,k[z+Q+1]=o.y,k[z+Q+2]=o.z,k[z+Q+3]=0),p===!0&&(o.fromBufferAttribute(J,$),k[z+Q+4]=o.x,k[z+Q+5]=o.y,k[z+Q+6]=o.z,k[z+Q+7]=0),x===!0&&(o.fromBufferAttribute(Z,$),k[z+Q+8]=o.x,k[z+Q+9]=o.y,k[z+Q+10]=o.z,k[z+Q+11]=Z.itemSize===4?o.w:1)}}_={count:y,texture:Y,size:new ke(M,w)},s.set(h,_),h.addEventListener("dispose",D)}let v=0;for(let m=0;m<d.length;m++)v+=d[m];let u=h.morphTargetsRelative?1:1-v;f.getUniforms().setValue(t,"morphTargetBaseInfluence",u),f.getUniforms().setValue(t,"morphTargetInfluences",d),f.getUniforms().setValue(t,"morphTargetsTexture",_.texture,n),f.getUniforms().setValue(t,"morphTargetsTextureSize",_.size)}else{let g=d===void 0?0:d.length,y=i[h.id];if(y===void 0||y.length!==g){y=[];for(let p=0;p<g;p++)y[p]=[p,0];i[h.id]=y}for(let p=0;p<g;p++){let x=y[p];x[0]=p,x[1]=d[p]}y.sort(LT);for(let p=0;p<8;p++)p<g&&y[p][1]?(a[p][0]=y[p][0],a[p][1]=y[p][1]):(a[p][0]=Number.MAX_SAFE_INTEGER,a[p][1]=0);a.sort(PT);let _=h.morphAttributes.position,v=h.morphAttributes.normal,u=0;for(let p=0;p<8;p++){let x=a[p],T=x[0],b=x[1];T!==Number.MAX_SAFE_INTEGER&&b?(_&&h.getAttribute("morphTarget"+p)!==_[T]&&h.setAttribute("morphTarget"+p,_[T]),v&&h.getAttribute("morphNormal"+p)!==v[T]&&h.setAttribute("morphNormal"+p,v[T]),r[p]=b,u+=b):(_&&h.hasAttribute("morphTarget"+p)===!0&&h.deleteAttribute("morphTarget"+p),v&&h.hasAttribute("morphNormal"+p)===!0&&h.deleteAttribute("morphNormal"+p),r[p]=0)}let m=h.morphTargetsRelative?1:1-u;f.getUniforms().setValue(t,"morphTargetBaseInfluence",m),f.getUniforms().setValue(t,"morphTargetInfluences",r)}}return{update:l}}function NT(t,e,n,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}var ou=class extends Yn{constructor(e,n,i,r,s,o,a,l,c,h){if(h=h!==void 0?h:is,h!==is&&h!==go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===is&&(i=xr),i===void 0&&h===go&&(i=ns),super(null,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=a!==void 0?a:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},i_=new Yn,r_=new ou(1,1);r_.compareFunction=jy;var s_=new jc,o_=new Uf,a_=new iu,_y=[],xy=[],My=new Float32Array(16),Sy=new Float32Array(9),Ey=new Float32Array(4);function Mo(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,s=_y[r];if(s===void 0&&(s=new Float32Array(r),_y[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Nt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Dt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function _u(t,e){let n=xy[e];n===void 0&&(n=new Int32Array(e),xy[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function DT(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function UT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Nt(n,e))return;t.uniform2fv(this.addr,e),Dt(n,e)}}function OT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Nt(n,e))return;t.uniform3fv(this.addr,e),Dt(n,e)}}function FT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Nt(n,e))return;t.uniform4fv(this.addr,e),Dt(n,e)}}function kT(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Nt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Dt(n,e)}else{if(Nt(n,i))return;Ey.set(i),t.uniformMatrix2fv(this.addr,!1,Ey),Dt(n,i)}}function zT(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Nt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Dt(n,e)}else{if(Nt(n,i))return;Sy.set(i),t.uniformMatrix3fv(this.addr,!1,Sy),Dt(n,i)}}function BT(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Nt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Dt(n,e)}else{if(Nt(n,i))return;My.set(i),t.uniformMatrix4fv(this.addr,!1,My),Dt(n,i)}}function HT(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function VT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Nt(n,e))return;t.uniform2iv(this.addr,e),Dt(n,e)}}function GT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Nt(n,e))return;t.uniform3iv(this.addr,e),Dt(n,e)}}function WT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Nt(n,e))return;t.uniform4iv(this.addr,e),Dt(n,e)}}function XT(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function YT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Nt(n,e))return;t.uniform2uiv(this.addr,e),Dt(n,e)}}function qT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Nt(n,e))return;t.uniform3uiv(this.addr,e),Dt(n,e)}}function $T(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Nt(n,e))return;t.uniform4uiv(this.addr,e),Dt(n,e)}}function ZT(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s=this.type===t.SAMPLER_2D_SHADOW?r_:i_;n.setTexture2D(e||s,r)}function JT(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||o_,r)}function jT(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||a_,r)}function KT(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||s_,r)}function QT(t){switch(t){case 5126:return DT;case 35664:return UT;case 35665:return OT;case 35666:return FT;case 35674:return kT;case 35675:return zT;case 35676:return BT;case 5124:case 35670:return HT;case 35667:case 35671:return VT;case 35668:case 35672:return GT;case 35669:case 35673:return WT;case 5125:return XT;case 36294:return YT;case 36295:return qT;case 36296:return $T;case 35678:case 36198:case 36298:case 36306:case 35682:return ZT;case 35679:case 36299:case 36307:return JT;case 35680:case 36300:case 36308:case 36293:return jT;case 36289:case 36303:case 36311:case 36292:return KT}}function eb(t,e){t.uniform1fv(this.addr,e)}function tb(t,e){let n=Mo(e,this.size,2);t.uniform2fv(this.addr,n)}function nb(t,e){let n=Mo(e,this.size,3);t.uniform3fv(this.addr,n)}function ib(t,e){let n=Mo(e,this.size,4);t.uniform4fv(this.addr,n)}function rb(t,e){let n=Mo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function sb(t,e){let n=Mo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function ob(t,e){let n=Mo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function ab(t,e){t.uniform1iv(this.addr,e)}function lb(t,e){t.uniform2iv(this.addr,e)}function cb(t,e){t.uniform3iv(this.addr,e)}function ub(t,e){t.uniform4iv(this.addr,e)}function hb(t,e){t.uniform1uiv(this.addr,e)}function db(t,e){t.uniform2uiv(this.addr,e)}function fb(t,e){t.uniform3uiv(this.addr,e)}function pb(t,e){t.uniform4uiv(this.addr,e)}function mb(t,e,n){let i=this.cache,r=e.length,s=_u(n,r);Nt(i,s)||(t.uniform1iv(this.addr,s),Dt(i,s));for(let o=0;o!==r;++o)n.setTexture2D(e[o]||i_,s[o])}function gb(t,e,n){let i=this.cache,r=e.length,s=_u(n,r);Nt(i,s)||(t.uniform1iv(this.addr,s),Dt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||o_,s[o])}function vb(t,e,n){let i=this.cache,r=e.length,s=_u(n,r);Nt(i,s)||(t.uniform1iv(this.addr,s),Dt(i,s));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a_,s[o])}function yb(t,e,n){let i=this.cache,r=e.length,s=_u(n,r);Nt(i,s)||(t.uniform1iv(this.addr,s),Dt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||s_,s[o])}function _b(t){switch(t){case 5126:return eb;case 35664:return tb;case 35665:return nb;case 35666:return ib;case 35674:return rb;case 35675:return sb;case 35676:return ob;case 5124:case 35670:return ab;case 35667:case 35671:return lb;case 35668:case 35672:return cb;case 35669:case 35673:return ub;case 5125:return hb;case 36294:return db;case 36295:return fb;case 36296:return pb;case 35678:case 36198:case 36298:case 36306:case 35682:return mb;case 35679:case 36299:case 36307:return gb;case 35680:case 36300:case 36308:case 36293:return vb;case 36289:case 36303:case 36311:case 36292:return yb}}var zf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=QT(n.type)}},Bf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=_b(n.type)}},Hf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,n[a.id],i)}}},Sf=/(\w+)(\])?(\[|\.)?/g;function wy(t,e){t.seq.push(e),t.map[e.id]=e}function xb(t,e,n){let i=t.name,r=i.length;for(Sf.lastIndex=0;;){let s=Sf.exec(i),o=Sf.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){wy(n,c===void 0?new zf(a,t,e):new Bf(a,t,e));break}else{let f=n.map[a];f===void 0&&(f=new Hf(a),wy(n,f)),n=f}}}var fo=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(n,r),o=e.getUniformLocation(n,s.name);xb(s,o,this)}}setValue(e,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){let a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in n&&i.push(o)}return i}};function Ty(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var Mb=37297,Sb=0;function Eb(t,e){let n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}function wb(t){let e=rt.getPrimaries(rt.workingColorSpace),n=rt.getPrimaries(t),i;switch(e===n?i="":e===Xc&&n===Wc?i="LinearDisplayP3ToLinearSRGB":e===Wc&&n===Xc&&(i="LinearSRGBToLinearDisplayP3"),t){case Gi:case yu:return[i,"LinearTransferOETF"];case At:case dp:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[i,"LinearTransferOETF"]}}function by(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+Eb(t.getShaderSource(e),o)}else return r}function Tb(t,e){let n=wb(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function bb(t,e){let n;switch(e){case LM:n="Linear";break;case IM:n="Reinhard";break;case NM:n="OptimizedCineon";break;case DM:n="ACESFilmic";break;case OM:n="AgX";break;case UM:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function Ab(t){return[t.extensionDerivatives||t.envMapCubeUVHeight||t.bumpMap||t.normalMapTangentSpace||t.clearcoatNormalMap||t.flatShading||t.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(t.extensionFragDepth||t.logarithmicDepthBuffer)&&t.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",t.extensionDrawBuffers&&t.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(t.extensionShaderTextureLOD||t.envMap||t.transmission)&&t.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(co).join(`
`)}function Cb(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(co).join(`
`)}function Rb(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Pb(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=t.getActiveAttrib(e,r),o=s.name,a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function co(t){return t!==""}function Ay(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cy(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Lb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vf(t){return t.replace(Lb,Nb)}var Ib=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Nb(t,e){let n=Ve[e];if(n===void 0){let i=Ib.get(e);if(i!==void 0)n=Ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Vf(n)}var Db=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ry(t){return t.replace(Db,Ub)}function Ub(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Py(t){let e="precision "+t.precision+` float;
precision `+t.precision+" int;";return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ob(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===By?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===sM?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===zi&&(e="SHADOWMAP_TYPE_VSM"),e}function Fb(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case po:case mo:e="ENVMAP_TYPE_CUBE";break;case vu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kb(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===mo&&(e="ENVMAP_MODE_REFRACTION"),e}function zb(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case up:e="ENVMAP_BLENDING_MULTIPLY";break;case RM:e="ENVMAP_BLENDING_MIX";break;case PM:e="ENVMAP_BLENDING_ADD";break}return e}function Bb(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Hb(t,e,n,i){let r=t.getContext(),s=n.defines,o=n.vertexShader,a=n.fragmentShader,l=Ob(n),c=Fb(n),h=kb(n),f=zb(n),d=Bb(n),g=n.isWebGL2?"":Ab(n),y=Cb(n),_=Rb(s),v=r.createProgram(),u,m,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(u=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(co).join(`
`),u.length>0&&(u+=`
`),m=[g,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(co).join(`
`),m.length>0&&(m+=`
`)):(u=[Py(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),m=[g,Py(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Er?"#define TONE_MAPPING":"",n.toneMapping!==Er?Ve.tonemapping_pars_fragment:"",n.toneMapping!==Er?bb("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,Tb("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(co).join(`
`)),o=Vf(o),o=Ay(o,n),o=Cy(o,n),a=Vf(a),a=Ay(a,n),a=Cy(a,n),o=Ry(o),a=Ry(a),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,u=[y,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,m=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===Zv?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Zv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=p+u+o,T=p+m+a,b=Ty(r,r.VERTEX_SHADER,x),C=Ty(r,r.FRAGMENT_SHADER,T);r.attachShader(v,b),r.attachShader(v,C),n.index0AttributeName!==void 0?r.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function N(Y){if(t.debug.checkShaderErrors){let ee=r.getProgramInfoLog(v).trim(),D=r.getShaderInfoLog(b).trim(),L=r.getShaderInfoLog(C).trim(),X=!0,J=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(X=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,v,b,C);else{let Z=by(r,b,"vertex"),z=by(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Program Info Log: `+ee+`
`+Z+`
`+z)}else ee!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ee):(D===""||L==="")&&(J=!1);J&&(Y.diagnostics={runnable:X,programLog:ee,vertexShader:{log:D,prefix:u},fragmentShader:{log:L,prefix:m}})}r.deleteShader(b),r.deleteShader(C),M=new fo(r,v),w=Pb(r,v)}let M;this.getUniforms=function(){return M===void 0&&N(this),M};let w;this.getAttributes=function(){return w===void 0&&N(this),w};let k=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=r.getProgramParameter(v,Mb)),k},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Sb++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=C,this}var Vb=0,Gf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Wf(e),n.set(e,i)),i}},Wf=class{constructor(e){this.id=Vb++,this.code=e,this.usedTimes=0}};function Gb(t,e,n,i,r,s,o){let a=new Qc,l=new Gf,c=[],h=r.isWebGL2,f=r.logarithmicDepthBuffer,d=r.vertexTextures,g=r.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return M===0?"uv":`uv${M}`}function v(M,w,k,Y,ee){let D=Y.fog,L=ee.geometry,X=M.isMeshStandardMaterial?Y.environment:null,J=(M.isMeshStandardMaterial?n:e).get(M.envMap||X),Z=J&&J.mapping===vu?J.image.height:null,z=y[M.type];M.precision!==null&&(g=r.getMaxPrecision(M.precision),g!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",g,"instead."));let $=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Q=$!==void 0?$.length:0,ce=0;L.morphAttributes.position!==void 0&&(ce=1),L.morphAttributes.normal!==void 0&&(ce=2),L.morphAttributes.color!==void 0&&(ce=3);let q,K,de,Se;if(z){let on=xi[z];q=on.vertexShader,K=on.fragmentShader}else q=M.vertexShader,K=M.fragmentShader,l.update(M),de=l.getVertexShaderID(M),Se=l.getFragmentShaderID(M);let Me=t.getRenderTarget(),De=ee.isInstancedMesh===!0,Oe=ee.isBatchedMesh===!0,O=!!M.map,G=!!M.matcap,P=!!J,Re=!!M.aoMap,le=!!M.lightMap,pe=!!M.bumpMap,j=!!M.normalMap,be=!!M.displacementMap,Ae=!!M.emissiveMap,R=!!M.metalnessMap,E=!!M.roughnessMap,H=M.anisotropy>0,re=M.clearcoat>0,ne=M.iridescence>0,se=M.sheen>0,Ee=M.transmission>0,fe=H&&!!M.anisotropyMap,_e=re&&!!M.clearcoatMap,Ie=re&&!!M.clearcoatNormalMap,Ge=re&&!!M.clearcoatRoughnessMap,te=ne&&!!M.iridescenceMap,nt=ne&&!!M.iridescenceThicknessMap,Ze=se&&!!M.sheenColorMap,Fe=se&&!!M.sheenRoughnessMap,Ce=!!M.specularMap,xe=!!M.specularColorMap,He=!!M.specularIntensityMap,et=Ee&&!!M.transmissionMap,Mt=Ee&&!!M.thicknessMap,Ye=!!M.gradientMap,oe=!!M.alphaMap,I=M.alphaTest>0,ue=!!M.alphaHash,he=!!M.extensions,Ne=!!L.attributes.uv1,Pe=!!L.attributes.uv2,st=!!L.attributes.uv3,ot=Er;return M.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(ot=t.toneMapping),{isWebGL2:h,shaderID:z,shaderType:M.type,shaderName:M.name,vertexShader:q,fragmentShader:K,defines:M.defines,customVertexShaderID:de,customFragmentShaderID:Se,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:g,batching:Oe,instancing:De,instancingColor:De&&ee.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Me===null?t.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:Gi,map:O,matcap:G,envMap:P,envMapMode:P&&J.mapping,envMapCubeUVHeight:Z,aoMap:Re,lightMap:le,bumpMap:pe,normalMap:j,displacementMap:d&&be,emissiveMap:Ae,normalMapObjectSpace:j&&M.normalMapType===$M,normalMapTangentSpace:j&&M.normalMapType===Jy,metalnessMap:R,roughnessMap:E,anisotropy:H,anisotropyMap:fe,clearcoat:re,clearcoatMap:_e,clearcoatNormalMap:Ie,clearcoatRoughnessMap:Ge,iridescence:ne,iridescenceMap:te,iridescenceThicknessMap:nt,sheen:se,sheenColorMap:Ze,sheenRoughnessMap:Fe,specularMap:Ce,specularColorMap:xe,specularIntensityMap:He,transmission:Ee,transmissionMap:et,thicknessMap:Mt,gradientMap:Ye,opaque:M.transparent===!1&&M.blending===uo,alphaMap:oe,alphaTest:I,alphaHash:ue,combine:M.combine,mapUv:O&&_(M.map.channel),aoMapUv:Re&&_(M.aoMap.channel),lightMapUv:le&&_(M.lightMap.channel),bumpMapUv:pe&&_(M.bumpMap.channel),normalMapUv:j&&_(M.normalMap.channel),displacementMapUv:be&&_(M.displacementMap.channel),emissiveMapUv:Ae&&_(M.emissiveMap.channel),metalnessMapUv:R&&_(M.metalnessMap.channel),roughnessMapUv:E&&_(M.roughnessMap.channel),anisotropyMapUv:fe&&_(M.anisotropyMap.channel),clearcoatMapUv:_e&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Ie&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ge&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&_(M.sheenRoughnessMap.channel),specularMapUv:Ce&&_(M.specularMap.channel),specularColorMapUv:xe&&_(M.specularColorMap.channel),specularIntensityMapUv:He&&_(M.specularIntensityMap.channel),transmissionMapUv:et&&_(M.transmissionMap.channel),thicknessMapUv:Mt&&_(M.thicknessMap.channel),alphaMapUv:oe&&_(M.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(j||H),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,vertexUv1s:Ne,vertexUv2s:Pe,vertexUv3s:st,pointsUvs:ee.isPoints===!0&&!!L.attributes.uv&&(O||oe),fog:!!D,useFog:M.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:ee.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ce,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:t.shadowMap.enabled&&k.length>0,shadowMapType:t.shadowMap.type,toneMapping:ot,useLegacyLights:t._useLegacyLights,decodeVideoTexture:O&&M.map.isVideoTexture===!0&&rt.getTransfer(M.map.colorSpace)===dt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Nn,flipSided:M.side===Sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:he&&M.extensions.derivatives===!0,extensionFragDepth:he&&M.extensions.fragDepth===!0,extensionDrawBuffers:he&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:he&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:he&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function u(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let k in M.defines)w.push(k),w.push(M.defines[k]);return M.isRawShaderMaterial===!1&&(m(w,M),p(w,M),w.push(t.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function m(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function p(M,w){a.disableAll(),w.isWebGL2&&a.enable(0),w.supportsVertexTextures&&a.enable(1),w.instancing&&a.enable(2),w.instancingColor&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.skinning&&a.enable(4),w.morphTargets&&a.enable(5),w.morphNormals&&a.enable(6),w.morphColors&&a.enable(7),w.premultipliedAlpha&&a.enable(8),w.shadowMapEnabled&&a.enable(9),w.useLegacyLights&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function x(M){let w=y[M.type],k;if(w){let Y=xi[w];k=IS.clone(Y.uniforms)}else k=M.uniforms;return k}function T(M,w){let k;for(let Y=0,ee=c.length;Y<ee;Y++){let D=c[Y];if(D.cacheKey===w){k=D,++k.usedTimes;break}}return k===void 0&&(k=new Hb(t,w,M,s),c.push(k)),k}function b(M){if(--M.usedTimes===0){let w=c.indexOf(M);c[w]=c[c.length-1],c.pop(),M.destroy()}}function C(M){l.remove(M)}function N(){l.dispose()}return{getParameters:v,getProgramCacheKey:u,getUniforms:x,acquireProgram:T,releaseProgram:b,releaseShaderCache:C,programs:c,dispose:N}}function Wb(){let t=new WeakMap;function e(s){let o=t.get(s);return o===void 0&&(o={},t.set(s,o)),o}function n(s){t.delete(s)}function i(s,o,a){t.get(s)[o]=a}function r(){t=new WeakMap}return{get:e,remove:n,update:i,dispose:r}}function Xb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Ly(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Iy(){let t=[],e=0,n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(f,d,g,y,_,v){let u=t[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:g,groupOrder:y,renderOrder:f.renderOrder,z:_,group:v},t[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=g,u.groupOrder=y,u.renderOrder=f.renderOrder,u.z=_,u.group=v),e++,u}function a(f,d,g,y,_,v){let u=o(f,d,g,y,_,v);g.transmission>0?i.push(u):g.transparent===!0?r.push(u):n.push(u)}function l(f,d,g,y,_,v){let u=o(f,d,g,y,_,v);g.transmission>0?i.unshift(u):g.transparent===!0?r.unshift(u):n.unshift(u)}function c(f,d){n.length>1&&n.sort(f||Xb),i.length>1&&i.sort(d||Ly),r.length>1&&r.sort(d||Ly)}function h(){for(let f=e,d=t.length;f<d;f++){let g=t[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function Yb(){let t=new WeakMap;function e(i,r){let s=t.get(i),o;return s===void 0?(o=new Iy,t.set(i,[o])):r>=s.length?(o=new Iy,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function qb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new U,color:new Xe};break;case"SpotLight":n={position:new U,direction:new U,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new U,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new U,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":n={color:new Xe,position:new U,halfWidth:new U,halfHeight:new U};break}return t[e.id]=n,n}}}function $b(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var Zb=0;function Jb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function jb(t,e){let n=new qb,i=$b(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new U);let s=new U,o=new wt,a=new wt;function l(h,f){let d=0,g=0,y=0;for(let Y=0;Y<9;Y++)r.probe[Y].set(0,0,0);let _=0,v=0,u=0,m=0,p=0,x=0,T=0,b=0,C=0,N=0,M=0;h.sort(Jb);let w=f===!0?Math.PI:1;for(let Y=0,ee=h.length;Y<ee;Y++){let D=h[Y],L=D.color,X=D.intensity,J=D.distance,Z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=L.r*X*w,g+=L.g*X*w,y+=L.b*X*w;else if(D.isLightProbe){for(let z=0;z<9;z++)r.probe[z].addScaledVector(D.sh.coefficients[z],X);M++}else if(D.isDirectionalLight){let z=n.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity*w),D.castShadow){let $=D.shadow,Q=i.get(D);Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,r.directionalShadow[_]=Q,r.directionalShadowMap[_]=Z,r.directionalShadowMatrix[_]=D.shadow.matrix,x++}r.directional[_]=z,_++}else if(D.isSpotLight){let z=n.get(D);z.position.setFromMatrixPosition(D.matrixWorld),z.color.copy(L).multiplyScalar(X*w),z.distance=J,z.coneCos=Math.cos(D.angle),z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),z.decay=D.decay,r.spot[u]=z;let $=D.shadow;if(D.map&&(r.spotLightMap[C]=D.map,C++,$.updateMatrices(D),D.castShadow&&N++),r.spotLightMatrix[u]=$.matrix,D.castShadow){let Q=i.get(D);Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,r.spotShadow[u]=Q,r.spotShadowMap[u]=Z,b++}u++}else if(D.isRectAreaLight){let z=n.get(D);z.color.copy(L).multiplyScalar(X),z.halfWidth.set(D.width*.5,0,0),z.halfHeight.set(0,D.height*.5,0),r.rectArea[m]=z,m++}else if(D.isPointLight){let z=n.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity*w),z.distance=D.distance,z.decay=D.decay,D.castShadow){let $=D.shadow,Q=i.get(D);Q.shadowBias=$.bias,Q.shadowNormalBias=$.normalBias,Q.shadowRadius=$.radius,Q.shadowMapSize=$.mapSize,Q.shadowCameraNear=$.camera.near,Q.shadowCameraFar=$.camera.far,r.pointShadow[v]=Q,r.pointShadowMap[v]=Z,r.pointShadowMatrix[v]=D.shadow.matrix,T++}r.point[v]=z,v++}else if(D.isHemisphereLight){let z=n.get(D);z.skyColor.copy(D.color).multiplyScalar(X*w),z.groundColor.copy(D.groundColor).multiplyScalar(X*w),r.hemi[p]=z,p++}}m>0&&(e.isWebGL2?t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ae.LTC_FLOAT_1,r.rectAreaLTC2=ae.LTC_FLOAT_2):(r.rectAreaLTC1=ae.LTC_HALF_1,r.rectAreaLTC2=ae.LTC_HALF_2):t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ae.LTC_FLOAT_1,r.rectAreaLTC2=ae.LTC_FLOAT_2):t.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=ae.LTC_HALF_1,r.rectAreaLTC2=ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=d,r.ambient[1]=g,r.ambient[2]=y;let k=r.hash;(k.directionalLength!==_||k.pointLength!==v||k.spotLength!==u||k.rectAreaLength!==m||k.hemiLength!==p||k.numDirectionalShadows!==x||k.numPointShadows!==T||k.numSpotShadows!==b||k.numSpotMaps!==C||k.numLightProbes!==M)&&(r.directional.length=_,r.spot.length=u,r.rectArea.length=m,r.point.length=v,r.hemi.length=p,r.directionalShadow.length=x,r.directionalShadowMap.length=x,r.pointShadow.length=T,r.pointShadowMap.length=T,r.spotShadow.length=b,r.spotShadowMap.length=b,r.directionalShadowMatrix.length=x,r.pointShadowMatrix.length=T,r.spotLightMatrix.length=b+C-N,r.spotLightMap.length=C,r.numSpotLightShadowsWithMaps=N,r.numLightProbes=M,k.directionalLength=_,k.pointLength=v,k.spotLength=u,k.rectAreaLength=m,k.hemiLength=p,k.numDirectionalShadows=x,k.numPointShadows=T,k.numSpotShadows=b,k.numSpotMaps=C,k.numLightProbes=M,r.version=Zb++)}function c(h,f){let d=0,g=0,y=0,_=0,v=0,u=f.matrixWorldInverse;for(let m=0,p=h.length;m<p;m++){let x=h[m];if(x.isDirectionalLight){let T=r.directional[d];T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(u),d++}else if(x.isSpotLight){let T=r.spot[y];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(u),T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(u),y++}else if(x.isRectAreaLight){let T=r.rectArea[_];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(u),a.identity(),o.copy(x.matrixWorld),o.premultiply(u),a.extractRotation(o),T.halfWidth.set(x.width*.5,0,0),T.halfHeight.set(0,x.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(x.isPointLight){let T=r.point[g];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(u),g++}else if(x.isHemisphereLight){let T=r.hemi[v];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(u),v++}}}return{setup:l,setupView:c,state:r}}function Ny(t,e){let n=new jb(t,e),i=[],r=[];function s(){i.length=0,r.length=0}function o(f){i.push(f)}function a(f){r.push(f)}function l(f){n.setup(i,f)}function c(f){n.setupView(i,f)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:n},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Kb(t,e){let n=new WeakMap;function i(s,o=0){let a=n.get(s),l;return a===void 0?(l=new Ny(t,e),n.set(s,[l])):o>=a.length?(l=new Ny(t,e),a.push(l)):l=a[o],l}function r(){n=new WeakMap}return{get:i,dispose:r}}var Xf=class extends Cr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=YM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yf=class extends Cr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Qb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eA=`uniform sampler2D shadow_pass;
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
}`;function tA(t,e,n){let i=new Da,r=new ke,s=new ke,o=new Ht,a=new Xf({depthPacking:qM}),l=new Yf,c={},h=n.maxTextureSize,f={[Tr]:Sn,[Sn]:Tr,[Nn]:Nn},d=new Yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:Qb,fragmentShader:eA}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let y=new Dn;y.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ve(y,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=By;let u=this.type;this.render=function(b,C,N){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||b.length===0)return;let M=t.getRenderTarget(),w=t.getActiveCubeFace(),k=t.getActiveMipmapLevel(),Y=t.state;Y.setBlending(Sr),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let ee=u!==zi&&this.type===zi,D=u===zi&&this.type!==zi;for(let L=0,X=b.length;L<X;L++){let J=b[L],Z=J.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;r.copy(Z.mapSize);let z=Z.getFrameExtents();if(r.multiply(z),s.copy(Z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/z.x),r.x=s.x*z.x,Z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/z.y),r.y=s.y*z.y,Z.mapSize.y=s.y)),Z.map===null||ee===!0||D===!0){let Q=this.type!==zi?{minFilter:pn,magFilter:pn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Wi(r.x,r.y,Q),Z.map.texture.name=J.name+".shadowMap",Z.camera.updateProjectionMatrix()}t.setRenderTarget(Z.map),t.clear();let $=Z.getViewportCount();for(let Q=0;Q<$;Q++){let ce=Z.getViewport(Q);o.set(s.x*ce.x,s.y*ce.y,s.x*ce.z,s.y*ce.w),Y.viewport(o),Z.updateMatrices(J,Q),i=Z.getFrustum(),x(C,N,Z.camera,J,this.type)}Z.isPointLightShadow!==!0&&this.type===zi&&m(Z,N),Z.needsUpdate=!1}u=this.type,v.needsUpdate=!1,t.setRenderTarget(M,w,k)};function m(b,C){let N=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Wi(r.x,r.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,t.setRenderTarget(b.mapPass),t.clear(),t.renderBufferDirect(C,null,N,d,_,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value=b.mapSize,g.uniforms.radius.value=b.radius,t.setRenderTarget(b.map),t.clear(),t.renderBufferDirect(C,null,N,g,_,null)}function p(b,C,N,M){let w=null,k=N.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(k!==void 0)w=k;else if(w=N.isPointLight===!0?l:a,t.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let Y=w.uuid,ee=C.uuid,D=c[Y];D===void 0&&(D={},c[Y]=D);let L=D[ee];L===void 0&&(L=w.clone(),D[ee]=L,C.addEventListener("dispose",T)),w=L}if(w.visible=C.visible,w.wireframe=C.wireframe,M===zi?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:f[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,N.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let Y=t.properties.get(w);Y.light=N}return w}function x(b,C,N,M,w){if(b.visible===!1)return;if(b.layers.test(C.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===zi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,b.matrixWorld);let ee=e.update(b),D=b.material;if(Array.isArray(D)){let L=ee.groups;for(let X=0,J=L.length;X<J;X++){let Z=L[X],z=D[Z.materialIndex];if(z&&z.visible){let $=p(b,z,M,w);b.onBeforeShadow(t,b,C,N,ee,$,Z),t.renderBufferDirect(N,null,ee,$,b,Z),b.onAfterShadow(t,b,C,N,ee,$,Z)}}}else if(D.visible){let L=p(b,D,M,w);b.onBeforeShadow(t,b,C,N,ee,L,null),t.renderBufferDirect(N,null,ee,L,b,null),b.onAfterShadow(t,b,C,N,ee,L,null)}}let Y=b.children;for(let ee=0,D=Y.length;ee<D;ee++)x(Y[ee],C,N,M,w)}function T(b){b.target.removeEventListener("dispose",T);for(let N in c){let M=c[N],w=b.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}function nA(t,e,n){let i=n.isWebGL2;function r(){let I=!1,ue=new Ht,he=null,Ne=new Ht(0,0,0,0);return{setMask:function(Pe){he!==Pe&&!I&&(t.colorMask(Pe,Pe,Pe,Pe),he=Pe)},setLocked:function(Pe){I=Pe},setClear:function(Pe,st,ot,Ot,on){on===!0&&(Pe*=Ot,st*=Ot,ot*=Ot),ue.set(Pe,st,ot,Ot),Ne.equals(ue)===!1&&(t.clearColor(Pe,st,ot,Ot),Ne.copy(ue))},reset:function(){I=!1,he=null,Ne.set(-1,0,0,0)}}}function s(){let I=!1,ue=null,he=null,Ne=null;return{setTest:function(Pe){Pe?Oe(t.DEPTH_TEST):O(t.DEPTH_TEST)},setMask:function(Pe){ue!==Pe&&!I&&(t.depthMask(Pe),ue=Pe)},setFunc:function(Pe){if(he!==Pe){switch(Pe){case SM:t.depthFunc(t.NEVER);break;case EM:t.depthFunc(t.ALWAYS);break;case wM:t.depthFunc(t.LESS);break;case Bc:t.depthFunc(t.LEQUAL);break;case TM:t.depthFunc(t.EQUAL);break;case bM:t.depthFunc(t.GEQUAL);break;case AM:t.depthFunc(t.GREATER);break;case CM:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}he=Pe}},setLocked:function(Pe){I=Pe},setClear:function(Pe){Ne!==Pe&&(t.clearDepth(Pe),Ne=Pe)},reset:function(){I=!1,ue=null,he=null,Ne=null}}}function o(){let I=!1,ue=null,he=null,Ne=null,Pe=null,st=null,ot=null,Ot=null,on=null;return{setTest:function(at){I||(at?Oe(t.STENCIL_TEST):O(t.STENCIL_TEST))},setMask:function(at){ue!==at&&!I&&(t.stencilMask(at),ue=at)},setFunc:function(at,an,fi){(he!==at||Ne!==an||Pe!==fi)&&(t.stencilFunc(at,an,fi),he=at,Ne=an,Pe=fi)},setOp:function(at,an,fi){(st!==at||ot!==an||Ot!==fi)&&(t.stencilOp(at,an,fi),st=at,ot=an,Ot=fi)},setLocked:function(at){I=at},setClear:function(at){on!==at&&(t.clearStencil(at),on=at)},reset:function(){I=!1,ue=null,he=null,Ne=null,Pe=null,st=null,ot=null,Ot=null,on=null}}}let a=new r,l=new s,c=new o,h=new WeakMap,f=new WeakMap,d={},g={},y=new WeakMap,_=[],v=null,u=!1,m=null,p=null,x=null,T=null,b=null,C=null,N=null,M=new Xe(0,0,0),w=0,k=!1,Y=null,ee=null,D=null,L=null,X=null,J=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,z=0,$=t.getParameter(t.VERSION);$.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec($)[1]),Z=z>=1):$.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Z=z>=2);let Q=null,ce={},q=t.getParameter(t.SCISSOR_BOX),K=t.getParameter(t.VIEWPORT),de=new Ht().fromArray(q),Se=new Ht().fromArray(K);function Me(I,ue,he,Ne){let Pe=new Uint8Array(4),st=t.createTexture();t.bindTexture(I,st),t.texParameteri(I,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(I,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ot=0;ot<he;ot++)i&&(I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY)?t.texImage3D(ue,0,t.RGBA,1,1,Ne,0,t.RGBA,t.UNSIGNED_BYTE,Pe):t.texImage2D(ue+ot,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Pe);return st}let De={};De[t.TEXTURE_2D]=Me(t.TEXTURE_2D,t.TEXTURE_2D,1),De[t.TEXTURE_CUBE_MAP]=Me(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(De[t.TEXTURE_2D_ARRAY]=Me(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),De[t.TEXTURE_3D]=Me(t.TEXTURE_3D,t.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Oe(t.DEPTH_TEST),l.setFunc(Bc),Ae(!1),R(fv),Oe(t.CULL_FACE),j(Sr);function Oe(I){d[I]!==!0&&(t.enable(I),d[I]=!0)}function O(I){d[I]!==!1&&(t.disable(I),d[I]=!1)}function G(I,ue){return g[I]!==ue?(t.bindFramebuffer(I,ue),g[I]=ue,i&&(I===t.DRAW_FRAMEBUFFER&&(g[t.FRAMEBUFFER]=ue),I===t.FRAMEBUFFER&&(g[t.DRAW_FRAMEBUFFER]=ue)),!0):!1}function P(I,ue){let he=_,Ne=!1;if(I)if(he=y.get(ue),he===void 0&&(he=[],y.set(ue,he)),I.isWebGLMultipleRenderTargets){let Pe=I.texture;if(he.length!==Pe.length||he[0]!==t.COLOR_ATTACHMENT0){for(let st=0,ot=Pe.length;st<ot;st++)he[st]=t.COLOR_ATTACHMENT0+st;he.length=Pe.length,Ne=!0}}else he[0]!==t.COLOR_ATTACHMENT0&&(he[0]=t.COLOR_ATTACHMENT0,Ne=!0);else he[0]!==t.BACK&&(he[0]=t.BACK,Ne=!0);Ne&&(n.isWebGL2?t.drawBuffers(he):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(he))}function Re(I){return v!==I?(t.useProgram(I),v=I,!0):!1}let le={[Qr]:t.FUNC_ADD,[aM]:t.FUNC_SUBTRACT,[lM]:t.FUNC_REVERSE_SUBTRACT};if(i)le[vv]=t.MIN,le[yv]=t.MAX;else{let I=e.get("EXT_blend_minmax");I!==null&&(le[vv]=I.MIN_EXT,le[yv]=I.MAX_EXT)}let pe={[cM]:t.ZERO,[uM]:t.ONE,[hM]:t.SRC_COLOR,[Tf]:t.SRC_ALPHA,[vM]:t.SRC_ALPHA_SATURATE,[mM]:t.DST_COLOR,[fM]:t.DST_ALPHA,[dM]:t.ONE_MINUS_SRC_COLOR,[bf]:t.ONE_MINUS_SRC_ALPHA,[gM]:t.ONE_MINUS_DST_COLOR,[pM]:t.ONE_MINUS_DST_ALPHA,[yM]:t.CONSTANT_COLOR,[_M]:t.ONE_MINUS_CONSTANT_COLOR,[xM]:t.CONSTANT_ALPHA,[MM]:t.ONE_MINUS_CONSTANT_ALPHA};function j(I,ue,he,Ne,Pe,st,ot,Ot,on,at){if(I===Sr){u===!0&&(O(t.BLEND),u=!1);return}if(u===!1&&(Oe(t.BLEND),u=!0),I!==oM){if(I!==m||at!==k){if((p!==Qr||b!==Qr)&&(t.blendEquation(t.FUNC_ADD),p=Qr,b=Qr),at)switch(I){case uo:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case pv:t.blendFunc(t.ONE,t.ONE);break;case mv:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case gv:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case uo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case pv:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case mv:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case gv:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}x=null,T=null,C=null,N=null,M.set(0,0,0),w=0,m=I,k=at}return}Pe=Pe||ue,st=st||he,ot=ot||Ne,(ue!==p||Pe!==b)&&(t.blendEquationSeparate(le[ue],le[Pe]),p=ue,b=Pe),(he!==x||Ne!==T||st!==C||ot!==N)&&(t.blendFuncSeparate(pe[he],pe[Ne],pe[st],pe[ot]),x=he,T=Ne,C=st,N=ot),(Ot.equals(M)===!1||on!==w)&&(t.blendColor(Ot.r,Ot.g,Ot.b,on),M.copy(Ot),w=on),m=I,k=!1}function be(I,ue){I.side===Nn?O(t.CULL_FACE):Oe(t.CULL_FACE);let he=I.side===Sn;ue&&(he=!he),Ae(he),I.blending===uo&&I.transparent===!1?j(Sr):j(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),l.setFunc(I.depthFunc),l.setTest(I.depthTest),l.setMask(I.depthWrite),a.setMask(I.colorWrite);let Ne=I.stencilWrite;c.setTest(Ne),Ne&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),H(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Oe(t.SAMPLE_ALPHA_TO_COVERAGE):O(t.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(I){Y!==I&&(I?t.frontFace(t.CW):t.frontFace(t.CCW),Y=I)}function R(I){I!==iM?(Oe(t.CULL_FACE),I!==ee&&(I===fv?t.cullFace(t.BACK):I===rM?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):O(t.CULL_FACE),ee=I}function E(I){I!==D&&(Z&&t.lineWidth(I),D=I)}function H(I,ue,he){I?(Oe(t.POLYGON_OFFSET_FILL),(L!==ue||X!==he)&&(t.polygonOffset(ue,he),L=ue,X=he)):O(t.POLYGON_OFFSET_FILL)}function re(I){I?Oe(t.SCISSOR_TEST):O(t.SCISSOR_TEST)}function ne(I){I===void 0&&(I=t.TEXTURE0+J-1),Q!==I&&(t.activeTexture(I),Q=I)}function se(I,ue,he){he===void 0&&(Q===null?he=t.TEXTURE0+J-1:he=Q);let Ne=ce[he];Ne===void 0&&(Ne={type:void 0,texture:void 0},ce[he]=Ne),(Ne.type!==I||Ne.texture!==ue)&&(Q!==he&&(t.activeTexture(he),Q=he),t.bindTexture(I,ue||De[I]),Ne.type=I,Ne.texture=ue)}function Ee(){let I=ce[Q];I!==void 0&&I.type!==void 0&&(t.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function fe(){try{t.compressedTexImage2D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function _e(){try{t.compressedTexImage3D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ie(){try{t.texSubImage2D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ge(){try{t.texSubImage3D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function te(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function nt(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ze(){try{t.texStorage2D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Fe(){try{t.texStorage3D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ce(){try{t.texImage2D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xe(){try{t.texImage3D.apply(t,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function He(I){de.equals(I)===!1&&(t.scissor(I.x,I.y,I.z,I.w),de.copy(I))}function et(I){Se.equals(I)===!1&&(t.viewport(I.x,I.y,I.z,I.w),Se.copy(I))}function Mt(I,ue){let he=f.get(ue);he===void 0&&(he=new WeakMap,f.set(ue,he));let Ne=he.get(I);Ne===void 0&&(Ne=t.getUniformBlockIndex(ue,I.name),he.set(I,Ne))}function Ye(I,ue){let Ne=f.get(ue).get(I);h.get(ue)!==Ne&&(t.uniformBlockBinding(ue,Ne,I.__bindingPointIndex),h.set(ue,Ne))}function oe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),i===!0&&(t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},Q=null,ce={},g={},y=new WeakMap,_=[],v=null,u=!1,m=null,p=null,x=null,T=null,b=null,C=null,N=null,M=new Xe(0,0,0),w=0,k=!1,Y=null,ee=null,D=null,L=null,X=null,de.set(0,0,t.canvas.width,t.canvas.height),Se.set(0,0,t.canvas.width,t.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Oe,disable:O,bindFramebuffer:G,drawBuffers:P,useProgram:Re,setBlending:j,setMaterial:be,setFlipSided:Ae,setCullFace:R,setLineWidth:E,setPolygonOffset:H,setScissorTest:re,activeTexture:ne,bindTexture:se,unbindTexture:Ee,compressedTexImage2D:fe,compressedTexImage3D:_e,texImage2D:Ce,texImage3D:xe,updateUBOMapping:Mt,uniformBlockBinding:Ye,texStorage2D:Ze,texStorage3D:Fe,texSubImage2D:Ie,texSubImage3D:Ge,compressedTexSubImage2D:te,compressedTexSubImage3D:nt,scissor:He,viewport:et,reset:oe}}function iA(t,e,n,i,r,s,o){let a=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,f,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(R,E){return g?new OffscreenCanvas(R,E):$c("canvas")}function _(R,E,H,re){let ne=1;if((R.width>re||R.height>re)&&(ne=re/Math.max(R.width,R.height)),ne<1||E===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){let se=E?qc:Math.floor,Ee=se(ne*R.width),fe=se(ne*R.height);f===void 0&&(f=y(Ee,fe));let _e=H?y(Ee,fe):f;return _e.width=Ee,_e.height=fe,_e.getContext("2d").drawImage(R,0,0,Ee,fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+Ee+"x"+fe+")."),_e}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function v(R){return Nf(R.width)&&Nf(R.height)}function u(R){return a?!1:R.wrapS!==ri||R.wrapT!==ri||R.minFilter!==pn&&R.minFilter!==Wn}function m(R,E){return R.generateMipmaps&&E&&R.minFilter!==pn&&R.minFilter!==Wn}function p(R){t.generateMipmap(R)}function x(R,E,H,re,ne=!1){if(a===!1)return E;if(R!==null){if(t[R]!==void 0)return t[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let se=E;if(E===t.RED&&(H===t.FLOAT&&(se=t.R32F),H===t.HALF_FLOAT&&(se=t.R16F),H===t.UNSIGNED_BYTE&&(se=t.R8)),E===t.RED_INTEGER&&(H===t.UNSIGNED_BYTE&&(se=t.R8UI),H===t.UNSIGNED_SHORT&&(se=t.R16UI),H===t.UNSIGNED_INT&&(se=t.R32UI),H===t.BYTE&&(se=t.R8I),H===t.SHORT&&(se=t.R16I),H===t.INT&&(se=t.R32I)),E===t.RG&&(H===t.FLOAT&&(se=t.RG32F),H===t.HALF_FLOAT&&(se=t.RG16F),H===t.UNSIGNED_BYTE&&(se=t.RG8)),E===t.RGBA){let Ee=ne?Gc:rt.getTransfer(re);H===t.FLOAT&&(se=t.RGBA32F),H===t.HALF_FLOAT&&(se=t.RGBA16F),H===t.UNSIGNED_BYTE&&(se=Ee===dt?t.SRGB8_ALPHA8:t.RGBA8),H===t.UNSIGNED_SHORT_4_4_4_4&&(se=t.RGBA4),H===t.UNSIGNED_SHORT_5_5_5_1&&(se=t.RGB5_A1)}return(se===t.R16F||se===t.R32F||se===t.RG16F||se===t.RG32F||se===t.RGBA16F||se===t.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function T(R,E,H){return m(R,H)===!0||R.isFramebufferTexture&&R.minFilter!==pn&&R.minFilter!==Wn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function b(R){return R===pn||R===_v||R===qd?t.NEAREST:t.LINEAR}function C(R){let E=R.target;E.removeEventListener("dispose",C),M(E),E.isVideoTexture&&h.delete(E)}function N(R){let E=R.target;E.removeEventListener("dispose",N),k(E)}function M(R){let E=i.get(R);if(E.__webglInit===void 0)return;let H=R.source,re=d.get(H);if(re){let ne=re[E.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&w(R),Object.keys(re).length===0&&d.delete(H)}i.remove(R)}function w(R){let E=i.get(R);t.deleteTexture(E.__webglTexture);let H=R.source,re=d.get(H);delete re[E.__cacheKey],o.memory.textures--}function k(R){let E=R.texture,H=i.get(R),re=i.get(E);if(re.__webglTexture!==void 0&&(t.deleteTexture(re.__webglTexture),o.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(H.__webglFramebuffer[ne]))for(let se=0;se<H.__webglFramebuffer[ne].length;se++)t.deleteFramebuffer(H.__webglFramebuffer[ne][se]);else t.deleteFramebuffer(H.__webglFramebuffer[ne]);H.__webglDepthbuffer&&t.deleteRenderbuffer(H.__webglDepthbuffer[ne])}else{if(Array.isArray(H.__webglFramebuffer))for(let ne=0;ne<H.__webglFramebuffer.length;ne++)t.deleteFramebuffer(H.__webglFramebuffer[ne]);else t.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&t.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&t.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let ne=0;ne<H.__webglColorRenderbuffer.length;ne++)H.__webglColorRenderbuffer[ne]&&t.deleteRenderbuffer(H.__webglColorRenderbuffer[ne]);H.__webglDepthRenderbuffer&&t.deleteRenderbuffer(H.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let ne=0,se=E.length;ne<se;ne++){let Ee=i.get(E[ne]);Ee.__webglTexture&&(t.deleteTexture(Ee.__webglTexture),o.memory.textures--),i.remove(E[ne])}i.remove(E),i.remove(R)}let Y=0;function ee(){Y=0}function D(){let R=Y;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),Y+=1,R}function L(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function X(R,E){let H=i.get(R);if(R.isVideoTexture&&be(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){let re=R.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(H,R,E);return}}n.bindTexture(t.TEXTURE_2D,H.__webglTexture,t.TEXTURE0+E)}function J(R,E){let H=i.get(R);if(R.version>0&&H.__version!==R.version){de(H,R,E);return}n.bindTexture(t.TEXTURE_2D_ARRAY,H.__webglTexture,t.TEXTURE0+E)}function Z(R,E){let H=i.get(R);if(R.version>0&&H.__version!==R.version){de(H,R,E);return}n.bindTexture(t.TEXTURE_3D,H.__webglTexture,t.TEXTURE0+E)}function z(R,E){let H=i.get(R);if(R.version>0&&H.__version!==R.version){Se(H,R,E);return}n.bindTexture(t.TEXTURE_CUBE_MAP,H.__webglTexture,t.TEXTURE0+E)}let $={[Rf]:t.REPEAT,[ri]:t.CLAMP_TO_EDGE,[Pf]:t.MIRRORED_REPEAT},Q={[pn]:t.NEAREST,[_v]:t.NEAREST_MIPMAP_NEAREST,[qd]:t.NEAREST_MIPMAP_LINEAR,[Wn]:t.LINEAR,[FM]:t.LINEAR_MIPMAP_NEAREST,[La]:t.LINEAR_MIPMAP_LINEAR},ce={[ZM]:t.NEVER,[tS]:t.ALWAYS,[JM]:t.LESS,[jy]:t.LEQUAL,[jM]:t.EQUAL,[eS]:t.GEQUAL,[KM]:t.GREATER,[QM]:t.NOTEQUAL};function q(R,E,H){if(H?(t.texParameteri(R,t.TEXTURE_WRAP_S,$[E.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,$[E.wrapT]),(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)&&t.texParameteri(R,t.TEXTURE_WRAP_R,$[E.wrapR]),t.texParameteri(R,t.TEXTURE_MAG_FILTER,Q[E.magFilter]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,Q[E.minFilter])):(t.texParameteri(R,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(R,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)&&t.texParameteri(R,t.TEXTURE_WRAP_R,t.CLAMP_TO_EDGE),(E.wrapS!==ri||E.wrapT!==ri)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(R,t.TEXTURE_MAG_FILTER,b(E.magFilter)),t.texParameteri(R,t.TEXTURE_MIN_FILTER,b(E.minFilter)),E.minFilter!==pn&&E.minFilter!==Wn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,ce[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let re=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===pn||E.minFilter!==qd&&E.minFilter!==La||E.type===Mr&&e.has("OES_texture_float_linear")===!1||a===!1&&E.type===Ia&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||i.get(E).__currentAnisotropy)&&(t.texParameterf(R,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy)}}function K(R,E){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",C));let re=E.source,ne=d.get(re);ne===void 0&&(ne={},d.set(re,ne));let se=L(E);if(se!==R.__cacheKey){ne[se]===void 0&&(ne[se]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ne[se].usedTimes++;let Ee=ne[R.__cacheKey];Ee!==void 0&&(ne[R.__cacheKey].usedTimes--,Ee.usedTimes===0&&w(E)),R.__cacheKey=se,R.__webglTexture=ne[se].texture}return H}function de(R,E,H){let re=t.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(re=t.TEXTURE_2D_ARRAY),E.isData3DTexture&&(re=t.TEXTURE_3D);let ne=K(R,E),se=E.source;n.bindTexture(re,R.__webglTexture,t.TEXTURE0+H);let Ee=i.get(se);if(se.version!==Ee.__version||ne===!0){n.activeTexture(t.TEXTURE0+H);let fe=rt.getPrimaries(rt.workingColorSpace),_e=E.colorSpace===Xn?null:rt.getPrimaries(E.colorSpace),Ie=E.colorSpace===Xn||fe===_e?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Ge=u(E)&&v(E.image)===!1,te=_(E.image,Ge,!1,r.maxTextureSize);te=Ae(E,te);let nt=v(te)||a,Ze=s.convert(E.format,E.colorSpace),Fe=s.convert(E.type),Ce=x(E.internalFormat,Ze,Fe,E.colorSpace,E.isVideoTexture);q(re,E,nt);let xe,He=E.mipmaps,et=a&&E.isVideoTexture!==!0&&Ce!==$y,Mt=Ee.__version===void 0||ne===!0,Ye=T(E,te,nt);if(E.isDepthTexture)Ce=t.DEPTH_COMPONENT,a?E.type===Mr?Ce=t.DEPTH_COMPONENT32F:E.type===xr?Ce=t.DEPTH_COMPONENT24:E.type===ns?Ce=t.DEPTH24_STENCIL8:Ce=t.DEPTH_COMPONENT16:E.type===Mr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===is&&Ce===t.DEPTH_COMPONENT&&E.type!==hp&&E.type!==xr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=xr,Fe=s.convert(E.type)),E.format===go&&Ce===t.DEPTH_COMPONENT&&(Ce=t.DEPTH_STENCIL,E.type!==ns&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=ns,Fe=s.convert(E.type))),Mt&&(et?n.texStorage2D(t.TEXTURE_2D,1,Ce,te.width,te.height):n.texImage2D(t.TEXTURE_2D,0,Ce,te.width,te.height,0,Ze,Fe,null));else if(E.isDataTexture)if(He.length>0&&nt){et&&Mt&&n.texStorage2D(t.TEXTURE_2D,Ye,Ce,He[0].width,He[0].height);for(let oe=0,I=He.length;oe<I;oe++)xe=He[oe],et?n.texSubImage2D(t.TEXTURE_2D,oe,0,0,xe.width,xe.height,Ze,Fe,xe.data):n.texImage2D(t.TEXTURE_2D,oe,Ce,xe.width,xe.height,0,Ze,Fe,xe.data);E.generateMipmaps=!1}else et?(Mt&&n.texStorage2D(t.TEXTURE_2D,Ye,Ce,te.width,te.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,te.width,te.height,Ze,Fe,te.data)):n.texImage2D(t.TEXTURE_2D,0,Ce,te.width,te.height,0,Ze,Fe,te.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){et&&Mt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ye,Ce,He[0].width,He[0].height,te.depth);for(let oe=0,I=He.length;oe<I;oe++)xe=He[oe],E.format!==si?Ze!==null?et?n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,xe.width,xe.height,te.depth,Ze,xe.data,0,0):n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,oe,Ce,xe.width,xe.height,te.depth,0,xe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?n.texSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,xe.width,xe.height,te.depth,Ze,Fe,xe.data):n.texImage3D(t.TEXTURE_2D_ARRAY,oe,Ce,xe.width,xe.height,te.depth,0,Ze,Fe,xe.data)}else{et&&Mt&&n.texStorage2D(t.TEXTURE_2D,Ye,Ce,He[0].width,He[0].height);for(let oe=0,I=He.length;oe<I;oe++)xe=He[oe],E.format!==si?Ze!==null?et?n.compressedTexSubImage2D(t.TEXTURE_2D,oe,0,0,xe.width,xe.height,Ze,xe.data):n.compressedTexImage2D(t.TEXTURE_2D,oe,Ce,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?n.texSubImage2D(t.TEXTURE_2D,oe,0,0,xe.width,xe.height,Ze,Fe,xe.data):n.texImage2D(t.TEXTURE_2D,oe,Ce,xe.width,xe.height,0,Ze,Fe,xe.data)}else if(E.isDataArrayTexture)et?(Mt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ye,Ce,te.width,te.height,te.depth),n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,Ze,Fe,te.data)):n.texImage3D(t.TEXTURE_2D_ARRAY,0,Ce,te.width,te.height,te.depth,0,Ze,Fe,te.data);else if(E.isData3DTexture)et?(Mt&&n.texStorage3D(t.TEXTURE_3D,Ye,Ce,te.width,te.height,te.depth),n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,Ze,Fe,te.data)):n.texImage3D(t.TEXTURE_3D,0,Ce,te.width,te.height,te.depth,0,Ze,Fe,te.data);else if(E.isFramebufferTexture){if(Mt)if(et)n.texStorage2D(t.TEXTURE_2D,Ye,Ce,te.width,te.height);else{let oe=te.width,I=te.height;for(let ue=0;ue<Ye;ue++)n.texImage2D(t.TEXTURE_2D,ue,Ce,oe,I,0,Ze,Fe,null),oe>>=1,I>>=1}}else if(He.length>0&&nt){et&&Mt&&n.texStorage2D(t.TEXTURE_2D,Ye,Ce,He[0].width,He[0].height);for(let oe=0,I=He.length;oe<I;oe++)xe=He[oe],et?n.texSubImage2D(t.TEXTURE_2D,oe,0,0,Ze,Fe,xe):n.texImage2D(t.TEXTURE_2D,oe,Ce,Ze,Fe,xe);E.generateMipmaps=!1}else et?(Mt&&n.texStorage2D(t.TEXTURE_2D,Ye,Ce,te.width,te.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,Ze,Fe,te)):n.texImage2D(t.TEXTURE_2D,0,Ce,Ze,Fe,te);m(E,nt)&&p(re),Ee.__version=se.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Se(R,E,H){if(E.image.length!==6)return;let re=K(R,E),ne=E.source;n.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+H);let se=i.get(ne);if(ne.version!==se.__version||re===!0){n.activeTexture(t.TEXTURE0+H);let Ee=rt.getPrimaries(rt.workingColorSpace),fe=E.colorSpace===Xn?null:rt.getPrimaries(E.colorSpace),_e=E.colorSpace===Xn||Ee===fe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Ie=E.isCompressedTexture||E.image[0].isCompressedTexture,Ge=E.image[0]&&E.image[0].isDataTexture,te=[];for(let oe=0;oe<6;oe++)!Ie&&!Ge?te[oe]=_(E.image[oe],!1,!0,r.maxCubemapSize):te[oe]=Ge?E.image[oe].image:E.image[oe],te[oe]=Ae(E,te[oe]);let nt=te[0],Ze=v(nt)||a,Fe=s.convert(E.format,E.colorSpace),Ce=s.convert(E.type),xe=x(E.internalFormat,Fe,Ce,E.colorSpace),He=a&&E.isVideoTexture!==!0,et=se.__version===void 0||re===!0,Mt=T(E,nt,Ze);q(t.TEXTURE_CUBE_MAP,E,Ze);let Ye;if(Ie){He&&et&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Mt,xe,nt.width,nt.height);for(let oe=0;oe<6;oe++){Ye=te[oe].mipmaps;for(let I=0;I<Ye.length;I++){let ue=Ye[I];E.format!==si?Fe!==null?He?n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,I,0,0,ue.width,ue.height,Fe,ue.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,I,xe,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,I,0,0,ue.width,ue.height,Fe,Ce,ue.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,I,xe,ue.width,ue.height,0,Fe,Ce,ue.data)}}}else{Ye=E.mipmaps,He&&et&&(Ye.length>0&&Mt++,n.texStorage2D(t.TEXTURE_CUBE_MAP,Mt,xe,te[0].width,te[0].height));for(let oe=0;oe<6;oe++)if(Ge){He?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,te[oe].width,te[oe].height,Fe,Ce,te[oe].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,xe,te[oe].width,te[oe].height,0,Fe,Ce,te[oe].data);for(let I=0;I<Ye.length;I++){let he=Ye[I].image[oe].image;He?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,I+1,0,0,he.width,he.height,Fe,Ce,he.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,I+1,xe,he.width,he.height,0,Fe,Ce,he.data)}}else{He?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Fe,Ce,te[oe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,xe,Fe,Ce,te[oe]);for(let I=0;I<Ye.length;I++){let ue=Ye[I];He?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,I+1,0,0,Fe,Ce,ue.image[oe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,I+1,xe,Fe,Ce,ue.image[oe])}}}m(E,Ze)&&p(t.TEXTURE_CUBE_MAP),se.__version=ne.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Me(R,E,H,re,ne,se){let Ee=s.convert(H.format,H.colorSpace),fe=s.convert(H.type),_e=x(H.internalFormat,Ee,fe,H.colorSpace);if(!i.get(E).__hasExternalTextures){let Ge=Math.max(1,E.width>>se),te=Math.max(1,E.height>>se);ne===t.TEXTURE_3D||ne===t.TEXTURE_2D_ARRAY?n.texImage3D(ne,se,_e,Ge,te,E.depth,0,Ee,fe,null):n.texImage2D(ne,se,_e,Ge,te,0,Ee,fe,null)}n.bindFramebuffer(t.FRAMEBUFFER,R),j(E)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,re,ne,i.get(H).__webglTexture,0,pe(E)):(ne===t.TEXTURE_2D||ne>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,re,ne,i.get(H).__webglTexture,se),n.bindFramebuffer(t.FRAMEBUFFER,null)}function De(R,E,H){if(t.bindRenderbuffer(t.RENDERBUFFER,R),E.depthBuffer&&!E.stencilBuffer){let re=a===!0?t.DEPTH_COMPONENT24:t.DEPTH_COMPONENT16;if(H||j(E)){let ne=E.depthTexture;ne&&ne.isDepthTexture&&(ne.type===Mr?re=t.DEPTH_COMPONENT32F:ne.type===xr&&(re=t.DEPTH_COMPONENT24));let se=pe(E);j(E)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,se,re,E.width,E.height):t.renderbufferStorageMultisample(t.RENDERBUFFER,se,re,E.width,E.height)}else t.renderbufferStorage(t.RENDERBUFFER,re,E.width,E.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,R)}else if(E.depthBuffer&&E.stencilBuffer){let re=pe(E);H&&j(E)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,re,t.DEPTH24_STENCIL8,E.width,E.height):j(E)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,re,t.DEPTH24_STENCIL8,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_STENCIL,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.RENDERBUFFER,R)}else{let re=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let ne=0;ne<re.length;ne++){let se=re[ne],Ee=s.convert(se.format,se.colorSpace),fe=s.convert(se.type),_e=x(se.internalFormat,Ee,fe,se.colorSpace),Ie=pe(E);H&&j(E)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ie,_e,E.width,E.height):j(E)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ie,_e,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,_e,E.width,E.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Oe(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),X(E.depthTexture,0);let re=i.get(E.depthTexture).__webglTexture,ne=pe(E);if(E.depthTexture.format===is)j(E)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,re,0,ne):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,re,0);else if(E.depthTexture.format===go)j(E)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,re,0,ne):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function O(R){let E=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Oe(E.__webglFramebuffer,R)}else if(H){E.__webglDepthbuffer=[];for(let re=0;re<6;re++)n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[re]),E.__webglDepthbuffer[re]=t.createRenderbuffer(),De(E.__webglDepthbuffer[re],R,!1)}else n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=t.createRenderbuffer(),De(E.__webglDepthbuffer,R,!1);n.bindFramebuffer(t.FRAMEBUFFER,null)}function G(R,E,H){let re=i.get(R);E!==void 0&&Me(re.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),H!==void 0&&O(R)}function P(R){let E=R.texture,H=i.get(R),re=i.get(E);R.addEventListener("dispose",N),R.isWebGLMultipleRenderTargets!==!0&&(re.__webglTexture===void 0&&(re.__webglTexture=t.createTexture()),re.__version=E.version,o.memory.textures++);let ne=R.isWebGLCubeRenderTarget===!0,se=R.isWebGLMultipleRenderTargets===!0,Ee=v(R)||a;if(ne){H.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(a&&E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer[fe]=[];for(let _e=0;_e<E.mipmaps.length;_e++)H.__webglFramebuffer[fe][_e]=t.createFramebuffer()}else H.__webglFramebuffer[fe]=t.createFramebuffer()}else{if(a&&E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer=[];for(let fe=0;fe<E.mipmaps.length;fe++)H.__webglFramebuffer[fe]=t.createFramebuffer()}else H.__webglFramebuffer=t.createFramebuffer();if(se)if(r.drawBuffers){let fe=R.texture;for(let _e=0,Ie=fe.length;_e<Ie;_e++){let Ge=i.get(fe[_e]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=t.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&R.samples>0&&j(R)===!1){let fe=se?E:[E];H.__webglMultisampledFramebuffer=t.createFramebuffer(),H.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let _e=0;_e<fe.length;_e++){let Ie=fe[_e];H.__webglColorRenderbuffer[_e]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,H.__webglColorRenderbuffer[_e]);let Ge=s.convert(Ie.format,Ie.colorSpace),te=s.convert(Ie.type),nt=x(Ie.internalFormat,Ge,te,Ie.colorSpace,R.isXRRenderTarget===!0),Ze=pe(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ze,nt,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,H.__webglColorRenderbuffer[_e])}t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=t.createRenderbuffer(),De(H.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ne){n.bindTexture(t.TEXTURE_CUBE_MAP,re.__webglTexture),q(t.TEXTURE_CUBE_MAP,E,Ee);for(let fe=0;fe<6;fe++)if(a&&E.mipmaps&&E.mipmaps.length>0)for(let _e=0;_e<E.mipmaps.length;_e++)Me(H.__webglFramebuffer[fe][_e],R,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,_e);else Me(H.__webglFramebuffer[fe],R,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(E,Ee)&&p(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(se){let fe=R.texture;for(let _e=0,Ie=fe.length;_e<Ie;_e++){let Ge=fe[_e],te=i.get(Ge);n.bindTexture(t.TEXTURE_2D,te.__webglTexture),q(t.TEXTURE_2D,Ge,Ee),Me(H.__webglFramebuffer,R,Ge,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,0),m(Ge,Ee)&&p(t.TEXTURE_2D)}n.unbindTexture()}else{let fe=t.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(a?fe=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(fe,re.__webglTexture),q(fe,E,Ee),a&&E.mipmaps&&E.mipmaps.length>0)for(let _e=0;_e<E.mipmaps.length;_e++)Me(H.__webglFramebuffer[_e],R,E,t.COLOR_ATTACHMENT0,fe,_e);else Me(H.__webglFramebuffer,R,E,t.COLOR_ATTACHMENT0,fe,0);m(E,Ee)&&p(fe),n.unbindTexture()}R.depthBuffer&&O(R)}function Re(R){let E=v(R)||a,H=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let re=0,ne=H.length;re<ne;re++){let se=H[re];if(m(se,E)){let Ee=R.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,fe=i.get(se).__webglTexture;n.bindTexture(Ee,fe),p(Ee),n.unbindTexture()}}}function le(R){if(a&&R.samples>0&&j(R)===!1){let E=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],H=R.width,re=R.height,ne=t.COLOR_BUFFER_BIT,se=[],Ee=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=i.get(R),_e=R.isWebGLMultipleRenderTargets===!0;if(_e)for(let Ie=0;Ie<E.length;Ie++)n.bindFramebuffer(t.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ie,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,fe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ie,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Ie=0;Ie<E.length;Ie++){se.push(t.COLOR_ATTACHMENT0+Ie),R.depthBuffer&&se.push(Ee);let Ge=fe.__ignoreDepthValues!==void 0?fe.__ignoreDepthValues:!1;if(Ge===!1&&(R.depthBuffer&&(ne|=t.DEPTH_BUFFER_BIT),R.stencilBuffer&&(ne|=t.STENCIL_BUFFER_BIT)),_e&&t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,fe.__webglColorRenderbuffer[Ie]),Ge===!0&&(t.invalidateFramebuffer(t.READ_FRAMEBUFFER,[Ee]),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[Ee])),_e){let te=i.get(E[Ie]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,te,0)}t.blitFramebuffer(0,0,H,re,0,0,H,re,ne,t.NEAREST),c&&t.invalidateFramebuffer(t.READ_FRAMEBUFFER,se)}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),_e)for(let Ie=0;Ie<E.length;Ie++){n.bindFramebuffer(t.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ie,t.RENDERBUFFER,fe.__webglColorRenderbuffer[Ie]);let Ge=i.get(E[Ie]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,fe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ie,t.TEXTURE_2D,Ge,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}}function pe(R){return Math.min(r.maxSamples,R.samples)}function j(R){let E=i.get(R);return a&&R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function be(R){let E=o.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function Ae(R,E){let H=R.colorSpace,re=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===If||H!==Gi&&H!==Xn&&(rt.getTransfer(H)===dt?a===!1?e.has("EXT_sRGB")===!0&&re===si?(R.format=If,R.minFilter=Wn,R.generateMipmaps=!1):E=Zc.sRGBToLinear(E):(re!==si||ne!==wr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),E}this.allocateTextureUnit=D,this.resetTextureUnits=ee,this.setTexture2D=X,this.setTexture2DArray=J,this.setTexture3D=Z,this.setTextureCube=z,this.rebindTextures=G,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Re,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=j}function rA(t,e,n){let i=n.isWebGL2;function r(s,o=Xn){let a,l=rt.getTransfer(o);if(s===wr)return t.UNSIGNED_BYTE;if(s===Gy)return t.UNSIGNED_SHORT_4_4_4_4;if(s===Wy)return t.UNSIGNED_SHORT_5_5_5_1;if(s===kM)return t.BYTE;if(s===zM)return t.SHORT;if(s===hp)return t.UNSIGNED_SHORT;if(s===Vy)return t.INT;if(s===xr)return t.UNSIGNED_INT;if(s===Mr)return t.FLOAT;if(s===Ia)return i?t.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===BM)return t.ALPHA;if(s===si)return t.RGBA;if(s===HM)return t.LUMINANCE;if(s===VM)return t.LUMINANCE_ALPHA;if(s===is)return t.DEPTH_COMPONENT;if(s===go)return t.DEPTH_STENCIL;if(s===If)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===GM)return t.RED;if(s===Xy)return t.RED_INTEGER;if(s===WM)return t.RG;if(s===Yy)return t.RG_INTEGER;if(s===qy)return t.RGBA_INTEGER;if(s===$d||s===Zd||s===Jd||s===jd)if(l===dt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===$d)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Zd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Jd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===jd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===$d)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Zd)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Jd)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===jd)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===xv||s===Mv||s===Sv||s===Ev)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===xv)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Mv)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Sv)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Ev)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===$y)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===wv||s===Tv)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===wv)return l===dt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===Tv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===bv||s===Av||s===Cv||s===Rv||s===Pv||s===Lv||s===Iv||s===Nv||s===Dv||s===Uv||s===Ov||s===Fv||s===kv||s===zv)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===bv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Av)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Cv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Rv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Pv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Lv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Iv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Nv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Dv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Uv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Ov)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Fv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===kv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===zv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Kd||s===Bv||s===Hv)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===Kd)return l===dt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Bv)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Hv)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===XM||s===Vv||s===Gv||s===Wv)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===Kd)return a.COMPRESSED_RED_RGTC1_EXT;if(s===Vv)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Gv)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Wv)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ns?i?t.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):t[s]!==void 0?t[s]:null}return{convert:r}}var qf=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Te=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},sA={type:"move"},Pa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let v=n.getJointPose(_,i),u=this._getHandJoint(c,_);v!==null&&(u.matrix.fromArray(v.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=v.radius),u.visible=v!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),g=.02,y=.005;c.inputState.pinching&&d>g+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=g-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sA)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new Te;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},$f=class extends br{constructor(e,n){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,g=null,y=null,_=n.getContextAttributes(),v=null,u=null,m=[],p=[],x=new ke,T=null,b=new gn;b.layers.enable(1),b.viewport=new Ht;let C=new gn;C.layers.enable(2),C.viewport=new Ht;let N=[b,C],M=new qf;M.layers.enable(1),M.layers.enable(2);let w=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let K=m[q];return K===void 0&&(K=new Pa,m[q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(q){let K=m[q];return K===void 0&&(K=new Pa,m[q]=K),K.getGripSpace()},this.getHand=function(q){let K=m[q];return K===void 0&&(K=new Pa,m[q]=K),K.getHandSpace()};function Y(q){let K=p.indexOf(q.inputSource);if(K===-1)return;let de=m[K];de!==void 0&&(de.update(q.inputSource,q.frame,c||o),de.dispatchEvent({type:q.type,data:q.inputSource}))}function ee(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",ee),r.removeEventListener("inputsourceschange",D);for(let q=0;q<m.length;q++){let K=p[q];K!==null&&(p[q]=null,m[q].disconnect(K))}w=null,k=null,e.setRenderTarget(v),g=null,d=null,f=null,r=null,u=null,ce.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return f},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",ee),r.addEventListener("inputsourceschange",D),_.xrCompatible!==!0&&await n.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let K={antialias:r.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,n,K),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),u=new Wi(g.framebufferWidth,g.framebufferHeight,{format:si,type:wr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let K=null,de=null,Se=null;_.depth&&(Se=_.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,K=_.stencil?go:is,de=_.stencil?ns:xr);let Me={colorFormat:n.RGBA8,depthFormat:Se,scaleFactor:s};f=new XRWebGLBinding(r,n),d=f.createProjectionLayer(Me),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),u=new Wi(d.textureWidth,d.textureHeight,{format:si,type:wr,depthTexture:new ou(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});let De=e.properties.get(u);De.__ignoreDepthValues=d.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ce.setContext(r),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function D(q){for(let K=0;K<q.removed.length;K++){let de=q.removed[K],Se=p.indexOf(de);Se>=0&&(p[Se]=null,m[Se].disconnect(de))}for(let K=0;K<q.added.length;K++){let de=q.added[K],Se=p.indexOf(de);if(Se===-1){for(let De=0;De<m.length;De++)if(De>=p.length){p.push(de),Se=De;break}else if(p[De]===null){p[De]=de,Se=De;break}if(Se===-1)break}let Me=m[Se];Me&&Me.connect(de)}}let L=new U,X=new U;function J(q,K,de){L.setFromMatrixPosition(K.matrixWorld),X.setFromMatrixPosition(de.matrixWorld);let Se=L.distanceTo(X),Me=K.projectionMatrix.elements,De=de.projectionMatrix.elements,Oe=Me[14]/(Me[10]-1),O=Me[14]/(Me[10]+1),G=(Me[9]+1)/Me[5],P=(Me[9]-1)/Me[5],Re=(Me[8]-1)/Me[0],le=(De[8]+1)/De[0],pe=Oe*Re,j=Oe*le,be=Se/(-Re+le),Ae=be*-Re;K.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ae),q.translateZ(be),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();let R=Oe+be,E=O+be,H=pe-Ae,re=j+(Se-Ae),ne=G*O/E*R,se=P*O/E*R;q.projectionMatrix.makePerspective(H,re,ne,se,R,E),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function Z(q,K){K===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(K.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;M.near=C.near=b.near=q.near,M.far=C.far=b.far=q.far,(w!==M.near||k!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),w=M.near,k=M.far);let K=q.parent,de=M.cameras;Z(M,K);for(let Se=0;Se<de.length;Se++)Z(de[Se],K);de.length===2?J(M,b,C):M.projectionMatrix.copy(b.projectionMatrix),z(q,M,K)};function z(q,K,de){de===null?q.matrix.copy(K.matrixWorld):(q.matrix.copy(de.matrixWorld),q.matrix.invert(),q.matrix.multiply(K.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Na*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=q)};let $=null;function Q(q,K){if(h=K.getViewerPose(c||o),y=K,h!==null){let de=h.views;g!==null&&(e.setRenderTargetFramebuffer(u,g.framebuffer),e.setRenderTarget(u));let Se=!1;de.length!==M.cameras.length&&(M.cameras.length=0,Se=!0);for(let Me=0;Me<de.length;Me++){let De=de[Me],Oe=null;if(g!==null)Oe=g.getViewport(De);else{let G=f.getViewSubImage(d,De);Oe=G.viewport,Me===0&&(e.setRenderTargetTextures(u,G.colorTexture,d.ignoreDepthValues?void 0:G.depthStencilTexture),e.setRenderTarget(u))}let O=N[Me];O===void 0&&(O=new gn,O.layers.enable(Me),O.viewport=new Ht,N[Me]=O),O.matrix.fromArray(De.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(De.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),Me===0&&(M.matrix.copy(O.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Se===!0&&M.cameras.push(O)}}for(let de=0;de<m.length;de++){let Se=p[de],Me=m[de];Se!==null&&Me!==void 0&&Me.update(Se,K,c||o)}$&&$(q,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),y=null}let ce=new n_;ce.setAnimationLoop(Q),this.setAnimationLoop=function(q){$=q},this.dispose=function(){}}};function oA(t,e){function n(v,u){v.matrixAutoUpdate===!0&&v.updateMatrix(),u.value.copy(v.matrix)}function i(v,u){u.color.getRGB(v.fogColor.value,t_(t)),u.isFog?(v.fogNear.value=u.near,v.fogFar.value=u.far):u.isFogExp2&&(v.fogDensity.value=u.density)}function r(v,u,m,p,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(v,u):u.isMeshToonMaterial?(s(v,u),f(v,u)):u.isMeshPhongMaterial?(s(v,u),h(v,u)):u.isMeshStandardMaterial?(s(v,u),d(v,u),u.isMeshPhysicalMaterial&&g(v,u,x)):u.isMeshMatcapMaterial?(s(v,u),y(v,u)):u.isMeshDepthMaterial?s(v,u):u.isMeshDistanceMaterial?(s(v,u),_(v,u)):u.isMeshNormalMaterial?s(v,u):u.isLineBasicMaterial?(o(v,u),u.isLineDashedMaterial&&a(v,u)):u.isPointsMaterial?l(v,u,m,p):u.isSpriteMaterial?c(v,u):u.isShadowMaterial?(v.color.value.copy(u.color),v.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(v,u){v.opacity.value=u.opacity,u.color&&v.diffuse.value.copy(u.color),u.emissive&&v.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(v.map.value=u.map,n(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,n(u.alphaMap,v.alphaMapTransform)),u.bumpMap&&(v.bumpMap.value=u.bumpMap,n(u.bumpMap,v.bumpMapTransform),v.bumpScale.value=u.bumpScale,u.side===Sn&&(v.bumpScale.value*=-1)),u.normalMap&&(v.normalMap.value=u.normalMap,n(u.normalMap,v.normalMapTransform),v.normalScale.value.copy(u.normalScale),u.side===Sn&&v.normalScale.value.negate()),u.displacementMap&&(v.displacementMap.value=u.displacementMap,n(u.displacementMap,v.displacementMapTransform),v.displacementScale.value=u.displacementScale,v.displacementBias.value=u.displacementBias),u.emissiveMap&&(v.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,v.emissiveMapTransform)),u.specularMap&&(v.specularMap.value=u.specularMap,n(u.specularMap,v.specularMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest);let m=e.get(u).envMap;if(m&&(v.envMap.value=m,v.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=u.reflectivity,v.ior.value=u.ior,v.refractionRatio.value=u.refractionRatio),u.lightMap){v.lightMap.value=u.lightMap;let p=t._useLegacyLights===!0?Math.PI:1;v.lightMapIntensity.value=u.lightMapIntensity*p,n(u.lightMap,v.lightMapTransform)}u.aoMap&&(v.aoMap.value=u.aoMap,v.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,v.aoMapTransform))}function o(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,u.map&&(v.map.value=u.map,n(u.map,v.mapTransform))}function a(v,u){v.dashSize.value=u.dashSize,v.totalSize.value=u.dashSize+u.gapSize,v.scale.value=u.scale}function l(v,u,m,p){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.size.value=u.size*m,v.scale.value=p*.5,u.map&&(v.map.value=u.map,n(u.map,v.uvTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,n(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function c(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.rotation.value=u.rotation,u.map&&(v.map.value=u.map,n(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,n(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function h(v,u){v.specular.value.copy(u.specular),v.shininess.value=Math.max(u.shininess,1e-4)}function f(v,u){u.gradientMap&&(v.gradientMap.value=u.gradientMap)}function d(v,u){v.metalness.value=u.metalness,u.metalnessMap&&(v.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,v.metalnessMapTransform)),v.roughness.value=u.roughness,u.roughnessMap&&(v.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,v.roughnessMapTransform)),e.get(u).envMap&&(v.envMapIntensity.value=u.envMapIntensity)}function g(v,u,m){v.ior.value=u.ior,u.sheen>0&&(v.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),v.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(v.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,v.sheenColorMapTransform)),u.sheenRoughnessMap&&(v.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,v.sheenRoughnessMapTransform))),u.clearcoat>0&&(v.clearcoat.value=u.clearcoat,v.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(v.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,v.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(v.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Sn&&v.clearcoatNormalScale.value.negate())),u.iridescence>0&&(v.iridescence.value=u.iridescence,v.iridescenceIOR.value=u.iridescenceIOR,v.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(v.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,v.iridescenceMapTransform)),u.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),u.transmission>0&&(v.transmission.value=u.transmission,v.transmissionSamplerMap.value=m.texture,v.transmissionSamplerSize.value.set(m.width,m.height),u.transmissionMap&&(v.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,v.transmissionMapTransform)),v.thickness.value=u.thickness,u.thicknessMap&&(v.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=u.attenuationDistance,v.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(v.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(v.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=u.specularIntensity,v.specularColor.value.copy(u.specularColor),u.specularColorMap&&(v.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,v.specularColorMapTransform)),u.specularIntensityMap&&(v.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,v.specularIntensityMapTransform))}function y(v,u){u.matcap&&(v.matcap.value=u.matcap)}function _(v,u){let m=e.get(u).light;v.referencePosition.value.setFromMatrixPosition(m.matrixWorld),v.nearDistance.value=m.shadow.camera.near,v.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function aA(t,e,n,i){let r={},s={},o=[],a=n.isWebGL2?t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(m,p){let x=p.program;i.uniformBlockBinding(m,x)}function c(m,p){let x=r[m.id];x===void 0&&(y(m),x=h(m),r[m.id]=x,m.addEventListener("dispose",v));let T=p.program;i.updateUBOMapping(m,T);let b=e.render.frame;s[m.id]!==b&&(d(m),s[m.id]=b)}function h(m){let p=f();m.__bindingPointIndex=p;let x=t.createBuffer(),T=m.__size,b=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,x),t.bufferData(t.UNIFORM_BUFFER,T,b),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,p,x),x}function f(){for(let m=0;m<a;m++)if(o.indexOf(m)===-1)return o.push(m),m;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(m){let p=r[m.id],x=m.uniforms,T=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,p);for(let b=0,C=x.length;b<C;b++){let N=Array.isArray(x[b])?x[b]:[x[b]];for(let M=0,w=N.length;M<w;M++){let k=N[M];if(g(k,b,M,T)===!0){let Y=k.__offset,ee=Array.isArray(k.value)?k.value:[k.value],D=0;for(let L=0;L<ee.length;L++){let X=ee[L],J=_(X);typeof X=="number"||typeof X=="boolean"?(k.__data[0]=X,t.bufferSubData(t.UNIFORM_BUFFER,Y+D,k.__data)):X.isMatrix3?(k.__data[0]=X.elements[0],k.__data[1]=X.elements[1],k.__data[2]=X.elements[2],k.__data[3]=0,k.__data[4]=X.elements[3],k.__data[5]=X.elements[4],k.__data[6]=X.elements[5],k.__data[7]=0,k.__data[8]=X.elements[6],k.__data[9]=X.elements[7],k.__data[10]=X.elements[8],k.__data[11]=0):(X.toArray(k.__data,D),D+=J.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,Y,k.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function g(m,p,x,T){let b=m.value,C=p+"_"+x;if(T[C]===void 0)return typeof b=="number"||typeof b=="boolean"?T[C]=b:T[C]=b.clone(),!0;{let N=T[C];if(typeof b=="number"||typeof b=="boolean"){if(N!==b)return T[C]=b,!0}else if(N.equals(b)===!1)return N.copy(b),!0}return!1}function y(m){let p=m.uniforms,x=0,T=16;for(let C=0,N=p.length;C<N;C++){let M=Array.isArray(p[C])?p[C]:[p[C]];for(let w=0,k=M.length;w<k;w++){let Y=M[w],ee=Array.isArray(Y.value)?Y.value:[Y.value];for(let D=0,L=ee.length;D<L;D++){let X=ee[D],J=_(X),Z=x%T;Z!==0&&T-Z<J.boundary&&(x+=T-Z),Y.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=x,x+=J.storage}}}let b=x%T;return b>0&&(x+=T-b),m.__size=x,m.__cache={},this}function _(m){let p={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(p.boundary=4,p.storage=4):m.isVector2?(p.boundary=8,p.storage=8):m.isVector3||m.isColor?(p.boundary=16,p.storage=12):m.isVector4?(p.boundary=16,p.storage=16):m.isMatrix3?(p.boundary=48,p.storage=48):m.isMatrix4?(p.boundary=64,p.storage=64):m.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",m),p}function v(m){let p=m.target;p.removeEventListener("dispose",v);let x=o.indexOf(p.__bindingPointIndex);o.splice(x,1),t.deleteBuffer(r[p.id]),delete r[p.id],delete s[p.id]}function u(){for(let m in r)t.deleteBuffer(r[m]);o=[],r={},s={}}return{bind:l,update:c,dispose:u}}var Ua=class{constructor(e={}){let{canvas:n=gS(),context:i=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let g=new Uint32Array(4),y=new Int32Array(4),_=null,v=null,u=[],m=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=At,this._useLegacyLights=!1,this.toneMapping=Er,this.toneMappingExposure=1;let p=this,x=!1,T=0,b=0,C=null,N=-1,M=null,w=new Ht,k=new Ht,Y=null,ee=new Xe(0),D=0,L=n.width,X=n.height,J=1,Z=null,z=null,$=new Ht(0,0,L,X),Q=new Ht(0,0,L,X),ce=!1,q=new Da,K=!1,de=!1,Se=null,Me=new wt,De=new ke,Oe=new U,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function G(){return C===null?J:1}let P=i;function Re(A,F){for(let V=0;V<A.length;V++){let W=A[V],B=n.getContext(W,F);if(B!==null)return B}return null}try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine","three.js r160"),n.addEventListener("webglcontextlost",oe,!1),n.addEventListener("webglcontextrestored",I,!1),n.addEventListener("webglcontextcreationerror",ue,!1),P===null){let F=["webgl2","webgl","experimental-webgl"];if(p.isWebGL1Renderer===!0&&F.shift(),P=Re(F,A),P===null)throw Re(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&P instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),P.getShaderPrecisionFormat===void 0&&(P.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let le,pe,j,be,Ae,R,E,H,re,ne,se,Ee,fe,_e,Ie,Ge,te,nt,Ze,Fe,Ce,xe,He,et;function Mt(){le=new bT(P),pe=new xT(P,le,e),le.init(pe),xe=new rA(P,le,pe),j=new nA(P,le,pe),be=new RT(P),Ae=new Wb,R=new iA(P,le,j,Ae,pe,xe,be),E=new ST(p),H=new TT(p),re=new FS(P,pe),He=new yT(P,le,re,pe),ne=new AT(P,re,be,He),se=new NT(P,ne,re,be),Ze=new IT(P,pe,R),Ge=new MT(Ae),Ee=new Gb(p,E,H,le,pe,He,Ge),fe=new oA(p,Ae),_e=new Yb,Ie=new Kb(le,pe),nt=new vT(p,E,H,j,se,d,l),te=new tA(p,se,pe),et=new aA(P,be,pe,j),Fe=new _T(P,le,be,pe),Ce=new CT(P,le,be,pe),be.programs=Ee.programs,p.capabilities=pe,p.extensions=le,p.properties=Ae,p.renderLists=_e,p.shadowMap=te,p.state=j,p.info=be}Mt();let Ye=new $f(p,P);this.xr=Ye,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=le.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=le.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(A){A!==void 0&&(J=A,this.setSize(L,X,!1))},this.getSize=function(A){return A.set(L,X)},this.setSize=function(A,F,V=!0){if(Ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=A,X=F,n.width=Math.floor(A*J),n.height=Math.floor(F*J),V===!0&&(n.style.width=A+"px",n.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(L*J,X*J).floor()},this.setDrawingBufferSize=function(A,F,V){L=A,X=F,J=V,n.width=Math.floor(A*V),n.height=Math.floor(F*V),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(w)},this.getViewport=function(A){return A.copy($)},this.setViewport=function(A,F,V,W){A.isVector4?$.set(A.x,A.y,A.z,A.w):$.set(A,F,V,W),j.viewport(w.copy($).multiplyScalar(J).floor())},this.getScissor=function(A){return A.copy(Q)},this.setScissor=function(A,F,V,W){A.isVector4?Q.set(A.x,A.y,A.z,A.w):Q.set(A,F,V,W),j.scissor(k.copy(Q).multiplyScalar(J).floor())},this.getScissorTest=function(){return ce},this.setScissorTest=function(A){j.setScissorTest(ce=A)},this.setOpaqueSort=function(A){Z=A},this.setTransparentSort=function(A){z=A},this.getClearColor=function(A){return A.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor.apply(nt,arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha.apply(nt,arguments)},this.clear=function(A=!0,F=!0,V=!0){let W=0;if(A){let B=!1;if(C!==null){let me=C.texture.format;B=me===qy||me===Yy||me===Xy}if(B){let me=C.texture.type,we=me===wr||me===xr||me===hp||me===ns||me===Gy||me===Wy,Le=nt.getClearColor(),Ue=nt.getClearAlpha(),We=Le.r,ze=Le.g,Be=Le.b;we?(g[0]=We,g[1]=ze,g[2]=Be,g[3]=Ue,P.clearBufferuiv(P.COLOR,0,g)):(y[0]=We,y[1]=ze,y[2]=Be,y[3]=Ue,P.clearBufferiv(P.COLOR,0,y))}else W|=P.COLOR_BUFFER_BIT}F&&(W|=P.DEPTH_BUFFER_BIT),V&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",oe,!1),n.removeEventListener("webglcontextrestored",I,!1),n.removeEventListener("webglcontextcreationerror",ue,!1),_e.dispose(),Ie.dispose(),Ae.dispose(),E.dispose(),H.dispose(),se.dispose(),He.dispose(),et.dispose(),Ee.dispose(),Ye.dispose(),Ye.removeEventListener("sessionstart",on),Ye.removeEventListener("sessionend",at),Se&&(Se.dispose(),Se=null),an.stop()};function oe(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let A=be.autoReset,F=te.enabled,V=te.autoUpdate,W=te.needsUpdate,B=te.type;Mt(),be.autoReset=A,te.enabled=F,te.autoUpdate=V,te.needsUpdate=W,te.type=B}function ue(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function he(A){let F=A.target;F.removeEventListener("dispose",he),Ne(F)}function Ne(A){Pe(A),Ae.remove(A)}function Pe(A){let F=Ae.get(A).programs;F!==void 0&&(F.forEach(function(V){Ee.releaseProgram(V)}),A.isShaderMaterial&&Ee.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,V,W,B,me){F===null&&(F=O);let we=B.isMesh&&B.matrixWorld.determinant()<0,Le=P_(A,F,V,W,B);j.setMaterial(W,we);let Ue=V.index,We=1;if(W.wireframe===!0){if(Ue=ne.getWireframeAttribute(V),Ue===void 0)return;We=2}let ze=V.drawRange,Be=V.attributes.position,Tt=ze.start*We,wn=(ze.start+ze.count)*We;me!==null&&(Tt=Math.max(Tt,me.start*We),wn=Math.min(wn,(me.start+me.count)*We)),Ue!==null?(Tt=Math.max(Tt,0),wn=Math.min(wn,Ue.count)):Be!=null&&(Tt=Math.max(Tt,0),wn=Math.min(wn,Be.count));let Ft=wn-Tt;if(Ft<0||Ft===1/0)return;He.setup(B,W,Le,V,Ue);let Ei,gt=Fe;if(Ue!==null&&(Ei=re.get(Ue),gt=Ce,gt.setIndex(Ei)),B.isMesh)W.wireframe===!0?(j.setLineWidth(W.wireframeLinewidth*G()),gt.setMode(P.LINES)):gt.setMode(P.TRIANGLES);else if(B.isLine){let qe=W.linewidth;qe===void 0&&(qe=1),j.setLineWidth(qe*G()),B.isLineSegments?gt.setMode(P.LINES):B.isLineLoop?gt.setMode(P.LINE_LOOP):gt.setMode(P.LINE_STRIP)}else B.isPoints?gt.setMode(P.POINTS):B.isSprite&&gt.setMode(P.TRIANGLES);if(B.isBatchedMesh)gt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else if(B.isInstancedMesh)gt.renderInstances(Tt,Ft,B.count);else if(V.isInstancedBufferGeometry){let qe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Eu=Math.min(V.instanceCount,qe);gt.renderInstances(Tt,Ft,Eu)}else gt.render(Tt,Ft)};function st(A,F,V){A.transparent===!0&&A.side===Nn&&A.forceSinglePass===!1?(A.side=Sn,A.needsUpdate=!0,Ga(A,F,V),A.side=Tr,A.needsUpdate=!0,Ga(A,F,V),A.side=Nn):Ga(A,F,V)}this.compile=function(A,F,V=null){V===null&&(V=A),v=Ie.get(V),v.init(),m.push(v),V.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(v.pushLight(B),B.castShadow&&v.pushShadow(B))}),A!==V&&A.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(v.pushLight(B),B.castShadow&&v.pushShadow(B))}),v.setupLights(p._useLegacyLights);let W=new Set;return A.traverse(function(B){let me=B.material;if(me)if(Array.isArray(me))for(let we=0;we<me.length;we++){let Le=me[we];st(Le,V,B),W.add(Le)}else st(me,V,B),W.add(me)}),m.pop(),v=null,W},this.compileAsync=function(A,F,V=null){let W=this.compile(A,F,V);return new Promise(B=>{function me(){if(W.forEach(function(we){Ae.get(we).currentProgram.isReady()&&W.delete(we)}),W.size===0){B(A);return}setTimeout(me,10)}le.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let ot=null;function Ot(A){ot&&ot(A)}function on(){an.stop()}function at(){an.start()}let an=new n_;an.setAnimationLoop(Ot),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(A){ot=A,Ye.setAnimationLoop(A),A===null?an.stop():an.start()},Ye.addEventListener("sessionstart",on),Ye.addEventListener("sessionend",at),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Ye.enabled===!0&&Ye.isPresenting===!0&&(Ye.cameraAutoUpdate===!0&&Ye.updateCamera(F),F=Ye.getCamera()),A.isScene===!0&&A.onBeforeRender(p,A,F,C),v=Ie.get(A,m.length),v.init(),m.push(v),Me.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),q.setFromProjectionMatrix(Me),de=this.localClippingEnabled,K=Ge.init(this.clippingPlanes,de),_=_e.get(A,u.length),_.init(),u.push(_),fi(A,F,0,p.sortObjects),_.finish(),p.sortObjects===!0&&_.sort(Z,z),this.info.render.frame++,K===!0&&Ge.beginShadows();let V=v.state.shadowsArray;if(te.render(V,A,F),K===!0&&Ge.endShadows(),this.info.autoReset===!0&&this.info.reset(),nt.render(_,A),v.setupLights(p._useLegacyLights),F.isArrayCamera){let W=F.cameras;for(let B=0,me=W.length;B<me;B++){let we=W[B];bp(_,A,we,we.viewport)}}else bp(_,A,F);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(p,A,F),He.resetDefaultState(),N=-1,M=null,m.pop(),m.length>0?v=m[m.length-1]:v=null,u.pop(),u.length>0?_=u[u.length-1]:_=null};function fi(A,F,V,W){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)V=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)v.pushLight(A),A.castShadow&&v.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||q.intersectsSprite(A)){W&&Oe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Me);let we=se.update(A),Le=A.material;Le.visible&&_.push(A,we,Le,V,Oe.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||q.intersectsObject(A))){let we=se.update(A),Le=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Oe.copy(A.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Oe.copy(we.boundingSphere.center)),Oe.applyMatrix4(A.matrixWorld).applyMatrix4(Me)),Array.isArray(Le)){let Ue=we.groups;for(let We=0,ze=Ue.length;We<ze;We++){let Be=Ue[We],Tt=Le[Be.materialIndex];Tt&&Tt.visible&&_.push(A,we,Tt,V,Oe.z,Be)}}else Le.visible&&_.push(A,we,Le,V,Oe.z,null)}}let me=A.children;for(let we=0,Le=me.length;we<Le;we++)fi(me[we],F,V,W)}function bp(A,F,V,W){let B=A.opaque,me=A.transmissive,we=A.transparent;v.setupLightsView(V),K===!0&&Ge.setGlobalState(p.clippingPlanes,V),me.length>0&&R_(B,me,F,V),W&&j.viewport(w.copy(W)),B.length>0&&Va(B,F,V),me.length>0&&Va(me,F,V),we.length>0&&Va(we,F,V),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function R_(A,F,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;let me=pe.isWebGL2;Se===null&&(Se=new Wi(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")?Ia:wr,minFilter:La,samples:me?4:0})),p.getDrawingBufferSize(De),me?Se.setSize(De.x,De.y):Se.setSize(qc(De.x),qc(De.y));let we=p.getRenderTarget();p.setRenderTarget(Se),p.getClearColor(ee),D=p.getClearAlpha(),D<1&&p.setClearColor(16777215,.5),p.clear();let Le=p.toneMapping;p.toneMapping=Er,Va(A,V,W),R.updateMultisampleRenderTarget(Se),R.updateRenderTargetMipmap(Se);let Ue=!1;for(let We=0,ze=F.length;We<ze;We++){let Be=F[We],Tt=Be.object,wn=Be.geometry,Ft=Be.material,Ei=Be.group;if(Ft.side===Nn&&Tt.layers.test(W.layers)){let gt=Ft.side;Ft.side=Sn,Ft.needsUpdate=!0,Ap(Tt,V,W,wn,Ft,Ei),Ft.side=gt,Ft.needsUpdate=!0,Ue=!0}}Ue===!0&&(R.updateMultisampleRenderTarget(Se),R.updateRenderTargetMipmap(Se)),p.setRenderTarget(we),p.setClearColor(ee,D),p.toneMapping=Le}function Va(A,F,V){let W=F.isScene===!0?F.overrideMaterial:null;for(let B=0,me=A.length;B<me;B++){let we=A[B],Le=we.object,Ue=we.geometry,We=W===null?we.material:W,ze=we.group;Le.layers.test(V.layers)&&Ap(Le,F,V,Ue,We,ze)}}function Ap(A,F,V,W,B,me){A.onBeforeRender(p,F,V,W,B,me),A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),B.onBeforeRender(p,F,V,W,A,me),B.transparent===!0&&B.side===Nn&&B.forceSinglePass===!1?(B.side=Sn,B.needsUpdate=!0,p.renderBufferDirect(V,F,W,B,A,me),B.side=Tr,B.needsUpdate=!0,p.renderBufferDirect(V,F,W,B,A,me),B.side=Nn):p.renderBufferDirect(V,F,W,B,A,me),A.onAfterRender(p,F,V,W,B,me)}function Ga(A,F,V){F.isScene!==!0&&(F=O);let W=Ae.get(A),B=v.state.lights,me=v.state.shadowsArray,we=B.state.version,Le=Ee.getParameters(A,B.state,me,F,V),Ue=Ee.getProgramCacheKey(Le),We=W.programs;W.environment=A.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(A.isMeshStandardMaterial?H:E).get(A.envMap||W.environment),We===void 0&&(A.addEventListener("dispose",he),We=new Map,W.programs=We);let ze=We.get(Ue);if(ze!==void 0){if(W.currentProgram===ze&&W.lightsStateVersion===we)return Rp(A,Le),ze}else Le.uniforms=Ee.getUniforms(A),A.onBuild(V,Le,p),A.onBeforeCompile(Le,p),ze=Ee.acquireProgram(Le,Ue),We.set(Ue,ze),W.uniforms=Le.uniforms;let Be=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Be.clippingPlanes=Ge.uniform),Rp(A,Le),W.needsLights=I_(A),W.lightsStateVersion=we,W.needsLights&&(Be.ambientLightColor.value=B.state.ambient,Be.lightProbe.value=B.state.probe,Be.directionalLights.value=B.state.directional,Be.directionalLightShadows.value=B.state.directionalShadow,Be.spotLights.value=B.state.spot,Be.spotLightShadows.value=B.state.spotShadow,Be.rectAreaLights.value=B.state.rectArea,Be.ltc_1.value=B.state.rectAreaLTC1,Be.ltc_2.value=B.state.rectAreaLTC2,Be.pointLights.value=B.state.point,Be.pointLightShadows.value=B.state.pointShadow,Be.hemisphereLights.value=B.state.hemi,Be.directionalShadowMap.value=B.state.directionalShadowMap,Be.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Be.spotShadowMap.value=B.state.spotShadowMap,Be.spotLightMatrix.value=B.state.spotLightMatrix,Be.spotLightMap.value=B.state.spotLightMap,Be.pointShadowMap.value=B.state.pointShadowMap,Be.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=ze,W.uniformsList=null,ze}function Cp(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=fo.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Rp(A,F){let V=Ae.get(A);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function P_(A,F,V,W,B){F.isScene!==!0&&(F=O),R.resetTextureUnits();let me=F.fog,we=W.isMeshStandardMaterial?F.environment:null,Le=C===null?p.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Gi,Ue=(W.isMeshStandardMaterial?H:E).get(W.envMap||we),We=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ze=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Be=!!V.morphAttributes.position,Tt=!!V.morphAttributes.normal,wn=!!V.morphAttributes.color,Ft=Er;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ft=p.toneMapping);let Ei=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,gt=Ei!==void 0?Ei.length:0,qe=Ae.get(W),Eu=v.state.lights;if(K===!0&&(de===!0||A!==M)){let Un=A===M&&W.id===N;Ge.setState(W,A,Un)}let St=!1;W.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Eu.state.version||qe.outputColorSpace!==Le||B.isBatchedMesh&&qe.batching===!1||!B.isBatchedMesh&&qe.batching===!0||B.isInstancedMesh&&qe.instancing===!1||!B.isInstancedMesh&&qe.instancing===!0||B.isSkinnedMesh&&qe.skinning===!1||!B.isSkinnedMesh&&qe.skinning===!0||B.isInstancedMesh&&qe.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&qe.instancingColor===!1&&B.instanceColor!==null||qe.envMap!==Ue||W.fog===!0&&qe.fog!==me||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Ge.numPlanes||qe.numIntersection!==Ge.numIntersection)||qe.vertexAlphas!==We||qe.vertexTangents!==ze||qe.morphTargets!==Be||qe.morphNormals!==Tt||qe.morphColors!==wn||qe.toneMapping!==Ft||pe.isWebGL2===!0&&qe.morphTargetsCount!==gt)&&(St=!0):(St=!0,qe.__version=W.version);let Pr=qe.currentProgram;St===!0&&(Pr=Ga(W,F,B));let Pp=!1,To=!1,wu=!1,Jt=Pr.getUniforms(),Lr=qe.uniforms;if(j.useProgram(Pr.program)&&(Pp=!0,To=!0,wu=!0),W.id!==N&&(N=W.id,To=!0),Pp||M!==A){Jt.setValue(P,"projectionMatrix",A.projectionMatrix),Jt.setValue(P,"viewMatrix",A.matrixWorldInverse);let Un=Jt.map.cameraPosition;Un!==void 0&&Un.setValue(P,Oe.setFromMatrixPosition(A.matrixWorld)),pe.logarithmicDepthBuffer&&Jt.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Jt.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,To=!0,wu=!0)}if(B.isSkinnedMesh){Jt.setOptional(P,B,"bindMatrix"),Jt.setOptional(P,B,"bindMatrixInverse");let Un=B.skeleton;Un&&(pe.floatVertexTextures?(Un.boneTexture===null&&Un.computeBoneTexture(),Jt.setValue(P,"boneTexture",Un.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}B.isBatchedMesh&&(Jt.setOptional(P,B,"batchingTexture"),Jt.setValue(P,"batchingTexture",B._matricesTexture,R));let Tu=V.morphAttributes;if((Tu.position!==void 0||Tu.normal!==void 0||Tu.color!==void 0&&pe.isWebGL2===!0)&&Ze.update(B,V,Pr),(To||qe.receiveShadow!==B.receiveShadow)&&(qe.receiveShadow=B.receiveShadow,Jt.setValue(P,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Lr.envMap.value=Ue,Lr.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),To&&(Jt.setValue(P,"toneMappingExposure",p.toneMappingExposure),qe.needsLights&&L_(Lr,wu),me&&W.fog===!0&&fe.refreshFogUniforms(Lr,me),fe.refreshMaterialUniforms(Lr,W,J,X,Se),fo.upload(P,Cp(qe),Lr,R)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(fo.upload(P,Cp(qe),Lr,R),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Jt.setValue(P,"center",B.center),Jt.setValue(P,"modelViewMatrix",B.modelViewMatrix),Jt.setValue(P,"normalMatrix",B.normalMatrix),Jt.setValue(P,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Un=W.uniformsGroups;for(let bu=0,N_=Un.length;bu<N_;bu++)if(pe.isWebGL2){let Lp=Un[bu];et.update(Lp,Pr),et.bind(Lp,Pr)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Pr}function L_(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function I_(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,F,V){Ae.get(A.texture).__webglTexture=F,Ae.get(A.depthTexture).__webglTexture=V;let W=Ae.get(A);W.__hasExternalTextures=!0,W.__hasExternalTextures&&(W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(A,F){let V=Ae.get(A);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,V=0){C=A,T=F,b=V;let W=!0,B=null,me=!1,we=!1;if(A){let Ue=Ae.get(A);Ue.__useDefaultFramebuffer!==void 0?(j.bindFramebuffer(P.FRAMEBUFFER,null),W=!1):Ue.__webglFramebuffer===void 0?R.setupRenderTarget(A):Ue.__hasExternalTextures&&R.rebindTextures(A,Ae.get(A.texture).__webglTexture,Ae.get(A.depthTexture).__webglTexture);let We=A.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(we=!0);let ze=Ae.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ze[F])?B=ze[F][V]:B=ze[F],me=!0):pe.isWebGL2&&A.samples>0&&R.useMultisampledRTT(A)===!1?B=Ae.get(A).__webglMultisampledFramebuffer:Array.isArray(ze)?B=ze[V]:B=ze,w.copy(A.viewport),k.copy(A.scissor),Y=A.scissorTest}else w.copy($).multiplyScalar(J).floor(),k.copy(Q).multiplyScalar(J).floor(),Y=ce;if(j.bindFramebuffer(P.FRAMEBUFFER,B)&&pe.drawBuffers&&W&&j.drawBuffers(A,B),j.viewport(w),j.scissor(k),j.setScissorTest(Y),me){let Ue=Ae.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ue.__webglTexture,V)}else if(we){let Ue=Ae.get(A.texture),We=F||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ue.__webglTexture,V||0,We)}N=-1},this.readRenderTargetPixels=function(A,F,V,W,B,me,we){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Le=Le[we]),Le){j.bindFramebuffer(P.FRAMEBUFFER,Le);try{let Ue=A.texture,We=Ue.format,ze=Ue.type;if(We!==si&&xe.convert(We)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Be=ze===Ia&&(le.has("EXT_color_buffer_half_float")||pe.isWebGL2&&le.has("EXT_color_buffer_float"));if(ze!==wr&&xe.convert(ze)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ze===Mr&&(pe.isWebGL2||le.has("OES_texture_float")||le.has("WEBGL_color_buffer_float")))&&!Be){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-W&&V>=0&&V<=A.height-B&&P.readPixels(F,V,W,B,xe.convert(We),xe.convert(ze),me)}finally{let Ue=C!==null?Ae.get(C).__webglFramebuffer:null;j.bindFramebuffer(P.FRAMEBUFFER,Ue)}}},this.copyFramebufferToTexture=function(A,F,V=0){let W=Math.pow(2,-V),B=Math.floor(F.image.width*W),me=Math.floor(F.image.height*W);R.setTexture2D(F,0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,A.x,A.y,B,me),j.unbindTexture()},this.copyTextureToTexture=function(A,F,V,W=0){let B=F.image.width,me=F.image.height,we=xe.convert(V.format),Le=xe.convert(V.type);R.setTexture2D(V,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,V.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,V.unpackAlignment),F.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,W,A.x,A.y,B,me,we,Le,F.image.data):F.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,W,A.x,A.y,F.mipmaps[0].width,F.mipmaps[0].height,we,F.mipmaps[0].data):P.texSubImage2D(P.TEXTURE_2D,W,A.x,A.y,we,Le,F.image),W===0&&V.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),j.unbindTexture()},this.copyTextureToTexture3D=function(A,F,V,W,B=0){if(p.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let me=A.max.x-A.min.x+1,we=A.max.y-A.min.y+1,Le=A.max.z-A.min.z+1,Ue=xe.convert(W.format),We=xe.convert(W.type),ze;if(W.isData3DTexture)R.setTexture3D(W,0),ze=P.TEXTURE_3D;else if(W.isDataArrayTexture||W.isCompressedArrayTexture)R.setTexture2DArray(W,0),ze=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,W.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,W.unpackAlignment);let Be=P.getParameter(P.UNPACK_ROW_LENGTH),Tt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),wn=P.getParameter(P.UNPACK_SKIP_PIXELS),Ft=P.getParameter(P.UNPACK_SKIP_ROWS),Ei=P.getParameter(P.UNPACK_SKIP_IMAGES),gt=V.isCompressedTexture?V.mipmaps[B]:V.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,gt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,gt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,A.min.x),P.pixelStorei(P.UNPACK_SKIP_ROWS,A.min.y),P.pixelStorei(P.UNPACK_SKIP_IMAGES,A.min.z),V.isDataTexture||V.isData3DTexture?P.texSubImage3D(ze,B,F.x,F.y,F.z,me,we,Le,Ue,We,gt.data):V.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),P.compressedTexSubImage3D(ze,B,F.x,F.y,F.z,me,we,Le,Ue,gt.data)):P.texSubImage3D(ze,B,F.x,F.y,F.z,me,we,Le,Ue,We,gt),P.pixelStorei(P.UNPACK_ROW_LENGTH,Be),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Tt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,wn),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ft),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ei),B===0&&W.generateMipmaps&&P.generateMipmap(ze),j.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?R.setTextureCube(A,0):A.isData3DTexture?R.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?R.setTexture2DArray(A,0):R.setTexture2D(A,0),j.unbindTexture()},this.resetState=function(){T=0,b=0,C=null,j.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=e===dp?"display-p3":"srgb",n.unpackColorSpace=rt.workingColorSpace===yu?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===At?rs:Zy}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===rs?At:Gi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Zf=class extends Ua{};Zf.prototype.isWebGL1Renderer=!0;var au=class t{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=n,this.far=i}clone(){return new t(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},lu=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}},Jf=class{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Lf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new U,cu=class t{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)dn.fromBufferAttribute(this,n),dn.applyMatrix4(e),this.setXYZ(n,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)dn.fromBufferAttribute(this,n),dn.applyNormalMatrix(e),this.setXYZ(n,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)dn.fromBufferAttribute(this,n),dn.transformDirection(e),this.setXYZ(n,dn.x,dn.y,dn.z);return this}setX(e,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=Mi(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=Mi(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=Mi(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=Mi(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=it(n,this.array),i=it(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=it(n,this.array),i=it(i,this.array),r=it(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=it(n,this.array),i=it(i,this.array),r=it(r,this.array),s=it(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new En(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Oa=class extends Cr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},io,Sa=new U,ro=new U,so=new U,oo=new ke,Ea=new ke,l_=new wt,Uc=new U,wa=new U,Oc=new U,Dy=new ke,Ef=new ke,Uy=new ke,uu=class extends Vt{constructor(e=new Oa){if(super(),this.isSprite=!0,this.type="Sprite",io===void 0){io=new Dn;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Jf(n,5);io.setIndex([0,1,2,0,2,3]),io.setAttribute("position",new cu(i,3,0,!1)),io.setAttribute("uv",new cu(i,2,3,!1))}this.geometry=io,this.material=e,this.center=new ke(.5,.5)}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ro.setFromMatrixScale(this.matrixWorld),l_.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),so.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ro.multiplyScalar(-so.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Fc(Uc.set(-.5,-.5,0),so,o,ro,r,s),Fc(wa.set(.5,-.5,0),so,o,ro,r,s),Fc(Oc.set(.5,.5,0),so,o,ro,r,s),Dy.set(0,0),Ef.set(1,0),Uy.set(1,1);let a=e.ray.intersectTriangle(Uc,wa,Oc,!1,Sa);if(a===null&&(Fc(wa.set(-.5,.5,0),so,o,ro,r,s),Ef.set(0,1),a=e.ray.intersectTriangle(Uc,Oc,wa,!1,Sa),a===null))return;let l=e.ray.origin.distanceTo(Sa);l<e.near||l>e.far||n.push({distance:l,point:Sa.clone(),uv:ts.getInterpolation(Sa,Uc,wa,Oc,Dy,Ef,Uy,new ke),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Fc(t,e,n,i,r,s){oo.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(Ea.x=s*oo.x-r*oo.y,Ea.y=r*oo.x+s*oo.y):Ea.copy(oo),t.copy(e),t.x+=Ea.x,t.y+=Ea.y,t.applyMatrix4(l_)}var hu=class extends En{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ao=new wt,Oy=new wt,kc=[],Fy=new Xi,lA=new wt,Ta=new ve,ba=new ss,du=class extends ve{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new hu(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,lA)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ao),Fy.copy(e.boundingBox).applyMatrix4(ao),this.boundingBox.union(Fy)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ao),ba.copy(e.boundingSphere).applyMatrix4(ao),this.boundingSphere.union(ba)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}raycast(e,n){let i=this.matrixWorld,r=this.count;if(Ta.geometry=this.geometry,Ta.material=this.material,Ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(i),e.ray.intersectsSphere(ba)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ao),Oy.multiplyMatrices(i,ao),Ta.matrixWorld=Oy,Ta.raycast(e,kc);for(let o=0,a=kc.length;o<a;o++){let l=kc[o];l.instanceId=s,l.object=this,n.push(l)}kc.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new hu(new Float32Array(this.instanceMatrix.count*3),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var _o=class extends Yn{constructor(e,n,i,r,s,o,a,l,c){super(e,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fu=class t extends Dn{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);let s=[],o=[],a=[],l=[],c=new U,h=new ke;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=n;f++,d+=3){let g=i+f/n*r;c.x=e*Math.cos(g),c.y=e*Math.sin(g),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=n;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$t=class t extends Dn{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],d=[],g=[],y=0,_=[],v=i/2,u=0;m(),o===!1&&(e>0&&p(!0),n>0&&p(!1)),this.setIndex(h),this.setAttribute("position",new mt(f,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(g,2));function m(){let x=new U,T=new U,b=0,C=(n-e)/i;for(let N=0;N<=s;N++){let M=[],w=N/s,k=w*(n-e)+e;for(let Y=0;Y<=r;Y++){let ee=Y/r,D=ee*l+a,L=Math.sin(D),X=Math.cos(D);T.x=k*L,T.y=-w*i+v,T.z=k*X,f.push(T.x,T.y,T.z),x.set(L,C,X).normalize(),d.push(x.x,x.y,x.z),g.push(ee,1-w),M.push(y++)}_.push(M)}for(let N=0;N<r;N++)for(let M=0;M<s;M++){let w=_[M][N],k=_[M+1][N],Y=_[M+1][N+1],ee=_[M][N+1];h.push(w,k,ee),h.push(k,Y,ee),b+=6}c.addGroup(u,b,0),u+=b}function p(x){let T=y,b=new ke,C=new U,N=0,M=x===!0?e:n,w=x===!0?1:-1;for(let Y=1;Y<=r;Y++)f.push(0,v*w,0),d.push(0,w,0),g.push(.5,.5),y++;let k=y;for(let Y=0;Y<=r;Y++){let D=Y/r*l+a,L=Math.cos(D),X=Math.sin(D);C.x=M*X,C.y=v*w,C.z=M*L,f.push(C.x,C.y,C.z),d.push(0,w,0),b.x=L*.5+.5,b.y=X*.5*w+.5,g.push(b.x,b.y),y++}for(let Y=0;Y<r;Y++){let ee=T+Y,D=k+Y;x===!0?h.push(D,D+1,ee):h.push(D+1,D,ee),N+=3}c.addGroup(u,N,x===!0?1:2),u+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},oi=class t extends $t{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new t(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jf=class t extends Dn{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};let s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new mt(s,3)),this.setAttribute("normal",new mt(s.slice(),3)),this.setAttribute("uv",new mt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){let p=new U,x=new U,T=new U;for(let b=0;b<n.length;b+=3)g(n[b+0],p),g(n[b+1],x),g(n[b+2],T),l(p,x,T,m)}function l(m,p,x,T){let b=T+1,C=[];for(let N=0;N<=b;N++){C[N]=[];let M=m.clone().lerp(x,N/b),w=p.clone().lerp(x,N/b),k=b-N;for(let Y=0;Y<=k;Y++)Y===0&&N===b?C[N][Y]=M:C[N][Y]=M.clone().lerp(w,Y/k)}for(let N=0;N<b;N++)for(let M=0;M<2*(b-N)-1;M++){let w=Math.floor(M/2);M%2===0?(d(C[N][w+1]),d(C[N+1][w]),d(C[N][w])):(d(C[N][w+1]),d(C[N+1][w+1]),d(C[N+1][w]))}}function c(m){let p=new U;for(let x=0;x<s.length;x+=3)p.x=s[x+0],p.y=s[x+1],p.z=s[x+2],p.normalize().multiplyScalar(m),s[x+0]=p.x,s[x+1]=p.y,s[x+2]=p.z}function h(){let m=new U;for(let p=0;p<s.length;p+=3){m.x=s[p+0],m.y=s[p+1],m.z=s[p+2];let x=v(m)/2/Math.PI+.5,T=u(m)/Math.PI+.5;o.push(x,1-T)}y(),f()}function f(){for(let m=0;m<o.length;m+=6){let p=o[m+0],x=o[m+2],T=o[m+4],b=Math.max(p,x,T),C=Math.min(p,x,T);b>.9&&C<.1&&(p<.2&&(o[m+0]+=1),x<.2&&(o[m+2]+=1),T<.2&&(o[m+4]+=1))}}function d(m){s.push(m.x,m.y,m.z)}function g(m,p){let x=m*3;p.x=e[x+0],p.y=e[x+1],p.z=e[x+2]}function y(){let m=new U,p=new U,x=new U,T=new U,b=new ke,C=new ke,N=new ke;for(let M=0,w=0;M<s.length;M+=9,w+=6){m.set(s[M+0],s[M+1],s[M+2]),p.set(s[M+3],s[M+4],s[M+5]),x.set(s[M+6],s[M+7],s[M+8]),b.set(o[w+0],o[w+1]),C.set(o[w+2],o[w+3]),N.set(o[w+4],o[w+5]),T.copy(m).add(p).add(x).divideScalar(3);let k=v(T);_(b,w+0,m,k),_(C,w+2,p,k),_(N,w+4,x,k)}}function _(m,p,x,T){T<0&&m.x===1&&(o[p]=m.x-1),x.x===0&&x.z===0&&(o[p]=T/2/Math.PI+.5)}function v(m){return Math.atan2(m.z,-m.x)}function u(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}};var os=class t extends jf{constructor(e=1,n=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}};var Zt=class t extends Dn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new U,d=new U,g=[],y=[],_=[],v=[];for(let u=0;u<=i;u++){let m=[],p=u/i,x=0;u===0&&o===0?x=.5/n:u===i&&l===Math.PI&&(x=-.5/n);for(let T=0;T<=n;T++){let b=T/n;f.x=-e*Math.cos(r+b*s)*Math.sin(o+p*a),f.y=e*Math.cos(o+p*a),f.z=e*Math.sin(r+b*s)*Math.sin(o+p*a),y.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),v.push(b+x,1-p),m.push(c++)}h.push(m)}for(let u=0;u<i;u++)for(let m=0;m<n;m++){let p=h[u][m+1],x=h[u][m],T=h[u+1][m],b=h[u+1][m+1];(u!==0||o>0)&&g.push(p,x,b),(u!==i-1||l<Math.PI)&&g.push(x,T,b)}this.setIndex(g),this.setAttribute("position",new mt(y,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Rr=class t extends Dn{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new U,f=new U,d=new U;for(let g=0;g<=i;g++)for(let y=0;y<=r;y++){let _=y/r*s,v=g/i*Math.PI*2;f.x=(e+n*Math.cos(v))*Math.cos(_),f.y=(e+n*Math.cos(v))*Math.sin(_),f.z=n*Math.sin(v),a.push(f.x,f.y,f.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(y/r),c.push(g/i)}for(let g=1;g<=i;g++)for(let y=1;y<=r;y++){let _=(r+1)*g+y-1,v=(r+1)*(g-1)+y-1,u=(r+1)*(g-1)+y,m=(r+1)*g+y;o.push(_,v,m),o.push(v,u,m)}this.setIndex(o),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ai=class extends Cr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jy,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=up,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function zc(t,e,n){return!t||!n&&t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function cA(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var xo=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=n[++i],e<r)break t}o=n.length;break n}if(!(e>=s)){let a=n[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<n[a]?o=a:i=a+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)n[o]=i[s+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kf=class extends xo{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xv,endingEnd:Xv}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yv:s=e,a=2*n-i;break;case qv:s=r.length-2,a=n+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Yv:o=e,l=2*i-n;break;case qv:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,g=this._weightNext,y=(i-n)/(r-n),_=y*y,v=_*y,u=-d*v+2*d*_-d*y,m=(1+d)*v+(-1.5-2*d)*_+(-.5+d)*y+1,p=(-1-g)*v+(1.5+g)*_+.5*y,x=g*v-g*_;for(let T=0;T!==a;++T)s[T]=u*o[h+T]+m*o[c+T]+p*o[l+T]+x*o[f+T];return s}},Qf=class extends xo{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-n)/(r-n),f=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*h;return s}},ep=class extends xo{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},li=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zc(n,this.TimeBufferType),this.values=zc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:zc(e.times,Array),values:zc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ep(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case Hc:n=this.InterpolantFactoryMethodDiscrete;break;case Vc:n=this.InterpolantFactoryMethodLinear;break;case Qd:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hc;case this.InterpolantFactoryMethodLinear:return Vc;case this.InterpolantFactoryMethodSmooth:return Qd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e}return this}trim(e,n){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>n;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&cA(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Qd,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*i,d=f-i,g=f+i;for(let y=0;y!==i;++y){let _=n[f+y];if(_!==n[d+y]||_!==n[g+y]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,d=o*i;for(let g=0;g!==i;++g)n[d+g]=n[f+g]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)n[l+c]=n[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=n.slice(0,o*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,r}};li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Vc;var as=class extends li{};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Hc;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var tp=class extends li{};tp.prototype.ValueTypeName="color";var np=class extends li{};np.prototype.ValueTypeName="number";var ip=class extends xo{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-n)/(r-n),c=e*a;for(let h=c+a;c!==h;c+=4)Ar.slerpFlat(s,0,o,c-a,o,c,l);return s}},Fa=class extends li{InterpolantFactoryMethodLinear(e){return new ip(this.times,this.values,this.getValueSize(),e)}};Fa.prototype.ValueTypeName="quaternion";Fa.prototype.DefaultInterpolation=Vc;Fa.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends li{};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Hc;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var rp=class extends li{};rp.prototype.ValueTypeName="vector";var sp=class{constructor(e,n,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let g=c[f],y=c[f+1];if(g.global&&(g.lastIndex=0),g.test(h))return y}return null}}},uA=new sp,op=class{constructor(e){this.manager=e!==void 0?e:uA,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};op.DEFAULT_MATERIAL_NAME="__DEFAULT";var pu=class extends Vt{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),n}},mu=class extends pu{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}},wf=new wt,ky=new U,zy=new U,ap=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Da,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera,i=this.matrix;ky.setFromMatrixPosition(e.matrixWorld),n.position.copy(ky),zy.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(zy),n.updateMatrixWorld(),wf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wf),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var lp=class extends ap{constructor(){super(new ru(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gu=class extends pu{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new lp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var mp="\\[\\]\\.:\\/",hA=new RegExp("["+mp+"]","g"),gp="[^"+mp+"]",dA="[^"+mp.replace("\\.","")+"]",fA=/((?:WC+[\/:])*)/.source.replace("WC",gp),pA=/(WCOD+)?/.source.replace("WCOD",dA),mA=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gp),gA=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gp),vA=new RegExp("^"+fA+pA+mA+gA+"$"),yA=["material","materials","bones","map"],cp=class{constructor(e,n,i){let r=i||pt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},pt=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hA,"")}static parseTrackName(e){let n=vA.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);yA.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===n||a.uuid===n)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=cp;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var YA=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var c_={pivots:{body:[0,0,0],head:[0,1.66,0],leftArm:[-.37,1.16,0],rightArm:[.37,1.16,0],leftLeg:[-.17,.52,0],rightLeg:[.17,.52,0]},parts:[{name:"left trousers",kind:"rod",a:[0,0,0],b:[0,-.34,0],size:[.145,.145],color:"#624632",group:"leftLeg"},{name:"left shoe",kind:"sphere",pos:[0,-.43,.09],size:[.155,.09,.235],color:"#5a4636",group:"leftLeg",rot:[0,0,0]},{name:"right trousers",kind:"rod",a:[0,0,0],b:[0,-.34,0],size:[.145,.145],color:"#624632",group:"rightLeg"},{name:"right shoe",kind:"sphere",pos:[0,-.43,.09],size:[.155,.09,.235],color:"#5a4636",group:"rightLeg",rot:[0,0,0]},{name:"shirt body",kind:"sphere",pos:[0,.92,0],size:[.43,.48,.28],color:"#c68a36",group:"body",rot:[0,0,0]},{name:"shirt hem",kind:"sphere",pos:[0,.59,0],size:[.39,.115,.255],color:"#c68a36",group:"body",rot:[0,0,0]},{name:"neck",kind:"rod",a:[0,1.23,0],b:[0,1.42,0],size:[.145,.145],color:"#f1c9a5",group:"body"},{name:"collar",kind:"rod",a:[-.16,1.31,.19],b:[-.07,1.17,.26],size:[.044,.044],color:"#e8b963",group:"body"},{name:"collar",kind:"rod",a:[.16,1.31,.19],b:[.07,1.17,.26],size:[.044,.044],color:"#e8b963",group:"body"},{name:"placket",kind:"rod",a:[0,1.15,.278],b:[0,.64,.255],size:[.013,.013],color:"#e8b963",group:"body"},{name:"button",kind:"sphere",pos:[0,.77,.284],size:[.025,.025,.012],color:"#624632",group:"body",rot:[0,0,0]},{name:"button",kind:"sphere",pos:[0,.91,.284],size:[.025,.025,.012],color:"#624632",group:"body",rot:[0,0,0]},{name:"button",kind:"sphere",pos:[0,1.04,.284],size:[.025,.025,.012],color:"#624632",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[-.248,.77,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[-.192,.77,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[-.22,.798,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[-.22,.742,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[-.248,.99,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[-.192,.99,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[-.22,1.018,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[-.22,.962,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[.192,.77,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[.248,.77,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[.22,.798,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[.22,.742,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[.192,.99,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[.248,.99,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[.22,1.018,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[.22,.962,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"short sleeve",kind:"rod",a:[0,0,0],b:[-.075,-.17,0],size:[.145,.145],color:"#c68a36",group:"leftArm"},{name:"sleeve trim",kind:"rod",a:[-.075,-.145,0],b:[-.085,-.19,0],size:[.142,.142],color:"#e8b963",group:"leftArm"},{name:"forearm",kind:"rod",a:[-.09,-.19,0],b:[-.14,-.42,.015],size:[.085,.085],color:"#f1c9a5",group:"leftArm"},{name:"hand",kind:"sphere",pos:[-.145,-.46,.025],size:[.1,.12,.095],color:"#f1c9a5",group:"leftArm",rot:[0,0,0]},{name:"thumb",kind:"sphere",pos:[-.075,-.44,.09],size:[.042,.065,.045],color:"#f1c9a5",group:"leftArm",rot:[0,0,0]},{name:"short sleeve",kind:"rod",a:[0,0,0],b:[.075,-.17,0],size:[.145,.145],color:"#c68a36",group:"rightArm"},{name:"sleeve trim",kind:"rod",a:[.075,-.145,0],b:[.085,-.19,0],size:[.142,.142],color:"#e8b963",group:"rightArm"},{name:"forearm",kind:"rod",a:[.09,-.19,0],b:[.14,-.42,.015],size:[.085,.085],color:"#f1c9a5",group:"rightArm"},{name:"hand",kind:"sphere",pos:[.145,-.46,.025],size:[.1,.12,.095],color:"#f1c9a5",group:"rightArm",rot:[0,0,0]},{name:"thumb",kind:"sphere",pos:[.075,-.44,.09],size:[.042,.065,.045],color:"#f1c9a5",group:"rightArm",rot:[0,0,0]},{name:"head",kind:"sphere",pos:[0,0,0],size:[.38,.405,.345],color:"#f1c9a5",group:"head",rot:[0,0,0]},{name:"ear",kind:"sphere",pos:[-.365,-.015,0],size:[.085,.105,.065],color:"#f1c9a5",group:"head",rot:[0,0,0]},{name:"ear inset",kind:"sphere",pos:[-.397,-.01,.037],size:[.036,.061,.02],color:"#dfa68e",group:"head",rot:[0,0,0]},{name:"side hair",kind:"sphere",pos:[-.31,.125,-.1],size:[.105,.24,.21],color:"#e8e4de",group:"head",rot:[0,0,0]},{name:"temple hair",kind:"sphere",pos:[-.325,.18,.035],size:[.075,.13,.09],color:"#e8e4de",group:"head",rot:[0,0,0]},{name:"ear",kind:"sphere",pos:[.365,-.015,0],size:[.085,.105,.065],color:"#f1c9a5",group:"head",rot:[0,0,0]},{name:"ear inset",kind:"sphere",pos:[.397,-.01,.037],size:[.036,.061,.02],color:"#dfa68e",group:"head",rot:[0,0,0]},{name:"side hair",kind:"sphere",pos:[.31,.125,-.1],size:[.105,.24,.21],color:"#e8e4de",group:"head",rot:[0,0,0]},{name:"temple hair",kind:"sphere",pos:[.325,.18,.035],size:[.075,.13,.09],color:"#e8e4de",group:"head",rot:[0,0,0]},{name:"back hair",kind:"sphere",pos:[0,.105,-.195],size:[.335,.255,.15],color:"#e8e4de",group:"head",rot:[0,0,0]},{name:"white lock",kind:"sphere",pos:[-.17,.305,-.16],size:[.13,.1,.12],color:"#e8e4de",group:"head",rot:[0,0,-.12]},{name:"white lock",kind:"sphere",pos:[-.07,.34,-.18],size:[.13,.1,.12],color:"#e8e4de",group:"head",rot:[0,0,-.12]},{name:"white lock",kind:"sphere",pos:[.035,.34,-.19],size:[.13,.1,.12],color:"#e8e4de",group:"head",rot:[0,0,-.12]},{name:"white lock",kind:"sphere",pos:[.14,.31,-.17],size:[.13,.1,.12],color:"#e8e4de",group:"head",rot:[0,0,-.12]},{name:"eye",kind:"sphere",pos:[-.142,.025,.323],size:[.043,.058,.022],color:"#1e1410",group:"head",rot:[0,0,0]},{name:"highlight",kind:"sphere",pos:[-.155,.043,.344],size:[.012,.015,.006],color:"#ffffff",group:"head",rot:[0,0,0]},{name:"small highlight",kind:"sphere",pos:[-.12999999999999998,.008,.343],size:[.005,.007,.004],color:"#ffffff",group:"head",rot:[0,0,0]},{name:"eyebrow",kind:"sphere",pos:[-.142,.141,.302],size:[.085,.024,.025],color:"#e8e4de",group:"head",rot:[0,0,.1]},{name:"round glasses",kind:"torus",pos:[-.142,.031,.35],size:[.105,.014],color:"#5a4636",group:"head",rot:[0,0,0]},{name:"glasses arm",kind:"rod",a:[-.247,.048,.35],b:[-.35,.045,.06],size:[.012,.012],color:"#5a4636",group:"head"},{name:"cheek",kind:"sphere",pos:[-.239,-.085,.283],size:[.057,.034,.017],color:"#f7a9a8",group:"head",rot:[0,0,0]},{name:"eye",kind:"sphere",pos:[.142,.025,.323],size:[.043,.058,.022],color:"#1e1410",group:"head",rot:[0,0,0]},{name:"highlight",kind:"sphere",pos:[.12899999999999998,.043,.344],size:[.012,.015,.006],color:"#ffffff",group:"head",rot:[0,0,0]},{name:"small highlight",kind:"sphere",pos:[.154,.008,.343],size:[.005,.007,.004],color:"#ffffff",group:"head",rot:[0,0,0]},{name:"eyebrow",kind:"sphere",pos:[.142,.141,.302],size:[.085,.024,.025],color:"#e8e4de",group:"head",rot:[0,0,-.1]},{name:"round glasses",kind:"torus",pos:[.142,.031,.35],size:[.105,.014],color:"#5a4636",group:"head",rot:[0,0,0]},{name:"glasses arm",kind:"rod",a:[.247,.048,.35],b:[.35,.045,.06],size:[.012,.012],color:"#5a4636",group:"head"},{name:"cheek",kind:"sphere",pos:[.239,-.085,.283],size:[.057,.034,.017],color:"#f7a9a8",group:"head",rot:[0,0,0]},{name:"glasses bridge",kind:"rod",a:[-.04,.048,.36],b:[.04,.048,.36],size:[.015,.015],color:"#5a4636",group:"head"},{name:"nose",kind:"sphere",pos:[0,-.052,.354],size:[.067,.057,.063],color:"#f1c9a5",group:"head",rot:[0,0,0]},{name:"white moustache",kind:"sphere",pos:[-.065,-.117,.34],size:[.092,.034,.032],color:"#e8e4de",group:"head",rot:[0,0,-.18]},{name:"white moustache",kind:"sphere",pos:[.065,-.117,.34],size:[.092,.034,.032],color:"#e8e4de",group:"head",rot:[0,0,.18]},{name:"smile",kind:"rod",a:[-.062,-.172,.315],b:[-.031,-.186,.328],size:[.01,.01],color:"#5a4636",group:"head"},{name:"smile",kind:"rod",a:[-.031,-.186,.328],b:[0,-.191,.333],size:[.01,.01],color:"#5a4636",group:"head"},{name:"smile",kind:"rod",a:[0,-.191,.333],b:[.031,-.186,.328],size:[.01,.01],color:"#5a4636",group:"head"},{name:"smile",kind:"rod",a:[.031,-.186,.328],b:[.062,-.172,.315],size:[.01,.01],color:"#5a4636",group:"head"}]};function u_(){let t=new Te,e=new Te;t.add(e);let n={body:e};for(let[a,l]of Object.entries(c_.pivots)){if(a==="body")continue;let c=new Te;c.position.set(...l),e.add(c),n[a]=c}let i=new Map,r=[],s=[];for(let a of c_.parts){i.has(a.color)||i.set(a.color,new ai({color:a.color}));let l,c;if(a.kind==="rod"){let h=new U(...a.a),f=new U(...a.b),d=f.clone().sub(h);l=new $t(a.size[1],a.size[0],d.length(),12),c=new ve(l,i.get(a.color)),c.position.copy(h.clone().add(f).multiplyScalar(.5)),c.quaternion.setFromUnitVectors(new U(0,1,0),d.normalize())}else l=a.kind==="torus"?new Rr(a.size[0],a.size[1],8,24):new Zt(1,16,12),c=new ve(l,i.get(a.color)),c.position.set(...a.pos),c.rotation.set(...a.rot),a.kind==="sphere"&&c.scale.set(...a.size);c.name=a.name,n[a.group].add(c),a.name==="eye"&&r.push(c),(a.name==="highlight"||a.name==="small highlight")&&s.push(c)}let o=r.map(a=>{let l=new Te;l.position.copy(a.position),n.head.add(l),a.position.set(0,0,0),l.add(a);for(let c of s)Math.sign(c.position.x)===Math.sign(l.position.x)&&(c.position.sub(l.position),l.add(c));return l});return{g:t,body:e,head:n.head,eyes:o,arms:[n.leftArm,n.rightArm],legs:[n.leftLeg,n.rightLeg],baseY:0}}var h_={harly:{fur:15460579,fluff:16250353,leg:14341840,hoof:11117467,ear:14605011,muzzle:13814980,nose:4864560,eye:1971216},sarabanji:{fur:15721677,fluff:16314848,leg:14273971,hoof:13352868,ear:14668471,muzzle:13482907,nose:4864560,eye:1971216},kagi:{fur:16511457,fluff:16775922,leg:15523012,hoof:14271408,ear:15979464,muzzle:14861232,nose:5914426,eye:2759188,bangs:!0,lashes:!0,flower:!0}},Gt=t=>new ai({color:t});function Ut(t,e,n,i,r,s=1){let o=new ve(new os(n,s),Gt(r));return o.position.set(...e),i&&o.scale.set(...i),t.add(o),o}function _A(t){let e=new Te,n=new Te;e.add(n);let i=new Te;i.scale.setScalar(.68),i.position.y=.1,n.add(i);let r=[];[[-.18,.29],[.18,.29],[-.18,-.29],[.18,-.29]].forEach(([g,y])=>{let _=new Te;_.position.set(g,.44,y),i.add(_);let v=new ve(new $t(.065,.055,.44,6),Gt(t.leg));v.position.y=-.22,_.add(v),Ut(_,[0,-.44,.03],.068,[1,.6,1.3],t.hoof),r.push(_)});let s=new Te;s.position.y=.7,i.add(s);let o=Ut(s,[0,0,0],.4,[.8,.76,1.27],t.fur,2);Ut(s,[0,.13,-.05],.36,[.72,.58,1.16],t.fluff,2),Ut(s,[.14,.05,.27],.19,null,t.fluff),Ut(s,[-.14,.05,-.29],.19,null,t.fluff);let a=Ut(s,[0,.12,-.56],.1,null,t.fluff),l=new Te;l.position.set(0,.15,.41),s.add(l);let c=new ve(new $t(.105,.135,.66,8),Gt(t.fur));c.position.y=.32,l.add(c),Ut(l,[0,.16,0],.165,null,t.fluff),Ut(l,[0,.43,0],.14,null,t.fluff);let h=new Te;h.position.set(0,.71,-.1),h.rotation.x=-.12,h.scale.setScalar(1.2),l.add(h),[-.14,.14].forEach(g=>{let y=new ve(new Zt(.038,10,8),new qt({color:16230824,transparent:!0,opacity:.75}));y.position.set(g,-.03,.14),y.scale.set(1,.6,.4),h.add(y)}),Ut(h,[0,0,0],.2,[.85,1,1.05],t.fur),Ut(h,[0,.165,0],.18,[1.1,.9,1.1],t.fluff),Ut(h,[0,.11,.12],.1,null,t.fluff),t.bangs&&(Ut(h,[0,.13,.13],.095,null,t.fluff),Ut(h,[-.075,.1,.14],.065,null,t.fluff),Ut(h,[.075,.1,.14],.065,null,t.fluff));let f=new Te;f.position.set(0,-.07,.16),h.add(f),Ut(f,[0,0,0],.1,[.9,.8,1.1],t.muzzle),Ut(f,[0,.02,.1],.03,null,t.nose);let d=[-.12,.12].map(g=>{let y=new ve(new os(.045,0),new qt({color:t.eye}));return y.position.set(g,.04,.13),h.add(y),y});if(t.lashes&&[[-1,.6],[1,-.6]].forEach(([g,y])=>{[[.158,.095,y],[.17,.062,y/4]].forEach(([_,v,u])=>{let m=new ve(new Si(.06,.014,.014),new qt({color:t.eye}));m.position.set(g*_,v,.13),m.rotation.z=u,h.add(m)})}),[[-.1,.35],[.1,-.35]].forEach(([g,y])=>{let _=new Te;_.position.set(g,t.flower?.25:.24,-.04),_.rotation.z=y,h.add(_),Ut(_,[0,0,0],.055,t.flower?[.6,2.4,.6]:[.7,2,.7],t.ear)}),t.flower){let g=new Te;g.position.set(.15,.2,.1),g.rotation.set(.15,-.45,-.3),g.scale.setScalar(1.25),h.add(g);for(let y=0;y<5;y++)Ut(g,[Math.cos(y*Math.PI*2/5)*.075,Math.sin(y*Math.PI*2/5)*.075,0],.07,[1,1,.5],16735103);Ut(g,[0,0,.035],.04,null,16767050)}return e.scale.setScalar(2.3),{g:e,body:n,neck:l,head:h,eyes:d,legs:r,tail:a,torso:o,baseY:0}}function xA(){let t=new Te,e=new Te;t.add(e);let n=Gt(14212318),i=Gt(12567752),r=Gt(3880248),s=Gt(9207682),o=Gt(14989492),a=m=>new Zt(m,16,12),l=new ve(a(.6),n);l.scale.set(1,.85,1.25),l.position.y=1.15,e.add(l),[[-.35,1.6,-.2,.32],[.38,1.55,.1,.3],[0,1.72,-.5,.34],[-.45,1.15,.35,.3],[.45,1.1,-.35,.3],[0,1.65,.3,.3]].forEach(([m,p,x,T])=>{let b=new ve(a(T),n);b.position.set(m,p,x),e.add(b)});let c=[];[[-.3,.5],[.3,.5],[-.3,-.5],[.3,-.5]].forEach(([m,p])=>{let x=new Te;x.position.set(m,.78,p),e.add(x);let T=new ve(new $t(.1,.12,.75,10),i);T.position.y=-.38,x.add(T);let b=new ve(a(.12),r);b.scale.set(1,.6,1.2),b.position.set(0,-.74,.02),x.add(b),c.push(x)});let h=new ve(a(.16),n);h.position.set(0,1.35,-.85),e.add(h);let f=new Te;f.position.set(0,1.4,.62),e.add(f);let d=new ve(new $t(.26,.36,.78,14),n);d.position.y=.38,f.add(d);let g=new Te;g.position.y=.82,f.add(g);let y=new ve(a(.36),n);y.scale.set(1,1,1.05),g.add(y);let _=new ve(a(.3),n);_.position.set(0,.26,-.02),g.add(_);let v=new ve(a(.17),s);v.scale.set(1,.85,1),v.position.set(0,-.1,.33),g.add(v),[-.06,.06].forEach(m=>{let p=new ve(a(.025),r);p.position.set(m,-.06,.49),g.add(p)}),[-.19,.19].forEach(m=>{let p=new ve(new oi(.1,.42,10),n);p.position.set(m,.5,-.02),p.rotation.z=m<0?.35:-.35,g.add(p);let x=new ve(new oi(.055,.28,8),o);x.position.set(m*1.02,.48,.03),x.rotation.z=m<0?.35:-.35,g.add(x)});let u=[-.15,.15].map(m=>{let p=new ve(a(.05),r);p.position.set(m,.08,.3),g.add(p);let x=new ve(a(.016),new qt({color:16777215}));return x.position.set(.015,.02,.045),p.add(x),p});return[-.2,.2].forEach(m=>{let p=new ve(a(.06),o);p.scale.set(1.2,.7,.4),p.position.set(m,-.04,.3),g.add(p)}),t.scale.setScalar(1.02),{g:t,body:e,neck:f,head:g,eyes:u,legs:c,tail:h,torso:l,baseY:0}}function So(t){let e=new Te,n=new Te;e.add(n);let i=new ve(new $t(.38,.62,1.35,12),Gt(t.robe));if(i.position.y=.68,n.add(i),t.belt){let a=new ve(new $t(.47,.49,.16,12),Gt(t.belt));a.position.y=.85,n.add(a)}let r=new Te;r.position.y=1.62,n.add(r),r.add(new ve(new Zt(.36,16,12),Gt(t.skin||15845797)));let s=[-.12,.12].map(a=>{let l=new ve(new Zt(.045,8,6),new qt({color:2759188}));return l.position.set(a,.05,.32),r.add(l),l});if([-.2,.2].forEach(a=>{let l=new ve(new Zt(.06,8,6),new qt({color:15966368,transparent:!0,opacity:.7}));l.scale.set(1.2,.6,.3),l.position.set(a,-.06,.3),r.add(l)}),t.angry&&[-1,1].forEach(a=>{let l=new ve(new Si(.14,.03,.03),new qt({color:2759188}));l.position.set(a*.12,.16,.33),l.rotation.z=a*.4,r.add(l)}),t.hair){let a=new ve(new Zt(.37,16,12,0,Math.PI*2,0,Math.PI/2.1),Gt(t.hair));a.position.y=.03,a.rotation.x=-.25,r.add(a)}if(t.bun){let a=new ve(new Zt(.17,10,8),Gt(t.hair));a.position.set(0,.3,-.18),r.add(a)}if(t.beard){let a=new ve(new oi(.2,.42,10),Gt(16053492));a.position.set(0,-.36,.22),a.rotation.x=Math.PI,r.add(a)}if(t.hat){let a=new ve(new $t(.18,.3,.5,10),Gt(t.hat));a.position.set(0,.44,-.04),r.add(a)}if(t.flower){let a=new Te;a.position.set(.25,.22,.14),r.add(a);for(let l=0;l<5;l++){let c=new ve(new Zt(.06,6,5),Gt(t.flower));c.position.set(Math.cos(l*1.257)*.07,Math.sin(l*1.257)*.07,0),a.add(c)}}let o=[-1,1].map(a=>{let l=new Te;l.position.set(a*.42,1.2,0),n.add(l);let c=new ve(new $t(.09,.11,.6,8),Gt(t.robe));c.position.y=-.28,l.add(c);let h=new ve(new Zt(.1,8,6),Gt(t.skin||15845797));return h.position.y=-.6,l.add(h),l.rotation.z=a*.25,l});return e.scale.setScalar(t.scale||1.15),{g:e,body:n,head:r,eyes:s,arms:o,legs:[],baseY:0}}function d_(t,e,n,i=0){let r=n?11:0;t.legs.forEach((o,a)=>{o.rotation.x=n?Math.sin(e*r+(a%2?Math.PI:0)+(a>1?Math.PI:0))*.6:o.rotation.x*.8}),t.body.position.y=n?Math.abs(Math.sin(e*r))*.06:Math.sin(e*2+i)*.015,t.tail&&(t.tail.rotation.z=Math.sin(e*3+i)*.4),t.neck&&(t.neck.rotation.z=Math.sin(e*1.3+i)*.04);let s=(e+i*1.7)%3.6<.12;t.eyes.forEach(o=>{o.scale.y=s?.15:1}),t.arms&&t.arms.forEach((o,a)=>{o.rotation.x=Math.sin(e*1.5+a+i)*.08})}var MA={robe:3100554,belt:15320170,hair:15262942,bun:!0,flower:14885931,scale:1.05},SA=()=>So(MA);function f_(t){if(t==="ganjuu")return xA();if(t==="shizu")return SA();if(t==="chinen")return u_();if(h_[t])return _A(h_[t]);throw new Error("\u77E5\u3089\u306A\u3044\u30AD\u30E3\u30E9: "+t)}var yp=new Map,hi=t=>(yp.has(t)||yp.set(t,new ai({color:t})),yp.get(t)),Qe=(t,e,n,i,r,s=0,o=0,a=0)=>{let l=new ve(new Si(e,n,i),hi(r));return l.position.set(s,o,a),t.add(l),l},ci=(t,e,n,i,r,s=0,o=0,a=0,l=12)=>{let c=new ve(new $t(e,n,i,l),hi(r));return c.position.set(s,o,a),t.add(c),c},ui=(t,e,n,i=0,r=0,s=0,o=1)=>{let a=new ve(new os(e,o),hi(n));return a.position.set(i,r,s),t.add(a),a},_p=(t,e,n,i,r,s,o,a)=>{let l=new ve(new oi(Math.SQRT1_2,1,4),hi(r));l.rotation.y=Math.PI/4;let c=new Te;return c.add(l),c.scale.set(e,n,i),c.position.set(s,o,a),t.add(c),c},p_=7,Ct=()=>(p_=p_*16807%2147483647)/2147483647;function EA(t){let e=document.createElement("canvas");e.width=256,e.height=192;let n=e.getContext("2d"),i={nami:"#14486b",hana:"#8e1f2f",tori:"#1f5a4a"}[t];if(n.fillStyle=i,n.fillRect(0,0,256,192),n.strokeStyle="#e9c46a",n.lineWidth=10,n.strokeRect(8,8,240,176),n.lineWidth=5,t==="nami")for(let s=0;s<4;s++)for(let o=0;o<6;o++)for(let a of[24,13])n.strokeStyle=a>20?"#bfe6f2":"#6cc0d8",n.beginPath(),n.arc(o*48+s%2*24,60+s*36,a,Math.PI,0),n.stroke();t==="hana"&&[[70,70],[180,120],[185,50],[70,142]].forEach(([s,o])=>{for(let a=0;a<5;a++)n.fillStyle="#ff8a9a",n.beginPath(),n.ellipse(s+Math.cos(a*1.256)*17,o+Math.sin(a*1.256)*17,17,13,a*1.256,0,7),n.fill();n.fillStyle="#ffd84a",n.beginPath(),n.arc(s,o,9,0,7),n.fill()}),t==="tori"&&[[80,70],[170,110],[90,140],[185,50]].forEach(([s,o])=>{n.strokeStyle="#fff4dd",n.lineWidth=8,n.beginPath(),n.moveTo(s-32,o-8),n.quadraticCurveTo(s-12,o-28,s,o),n.quadraticCurveTo(s+12,o-28,s+32,o-8),n.stroke()});let r=new _o(e);return r.colorSpace=At,r}function wA(){let t=new Te,e=new Te;t.add(e);let n=[];[[-1.55,1.2],[1.55,1.2],[-1.55,-1.2],[1.55,-1.2]].forEach(([p,x])=>{let T=new Te;T.position.set(p,.95,x),t.add(T);let b=new ve(new Rr(.82,.13,8,20),hi(3876376));b.rotation.y=Math.PI/2,T.add(b);for(let C=0;C<4;C++)Qe(T,.08,1.6,.1,7029286).rotation.x=C*Math.PI/4;ci(T,.18,.18,.3,14263584).rotation.z=Math.PI/2,n.push(T)});let i=new Te;e.add(i),Qe(i,2.8,.35,3.4,7029286,0,1.45,0);let r=[],s=[];[[-1.2,1.45],[1.2,1.45],[-1.2,-1.45],[1.2,-1.45]].forEach(([p,x])=>{r.push(Qe(e,.24,2.7,.24,12158290,p,2.95,x));let T=new Te;T.position.set(p,1.75,x),e.add(T);for(let b=0;b<4;b++){let C=new ve(new Rr(.21,.05,6,14),hi(15127194));C.rotation.x=Math.PI/2+(b%2?.25:-.25),C.position.y=b*.09,T.add(C)}s.push(T)});let o=new Te;e.add(o),Qe(o,3,.3,3.6,7029286,0,4.35,0);for(let p of[-1.7,1.7])Qe(o,3,.09,.09,12073515,0,4.95,p);for(let p of[-1.42,1.42])Qe(o,.09,.09,3.5,12073515,p,4.95,0);let a=new Te;e.add(a),[[-1.2,1.45],[1.2,1.45],[-1.2,-1.45],[1.2,-1.45]].forEach(([p,x])=>Qe(a,.16,1.5,.16,2759188,p,5.2,x));let l=new ai({color:2899563}),c=_p(a,4.2,1.5,4.8,2899563,0,6.7,0);c.children[0].material=l,Qe(a,3.2,.12,3.8,14263584,0,5.95,0);let h=[],f=new Te;e.add(f),[[0,3,1.76,0,2.6],[0,3,-1.76,Math.PI,2.6],[1.51,3,0,Math.PI/2,3.1],[-1.51,3,0,-Math.PI/2,3.1]].forEach(([p,x,T,b,C])=>{let N=new ai({color:16777215,side:Nn});h.push(N);let M=new ve(new yo(C,2.1,8,1),N);M.position.set(p,x,T),M.rotation.y=b,f.add(M)});let d=[];for(let p=0;p<5;p++)for(let x of[1.98,-1.98]){let T=new ve(new Zt(.17,10,8),new qt({color:16766346}));T.scale.y=1.35,T.position.set(-1.2+p*.6,5.45,x),e.add(T),d.push(T)}let g=[-.7,.7].map((p,x)=>{let T=So({robe:x?2899563:2054730,belt:16774365,hair:2759188,scale:.55});return T.g.position.set(p,4.5,1.25),o.add(T.g),T}),y=new Te;e.add(y),ci(y,.07,.11,4.6,9067059,0,9.4,0,8);for(let p=0;p<4;p++)Qe(y,.7-p*.1,.1,.1,14263584,0,8.4+p*.7,0);let _={},v=new ve(new Rr(.55,.14,8,24,Math.PI*1.35),hi(16768890));v.rotation.z=Math.PI*.83,_.tsuki=v;let u=new Te;ui(u,.38,16747069,0,0,0,2);for(let p=0;p<8;p++){let x=Qe(u,.1,.32,.1,16767050,Math.cos(p*.785)*.6,Math.sin(p*.785)*.6,0);x.rotation.z=p*.785-Math.PI/2}_.taiyo=u;let m=new Te;for(let p=0;p<5;p++){let x=p*1.2566,T=new ve(new oi(.2,.55,4),hi(16769658));T.position.set(-Math.sin(x)*.42,Math.cos(x)*.42,0),T.rotation.z=x,m.add(T)}return ui(m,.25,16769658),_.hoshi=m,Object.values(_).forEach(p=>{p.position.y=12.1,y.add(p)}),{g:t,sway:e,wheels:n,pillars:r,ropes:s,upper:o,roofG:a,roofMat:l,clothG:f,clothMats:h,pole:y,tops:_,lanterns:d,players:g,base:i}}function m_(t,e,n,i,r,s=2.2){let o=new Te;o.position.set(e,0,n),t.add(o),Qe(o,2.8,s,2.8,i,0,s/2,0),_p(o,3.8,1.1,3.8,r,0,s+.55,0);let a=e<0?1.42:-1.42;return Qe(o,.05,.9,1.1,4861468,a,.46,-.4),Qe(o,.05,.5,.8,16769184,a,1.35,.7),o}function g_(t){let e=new Ua({canvas:t,antialias:!0,preserveDrawingBuffer:!1});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let n=new lu,i=new gn(42,1,.1,400);n.add(new mu(16773853,5917290,2.1));let r=new gu(16769712,1.6);r.position.set(6,14,8),n.add(r);let s=new Te;n.add(s),Qe(s,120,.1,160,9273194,0,-.06,20),Qe(s,8,.02,150,12168600,0,.01,20);for(let O of[-24,30,62])Qe(s,100,.03,7,12168600,0,.012,O);let o=[14205856,10120005,15261124,8016438];for(let O=-40;O<84;O+=4.2)if(![-24,30,62].some(G=>Math.abs(O-G)<5.5))for(let G of[-7,-11.5,7,11.5])G>0&&O>-2&&O<19||m_(s,G,O,o[Math.floor(Ct()*4)],4014930,1.8+Ct());for(let O=0;O<16;O++){let G=-1.9+O*.25,P=new ve(new oi(16,12+Ct()*7,7),hi(O%2?5204826:4151890));P.position.set(Math.sin(G)*70,3,-20-Math.cos(G)*55),s.add(P)}for(let O of[6.6,10.8])for(let G=0;G<7;G++)Qe(s,.06,1,.05,14268554,-5.54,1.35,O+.42+G*.11);let a=Qe(s,7,.05,150,5217220,22,.03,20);Qe(s,9,.5,3,10120005,22,.3,30);let l=new Te;l.position.set(12,0,8),s.add(l),Qe(l,1.6,3.6,5.4,14243119,0,1.8,0);for(let O of[-1.8,1.8])Qe(l,.08,1.5,1.3,16774365,-.84,1.9,O);for(let O of[-2.75,-1.05,1.05,2.75])ci(l,.16,.16,3.6,12071967,-.9,1.8,O,8);for(let O=0;O<3;O++)Qe(l,.5,.16,6.2-O*.3,12235424,-2+O*.45,.08+O*.12,0);for(let O of[-.55,.55])ui(l,.3,16774365,-1.1,2.3,O);Qe(l,1.7,1.8,2,3876376,0,.9,0),_p(l,4,1.4,7.4,4156245,0,4.3,0);let c=[];for(let O=-34;O<70;O+=5)for(let G of[-4.6,4.6]){if(Math.abs(O-30)<5||Math.abs(O+24)<5||O>3&&O<15)continue;ci(s,.05,.05,2.2,3876376,G,1.1,O,6);let P=new ve(new Zt(.28,10,8),new qt({color:O%10?16765578:16751194}));P.scale.y=1.3,P.position.set(G,2.35,O),s.add(P),c.push(P)}let h=new Te;n.add(h),h.visible=!1,Qe(h,60,.1,160,15260078,0,-.06,20),Qe(h,8,.02,150,14272928,0,.01,20);let f=Qe(h,60,.12,160,3520201,-42,.02,20);for(let O=-30;O<80;O+=5){m_(h,-8,O,15918792,12865582,1.7);for(let G=0;G<4;G++)Qe(h,.8,.7+Ct()*.2,1.1,G%2?10853516:12235424,-4.9,.4,O-1.8+G*1.2);if(Math.floor(O/5)%2===0){let G=new Te;G.position.set(-4.9,1.1,O),h.add(G),ui(G,.34,14185530),ui(G,.28,14185530,.18,.34,0),ui(G,.07,16774365,.42,.42,.1),ui(G,.07,16774365,.42,.42,-.1)}}let d={},g=O=>{let G=new Te;return h.add(G),d[O]=G,G.visible=!1,G},y=[];{let O=g("umi");for(let G=0;G<26;G++){let P=new Te;P.scale.setScalar(1.7),ui(P,.35,[16757053,16740241,16770140][G%3]).scale.set(1.5,.8,.5);let Re=new ve(new oi(.22,.35,4),hi(16747069));Re.rotation.z=-Math.PI/2,Re.position.x=-.6,P.add(Re),P.position.set(-13-Ct()*8,.5,-12+Ct()*55),O.add(P),y.push(P)}for(let G=0;G<24;G++)ci(O,.08,.22,.5+Ct(),16744302,-12.5-Ct()*10,.3,-10+Ct()*50,6)}{let O=g("kotoba");["\u306F\u3044\u3055\u3044","\u306B\u3075\u3047\u30FC\u3067\u30FC\u3073\u308B","\u3081\u3093\u305D\u30FC\u308C","\u3061\u3085\u3089"].forEach((G,P)=>{let Re=document.createElement("canvas");Re.width=512,Re.height=160;let le=Re.getContext("2d");le.fillStyle="#fff",le.beginPath(),le.roundRect?le.roundRect(6,6,500,148,60):le.rect(6,6,500,148),le.fill(),le.fillStyle="#3a2a00",le.font="900 56px sans-serif",le.textAlign="center",le.textBaseline="middle",le.fillText(G,256,82);let pe=new _o(Re);pe.colorSpace=At;let j=new uu(new Oa({map:pe}));j.scale.set(4,1.25,1),j.position.set(P%2?4.6:-4.6,4.2+P%3,2+P*5),O.add(j)})}let _=[];{let O=g("matsuri");for(let G=0;G<5;G++){let P=G%2?-4:5.2,Re=-2+G*5;ci(O,.07,.07,5,3876376,P,3,Re,6),ci(O,.55,.4,1,16774365,P,5.9,Re,8),ci(O,.62,.62,.14,12073515,P,6.45,Re,8),ui(O,.35,16767050,P,6.9,Re),Qe(O,.9,1.9,.06,G%2?2899563:12073515,P,4.2,Re+.1);let le=So({robe:2899563,belt:16767050,hair:2759188,scale:.8});le.g.position.set(P,0,Re),O.add(le.g),_.push(le)}}{let O=g("mori");for(let G=0;G<34;G++){let P=G%2?-10.4-Ct():5.6+Ct(),Re=-20+G*2.4;ci(O,.15,.22,1.4,8016438,P,.7,Re,6),ui(O,.9+Ct()*.5,G%3?4168277:3112266,P,2.1,Re)}Qe(O,1.4,.06,90,7327976,-5.8,.06,15)}{let O=g("yui");for(let G=0;G<10;G++){let P=So({robe:[15167313,2792847,15320170,9067176,4880578][G%5],hair:G%3?2759188:15262942,scale:.75+G%3*.08});P.g.position.set(3.4+G%2*.5,0,-4+G*2.2),P.g.rotation.y=-1.2,O.add(P.g),_.push(P)}}let v=[];{let O=g("heiwa");for(let G=0;G<14;G++){let P=new Te;P.scale.setScalar(.55),ui(P,.28,16777215).scale.set(.8,.7,1.5);let Re=[-1,1].map(le=>Qe(P,.9,.05,.4,16777215,le*.5,.05,0));P.userData={w:Re,p:Ct()*6,x:-6+Ct()*12,y:5+Ct()*7,z:-6+Ct()*36},O.add(P),v.push(P)}}let u=wA();n.add(u.g);let m=new Te;n.add(m);let p=f_("sarabanji");p.g.scale.setScalar(1.55),m.add(p.g);let x=new ve(new $t(.25,.28,.34,10,1,!0),new ai({color:2051724,side:Nn}));x.position.set(0,.62,.02),x.scale.z=1.2,p.body.add(x);let T=[];for(let O=0;O<8;O++){let G=So({robe:O%2?2051724:12073515,belt:16774365,hair:2759188,scale:.72});G.g.position.set(O%2?1.15:-1.15,0,4.2+Math.floor(O/2)*1.5),m.add(G.g),T.push(G)}let b=[-.85,.85].map(O=>{let G=ci(m,.07,.07,6.4,15127194,O,.95,5.2,6);return G.rotation.x=Math.PI/2,G}),C=[0,1,2].map(O=>{let G=new Te;for(let P=0;P<5;P++){let Re=ci(G,.09,.09,4.2,9420618,-.4+P*.2,0,0,6);Re.rotation.x=Math.PI/2}return G.position.set([-1.7,1.7,0][O],.1,30+[0,0,1.4][O]),O===2&&(G.rotation.y=Math.PI/2),G.visible=!1,n.add(G),G}),N=new ve(new fu(3.2,32),new qt({color:9427199,transparent:!0,opacity:0}));N.rotation.x=-Math.PI/2,N.position.set(0,.22,30),n.add(N);let M=140,w=new du(new yo(.2,.3),new qt({side:Nn}),M);n.add(w),w.visible=!1,w.frustumCulled=!1;let k=[],Y=new Xe,ee=new Vt;for(let O=0;O<M;O++)k.push({x:Ct()*14-7,y:Ct()*14,z:Ct()*10-3,s:1+Ct()*2,r:Ct()*6}),w.setColorAt(O,Y.set([16767050,16735103,5951720,16777215,8048746][O%5]));let D=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,L={mode:"title",z:0,tz:0,yaw:0,tyaw:0,spot:null,jolt:0,party:0,t:0,parts:{pillars:4,ropes:4,roof:1,cloth:1,top:1},deco:{},mirai:[]},X={},J=new U(14,8,18),Z=new U(0,5,2),z=new U,$=new U,Q=1;function ce(O,G,P,Re){let le=Math.tan(Ky.degToRad(i.fov/2)),pe=Math.max(P/le,Re/(le*Q));$.set(...O),z.set(...G).normalize().multiplyScalar(pe).add($)}function q(){let O=L.z;if(L.mode==="title"||L.mode==="party")ce([0,5.4,O+2],[Math.sin(L.t*.15)*.35+.7,.22,1],12.5,5.6);else if(L.mode==="town"){let G={yasaka:[[12,2.4,8],[-1,.4,.35],4.6,4.6],kamo:[[18,1,30],[-.6,.8,1],7,8],machiya:[[-7,1.4,8.4],[1,.42,.3],3.2,3.2],kado:[[0,3,30],[.5,.7,1],9,8]}[L.spot];G?ce(...G):ce([2,0,24],[.35,1.7,1],20,15)}else L.mode==="build"?ce([0,3.6,O],[.75,.35,1],4.6,3.4):L.mode==="deco"?ce([0,7.1,O],[Math.sin(L.t*.4)*.5+.5,.1,1],7.6,3.4):L.mode==="pull"?ce([0,4.6,O+3],[1,.3,.85],6.4,6.2):L.mode==="turn"?ce([0,3,30],[.35,.95,1],6.6,5.2):L.mode==="mirai"&&ce([-1.2,4.6,O+3],[.8,.5,1],8,6.2)}function K(){let O=L.parts;u.pillars.forEach((pe,j)=>{pe.visible=j<O.pillars}),u.ropes.forEach((pe,j)=>{let be=j<O.ropes?1:O.ropeNow&&j===O.ropes?O.ropeNow:0;pe.visible=be>0,pe.children.forEach((Ae,R)=>{Ae.visible=R<Math.ceil(be*4)})}),u.upper.visible=O.pillars===4&&O.ropes===4,u.roofG.visible=u.clothG.visible=u.pole.visible=!!O.roof,u.lanterns.forEach(pe=>{pe.visible=!!O.roof});let G=L.deco,P=G.roofColor??2899563;u.roofMat.color.set(P);let Re=G.cloth||"nami";X[Re]||=EA(Re),u.clothMats.forEach(pe=>{pe.map!==X[Re]&&(pe.map=X[Re],pe.needsUpdate=!0)}),Object.entries(u.tops).forEach(([pe,j])=>{j.visible=pe===(G.top||"tsuki")});let le=L.mode==="mirai";h.visible=le,s.visible=!le,Object.entries(d).forEach(([pe,j])=>{j.visible=L.mirai.includes(pe)}),m.visible=!["build","town","deco"].includes(L.mode),C.forEach((pe,j)=>{pe.visible=L.mode==="turn"&&j<(L.bamboo||0)}),N.material.opacity=L.mode==="turn"?(L.water||0)*.6:0,n.background=new Xe(le?9426670:15902840),n.fog=new au(n.background,55,130),u.g.visible=m.visible||L.mode!=="town",L.mode==="town"&&(u.g.visible=L.spot==="kado")}function de(){let O=t.clientWidth,G=t.clientHeight;!O||!G||(e.setSize(O,G,!1),Q=O/G,i.aspect=Q,i.updateProjectionMatrix())}let Se=new ResizeObserver(de);Se.observe(t),de();let Me=0,De=performance.now();function Oe(O){if(Me=requestAnimationFrame(Oe),document.hidden||!t.clientWidth){De=O;return}let G=Math.min(.05,(O-De)/1e3);De=O,L.t+=G;let P=L.t,Re=1-Math.exp(-G*3.2),le=(L.tz-L.z)*(1-Math.exp(-G*2.4));L.z+=le,L.yaw+=(L.tyaw-L.yaw)*Re;let pe=Math.abs(le)>.006;u.g.position.z=L.mode==="town"?30:L.z,u.g.rotation.y=L.yaw,u.wheels.forEach(j=>{j.rotation.x+=le/.95}),L.jolt*=Math.exp(-G*2),u.sway.rotation.z=D?0:Math.sin(P*6)*.025*(L.jolt+(pe?.35:0)),u.clothMats.forEach((j,be)=>{let Ae=u.clothG.children[be];Ae.rotation.x=D?0:Math.sin(P*1.8+be)*.025}),u.lanterns.forEach((j,be)=>{j.position.x=-1.2+Math.floor(be/2)*.6+(D?0:Math.sin(P*2+be)*.03)}),u.players.forEach((j,be)=>{j.arms.forEach((Ae,R)=>{Ae.rotation.x=-.9+Math.sin(P*8+be*2+R)*.4})}),m.position.z=L.mode==="turn"?30:L.z,m.rotation.y=L.yaw,T.forEach((j,be)=>{j.g.position.y=pe?Math.abs(Math.sin(P*9+be))*.18:Math.sin(P*2+be)*.02,j.body.rotation.x=-L.jolt*.25,j.arms.forEach(Ae=>{Ae.rotation.x=-1.1})}),d_(p,P,pe),L.mode==="title"||L.mode==="party"?(p.g.position.set(3.4,0,3.6),p.g.rotation.y=.5):(p.g.position.set(L.mode==="mirai"?2.6:2.9,0,6),p.g.rotation.y=.3),L.party>0&&(p.g.position.y=Math.abs(Math.sin(P*6))*.5),_.forEach((j,be)=>{j.g.position.y=Math.abs(Math.sin(P*4+be))*.15,j.arms.forEach((Ae,R)=>{Ae.rotation.x=-2+Math.sin(P*4+be+R)*.5})}),y.forEach((j,be)=>{j.position.y=.4+Math.max(0,Math.sin(P*2+be))*1.3,j.rotation.z=Math.cos(P*2+be)*.5}),v.forEach(j=>{let be=j.userData;j.position.set(be.x+Math.sin(P*.5+be.p)*2,be.y+Math.sin(P+be.p)*.5,be.z+Math.cos(P*.5+be.p)*2),be.w.forEach((Ae,R)=>{Ae.rotation.z=(R?-1:1)*Math.sin(P*9+be.p)*.6})}),a.material=hi(5217220),f.position.y=.02+Math.sin(P)*.02,w.visible=L.party>0,L.party>0&&(L.party-=G,k.forEach((j,be)=>{j.y-=G*j.s*(D?.3:1),j.y<0&&(j.y+=14),ee.position.set(j.x+Math.sin(P+j.r)*.3,j.y,L.z+j.z+2),ee.rotation.set(P*j.s+j.r,j.r,P),ee.updateMatrix(),w.setMatrixAt(be,ee.matrix)}),w.instanceMatrix.needsUpdate=!0),q(),J.lerp(z,Re),Z.lerp($,Re),i.position.copy(J),i.lookAt(Z),e.render(n,i)}return K(),Me=requestAnimationFrame(Oe),{set(O){let G=O.mode&&O.mode!==L.mode;Object.assign(L,O),O.tz!==void 0&&(G||O.snap)&&(L.z=O.tz),O.tyaw!==void 0&&(G||O.snap)&&(L.yaw=O.tyaw),K()},jolt(){L.jolt=1},party(O=5){L.party=O},dispose(){cancelAnimationFrame(Me),Se.disconnect(),e.dispose()}}}var sn,Eo,v_,Mp=!1,y_=0,qi=0,xu="calm";function ka(){let t=window.AudioContext||window.webkitAudioContext;t&&(sn||(sn=new t,Eo=sn.createGain(),Eo.gain.value=Mp?0:1,Eo.connect(sn.destination)),sn.state==="suspended"&&sn.resume().catch(()=>{}),v_||(qi=sn.currentTime+.1,v_=setInterval(AA,60)))}function di(t,e,n,i="sine",r=.08,s){if(!sn)return;let o=sn.createOscillator(),a=sn.createGain();o.type=i,o.frequency.setValueAtTime(t,e),s&&o.frequency.exponentialRampToValueAtTime(s,e+n),a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(r,e+.01),a.gain.exponentialRampToValueAtTime(1e-4,e+n),o.connect(a),a.connect(Eo),o.start(e),o.stop(e+n+.02)}var xp=(t,e,n)=>{di(e?1760:1320,t,.22,"triangle",n),di(e?2637:1975,t,.12,"sine",n*.5)},TA=[587,0,659,784,0,880,784,659,587,0,523,587,0,0,440,0],bA=[523,659,698,784,988,1047,988,784,698,0,659,523,0,659,784,0];function AA(){if(sn)for(qi<sn.currentTime&&(qi=sn.currentTime+.05);qi<sn.currentTime+.25;){let t=y_%16;xu==="festival"?([0,3,4,8,11,12,14].includes(t)&&xp(qi,t%4!==0,.028),t%4===0&&di(110,qi,.18,"sine",.14,60)):t%8===0&&xp(qi,!1,.012);let e=(xu==="oki"?bA:TA)[t];e&&di(e,qi,.28,"sine",.026),y_++,qi+=xu==="festival"?.2:.3}}var Sp=t=>{xu=t},__=t=>{Mp=t,Eo&&(Eo.gain.value=t?0:1)};function xt(t){if(!sn||Mp)return;let e=sn.currentTime;if(t==="tap"&&di(520,e,.08,"triangle",.09),t==="good"&&[660,880,1175].forEach((n,i)=>di(n,e+i*.07,.18,"triangle",.1)),t==="miss"&&di(260,e,.2,"sine",.08,200),t==="wood"&&di(200,e,.12,"square",.07,120),t==="water")for(let n=0;n<5;n++)di(700+Math.random()*700,e+n*.03,.07,"sine",.04,300);t==="pull"&&(di(150,e,.4,"sawtooth",.06,90),xp(e,!0,.06)),t==="clear"&&[523,659,784,1047].forEach((n,i)=>di(n,e+i*.12,.4,"triangle",.11))}var cs=[{id:"sora",name:"{\u7A7A|\u305D\u3089}\u306E {\u65C5|\u305F\u3073}"},{id:"town",name:"{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306E {\u753A|\u307E\u3061}"},{id:"build",name:"{\u5C71\u927E|\u3084\u307E\u307B\u3053}\u3092 \u304F\u3080"},{id:"deco",name:"\u304B\u3056\u308B"},{id:"pull",name:"\u3064\u306A\u3092 \u3072\u304F"},{id:"turn",name:"{\u8FBB\u56DE|\u3064\u3058\u307E\u308F}\u3057"},{id:"mirai",name:"\u307F\u3089\u3044{\u927E|\u307B\u3053}"}],za=[{id:"kyoto",name:"{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306F\u304B\u305B"},{id:"kumu",name:"\u304F\u307F{\u540D\u4EBA|\u3081\u3044\u3058\u3093}"},{id:"kazaru",name:"\u304B\u3056\u308A{\u540D\u4EBA|\u3081\u3044\u3058\u3093}"},{id:"iki",name:"\u3044\u304D{\u5408|\u3042}\u308F\u305B"},{id:"tsuji",name:"{\u8FBB\u56DE|\u3064\u3058\u307E\u308F}\u3057"},{id:"mirai",name:"\u307F\u3089\u3044\u3092 \u3048\u3089\u3093\u3060"}],Ep=[{id:"yasaka",name:"{\u516B\u5742|\u3084\u3055\u304B}{\u795E\u793E|\u3058\u3093\u3058\u3083}",text:"{\u7947\u5712\u796D|\u304E\u304A\u3093\u307E\u3064\u308A}\u306F \u3053\u306E {\u795E\u793E|\u3058\u3093\u3058\u3083}\u306E \u304A{\u796D|\u307E\u3064}\u308A\u3060\u3088\u3002"},{id:"kamo",name:"\u304B\u3082{\u5DDD|\u304C\u308F}",text:"{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306E {\u753A|\u307E\u3061}\u3092 {\u6D41|\u306A\u304C}\u308C\u308B {\u5DDD|\u304B\u308F}\u3002\u307E\u308F\u308A\u306E {\u4E09|\u307F\u3063}\u3064\u306E {\u65B9\u89D2|\u307B\u3046\u304C\u304F}\u306F {\u5C71|\u3084\u307E}\u3060\u3088\u3002"},{id:"machiya",name:"{\u753A\u5BB6|\u307E\u3061\u3084}",text:"{\u6614|\u3080\u304B\u3057}\u306A\u304C\u3089\u306E {\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306E {\u5BB6|\u3044\u3048}\u3002{\u4ECA|\u3044\u307E}\u3082 {\u5927\u5207|\u305F\u3044\u305B\u3064}\u306B \u3055\u308C\u3066 \u3044\u308B\u3088\u3002"},{id:"kado",name:"{\u56DB\u6761|\u3057\u3058\u3087\u3046}\u306E {\u4EA4\u5DEE\u70B9|\u3053\u3046\u3055\u3066\u3093}",text:"{\u5927|\u304A\u304A}\u304D\u306A {\u927E|\u307B\u3053}\u304C \u3053\u3053\u3067 \u307E\u304C\u308B\u3002\u3053\u308C\u304C {\u8FBB\u56DE|\u3064\u3058\u307E\u308F}\u3057\uFF01"}],wp=[{id:"thanks",kyo:"\u304A\u304A\u304D\u306B",oki:"\u306B\u3075\u3047\u30FC\u3067\u30FC\u3073\u308B",mean:"\u3042\u308A\u304C\u3068\u3046"},{id:"welcome",kyo:"\u304A\u3044\u3067\u3084\u3059",oki:"\u3081\u3093\u305D\u30FC\u308C",mean:"\u3044\u3089\u3063\u3057\u3083\u3044"}],Ba=[{q:"{\u9996\u91CC|\u3057\u3085\u308A}\u3082 {\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u3082\u3001{\u6614|\u3080\u304B\u3057}\u306E {\u90FD|\u307F\u3084\u3053}\u3002",a:!0,why:"{\u9996\u91CC|\u3057\u3085\u308A}\u306F \u308A\u3085\u3046\u304D\u3085\u3046{\u738B\u56FD|\u304A\u3046\u3053\u304F}\u306E {\u90FD|\u307F\u3084\u3053}\u3002{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306F 1000{\u5E74|\u306D\u3093}\u3088\u308A {\u9577|\u306A\u304C}\u304F {\u65E5\u672C|\u306B\u307B\u3093}\u306E {\u4E2D\u5FC3|\u3061\u3085\u3046\u3057\u3093}\u3060\u3063\u305F\u3088\u3002"},{q:"{\u753A|\u307E\u3061}\u306E \u307E\u308F\u308A\u306F \u3069\u3061\u3089\u3082 {\u6D77|\u3046\u307F}\u3002",a:!1,why:"\u3061\u304C\u3046\u3088\u3002{\u6C96\u7E04|\u304A\u304D\u306A\u308F}\u306F {\u6D77|\u3046\u307F}\u306B \u304B\u3053\u307E\u308C\u305F {\u5CF6|\u3057\u307E}\u3002{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306E {\u753A|\u307E\u3061}\u306F {\u5C71|\u3084\u307E}\u306B \u304B\u3053\u307E\u308C\u3066 \u3044\u308B\u3088\u3002"},{q:"{\u753A|\u307E\u3061}\u306E \u307F\u3093\u306A\u3067 \u3055\u3055\u3048\u308B \u304A{\u796D|\u307E\u3064}\u308A\u304C \u3042\u308B\u3002",a:!0,why:"{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306B\u306F {\u5C71\u927E|\u3084\u307E\u307B\u3053}\u3002{\u90A3\u8987|\u306A\u306F}\u306E {\u5927|\u304A\u304A}\u3064\u306A{\u5F15|\u3072}\u304D\u306B\u306F {\u65D7\u982D|\u306F\u305F\u304C\u3057\u3089}\u304C \u3042\u308B\u3088\u3002"}],Mu={roof:[{id:"ai",name:"\u3053\u3093{\u8272|\u3044\u308D}",c:2899563},{id:"aka",name:"\u3057\u3085{\u8272|\u3044\u308D}",c:12073515},{id:"midori",name:"\u307F\u3069\u308A",c:3107663},{id:"kin",name:"{\u91D1\u8272|\u304D\u3093\u3044\u308D}",c:14263584,gold:!0}],cloth:[{id:"nami",name:"\u306A\u307F",icon:"\u{1F30A}"},{id:"hana",name:"{\u82B1|\u306F\u306A}",icon:"\u{1F33A}"},{id:"tori",name:"{\u9CE5|\u3068\u308A}",icon:"\u{1F54A}\uFE0F"}],top:[{id:"tsuki",name:"{\u6708|\u3064\u304D}",icon:"\u{1F319}"},{id:"taiyo",name:"{\u592A\u967D|\u305F\u3044\u3088\u3046}",icon:"\u2600\uFE0F"},{id:"hoshi",name:"{\u661F|\u307B\u3057}",icon:"\u2B50"}]},Su=[{id:"umi",name:"\u304D\u308C\u3044\u306A {\u6D77|\u3046\u307F}",icon:"\u{1F420}",act:"\u306F\u307E\u3079\u3067 \u3054\u307F\u3092 1\u3064 \u3072\u308D\u3046"},{id:"kotoba",name:"\u3057\u307E\u304F\u3068\u3045\u3070",icon:"\u{1F4AC}",act:"\u304A\u3046\u3061\u306E {\u4EBA|\u3072\u3068}\u306B \u3053\u3068\u3070\u3092 1\u3064 {\u805E|\u304D}\u304F"},{id:"matsuri",name:"{\u796D|\u307E\u3064}\u308A",icon:"\u{1F941}",act:"{\u5730|\u3061}\u3044\u304D\u306E {\u796D|\u307E\u3064}\u308A\u3092 {\u898B|\u307F}\u306B {\u884C|\u3044}\u304F"},{id:"mori",name:"{\u68EE|\u3082\u308A}\u3068 {\u6C34|\u307F\u305A}",icon:"\u{1F333}",act:"{\u6C34|\u307F\u305A}\u3092 {\u51FA|\u3060}\u3057\u3063\u3071\u306A\u3057\u306B \u3057\u306A\u3044"},{id:"yui",name:"\u3086\u3044\u307E\u30FC\u308B",icon:"\u{1F91D}",act:"\u3053\u307E\u3063\u3066 \u3044\u308B {\u4EBA|\u3072\u3068}\u306B {\u58F0|\u3053\u3048}\u3092 \u304B\u3051\u308B"},{id:"heiwa",name:"{\u5E73\u548C|\u3078\u3044\u308F}",icon:"\u{1F54A}\uFE0F",act:"{\u53CB|\u3068\u3082}\u3060\u3061\u306E {\u8A71|\u306F\u306A\u3057}\u3092 {\u6700\u5F8C|\u3055\u3044\u3054}\u307E\u3067 {\u805E|\u304D}\u304F"}],us=[{h:"{\u7947\u5712\u796D|\u304E\u304A\u3093\u307E\u3064\u308A}\u306E \u306F\u3058\u307E\u308A",t:"869{\u5E74|\u306D\u3093}\u3001{\u75C5\u6C17|\u3073\u3087\u3046\u304D}\u304C \u306F\u3084\u308A\u307E\u3057\u305F\u300266{\u672C|\u307D\u3093}\u306E \u307B\u3053\u3092 {\u7ACB|\u305F}\u3066\u3066 \u3044\u306E\u3063\u305F\u306E\u304C \u306F\u3058\u307E\u308A\u3068 {\u4F1D|\u3064\u305F}\u3048\u3089\u308C\u3066 \u3044\u307E\u3059\u3002"},{h:"{\u5927|\u304A\u304A}\u304D\u306A {\u927E|\u307B\u3053}",t:"{\u5C71\u927E|\u3084\u307E\u307B\u3053}\u306F {\u5168\u90E8|\u305C\u3093\u3076}\u3067 34\u3002\u3044\u3061\u3070\u3093 {\u5927|\u304A\u304A}\u304D\u306A {\u927E|\u307B\u3053}\u306F \u3084\u304F 12\u30C8\u30F3\u3001{\u9AD8|\u305F\u304B}\u3055\u306F \u3084\u304F 25\u30E1\u30FC\u30C8\u30EB\u300240\u301C50{\u4EBA|\u306B\u3093}\u3067 \u3064\u306A\u3092 \u3072\u304D\u307E\u3059\u3002\u304F\u304E\u3092 {\u4F7F|\u3064\u304B}\u308F\u305A\u306B\u3001\u306A\u308F\u3067 \u3057\u3070\u3063\u3066 \u304F\u307F\u307E\u3059\u3002"},{h:"{\u753A|\u307E\u3061}\u306E \u305F\u304B\u3089",t:"{\u5C71\u927E|\u3084\u307E\u307B\u3053}\u306F {\u7F8E|\u3046\u3064\u304F}\u3057\u3044 \u306C\u306E\u3067 \u304B\u3056\u3089\u308C\u300C{\u52D5|\u3046\u3054}\u304F {\u7F8E|\u3073}\u3058\u3085\u3064{\u9928|\u304B\u3093}\u300D\u3068 \u3088\u3070\u308C\u307E\u3059\u3002{\u5916\u56FD|\u304C\u3044\u3053\u304F}\u3067 {\u4F5C|\u3064\u304F}\u3089\u308C\u305F \u304A\u308A\u3082\u306E\u3082 \u3042\u308A\u307E\u3059\u3002{\u753A|\u307E\u3061}\u306E {\u4EBA|\u3072\u3068}\u305F\u3061\u304C {\u5B88|\u307E\u3082}\u308A \u3064\u3065\u3051\u3066 \u304D\u307E\u3057\u305F\u3002"}],x_=[["\u4EAC\u90FD\u89B3\u5149Navi\uFF08\u7947\u5712\u796D\uFF09","https://ja.kyoto.travel/event/major/gion/understand.php"],["\u4EAC\u90FD\u5E02\uFF08\u753A\u3068\u5730\u5F62\uFF09","https://www.city.kyoto.lg.jp/tokei/cmsfiles/contents/0000282/282924/01_r.pdf"],["nippon.com\uFF08\u4EAC\u90FD\uFF09","https://www.nippon.com/ja/japan-topics/g00993/"],["\u90A3\u8987\u5E02\uFF08\u5927\u7DB1\u633D\uFF09","https://www.city.naha.okinawa.jp/_res/projects/default_project/_page_/001/005/290/siryou20230927_2.pdf"],["ANA\uFF08\u9996\u91CC\u57CE\uFF09","https://www.ana.co.jp/ja/jp/japan-travel-planner/okinawa/0000005.html"],["HIS\uFF08\u3057\u307E\u304F\u3068\u3045\u3070\uFF09","https://article.his-j.com/kokunai/okinawa/post-5740/"],["JLect\uFF08\u3081\u3093\u305D\u30FC\u308C\uFF09","https://www.jlect.com/entry/51/mensooree/"],["FUN! JAPAN\uFF08\u4EAC\u3053\u3068\u3070\uFF09","https://www.fun-japan.jp/jp/articles/14126"],["\u3064\u306A\u3050Japan\uFF08\u4EAC\u3053\u3068\u3070\uFF09","https://www.tsunagujapan.com/ja/wow_01704/"]];var M_=t=>t.replace(/\{[^|}]+\|([^}]+)\}/g,"$1").replace(/ /g,"");var E_="mirai-yamahoko-v1",RA=()=>{try{return JSON.parse(localStorage.getItem(E_))||{}}catch{return{}}},S_=t=>{try{localStorage.setItem(E_,JSON.stringify(t))}catch{}};function ye({s:t,long:e,as:n="span",...i}){let r=(0,S.useRef)(null);return(0,S.useLayoutEffect)(()=>{let s=t.replace(/\{([^|}]+)\|([^}]+)\}/g,"\u200B$1\u300A$2\u300B");window.LabCore.renderRubyText(r.current,s,{budoux:!!e&&!!window.customElements?.get("budoux-ja")})},[t,e]),S.default.createElement(n,{ref:r,...i})}var je=({s:t,className:e="",children:n,...i})=>S.default.createElement("button",{type:"button",className:"gb "+e,...i},n,t&&S.default.createElement(ye,{s:t}));function w_(t){let e=window.speechSynthesis;if(!e)return;e.cancel();let n=new SpeechSynthesisUtterance(M_(t));n.lang="ja-JP",n.rate=.9,e.speak(n)}function PA({done:t}){let[e,n]=(0,S.useState)(0),i=(0,S.useRef)(null),r=(0,S.useRef)(!1),s=(0,S.useRef)(!1),o=[18,76],a=[76,22],l=[o[0]+(a[0]-o[0])*e,o[1]+(a[1]-o[1])*e],c=f=>{n(d=>{let g=Math.min(1,Math.max(d,f));return g>=.97&&!s.current&&(s.current=!0,xt("clear")),g>=.97?1:g})};return S.default.createElement("div",{className:"full sora"},S.default.createElement(ye,{as:"h2",s:"\u3072\u3053\u3046\u304D\u3067 {\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u3078\uFF01"}),S.default.createElement("div",{className:"map",ref:i,onPointerMove:f=>{if(!r.current)return;let d=i.current.getBoundingClientRect(),g=(f.clientX-d.left)/d.width*100,y=(f.clientY-d.top)/d.height*100,_=((g-o[0])*(a[0]-o[0])+(y-o[1])*(a[1]-o[1]))/((a[0]-o[0])**2+(a[1]-o[1])**2);c(_)},onPointerUp:()=>{r.current=!1},onPointerCancel:()=>{r.current=!1}},S.default.createElement("svg",{viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true"},S.default.createElement("path",{d:"M38 40 Q50 30 58 24 Q68 10 86 8 Q96 14 88 24 Q92 36 80 34 Q66 40 56 40 Q46 48 38 40Z",fill:"#8ac47a"}),S.default.createElement("path",{d:"M12 82 Q10 76 17 72 Q19 66 25 68 Q21 74 22 77 Q18 84 12 82Z",fill:"#8ac47a"}),S.default.createElement("path",{d:`M${o} L${a}`,stroke:"#fff",strokeWidth:".8",strokeDasharray:"2 2",fill:"none"})),S.default.createElement("span",{className:"note"},S.default.createElement(ye,{s:"\u304B\u3093\u305F\u3093\u306A {\u7D75|\u3048}\u306E {\u5730\u56F3|\u3061\u305A}"})),S.default.createElement("span",{className:"pin",style:{left:o[0]+"%",top:o[1]+7+"%"}},S.default.createElement(ye,{s:"{\u90A3\u8987|\u306A\u306F}\uFF08{\u6C96\u7E04|\u304A\u304D\u306A\u308F}\uFF09"})),S.default.createElement("span",{className:"pin",style:{left:a[0]+"%",top:a[1]+8+"%"}},S.default.createElement(ye,{s:"{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}"})),S.default.createElement("button",{type:"button",className:"plane","aria-label":"\u3072\u3053\u3046\u304D\u3092 \u3086\u3073\u3067 \u3046\u3054\u304B\u3059",style:{left:l[0]+"%",top:l[1]+"%"},onPointerDown:f=>{r.current=!0,i.current.setPointerCapture(f.pointerId)}},"\u2708\uFE0F")),S.default.createElement(ye,{as:"p",className:"say",s:e<1?"\u3072\u3053\u3046\u304D\u3092 \u3086\u3073\u3067 {\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u307E\u3067 \u306F\u3053\u307C\u3046":"\u3068\u3046\u3061\u3083\u304F\uFF01 {\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306F {\u6C96\u7E04|\u304A\u304D\u306A\u308F}\u3088\u308A {\u5317\u6771|\u307B\u304F\u3068\u3046}\u306B \u3042\u308B\u3088"}),e<1?S.default.createElement(je,{s:"\u3072\u3053\u3046\u304D\u3092 \u3059\u3059\u3081\u308B",onClick:()=>c(e+.34)}):S.default.createElement(je,{className:"primary",s:"{\u753A|\u307E\u3061}\u3092 \u3042\u308B\u304F",onClick:t}))}function LA({world:t,done:e}){let[n,i]=(0,S.useState)(0),[r,s]=(0,S.useState)([]),[o,a]=(0,S.useState)(null),[l,c]=(0,S.useState)([50,88]),[h,f]=(0,S.useState)([]),[d,g]=(0,S.useState)(0),[y,_]=(0,S.useState)(null),v={yasaka:[78,72],kamo:[76,24],machiya:[20,72],kado:[30,24]},u=p=>{xt("tap");let[x,T]=v[p.id];c([l[0],T]),setTimeout(()=>c([x,T]),260),a(p),s(b=>b.includes(p.id)?b:[...b,p.id]),t().set({spot:p.id})};if(n===0)return S.default.createElement(S.default.Fragment,null,S.default.createElement(ye,{as:"p",className:"say",s:o?o.text:"\u3054\u3070\u3093\u306E{\u76EE|\u3081}\u306E {\u753A|\u307E\u3061}\u3060\u3088\u3002{\u884C|\u3044}\u304D\u305F\u3044 \u3070\u3057\u3087\u3092 \u30BF\u30C3\u30D7\uFF01",long:!0}),S.default.createElement("div",{className:"grid"},Ep.map(p=>S.default.createElement("button",{type:"button",key:p.id,className:"spot"+(r.includes(p.id)?" on":""),style:{left:v[p.id][0]+"%",top:v[p.id][1]+"%"},onClick:()=>u(p)},S.default.createElement(ye,{s:p.name}),r.includes(p.id)?" \u2713":"")),S.default.createElement("span",{className:"walker",style:{left:l[0]+"%",top:l[1]+"%"},"aria-hidden":"true"},"\u{1F999}")),S.default.createElement("div",{className:"row"},S.default.createElement("span",{className:"count"},r.length," / 4"),r.length===4&&S.default.createElement(je,{className:"primary",s:"\u3053\u3068\u3070\u3092 \u3057\u3089\u3079\u308B",onClick:()=>{i(1),t().set({spot:null})}})));if(n===1)return S.default.createElement(S.default.Fragment,null,S.default.createElement(ye,{as:"p",className:"say",s:"\u304A\u306A\u3058 \u3044\u307F\u306E \u3053\u3068\u3070\u3092 \u304F\u3089\u3079\u3088\u3046\u3002\u30BF\u30C3\u30D7\u3057\u3066\u306D"}),wp.map(p=>S.default.createElement("button",{type:"button",key:p.id,className:"card word"+(h.includes(p.id)?" on":""),onClick:()=>{xt("good"),f(x=>x.includes(p.id)?x:[...x,p.id]),w_(h.includes(p.id)?p.oki:p.kyo)}},S.default.createElement("b",null,S.default.createElement(ye,{s:p.mean})),h.includes(p.id)?S.default.createElement("span",null,S.default.createElement(ye,{s:`{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u300C${p.kyo}\u300D`}),S.default.createElement("br",null),S.default.createElement(ye,{s:`{\u6C96\u7E04|\u304A\u304D\u306A\u308F}\u300C${p.oki}\u300D`})):S.default.createElement("span",null,"\uFF1F"))),S.default.createElement(ye,{as:"p",className:"small",s:"\u3061\u3044\u304D\u3084 {\u4EBA|\u3072\u3068}\u3067 \u3044\u3044{\u65B9|\u304B\u305F}\u306F \u3061\u304C\u3046\u3088"}),h.length===wp.length&&S.default.createElement(je,{className:"primary",s:"\u306B\u3066\u308B\uFF1F\u3061\u304C\u3046\uFF1F",onClick:()=>i(2)}));let m=Ba[d];return S.default.createElement(S.default.Fragment,null,S.default.createElement(ye,{as:"p",className:"count",s:`\u306B\u3066\u308B\uFF1F\u3061\u304C\u3046\uFF1F ${d+1} / ${Ba.length}`}),S.default.createElement(ye,{as:"p",className:"say big",s:m.q,long:!0}),y===null?S.default.createElement("div",{className:"row"},S.default.createElement(je,{s:"\u2B55 \u305D\u3046\u3060\u306D",onClick:()=>{_(!0),xt(m.a?"good":"miss")}}),S.default.createElement(je,{s:"\u274C \u3061\u304C\u3046\u306D",onClick:()=>{_(!1),xt(m.a?"miss":"good")}})):S.default.createElement(S.default.Fragment,null,S.default.createElement(ye,{as:"p",className:"say",s:(y===m.a?"\u305D\u306E\u3068\u304A\u308A\uFF01 ":"\u306A\u308B\u307B\u3069 \u30E1\u30E2\u3057\u3088\u3046\u3002")+m.why,long:!0}),S.default.createElement(je,{className:"primary",s:d<Ba.length-1?"\u3064\u304E\u3078":"{\u5C71\u927E|\u3084\u307E\u307B\u3053}\u3092 \u304F\u307F\u306B {\u884C|\u3044}\u304F",onClick:()=>{d<Ba.length-1?(g(d+1),_(null)):e()}})))}function IA({world:t,done:e}){let[n,i]=(0,S.useState)(0),[r,s]=(0,S.useState)(0),[o,a]=(0,S.useState)(0),[l,c]=(0,S.useState)(null),h=(0,S.useRef)(null),f=(0,S.useRef)(null),d=(0,S.useRef)(0),g=(0,S.useRef)(0);(0,S.useEffect)(()=>{t().set({parts:{pillars:n,ropes:r,ropeNow:o,roof:0}})},[n,r,o]);let y=()=>{xt("wood"),i(m=>Math.min(4,m+1))},_=m=>{if(!(g.current>=4)){if(m>=1){g.current++,d.current=0,f.current=null,a(0),s(g.current),xt("good");return}a(m)}},v=m=>{if(!m.buttons&&m.pointerType==="mouse")return;let p=m.currentTarget.getBoundingClientRect(),x=Math.atan2(m.clientY-p.top-p.height/2,m.clientX-p.left-p.width/2);if(f.current!==null){let T=x-f.current;T>Math.PI&&(T-=2*Math.PI),T<-Math.PI&&(T+=2*Math.PI),d.current+=T,_(Math.abs(d.current)/5.5)}f.current=x},u=m=>{if(!l)return;let p=h.current.getBoundingClientRect();m.clientX>p.left-30&&m.clientX<p.right+30&&m.clientY>p.top-30&&m.clientY<p.bottom+30&&y(),c(null)};return n<4?S.default.createElement(S.default.Fragment,null,S.default.createElement(ye,{as:"p",className:"say",s:"{\u6728|\u304D}\u306E \u306F\u3057\u3089\u3092 \u305A\u306B \u306F\u3053\u307C\u3046\uFF084{\u672C|\u307B\u3093}\uFF09"}),S.default.createElement("div",{className:"build-row"},S.default.createElement("div",{className:"plan",ref:h},[0,1,2,3].map(m=>S.default.createElement("span",{key:m,className:"slot s"+m+(m<n?" on":"")})),S.default.createElement("i",null,"\u2193 \u3053\u3053\u3078")),S.default.createElement("button",{type:"button",className:"wood","aria-label":"\u306F\u3057\u3089\u3092 \u306F\u3053\u3076",onPointerDown:m=>{m.currentTarget.setPointerCapture(m.pointerId),c([m.clientX,m.clientY,m.clientX,m.clientY])},onPointerMove:m=>l&&c(p=>[m.clientX,m.clientY,p[2],p[3]]),onPointerUp:m=>{l&&Math.hypot(m.clientX-l[2],m.clientY-l[3])<8?(y(),c(null)):u(m)},onPointerCancel:()=>c(null),onKeyDown:m=>{(m.key==="Enter"||m.key===" ")&&y()}},"\u{1FAB5}")),S.default.createElement(ye,{as:"p",className:"small",s:"\u306F\u3057\u3089\u3092 \u30BF\u30C3\u30D7\u3057\u3066\u3082 \u306F\u3053\u3079\u308B\u3088"}),l&&S.default.createElement("span",{className:"ghost",style:{left:l[0],top:l[1]}},"\u{1FAB5}")):r<4?S.default.createElement(S.default.Fragment,null,S.default.createElement(ye,{as:"p",className:"say",s:`\u304F\u304E\u306F {\u4F7F|\u3064\u304B}\u308F\u306A\u3044\u3088\u3002\u3086\u3073\u3067 \u304F\u308B\u304F\u308B \u307E\u3044\u3066 \u3057\u3070\u308D\u3046\uFF08${r+1} / 4\uFF09`,long:!0}),S.default.createElement("div",{className:"circle",onPointerDown:m=>{m.currentTarget.setPointerCapture(m.pointerId),f.current=null},onPointerMove:v,onPointerUp:()=>{f.current=null},style:{"--p":o},role:"button","aria-label":"\u307E\u308B\u304F \u306A\u305E\u308B"},S.default.createElement("span",null,"\u{1F300}")),S.default.createElement(je,{s:"\u30DC\u30BF\u30F3\u3067 \u307E\u304F",onClick:()=>_((o||0)+.34)})):S.default.createElement(S.default.Fragment,null,S.default.createElement(ye,{as:"p",className:"say big",s:"\u304F\u307F\u3042\u304C\u3063\u305F\uFF01 \u306A\u308F\u3067 \u3057\u3063\u304B\u308A \u3057\u3070\u308B\u3068\u3001\u3086\u308C\u3066\u3082 \u3053\u308F\u308C\u306B\u304F\u3044\u3093\u3060\u3002",long:!0}),S.default.createElement(je,{className:"primary",s:"\u304B\u3056\u308A\u3092 \u3064\u3051\u308B",onClick:e}))}function NA({world:t,pick:e,setPick:n,done:i}){let[r,s]=(0,S.useState)("roof"),o={roof:"\u3084\u306D",cloth:"\u304B\u3056\u308A{\u5E03|\u306C\u306E}",top:"\u3066\u3063\u307A\u3093"};(0,S.useEffect)(()=>{t().set({parts:{pillars:4,ropes:4,roof:1},deco:{roofColor:Mu.roof.find(l=>l.id===e.roof)?.c,cloth:e.cloth,top:e.top}})},[e]);let a=["roof","cloth","top"].filter(l=>e[l]).length;return S.default.createElement(S.default.Fragment,null,S.default.createElement(ye,{as:"p",className:"say",s:"\u3058\u3076\u3093\u306E {\u5C71\u927E|\u3084\u307E\u307B\u3053}\u3092 \u304B\u3056\u308D\u3046"}),S.default.createElement("div",{className:"row tabs"},Object.keys(o).map(l=>S.default.createElement(je,{key:l,className:r===l?"sel":"","aria-pressed":r===l,onClick:()=>s(l),s:o[l]+(e[l]?" \u2713":"")}))),S.default.createElement("div",{className:"row"},Mu[r].map(l=>S.default.createElement("button",{type:"button",key:l.id,className:"gb opt"+(e[r]===l.id?" sel":""),"aria-pressed":e[r]===l.id,onClick:()=>{xt("good"),n({...e,[r]:l.id});let c=["roof","cloth","top"].find(h=>h!==r&&!e[h]);c&&setTimeout(()=>s(c),500)}},l.c!==void 0?S.default.createElement("i",{style:{background:"#"+l.c.toString(16).padStart(6,"0")}}):S.default.createElement("em",null,l.icon),S.default.createElement(ye,{s:l.name})))),a===3?S.default.createElement(je,{className:"primary",s:"{\u753A|\u307E\u3061}\u3078 \u3072\u304D{\u51FA|\u3060}\u3059",onClick:i}):S.default.createElement("p",{className:"count"},a," / 3"))}var Ha=8;function DA({world:t,done:e}){let[n,i]=(0,S.useState)(0),[r,s]=(0,S.useState)(""),[o,a]=(0,S.useState)(!1),l=(0,S.useRef)(null),c=(0,S.useRef)(performance.now()),h=(0,S.useRef)(0),f=(0,S.useRef)(-1),d=(0,S.useRef)(null),g=(0,S.useRef)(0),y=o?2600:1900,_=()=>{let u=performance.now()-c.current;return{i:Math.floor(u/y),f:u%y/y}};(0,S.useEffect)(()=>{let u,m=-1,p=()=>{let{i:x,f:T}=_();l.current&&(l.current.style.transform=`scale(${1.6-.65*Math.min(1,T/.8)})`,l.current.parentElement.classList.toggle("now",T>.55)),T>.72&&x!==m&&(m=x,xt("tap")),u=requestAnimationFrame(p)};return u=requestAnimationFrame(p),()=>cancelAnimationFrame(u)},[y]);let v=()=>{if(g.current>=Ha)return;let{i:u,f:m}=_();f.current!==u&&(f.current=u,o||m>.52?(g.current++,i(g.current),h.current=0,s("\u305D\u308C\u3063\uFF01 {\u52D5|\u3046\u3054}\u3044\u305F\uFF01"),xt("pull"),t().set({tz:g.current*1.5}),t().jolt(),g.current>=Ha&&(t().party(4),xt("clear"))):(h.current++,xt("miss"),s("\u3059\u3053\u3057 \u306F\u3084\u3044\u3088\u3002\u308F\u3063\u304B\u304C {\u91CD|\u304B\u3055}\u306A\u3063\u305F\u3089\uFF01"),h.current>=3&&!o&&(a(!0),f.current=-1,c.current=performance.now(),s("\u30B5\u30E9\u30D0\u30F3\u30B8\u304C \u3066\u3064\u3060\u3046\u3088\u3002\u3044\u3064 \u3072\u3044\u3066\u3082 \u3060\u3044\u3058\u3087\u3046\u3076\uFF01"))))};return n>=Ha?S.default.createElement(S.default.Fragment,null,S.default.createElement(ye,{as:"p",className:"say big",s:"\u307F\u3093\u306A\u306E \u3044\u304D\u304C \u3042\u3063\u305F\uFF01"}),S.default.createElement(ye,{as:"p",className:"say",s:"{\u5927|\u304A\u304A}\u304D\u306A {\u927E|\u307B\u3053}\u306F \u3084\u304F 12\u30C8\u30F3\u3002{\u672C\u7269|\u307B\u3093\u3082\u306E}\u306F 40\u301C50{\u4EBA|\u306B\u3093}\u3067 \u3072\u304F\u3093\u3060\u3088\u3002\u3072\u3068\u308A\u3067\u306F {\u52D5|\u3046\u3054}\u304B\u305B\u306A\u3044\u306D\u3002",long:!0}),S.default.createElement(je,{className:"primary",s:"{\u4EA4\u5DEE\u70B9|\u3053\u3046\u3055\u3066\u3093}\u3078 \u3059\u3059\u3080",onClick:e})):S.default.createElement(S.default.Fragment,null,S.default.createElement(ye,{as:"p",className:"say",s:"\u308F\u3063\u304B\u304C {\u91CD|\u304B\u3055}\u306A\u3063\u305F\u3089\u3001\u3064\u306A\u3092 {\u4E0B|\u3057\u305F}\u3078 \u3072\u3053\u3046"}),S.default.createElement("div",{className:"meter","aria-label":`${n}/${Ha}`},S.default.createElement("i",{style:{width:n/Ha*100+"%"}})),S.default.createElement("div",{className:"pad",role:"button",tabIndex:0,"aria-label":"\u3064\u306A\u3092 \u4E0B\u3078 \u3072\u304F",onPointerDown:u=>{u.currentTarget.setPointerCapture(u.pointerId),d.current=u.clientY},onPointerUp:u=>{d.current!==null&&u.clientY-d.current>30?v():d.current!==null&&s("{\u6307|\u3086\u3073}\u3092 {\u4E0B|\u3057\u305F}\u3078 \u3059\u3079\u3089\u305B\u3066\u306D"),d.current=null},onKeyDown:u=>{u.key==="Enter"&&v()}},S.default.createElement("span",{className:"target"}),S.default.createElement("span",{className:"ring",ref:l}),S.default.createElement("em",null,"\u{1F447}")),S.default.createElement("div",{className:"row"},S.default.createElement(je,{s:"\u30DC\u30BF\u30F3\u3067 \u3072\u304F",onClick:v}),S.default.createElement(ye,{as:"p",className:"small grow",s:r||"\u307E\u3061\u304C\u3048\u3066\u3082 \u3060\u3044\u3058\u3087\u3046\u3076",long:!0})))}function UA({world:t,done:e}){let[n,i]=(0,S.useState)(0),[r,s]=(0,S.useState)(0),[o,a]=(0,S.useState)(0),[l,c]=(0,S.useState)(0),[h,f]=(0,S.useState)(0),d=(0,S.useRef)(null),g=(0,S.useRef)(null),y=(0,S.useRef)(null);(0,S.useEffect)(()=>{t().set({bamboo:r,water:o,tyaw:-l*Math.PI/6})},[r,o,l]),(0,S.useEffect)(()=>()=>clearInterval(y.current),[]);let _=()=>{r>=3||(xt("wood"),s(r+1),r+1>=3&&i(1))},v=x=>{xt("water"),a(T=>{let b=Math.min(1,T+x);return b>=1&&i(C=>C===1?2:C),b})},u=()=>{c(x=>{if(x>=3)return x;let T=x+1;return xt("pull"),t().jolt(),T===3&&(t().party(4),xt("clear")),T}),f(0)};if(l>=3)return S.default.createElement(S.default.Fragment,null,S.default.createElement(ye,{as:"p",className:"say big",s:"{\u8FBB\u56DE|\u3064\u3058\u307E\u308F}\u3057 {\u6210\u529F|\u305B\u3044\u3053\u3046}\uFF01 90{\u5EA6|\u3069} \u307E\u304C\u3063\u305F\uFF01"}),S.default.createElement(ye,{as:"p",className:"say",s:"{\u672C\u7269|\u307B\u3093\u3082\u306E}\u3082\u3001\u308F\u3063\u305F{\u7AF9|\u305F\u3051}\u3092 \u3057\u3044\u3066 {\u6C34|\u307F\u305A}\u3092 \u304B\u3051\u3001\u3059\u3079\u3089\u305B\u3066 {\u5411|\u3080}\u304D\u3092 \u304B\u3048\u308B\u3088\u3002",long:!0}),S.default.createElement(je,{className:"primary",s:"\u307F\u3089\u3044{\u927E|\u307B\u3053}\u3078",onClick:e}));if(n===0)return S.default.createElement(S.default.Fragment,null,S.default.createElement(ye,{as:"p",className:"say",s:"{\u5927|\u304A\u304A}\u304D\u306A {\u8ECA|\u304F\u308B\u307E}\u306F \u304D\u3085\u3046\u306B \u307E\u304C\u308C\u306A\u3044\u3002\u307E\u305A {\u7AF9|\u305F\u3051}\u3092 \u3057\u3053\u3046\uFF08\u4E0B\u3078 \u306A\u305E\u308B\uFF09",long:!0}),S.default.createElement("div",{className:"pad bamboo",role:"button","aria-label":"\u7AF9\u3092 \u3057\u304F",onPointerDown:x=>{x.currentTarget.setPointerCapture(x.pointerId),g.current=x.clientY},onPointerUp:x=>{g.current!==null&&x.clientY-g.current>30&&_(),g.current=null}},S.default.createElement("em",null,"\u{1F38B} \u{1F447}")),S.default.createElement(je,{s:`\u30DC\u30BF\u30F3\u3067 \u3057\u304F\uFF08${r} / 3\uFF09`,onClick:_}));if(n===1)return S.default.createElement(S.default.Fragment,null,S.default.createElement(ye,{as:"p",className:"say",s:"{\u7AF9|\u305F\u3051}\u306B {\u6C34|\u307F\u305A}\u3092 \u307E\u3053\u3046\u3002\u3086\u3073\u3067 \u3053\u3059\u3063\u3066\u306D"}),S.default.createElement("div",{className:"pad water",role:"button","aria-label":"\u6C34\u3092 \u307E\u304F",onPointerDown:x=>{x.currentTarget.setPointerCapture(x.pointerId),d.current=[x.clientX,x.clientY]},onPointerMove:x=>{if(!d.current)return;Math.hypot(x.clientX-d.current[0],x.clientY-d.current[1])>45&&(d.current=[x.clientX,x.clientY],v(.1))},onPointerUp:()=>{d.current=null},style:{"--p":o}},S.default.createElement("em",null,"\u{1F4A7}")),S.default.createElement(je,{s:"\u30DC\u30BF\u30F3\u3067 \u307E\u304F",onClick:()=>v(.34)}));let m=x=>{x.currentTarget.setPointerCapture(x.pointerId),g.current=x.clientX,clearInterval(y.current);let T=performance.now();y.current=setInterval(()=>{let b=Math.min(1,(performance.now()-T)/700);f(b),b>=1&&clearInterval(y.current)},50)},p=x=>{clearInterval(y.current),g.current!==null&&h>=1&&Math.abs(x.clientX-g.current)>40?u():f(0),g.current=null};return S.default.createElement(S.default.Fragment,null,S.default.createElement(ye,{as:"p",className:"say",s:h>=1?"\u3044\u307E\u3060\uFF01 {\u6A2A|\u3088\u3053}\u3078 \u3072\u3044\u3066\uFF01":`\u306A\u304C\u304A\u3057\u3057\u3066 \u529B\u3092 \u305F\u3081\u3066\u3001{\u6A2A|\u3088\u3053}\u3078 \u3072\u3053\u3046\uFF08${l} / 3\uFF09`,long:!0}),S.default.createElement("div",{className:"pad turn"+(h>=1?" now":""),role:"button","aria-label":"\u9577\u304A\u3057\u3057\u3066 \u6A2A\u3078 \u3072\u304F",style:{"--p":h},onPointerDown:m,onPointerUp:p,onPointerCancel:()=>{clearInterval(y.current),f(0)}},S.default.createElement("em",null,"\u{1F448} \u270A \u{1F449}")),S.default.createElement(je,{s:"\u30DC\u30BF\u30F3\u3067 \u307E\u308F\u3059",onClick:u}))}function OA({world:t,pick:e,setPick:n,act:i,setAct:r,done:s}){let[o,a]=(0,S.useState)(0),[l,c]=(0,S.useState)(0);(0,S.useEffect)(()=>{t().set({mirai:[...e],tz:o===0?0:20})},[e,o]);let h=d=>{xt("tap"),n(e.includes(d)?e.filter(g=>g!==d):e.length<3?[...e,d]:e)};if(o===0)return S.default.createElement(S.default.Fragment,null,S.default.createElement(ye,{as:"p",className:"say",s:"{\u6C96\u7E04|\u304A\u304D\u306A\u308F}\u306E \u307F\u3089\u3044\u306B \u306E\u3053\u3057\u305F\u3044 \u305F\u304B\u3089\u3092 3\u3064 \u3048\u3089\u307C\u3046",long:!0}),S.default.createElement("div",{className:"choices"},Su.map(d=>S.default.createElement("button",{type:"button",key:d.id,"aria-pressed":e.includes(d.id),className:"gb opt"+(e.includes(d.id)?" sel":""),onClick:()=>h(d.id)},S.default.createElement("em",null,d.icon),S.default.createElement(ye,{s:d.name})))),e.length===3?S.default.createElement(je,{className:"primary",s:"\u307F\u3089\u3044{\u927E|\u307B\u3053}\u3092 \u3059\u3059\u3081\u308B",onClick:()=>{a(1),r([]),t().party(5),xt("clear")}}):S.default.createElement("p",{className:"count"},e.length," / 3"));if(o===1)return S.default.createElement(S.default.Fragment,null,S.default.createElement(ye,{as:"p",className:"say big",s:"{\u927E|\u307B\u3053}\u304C \u3059\u3059\u3080\u3068\u3001{\u753A|\u307E\u3061}\u304C \u304B\u308F\u3063\u305F\uFF01"}),S.default.createElement(ye,{as:"p",className:"say",s:"{\u90A3\u8987|\u306A\u306F}\u306E {\u5927|\u304A\u304A}\u3064\u306A{\u5F15|\u3072}\u304D\u3067\u3082\u3001{\u65D7\u982D|\u306F\u305F\u304C\u3057\u3089}\u3092 \u3082\u3063\u3066 {\u753A|\u307E\u3061}\u3092 \u306D\u308A{\u6B69|\u3042\u308B}\u304F\u3088\u3002\u3069\u308C\u3092 \u3048\u3089\u3093\u3067\u3082 \u3059\u3066\u304D\u306A \u307F\u3089\u3044\u3060\u306D\u3002",long:!0}),S.default.createElement(je,{className:"primary",s:"{\u4ECA\u65E5|\u304D\u3087\u3046}\u304B\u3089 \u3067\u304D\u308B\u3053\u3068\u3092 \u3048\u3089\u3076",onClick:()=>a(2)}));let f=Su.filter(d=>e.includes(d.id));return S.default.createElement(S.default.Fragment,null,S.default.createElement(ye,{as:"p",className:"say",s:"{\u4ECA\u65E5|\u304D\u3087\u3046}\u304B\u3089 \u3067\u304D\u308B\u3053\u3068\u3092 1\u3064 \u3048\u3089\u307C\u3046\u3002\u307B\u304B\u306E \u3053\u3068\u3067\u3082 \u3044\u3044\u3088",long:!0}),f.map(d=>S.default.createElement("button",{type:"button",key:d.id,className:"gb wide"+(i[0]===d.act?" sel":""),"aria-pressed":i[0]===d.act,onClick:()=>{xt("good"),r([d.act])}},S.default.createElement("em",null,d.icon),S.default.createElement(ye,{s:d.act}))),i.length>0&&S.default.createElement(je,{className:"primary",s:"\u30AB\u30FC\u30C9\u3092 {\u898B|\u307F}\u308B",onClick:s}))}function T_({className:t,reset:e,children:n}){let i=(0,S.useRef)(null),[r,s]=(0,S.useState)(!1),o=()=>{let a=i.current;a&&s(a.scrollHeight-a.scrollTop-a.clientHeight>3)};return(0,S.useEffect)(()=>{i.current.scrollTop=0},[e]),(0,S.useEffect)(()=>{o();let a=setTimeout(o,350);return window.addEventListener("resize",o),()=>{clearTimeout(a),window.removeEventListener("resize",o)}}),S.default.createElement(S.default.Fragment,null,S.default.createElement("div",{className:t,ref:i,onScroll:o,"data-reading-scroll":!0},n),r&&S.default.createElement("button",{type:"button",className:"more",onClick:()=>i.current.scrollBy({top:i.current.clientHeight*.7,behavior:"smooth"})},"\u25BC \u3064\u3065\u304D"))}function wo({title:t,children:e,nav:n}){return S.default.createElement("div",{className:"reading"},S.default.createElement(T_,{className:"scroll",reset:t},S.default.createElement("article",null,S.default.createElement(ye,{as:"h2",s:t}),e)),S.default.createElement("nav",null,n))}function Tp(){let t=(0,S.useRef)(null),e=(0,S.useRef)(null),n=()=>e.current,i=(0,S.useRef)(RA()),[r,s]=(0,S.useState)("title"),[o,a]=(0,S.useState)(0),[l,c]=(0,S.useState)(0),[h,f]=(0,S.useState)(i.current.stamps||[]),[d,g]=(0,S.useState)(i.current.deco||{}),[y,_]=(0,S.useState)(i.current.mirai||[]),[v,u]=(0,S.useState)([]),[m,p]=(0,S.useState)(!!i.current.muted),[x,T]=(0,S.useState)(!1),[b,C]=(0,S.useState)(0);(0,S.useEffect)(()=>(e.current=g_(t.current),window.__world=e.current,()=>e.current.dispose()),[]),(0,S.useEffect)(()=>{__(m)},[m]),(0,S.useEffect)(()=>{S_({...i.current,stamps:h,deco:d,mirai:y,muted:m})},[h,d,y,m]),(0,S.useEffect)(()=>()=>window.speechSynthesis?.cancel(),[r]);let N={roofColor:Mu.roof.find(z=>z.id===d.roof)?.c,cloth:d.cloth,top:d.top},M={pillars:4,ropes:4,roof:1},w=z=>{ka(),window.speechSynthesis?.cancel();let $=cs[z].id;Sp($==="mirai"?"oki":$==="pull"||$==="turn"?"festival":"calm");let Q={party:0,spot:null,bamboo:0,water:0,tyaw:0,snap:!0,deco:N,parts:M,mirai:y},ce={sora:{mode:"town",tz:0},town:{mode:"town",tz:0},build:{mode:"build",tz:0,parts:{pillars:0,ropes:0,roof:0}},deco:{mode:"deco",tz:0},pull:{mode:"pull",tz:0},turn:{mode:"turn",tz:30},mirai:{mode:"mirai",tz:0,mirai:[]}}[$];n().set({...Q,...ce}),$==="mirai"&&(_([]),u([])),i.current.at=z,S_({...i.current,stamps:h,deco:d,mirai:y,muted:m}),a(z),c(q=>q+1),s("play")},k=z=>f($=>$.includes(z)?$:[...$,z]),Y=()=>{let z=cs[o].id,$={town:"kyoto",build:"kumu",deco:"kazaru",pull:"iki",turn:"tsuji",mirai:"mirai"}[z];$&&k($),o<cs.length-1?(xt("clear"),w(o+1)):(xt("clear"),s("result"),n().set({mode:"mirai",tz:20,mirai:y,deco:N,parts:M}),new Set([...h,"mirai"]).size===za.length?n().party(12):n().party(3))},ee=()=>{window.speechSynthesis?.cancel(),Sp("calm"),n().set({mode:"title",tz:0,tyaw:0,party:0,spot:null,deco:N,parts:M,snap:!0}),s("title")},D=z=>{ka(),xt("tap"),s(z),C(0)},L=()=>w_([...document.querySelectorAll(".sheet .say, .reading article p, .full h2, .full .say")].map(z=>{let $=z.cloneNode(!0);return $.querySelectorAll("ruby").forEach(Q=>Q.replaceWith(Q.querySelector("rt").textContent)),$.textContent.replace(/\u200b/g,"").replace(/ /g,"")}).join("\u3002")),X=cs[o].id,J=S.default.createElement("button",{type:"button",className:"ico","aria-label":"\u30BF\u30A4\u30C8\u30EB\u753B\u9762\u306B\u3082\u3069\u308B",onClick:ee},"\u{1F3E0}"),Z=S.default.createElement("a",{className:"gb link",href:"../"},S.default.createElement(ye,{s:"\u30E9\u30DC \u3044\u3061\u3089\u3093"}));return S.default.createElement("div",{className:"app "+r+" "+(r==="play"?X:"")},S.default.createElement("canvas",{ref:t,className:"stage","aria-label":"3D\u306E {\u5C71\u927E|\u3084\u307E\u307B\u3053}"}),r!=="title"&&S.default.createElement("header",{inert:x?"":void 0},J,S.default.createElement("span",{className:"step"},r==="play"?S.default.createElement(ye,{s:`${o+1}/7 ${cs[o].name}`}):null),S.default.createElement("button",{type:"button",className:"ico","aria-label":"\u3088\u307F\u3042\u3052",onClick:L},"\u{1F5E3}\uFE0F"),S.default.createElement("button",{type:"button",className:"ico","aria-label":m?"\u97F3\u3092 \u51FA\u3059":"\u97F3\u3092 \u6B62\u3081\u308B","aria-pressed":m,onClick:()=>{ka(),p(!m)}},m?"\u{1F507}":"\u{1F50A}")),r==="title"&&S.default.createElement("div",{className:"title"},S.default.createElement("div",{className:"head"},S.default.createElement(ye,{as:"p",className:"eyebrow",s:"\u30A2\u30EB\u30D1\u30AB\u3059\u304F\u301C\u308B\u30E9\u30DC"}),S.default.createElement(ye,{as:"h1",s:"\u3072\u3051\uFF01\u307F\u3089\u3044\u306E \u3084\u307E\u307B\u3053"}),S.default.createElement(ye,{as:"p",s:"{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306E {\u7947\u5712\u796D|\u304E\u304A\u3093\u307E\u3064\u308A}\u304B\u3089\u3001{\u6C96\u7E04|\u304A\u304D\u306A\u308F}\u306E \u307F\u3089\u3044\u3078"})),S.default.createElement("div",{className:"menu"},S.default.createElement(je,{className:"primary",s:"\u306F\u3058\u3081\u308B",onClick:()=>D("intro")}),S.default.createElement("div",{className:"row"},i.current.at>0&&S.default.createElement(je,{s:"\u3064\u3065\u304D\u304B\u3089",onClick:()=>w(i.current.at)}),S.default.createElement(je,{s:"{\u5834\u9762|\u3070\u3081\u3093}\u3092 \u3048\u3089\u3076",onClick:()=>D("select")})),S.default.createElement("div",{className:"row"},S.default.createElement(je,{s:"\u{1F46A} \u304A\u3068\u306A\u306E{\u65B9|\u304B\u305F}\u3078",onClick:()=>D("adult")}),Z,S.default.createElement("button",{type:"button",className:"ico","aria-label":m?"\u97F3\u3092 \u51FA\u3059":"\u97F3\u3092 \u6B62\u3081\u308B","aria-pressed":m,onClick:()=>{ka(),p(!m)}},m?"\u{1F507}":"\u{1F50A}")))),r==="intro"&&S.default.createElement(wo,{title:"\u3053\u306E\u30B2\u30FC\u30E0\u306E \u304A{\u8A71|\u306F\u306A\u3057}",nav:S.default.createElement(S.default.Fragment,null,S.default.createElement(je,{s:"\u25C0 \u3082\u3069\u308B",onClick:ee}),S.default.createElement(je,{className:"primary",s:"\u306F\u3058\u3081\u308B \u25B6",onClick:()=>w(0)}))},S.default.createElement(ye,{as:"p",className:"ask",s:"{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306E {\u5927|\u304A\u304A}\u304D\u306A {\u5C71\u927E|\u3084\u307E\u307B\u3053}\u3001\u3072\u3068\u308A\u3067 {\u52D5|\u3046\u3054}\u304B\u305B\u308B\u304B\u306A\uFF1F",long:!0}),S.default.createElement("ol",null,S.default.createElement("li",null,S.default.createElement(ye,{s:"{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u3078 {\u884C|\u3044}\u3063\u3066 {\u753A|\u307E\u3061}\u3092 \u3057\u3089\u3079\u308B"})),S.default.createElement("li",null,S.default.createElement(ye,{s:"{\u5C71\u927E|\u3084\u307E\u307B\u3053}\u3092 \u304F\u3093\u3067\u3001\u304B\u3056\u3063\u3066\u3001\u307F\u3093\u306A\u3067 \u3072\u304F"})),S.default.createElement("li",null,S.default.createElement(ye,{s:"{\u6C96\u7E04|\u304A\u304D\u306A\u308F}\u306E \u307F\u3089\u3044\u306E {\u927E|\u307B\u3053}\u3092 \u3064\u304F\u308B"}))),S.default.createElement(ye,{as:"p",s:"\u307E\u3061\u304C\u3048\u3066\u3082 \u3060\u3044\u3058\u3087\u3046\u3076\u3002{\u4F55\u56DE|\u306A\u3093\u304B\u3044}\u3067\u3082 \u3067\u304D\u308B\u3088\u3002",long:!0})),r==="adult"&&S.default.createElement(wo,{title:"\u{1F46A} \u304A\u3068\u306A\u306E{\u65B9|\u304B\u305F}\u3078",nav:S.default.createElement(je,{className:"primary span",s:"\u25C0 \u3082\u3069\u308B",onClick:ee})},S.default.createElement(ye,{as:"p",s:"{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306E {\u7947\u5712\u796D|\u304E\u304A\u3093\u307E\u3064\u308A}\u306E {\u5C71\u927E|\u3084\u307E\u307B\u3053}\u3092 {\u984C\u6750|\u3060\u3044\u3056\u3044}\u306B\u3001{\u529B|\u3061\u304B\u3089}\u3092 {\u5408|\u3042}\u308F\u305B\u308B\u3053\u3068\u3068\u3001{\u753A|\u307E\u3061}\u306E {\u6587\u5316|\u3076\u3093\u304B}\u3092 \u3046\u3051\u3064\u3050\u3053\u3068\u3092 {\u4F53\u9A13|\u305F\u3044\u3051\u3093}\u3059\u308B \u30B2\u30FC\u30E0\u3067\u3059\u3002",long:!0}),S.default.createElement(ye,{as:"p",s:"{\u5F8C\u534A|\u3053\u3046\u306F\u3093}\u3067\u306F\u3001{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u3068 {\u6C96\u7E04|\u304A\u304D\u306A\u308F}\u306E \u306B\u3066\u3044\u308B \u3068\u3053\u308D\u30FB\u3061\u304C\u3046 \u3068\u3053\u308D\u3092 \u3082\u3068\u306B\u3001{\u6C96\u7E04|\u304A\u304D\u306A\u308F}\u306E {\u672A\u6765|\u307F\u3089\u3044}\u306B \u306E\u3053\u3057\u305F\u3044 \u3082\u306E\u3092 \u3048\u3089\u3073\u307E\u3059\u3002{\u6B63\u89E3|\u305B\u3044\u304B\u3044}\u306F \u3042\u308A\u307E\u305B\u3093\u3002",long:!0}),S.default.createElement(ye,{as:"p",s:"\u3042\u305D\u3093\u3060 \u3042\u3068\u306B\u300C\u3069\u308C\u3092 \u306E\u3053\u3057\u305F\u3044\uFF1F \u3069\u3046\u3057\u3066\uFF1F\u300D\u3068 {\u805E|\u304D}\u3044\u3066 \u307F\u3066\u304F\u3060\u3055\u3044\u3002",long:!0}),S.default.createElement(ye,{as:"p",s:"\u30B2\u30FC\u30E0\u306E {\u4E2D|\u306A\u304B}\u306E {\u5F62|\u304B\u305F\u3061}\u30FB{\u97F3|\u304A\u3068}\u30FB{\u52D5|\u3046\u3054}\u304B\u3057{\u65B9|\u304B\u305F}\u306F\u3001\u308F\u304B\u308A\u3084\u3059\u304F \u304B\u3093\u305F\u3093\u306B \u3057\u305F \u3082\u306E\u3067\u3059\u3002{\u672C\u7269|\u307B\u3093\u3082\u306E}\u306E {\u796D|\u307E\u3064}\u308A\u3068\u306F \u3061\u304C\u3044\u307E\u3059\u3002{\u8A18\u9332|\u304D\u308D\u304F}\u306F \u3053\u306E \u30B9\u30DE\u30DB\u306A\u3069\u306E {\u4E2D|\u306A\u304B}\u3060\u3051\u306B \u306E\u3053\u308A\u307E\u3059\u3002",long:!0})),r==="select"&&S.default.createElement(wo,{title:"{\u5834\u9762|\u3070\u3081\u3093}\u3092 \u3048\u3089\u3076",nav:S.default.createElement(je,{className:"primary span",s:"\u25C0 \u3082\u3069\u308B",onClick:ee})},S.default.createElement("div",{className:"list"},cs.map((z,$)=>S.default.createElement(je,{key:z.id,s:`${$+1}\u3000${z.name}`,onClick:()=>w($)})))),r==="play"&&(X==="sora"?S.default.createElement(PA,{key:l,done:Y}):S.default.createElement("section",{className:"sheet "+X,key:l,inert:x?"":void 0},X==="town"&&S.default.createElement(S.default.Fragment,null,S.default.createElement(LA,{world:n,done:Y})),X==="build"&&S.default.createElement(IA,{world:n,done:Y}),X==="deco"&&S.default.createElement(NA,{world:n,pick:d,setPick:g,done:Y}),X==="pull"&&S.default.createElement(DA,{world:n,done:Y}),X==="turn"&&S.default.createElement(UA,{world:n,done:Y}),X==="mirai"&&S.default.createElement(OA,{world:n,pick:y,setPick:_,act:v,setAct:u,done:Y}))),r==="play"&&X==="town"&&S.default.createElement("button",{type:"button",className:"zbtn",inert:x?"":void 0,onClick:()=>T(!0)},S.default.createElement(ye,{s:"\u{1F4D8} \u305A\u304B\u3093"})),r==="result"&&S.default.createElement(wo,{title:"\u308F\u305F\u3057\u306E \u307F\u3089\u3044{\u927E|\u307B\u3053}",nav:S.default.createElement(S.default.Fragment,null,S.default.createElement(je,{s:"\u25C0 \u3082\u3069\u308B",onClick:()=>w(6)}),S.default.createElement(je,{className:"primary",s:"{\u672C\u5F53|\u307B\u3093\u3068\u3046}\u306E \u304A{\u8A71|\u306F\u306A\u3057} \u25B6",onClick:()=>D("story")}))},S.default.createElement("div",{className:"mycard"},Su.filter(z=>y.includes(z.id)).map(z=>S.default.createElement("p",{key:z.id},S.default.createElement("em",null,z.icon)," ",S.default.createElement(ye,{s:z.name}))),v[0]&&S.default.createElement(ye,{as:"p",s:"{\u4ECA\u65E5|\u304D\u3087\u3046}\u304B\u3089\uFF1A"+v[0],long:!0})),S.default.createElement(ye,{as:"h3",s:`\u30B9\u30BF\u30F3\u30D7 ${h.length} / ${za.length}`}),S.default.createElement("ul",{className:"stamps"},za.map(z=>S.default.createElement("li",{key:z.id,className:h.includes(z.id)?"on":""},S.default.createElement("b",null,h.includes(z.id)?"\u{1F3EE}":"\u30FB"),S.default.createElement(ye,{s:z.name})))),h.length===za.length&&S.default.createElement(ye,{as:"p",className:"ask",s:"\u305C\u3093\u3076 \u305D\u308D\u3063\u305F\uFF01 {\u82B1\u706B|\u306F\u306A\u3073}\u306E \u304B\u308F\u308A\u306B {\u7D19|\u304B\u307F}\u3075\u3076\u304D\u3067 \u304A\u3044\u308F\u3044\uFF01",long:!0})),r==="story"&&S.default.createElement(wo,{key:b,title:us[b].h,nav:S.default.createElement(S.default.Fragment,null,S.default.createElement(je,{s:"\u25C0 \u3082\u3069\u308B",onClick:()=>b?C(b-1):s("result")}),S.default.createElement(je,{className:"primary",s:b<us.length-1?"\u3064\u304E\u3078 \u25B6":"{\u51FA|\u3067}\u3069\u3053\u308D \u25B6",onClick:()=>b<us.length-1?C(b+1):s("sources")}))},S.default.createElement(ye,{as:"p",s:us[b].t,long:!0}),S.default.createElement("p",{className:"page"},b+1," / ",us.length)),r==="sources"&&S.default.createElement(wo,{title:"{\u51FA\u5178|\u3057\u3085\u3063\u3066\u3093}\u3068 {\u53C2\u8003|\u3055\u3093\u3053\u3046} {\u8CC7\u6599|\u3057\u308A\u3087\u3046}",nav:S.default.createElement("div",{className:"grid4"},S.default.createElement(je,{s:"\u25C0 \u3082\u3069\u308B",onClick:()=>{s("story"),C(us.length-1)}}),S.default.createElement("button",{type:"button",className:"gb","aria-label":"\u30BF\u30A4\u30C8\u30EB\u753B\u9762\u306B\u3082\u3069\u308B",onClick:ee},"\u{1F3E0} \u30DB\u30FC\u30E0"),S.default.createElement(je,{className:"primary",s:"\u3082\u3046{\u4E00\u5EA6|\u3044\u3061\u3069}",onClick:()=>w(0)}),Z)},S.default.createElement("ul",{className:"src"},x_.map(([z,$])=>S.default.createElement("li",{key:$},S.default.createElement("a",{href:$,target:"_blank",rel:"noopener noreferrer"},z)))),S.default.createElement(ye,{as:"p",className:"small",s:"{\u97F3|\u304A\u3068}\u30FB{\u7D75|\u3048}\u30FB3D\u306E {\u5F62|\u304B\u305F\u3061}\u306F\u3001\u3053\u306E \u30B2\u30FC\u30E0\u306E \u305F\u3081\u306B {\u4F5C|\u3064\u304F}\u3063\u305F \u3082\u306E\u3067\u3059\u3002",long:!0})),x&&S.default.createElement("div",{className:"modal",role:"dialog","aria-modal":"true","aria-label":"\u4EAC\u90FD\u305A\u304B\u3093"},S.default.createElement("div",null,S.default.createElement(ye,{as:"h2",s:"{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u305A\u304B\u3093"}),S.default.createElement(T_,{className:"scroll"},Ep.map(z=>S.default.createElement("div",{key:z.id},S.default.createElement(ye,{as:"h3",s:z.name}),S.default.createElement(ye,{as:"p",s:z.text,long:!0}))),S.default.createElement(ye,{as:"p",s:"{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306E {\u753A|\u307E\u3061}\u306F\u3001{\u6614|\u3080\u304B\u3057}\u306E {\u90FD|\u307F\u3084\u3053}\u300C{\u5E73\u5B89\u4EAC|\u3078\u3044\u3042\u3093\u304D\u3087\u3046}\u300D\u304B\u3089 \u3064\u3065\u3044\u3066 \u3044\u308B\u3088\u3002794{\u5E74|\u306D\u3093}\u306B \u3067\u304D\u307E\u3057\u305F\u3002",long:!0})),S.default.createElement(je,{className:"primary",s:"\u3068\u3058\u308B",onClick:()=>T(!1)}))))}var b_=()=>{window.LabCore.init(),(0,C_.createRoot)(document.getElementById("game-root")).render(A_.default.createElement(Tp,null))};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",b_):b_();})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
