(()=>{var U_=Object.create;var Dp=Object.defineProperty;var O_=Object.getOwnPropertyDescriptor;var k_=Object.getOwnPropertyNames;var F_=Object.getPrototypeOf,z_=Object.prototype.hasOwnProperty;var Dr=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}};var B_=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of k_(e))!z_.call(t,r)&&r!==n&&Dp(t,r,{get:()=>e[r],enumerable:!(i=O_(e,r))||i.enumerable});return t};var Pu=(t,e,n)=>(n=t!=null?U_(F_(t)):{},B_(e||!t||!t.__esModule?Dp(n,"default",{value:t,enumerable:!0}):n,t));var Yp=Dr($e=>{"use strict";var Ao=Symbol.for("react.element"),H_=Symbol.for("react.portal"),V_=Symbol.for("react.fragment"),G_=Symbol.for("react.strict_mode"),W_=Symbol.for("react.profiler"),X_=Symbol.for("react.provider"),Y_=Symbol.for("react.context"),q_=Symbol.for("react.forward_ref"),$_=Symbol.for("react.suspense"),Z_=Symbol.for("react.memo"),j_=Symbol.for("react.lazy"),Up=Symbol.iterator;function J_(t){return t===null||typeof t!="object"?null:(t=Up&&t[Up]||t["@@iterator"],typeof t=="function"?t:null)}var Fp={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},zp=Object.assign,Bp={};function ps(t,e,n){this.props=t,this.context=e,this.refs=Bp,this.updater=n||Fp}ps.prototype.isReactComponent={};ps.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};ps.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Hp(){}Hp.prototype=ps.prototype;function Iu(t,e,n){this.props=t,this.context=e,this.refs=Bp,this.updater=n||Fp}var Nu=Iu.prototype=new Hp;Nu.constructor=Iu;zp(Nu,ps.prototype);Nu.isPureReactComponent=!0;var Op=Array.isArray,Vp=Object.prototype.hasOwnProperty,Du={current:null},Gp={key:!0,ref:!0,__self:!0,__source:!0};function Wp(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Vp.call(e,i)&&!Gp.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Ao,type:t,key:s,ref:o,props:r,_owner:Du.current}}function K_(t,e){return{$$typeof:Ao,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Uu(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ao}function Q_(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var kp=/\/+/g;function Lu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Q_(""+t.key):e.toString(36)}function Ya(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Ao:case H_:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+Lu(o,0):i,Op(r)?(n="",t!=null&&(n=t.replace(kp,"$&/")+"/"),Ya(r,e,n,"",function(c){return c})):r!=null&&(Uu(r)&&(r=K_(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(kp,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Op(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+Lu(s,a);o+=Ya(s,e,n,l,r)}else if(l=J_(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+Lu(s,a++),o+=Ya(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Xa(t,e,n){if(t==null)return t;var i=[],r=0;return Ya(t,i,"","",function(s){return e.call(n,s,r++)}),i}function ex(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var ln={current:null},qa={transition:null},tx={ReactCurrentDispatcher:ln,ReactCurrentBatchConfig:qa,ReactCurrentOwner:Du};function Xp(){throw Error("act(...) is not supported in production builds of React.")}$e.Children={map:Xa,forEach:function(t,e,n){Xa(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Xa(t,function(){e++}),e},toArray:function(t){return Xa(t,function(e){return e})||[]},only:function(t){if(!Uu(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};$e.Component=ps;$e.Fragment=V_;$e.Profiler=W_;$e.PureComponent=Iu;$e.StrictMode=G_;$e.Suspense=$_;$e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=tx;$e.act=Xp;$e.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=zp({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Du.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)Vp.call(e,l)&&!Gp.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:Ao,type:t.type,key:r,ref:s,props:i,_owner:o}};$e.createContext=function(t){return t={$$typeof:Y_,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:X_,_context:t},t.Consumer=t};$e.createElement=Wp;$e.createFactory=function(t){var e=Wp.bind(null,t);return e.type=t,e};$e.createRef=function(){return{current:null}};$e.forwardRef=function(t){return{$$typeof:q_,render:t}};$e.isValidElement=Uu;$e.lazy=function(t){return{$$typeof:j_,_payload:{_status:-1,_result:t},_init:ex}};$e.memo=function(t,e){return{$$typeof:Z_,type:t,compare:e===void 0?null:e}};$e.startTransition=function(t){var e=qa.transition;qa.transition={};try{t()}finally{qa.transition=e}};$e.unstable_act=Xp;$e.useCallback=function(t,e){return ln.current.useCallback(t,e)};$e.useContext=function(t){return ln.current.useContext(t)};$e.useDebugValue=function(){};$e.useDeferredValue=function(t){return ln.current.useDeferredValue(t)};$e.useEffect=function(t,e){return ln.current.useEffect(t,e)};$e.useId=function(){return ln.current.useId()};$e.useImperativeHandle=function(t,e,n){return ln.current.useImperativeHandle(t,e,n)};$e.useInsertionEffect=function(t,e){return ln.current.useInsertionEffect(t,e)};$e.useLayoutEffect=function(t,e){return ln.current.useLayoutEffect(t,e)};$e.useMemo=function(t,e){return ln.current.useMemo(t,e)};$e.useReducer=function(t,e,n){return ln.current.useReducer(t,e,n)};$e.useRef=function(t){return ln.current.useRef(t)};$e.useState=function(t){return ln.current.useState(t)};$e.useSyncExternalStore=function(t,e,n){return ln.current.useSyncExternalStore(t,e,n)};$e.useTransition=function(){return ln.current.useTransition()};$e.version="18.3.1"});var $a=Dr((B2,qp)=>{"use strict";qp.exports=Yp()});var im=Dr(lt=>{"use strict";function zu(t,e){var n=t.length;t.push(e);e:for(;0<n;){var i=n-1>>>1,r=t[i];if(0<Za(r,e))t[i]=e,t[n]=r,n=i;else break e}}function Kn(t){return t.length===0?null:t[0]}function Ja(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;e:for(var i=0,r=t.length,s=r>>>1;i<s;){var o=2*(i+1)-1,a=t[o],l=o+1,c=t[l];if(0>Za(a,n))l<r&&0>Za(c,a)?(t[i]=c,t[l]=n,i=l):(t[i]=a,t[o]=n,i=o);else if(l<r&&0>Za(c,n))t[i]=c,t[l]=n,i=l;else break e}}return e}function Za(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}typeof performance=="object"&&typeof performance.now=="function"?($p=performance,lt.unstable_now=function(){return $p.now()}):(Ou=Date,Zp=Ou.now(),lt.unstable_now=function(){return Ou.now()-Zp});var $p,Ou,Zp,mi=[],ji=[],nx=1,Bn=null,Jt=3,Ka=!1,Ur=!1,Ro=!1,Kp=typeof setTimeout=="function"?setTimeout:null,Qp=typeof clearTimeout=="function"?clearTimeout:null,jp=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Bu(t){for(var e=Kn(ji);e!==null;){if(e.callback===null)Ja(ji);else if(e.startTime<=t)Ja(ji),e.sortIndex=e.expirationTime,zu(mi,e);else break;e=Kn(ji)}}function Hu(t){if(Ro=!1,Bu(t),!Ur)if(Kn(mi)!==null)Ur=!0,Gu(Vu);else{var e=Kn(ji);e!==null&&Wu(Hu,e.startTime-t)}}function Vu(t,e){Ur=!1,Ro&&(Ro=!1,Qp(Po),Po=-1),Ka=!0;var n=Jt;try{for(Bu(e),Bn=Kn(mi);Bn!==null&&(!(Bn.expirationTime>e)||t&&!nm());){var i=Bn.callback;if(typeof i=="function"){Bn.callback=null,Jt=Bn.priorityLevel;var r=i(Bn.expirationTime<=e);e=lt.unstable_now(),typeof r=="function"?Bn.callback=r:Bn===Kn(mi)&&Ja(mi),Bu(e)}else Ja(mi);Bn=Kn(mi)}if(Bn!==null)var s=!0;else{var o=Kn(ji);o!==null&&Wu(Hu,o.startTime-e),s=!1}return s}finally{Bn=null,Jt=n,Ka=!1}}var Qa=!1,ja=null,Po=-1,em=5,tm=-1;function nm(){return!(lt.unstable_now()-tm<em)}function ku(){if(ja!==null){var t=lt.unstable_now();tm=t;var e=!0;try{e=ja(!0,t)}finally{e?Co():(Qa=!1,ja=null)}}else Qa=!1}var Co;typeof jp=="function"?Co=function(){jp(ku)}:typeof MessageChannel<"u"?(Fu=new MessageChannel,Jp=Fu.port2,Fu.port1.onmessage=ku,Co=function(){Jp.postMessage(null)}):Co=function(){Kp(ku,0)};var Fu,Jp;function Gu(t){ja=t,Qa||(Qa=!0,Co())}function Wu(t,e){Po=Kp(function(){t(lt.unstable_now())},e)}lt.unstable_IdlePriority=5;lt.unstable_ImmediatePriority=1;lt.unstable_LowPriority=4;lt.unstable_NormalPriority=3;lt.unstable_Profiling=null;lt.unstable_UserBlockingPriority=2;lt.unstable_cancelCallback=function(t){t.callback=null};lt.unstable_continueExecution=function(){Ur||Ka||(Ur=!0,Gu(Vu))};lt.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):em=0<t?Math.floor(1e3/t):5};lt.unstable_getCurrentPriorityLevel=function(){return Jt};lt.unstable_getFirstCallbackNode=function(){return Kn(mi)};lt.unstable_next=function(t){switch(Jt){case 1:case 2:case 3:var e=3;break;default:e=Jt}var n=Jt;Jt=e;try{return t()}finally{Jt=n}};lt.unstable_pauseExecution=function(){};lt.unstable_requestPaint=function(){};lt.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=Jt;Jt=t;try{return e()}finally{Jt=n}};lt.unstable_scheduleCallback=function(t,e,n){var i=lt.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,t){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=n+r,t={id:nx++,callback:e,priorityLevel:t,startTime:n,expirationTime:r,sortIndex:-1},n>i?(t.sortIndex=n,zu(ji,t),Kn(mi)===null&&t===Kn(ji)&&(Ro?(Qp(Po),Po=-1):Ro=!0,Wu(Hu,n-i))):(t.sortIndex=r,zu(mi,t),Ur||Ka||(Ur=!0,Gu(Vu))),t};lt.unstable_shouldYield=nm;lt.unstable_wrapCallback=function(t){var e=Jt;return function(){var n=Jt;Jt=e;try{return t.apply(this,arguments)}finally{Jt=n}}}});var sm=Dr((V2,rm)=>{"use strict";rm.exports=im()});var cv=Dr(In=>{"use strict";var ix=$a(),Pn=sm();function ie(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var d0=new Set,Ko={};function $r(t,e){Us(t,e),Us(t+"Capture",e)}function Us(t,e){for(Ko[t]=e,t=0;t<e.length;t++)d0.add(e[t])}var Pi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),fh=Object.prototype.hasOwnProperty,rx=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,om={},am={};function sx(t){return fh.call(am,t)?!0:fh.call(om,t)?!1:rx.test(t)?am[t]=!0:(om[t]=!0,!1)}function ox(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function ax(t,e,n,i){if(e===null||typeof e>"u"||ox(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function hn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var $t={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){$t[t]=new hn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];$t[e]=new hn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){$t[t]=new hn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){$t[t]=new hn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){$t[t]=new hn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){$t[t]=new hn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){$t[t]=new hn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){$t[t]=new hn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){$t[t]=new hn(t,5,!1,t.toLowerCase(),null,!1,!1)});var sd=/[\-:]([a-z])/g;function od(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(sd,od);$t[e]=new hn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(sd,od);$t[e]=new hn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(sd,od);$t[e]=new hn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){$t[t]=new hn(t,1,!1,t.toLowerCase(),null,!1,!1)});$t.xlinkHref=new hn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){$t[t]=new hn(t,1,!1,t.toLowerCase(),null,!0,!0)});function ad(t,e,n,i){var r=$t.hasOwnProperty(e)?$t[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(ax(e,n,r,i)&&(n=null),i||r===null?sx(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Di=ix.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,el=Symbol.for("react.element"),vs=Symbol.for("react.portal"),ys=Symbol.for("react.fragment"),ld=Symbol.for("react.strict_mode"),ph=Symbol.for("react.profiler"),f0=Symbol.for("react.provider"),p0=Symbol.for("react.context"),cd=Symbol.for("react.forward_ref"),mh=Symbol.for("react.suspense"),gh=Symbol.for("react.suspense_list"),ud=Symbol.for("react.memo"),Ki=Symbol.for("react.lazy"),m0=Symbol.for("react.offscreen"),lm=Symbol.iterator;function Lo(t){return t===null||typeof t!="object"?null:(t=lm&&t[lm]||t["@@iterator"],typeof t=="function"?t:null)}var _t=Object.assign,Xu;function zo(t){if(Xu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Xu=e&&e[1]||""}return`
`+Xu+t}var Yu=!1;function qu(t,e){if(!t||Yu)return"";Yu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{Yu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?zo(t):""}function lx(t){switch(t.tag){case 5:return zo(t.type);case 16:return zo("Lazy");case 13:return zo("Suspense");case 19:return zo("SuspenseList");case 0:case 2:case 15:return t=qu(t.type,!1),t;case 11:return t=qu(t.type.render,!1),t;case 1:return t=qu(t.type,!0),t;default:return""}}function vh(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ys:return"Fragment";case vs:return"Portal";case ph:return"Profiler";case ld:return"StrictMode";case mh:return"Suspense";case gh:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case p0:return(t.displayName||"Context")+".Consumer";case f0:return(t._context.displayName||"Context")+".Provider";case cd:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ud:return e=t.displayName||null,e!==null?e:vh(t.type)||"Memo";case Ki:e=t._payload,t=t._init;try{return vh(t(e))}catch{}}return null}function cx(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return vh(e);case 8:return e===ld?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function dr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function g0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function ux(t){var e=g0(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function tl(t){t._valueTracker||(t._valueTracker=ux(t))}function v0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=g0(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Rl(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function yh(t,e){var n=e.checked;return _t({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function cm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=dr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function y0(t,e){e=e.checked,e!=null&&ad(t,"checked",e,!1)}function _h(t,e){y0(t,e);var n=dr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?xh(t,e.type,n):e.hasOwnProperty("defaultValue")&&xh(t,e.type,dr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function um(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function xh(t,e,n){(e!=="number"||Rl(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Bo=Array.isArray;function Rs(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+dr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Mh(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ie(91));return _t({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function hm(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(ie(92));if(Bo(n)){if(1<n.length)throw Error(ie(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:dr(n)}}function _0(t,e){var n=dr(e.value),i=dr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function dm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function x0(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Sh(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?x0(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var nl,M0=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t})(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(nl=nl||document.createElement("div"),nl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=nl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Qo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Go={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},hx=["Webkit","ms","Moz","O"];Object.keys(Go).forEach(function(t){hx.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Go[e]=Go[t]})});function S0(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Go.hasOwnProperty(t)&&Go[t]?(""+e).trim():e+"px"}function E0(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=S0(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var dx=_t({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Eh(t,e){if(e){if(dx[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ie(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ie(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ie(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ie(62))}}function wh(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Th=null;function hd(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var bh=null,Ps=null,Ls=null;function fm(t){if(t=va(t)){if(typeof bh!="function")throw Error(ie(280));var e=t.stateNode;e&&(e=ic(e),bh(t.stateNode,t.type,e))}}function w0(t){Ps?Ls?Ls.push(t):Ls=[t]:Ps=t}function T0(){if(Ps){var t=Ps,e=Ls;if(Ls=Ps=null,fm(t),e)for(t=0;t<e.length;t++)fm(e[t])}}function b0(t,e){return t(e)}function A0(){}var $u=!1;function C0(t,e,n){if($u)return t(e,n);$u=!0;try{return b0(t,e,n)}finally{$u=!1,(Ps!==null||Ls!==null)&&(A0(),T0())}}function ea(t,e){var n=t.stateNode;if(n===null)return null;var i=ic(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ie(231,e,typeof n));return n}var Ah=!1;if(Pi)try{ms={},Object.defineProperty(ms,"passive",{get:function(){Ah=!0}}),window.addEventListener("test",ms,ms),window.removeEventListener("test",ms,ms)}catch{Ah=!1}var ms;function fx(t,e,n,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(h){this.onError(h)}}var Wo=!1,Pl=null,Ll=!1,Ch=null,px={onError:function(t){Wo=!0,Pl=t}};function mx(t,e,n,i,r,s,o,a,l){Wo=!1,Pl=null,fx.apply(px,arguments)}function gx(t,e,n,i,r,s,o,a,l){if(mx.apply(this,arguments),Wo){if(Wo){var c=Pl;Wo=!1,Pl=null}else throw Error(ie(198));Ll||(Ll=!0,Ch=c)}}function Zr(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function R0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function pm(t){if(Zr(t)!==t)throw Error(ie(188))}function vx(t){var e=t.alternate;if(!e){if(e=Zr(t),e===null)throw Error(ie(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return pm(r),t;if(s===i)return pm(r),e;s=s.sibling}throw Error(ie(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(ie(189))}}if(n.alternate!==i)throw Error(ie(190))}if(n.tag!==3)throw Error(ie(188));return n.stateNode.current===n?t:e}function P0(t){return t=vx(t),t!==null?L0(t):null}function L0(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=L0(t);if(e!==null)return e;t=t.sibling}return null}var I0=Pn.unstable_scheduleCallback,mm=Pn.unstable_cancelCallback,yx=Pn.unstable_shouldYield,_x=Pn.unstable_requestPaint,At=Pn.unstable_now,xx=Pn.unstable_getCurrentPriorityLevel,dd=Pn.unstable_ImmediatePriority,N0=Pn.unstable_UserBlockingPriority,Il=Pn.unstable_NormalPriority,Mx=Pn.unstable_LowPriority,D0=Pn.unstable_IdlePriority,Ql=null,_i=null;function Sx(t){if(_i&&typeof _i.onCommitFiberRoot=="function")try{_i.onCommitFiberRoot(Ql,t,void 0,(t.current.flags&128)===128)}catch{}}var ii=Math.clz32?Math.clz32:Tx,Ex=Math.log,wx=Math.LN2;function Tx(t){return t>>>=0,t===0?32:31-(Ex(t)/wx|0)|0}var il=64,rl=4194304;function Ho(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Nl(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=Ho(a):(s&=o,s!==0&&(i=Ho(s)))}else o=n&~r,o!==0?i=Ho(o):s!==0&&(i=Ho(s));if(i===0)return 0;if(e!==0&&e!==i&&(e&r)===0&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if((i&4)!==0&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-ii(e),r=1<<n,i|=t[n],e&=~r;return i}function bx(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ax(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-ii(s),a=1<<o,l=r[o];l===-1?((a&n)===0||(a&i)!==0)&&(r[o]=bx(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function Rh(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function U0(){var t=il;return il<<=1,(il&4194240)===0&&(il=64),t}function Zu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function ma(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-ii(e),t[e]=n}function Cx(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-ii(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function fd(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-ii(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var tt=0;function O0(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var k0,pd,F0,z0,B0,Ph=!1,sl=[],rr=null,sr=null,or=null,ta=new Map,na=new Map,er=[],Rx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function gm(t,e){switch(t){case"focusin":case"focusout":rr=null;break;case"dragenter":case"dragleave":sr=null;break;case"mouseover":case"mouseout":or=null;break;case"pointerover":case"pointerout":ta.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":na.delete(e.pointerId)}}function Io(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=va(e),e!==null&&pd(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function Px(t,e,n,i,r){switch(e){case"focusin":return rr=Io(rr,t,e,n,i,r),!0;case"dragenter":return sr=Io(sr,t,e,n,i,r),!0;case"mouseover":return or=Io(or,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return ta.set(s,Io(ta.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,na.set(s,Io(na.get(s)||null,t,e,n,i,r)),!0}return!1}function H0(t){var e=Fr(t.target);if(e!==null){var n=Zr(e);if(n!==null){if(e=n.tag,e===13){if(e=R0(n),e!==null){t.blockedOn=e,B0(t.priority,function(){F0(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function _l(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Lh(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Th=i,n.target.dispatchEvent(i),Th=null}else return e=va(n),e!==null&&pd(e),t.blockedOn=n,!1;e.shift()}return!0}function vm(t,e,n){_l(t)&&n.delete(e)}function Lx(){Ph=!1,rr!==null&&_l(rr)&&(rr=null),sr!==null&&_l(sr)&&(sr=null),or!==null&&_l(or)&&(or=null),ta.forEach(vm),na.forEach(vm)}function No(t,e){t.blockedOn===e&&(t.blockedOn=null,Ph||(Ph=!0,Pn.unstable_scheduleCallback(Pn.unstable_NormalPriority,Lx)))}function ia(t){function e(r){return No(r,t)}if(0<sl.length){No(sl[0],t);for(var n=1;n<sl.length;n++){var i=sl[n];i.blockedOn===t&&(i.blockedOn=null)}}for(rr!==null&&No(rr,t),sr!==null&&No(sr,t),or!==null&&No(or,t),ta.forEach(e),na.forEach(e),n=0;n<er.length;n++)i=er[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<er.length&&(n=er[0],n.blockedOn===null);)H0(n),n.blockedOn===null&&er.shift()}var Is=Di.ReactCurrentBatchConfig,Dl=!0;function Ix(t,e,n,i){var r=tt,s=Is.transition;Is.transition=null;try{tt=1,md(t,e,n,i)}finally{tt=r,Is.transition=s}}function Nx(t,e,n,i){var r=tt,s=Is.transition;Is.transition=null;try{tt=4,md(t,e,n,i)}finally{tt=r,Is.transition=s}}function md(t,e,n,i){if(Dl){var r=Lh(t,e,n,i);if(r===null)nh(t,e,i,Ul,n),gm(t,i);else if(Px(r,t,e,n,i))i.stopPropagation();else if(gm(t,i),e&4&&-1<Rx.indexOf(t)){for(;r!==null;){var s=va(r);if(s!==null&&k0(s),s=Lh(t,e,n,i),s===null&&nh(t,e,i,Ul,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else nh(t,e,i,null,n)}}var Ul=null;function Lh(t,e,n,i){if(Ul=null,t=hd(i),t=Fr(t),t!==null)if(e=Zr(t),e===null)t=null;else if(n=e.tag,n===13){if(t=R0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Ul=t,null}function V0(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(xx()){case dd:return 1;case N0:return 4;case Il:case Mx:return 16;case D0:return 536870912;default:return 16}default:return 16}}var nr=null,gd=null,xl=null;function G0(){if(xl)return xl;var t,e=gd,n=e.length,i,r="value"in nr?nr.value:nr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return xl=r.slice(t,1<i?1-i:void 0)}function Ml(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function ol(){return!0}function ym(){return!1}function Ln(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?ol:ym,this.isPropagationStopped=ym,this}return _t(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ol)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ol)},persist:function(){},isPersistent:ol}),e}var Vs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vd=Ln(Vs),ga=_t({},Vs,{view:0,detail:0}),Dx=Ln(ga),ju,Ju,Do,ec=_t({},ga,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:yd,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Do&&(Do&&t.type==="mousemove"?(ju=t.screenX-Do.screenX,Ju=t.screenY-Do.screenY):Ju=ju=0,Do=t),ju)},movementY:function(t){return"movementY"in t?t.movementY:Ju}}),_m=Ln(ec),Ux=_t({},ec,{dataTransfer:0}),Ox=Ln(Ux),kx=_t({},ga,{relatedTarget:0}),Ku=Ln(kx),Fx=_t({},Vs,{animationName:0,elapsedTime:0,pseudoElement:0}),zx=Ln(Fx),Bx=_t({},Vs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Hx=Ln(Bx),Vx=_t({},Vs,{data:0}),xm=Ln(Vx),Gx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Wx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Xx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Yx(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Xx[t])?!!e[t]:!1}function yd(){return Yx}var qx=_t({},ga,{key:function(t){if(t.key){var e=Gx[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ml(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Wx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:yd,charCode:function(t){return t.type==="keypress"?Ml(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ml(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),$x=Ln(qx),Zx=_t({},ec,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Mm=Ln(Zx),jx=_t({},ga,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:yd}),Jx=Ln(jx),Kx=_t({},Vs,{propertyName:0,elapsedTime:0,pseudoElement:0}),Qx=Ln(Kx),e1=_t({},ec,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),t1=Ln(e1),n1=[9,13,27,32],_d=Pi&&"CompositionEvent"in window,Xo=null;Pi&&"documentMode"in document&&(Xo=document.documentMode);var i1=Pi&&"TextEvent"in window&&!Xo,W0=Pi&&(!_d||Xo&&8<Xo&&11>=Xo),Sm=" ",Em=!1;function X0(t,e){switch(t){case"keyup":return n1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Y0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var _s=!1;function r1(t,e){switch(t){case"compositionend":return Y0(e);case"keypress":return e.which!==32?null:(Em=!0,Sm);case"textInput":return t=e.data,t===Sm&&Em?null:t;default:return null}}function s1(t,e){if(_s)return t==="compositionend"||!_d&&X0(t,e)?(t=G0(),xl=gd=nr=null,_s=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return W0&&e.locale!=="ko"?null:e.data;default:return null}}var o1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!o1[t.type]:e==="textarea"}function q0(t,e,n,i){w0(i),e=Ol(e,"onChange"),0<e.length&&(n=new vd("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Yo=null,ra=null;function a1(t){rg(t,0)}function tc(t){var e=Ss(t);if(v0(e))return t}function l1(t,e){if(t==="change")return e}var $0=!1;Pi&&(Pi?(ll="oninput"in document,ll||(Qu=document.createElement("div"),Qu.setAttribute("oninput","return;"),ll=typeof Qu.oninput=="function"),al=ll):al=!1,$0=al&&(!document.documentMode||9<document.documentMode));var al,ll,Qu;function Tm(){Yo&&(Yo.detachEvent("onpropertychange",Z0),ra=Yo=null)}function Z0(t){if(t.propertyName==="value"&&tc(ra)){var e=[];q0(e,ra,t,hd(t)),C0(a1,e)}}function c1(t,e,n){t==="focusin"?(Tm(),Yo=e,ra=n,Yo.attachEvent("onpropertychange",Z0)):t==="focusout"&&Tm()}function u1(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return tc(ra)}function h1(t,e){if(t==="click")return tc(e)}function d1(t,e){if(t==="input"||t==="change")return tc(e)}function f1(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var si=typeof Object.is=="function"?Object.is:f1;function sa(t,e){if(si(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!fh.call(e,r)||!si(t[r],e[r]))return!1}return!0}function bm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Am(t,e){var n=bm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=bm(n)}}function j0(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?j0(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function J0(){for(var t=window,e=Rl();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Rl(t.document)}return e}function xd(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function p1(t){var e=J0(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&j0(n.ownerDocument.documentElement,n)){if(i!==null&&xd(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Am(n,s);var o=Am(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var m1=Pi&&"documentMode"in document&&11>=document.documentMode,xs=null,Ih=null,qo=null,Nh=!1;function Cm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Nh||xs==null||xs!==Rl(i)||(i=xs,"selectionStart"in i&&xd(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),qo&&sa(qo,i)||(qo=i,i=Ol(Ih,"onSelect"),0<i.length&&(e=new vd("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=xs)))}function cl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ms={animationend:cl("Animation","AnimationEnd"),animationiteration:cl("Animation","AnimationIteration"),animationstart:cl("Animation","AnimationStart"),transitionend:cl("Transition","TransitionEnd")},eh={},K0={};Pi&&(K0=document.createElement("div").style,"AnimationEvent"in window||(delete Ms.animationend.animation,delete Ms.animationiteration.animation,delete Ms.animationstart.animation),"TransitionEvent"in window||delete Ms.transitionend.transition);function nc(t){if(eh[t])return eh[t];if(!Ms[t])return t;var e=Ms[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in K0)return eh[t]=e[n];return t}var Q0=nc("animationend"),eg=nc("animationiteration"),tg=nc("animationstart"),ng=nc("transitionend"),ig=new Map,Rm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function pr(t,e){ig.set(t,e),$r(e,[t])}for(ul=0;ul<Rm.length;ul++)hl=Rm[ul],Pm=hl.toLowerCase(),Lm=hl[0].toUpperCase()+hl.slice(1),pr(Pm,"on"+Lm);var hl,Pm,Lm,ul;pr(Q0,"onAnimationEnd");pr(eg,"onAnimationIteration");pr(tg,"onAnimationStart");pr("dblclick","onDoubleClick");pr("focusin","onFocus");pr("focusout","onBlur");pr(ng,"onTransitionEnd");Us("onMouseEnter",["mouseout","mouseover"]);Us("onMouseLeave",["mouseout","mouseover"]);Us("onPointerEnter",["pointerout","pointerover"]);Us("onPointerLeave",["pointerout","pointerover"]);$r("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));$r("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));$r("onBeforeInput",["compositionend","keypress","textInput","paste"]);$r("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));$r("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));$r("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Vo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),g1=new Set("cancel close invalid load scroll toggle".split(" ").concat(Vo));function Im(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,gx(i,e,void 0,t),t.currentTarget=null}function rg(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Im(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Im(r,a,c),s=l}}}if(Ll)throw t=Ch,Ll=!1,Ch=null,t}function ut(t,e){var n=e[Fh];n===void 0&&(n=e[Fh]=new Set);var i=t+"__bubble";n.has(i)||(sg(e,t,2,!1),n.add(i))}function th(t,e,n){var i=0;e&&(i|=4),sg(n,t,i,e)}var dl="_reactListening"+Math.random().toString(36).slice(2);function oa(t){if(!t[dl]){t[dl]=!0,d0.forEach(function(n){n!=="selectionchange"&&(g1.has(n)||th(n,!1,t),th(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[dl]||(e[dl]=!0,th("selectionchange",!1,e))}}function sg(t,e,n,i){switch(V0(e)){case 1:var r=Ix;break;case 4:r=Nx;break;default:r=md}n=r.bind(null,e,n,t),r=void 0,!Ah||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function nh(t,e,n,i,r){var s=i;if((e&1)===0&&(e&2)===0&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Fr(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}C0(function(){var c=s,h=hd(n),f=[];e:{var d=ig.get(t);if(d!==void 0){var g=vd,_=t;switch(t){case"keypress":if(Ml(n)===0)break e;case"keydown":case"keyup":g=$x;break;case"focusin":_="focus",g=Ku;break;case"focusout":_="blur",g=Ku;break;case"beforeblur":case"afterblur":g=Ku;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=_m;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=Ox;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=Jx;break;case Q0:case eg:case tg:g=zx;break;case ng:g=Qx;break;case"scroll":g=Dx;break;case"wheel":g=t1;break;case"copy":case"cut":case"paste":g=Hx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=Mm}var x=(e&4)!==0,v=!x&&t==="scroll",u=x?d!==null?d+"Capture":null:d;x=[];for(var m=c,p;m!==null;){p=m;var S=p.stateNode;if(p.tag===5&&S!==null&&(p=S,u!==null&&(S=ea(m,u),S!=null&&x.push(aa(m,S,p)))),v)break;m=m.return}0<x.length&&(d=new g(d,_,null,n,h),f.push({event:d,listeners:x}))}}if((e&7)===0){e:{if(d=t==="mouseover"||t==="pointerover",g=t==="mouseout"||t==="pointerout",d&&n!==Th&&(_=n.relatedTarget||n.fromElement)&&(Fr(_)||_[Li]))break e;if((g||d)&&(d=h.window===h?h:(d=h.ownerDocument)?d.defaultView||d.parentWindow:window,g?(_=n.relatedTarget||n.toElement,g=c,_=_?Fr(_):null,_!==null&&(v=Zr(_),_!==v||_.tag!==5&&_.tag!==6)&&(_=null)):(g=null,_=c),g!==_)){if(x=_m,S="onMouseLeave",u="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(x=Mm,S="onPointerLeave",u="onPointerEnter",m="pointer"),v=g==null?d:Ss(g),p=_==null?d:Ss(_),d=new x(S,m+"leave",g,n,h),d.target=v,d.relatedTarget=p,S=null,Fr(h)===c&&(x=new x(u,m+"enter",_,n,h),x.target=p,x.relatedTarget=v,S=x),v=S,g&&_)t:{for(x=g,u=_,m=0,p=x;p;p=gs(p))m++;for(p=0,S=u;S;S=gs(S))p++;for(;0<m-p;)x=gs(x),m--;for(;0<p-m;)u=gs(u),p--;for(;m--;){if(x===u||u!==null&&x===u.alternate)break t;x=gs(x),u=gs(u)}x=null}else x=null;g!==null&&Nm(f,d,g,x,!1),_!==null&&v!==null&&Nm(f,v,_,x,!0)}}e:{if(d=c?Ss(c):window,g=d.nodeName&&d.nodeName.toLowerCase(),g==="select"||g==="input"&&d.type==="file")var A=l1;else if(wm(d))if($0)A=d1;else{A=u1;var b=c1}else(g=d.nodeName)&&g.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(A=h1);if(A&&(A=A(t,c))){q0(f,A,n,h);break e}b&&b(t,d,c),t==="focusout"&&(b=d._wrapperState)&&b.controlled&&d.type==="number"&&xh(d,"number",d.value)}switch(b=c?Ss(c):window,t){case"focusin":(wm(b)||b.contentEditable==="true")&&(xs=b,Ih=c,qo=null);break;case"focusout":qo=Ih=xs=null;break;case"mousedown":Nh=!0;break;case"contextmenu":case"mouseup":case"dragend":Nh=!1,Cm(f,n,h);break;case"selectionchange":if(m1)break;case"keydown":case"keyup":Cm(f,n,h)}var C;if(_d)e:{switch(t){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else _s?X0(t,n)&&(E="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(E="onCompositionStart");E&&(W0&&n.locale!=="ko"&&(_s||E!=="onCompositionStart"?E==="onCompositionEnd"&&_s&&(C=G0()):(nr=h,gd="value"in nr?nr.value:nr.textContent,_s=!0)),b=Ol(c,E),0<b.length&&(E=new xm(E,t,null,n,h),f.push({event:E,listeners:b}),C?E.data=C:(C=Y0(n),C!==null&&(E.data=C)))),(C=i1?r1(t,n):s1(t,n))&&(c=Ol(c,"onBeforeInput"),0<c.length&&(h=new xm("onBeforeInput","beforeinput",null,n,h),f.push({event:h,listeners:c}),h.data=C))}rg(f,e)})}function aa(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Ol(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=ea(t,n),s!=null&&i.unshift(aa(t,s,r)),s=ea(t,e),s!=null&&i.push(aa(t,s,r))),t=t.return}return i}function gs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Nm(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=ea(n,s),l!=null&&o.unshift(aa(n,l,a))):r||(l=ea(n,s),l!=null&&o.push(aa(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var v1=/\r\n?/g,y1=/\u0000|\uFFFD/g;function Dm(t){return(typeof t=="string"?t:""+t).replace(v1,`
`).replace(y1,"")}function fl(t,e,n){if(e=Dm(e),Dm(t)!==e&&n)throw Error(ie(425))}function kl(){}var Dh=null,Uh=null;function Oh(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var kh=typeof setTimeout=="function"?setTimeout:void 0,_1=typeof clearTimeout=="function"?clearTimeout:void 0,Um=typeof Promise=="function"?Promise:void 0,x1=typeof queueMicrotask=="function"?queueMicrotask:typeof Um<"u"?function(t){return Um.resolve(null).then(t).catch(M1)}:kh;function M1(t){setTimeout(function(){throw t})}function ih(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),ia(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);ia(e)}function ar(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Om(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Gs=Math.random().toString(36).slice(2),yi="__reactFiber$"+Gs,la="__reactProps$"+Gs,Li="__reactContainer$"+Gs,Fh="__reactEvents$"+Gs,S1="__reactListeners$"+Gs,E1="__reactHandles$"+Gs;function Fr(t){var e=t[yi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Li]||n[yi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Om(t);t!==null;){if(n=t[yi])return n;t=Om(t)}return e}t=n,n=t.parentNode}return null}function va(t){return t=t[yi]||t[Li],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Ss(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(ie(33))}function ic(t){return t[la]||null}var zh=[],Es=-1;function mr(t){return{current:t}}function ht(t){0>Es||(t.current=zh[Es],zh[Es]=null,Es--)}function ct(t,e){Es++,zh[Es]=t.current,t.current=e}var fr={},tn=mr(fr),xn=mr(!1),Gr=fr;function Os(t,e){var n=t.type.contextTypes;if(!n)return fr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Mn(t){return t=t.childContextTypes,t!=null}function Fl(){ht(xn),ht(tn)}function km(t,e,n){if(tn.current!==fr)throw Error(ie(168));ct(tn,e),ct(xn,n)}function og(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ie(108,cx(t)||"Unknown",r));return _t({},n,i)}function zl(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||fr,Gr=tn.current,ct(tn,t),ct(xn,xn.current),!0}function Fm(t,e,n){var i=t.stateNode;if(!i)throw Error(ie(169));n?(t=og(t,e,Gr),i.__reactInternalMemoizedMergedChildContext=t,ht(xn),ht(tn),ct(tn,t)):ht(xn),ct(xn,n)}var bi=null,rc=!1,rh=!1;function ag(t){bi===null?bi=[t]:bi.push(t)}function w1(t){rc=!0,ag(t)}function gr(){if(!rh&&bi!==null){rh=!0;var t=0,e=tt;try{var n=bi;for(tt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}bi=null,rc=!1}catch(r){throw bi!==null&&(bi=bi.slice(t+1)),I0(dd,gr),r}finally{tt=e,rh=!1}}return null}var ws=[],Ts=0,Bl=null,Hl=0,Hn=[],Vn=0,Wr=null,Ai=1,Ci="";function Or(t,e){ws[Ts++]=Hl,ws[Ts++]=Bl,Bl=t,Hl=e}function lg(t,e,n){Hn[Vn++]=Ai,Hn[Vn++]=Ci,Hn[Vn++]=Wr,Wr=t;var i=Ai;t=Ci;var r=32-ii(i)-1;i&=~(1<<r),n+=1;var s=32-ii(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Ai=1<<32-ii(e)+r|n<<r|i,Ci=s+t}else Ai=1<<s|n<<r|i,Ci=t}function Md(t){t.return!==null&&(Or(t,1),lg(t,1,0))}function Sd(t){for(;t===Bl;)Bl=ws[--Ts],ws[Ts]=null,Hl=ws[--Ts],ws[Ts]=null;for(;t===Wr;)Wr=Hn[--Vn],Hn[Vn]=null,Ci=Hn[--Vn],Hn[Vn]=null,Ai=Hn[--Vn],Hn[Vn]=null}var Rn=null,Cn=null,ft=!1,ni=null;function cg(t,e){var n=Gn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function zm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Rn=t,Cn=ar(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Rn=t,Cn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Wr!==null?{id:Ai,overflow:Ci}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Gn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Rn=t,Cn=null,!0):!1;default:return!1}}function Bh(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Hh(t){if(ft){var e=Cn;if(e){var n=e;if(!zm(t,e)){if(Bh(t))throw Error(ie(418));e=ar(n.nextSibling);var i=Rn;e&&zm(t,e)?cg(i,n):(t.flags=t.flags&-4097|2,ft=!1,Rn=t)}}else{if(Bh(t))throw Error(ie(418));t.flags=t.flags&-4097|2,ft=!1,Rn=t}}}function Bm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Rn=t}function pl(t){if(t!==Rn)return!1;if(!ft)return Bm(t),ft=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Oh(t.type,t.memoizedProps)),e&&(e=Cn)){if(Bh(t))throw ug(),Error(ie(418));for(;e;)cg(t,e),e=ar(e.nextSibling)}if(Bm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ie(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Cn=ar(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Cn=null}}else Cn=Rn?ar(t.stateNode.nextSibling):null;return!0}function ug(){for(var t=Cn;t;)t=ar(t.nextSibling)}function ks(){Cn=Rn=null,ft=!1}function Ed(t){ni===null?ni=[t]:ni.push(t)}var T1=Di.ReactCurrentBatchConfig;function Uo(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(ie(309));var i=n.stateNode}if(!i)throw Error(ie(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(ie(284));if(!n._owner)throw Error(ie(290,t))}return t}function ml(t,e){throw t=Object.prototype.toString.call(e),Error(ie(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Hm(t){var e=t._init;return e(t._payload)}function hg(t){function e(u,m){if(t){var p=u.deletions;p===null?(u.deletions=[m],u.flags|=16):p.push(m)}}function n(u,m){if(!t)return null;for(;m!==null;)e(u,m),m=m.sibling;return null}function i(u,m){for(u=new Map;m!==null;)m.key!==null?u.set(m.key,m):u.set(m.index,m),m=m.sibling;return u}function r(u,m){return u=hr(u,m),u.index=0,u.sibling=null,u}function s(u,m,p){return u.index=p,t?(p=u.alternate,p!==null?(p=p.index,p<m?(u.flags|=2,m):p):(u.flags|=2,m)):(u.flags|=1048576,m)}function o(u){return t&&u.alternate===null&&(u.flags|=2),u}function a(u,m,p,S){return m===null||m.tag!==6?(m=hh(p,u.mode,S),m.return=u,m):(m=r(m,p),m.return=u,m)}function l(u,m,p,S){var A=p.type;return A===ys?h(u,m,p.props.children,S,p.key):m!==null&&(m.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Ki&&Hm(A)===m.type)?(S=r(m,p.props),S.ref=Uo(u,m,p),S.return=u,S):(S=Cl(p.type,p.key,p.props,null,u.mode,S),S.ref=Uo(u,m,p),S.return=u,S)}function c(u,m,p,S){return m===null||m.tag!==4||m.stateNode.containerInfo!==p.containerInfo||m.stateNode.implementation!==p.implementation?(m=dh(p,u.mode,S),m.return=u,m):(m=r(m,p.children||[]),m.return=u,m)}function h(u,m,p,S,A){return m===null||m.tag!==7?(m=Vr(p,u.mode,S,A),m.return=u,m):(m=r(m,p),m.return=u,m)}function f(u,m,p){if(typeof m=="string"&&m!==""||typeof m=="number")return m=hh(""+m,u.mode,p),m.return=u,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case el:return p=Cl(m.type,m.key,m.props,null,u.mode,p),p.ref=Uo(u,null,m),p.return=u,p;case vs:return m=dh(m,u.mode,p),m.return=u,m;case Ki:var S=m._init;return f(u,S(m._payload),p)}if(Bo(m)||Lo(m))return m=Vr(m,u.mode,p,null),m.return=u,m;ml(u,m)}return null}function d(u,m,p,S){var A=m!==null?m.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return A!==null?null:a(u,m,""+p,S);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case el:return p.key===A?l(u,m,p,S):null;case vs:return p.key===A?c(u,m,p,S):null;case Ki:return A=p._init,d(u,m,A(p._payload),S)}if(Bo(p)||Lo(p))return A!==null?null:h(u,m,p,S,null);ml(u,p)}return null}function g(u,m,p,S,A){if(typeof S=="string"&&S!==""||typeof S=="number")return u=u.get(p)||null,a(m,u,""+S,A);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case el:return u=u.get(S.key===null?p:S.key)||null,l(m,u,S,A);case vs:return u=u.get(S.key===null?p:S.key)||null,c(m,u,S,A);case Ki:var b=S._init;return g(u,m,p,b(S._payload),A)}if(Bo(S)||Lo(S))return u=u.get(p)||null,h(m,u,S,A,null);ml(m,S)}return null}function _(u,m,p,S){for(var A=null,b=null,C=m,E=m=0,y=null;C!==null&&E<p.length;E++){C.index>E?(y=C,C=null):y=C.sibling;var M=d(u,C,p[E],S);if(M===null){C===null&&(C=y);break}t&&C&&M.alternate===null&&e(u,C),m=s(M,m,E),b===null?A=M:b.sibling=M,b=M,C=y}if(E===p.length)return n(u,C),ft&&Or(u,E),A;if(C===null){for(;E<p.length;E++)C=f(u,p[E],S),C!==null&&(m=s(C,m,E),b===null?A=C:b.sibling=C,b=C);return ft&&Or(u,E),A}for(C=i(u,C);E<p.length;E++)y=g(C,u,E,p[E],S),y!==null&&(t&&y.alternate!==null&&C.delete(y.key===null?E:y.key),m=s(y,m,E),b===null?A=y:b.sibling=y,b=y);return t&&C.forEach(function(I){return e(u,I)}),ft&&Or(u,E),A}function x(u,m,p,S){var A=Lo(p);if(typeof A!="function")throw Error(ie(150));if(p=A.call(p),p==null)throw Error(ie(151));for(var b=A=null,C=m,E=m=0,y=null,M=p.next();C!==null&&!M.done;E++,M=p.next()){C.index>E?(y=C,C=null):y=C.sibling;var I=d(u,C,M.value,S);if(I===null){C===null&&(C=y);break}t&&C&&I.alternate===null&&e(u,C),m=s(I,m,E),b===null?A=I:b.sibling=I,b=I,C=y}if(M.done)return n(u,C),ft&&Or(u,E),A;if(C===null){for(;!M.done;E++,M=p.next())M=f(u,M.value,S),M!==null&&(m=s(M,m,E),b===null?A=M:b.sibling=M,b=M);return ft&&Or(u,E),A}for(C=i(u,C);!M.done;E++,M=p.next())M=g(C,u,E,M.value,S),M!==null&&(t&&M.alternate!==null&&C.delete(M.key===null?E:M.key),m=s(M,m,E),b===null?A=M:b.sibling=M,b=M);return t&&C.forEach(function(D){return e(u,D)}),ft&&Or(u,E),A}function v(u,m,p,S){if(typeof p=="object"&&p!==null&&p.type===ys&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case el:e:{for(var A=p.key,b=m;b!==null;){if(b.key===A){if(A=p.type,A===ys){if(b.tag===7){n(u,b.sibling),m=r(b,p.props.children),m.return=u,u=m;break e}}else if(b.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Ki&&Hm(A)===b.type){n(u,b.sibling),m=r(b,p.props),m.ref=Uo(u,b,p),m.return=u,u=m;break e}n(u,b);break}else e(u,b);b=b.sibling}p.type===ys?(m=Vr(p.props.children,u.mode,S,p.key),m.return=u,u=m):(S=Cl(p.type,p.key,p.props,null,u.mode,S),S.ref=Uo(u,m,p),S.return=u,u=S)}return o(u);case vs:e:{for(b=p.key;m!==null;){if(m.key===b)if(m.tag===4&&m.stateNode.containerInfo===p.containerInfo&&m.stateNode.implementation===p.implementation){n(u,m.sibling),m=r(m,p.children||[]),m.return=u,u=m;break e}else{n(u,m);break}else e(u,m);m=m.sibling}m=dh(p,u.mode,S),m.return=u,u=m}return o(u);case Ki:return b=p._init,v(u,m,b(p._payload),S)}if(Bo(p))return _(u,m,p,S);if(Lo(p))return x(u,m,p,S);ml(u,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,m!==null&&m.tag===6?(n(u,m.sibling),m=r(m,p),m.return=u,u=m):(n(u,m),m=hh(p,u.mode,S),m.return=u,u=m),o(u)):n(u,m)}return v}var Fs=hg(!0),dg=hg(!1),Vl=mr(null),Gl=null,bs=null,wd=null;function Td(){wd=bs=Gl=null}function bd(t){var e=Vl.current;ht(Vl),t._currentValue=e}function Vh(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Ns(t,e){Gl=t,wd=bs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&e)!==0&&(_n=!0),t.firstContext=null)}function Xn(t){var e=t._currentValue;if(wd!==t)if(t={context:t,memoizedValue:e,next:null},bs===null){if(Gl===null)throw Error(ie(308));bs=t,Gl.dependencies={lanes:0,firstContext:t}}else bs=bs.next=t;return e}var zr=null;function Ad(t){zr===null?zr=[t]:zr.push(t)}function fg(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Ad(e)):(n.next=r.next,r.next=n),e.interleaved=n,Ii(t,i)}function Ii(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Qi=!1;function Cd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function pg(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ri(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function lr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,(Ke&2)!==0){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Ii(t,n)}return r=i.interleaved,r===null?(e.next=e,Ad(i)):(e.next=r.next,r.next=e),i.interleaved=e,Ii(t,n)}function Sl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,fd(t,n)}}function Vm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Wl(t,e,n,i){var r=t.updateQueue;Qi=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var h=t.alternate;h!==null&&(h=h.updateQueue,a=h.lastBaseUpdate,a!==o&&(a===null?h.firstBaseUpdate=c:a.next=c,h.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;o=0,h=c=l=null,a=s;do{var d=a.lane,g=a.eventTime;if((i&d)===d){h!==null&&(h=h.next={eventTime:g,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var _=t,x=a;switch(d=e,g=n,x.tag){case 1:if(_=x.payload,typeof _=="function"){f=_.call(g,f,d);break e}f=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=x.payload,d=typeof _=="function"?_.call(g,f,d):_,d==null)break e;f=_t({},f,d);break e;case 2:Qi=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else g={eventTime:g,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},h===null?(c=h=g,l=f):h=h.next=g,o|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(h===null&&(l=f),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=h,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Yr|=o,t.lanes=o,t.memoizedState=f}}function Gm(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(ie(191,r));r.call(i)}}}var ya={},xi=mr(ya),ca=mr(ya),ua=mr(ya);function Br(t){if(t===ya)throw Error(ie(174));return t}function Rd(t,e){switch(ct(ua,e),ct(ca,t),ct(xi,ya),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Sh(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Sh(e,t)}ht(xi),ct(xi,e)}function zs(){ht(xi),ht(ca),ht(ua)}function mg(t){Br(ua.current);var e=Br(xi.current),n=Sh(e,t.type);e!==n&&(ct(ca,t),ct(xi,n))}function Pd(t){ca.current===t&&(ht(xi),ht(ca))}var vt=mr(0);function Xl(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var sh=[];function Ld(){for(var t=0;t<sh.length;t++)sh[t]._workInProgressVersionPrimary=null;sh.length=0}var El=Di.ReactCurrentDispatcher,oh=Di.ReactCurrentBatchConfig,Xr=0,yt=null,Nt=null,Bt=null,Yl=!1,$o=!1,ha=0,b1=0;function Kt(){throw Error(ie(321))}function Id(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!si(t[n],e[n]))return!1;return!0}function Nd(t,e,n,i,r,s){if(Xr=s,yt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,El.current=t===null||t.memoizedState===null?P1:L1,t=n(i,r),$o){s=0;do{if($o=!1,ha=0,25<=s)throw Error(ie(301));s+=1,Bt=Nt=null,e.updateQueue=null,El.current=I1,t=n(i,r)}while($o)}if(El.current=ql,e=Nt!==null&&Nt.next!==null,Xr=0,Bt=Nt=yt=null,Yl=!1,e)throw Error(ie(300));return t}function Dd(){var t=ha!==0;return ha=0,t}function vi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Bt===null?yt.memoizedState=Bt=t:Bt=Bt.next=t,Bt}function Yn(){if(Nt===null){var t=yt.alternate;t=t!==null?t.memoizedState:null}else t=Nt.next;var e=Bt===null?yt.memoizedState:Bt.next;if(e!==null)Bt=e,Nt=t;else{if(t===null)throw Error(ie(310));Nt=t,t={memoizedState:Nt.memoizedState,baseState:Nt.baseState,baseQueue:Nt.baseQueue,queue:Nt.queue,next:null},Bt===null?yt.memoizedState=Bt=t:Bt=Bt.next=t}return Bt}function da(t,e){return typeof e=="function"?e(t):e}function ah(t){var e=Yn(),n=e.queue;if(n===null)throw Error(ie(311));n.lastRenderedReducer=t;var i=Nt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var h=c.lane;if((Xr&h)===h)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var f={lane:h,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=f,o=i):l=l.next=f,yt.lanes|=h,Yr|=h}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,si(i,e.memoizedState)||(_n=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,yt.lanes|=s,Yr|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function lh(t){var e=Yn(),n=e.queue;if(n===null)throw Error(ie(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);si(s,e.memoizedState)||(_n=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function gg(){}function vg(t,e){var n=yt,i=Yn(),r=e(),s=!si(i.memoizedState,r);if(s&&(i.memoizedState=r,_n=!0),i=i.queue,Ud(xg.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Bt!==null&&Bt.memoizedState.tag&1){if(n.flags|=2048,fa(9,_g.bind(null,n,i,r,e),void 0,null),Ht===null)throw Error(ie(349));(Xr&30)!==0||yg(n,e,r)}return r}function yg(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=yt.updateQueue,e===null?(e={lastEffect:null,stores:null},yt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function _g(t,e,n,i){e.value=n,e.getSnapshot=i,Mg(e)&&Sg(t)}function xg(t,e,n){return n(function(){Mg(e)&&Sg(t)})}function Mg(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!si(t,n)}catch{return!0}}function Sg(t){var e=Ii(t,1);e!==null&&ri(e,t,1,-1)}function Wm(t){var e=vi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:t},e.queue=t,t=t.dispatch=R1.bind(null,yt,t),[e.memoizedState,t]}function fa(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=yt.updateQueue,e===null?(e={lastEffect:null,stores:null},yt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Eg(){return Yn().memoizedState}function wl(t,e,n,i){var r=vi();yt.flags|=t,r.memoizedState=fa(1|e,n,void 0,i===void 0?null:i)}function sc(t,e,n,i){var r=Yn();i=i===void 0?null:i;var s=void 0;if(Nt!==null){var o=Nt.memoizedState;if(s=o.destroy,i!==null&&Id(i,o.deps)){r.memoizedState=fa(e,n,s,i);return}}yt.flags|=t,r.memoizedState=fa(1|e,n,s,i)}function Xm(t,e){return wl(8390656,8,t,e)}function Ud(t,e){return sc(2048,8,t,e)}function wg(t,e){return sc(4,2,t,e)}function Tg(t,e){return sc(4,4,t,e)}function bg(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Ag(t,e,n){return n=n!=null?n.concat([t]):null,sc(4,4,bg.bind(null,e,t),n)}function Od(){}function Cg(t,e){var n=Yn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Id(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Rg(t,e){var n=Yn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Id(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Pg(t,e,n){return(Xr&21)===0?(t.baseState&&(t.baseState=!1,_n=!0),t.memoizedState=n):(si(n,e)||(n=U0(),yt.lanes|=n,Yr|=n,t.baseState=!0),e)}function A1(t,e){var n=tt;tt=n!==0&&4>n?n:4,t(!0);var i=oh.transition;oh.transition={};try{t(!1),e()}finally{tt=n,oh.transition=i}}function Lg(){return Yn().memoizedState}function C1(t,e,n){var i=ur(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Ig(t))Ng(e,n);else if(n=fg(t,e,n,i),n!==null){var r=un();ri(n,t,i,r),Dg(n,e,i)}}function R1(t,e,n){var i=ur(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ig(t))Ng(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,si(a,o)){var l=e.interleaved;l===null?(r.next=r,Ad(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}n=fg(t,e,r,i),n!==null&&(r=un(),ri(n,t,i,r),Dg(n,e,i))}}function Ig(t){var e=t.alternate;return t===yt||e!==null&&e===yt}function Ng(t,e){$o=Yl=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Dg(t,e,n){if((n&4194240)!==0){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,fd(t,n)}}var ql={readContext:Xn,useCallback:Kt,useContext:Kt,useEffect:Kt,useImperativeHandle:Kt,useInsertionEffect:Kt,useLayoutEffect:Kt,useMemo:Kt,useReducer:Kt,useRef:Kt,useState:Kt,useDebugValue:Kt,useDeferredValue:Kt,useTransition:Kt,useMutableSource:Kt,useSyncExternalStore:Kt,useId:Kt,unstable_isNewReconciler:!1},P1={readContext:Xn,useCallback:function(t,e){return vi().memoizedState=[t,e===void 0?null:e],t},useContext:Xn,useEffect:Xm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,wl(4194308,4,bg.bind(null,e,t),n)},useLayoutEffect:function(t,e){return wl(4194308,4,t,e)},useInsertionEffect:function(t,e){return wl(4,2,t,e)},useMemo:function(t,e){var n=vi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=vi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=C1.bind(null,yt,t),[i.memoizedState,t]},useRef:function(t){var e=vi();return t={current:t},e.memoizedState=t},useState:Wm,useDebugValue:Od,useDeferredValue:function(t){return vi().memoizedState=t},useTransition:function(){var t=Wm(!1),e=t[0];return t=A1.bind(null,t[1]),vi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=yt,r=vi();if(ft){if(n===void 0)throw Error(ie(407));n=n()}else{if(n=e(),Ht===null)throw Error(ie(349));(Xr&30)!==0||yg(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Xm(xg.bind(null,i,s,t),[t]),i.flags|=2048,fa(9,_g.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=vi(),e=Ht.identifierPrefix;if(ft){var n=Ci,i=Ai;n=(i&~(1<<32-ii(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=ha++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=b1++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},L1={readContext:Xn,useCallback:Cg,useContext:Xn,useEffect:Ud,useImperativeHandle:Ag,useInsertionEffect:wg,useLayoutEffect:Tg,useMemo:Rg,useReducer:ah,useRef:Eg,useState:function(){return ah(da)},useDebugValue:Od,useDeferredValue:function(t){var e=Yn();return Pg(e,Nt.memoizedState,t)},useTransition:function(){var t=ah(da)[0],e=Yn().memoizedState;return[t,e]},useMutableSource:gg,useSyncExternalStore:vg,useId:Lg,unstable_isNewReconciler:!1},I1={readContext:Xn,useCallback:Cg,useContext:Xn,useEffect:Ud,useImperativeHandle:Ag,useInsertionEffect:wg,useLayoutEffect:Tg,useMemo:Rg,useReducer:lh,useRef:Eg,useState:function(){return lh(da)},useDebugValue:Od,useDeferredValue:function(t){var e=Yn();return Nt===null?e.memoizedState=t:Pg(e,Nt.memoizedState,t)},useTransition:function(){var t=lh(da)[0],e=Yn().memoizedState;return[t,e]},useMutableSource:gg,useSyncExternalStore:vg,useId:Lg,unstable_isNewReconciler:!1};function ei(t,e){if(t&&t.defaultProps){e=_t({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Gh(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:_t({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var oc={isMounted:function(t){return(t=t._reactInternals)?Zr(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=un(),r=ur(t),s=Ri(i,r);s.payload=e,n!=null&&(s.callback=n),e=lr(t,s,r),e!==null&&(ri(e,t,r,i),Sl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=un(),r=ur(t),s=Ri(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=lr(t,s,r),e!==null&&(ri(e,t,r,i),Sl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=un(),i=ur(t),r=Ri(n,i);r.tag=2,e!=null&&(r.callback=e),e=lr(t,r,i),e!==null&&(ri(e,t,i,n),Sl(e,t,i))}};function Ym(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!sa(n,i)||!sa(r,s):!0}function Ug(t,e,n){var i=!1,r=fr,s=e.contextType;return typeof s=="object"&&s!==null?s=Xn(s):(r=Mn(e)?Gr:tn.current,i=e.contextTypes,s=(i=i!=null)?Os(t,r):fr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=oc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function qm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&oc.enqueueReplaceState(e,e.state,null)}function Wh(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Cd(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Xn(s):(s=Mn(e)?Gr:tn.current,r.context=Os(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Gh(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&oc.enqueueReplaceState(r,r.state,null),Wl(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Bs(t,e){try{var n="",i=e;do n+=lx(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function ch(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Xh(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var N1=typeof WeakMap=="function"?WeakMap:Map;function Og(t,e,n){n=Ri(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Zl||(Zl=!0,td=i),Xh(t,e)},n}function kg(t,e,n){n=Ri(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Xh(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Xh(t,e),typeof i!="function"&&(cr===null?cr=new Set([this]):cr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function $m(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new N1;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=q1.bind(null,t,e,n),e.then(t,t))}function Zm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function jm(t,e,n,i,r){return(t.mode&1)===0?(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Ri(-1,1),e.tag=2,lr(n,e,1))),n.lanes|=1),t):(t.flags|=65536,t.lanes=r,t)}var D1=Di.ReactCurrentOwner,_n=!1;function cn(t,e,n,i){e.child=t===null?dg(e,null,n,i):Fs(e,t.child,n,i)}function Jm(t,e,n,i,r){n=n.render;var s=e.ref;return Ns(e,r),i=Nd(t,e,n,i,s,r),n=Dd(),t!==null&&!_n?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ni(t,e,r)):(ft&&n&&Md(e),e.flags|=1,cn(t,e,i,r),e.child)}function Km(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Wd(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,Fg(t,e,s,i,r)):(t=Cl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,(t.lanes&r)===0){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:sa,n(o,i)&&t.ref===e.ref)return Ni(t,e,r)}return e.flags|=1,t=hr(s,i),t.ref=e.ref,t.return=e,e.child=t}function Fg(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(sa(s,i)&&t.ref===e.ref)if(_n=!1,e.pendingProps=i=s,(t.lanes&r)!==0)(t.flags&131072)!==0&&(_n=!0);else return e.lanes=t.lanes,Ni(t,e,r)}return Yh(t,e,n,i,r)}function zg(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if((e.mode&1)===0)e.memoizedState={baseLanes:0,cachePool:null,transitions:null},ct(Cs,An),An|=n;else{if((n&1073741824)===0)return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,ct(Cs,An),An|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,ct(Cs,An),An|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,ct(Cs,An),An|=i;return cn(t,e,r,n),e.child}function Bg(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Yh(t,e,n,i,r){var s=Mn(n)?Gr:tn.current;return s=Os(e,s),Ns(e,r),n=Nd(t,e,n,i,s,r),i=Dd(),t!==null&&!_n?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ni(t,e,r)):(ft&&i&&Md(e),e.flags|=1,cn(t,e,n,r),e.child)}function Qm(t,e,n,i,r){if(Mn(n)){var s=!0;zl(e)}else s=!1;if(Ns(e,r),e.stateNode===null)Tl(t,e),Ug(e,n,i),Wh(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=Xn(c):(c=Mn(n)?Gr:tn.current,c=Os(e,c));var h=n.getDerivedStateFromProps,f=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&qm(e,o,i,c),Qi=!1;var d=e.memoizedState;o.state=d,Wl(e,i,o,r),l=e.memoizedState,a!==i||d!==l||xn.current||Qi?(typeof h=="function"&&(Gh(e,n,h,i),l=e.memoizedState),(a=Qi||Ym(e,n,a,i,d,l,c))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,pg(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:ei(e.type,a),o.props=c,f=e.pendingProps,d=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=Xn(l):(l=Mn(n)?Gr:tn.current,l=Os(e,l));var g=n.getDerivedStateFromProps;(h=typeof g=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||d!==l)&&qm(e,o,i,l),Qi=!1,d=e.memoizedState,o.state=d,Wl(e,i,o,r);var _=e.memoizedState;a!==f||d!==_||xn.current||Qi?(typeof g=="function"&&(Gh(e,n,g,i),_=e.memoizedState),(c=Qi||Ym(e,n,c,i,d,_,l)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,_,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,_,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=_),o.props=i,o.state=_,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return qh(t,e,n,i,s,r)}function qh(t,e,n,i,r,s){Bg(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Fm(e,n,!1),Ni(t,e,s);i=e.stateNode,D1.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=Fs(e,t.child,null,s),e.child=Fs(e,null,a,s)):cn(t,e,a,s),e.memoizedState=i.state,r&&Fm(e,n,!0),e.child}function Hg(t){var e=t.stateNode;e.pendingContext?km(t,e.pendingContext,e.pendingContext!==e.context):e.context&&km(t,e.context,!1),Rd(t,e.containerInfo)}function e0(t,e,n,i,r){return ks(),Ed(r),e.flags|=256,cn(t,e,n,i),e.child}var $h={dehydrated:null,treeContext:null,retryLane:0};function Zh(t){return{baseLanes:t,cachePool:null,transitions:null}}function Vg(t,e,n){var i=e.pendingProps,r=vt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),ct(vt,r&1),t===null)return Hh(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((e.mode&1)===0?e.lanes=1:t.data==="$!"?e.lanes=8:e.lanes=1073741824,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},(i&1)===0&&s!==null?(s.childLanes=0,s.pendingProps=o):s=cc(o,i,0,null),t=Vr(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Zh(n),e.memoizedState=$h,t):kd(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return U1(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return(o&1)===0&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=hr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=hr(a,s):(s=Vr(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?Zh(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=$h,i}return s=t.child,t=s.sibling,i=hr(s,{mode:"visible",children:i.children}),(e.mode&1)===0&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function kd(t,e){return e=cc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function gl(t,e,n,i){return i!==null&&Ed(i),Fs(e,t.child,null,n),t=kd(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function U1(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=ch(Error(ie(422))),gl(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=cc({mode:"visible",children:i.children},r,0,null),s=Vr(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,(e.mode&1)!==0&&Fs(e,t.child,null,o),e.child.memoizedState=Zh(o),e.memoizedState=$h,s);if((e.mode&1)===0)return gl(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(ie(419)),i=ch(s,i,void 0),gl(t,e,o,i)}if(a=(o&t.childLanes)!==0,_n||a){if(i=Ht,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=(r&(i.suspendedLanes|o))!==0?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Ii(t,r),ri(i,t,r,-1))}return Gd(),i=ch(Error(ie(421))),gl(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=$1.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Cn=ar(r.nextSibling),Rn=e,ft=!0,ni=null,t!==null&&(Hn[Vn++]=Ai,Hn[Vn++]=Ci,Hn[Vn++]=Wr,Ai=t.id,Ci=t.overflow,Wr=e),e=kd(e,i.children),e.flags|=4096,e)}function t0(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Vh(t.return,e,n)}function uh(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function Gg(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(cn(t,e,i.children,n),i=vt.current,(i&2)!==0)i=i&1|2,e.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&t0(t,n,e);else if(t.tag===19)t0(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(ct(vt,i),(e.mode&1)===0)e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Xl(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),uh(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Xl(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}uh(e,!0,n,null,s);break;case"together":uh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Tl(t,e){(e.mode&1)===0&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Ni(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Yr|=e.lanes,(n&e.childLanes)===0)return null;if(t!==null&&e.child!==t.child)throw Error(ie(153));if(e.child!==null){for(t=e.child,n=hr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=hr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function O1(t,e,n){switch(e.tag){case 3:Hg(e),ks();break;case 5:mg(e);break;case 1:Mn(e.type)&&zl(e);break;case 4:Rd(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;ct(Vl,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(ct(vt,vt.current&1),e.flags|=128,null):(n&e.child.childLanes)!==0?Vg(t,e,n):(ct(vt,vt.current&1),t=Ni(t,e,n),t!==null?t.sibling:null);ct(vt,vt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,(t.flags&128)!==0){if(i)return Gg(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),ct(vt,vt.current),i)break;return null;case 22:case 23:return e.lanes=0,zg(t,e,n)}return Ni(t,e,n)}var Wg,jh,Xg,Yg;Wg=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};jh=function(){};Xg=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Br(xi.current);var s=null;switch(n){case"input":r=yh(t,r),i=yh(t,i),s=[];break;case"select":r=_t({},r,{value:void 0}),i=_t({},i,{value:void 0}),s=[];break;case"textarea":r=Mh(t,r),i=Mh(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=kl)}Eh(n,i);var o;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Ko.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r?.[c],i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Ko.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&ut("scroll",t),s||a===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};Yg=function(t,e,n,i){n!==i&&(e.flags|=4)};function Oo(t,e){if(!ft)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Qt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function k1(t,e,n){var i=e.pendingProps;switch(Sd(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qt(e),null;case 1:return Mn(e.type)&&Fl(),Qt(e),null;case 3:return i=e.stateNode,zs(),ht(xn),ht(tn),Ld(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(pl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,ni!==null&&(rd(ni),ni=null))),jh(t,e),Qt(e),null;case 5:Pd(e);var r=Br(ua.current);if(n=e.type,t!==null&&e.stateNode!=null)Xg(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ie(166));return Qt(e),null}if(t=Br(xi.current),pl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[yi]=e,i[la]=s,t=(e.mode&1)!==0,n){case"dialog":ut("cancel",i),ut("close",i);break;case"iframe":case"object":case"embed":ut("load",i);break;case"video":case"audio":for(r=0;r<Vo.length;r++)ut(Vo[r],i);break;case"source":ut("error",i);break;case"img":case"image":case"link":ut("error",i),ut("load",i);break;case"details":ut("toggle",i);break;case"input":cm(i,s),ut("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},ut("invalid",i);break;case"textarea":hm(i,s),ut("invalid",i)}Eh(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&fl(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&fl(i.textContent,a,t),r=["children",""+a]):Ko.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&ut("scroll",i)}switch(n){case"input":tl(i),um(i,s,!0);break;case"textarea":tl(i),dm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=kl)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=x0(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[yi]=e,t[la]=i,Wg(t,e,!1,!1),e.stateNode=t;e:{switch(o=wh(n,i),n){case"dialog":ut("cancel",t),ut("close",t),r=i;break;case"iframe":case"object":case"embed":ut("load",t),r=i;break;case"video":case"audio":for(r=0;r<Vo.length;r++)ut(Vo[r],t);r=i;break;case"source":ut("error",t),r=i;break;case"img":case"image":case"link":ut("error",t),ut("load",t),r=i;break;case"details":ut("toggle",t),r=i;break;case"input":cm(t,i),r=yh(t,i),ut("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=_t({},i,{value:void 0}),ut("invalid",t);break;case"textarea":hm(t,i),r=Mh(t,i),ut("invalid",t);break;default:r=i}Eh(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?E0(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&M0(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Qo(t,l):typeof l=="number"&&Qo(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ko.hasOwnProperty(s)?l!=null&&s==="onScroll"&&ut("scroll",t):l!=null&&ad(t,s,l,o))}switch(n){case"input":tl(t),um(t,i,!1);break;case"textarea":tl(t),dm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+dr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Rs(t,!!i.multiple,s,!1):i.defaultValue!=null&&Rs(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=kl)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Qt(e),null;case 6:if(t&&e.stateNode!=null)Yg(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ie(166));if(n=Br(ua.current),Br(xi.current),pl(e)){if(i=e.stateNode,n=e.memoizedProps,i[yi]=e,(s=i.nodeValue!==n)&&(t=Rn,t!==null))switch(t.tag){case 3:fl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&fl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[yi]=e,e.stateNode=i}return Qt(e),null;case 13:if(ht(vt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(ft&&Cn!==null&&(e.mode&1)!==0&&(e.flags&128)===0)ug(),ks(),e.flags|=98560,s=!1;else if(s=pl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(ie(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ie(317));s[yi]=e}else ks(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Qt(e),s=!1}else ni!==null&&(rd(ni),ni=null),s=!0;if(!s)return e.flags&65536?e:null}return(e.flags&128)!==0?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,(e.mode&1)!==0&&(t===null||(vt.current&1)!==0?Dt===0&&(Dt=3):Gd())),e.updateQueue!==null&&(e.flags|=4),Qt(e),null);case 4:return zs(),jh(t,e),t===null&&oa(e.stateNode.containerInfo),Qt(e),null;case 10:return bd(e.type._context),Qt(e),null;case 17:return Mn(e.type)&&Fl(),Qt(e),null;case 19:if(ht(vt),s=e.memoizedState,s===null)return Qt(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Oo(s,!1);else{if(Dt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(o=Xl(t),o!==null){for(e.flags|=128,Oo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return ct(vt,vt.current&1|2),e.child}t=t.sibling}s.tail!==null&&At()>Hs&&(e.flags|=128,i=!0,Oo(s,!1),e.lanes=4194304)}else{if(!i)if(t=Xl(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Oo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!ft)return Qt(e),null}else 2*At()-s.renderingStartTime>Hs&&n!==1073741824&&(e.flags|=128,i=!0,Oo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=At(),e.sibling=null,n=vt.current,ct(vt,i?n&1|2:n&1),e):(Qt(e),null);case 22:case 23:return Vd(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&(e.mode&1)!==0?(An&1073741824)!==0&&(Qt(e),e.subtreeFlags&6&&(e.flags|=8192)):Qt(e),null;case 24:return null;case 25:return null}throw Error(ie(156,e.tag))}function F1(t,e){switch(Sd(e),e.tag){case 1:return Mn(e.type)&&Fl(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return zs(),ht(xn),ht(tn),Ld(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 5:return Pd(e),null;case 13:if(ht(vt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ie(340));ks()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return ht(vt),null;case 4:return zs(),null;case 10:return bd(e.type._context),null;case 22:case 23:return Vd(),null;case 24:return null;default:return null}}var vl=!1,en=!1,z1=typeof WeakSet=="function"?WeakSet:Set,ve=null;function As(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){St(t,e,i)}else n.current=null}function Jh(t,e,n){try{n()}catch(i){St(t,e,i)}}var n0=!1;function B1(t,e){if(Dh=Dl,t=J0(),xd(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,c=0,h=0,f=t,d=null;t:for(;;){for(var g;f!==n||r!==0&&f.nodeType!==3||(a=o+r),f!==s||i!==0&&f.nodeType!==3||(l=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(g=f.firstChild)!==null;)d=f,f=g;for(;;){if(f===t)break t;if(d===n&&++c===r&&(a=o),d===s&&++h===i&&(l=o),(g=f.nextSibling)!==null)break;f=d,d=f.parentNode}f=g}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Uh={focusedElem:t,selectionRange:n},Dl=!1,ve=e;ve!==null;)if(e=ve,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,ve=t;else for(;ve!==null;){e=ve;try{var _=e.alternate;if((e.flags&1024)!==0)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var x=_.memoizedProps,v=_.memoizedState,u=e.stateNode,m=u.getSnapshotBeforeUpdate(e.elementType===e.type?x:ei(e.type,x),v);u.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var p=e.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ie(163))}}catch(S){St(e,e.return,S)}if(t=e.sibling,t!==null){t.return=e.return,ve=t;break}ve=e.return}return _=n0,n0=!1,_}function Zo(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Jh(e,n,s)}r=r.next}while(r!==i)}}function ac(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Kh(t){var e=t.ref;if(e!==null){var n=t.stateNode;t.tag,t=n,typeof e=="function"?e(t):e.current=t}}function qg(t){var e=t.alternate;e!==null&&(t.alternate=null,qg(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[yi],delete e[la],delete e[Fh],delete e[S1],delete e[E1])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function $g(t){return t.tag===5||t.tag===3||t.tag===4}function i0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||$g(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Qh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=kl));else if(i!==4&&(t=t.child,t!==null))for(Qh(t,e,n),t=t.sibling;t!==null;)Qh(t,e,n),t=t.sibling}function ed(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(ed(t,e,n),t=t.sibling;t!==null;)ed(t,e,n),t=t.sibling}var Yt=null,ti=!1;function Ji(t,e,n){for(n=n.child;n!==null;)Zg(t,e,n),n=n.sibling}function Zg(t,e,n){if(_i&&typeof _i.onCommitFiberUnmount=="function")try{_i.onCommitFiberUnmount(Ql,n)}catch{}switch(n.tag){case 5:en||As(n,e);case 6:var i=Yt,r=ti;Yt=null,Ji(t,e,n),Yt=i,ti=r,Yt!==null&&(ti?(t=Yt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Yt.removeChild(n.stateNode));break;case 18:Yt!==null&&(ti?(t=Yt,n=n.stateNode,t.nodeType===8?ih(t.parentNode,n):t.nodeType===1&&ih(t,n),ia(t)):ih(Yt,n.stateNode));break;case 4:i=Yt,r=ti,Yt=n.stateNode.containerInfo,ti=!0,Ji(t,e,n),Yt=i,ti=r;break;case 0:case 11:case 14:case 15:if(!en&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&((s&2)!==0||(s&4)!==0)&&Jh(n,e,o),r=r.next}while(r!==i)}Ji(t,e,n);break;case 1:if(!en&&(As(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){St(n,e,a)}Ji(t,e,n);break;case 21:Ji(t,e,n);break;case 22:n.mode&1?(en=(i=en)||n.memoizedState!==null,Ji(t,e,n),en=i):Ji(t,e,n);break;default:Ji(t,e,n)}}function r0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new z1),e.forEach(function(i){var r=Z1.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Qn(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Yt=a.stateNode,ti=!1;break e;case 3:Yt=a.stateNode.containerInfo,ti=!0;break e;case 4:Yt=a.stateNode.containerInfo,ti=!0;break e}a=a.return}if(Yt===null)throw Error(ie(160));Zg(s,o,r),Yt=null,ti=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){St(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)jg(e,t),e=e.sibling}function jg(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Qn(e,t),gi(t),i&4){try{Zo(3,t,t.return),ac(3,t)}catch(x){St(t,t.return,x)}try{Zo(5,t,t.return)}catch(x){St(t,t.return,x)}}break;case 1:Qn(e,t),gi(t),i&512&&n!==null&&As(n,n.return);break;case 5:if(Qn(e,t),gi(t),i&512&&n!==null&&As(n,n.return),t.flags&32){var r=t.stateNode;try{Qo(r,"")}catch(x){St(t,t.return,x)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&y0(r,s),wh(a,o);var c=wh(a,s);for(o=0;o<l.length;o+=2){var h=l[o],f=l[o+1];h==="style"?E0(r,f):h==="dangerouslySetInnerHTML"?M0(r,f):h==="children"?Qo(r,f):ad(r,h,f,c)}switch(a){case"input":_h(r,s);break;case"textarea":_0(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var g=s.value;g!=null?Rs(r,!!s.multiple,g,!1):d!==!!s.multiple&&(s.defaultValue!=null?Rs(r,!!s.multiple,s.defaultValue,!0):Rs(r,!!s.multiple,s.multiple?[]:"",!1))}r[la]=s}catch(x){St(t,t.return,x)}}break;case 6:if(Qn(e,t),gi(t),i&4){if(t.stateNode===null)throw Error(ie(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(x){St(t,t.return,x)}}break;case 3:if(Qn(e,t),gi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ia(e.containerInfo)}catch(x){St(t,t.return,x)}break;case 4:Qn(e,t),gi(t);break;case 13:Qn(e,t),gi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Bd=At())),i&4&&r0(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(en=(c=en)||h,Qn(e,t),en=c):Qn(e,t),gi(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!h&&(t.mode&1)!==0)for(ve=t,h=t.child;h!==null;){for(f=ve=h;ve!==null;){switch(d=ve,g=d.child,d.tag){case 0:case 11:case 14:case 15:Zo(4,d,d.return);break;case 1:As(d,d.return);var _=d.stateNode;if(typeof _.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(x){St(i,n,x)}}break;case 5:As(d,d.return);break;case 22:if(d.memoizedState!==null){o0(f);continue}}g!==null?(g.return=d,ve=g):o0(f)}h=h.sibling}e:for(h=null,f=t;;){if(f.tag===5){if(h===null){h=f;try{r=f.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=S0("display",o))}catch(x){St(t,t.return,x)}}}else if(f.tag===6){if(h===null)try{f.stateNode.nodeValue=c?"":f.memoizedProps}catch(x){St(t,t.return,x)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;h===f&&(h=null),f=f.return}h===f&&(h=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Qn(e,t),gi(t),i&4&&r0(t);break;case 21:break;default:Qn(e,t),gi(t)}}function gi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if($g(n)){var i=n;break e}n=n.return}throw Error(ie(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Qo(r,""),i.flags&=-33);var s=i0(t);ed(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=i0(t);Qh(t,a,o);break;default:throw Error(ie(161))}}catch(l){St(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function H1(t,e,n){ve=t,Jg(t,e,n)}function Jg(t,e,n){for(var i=(t.mode&1)!==0;ve!==null;){var r=ve,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||vl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||en;a=vl;var c=en;if(vl=o,(en=l)&&!c)for(ve=r;ve!==null;)o=ve,l=o.child,o.tag===22&&o.memoizedState!==null?a0(r):l!==null?(l.return=o,ve=l):a0(r);for(;s!==null;)ve=s,Jg(s,e,n),s=s.sibling;ve=r,vl=a,en=c}s0(t,e,n)}else(r.subtreeFlags&8772)!==0&&s!==null?(s.return=r,ve=s):s0(t,e,n)}}function s0(t){for(;ve!==null;){var e=ve;if((e.flags&8772)!==0){var n=e.alternate;try{if((e.flags&8772)!==0)switch(e.tag){case 0:case 11:case 15:en||ac(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!en)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:ei(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Gm(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Gm(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var h=c.memoizedState;if(h!==null){var f=h.dehydrated;f!==null&&ia(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ie(163))}en||e.flags&512&&Kh(e)}catch(d){St(e,e.return,d)}}if(e===t){ve=null;break}if(n=e.sibling,n!==null){n.return=e.return,ve=n;break}ve=e.return}}function o0(t){for(;ve!==null;){var e=ve;if(e===t){ve=null;break}var n=e.sibling;if(n!==null){n.return=e.return,ve=n;break}ve=e.return}}function a0(t){for(;ve!==null;){var e=ve;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{ac(4,e)}catch(l){St(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){St(e,r,l)}}var s=e.return;try{Kh(e)}catch(l){St(e,s,l)}break;case 5:var o=e.return;try{Kh(e)}catch(l){St(e,o,l)}}}catch(l){St(e,e.return,l)}if(e===t){ve=null;break}var a=e.sibling;if(a!==null){a.return=e.return,ve=a;break}ve=e.return}}var V1=Math.ceil,$l=Di.ReactCurrentDispatcher,Fd=Di.ReactCurrentOwner,Wn=Di.ReactCurrentBatchConfig,Ke=0,Ht=null,Pt=null,qt=0,An=0,Cs=mr(0),Dt=0,pa=null,Yr=0,lc=0,zd=0,jo=null,yn=null,Bd=0,Hs=1/0,Ti=null,Zl=!1,td=null,cr=null,yl=!1,ir=null,jl=0,Jo=0,nd=null,bl=-1,Al=0;function un(){return(Ke&6)!==0?At():bl!==-1?bl:bl=At()}function ur(t){return(t.mode&1)===0?1:(Ke&2)!==0&&qt!==0?qt&-qt:T1.transition!==null?(Al===0&&(Al=U0()),Al):(t=tt,t!==0||(t=window.event,t=t===void 0?16:V0(t.type)),t)}function ri(t,e,n,i){if(50<Jo)throw Jo=0,nd=null,Error(ie(185));ma(t,n,i),((Ke&2)===0||t!==Ht)&&(t===Ht&&((Ke&2)===0&&(lc|=n),Dt===4&&tr(t,qt)),Sn(t,i),n===1&&Ke===0&&(e.mode&1)===0&&(Hs=At()+500,rc&&gr()))}function Sn(t,e){var n=t.callbackNode;Ax(t,e);var i=Nl(t,t===Ht?qt:0);if(i===0)n!==null&&mm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&mm(n),e===1)t.tag===0?w1(l0.bind(null,t)):ag(l0.bind(null,t)),x1(function(){(Ke&6)===0&&gr()}),n=null;else{switch(O0(i)){case 1:n=dd;break;case 4:n=N0;break;case 16:n=Il;break;case 536870912:n=D0;break;default:n=Il}n=sv(n,Kg.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function Kg(t,e){if(bl=-1,Al=0,(Ke&6)!==0)throw Error(ie(327));var n=t.callbackNode;if(Ds()&&t.callbackNode!==n)return null;var i=Nl(t,t===Ht?qt:0);if(i===0)return null;if((i&30)!==0||(i&t.expiredLanes)!==0||e)e=Jl(t,i);else{e=i;var r=Ke;Ke|=2;var s=ev();(Ht!==t||qt!==e)&&(Ti=null,Hs=At()+500,Hr(t,e));do try{X1();break}catch(a){Qg(t,a)}while(!0);Td(),$l.current=s,Ke=r,Pt!==null?e=0:(Ht=null,qt=0,e=Dt)}if(e!==0){if(e===2&&(r=Rh(t),r!==0&&(i=r,e=id(t,r))),e===1)throw n=pa,Hr(t,0),tr(t,i),Sn(t,At()),n;if(e===6)tr(t,i);else{if(r=t.current.alternate,(i&30)===0&&!G1(r)&&(e=Jl(t,i),e===2&&(s=Rh(t),s!==0&&(i=s,e=id(t,s))),e===1))throw n=pa,Hr(t,0),tr(t,i),Sn(t,At()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(ie(345));case 2:kr(t,yn,Ti);break;case 3:if(tr(t,i),(i&130023424)===i&&(e=Bd+500-At(),10<e)){if(Nl(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){un(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=kh(kr.bind(null,t,yn,Ti),e);break}kr(t,yn,Ti);break;case 4:if(tr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-ii(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=At()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*V1(i/1960))-i,10<i){t.timeoutHandle=kh(kr.bind(null,t,yn,Ti),i);break}kr(t,yn,Ti);break;case 5:kr(t,yn,Ti);break;default:throw Error(ie(329))}}}return Sn(t,At()),t.callbackNode===n?Kg.bind(null,t):null}function id(t,e){var n=jo;return t.current.memoizedState.isDehydrated&&(Hr(t,e).flags|=256),t=Jl(t,e),t!==2&&(e=yn,yn=n,e!==null&&rd(e)),t}function rd(t){yn===null?yn=t:yn.push.apply(yn,t)}function G1(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!si(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function tr(t,e){for(e&=~zd,e&=~lc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-ii(e),i=1<<n;t[n]=-1,e&=~i}}function l0(t){if((Ke&6)!==0)throw Error(ie(327));Ds();var e=Nl(t,0);if((e&1)===0)return Sn(t,At()),null;var n=Jl(t,e);if(t.tag!==0&&n===2){var i=Rh(t);i!==0&&(e=i,n=id(t,i))}if(n===1)throw n=pa,Hr(t,0),tr(t,e),Sn(t,At()),n;if(n===6)throw Error(ie(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,kr(t,yn,Ti),Sn(t,At()),null}function Hd(t,e){var n=Ke;Ke|=1;try{return t(e)}finally{Ke=n,Ke===0&&(Hs=At()+500,rc&&gr())}}function qr(t){ir!==null&&ir.tag===0&&(Ke&6)===0&&Ds();var e=Ke;Ke|=1;var n=Wn.transition,i=tt;try{if(Wn.transition=null,tt=1,t)return t()}finally{tt=i,Wn.transition=n,Ke=e,(Ke&6)===0&&gr()}}function Vd(){An=Cs.current,ht(Cs)}function Hr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,_1(n)),Pt!==null)for(n=Pt.return;n!==null;){var i=n;switch(Sd(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Fl();break;case 3:zs(),ht(xn),ht(tn),Ld();break;case 5:Pd(i);break;case 4:zs();break;case 13:ht(vt);break;case 19:ht(vt);break;case 10:bd(i.type._context);break;case 22:case 23:Vd()}n=n.return}if(Ht=t,Pt=t=hr(t.current,null),qt=An=e,Dt=0,pa=null,zd=lc=Yr=0,yn=jo=null,zr!==null){for(e=0;e<zr.length;e++)if(n=zr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}zr=null}return t}function Qg(t,e){do{var n=Pt;try{if(Td(),El.current=ql,Yl){for(var i=yt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Yl=!1}if(Xr=0,Bt=Nt=yt=null,$o=!1,ha=0,Fd.current=null,n===null||n.return===null){Dt=1,pa=e,Pt=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=qt,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,h=a,f=h.tag;if((h.mode&1)===0&&(f===0||f===11||f===15)){var d=h.alternate;d?(h.updateQueue=d.updateQueue,h.memoizedState=d.memoizedState,h.lanes=d.lanes):(h.updateQueue=null,h.memoizedState=null)}var g=Zm(o);if(g!==null){g.flags&=-257,jm(g,o,a,s,e),g.mode&1&&$m(s,c,e),e=g,l=c;var _=e.updateQueue;if(_===null){var x=new Set;x.add(l),e.updateQueue=x}else _.add(l);break e}else{if((e&1)===0){$m(s,c,e),Gd();break e}l=Error(ie(426))}}else if(ft&&a.mode&1){var v=Zm(o);if(v!==null){(v.flags&65536)===0&&(v.flags|=256),jm(v,o,a,s,e),Ed(Bs(l,a));break e}}s=l=Bs(l,a),Dt!==4&&(Dt=2),jo===null?jo=[s]:jo.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var u=Og(s,l,e);Vm(s,u);break e;case 1:a=l;var m=s.type,p=s.stateNode;if((s.flags&128)===0&&(typeof m.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(cr===null||!cr.has(p)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=kg(s,a,e);Vm(s,S);break e}}s=s.return}while(s!==null)}nv(n)}catch(A){e=A,Pt===n&&n!==null&&(Pt=n=n.return);continue}break}while(!0)}function ev(){var t=$l.current;return $l.current=ql,t===null?ql:t}function Gd(){(Dt===0||Dt===3||Dt===2)&&(Dt=4),Ht===null||(Yr&268435455)===0&&(lc&268435455)===0||tr(Ht,qt)}function Jl(t,e){var n=Ke;Ke|=2;var i=ev();(Ht!==t||qt!==e)&&(Ti=null,Hr(t,e));do try{W1();break}catch(r){Qg(t,r)}while(!0);if(Td(),Ke=n,$l.current=i,Pt!==null)throw Error(ie(261));return Ht=null,qt=0,Dt}function W1(){for(;Pt!==null;)tv(Pt)}function X1(){for(;Pt!==null&&!yx();)tv(Pt)}function tv(t){var e=rv(t.alternate,t,An);t.memoizedProps=t.pendingProps,e===null?nv(t):Pt=e,Fd.current=null}function nv(t){var e=t;do{var n=e.alternate;if(t=e.return,(e.flags&32768)===0){if(n=k1(n,e,An),n!==null){Pt=n;return}}else{if(n=F1(n,e),n!==null){n.flags&=32767,Pt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Dt=6,Pt=null;return}}if(e=e.sibling,e!==null){Pt=e;return}Pt=e=t}while(e!==null);Dt===0&&(Dt=5)}function kr(t,e,n){var i=tt,r=Wn.transition;try{Wn.transition=null,tt=1,Y1(t,e,n,i)}finally{Wn.transition=r,tt=i}return null}function Y1(t,e,n,i){do Ds();while(ir!==null);if((Ke&6)!==0)throw Error(ie(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(ie(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(Cx(t,s),t===Ht&&(Pt=Ht=null,qt=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||yl||(yl=!0,sv(Il,function(){return Ds(),null})),s=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||s){s=Wn.transition,Wn.transition=null;var o=tt;tt=1;var a=Ke;Ke|=4,Fd.current=null,B1(t,n),jg(n,t),p1(Uh),Dl=!!Dh,Uh=Dh=null,t.current=n,H1(n,t,r),_x(),Ke=a,tt=o,Wn.transition=s}else t.current=n;if(yl&&(yl=!1,ir=t,jl=r),s=t.pendingLanes,s===0&&(cr=null),Sx(n.stateNode,i),Sn(t,At()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Zl)throw Zl=!1,t=td,td=null,t;return(jl&1)!==0&&t.tag!==0&&Ds(),s=t.pendingLanes,(s&1)!==0?t===nd?Jo++:(Jo=0,nd=t):Jo=0,gr(),null}function Ds(){if(ir!==null){var t=O0(jl),e=Wn.transition,n=tt;try{if(Wn.transition=null,tt=16>t?16:t,ir===null)var i=!1;else{if(t=ir,ir=null,jl=0,(Ke&6)!==0)throw Error(ie(331));var r=Ke;for(Ke|=4,ve=t.current;ve!==null;){var s=ve,o=s.child;if((ve.flags&16)!==0){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(ve=c;ve!==null;){var h=ve;switch(h.tag){case 0:case 11:case 15:Zo(8,h,s)}var f=h.child;if(f!==null)f.return=h,ve=f;else for(;ve!==null;){h=ve;var d=h.sibling,g=h.return;if(qg(h),h===c){ve=null;break}if(d!==null){d.return=g,ve=d;break}ve=g}}}var _=s.alternate;if(_!==null){var x=_.child;if(x!==null){_.child=null;do{var v=x.sibling;x.sibling=null,x=v}while(x!==null)}}ve=s}}if((s.subtreeFlags&2064)!==0&&o!==null)o.return=s,ve=o;else e:for(;ve!==null;){if(s=ve,(s.flags&2048)!==0)switch(s.tag){case 0:case 11:case 15:Zo(9,s,s.return)}var u=s.sibling;if(u!==null){u.return=s.return,ve=u;break e}ve=s.return}}var m=t.current;for(ve=m;ve!==null;){o=ve;var p=o.child;if((o.subtreeFlags&2064)!==0&&p!==null)p.return=o,ve=p;else e:for(o=m;ve!==null;){if(a=ve,(a.flags&2048)!==0)try{switch(a.tag){case 0:case 11:case 15:ac(9,a)}}catch(A){St(a,a.return,A)}if(a===o){ve=null;break e}var S=a.sibling;if(S!==null){S.return=a.return,ve=S;break e}ve=a.return}}if(Ke=r,gr(),_i&&typeof _i.onPostCommitFiberRoot=="function")try{_i.onPostCommitFiberRoot(Ql,t)}catch{}i=!0}return i}finally{tt=n,Wn.transition=e}}return!1}function c0(t,e,n){e=Bs(n,e),e=Og(t,e,1),t=lr(t,e,1),e=un(),t!==null&&(ma(t,1,e),Sn(t,e))}function St(t,e,n){if(t.tag===3)c0(t,t,n);else for(;e!==null;){if(e.tag===3){c0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(cr===null||!cr.has(i))){t=Bs(n,t),t=kg(e,t,1),e=lr(e,t,1),t=un(),e!==null&&(ma(e,1,t),Sn(e,t));break}}e=e.return}}function q1(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=un(),t.pingedLanes|=t.suspendedLanes&n,Ht===t&&(qt&n)===n&&(Dt===4||Dt===3&&(qt&130023424)===qt&&500>At()-Bd?Hr(t,0):zd|=n),Sn(t,e)}function iv(t,e){e===0&&((t.mode&1)===0?e=1:(e=rl,rl<<=1,(rl&130023424)===0&&(rl=4194304)));var n=un();t=Ii(t,e),t!==null&&(ma(t,e,n),Sn(t,n))}function $1(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),iv(t,n)}function Z1(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(ie(314))}i!==null&&i.delete(e),iv(t,n)}var rv;rv=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||xn.current)_n=!0;else{if((t.lanes&n)===0&&(e.flags&128)===0)return _n=!1,O1(t,e,n);_n=(t.flags&131072)!==0}else _n=!1,ft&&(e.flags&1048576)!==0&&lg(e,Hl,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Tl(t,e),t=e.pendingProps;var r=Os(e,tn.current);Ns(e,n),r=Nd(null,e,i,t,r,n);var s=Dd();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Mn(i)?(s=!0,zl(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Cd(e),r.updater=oc,e.stateNode=r,r._reactInternals=e,Wh(e,i,t,n),e=qh(null,e,i,!0,s,n)):(e.tag=0,ft&&s&&Md(e),cn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Tl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=J1(i),t=ei(i,t),r){case 0:e=Yh(null,e,i,t,n);break e;case 1:e=Qm(null,e,i,t,n);break e;case 11:e=Jm(null,e,i,t,n);break e;case 14:e=Km(null,e,i,ei(i.type,t),n);break e}throw Error(ie(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ei(i,r),Yh(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ei(i,r),Qm(t,e,i,r,n);case 3:e:{if(Hg(e),t===null)throw Error(ie(387));i=e.pendingProps,s=e.memoizedState,r=s.element,pg(t,e),Wl(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Bs(Error(ie(423)),e),e=e0(t,e,i,n,r);break e}else if(i!==r){r=Bs(Error(ie(424)),e),e=e0(t,e,i,n,r);break e}else for(Cn=ar(e.stateNode.containerInfo.firstChild),Rn=e,ft=!0,ni=null,n=dg(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ks(),i===r){e=Ni(t,e,n);break e}cn(t,e,i,n)}e=e.child}return e;case 5:return mg(e),t===null&&Hh(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Oh(i,r)?o=null:s!==null&&Oh(i,s)&&(e.flags|=32),Bg(t,e),cn(t,e,o,n),e.child;case 6:return t===null&&Hh(e),null;case 13:return Vg(t,e,n);case 4:return Rd(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Fs(e,null,i,n):cn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ei(i,r),Jm(t,e,i,r,n);case 7:return cn(t,e,e.pendingProps,n),e.child;case 8:return cn(t,e,e.pendingProps.children,n),e.child;case 12:return cn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,ct(Vl,i._currentValue),i._currentValue=o,s!==null)if(si(s.value,o)){if(s.children===r.children&&!xn.current){e=Ni(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Ri(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var h=c.pending;h===null?l.next=l:(l.next=h.next,h.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Vh(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(ie(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Vh(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}cn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Ns(e,n),r=Xn(r),i=i(r),e.flags|=1,cn(t,e,i,n),e.child;case 14:return i=e.type,r=ei(i,e.pendingProps),r=ei(i.type,r),Km(t,e,i,r,n);case 15:return Fg(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ei(i,r),Tl(t,e),e.tag=1,Mn(i)?(t=!0,zl(e)):t=!1,Ns(e,n),Ug(e,i,r),Wh(e,i,r,n),qh(null,e,i,!0,t,n);case 19:return Gg(t,e,n);case 22:return zg(t,e,n)}throw Error(ie(156,e.tag))};function sv(t,e){return I0(t,e)}function j1(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Gn(t,e,n,i){return new j1(t,e,n,i)}function Wd(t){return t=t.prototype,!(!t||!t.isReactComponent)}function J1(t){if(typeof t=="function")return Wd(t)?1:0;if(t!=null){if(t=t.$$typeof,t===cd)return 11;if(t===ud)return 14}return 2}function hr(t,e){var n=t.alternate;return n===null?(n=Gn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Cl(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")Wd(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case ys:return Vr(n.children,r,s,e);case ld:o=8,r|=8;break;case ph:return t=Gn(12,n,e,r|2),t.elementType=ph,t.lanes=s,t;case mh:return t=Gn(13,n,e,r),t.elementType=mh,t.lanes=s,t;case gh:return t=Gn(19,n,e,r),t.elementType=gh,t.lanes=s,t;case m0:return cc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case f0:o=10;break e;case p0:o=9;break e;case cd:o=11;break e;case ud:o=14;break e;case Ki:o=16,i=null;break e}throw Error(ie(130,t==null?t:typeof t,""))}return e=Gn(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Vr(t,e,n,i){return t=Gn(7,t,i,e),t.lanes=n,t}function cc(t,e,n,i){return t=Gn(22,t,i,e),t.elementType=m0,t.lanes=n,t.stateNode={isHidden:!1},t}function hh(t,e,n){return t=Gn(6,t,null,e),t.lanes=n,t}function dh(t,e,n){return e=Gn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function K1(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Zu(0),this.expirationTimes=Zu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Zu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Xd(t,e,n,i,r,s,o,a,l){return t=new K1(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Gn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Cd(s),t}function Q1(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:vs,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function ov(t){if(!t)return fr;t=t._reactInternals;e:{if(Zr(t)!==t||t.tag!==1)throw Error(ie(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Mn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ie(171))}if(t.tag===1){var n=t.type;if(Mn(n))return og(t,n,e)}return e}function av(t,e,n,i,r,s,o,a,l){return t=Xd(n,i,!0,t,r,s,o,a,l),t.context=ov(null),n=t.current,i=un(),r=ur(n),s=Ri(i,r),s.callback=e??null,lr(n,s,r),t.current.lanes=r,ma(t,r,i),Sn(t,i),t}function uc(t,e,n,i){var r=e.current,s=un(),o=ur(r);return n=ov(n),e.context===null?e.context=n:e.pendingContext=n,e=Ri(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=lr(r,e,o),t!==null&&(ri(t,r,o,s),Sl(t,r,o)),o}function Kl(t){return t=t.current,t.child?(t.child.tag===5,t.child.stateNode):null}function u0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Yd(t,e){u0(t,e),(t=t.alternate)&&u0(t,e)}function eM(){return null}var lv=typeof reportError=="function"?reportError:function(t){console.error(t)};function qd(t){this._internalRoot=t}hc.prototype.render=qd.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ie(409));uc(t,e,null,null)};hc.prototype.unmount=qd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;qr(function(){uc(null,t,null,null)}),e[Li]=null}};function hc(t){this._internalRoot=t}hc.prototype.unstable_scheduleHydration=function(t){if(t){var e=z0();t={blockedOn:null,target:t,priority:e};for(var n=0;n<er.length&&e!==0&&e<er[n].priority;n++);er.splice(n,0,t),n===0&&H0(t)}};function $d(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function dc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function h0(){}function tM(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Kl(o);s.call(c)}}var o=av(e,i,t,0,null,!1,!1,"",h0);return t._reactRootContainer=o,t[Li]=o.current,oa(t.nodeType===8?t.parentNode:t),qr(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=Kl(l);a.call(c)}}var l=Xd(t,0,!1,null,null,!1,!1,"",h0);return t._reactRootContainer=l,t[Li]=l.current,oa(t.nodeType===8?t.parentNode:t),qr(function(){uc(e,l,n,i)}),l}function fc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Kl(o);a.call(l)}}uc(e,o,t,r)}else o=tM(n,e,t,r,i);return Kl(o)}k0=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Ho(e.pendingLanes);n!==0&&(fd(e,n|1),Sn(e,At()),(Ke&6)===0&&(Hs=At()+500,gr()))}break;case 13:qr(function(){var i=Ii(t,1);if(i!==null){var r=un();ri(i,t,1,r)}}),Yd(t,1)}};pd=function(t){if(t.tag===13){var e=Ii(t,134217728);if(e!==null){var n=un();ri(e,t,134217728,n)}Yd(t,134217728)}};F0=function(t){if(t.tag===13){var e=ur(t),n=Ii(t,e);if(n!==null){var i=un();ri(n,t,e,i)}Yd(t,e)}};z0=function(){return tt};B0=function(t,e){var n=tt;try{return tt=t,e()}finally{tt=n}};bh=function(t,e,n){switch(e){case"input":if(_h(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=ic(i);if(!r)throw Error(ie(90));v0(i),_h(i,r)}}}break;case"textarea":_0(t,n);break;case"select":e=n.value,e!=null&&Rs(t,!!n.multiple,e,!1)}};b0=Hd;A0=qr;var nM={usingClientEntryPoint:!1,Events:[va,Ss,ic,w0,T0,Hd]},ko={findFiberByHostInstance:Fr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},iM={bundleType:ko.bundleType,version:ko.version,rendererPackageName:ko.rendererPackageName,rendererConfig:ko.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Di.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=P0(t),t===null?null:t.stateNode},findFiberByHostInstance:ko.findFiberByHostInstance||eM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Fo=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Fo.isDisabled&&Fo.supportsFiber))try{Ql=Fo.inject(iM),_i=Fo}catch{}var Fo;In.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=nM;In.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!$d(e))throw Error(ie(200));return Q1(t,e,null,n)};In.createRoot=function(t,e){if(!$d(t))throw Error(ie(299));var n=!1,i="",r=lv;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Xd(t,1,!1,null,null,n,!1,i,r),t[Li]=e.current,oa(t.nodeType===8?t.parentNode:t),new qd(e)};In.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ie(188)):(t=Object.keys(t).join(","),Error(ie(268,t)));return t=P0(e),t=t===null?null:t.stateNode,t};In.flushSync=function(t){return qr(t)};In.hydrate=function(t,e,n){if(!dc(e))throw Error(ie(200));return fc(null,t,e,!0,n)};In.hydrateRoot=function(t,e,n){if(!$d(t))throw Error(ie(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=lv;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=av(e,null,t,1,n??null,r,!1,s,o),t[Li]=e.current,oa(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new hc(e)};In.render=function(t,e,n){if(!dc(e))throw Error(ie(200));return fc(null,t,e,!1,n)};In.unmountComponentAtNode=function(t){if(!dc(t))throw Error(ie(40));return t._reactRootContainer?(qr(function(){fc(null,null,t,!1,function(){t._reactRootContainer=null,t[Li]=null})}),!0):!1};In.unstable_batchedUpdates=Hd;In.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!dc(n))throw Error(ie(200));if(t==null||t._reactInternals===void 0)throw Error(ie(38));return fc(t,e,n,!1,i)};In.version="18.3.1-next-f1338f8080-20240426"});var dv=Dr((W2,hv)=>{"use strict";function uv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(uv)}catch(t){console.error(t)}}uv(),hv.exports=cv()});var pv=Dr(Zd=>{"use strict";var fv=dv();Zd.createRoot=fv.createRoot,Zd.hydrateRoot=fv.hydrateRoot;var X2});var C_=Pu($a()),R_=Pu(pv());var T=Pu($a());var rM=0,mv=1,sM=2;var Vy=1,oM=2,Bi=3,Ar=0,En=1,vn=2;var wr=0,po=1,gv=2,vv=3,yv=4,aM=5,ts=100,lM=101,cM=102,_v=103,xv=104,uM=200,hM=201,dM=202,fM=203,Cf=204,Rf=205,pM=206,mM=207,gM=208,vM=209,yM=210,_M=211,xM=212,MM=213,SM=214,EM=0,wM=1,TM=2,Hc=3,bM=4,AM=5,CM=6,RM=7,fp=0,PM=1,LM=2,Tr=0,IM=1,NM=2,DM=3,UM=4,OM=5,kM=6;var Gy=300,vo=301,yo=302,Pf=303,Lf=304,vu=306,If=1e3,ci=1001,Nf=1002,pn=1003,Mv=1004;var jd=1005;var $n=1006,FM=1007;var Ia=1008;var br=1009,zM=1010,BM=1011,pp=1012,Wy=1013,Sr=1014,Er=1015,Na=1016,Xy=1017,Yy=1018,rs=1020,HM=1021,ui=1023,VM=1024,GM=1025,ss=1026,_o=1027,WM=1028,qy=1029,XM=1030,$y=1031,Zy=1033,Jd=33776,Kd=33777,Qd=33778,ef=33779,Sv=35840,Ev=35841,wv=35842,Tv=35843,jy=36196,bv=37492,Av=37496,Cv=37808,Rv=37809,Pv=37810,Lv=37811,Iv=37812,Nv=37813,Dv=37814,Uv=37815,Ov=37816,kv=37817,Fv=37818,zv=37819,Bv=37820,Hv=37821,tf=36492,Vv=36494,Gv=36495,YM=36283,Wv=36284,Xv=36285,Yv=36286;var Vc=2300,Gc=2301,nf=2302,qv=2400,$v=2401,Zv=2402;var Jy=3e3,os=3001,qM=3200,$M=3201,Ky=0,ZM=1,Zn="",Et="srgb",Wi="srgb-linear",mp="display-p3",yu="display-p3-linear",Wc="linear",dt="srgb",Xc="rec709",Yc="p3";var Ws=7680;var jv=519,jM=512,JM=513,KM=514,Qy=515,QM=516,eS=517,tS=518,nS=519,Df=35044;var Jv="300 es",Uf=1035,Vi=2e3,qc=2001,Cr=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kv=1234567,Ca=Math.PI/180,Da=180/Math.PI;function Gi(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[t&255]+nn[t>>8&255]+nn[t>>16&255]+nn[t>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[n&63|128]+nn[n>>8&255]+"-"+nn[n>>16&255]+nn[n>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function mn(t,e,n){return Math.max(e,Math.min(n,t))}function gp(t,e){return(t%e+e)%e}function iS(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function rS(t,e,n){return t!==e?(n-t)/(e-t):0}function Ra(t,e,n){return(1-n)*t+n*e}function sS(t,e,n,i){return Ra(t,e,1-Math.exp(-n*i))}function oS(t,e=1){return e-Math.abs(gp(t,e*2)-e)}function aS(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function lS(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function cS(t,e){return t+Math.floor(Math.random()*(e-t+1))}function uS(t,e){return t+Math.random()*(e-t)}function hS(t){return t*(.5-Math.random())}function dS(t){t!==void 0&&(Kv=t);let e=Kv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fS(t){return t*Ca}function pS(t){return t*Da}function Of(t){return(t&t-1)===0&&t!==0}function mS(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function $c(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function gS(t,e,n,i,r){let s=Math.cos,o=Math.sin,a=s(n/2),l=o(n/2),c=s((e+i)/2),h=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),g=s((i-e)/2),_=o((i-e)/2);switch(r){case"XYX":t.set(a*h,l*f,l*d,a*c);break;case"YZY":t.set(l*d,a*h,l*f,a*c);break;case"ZXZ":t.set(l*f,l*d,a*h,a*c);break;case"XZX":t.set(a*h,l*_,l*g,a*c);break;case"YXY":t.set(l*g,a*h,l*_,a*c);break;case"ZYZ":t.set(l*_,l*g,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Si(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function it(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var e_={DEG2RAD:Ca,RAD2DEG:Da,generateUUID:Gi,clamp:mn,euclideanModulo:gp,mapLinear:iS,inverseLerp:rS,lerp:Ra,damp:sS,pingpong:oS,smoothstep:aS,smootherstep:lS,randInt:cS,randFloat:uS,randFloatSpread:hS,seededRandom:dS,degToRad:fS,radToDeg:pS,isPowerOfTwo:Of,ceilPowerOfTwo:mS,floorPowerOfTwo:$c,setQuaternionFromProperEuler:gS,normalize:it,denormalize:Si},Oe=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(mn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class t{constructor(e,n,i,r,s,o,a,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],g=i[5],_=i[8],x=r[0],v=r[3],u=r[6],m=r[1],p=r[4],S=r[7],A=r[2],b=r[5],C=r[8];return s[0]=o*x+a*m+l*A,s[3]=o*v+a*p+l*b,s[6]=o*u+a*S+l*C,s[1]=c*x+h*m+f*A,s[4]=c*v+h*p+f*b,s[7]=c*u+h*S+f*C,s[2]=d*x+g*m+_*A,s[5]=d*v+g*p+_*b,s[8]=d*u+g*S+_*C,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return n*o*h-n*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,d=a*l-h*s,g=c*s-o*l,_=n*f+i*d+r*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return e[0]=f*x,e[1]=(r*c-h*i)*x,e[2]=(a*i-r*o)*x,e[3]=d*x,e[4]=(h*n-r*l)*x,e[5]=(r*s-a*n)*x,e[6]=g*x,e[7]=(i*l-c*n)*x,e[8]=(o*n-i*s)*x,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(rf.makeScale(e,n)),this}rotate(e){return this.premultiply(rf.makeRotation(-e)),this}translate(e,n){return this.premultiply(rf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rf=new Ye;function t_(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Zc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function vS(){let t=Zc("canvas");return t.style.display="block",t}var Qv={};function Pa(t){t in Qv||(Qv[t]=!0,console.warn(t))}var ey=new Ye().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ty=new Ye().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),pc={[Wi]:{transfer:Wc,primaries:Xc,toReference:t=>t,fromReference:t=>t},[Et]:{transfer:dt,primaries:Xc,toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[yu]:{transfer:Wc,primaries:Yc,toReference:t=>t.applyMatrix3(ty),fromReference:t=>t.applyMatrix3(ey)},[mp]:{transfer:dt,primaries:Yc,toReference:t=>t.convertSRGBToLinear().applyMatrix3(ty),fromReference:t=>t.applyMatrix3(ey).convertLinearToSRGB()}},yS=new Set([Wi,yu]),rt={enabled:!0,_workingColorSpace:Wi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!yS.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;let i=pc[e].toReference,r=pc[n].fromReference;return r(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return pc[t].primaries},getTransfer:function(t){return t===Zn?Wc:pc[t].transfer}};function mo(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function sf(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Xs,jc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xs===void 0&&(Xs=Zc("canvas")),Xs.width=e.width,Xs.height=e.height;let i=Xs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Xs}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=Zc("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=mo(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(mo(n[i]/255)*255):n[i]=mo(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_S=0,Jc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_S++}),this.uuid=Gi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(of(r[o].image)):s.push(of(r[o]))}else s=of(r);i.url=s}return n||(e.images[this.uuid]=i),i}};function of(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?jc.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xS=0,jn=class t extends Cr{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=ci,r=ci,s=$n,o=Ia,a=ui,l=br,c=t.DEFAULT_ANISOTROPY,h=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xS++}),this.uuid=Gi(),this.name="",this.source=new Jc(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Pa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===os?Et:Zn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case If:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case Nf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case If:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case Nf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Pa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Et?os:Jy}set encoding(e){Pa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===os?Et:Zn}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=Gy;jn.DEFAULT_ANISOTROPY=1;var Gt=class t{constructor(e=0,n=0,i=0,r=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],g=l[5],_=l[9],x=l[2],v=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(_-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(_+v)<.1&&Math.abs(c+g+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let p=(c+1)/2,S=(g+1)/2,A=(u+1)/2,b=(h+d)/4,C=(f+x)/4,E=(_+v)/4;return p>S&&p>A?p<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(p),r=b/i,s=C/i):S>A?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=b/r,s=E/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=C/s,r=E/s),this.set(i,r,s,n),this}let m=Math.sqrt((v-_)*(v-_)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(m)<.001&&(m=1),this.x=(v-_)/m,this.y=(f-x)/m,this.z=(d-h)/m,this.w=Math.acos((c+g+u-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kf=class extends Cr{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Gt(0,0,e,n),this.scissorTest=!1,this.viewport=new Gt(0,0,e,n);let r={width:e,height:n,depth:1};i.encoding!==void 0&&(Pa("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===os?Et:Zn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new jn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,n,i=1){(this.width!==e||this.height!==n||this.depth!==i)&&(this.width=e,this.height=n,this.depth=i,this.texture.image.width=e,this.texture.image.height=n,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let n=Object.assign({},e.texture.image);return this.texture.source=new Jc(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xi=class extends kf{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},Kc=class extends jn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ff=class extends jn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=pn,this.minFilter=pn,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rr=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3],d=s[o+0],g=s[o+1],_=s[o+2],x=s[o+3];if(a===0){e[n+0]=l,e[n+1]=c,e[n+2]=h,e[n+3]=f;return}if(a===1){e[n+0]=d,e[n+1]=g,e[n+2]=_,e[n+3]=x;return}if(f!==x||l!==d||c!==g||h!==_){let v=1-a,u=l*d+c*g+h*_+f*x,m=u>=0?1:-1,p=1-u*u;if(p>Number.EPSILON){let A=Math.sqrt(p),b=Math.atan2(A,u*m);v=Math.sin(v*b)/A,a=Math.sin(a*b)/A}let S=a*m;if(l=l*v+d*S,c=c*v+g*S,h=h*v+_*S,f=f*v+x*S,v===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=A,c*=A,h*=A,f*=A}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[o],d=s[o+1],g=s[o+2],_=s[o+3];return e[n]=a*_+h*f+l*g-c*d,e[n+1]=l*_+h*d+c*f-a*g,e[n+2]=c*_+h*g+a*d-l*f,e[n+3]=h*_-a*f-l*d-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),f=a(s/2),d=l(i/2),g=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=d*h*f+c*g*_,this._y=c*g*f-d*h*_,this._z=c*h*_+d*g*f,this._w=c*h*f-d*g*_;break;case"YXZ":this._x=d*h*f+c*g*_,this._y=c*g*f-d*h*_,this._z=c*h*_-d*g*f,this._w=c*h*f+d*g*_;break;case"ZXY":this._x=d*h*f-c*g*_,this._y=c*g*f+d*h*_,this._z=c*h*_+d*g*f,this._w=c*h*f-d*g*_;break;case"ZYX":this._x=d*h*f-c*g*_,this._y=c*g*f+d*h*_,this._z=c*h*_-d*g*f,this._w=c*h*f+d*g*_;break;case"YZX":this._x=d*h*f+c*g*_,this._y=c*g*f+d*h*_,this._z=c*h*_-d*g*f,this._w=c*h*f-d*g*_;break;case"XZY":this._x=d*h*f-c*g*_,this._y=c*g*f-d*h*_,this._z=c*h*_+d*g*f,this._w=c*h*f+d*g*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],f=n[10],d=i+a+f;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(h-l)*g,this._y=(s-c)*g,this._z=(o-r)*g}else if(i>a&&i>f){let g=2*Math.sqrt(1+i-a-f);this._w=(h-l)/g,this._x=.25*g,this._y=(r+o)/g,this._z=(s+c)/g}else if(a>f){let g=2*Math.sqrt(1+a-i-f);this._w=(s-c)/g,this._x=(r+o)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+f-i-a);this._w=(o-r)/g,this._x=(s+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mn(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let g=1-n;return this._w=g*o+n*this._w,this._x=g*i+n*this._x,this._y=g*r+n*this._y,this._z=g*s+n*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-n)*h)/c,d=Math.sin(n*h)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=Math.random(),n=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(n*Math.cos(r),i*Math.sin(s),i*Math.cos(s),n*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(ny.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(ny.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*n-s*r),f=2*(s*i-o*n);return this.x=n+l*c+o*f-a*h,this.y=i+l*h+a*c-s*f,this.z=r+l*f+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return af.copy(this).projectOnVector(e),this.sub(af)}reflect(e){return this.sub(af.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(mn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(n),this.y=i*Math.sin(n),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},af=new O,ny=new Rr,Yi=class{constructor(e=new O(1/0,1/0,1/0),n=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(oi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(oi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=oi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,oi):oi.fromBufferAttribute(s,o),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),mc.copy(i.boundingBox)),mc.applyMatrix4(e.matrixWorld),this.union(mc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_a),gc.subVectors(this.max,_a),Ys.subVectors(e.a,_a),qs.subVectors(e.b,_a),$s.subVectors(e.c,_a),vr.subVectors(qs,Ys),yr.subVectors($s,qs),jr.subVectors(Ys,$s);let n=[0,-vr.z,vr.y,0,-yr.z,yr.y,0,-jr.z,jr.y,vr.z,0,-vr.x,yr.z,0,-yr.x,jr.z,0,-jr.x,-vr.y,vr.x,0,-yr.y,yr.x,0,-jr.y,jr.x,0];return!lf(n,Ys,qs,$s,gc)||(n=[1,0,0,0,1,0,0,0,1],!lf(n,Ys,qs,$s,gc))?!1:(vc.crossVectors(vr,yr),n=[vc.x,vc.y,vc.z],lf(n,Ys,qs,$s,gc))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ui=[new O,new O,new O,new O,new O,new O,new O,new O],oi=new O,mc=new Yi,Ys=new O,qs=new O,$s=new O,vr=new O,yr=new O,jr=new O,_a=new O,gc=new O,vc=new O,Jr=new O;function lf(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Jr.fromArray(t,s);let a=r.x*Math.abs(Jr.x)+r.y*Math.abs(Jr.y)+r.z*Math.abs(Jr.z),l=e.dot(Jr),c=n.dot(Jr),h=i.dot(Jr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var MS=new Yi,xa=new O,cf=new O,as=class{constructor(e=new O,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):MS.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xa.subVectors(e,this.center);let n=xa.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(xa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xa.copy(e.center).add(cf)),this.expandByPoint(xa.copy(e.center).sub(cf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Oi=new O,uf=new O,yc=new O,_r=new O,hf=new O,_c=new O,df=new O,zf=class{constructor(e=new O,n=new O(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Oi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,n),Oi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){uf.copy(e).add(n).multiplyScalar(.5),yc.copy(n).sub(e).normalize(),_r.copy(this.origin).sub(uf);let s=e.distanceTo(n)*.5,o=-this.direction.dot(yc),a=_r.dot(this.direction),l=-_r.dot(yc),c=_r.lengthSq(),h=Math.abs(1-o*o),f,d,g,_;if(h>0)if(f=o*l-a,d=o*a-l,_=s*h,f>=0)if(d>=-_)if(d<=_){let x=1/h;f*=x,d*=x,g=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*l)+c;else d<=-_?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),g=-f*f+d*(d+2*l)+c):d<=_?(f=0,d=Math.min(Math.max(-s,-l),s),g=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),g=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),g=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(uf).addScaledVector(yc,d),g}intersectSphere(e,n){Oi.subVectors(e.center,this.origin);let i=Oi.dot(this.direction),r=Oi.dot(Oi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,n,i,r,s){hf.subVectors(n,e),_c.subVectors(i,e),df.crossVectors(hf,_c);let o=this.direction.dot(df),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_r.subVectors(this.origin,e);let l=a*this.direction.dot(_c.crossVectors(_r,_c));if(l<0)return null;let c=a*this.direction.dot(hf.cross(_r));if(c<0||l+c>o)return null;let h=-a*_r.dot(df);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class t{constructor(e,n,i,r,s,o,a,l,c,h,f,d,g,_,x,v){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,h,f,d,g,_,x,v)}set(e,n,i,r,s,o,a,l,c,h,f,d,g,_,x,v){let u=this.elements;return u[0]=e,u[4]=n,u[8]=i,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=g,u[7]=_,u[11]=x,u[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,r=1/Zs.setFromMatrixColumn(e,0).length(),s=1/Zs.setFromMatrixColumn(e,1).length(),o=1/Zs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*h,g=o*f,_=a*h,x=a*f;n[0]=l*h,n[4]=-l*f,n[8]=c,n[1]=g+_*c,n[5]=d-x*c,n[9]=-a*l,n[2]=x-d*c,n[6]=_+g*c,n[10]=o*l}else if(e.order==="YXZ"){let d=l*h,g=l*f,_=c*h,x=c*f;n[0]=d+x*a,n[4]=_*a-g,n[8]=o*c,n[1]=o*f,n[5]=o*h,n[9]=-a,n[2]=g*a-_,n[6]=x+d*a,n[10]=o*l}else if(e.order==="ZXY"){let d=l*h,g=l*f,_=c*h,x=c*f;n[0]=d-x*a,n[4]=-o*f,n[8]=_+g*a,n[1]=g+_*a,n[5]=o*h,n[9]=x-d*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){let d=o*h,g=o*f,_=a*h,x=a*f;n[0]=l*h,n[4]=_*c-g,n[8]=d*c+x,n[1]=l*f,n[5]=x*c+d,n[9]=g*c-_,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){let d=o*l,g=o*c,_=a*l,x=a*c;n[0]=l*h,n[4]=x-d*f,n[8]=_*f+g,n[1]=f,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=g*f+_,n[10]=d-x*f}else if(e.order==="XZY"){let d=o*l,g=o*c,_=a*l,x=a*c;n[0]=l*h,n[4]=-f,n[8]=c*h,n[1]=d*f+x,n[5]=o*h,n[9]=g*f-_,n[2]=_*f-g,n[6]=a*h,n[10]=x*f+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(SS,e,ES)}lookAt(e,n,i){let r=this.elements;return Nn.subVectors(e,n),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),xr.crossVectors(i,Nn),xr.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),xr.crossVectors(i,Nn)),xr.normalize(),xc.crossVectors(Nn,xr),r[0]=xr.x,r[4]=xc.x,r[8]=Nn.x,r[1]=xr.y,r[5]=xc.y,r[9]=Nn.y,r[2]=xr.z,r[6]=xc.z,r[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],g=i[13],_=i[2],x=i[6],v=i[10],u=i[14],m=i[3],p=i[7],S=i[11],A=i[15],b=r[0],C=r[4],E=r[8],y=r[12],M=r[1],I=r[5],D=r[9],G=r[13],N=r[2],B=r[6],V=r[10],k=r[14],J=r[3],H=r[7],j=r[11],ee=r[15];return s[0]=o*b+a*M+l*N+c*J,s[4]=o*C+a*I+l*B+c*H,s[8]=o*E+a*D+l*V+c*j,s[12]=o*y+a*G+l*k+c*ee,s[1]=h*b+f*M+d*N+g*J,s[5]=h*C+f*I+d*B+g*H,s[9]=h*E+f*D+d*V+g*j,s[13]=h*y+f*G+d*k+g*ee,s[2]=_*b+x*M+v*N+u*J,s[6]=_*C+x*I+v*B+u*H,s[10]=_*E+x*D+v*V+u*j,s[14]=_*y+x*G+v*k+u*ee,s[3]=m*b+p*M+S*N+A*J,s[7]=m*C+p*I+S*B+A*H,s[11]=m*E+p*D+S*V+A*j,s[15]=m*y+p*G+S*k+A*ee,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],g=e[14],_=e[3],x=e[7],v=e[11],u=e[15];return _*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*g-i*l*g)+x*(+n*l*g-n*c*d+s*o*d-r*o*g+r*c*h-s*l*h)+v*(+n*c*f-n*a*g-s*o*f+i*o*g+s*a*h-i*c*h)+u*(-r*a*h-n*l*f+n*a*d+r*o*f-i*o*d+i*l*h)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],g=e[11],_=e[12],x=e[13],v=e[14],u=e[15],m=f*v*c-x*d*c+x*l*g-a*v*g-f*l*u+a*d*u,p=_*d*c-h*v*c-_*l*g+o*v*g+h*l*u-o*d*u,S=h*x*c-_*f*c+_*a*g-o*x*g-h*a*u+o*f*u,A=_*f*l-h*x*l-_*a*d+o*x*d+h*a*v-o*f*v,b=n*m+i*p+r*S+s*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/b;return e[0]=m*C,e[1]=(x*d*s-f*v*s-x*r*g+i*v*g+f*r*u-i*d*u)*C,e[2]=(a*v*s-x*l*s+x*r*c-i*v*c-a*r*u+i*l*u)*C,e[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*g-i*l*g)*C,e[4]=p*C,e[5]=(h*v*s-_*d*s+_*r*g-n*v*g-h*r*u+n*d*u)*C,e[6]=(_*l*s-o*v*s-_*r*c+n*v*c+o*r*u-n*l*u)*C,e[7]=(o*d*s-h*l*s+h*r*c-n*d*c-o*r*g+n*l*g)*C,e[8]=S*C,e[9]=(_*f*s-h*x*s-_*i*g+n*x*g+h*i*u-n*f*u)*C,e[10]=(o*x*s-_*a*s+_*i*c-n*x*c-o*i*u+n*a*u)*C,e[11]=(h*a*s-o*f*s-h*i*c+n*f*c+o*i*g-n*a*g)*C,e[12]=A*C,e[13]=(h*x*r-_*f*r+_*i*d-n*x*d-h*i*v+n*f*v)*C,e[14]=(_*a*r-o*x*r-_*i*l+n*x*l+o*i*v-n*a*v)*C,e[15]=(o*f*r-h*a*r+h*i*l-n*f*l-o*i*d+n*a*d)*C,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,h=o+o,f=a+a,d=s*c,g=s*h,_=s*f,x=o*h,v=o*f,u=a*f,m=l*c,p=l*h,S=l*f,A=i.x,b=i.y,C=i.z;return r[0]=(1-(x+u))*A,r[1]=(g+S)*A,r[2]=(_-p)*A,r[3]=0,r[4]=(g-S)*b,r[5]=(1-(d+u))*b,r[6]=(v+m)*b,r[7]=0,r[8]=(_+p)*C,r[9]=(v-m)*C,r[10]=(1-(d+x))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements,s=Zs.set(r[0],r[1],r[2]).length(),o=Zs.set(r[4],r[5],r[6]).length(),a=Zs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ai.copy(this);let c=1/s,h=1/o,f=1/a;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=f,ai.elements[9]*=f,ai.elements[10]*=f,n.setFromRotationMatrix(ai),i.x=s,i.y=o,i.z=a,this}makePerspective(e,n,i,r,s,o,a=Vi){let l=this.elements,c=2*s/(n-e),h=2*s/(i-r),f=(n+e)/(n-e),d=(i+r)/(i-r),g,_;if(a===Vi)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===qc)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Vi){let l=this.elements,c=1/(n-e),h=1/(i-r),f=1/(o-s),d=(n+e)*c,g=(i+r)*h,_,x;if(a===Vi)_=(o+s)*f,x=-2*f;else if(a===qc)_=s*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=x,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},Zs=new O,ai=new wt,SS=new O(0,0,0),ES=new O(1,1,1),xr=new O,xc=new O,Nn=new O,iy=new wt,ry=new Rr,Qc=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],d=r[6],g=r[10];switch(n){case"XYZ":this._y=Math.asin(mn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(mn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-mn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return iy.makeRotationFromQuaternion(e),this.setFromRotationMatrix(iy,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return ry.setFromEuler(this),this.setFromQuaternion(ry,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qc.DEFAULT_ORDER="XYZ";var eu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wS=0,sy=new O,js=new Rr,ki=new wt,Mc=new O,Ma=new O,TS=new O,bS=new Rr,oy=new O(1,0,0),ay=new O(0,1,0),ly=new O(0,0,1),AS={type:"added"},CS={type:"removed"},Wt=class t extends Cr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wS++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new O,n=new Qc,i=new Rr,r=new O(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new wt},normalMatrix:{value:new Ye}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return js.setFromAxisAngle(e,n),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,n){return js.setFromAxisAngle(e,n),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(oy,e)}rotateY(e){return this.rotateOnAxis(ay,e)}rotateZ(e){return this.rotateOnAxis(ly,e)}translateOnAxis(e,n){return sy.copy(e).applyQuaternion(this.quaternion),this.position.add(sy.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(oy,e)}translateY(e){return this.translateOnAxis(ay,e)}translateZ(e){return this.translateOnAxis(ly,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Mc.copy(e):Mc.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Ma,Mc,this.up):ki.lookAt(Mc,Ma,this.up),this.quaternion.setFromRotationMatrix(ki),r&&(ki.extractRotation(r.matrixWorld),js.setFromRotationMatrix(ki),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(AS)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(CS)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,e,TS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,bS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++){let s=n[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++){let a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),g=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Wt.DEFAULT_UP=new O(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new O,Fi=new O,ff=new O,zi=new O,Js=new O,Ks=new O,cy=new O,pf=new O,mf=new O,gf=new O,Sc=!1,is=class t{constructor(e=new O,n=new O,i=new O){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),li.subVectors(e,n),r.cross(li);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){li.subVectors(r,n),Fi.subVectors(i,n),ff.subVectors(e,n);let o=li.dot(li),a=li.dot(Fi),l=li.dot(ff),c=Fi.dot(Fi),h=Fi.dot(ff),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,g=(c*l-a*h)*d,_=(o*h-a*l)*d;return s.set(1-g-_,_,g)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getUV(e,n,i,r,s,o,a,l){return Sc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Sc=!0),this.getInterpolation(e,n,i,r,s,o,a,l)}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,zi.x),l.addScaledVector(o,zi.y),l.addScaledVector(a,zi.z),l)}static isFrontFacing(e,n,i,r){return li.subVectors(i,n),Fi.subVectors(e,n),li.cross(Fi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),li.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getUV(e,n,i,r,s){return Sc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Sc=!0),t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}getInterpolation(e,n,i,r,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,s=this.c,o,a;Js.subVectors(r,i),Ks.subVectors(s,i),pf.subVectors(e,i);let l=Js.dot(pf),c=Ks.dot(pf);if(l<=0&&c<=0)return n.copy(i);mf.subVectors(e,r);let h=Js.dot(mf),f=Ks.dot(mf);if(h>=0&&f<=h)return n.copy(r);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(Js,o);gf.subVectors(e,s);let g=Js.dot(gf),_=Ks.dot(gf);if(_>=0&&g<=_)return n.copy(s);let x=g*c-l*_;if(x<=0&&c>=0&&_<=0)return a=c/(c-_),n.copy(i).addScaledVector(Ks,a);let v=h*_-g*f;if(v<=0&&f-h>=0&&g-_>=0)return cy.subVectors(s,r),a=(f-h)/(f-h+(g-_)),n.copy(r).addScaledVector(cy,a);let u=1/(v+x+d);return o=x*u,a=d*u,n.copy(i).addScaledVector(Js,o).addScaledVector(Ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},n_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr={h:0,s:0,l:0},Ec={h:0,s:0,l:0};function vf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var Fe=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=rt.workingColorSpace){return this.r=e,this.g=n,this.b=i,rt.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=rt.workingColorSpace){if(e=gp(e,1),n=mn(n,0,1),i=mn(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=vf(o,s,e+1/3),this.g=vf(o,s,e),this.b=vf(o,s,e-1/3)}return rt.toWorkingColorSpace(this,r),this}setStyle(e,n=Et){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Et){let i=n_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mo(e.r),this.g=mo(e.g),this.b=mo(e.b),this}copyLinearToSRGB(e){return this.r=sf(e.r),this.g=sf(e.g),this.b=sf(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return rt.fromWorkingColorSpace(rn.copy(this),e),Math.round(mn(rn.r*255,0,255))*65536+Math.round(mn(rn.g*255,0,255))*256+Math.round(mn(rn.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=rt.workingColorSpace){rt.fromWorkingColorSpace(rn.copy(this),n);let i=rn.r,r=rn.g,s=rn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=rt.workingColorSpace){return rt.fromWorkingColorSpace(rn.copy(this),n),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Et){rt.fromWorkingColorSpace(rn.copy(this),e);let n=rn.r,i=rn.g,r=rn.b;return e!==Et?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Mr),this.setHSL(Mr.h+e,Mr.s+n,Mr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Mr),e.getHSL(Ec);let i=Ra(Mr.h,Ec.h,n),r=Ra(Mr.s,Ec.s,n),s=Ra(Mr.l,Ec.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Fe;Fe.NAMES=n_;var RS=0,Pr=class extends Cr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:RS++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=po,this.side=Ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cf,this.blendDst=Rf,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Hc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==po&&(i.blending=this.blending),this.side!==Ar&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Cf&&(i.blendSrc=this.blendSrc),this.blendDst!==Rf&&(i.blendDst=this.blendDst),this.blendEquation!==ts&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Hc&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jv&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(n){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ct=class extends Pr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=fp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Lt=new O,wc=new Oe,wn=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Df,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Er,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)wc.fromBufferAttribute(this,n),wc.applyMatrix3(e),this.setXY(n,wc.x,wc.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Lt.fromBufferAttribute(this,n),Lt.applyMatrix3(e),this.setXYZ(n,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Lt.fromBufferAttribute(this,n),Lt.applyMatrix4(e),this.setXYZ(n,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Lt.fromBufferAttribute(this,n),Lt.applyNormalMatrix(e),this.setXYZ(n,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Lt.fromBufferAttribute(this,n),Lt.transformDirection(e),this.setXYZ(n,Lt.x,Lt.y,Lt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Si(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=it(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Si(n,this.array)),n}setX(e,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Si(n,this.array)),n}setY(e,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Si(n,this.array)),n}setZ(e,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Si(n,this.array)),n}setW(e,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=it(n,this.array),i=it(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=it(n,this.array),i=it(i,this.array),r=it(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=it(n,this.array),i=it(i,this.array),r=it(r,this.array),s=it(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Df&&(e.usage=this.usage),e}};var tu=class extends wn{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var nu=class extends wn{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var mt=class extends wn{constructor(e,n,i){super(new Float32Array(e),n,i)}};var PS=0,qn=new wt,yf=new Wt,Qs=new O,Dn=new Yi,Sa=new Yi,Vt=new O,Un=class t extends Cr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:PS++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(t_(e)?nu:tu)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ye().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,n,i){return qn.makeTranslation(e,n,i),this.applyMatrix4(qn),this}scale(e,n,i){return qn.makeScale(e,n,i),this.applyMatrix4(qn),this}lookAt(e){return yf.lookAt(e),yf.updateMatrix(),this.applyMatrix4(yf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let n=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];n.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new mt(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];Dn.setFromBufferAttribute(s),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){let a=n[s];Sa.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(Dn.min,Sa.min),Dn.expandByPoint(Vt),Vt.addVectors(Dn.max,Sa.max),Dn.expandByPoint(Vt)):(Dn.expandByPoint(Sa.min),Dn.expandByPoint(Sa.max))}Dn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Vt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Vt));if(n)for(let s=0,o=n.length;s<o;s++){let a=n[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Vt.fromBufferAttribute(a,c),l&&(Qs.fromBufferAttribute(e,c),Vt.add(Qs)),r=Math.max(r,i.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,r=n.position.array,s=n.normal.array,o=n.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let M=0;M<a;M++)c[M]=new O,h[M]=new O;let f=new O,d=new O,g=new O,_=new Oe,x=new Oe,v=new Oe,u=new O,m=new O;function p(M,I,D){f.fromArray(r,M*3),d.fromArray(r,I*3),g.fromArray(r,D*3),_.fromArray(o,M*2),x.fromArray(o,I*2),v.fromArray(o,D*2),d.sub(f),g.sub(f),x.sub(_),v.sub(_);let G=1/(x.x*v.y-v.x*x.y);isFinite(G)&&(u.copy(d).multiplyScalar(v.y).addScaledVector(g,-x.y).multiplyScalar(G),m.copy(g).multiplyScalar(x.x).addScaledVector(d,-v.x).multiplyScalar(G),c[M].add(u),c[I].add(u),c[D].add(u),h[M].add(m),h[I].add(m),h[D].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:i.length}]);for(let M=0,I=S.length;M<I;++M){let D=S[M],G=D.start,N=D.count;for(let B=G,V=G+N;B<V;B+=3)p(i[B+0],i[B+1],i[B+2])}let A=new O,b=new O,C=new O,E=new O;function y(M){C.fromArray(s,M*3),E.copy(C);let I=c[M];A.copy(I),A.sub(C.multiplyScalar(C.dot(I))).normalize(),b.crossVectors(E,I);let G=b.dot(h[M])<0?-1:1;l[M*4]=A.x,l[M*4+1]=A.y,l[M*4+2]=A.z,l[M*4+3]=G}for(let M=0,I=S.length;M<I;++M){let D=S[M],G=D.start,N=D.count;for(let B=G,V=G+N;B<V;B+=3)y(i[B+0]),y(i[B+1]),y(i[B+2])}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let r=new O,s=new O,o=new O,a=new O,l=new O,c=new O,h=new O,f=new O;if(e)for(let d=0,g=e.count;d<g;d+=3){let _=e.getX(d+0),x=e.getX(d+1),v=e.getX(d+2);r.fromBufferAttribute(n,_),s.fromBufferAttribute(n,x),o.fromBufferAttribute(n,v),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,v),a.add(h),l.add(h),c.add(h),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,g=n.count;d<g;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Vt.fromBufferAttribute(e,n),Vt.normalize(),e.setXYZ(n,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),g=0,_=0;for(let x=0,v=l.length;x<v;x++){a.isInterleavedBufferAttribute?g=l[x]*a.data.stride+a.offset:g=l[x]*h;for(let u=0;u<h;u++)d[_++]=c[g++]}return new wn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);n.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],g=e(d,i);l.push(g)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let g=c[f];h.push(g.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(n));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(n))}let s=e.morphAttributes;for(let c in s){let h=[],f=s[c];for(let d=0,g=f.length;d<g;d++)h.push(f[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},uy=new wt,Kr=new zf,Tc=new as,hy=new O,eo=new O,to=new O,no=new O,_f=new O,bc=new O,Ac=new Oe,Cc=new Oe,Rc=new Oe,dy=new O,fy=new O,py=new O,Pc=new O,Lc=new O,le=class extends Wt{constructor(e=new Un,n=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){bc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],f=s[l];h!==0&&(_f.fromBufferAttribute(f,e),o?bc.addScaledVector(_f,h):bc.addScaledVector(_f.sub(n),h))}n.add(bc)}return n}raycast(e,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Tc.copy(i.boundingSphere),Tc.applyMatrix4(s),Kr.copy(e.ray).recast(e.near),!(Tc.containsPoint(Kr.origin)===!1&&(Kr.intersectSphere(Tc,hy)===null||Kr.origin.distanceToSquared(hy)>(e.far-e.near)**2))&&(uy.copy(s).invert(),Kr.copy(e.ray).applyMatrix4(uy),!(i.boundingBox!==null&&Kr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Kr)))}_computeIntersections(e,n,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,g=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){let v=d[_],u=o[v.materialIndex],m=Math.max(v.start,g.start),p=Math.min(a.count,Math.min(v.start+v.count,g.start+g.count));for(let S=m,A=p;S<A;S+=3){let b=a.getX(S),C=a.getX(S+1),E=a.getX(S+2);r=Ic(this,u,e,i,c,h,f,b,C,E),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{let _=Math.max(0,g.start),x=Math.min(a.count,g.start+g.count);for(let v=_,u=x;v<u;v+=3){let m=a.getX(v),p=a.getX(v+1),S=a.getX(v+2);r=Ic(this,o,e,i,c,h,f,m,p,S),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){let v=d[_],u=o[v.materialIndex],m=Math.max(v.start,g.start),p=Math.min(l.count,Math.min(v.start+v.count,g.start+g.count));for(let S=m,A=p;S<A;S+=3){let b=S,C=S+1,E=S+2;r=Ic(this,u,e,i,c,h,f,b,C,E),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{let _=Math.max(0,g.start),x=Math.min(l.count,g.start+g.count);for(let v=_,u=x;v<u;v+=3){let m=v,p=v+1,S=v+2;r=Ic(this,o,e,i,c,h,f,m,p,S),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}}};function LS(t,e,n,i,r,s,o,a){let l;if(e.side===En?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Ar,a),l===null)return null;Lc.copy(a),Lc.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Lc);return c<n.near||c>n.far?null:{distance:c,point:Lc.clone(),object:t}}function Ic(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,eo),t.getVertexPosition(l,to),t.getVertexPosition(c,no);let h=LS(t,e,n,i,eo,to,no,Pc);if(h){r&&(Ac.fromBufferAttribute(r,a),Cc.fromBufferAttribute(r,l),Rc.fromBufferAttribute(r,c),h.uv=is.getInterpolation(Pc,eo,to,no,Ac,Cc,Rc,new Oe)),s&&(Ac.fromBufferAttribute(s,a),Cc.fromBufferAttribute(s,l),Rc.fromBufferAttribute(s,c),h.uv1=is.getInterpolation(Pc,eo,to,no,Ac,Cc,Rc,new Oe),h.uv2=h.uv1),o&&(dy.fromBufferAttribute(o,a),fy.fromBufferAttribute(o,l),py.fromBufferAttribute(o,c),h.normal=is.getInterpolation(Pc,eo,to,no,dy,fy,py,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};is.getNormal(eo,to,no,f.normal),h.face=f}return h}var Ei=class t extends Un{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,g=0;_("z","y","x",-1,-1,i,n,e,o,s,0),_("z","y","x",1,-1,i,n,-e,o,s,1),_("x","z","y",1,1,e,i,n,r,o,2),_("x","z","y",1,-1,e,i,-n,r,o,3),_("x","y","z",1,-1,e,n,i,r,s,4),_("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(f,2));function _(x,v,u,m,p,S,A,b,C,E,y){let M=S/C,I=A/E,D=S/2,G=A/2,N=b/2,B=C+1,V=E+1,k=0,J=0,H=new O;for(let j=0;j<V;j++){let ee=j*I-G;for(let ce=0;ce<B;ce++){let Z=ce*M-D;H[x]=Z*m,H[v]=ee*p,H[u]=N,c.push(H.x,H.y,H.z),H[x]=0,H[v]=0,H[u]=b>0?1:-1,h.push(H.x,H.y,H.z),f.push(ce/C),f.push(1-j/E),k+=1}}for(let j=0;j<E;j++)for(let ee=0;ee<C;ee++){let ce=d+ee+B*j,Z=d+ee+B*(j+1),K=d+(ee+1)+B*(j+1),me=d+(ee+1)+B*j;l.push(ce,Z,me),l.push(Z,K,me),J+=6}a.addGroup(g,J,y),g+=J,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xo(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function fn(t){let e={};for(let n=0;n<t.length;n++){let i=xo(t[n]);for(let r in i)e[r]=i[r]}return e}function IS(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function i_(t){return t.getRenderTarget()===null?t.outputColorSpace:rt.workingColorSpace}var NS={clone:xo,merge:fn},DS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,US=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qi=class extends Pr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=DS,this.fragmentShader=US,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xo(e.uniforms),this.uniformsGroups=IS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},iu=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Vi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gn=class extends iu{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=Da*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ca*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(Ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Ca*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},io=-90,ro=1,Bf=class extends Wt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gn(io,ro,e,n);r.layers=this.layers,this.add(r);let s=new gn(io,ro,e,n);s.layers=this.layers,this.add(s);let o=new gn(io,ro,e,n);o.layers=this.layers,this.add(o);let a=new gn(io,ro,e,n);a.layers=this.layers,this.add(a);let l=new gn(io,ro,e,n);l.layers=this.layers,this.add(l);let c=new gn(io,ro,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(let c of n)this.remove(c);if(e===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,o),e.setRenderTarget(i,2,r),e.render(n,a),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(n,h),e.setRenderTarget(f,d,g),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},ru=class extends jn{constructor(e,n,i,r,s,o,a,l,c,h){e=e!==void 0?e:[],n=n!==void 0?n:vo,super(e,n,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hf=class extends Xi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];n.encoding!==void 0&&(Pa("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===os?Et:Zn),this.texture=new ru(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:$n}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ei(5,5,5),s=new qi({name:"CubemapFromEquirect",uniforms:xo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:wr});s.uniforms.tEquirect.value=n;let o=new le(r,s),a=n.minFilter;return n.minFilter===Ia&&(n.minFilter=$n),new Bf(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n,i,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}},xf=new O,OS=new O,kS=new Ye,Hi=class{constructor(e=new O(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=xf.subVectors(i,n).cross(OS.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(xf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||kS.getNormalMatrix(e),r=this.coplanarPoint(xf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qr=new as,Nc=new O,Ua=class{constructor(e=new Hi,n=new Hi,i=new Hi,r=new Hi,s=new Hi,o=new Hi){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Vi){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],f=r[6],d=r[7],g=r[8],_=r[9],x=r[10],v=r[11],u=r[12],m=r[13],p=r[14],S=r[15];if(i[0].setComponents(l-s,d-c,v-g,S-u).normalize(),i[1].setComponents(l+s,d+c,v+g,S+u).normalize(),i[2].setComponents(l+o,d+h,v+_,S+m).normalize(),i[3].setComponents(l-o,d-h,v-_,S-m).normalize(),i[4].setComponents(l-a,d-f,v-x,S-p).normalize(),n===Vi)i[5].setComponents(l+a,d+f,v+x,S+p).normalize();else if(n===qc)i[5].setComponents(a,f,x,p).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qr)}intersectsSprite(e){return Qr.center.set(0,0,0),Qr.radius=.7071067811865476,Qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qr)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(Nc.x=r.normal.x>0?e.max.x:e.min.x,Nc.y=r.normal.y>0?e.max.y:e.min.y,Nc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Nc)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function r_(){let t=null,e=!1,n=null,i=null;function r(s,o){n(s,o),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function FS(t,e){let n=e.isWebGL2,i=new WeakMap;function r(c,h){let f=c.array,d=c.usage,g=f.byteLength,_=t.createBuffer();t.bindBuffer(h,_),t.bufferData(h,f,d),c.onUploadCallback();let x;if(f instanceof Float32Array)x=t.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(n)x=t.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=t.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=t.SHORT;else if(f instanceof Uint32Array)x=t.UNSIGNED_INT;else if(f instanceof Int32Array)x=t.INT;else if(f instanceof Int8Array)x=t.BYTE;else if(f instanceof Uint8Array)x=t.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:_,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:g}}function s(c,h,f){let d=h.array,g=h._updateRange,_=h.updateRanges;if(t.bindBuffer(f,c),g.count===-1&&_.length===0&&t.bufferSubData(f,0,d),_.length!==0){for(let x=0,v=_.length;x<v;x++){let u=_[x];n?t.bufferSubData(f,u.start*d.BYTES_PER_ELEMENT,d,u.start,u.count):t.bufferSubData(f,u.start*d.BYTES_PER_ELEMENT,d.subarray(u.start,u.start+u.count))}h.clearUpdateRanges()}g.count!==-1&&(n?t.bufferSubData(f,g.offset*d.BYTES_PER_ELEMENT,d,g.offset,g.count):t.bufferSubData(f,g.offset*d.BYTES_PER_ELEMENT,d.subarray(g.offset,g.offset+g.count)),g.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(t.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let f=i.get(c);if(f===void 0)i.set(c,r(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(f.buffer,c,h),f.version=c.version}}return{get:o,remove:a,update:l}}var Lr=class t extends Un{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,f=e/a,d=n/l,g=[],_=[],x=[],v=[];for(let u=0;u<h;u++){let m=u*d-o;for(let p=0;p<c;p++){let S=p*f-s;_.push(S,-m,0),x.push(0,0,1),v.push(p/a),v.push(1-u/l)}}for(let u=0;u<l;u++)for(let m=0;m<a;m++){let p=m+c*u,S=m+c*(u+1),A=m+1+c*(u+1),b=m+1+c*u;g.push(p,S,b),g.push(S,A,b)}this.setIndex(g),this.setAttribute("position",new mt(_,3)),this.setAttribute("normal",new mt(x,3)),this.setAttribute("uv",new mt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},zS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,BS=`#ifdef USE_ALPHAHASH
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
#endif`,HS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,VS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,GS=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,WS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,XS=`#ifdef USE_AOMAP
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
#endif`,YS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qS=`#ifdef USE_BATCHING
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
#endif`,$S=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,ZS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jS=`vec3 objectNormal = vec3( normal );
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
} // validated`,KS=`#ifdef USE_IRIDESCENCE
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
#endif`,QS=`#ifdef USE_BUMPMAP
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
#endif`,eE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,oE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,aE=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,lE=`#define PI 3.141592653589793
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
} // validated`,cE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,uE=`vec3 transformedNormal = objectNormal;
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
#endif`,hE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mE="gl_FragColor = linearToOutputTexel( gl_FragColor );",gE=`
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
}`,vE=`#ifdef USE_ENVMAP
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
#endif`,yE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_E=`#ifdef USE_ENVMAP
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
#endif`,xE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ME=`#ifdef USE_ENVMAP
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
#endif`,SE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,EE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,TE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bE=`#ifdef USE_GRADIENTMAP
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
}`,AE=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,CE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,RE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,PE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,LE=`uniform bool receiveShadow;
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
#endif`,IE=`#ifdef USE_ENVMAP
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
#endif`,NE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,DE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,UE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,OE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kE=`PhysicalMaterial material;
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
}`,zE=`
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
#endif`,BE=`#if defined( RE_IndirectDiffuse )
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
#endif`,HE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,VE=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,GE=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,WE=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,XE=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,YE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$E=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ZE=`#if defined( USE_POINTS_UV )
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
#endif`,jE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,JE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,KE=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,QE=`#ifdef USE_MORPHNORMALS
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
#endif`,ew=`#ifdef USE_MORPHTARGETS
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
#endif`,tw=`#ifdef USE_MORPHTARGETS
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
#endif`,nw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ow=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,aw=`#ifdef USE_NORMALMAP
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
#endif`,lw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_w=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ew=`float getShadowMask() {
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
}`,ww=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tw=`#ifdef USE_SKINNING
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
#endif`,bw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Aw=`#ifdef USE_SKINNING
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
#endif`,Cw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iw=`#ifdef USE_TRANSMISSION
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
#endif`,Nw=`#ifdef USE_TRANSMISSION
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
#endif`,Dw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ow=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,zw=`uniform sampler2D t2D;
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
}`,Bw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ww=`#include <common>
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
}`,Xw=`#if DEPTH_PACKING == 3200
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
}`,Yw=`#define DISTANCE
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
}`,qw=`#define DISTANCE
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
}`,$w=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jw=`uniform float scale;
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
}`,Kw=`#include <common>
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
}`,Qw=`uniform vec3 diffuse;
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
}`,eT=`#define LAMBERT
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
}`,tT=`#define LAMBERT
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
}`,nT=`#define MATCAP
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
}`,iT=`#define MATCAP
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
}`,rT=`#define NORMAL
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
}`,sT=`#define NORMAL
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
}`,oT=`#define PHONG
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
}`,aT=`#define PHONG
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
}`,lT=`#define STANDARD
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
}`,cT=`#define STANDARD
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
}`,uT=`#define TOON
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
}`,hT=`#define TOON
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
}`,dT=`uniform float size;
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
}`,fT=`uniform vec3 diffuse;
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
}`,pT=`#include <common>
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
}`,mT=`uniform vec3 color;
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
}`,gT=`uniform float rotation;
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
}`,vT=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:zS,alphahash_pars_fragment:BS,alphamap_fragment:HS,alphamap_pars_fragment:VS,alphatest_fragment:GS,alphatest_pars_fragment:WS,aomap_fragment:XS,aomap_pars_fragment:YS,batching_pars_vertex:qS,batching_vertex:$S,begin_vertex:ZS,beginnormal_vertex:jS,bsdfs:JS,iridescence_fragment:KS,bumpmap_pars_fragment:QS,clipping_planes_fragment:eE,clipping_planes_pars_fragment:tE,clipping_planes_pars_vertex:nE,clipping_planes_vertex:iE,color_fragment:rE,color_pars_fragment:sE,color_pars_vertex:oE,color_vertex:aE,common:lE,cube_uv_reflection_fragment:cE,defaultnormal_vertex:uE,displacementmap_pars_vertex:hE,displacementmap_vertex:dE,emissivemap_fragment:fE,emissivemap_pars_fragment:pE,colorspace_fragment:mE,colorspace_pars_fragment:gE,envmap_fragment:vE,envmap_common_pars_fragment:yE,envmap_pars_fragment:_E,envmap_pars_vertex:xE,envmap_physical_pars_fragment:IE,envmap_vertex:ME,fog_vertex:SE,fog_pars_vertex:EE,fog_fragment:wE,fog_pars_fragment:TE,gradientmap_pars_fragment:bE,lightmap_fragment:AE,lightmap_pars_fragment:CE,lights_lambert_fragment:RE,lights_lambert_pars_fragment:PE,lights_pars_begin:LE,lights_toon_fragment:NE,lights_toon_pars_fragment:DE,lights_phong_fragment:UE,lights_phong_pars_fragment:OE,lights_physical_fragment:kE,lights_physical_pars_fragment:FE,lights_fragment_begin:zE,lights_fragment_maps:BE,lights_fragment_end:HE,logdepthbuf_fragment:VE,logdepthbuf_pars_fragment:GE,logdepthbuf_pars_vertex:WE,logdepthbuf_vertex:XE,map_fragment:YE,map_pars_fragment:qE,map_particle_fragment:$E,map_particle_pars_fragment:ZE,metalnessmap_fragment:jE,metalnessmap_pars_fragment:JE,morphcolor_vertex:KE,morphnormal_vertex:QE,morphtarget_pars_vertex:ew,morphtarget_vertex:tw,normal_fragment_begin:nw,normal_fragment_maps:iw,normal_pars_fragment:rw,normal_pars_vertex:sw,normal_vertex:ow,normalmap_pars_fragment:aw,clearcoat_normal_fragment_begin:lw,clearcoat_normal_fragment_maps:cw,clearcoat_pars_fragment:uw,iridescence_pars_fragment:hw,opaque_fragment:dw,packing:fw,premultiplied_alpha_fragment:pw,project_vertex:mw,dithering_fragment:gw,dithering_pars_fragment:vw,roughnessmap_fragment:yw,roughnessmap_pars_fragment:_w,shadowmap_pars_fragment:xw,shadowmap_pars_vertex:Mw,shadowmap_vertex:Sw,shadowmask_pars_fragment:Ew,skinbase_vertex:ww,skinning_pars_vertex:Tw,skinning_vertex:bw,skinnormal_vertex:Aw,specularmap_fragment:Cw,specularmap_pars_fragment:Rw,tonemapping_fragment:Pw,tonemapping_pars_fragment:Lw,transmission_fragment:Iw,transmission_pars_fragment:Nw,uv_pars_fragment:Dw,uv_pars_vertex:Uw,uv_vertex:Ow,worldpos_vertex:kw,background_vert:Fw,background_frag:zw,backgroundCube_vert:Bw,backgroundCube_frag:Hw,cube_vert:Vw,cube_frag:Gw,depth_vert:Ww,depth_frag:Xw,distanceRGBA_vert:Yw,distanceRGBA_frag:qw,equirect_vert:$w,equirect_frag:Zw,linedashed_vert:jw,linedashed_frag:Jw,meshbasic_vert:Kw,meshbasic_frag:Qw,meshlambert_vert:eT,meshlambert_frag:tT,meshmatcap_vert:nT,meshmatcap_frag:iT,meshnormal_vert:rT,meshnormal_frag:sT,meshphong_vert:oT,meshphong_frag:aT,meshphysical_vert:lT,meshphysical_frag:cT,meshtoon_vert:uT,meshtoon_frag:hT,points_vert:dT,points_frag:fT,shadow_vert:pT,shadow_frag:mT,sprite_vert:gT,sprite_frag:vT},ae={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Mi={basic:{uniforms:fn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:fn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Fe(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:fn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:fn([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:fn([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new Fe(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:fn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:fn([ae.points,ae.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:fn([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:fn([ae.common,ae.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:fn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:fn([ae.sprite,ae.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:fn([ae.common,ae.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:fn([ae.lights,ae.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Mi.physical={uniforms:fn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var Dc={r:0,b:0,g:0};function yT(t,e,n,i,r,s,o){let a=new Fe(0),l=s===!0?0:1,c,h,f=null,d=0,g=null;function _(v,u){let m=!1,p=u.isScene===!0?u.background:null;p&&p.isTexture&&(p=(u.backgroundBlurriness>0?n:e).get(p)),p===null?x(a,l):p&&p.isColor&&(x(p,1),m=!0);let S=t.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||m)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),p&&(p.isCubeTexture||p.mapping===vu)?(h===void 0&&(h=new le(new Ei(1,1,1),new qi({name:"BackgroundCubeMaterial",uniforms:xo(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,b,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=p,h.material.uniforms.flipEnvMap.value=p.isCubeTexture&&p.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,h.material.toneMapped=rt.getTransfer(p.colorSpace)!==dt,(f!==p||d!==p.version||g!==t.toneMapping)&&(h.material.needsUpdate=!0,f=p,d=p.version,g=t.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new le(new Lr(2,2),new qi({name:"BackgroundMaterial",uniforms:xo(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Ar,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,c.material.toneMapped=rt.getTransfer(p.colorSpace)!==dt,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(f!==p||d!==p.version||g!==t.toneMapping)&&(c.material.needsUpdate=!0,f=p,d=p.version,g=t.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function x(v,u){v.getRGB(Dc,i_(t)),i.buffers.color.setClear(Dc.r,Dc.g,Dc.b,u,o)}return{getClearColor:function(){return a},setClearColor:function(v,u=1){a.set(v),l=u,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,x(a,l)},render:_}}function _T(t,e,n,i){let r=t.getParameter(t.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||s!==null,a={},l=v(null),c=l,h=!1;function f(N,B,V,k,J){let H=!1;if(o){let j=x(k,V,B);c!==j&&(c=j,g(c.object)),H=u(N,k,V,J),H&&m(N,k,V,J)}else{let j=B.wireframe===!0;(c.geometry!==k.id||c.program!==V.id||c.wireframe!==j)&&(c.geometry=k.id,c.program=V.id,c.wireframe=j,H=!0)}J!==null&&n.update(J,t.ELEMENT_ARRAY_BUFFER),(H||h)&&(h=!1,E(N,B,V,k),J!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(J).buffer))}function d(){return i.isWebGL2?t.createVertexArray():s.createVertexArrayOES()}function g(N){return i.isWebGL2?t.bindVertexArray(N):s.bindVertexArrayOES(N)}function _(N){return i.isWebGL2?t.deleteVertexArray(N):s.deleteVertexArrayOES(N)}function x(N,B,V){let k=V.wireframe===!0,J=a[N.id];J===void 0&&(J={},a[N.id]=J);let H=J[B.id];H===void 0&&(H={},J[B.id]=H);let j=H[k];return j===void 0&&(j=v(d()),H[k]=j),j}function v(N){let B=[],V=[],k=[];for(let J=0;J<r;J++)B[J]=0,V[J]=0,k[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:V,attributeDivisors:k,object:N,attributes:{},index:null}}function u(N,B,V,k){let J=c.attributes,H=B.attributes,j=0,ee=V.getAttributes();for(let ce in ee)if(ee[ce].location>=0){let K=J[ce],me=H[ce];if(me===void 0&&(ce==="instanceMatrix"&&N.instanceMatrix&&(me=N.instanceMatrix),ce==="instanceColor"&&N.instanceColor&&(me=N.instanceColor)),K===void 0||K.attribute!==me||me&&K.data!==me.data)return!0;j++}return c.attributesNum!==j||c.index!==k}function m(N,B,V,k){let J={},H=B.attributes,j=0,ee=V.getAttributes();for(let ce in ee)if(ee[ce].location>=0){let K=H[ce];K===void 0&&(ce==="instanceMatrix"&&N.instanceMatrix&&(K=N.instanceMatrix),ce==="instanceColor"&&N.instanceColor&&(K=N.instanceColor));let me={};me.attribute=K,K&&K.data&&(me.data=K.data),J[ce]=me,j++}c.attributes=J,c.attributesNum=j,c.index=k}function p(){let N=c.newAttributes;for(let B=0,V=N.length;B<V;B++)N[B]=0}function S(N){A(N,0)}function A(N,B){let V=c.newAttributes,k=c.enabledAttributes,J=c.attributeDivisors;V[N]=1,k[N]===0&&(t.enableVertexAttribArray(N),k[N]=1),J[N]!==B&&((i.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](N,B),J[N]=B)}function b(){let N=c.newAttributes,B=c.enabledAttributes;for(let V=0,k=B.length;V<k;V++)B[V]!==N[V]&&(t.disableVertexAttribArray(V),B[V]=0)}function C(N,B,V,k,J,H,j){j===!0?t.vertexAttribIPointer(N,B,V,J,H):t.vertexAttribPointer(N,B,V,k,J,H)}function E(N,B,V,k){if(i.isWebGL2===!1&&(N.isInstancedMesh||k.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;p();let J=k.attributes,H=V.getAttributes(),j=B.defaultAttributeValues;for(let ee in H){let ce=H[ee];if(ce.location>=0){let Z=J[ee];if(Z===void 0&&(ee==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),ee==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor)),Z!==void 0){let K=Z.normalized,me=Z.itemSize,Se=n.get(Z);if(Se===void 0)continue;let Me=Se.buffer,Ne=Se.type,De=Se.bytesPerElement,Ae=i.isWebGL2===!0&&(Ne===t.INT||Ne===t.UNSIGNED_INT||Z.gpuType===Wy);if(Z.isInterleavedBufferAttribute){let je=Z.data,L=je.stride,q=Z.offset;if(je.isInstancedInterleavedBuffer){for(let Y=0;Y<ce.locationSize;Y++)A(ce.location+Y,je.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=je.meshPerAttribute*je.count)}else for(let Y=0;Y<ce.locationSize;Y++)S(ce.location+Y);t.bindBuffer(t.ARRAY_BUFFER,Me);for(let Y=0;Y<ce.locationSize;Y++)C(ce.location+Y,me/ce.locationSize,Ne,K,L*De,(q+me/ce.locationSize*Y)*De,Ae)}else{if(Z.isInstancedBufferAttribute){for(let je=0;je<ce.locationSize;je++)A(ce.location+je,Z.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let je=0;je<ce.locationSize;je++)S(ce.location+je);t.bindBuffer(t.ARRAY_BUFFER,Me);for(let je=0;je<ce.locationSize;je++)C(ce.location+je,me/ce.locationSize,Ne,K,me*De,me/ce.locationSize*je*De,Ae)}}else if(j!==void 0){let K=j[ee];if(K!==void 0)switch(K.length){case 2:t.vertexAttrib2fv(ce.location,K);break;case 3:t.vertexAttrib3fv(ce.location,K);break;case 4:t.vertexAttrib4fv(ce.location,K);break;default:t.vertexAttrib1fv(ce.location,K)}}}}b()}function y(){D();for(let N in a){let B=a[N];for(let V in B){let k=B[V];for(let J in k)_(k[J].object),delete k[J];delete B[V]}delete a[N]}}function M(N){if(a[N.id]===void 0)return;let B=a[N.id];for(let V in B){let k=B[V];for(let J in k)_(k[J].object),delete k[J];delete B[V]}delete a[N.id]}function I(N){for(let B in a){let V=a[B];if(V[N.id]===void 0)continue;let k=V[N.id];for(let J in k)_(k[J].object),delete k[J];delete V[N.id]}}function D(){G(),h=!0,c!==l&&(c=l,g(c.object))}function G(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:D,resetDefaultState:G,dispose:y,releaseStatesOfGeometry:M,releaseStatesOfProgram:I,initAttributes:p,enableAttribute:S,disableUnusedAttributes:b}}function xT(t,e,n,i){let r=i.isWebGL2,s;function o(h){s=h}function a(h,f){t.drawArrays(s,h,f),n.update(f,s,1)}function l(h,f,d){if(d===0)return;let g,_;if(r)g=t,_="drawArraysInstanced";else if(g=e.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",g===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[_](s,h,f,d),n.update(f,s,d)}function c(h,f,d){if(d===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let _=0;_<d;_++)this.render(h[_],f[_]);else{g.multiDrawArraysWEBGL(s,h,0,f,0,d);let _=0;for(let x=0;x<d;x++)_+=f[x];n.update(_,s,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function MT(t,e,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(C){if(C==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&t.constructor.name==="WebGL2RenderingContext",a=n.precision!==void 0?n.precision:"highp",l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=n.logarithmicDepthBuffer===!0,f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),d=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_TEXTURE_SIZE),_=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),x=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),u=t.getParameter(t.MAX_VARYING_VECTORS),m=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),p=d>0,S=o||e.has("OES_texture_float"),A=p&&S,b=o?t.getParameter(t.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:_,maxAttributes:x,maxVertexUniforms:v,maxVaryings:u,maxFragmentUniforms:m,vertexTextures:p,floatFragmentTextures:S,floatVertexTextures:A,maxSamples:b}}function ST(t){let e=this,n=null,i=0,r=!1,s=!1,o=new Hi,a=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let g=f.length!==0||d||i!==0||r;return r=d,i=f.length,g},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){n=h(f,d,0)},this.setState=function(f,d,g){let _=f.clippingPlanes,x=f.clipIntersection,v=f.clipShadows,u=t.get(f);if(!r||_===null||_.length===0||s&&!v)s?h(null):c();else{let m=s?0:i,p=m*4,S=u.clippingState||null;l.value=S,S=h(_,d,p,g);for(let A=0;A!==p;++A)S[A]=n[A];u.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,g,_){let x=f!==null?f.length:0,v=null;if(x!==0){if(v=l.value,_!==!0||v===null){let u=g+x*4,m=d.matrixWorldInverse;a.getNormalMatrix(m),(v===null||v.length<u)&&(v=new Float32Array(u));for(let p=0,S=g;p!==x;++p,S+=4)o.copy(f[p]).applyMatrix4(m,a),o.normal.toArray(v,S),v[S+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,v}}function ET(t){let e=new WeakMap;function n(o,a){return a===Pf?o.mapping=vo:a===Lf&&(o.mapping=yo),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Pf||a===Lf)if(e.has(o)){let l=e.get(o).texture;return n(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Hf(l.height/2);return c.fromEquirectangularTexture(t,o),e.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var su=class extends iu{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},ho=4,my=[.125,.215,.35,.446,.526,.582],ns=20,Mf=new su,gy=new Fe,Sf=null,Ef=0,wf=0,es=(1+Math.sqrt(5))/2,so=1/es,vy=[new O(1,1,1),new O(-1,1,1),new O(1,1,-1),new O(-1,1,-1),new O(0,es,so),new O(0,es,-so),new O(so,0,es),new O(-so,0,es),new O(es,so,0),new O(-es,so,0)],ou=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){Sf=this._renderer.getRenderTarget(),Ef=this._renderer.getActiveCubeFace(),wf=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_y(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Sf,Ef,wf),e.scissorTest=!1,Uc(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===vo||e.mapping===yo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Sf=this._renderer.getRenderTarget(),Ef=this._renderer.getActiveCubeFace(),wf=this._renderer.getActiveMipmapLevel();let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:$n,minFilter:$n,generateMipmaps:!1,type:Na,format:ui,colorSpace:Wi,depthBuffer:!1},r=yy(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yy(e,n,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wT(s)),this._blurMaterial=TT(s,e,n)}return r}_compileMaterial(e){let n=new le(this._lodPlanes[0],e);this._renderer.compile(n,Mf)}_sceneToCubeUV(e,n,i,r){let a=new gn(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(gy),h.toneMapping=Tr,h.autoClear=!1;let g=new Ct({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),_=new le(new Ei,g),x=!1,v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,x=!0):(g.color.copy(gy),x=!0);for(let u=0;u<6;u++){let m=u%3;m===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):m===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let p=this._cubeSize;Uc(r,m*p,u>2?p:0,p,p),h.setRenderTarget(r),x&&h.render(_,a),h.render(e,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=v}_textureToCubeUV(e,n){let i=this._renderer,r=e.mapping===vo||e.mapping===yo;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=xy()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_y());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new le(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Uc(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,Mf)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=vy[(r-1)%vy.length];this._blur(e,r-1,r,s,o)}n.autoClear=i}_blur(e,n,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new le(this._lodPlanes[r],c),d=c.uniforms,g=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*ns-1),x=s/_,v=isFinite(s)?1+Math.floor(h*x):ns;v>ns&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${ns}`);let u=[],m=0;for(let C=0;C<ns;++C){let E=C/x,y=Math.exp(-E*E/2);u.push(y),C===0?m+=y:C<v&&(m+=2*y)}for(let C=0;C<u.length;C++)u[C]=u[C]/m;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:p}=this;d.dTheta.value=_,d.mipInt.value=p-i;let S=this._sizeLods[r],A=3*S*(r>p-ho?r-p+ho:0),b=4*(this._cubeSize-S);Uc(n,A,b,3*S,2*S),l.setRenderTarget(n),l.render(f,Mf)}};function wT(t){let e=[],n=[],i=[],r=t,s=t-ho+1+my.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);n.push(a);let l=1/a;o>t-ho?l=my[o-t+ho-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],g=6,_=6,x=3,v=2,u=1,m=new Float32Array(x*_*g),p=new Float32Array(v*_*g),S=new Float32Array(u*_*g);for(let b=0;b<g;b++){let C=b%3*2/3-1,E=b>2?0:-1,y=[C,E,0,C+2/3,E,0,C+2/3,E+1,0,C,E,0,C+2/3,E+1,0,C,E+1,0];m.set(y,x*_*b),p.set(d,v*_*b);let M=[b,b,b,b,b,b];S.set(M,u*_*b)}let A=new Un;A.setAttribute("position",new wn(m,x)),A.setAttribute("uv",new wn(p,v)),A.setAttribute("faceIndex",new wn(S,u)),e.push(A),r>ho&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function yy(t,e,n){let i=new Xi(t,e,n);return i.texture.mapping=vu,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Uc(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function TT(t,e,n){let i=new Float32Array(ns),r=new O(0,1,0);return new qi({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:vp(),fragmentShader:`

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
		`,blending:wr,depthTest:!1,depthWrite:!1})}function _y(){return new qi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vp(),fragmentShader:`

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
		`,blending:wr,depthTest:!1,depthWrite:!1})}function xy(){return new qi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wr,depthTest:!1,depthWrite:!1})}function vp(){return`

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
	`}function bT(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Pf||l===Lf,h=l===vo||l===yo;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=e.get(a);return n===null&&(n=new ou(t)),f=c?n.fromEquirectangular(a,f):n.fromCubemap(a,f),e.set(a,f),f.texture}else{if(e.has(a))return e.get(a).texture;{let f=a.image;if(c&&f&&f.height>0||h&&f&&r(f)){n===null&&(n=new ou(t));let d=c?n.fromEquirectangular(a):n.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",s),d.texture}else return null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function AT(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){let r=n(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function CT(t,e,n,i){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let _ in d.attributes)e.remove(d.attributes[_]);for(let _ in d.morphAttributes){let x=d.morphAttributes[_];for(let v=0,u=x.length;v<u;v++)e.remove(x[v])}d.removeEventListener("dispose",o),delete r[d.id];let g=s.get(d);g&&(e.remove(g),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,n.memory.geometries++),d}function l(f){let d=f.attributes;for(let _ in d)e.update(d[_],t.ARRAY_BUFFER);let g=f.morphAttributes;for(let _ in g){let x=g[_];for(let v=0,u=x.length;v<u;v++)e.update(x[v],t.ARRAY_BUFFER)}}function c(f){let d=[],g=f.index,_=f.attributes.position,x=0;if(g!==null){let m=g.array;x=g.version;for(let p=0,S=m.length;p<S;p+=3){let A=m[p+0],b=m[p+1],C=m[p+2];d.push(A,b,b,C,C,A)}}else if(_!==void 0){let m=_.array;x=_.version;for(let p=0,S=m.length/3-1;p<S;p+=3){let A=p+0,b=p+1,C=p+2;d.push(A,b,b,C,C,A)}}else return;let v=new(t_(d)?nu:tu)(d,1);v.version=x;let u=s.get(f);u&&e.remove(u),s.set(f,v)}function h(f){let d=s.get(f);if(d){let g=f.index;g!==null&&d.version<g.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function RT(t,e,n,i){let r=i.isWebGL2,s;function o(g){s=g}let a,l;function c(g){a=g.type,l=g.bytesPerElement}function h(g,_){t.drawElements(s,_,a,g*l),n.update(_,s,1)}function f(g,_,x){if(x===0)return;let v,u;if(r)v=t,u="drawElementsInstanced";else if(v=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",v===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}v[u](s,_,a,g*l,x),n.update(_,s,x)}function d(g,_,x){if(x===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let u=0;u<x;u++)this.render(g[u]/l,_[u]);else{v.multiDrawElementsWEBGL(s,_,0,a,g,0,x);let u=0;for(let m=0;m<x;m++)u+=_[m];n.update(u,s,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=f,this.renderMultiDraw=d}function PT(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function LT(t,e){return t[0]-e[0]}function IT(t,e){return Math.abs(e[1])-Math.abs(t[1])}function NT(t,e,n){let i={},r=new Float32Array(8),s=new WeakMap,o=new Gt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,f){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=g!==void 0?g.length:0,x=s.get(h);if(x===void 0||x.count!==_){let N=function(){D.dispose(),s.delete(h),h.removeEventListener("dispose",N)};x!==void 0&&x.texture.dispose();let m=h.morphAttributes.position!==void 0,p=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],b=h.morphAttributes.normal||[],C=h.morphAttributes.color||[],E=0;m===!0&&(E=1),p===!0&&(E=2),S===!0&&(E=3);let y=h.attributes.position.count*E,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let I=new Float32Array(y*M*4*_),D=new Kc(I,y,M,_);D.type=Er,D.needsUpdate=!0;let G=E*4;for(let B=0;B<_;B++){let V=A[B],k=b[B],J=C[B],H=y*M*4*B;for(let j=0;j<V.count;j++){let ee=j*G;m===!0&&(o.fromBufferAttribute(V,j),I[H+ee+0]=o.x,I[H+ee+1]=o.y,I[H+ee+2]=o.z,I[H+ee+3]=0),p===!0&&(o.fromBufferAttribute(k,j),I[H+ee+4]=o.x,I[H+ee+5]=o.y,I[H+ee+6]=o.z,I[H+ee+7]=0),S===!0&&(o.fromBufferAttribute(J,j),I[H+ee+8]=o.x,I[H+ee+9]=o.y,I[H+ee+10]=o.z,I[H+ee+11]=J.itemSize===4?o.w:1)}}x={count:_,texture:D,size:new Oe(y,M)},s.set(h,x),h.addEventListener("dispose",N)}let v=0;for(let m=0;m<d.length;m++)v+=d[m];let u=h.morphTargetsRelative?1:1-v;f.getUniforms().setValue(t,"morphTargetBaseInfluence",u),f.getUniforms().setValue(t,"morphTargetInfluences",d),f.getUniforms().setValue(t,"morphTargetsTexture",x.texture,n),f.getUniforms().setValue(t,"morphTargetsTextureSize",x.size)}else{let g=d===void 0?0:d.length,_=i[h.id];if(_===void 0||_.length!==g){_=[];for(let p=0;p<g;p++)_[p]=[p,0];i[h.id]=_}for(let p=0;p<g;p++){let S=_[p];S[0]=p,S[1]=d[p]}_.sort(IT);for(let p=0;p<8;p++)p<g&&_[p][1]?(a[p][0]=_[p][0],a[p][1]=_[p][1]):(a[p][0]=Number.MAX_SAFE_INTEGER,a[p][1]=0);a.sort(LT);let x=h.morphAttributes.position,v=h.morphAttributes.normal,u=0;for(let p=0;p<8;p++){let S=a[p],A=S[0],b=S[1];A!==Number.MAX_SAFE_INTEGER&&b?(x&&h.getAttribute("morphTarget"+p)!==x[A]&&h.setAttribute("morphTarget"+p,x[A]),v&&h.getAttribute("morphNormal"+p)!==v[A]&&h.setAttribute("morphNormal"+p,v[A]),r[p]=b,u+=b):(x&&h.hasAttribute("morphTarget"+p)===!0&&h.deleteAttribute("morphTarget"+p),v&&h.hasAttribute("morphNormal"+p)===!0&&h.deleteAttribute("morphNormal"+p),r[p]=0)}let m=h.morphTargetsRelative?1:1-u;f.getUniforms().setValue(t,"morphTargetBaseInfluence",m),f.getUniforms().setValue(t,"morphTargetInfluences",r)}}return{update:l}}function DT(t,e,n,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}var au=class extends jn{constructor(e,n,i,r,s,o,a,l,c,h){if(h=h!==void 0?h:ss,h!==ss&&h!==_o)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ss&&(i=Sr),i===void 0&&h===_o&&(i=rs),super(null,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=a!==void 0?a:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},s_=new jn,o_=new au(1,1);o_.compareFunction=Qy;var a_=new Kc,l_=new Ff,c_=new ru,My=[],Sy=[],Ey=new Float32Array(16),wy=new Float32Array(9),Ty=new Float32Array(4);function Eo(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,s=My[r];if(s===void 0&&(s=new Float32Array(r),My[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Ut(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ot(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function _u(t,e){let n=Sy[e];n===void 0&&(n=new Int32Array(e),Sy[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function UT(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function OT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ut(n,e))return;t.uniform2fv(this.addr,e),Ot(n,e)}}function kT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Ut(n,e))return;t.uniform3fv(this.addr,e),Ot(n,e)}}function FT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ut(n,e))return;t.uniform4fv(this.addr,e),Ot(n,e)}}function zT(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ut(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ot(n,e)}else{if(Ut(n,i))return;Ty.set(i),t.uniformMatrix2fv(this.addr,!1,Ty),Ot(n,i)}}function BT(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ut(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ot(n,e)}else{if(Ut(n,i))return;wy.set(i),t.uniformMatrix3fv(this.addr,!1,wy),Ot(n,i)}}function HT(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ut(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ot(n,e)}else{if(Ut(n,i))return;Ey.set(i),t.uniformMatrix4fv(this.addr,!1,Ey),Ot(n,i)}}function VT(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function GT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ut(n,e))return;t.uniform2iv(this.addr,e),Ot(n,e)}}function WT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ut(n,e))return;t.uniform3iv(this.addr,e),Ot(n,e)}}function XT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ut(n,e))return;t.uniform4iv(this.addr,e),Ot(n,e)}}function YT(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function qT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ut(n,e))return;t.uniform2uiv(this.addr,e),Ot(n,e)}}function $T(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ut(n,e))return;t.uniform3uiv(this.addr,e),Ot(n,e)}}function ZT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ut(n,e))return;t.uniform4uiv(this.addr,e),Ot(n,e)}}function jT(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s=this.type===t.SAMPLER_2D_SHADOW?o_:s_;n.setTexture2D(e||s,r)}function JT(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||l_,r)}function KT(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||c_,r)}function QT(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||a_,r)}function eb(t){switch(t){case 5126:return UT;case 35664:return OT;case 35665:return kT;case 35666:return FT;case 35674:return zT;case 35675:return BT;case 35676:return HT;case 5124:case 35670:return VT;case 35667:case 35671:return GT;case 35668:case 35672:return WT;case 35669:case 35673:return XT;case 5125:return YT;case 36294:return qT;case 36295:return $T;case 36296:return ZT;case 35678:case 36198:case 36298:case 36306:case 35682:return jT;case 35679:case 36299:case 36307:return JT;case 35680:case 36300:case 36308:case 36293:return KT;case 36289:case 36303:case 36311:case 36292:return QT}}function tb(t,e){t.uniform1fv(this.addr,e)}function nb(t,e){let n=Eo(e,this.size,2);t.uniform2fv(this.addr,n)}function ib(t,e){let n=Eo(e,this.size,3);t.uniform3fv(this.addr,n)}function rb(t,e){let n=Eo(e,this.size,4);t.uniform4fv(this.addr,n)}function sb(t,e){let n=Eo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function ob(t,e){let n=Eo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function ab(t,e){let n=Eo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function lb(t,e){t.uniform1iv(this.addr,e)}function cb(t,e){t.uniform2iv(this.addr,e)}function ub(t,e){t.uniform3iv(this.addr,e)}function hb(t,e){t.uniform4iv(this.addr,e)}function db(t,e){t.uniform1uiv(this.addr,e)}function fb(t,e){t.uniform2uiv(this.addr,e)}function pb(t,e){t.uniform3uiv(this.addr,e)}function mb(t,e){t.uniform4uiv(this.addr,e)}function gb(t,e,n){let i=this.cache,r=e.length,s=_u(n,r);Ut(i,s)||(t.uniform1iv(this.addr,s),Ot(i,s));for(let o=0;o!==r;++o)n.setTexture2D(e[o]||s_,s[o])}function vb(t,e,n){let i=this.cache,r=e.length,s=_u(n,r);Ut(i,s)||(t.uniform1iv(this.addr,s),Ot(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||l_,s[o])}function yb(t,e,n){let i=this.cache,r=e.length,s=_u(n,r);Ut(i,s)||(t.uniform1iv(this.addr,s),Ot(i,s));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||c_,s[o])}function _b(t,e,n){let i=this.cache,r=e.length,s=_u(n,r);Ut(i,s)||(t.uniform1iv(this.addr,s),Ot(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||a_,s[o])}function xb(t){switch(t){case 5126:return tb;case 35664:return nb;case 35665:return ib;case 35666:return rb;case 35674:return sb;case 35675:return ob;case 35676:return ab;case 5124:case 35670:return lb;case 35667:case 35671:return cb;case 35668:case 35672:return ub;case 35669:case 35673:return hb;case 5125:return db;case 36294:return fb;case 36295:return pb;case 36296:return mb;case 35678:case 36198:case 36298:case 36306:case 35682:return gb;case 35679:case 36299:case 36307:return vb;case 35680:case 36300:case 36308:case 36293:return yb;case 36289:case 36303:case 36311:case 36292:return _b}}var Vf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=eb(n.type)}},Gf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=xb(n.type)}},Wf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,n[a.id],i)}}},Tf=/(\w+)(\])?(\[|\.)?/g;function by(t,e){t.seq.push(e),t.map[e.id]=e}function Mb(t,e,n){let i=t.name,r=i.length;for(Tf.lastIndex=0;;){let s=Tf.exec(i),o=Tf.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){by(n,c===void 0?new Vf(a,t,e):new Gf(a,t,e));break}else{let f=n.map[a];f===void 0&&(f=new Wf(a),by(n,f)),n=f}}}var go=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(n,r),o=e.getUniformLocation(n,s.name);Mb(s,o,this)}}setValue(e,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){let a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in n&&i.push(o)}return i}};function Ay(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var Sb=37297,Eb=0;function wb(t,e){let n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}function Tb(t){let e=rt.getPrimaries(rt.workingColorSpace),n=rt.getPrimaries(t),i;switch(e===n?i="":e===Yc&&n===Xc?i="LinearDisplayP3ToLinearSRGB":e===Xc&&n===Yc&&(i="LinearSRGBToLinearDisplayP3"),t){case Wi:case yu:return[i,"LinearTransferOETF"];case Et:case mp:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[i,"LinearTransferOETF"]}}function Cy(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+wb(t.getShaderSource(e),o)}else return r}function bb(t,e){let n=Tb(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function Ab(t,e){let n;switch(e){case IM:n="Linear";break;case NM:n="Reinhard";break;case DM:n="OptimizedCineon";break;case UM:n="ACESFilmic";break;case kM:n="AgX";break;case OM:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function Cb(t){return[t.extensionDerivatives||t.envMapCubeUVHeight||t.bumpMap||t.normalMapTangentSpace||t.clearcoatNormalMap||t.flatShading||t.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(t.extensionFragDepth||t.logarithmicDepthBuffer)&&t.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",t.extensionDrawBuffers&&t.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(t.extensionShaderTextureLOD||t.envMap||t.transmission)&&t.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(fo).join(`
`)}function Rb(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(fo).join(`
`)}function Pb(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Lb(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=t.getActiveAttrib(e,r),o=s.name,a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function fo(t){return t!==""}function Ry(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Py(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ib=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xf(t){return t.replace(Ib,Db)}var Nb=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Db(t,e){let n=He[e];if(n===void 0){let i=Nb.get(e);if(i!==void 0)n=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Xf(n)}var Ub=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ly(t){return t.replace(Ub,Ob)}function Ob(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Iy(t){let e="precision "+t.precision+` float;
precision `+t.precision+" int;";return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function kb(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Vy?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===oM?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Bi&&(e="SHADOWMAP_TYPE_VSM"),e}function Fb(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case vo:case yo:e="ENVMAP_TYPE_CUBE";break;case vu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zb(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===yo&&(e="ENVMAP_MODE_REFRACTION"),e}function Bb(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case fp:e="ENVMAP_BLENDING_MULTIPLY";break;case PM:e="ENVMAP_BLENDING_MIX";break;case LM:e="ENVMAP_BLENDING_ADD";break}return e}function Hb(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Vb(t,e,n,i){let r=t.getContext(),s=n.defines,o=n.vertexShader,a=n.fragmentShader,l=kb(n),c=Fb(n),h=zb(n),f=Bb(n),d=Hb(n),g=n.isWebGL2?"":Cb(n),_=Rb(n),x=Pb(s),v=r.createProgram(),u,m,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(u=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(fo).join(`
`),u.length>0&&(u+=`
`),m=[g,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(fo).join(`
`),m.length>0&&(m+=`
`)):(u=[Iy(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),m=[g,Iy(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Tr?"#define TONE_MAPPING":"",n.toneMapping!==Tr?He.tonemapping_pars_fragment:"",n.toneMapping!==Tr?Ab("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,bb("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(fo).join(`
`)),o=Xf(o),o=Ry(o,n),o=Py(o,n),a=Xf(a),a=Ry(a,n),a=Py(a,n),o=Ly(o),a=Ly(a),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,u=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,m=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===Jv?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Jv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=p+u+o,A=p+m+a,b=Ay(r,r.VERTEX_SHADER,S),C=Ay(r,r.FRAGMENT_SHADER,A);r.attachShader(v,b),r.attachShader(v,C),n.index0AttributeName!==void 0?r.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(D){if(t.debug.checkShaderErrors){let G=r.getProgramInfoLog(v).trim(),N=r.getShaderInfoLog(b).trim(),B=r.getShaderInfoLog(C).trim(),V=!0,k=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(V=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,v,b,C);else{let J=Cy(r,b,"vertex"),H=Cy(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Program Info Log: `+G+`
`+J+`
`+H)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(N===""||B==="")&&(k=!1);k&&(D.diagnostics={runnable:V,programLog:G,vertexShader:{log:N,prefix:u},fragmentShader:{log:B,prefix:m}})}r.deleteShader(b),r.deleteShader(C),y=new go(r,v),M=Lb(r,v)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let I=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(v,Sb)),I},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Eb++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=C,this}var Gb=0,Yf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new qf(e),n.set(e,i)),i}},qf=class{constructor(e){this.id=Gb++,this.code=e,this.usedTimes=0}};function Wb(t,e,n,i,r,s,o){let a=new eu,l=new Yf,c=[],h=r.isWebGL2,f=r.logarithmicDepthBuffer,d=r.vertexTextures,g=r.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return y===0?"uv":`uv${y}`}function v(y,M,I,D,G){let N=D.fog,B=G.geometry,V=y.isMeshStandardMaterial?D.environment:null,k=(y.isMeshStandardMaterial?n:e).get(y.envMap||V),J=k&&k.mapping===vu?k.image.height:null,H=_[y.type];y.precision!==null&&(g=r.getMaxPrecision(y.precision),g!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",g,"instead."));let j=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ee=j!==void 0?j.length:0,ce=0;B.morphAttributes.position!==void 0&&(ce=1),B.morphAttributes.normal!==void 0&&(ce=2),B.morphAttributes.color!==void 0&&(ce=3);let Z,K,me,Se;if(H){let on=Mi[H];Z=on.vertexShader,K=on.fragmentShader}else Z=y.vertexShader,K=y.fragmentShader,l.update(y),me=l.getVertexShaderID(y),Se=l.getFragmentShaderID(y);let Me=t.getRenderTarget(),Ne=G.isInstancedMesh===!0,De=G.isBatchedMesh===!0,Ae=!!y.map,je=!!y.matcap,L=!!k,q=!!y.aoMap,Y=!!y.lightMap,se=!!y.bumpMap,ue=!!y.normalMap,Qe=!!y.displacementMap,Te=!!y.emissiveMap,R=!!y.metalnessMap,w=!!y.roughnessMap,F=y.anisotropy>0,Q=y.clearcoat>0,te=y.iridescence>0,re=y.sheen>0,Ee=y.transmission>0,pe=F&&!!y.anisotropyMap,ye=Q&&!!y.clearcoatMap,Pe=Q&&!!y.clearcoatNormalMap,Ve=Q&&!!y.clearcoatRoughnessMap,ne=te&&!!y.iridescenceMap,nt=te&&!!y.iridescenceThicknessMap,qe=re&&!!y.sheenColorMap,Ue=re&&!!y.sheenRoughnessMap,be=!!y.specularMap,_e=!!y.specularColorMap,Be=!!y.specularIntensityMap,et=Ee&&!!y.transmissionMap,xt=Ee&&!!y.thicknessMap,We=!!y.gradientMap,oe=!!y.alphaMap,U=y.alphaTest>0,he=!!y.alphaHash,de=!!y.extensions,Le=!!B.attributes.uv1,Ce=!!B.attributes.uv2,st=!!B.attributes.uv3,ot=Tr;return y.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(ot=t.toneMapping),{isWebGL2:h,shaderID:H,shaderType:y.type,shaderName:y.name,vertexShader:Z,fragmentShader:K,defines:y.defines,customVertexShaderID:me,customFragmentShaderID:Se,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:g,batching:De,instancing:Ne,instancingColor:Ne&&G.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Me===null?t.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:Wi,map:Ae,matcap:je,envMap:L,envMapMode:L&&k.mapping,envMapCubeUVHeight:J,aoMap:q,lightMap:Y,bumpMap:se,normalMap:ue,displacementMap:d&&Qe,emissiveMap:Te,normalMapObjectSpace:ue&&y.normalMapType===ZM,normalMapTangentSpace:ue&&y.normalMapType===Ky,metalnessMap:R,roughnessMap:w,anisotropy:F,anisotropyMap:pe,clearcoat:Q,clearcoatMap:ye,clearcoatNormalMap:Pe,clearcoatRoughnessMap:Ve,iridescence:te,iridescenceMap:ne,iridescenceThicknessMap:nt,sheen:re,sheenColorMap:qe,sheenRoughnessMap:Ue,specularMap:be,specularColorMap:_e,specularIntensityMap:Be,transmission:Ee,transmissionMap:et,thicknessMap:xt,gradientMap:We,opaque:y.transparent===!1&&y.blending===po,alphaMap:oe,alphaTest:U,alphaHash:he,combine:y.combine,mapUv:Ae&&x(y.map.channel),aoMapUv:q&&x(y.aoMap.channel),lightMapUv:Y&&x(y.lightMap.channel),bumpMapUv:se&&x(y.bumpMap.channel),normalMapUv:ue&&x(y.normalMap.channel),displacementMapUv:Qe&&x(y.displacementMap.channel),emissiveMapUv:Te&&x(y.emissiveMap.channel),metalnessMapUv:R&&x(y.metalnessMap.channel),roughnessMapUv:w&&x(y.roughnessMap.channel),anisotropyMapUv:pe&&x(y.anisotropyMap.channel),clearcoatMapUv:ye&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Pe&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ve&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&x(y.sheenRoughnessMap.channel),specularMapUv:be&&x(y.specularMap.channel),specularColorMapUv:_e&&x(y.specularColorMap.channel),specularIntensityMapUv:Be&&x(y.specularIntensityMap.channel),transmissionMapUv:et&&x(y.transmissionMap.channel),thicknessMapUv:xt&&x(y.thicknessMap.channel),alphaMapUv:oe&&x(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ue||F),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,vertexUv1s:Le,vertexUv2s:Ce,vertexUv3s:st,pointsUvs:G.isPoints===!0&&!!B.attributes.uv&&(Ae||oe),fog:!!N,useFog:y.fog===!0,fogExp2:N&&N.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:G.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ce,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:ot,useLegacyLights:t._useLegacyLights,decodeVideoTexture:Ae&&y.map.isVideoTexture===!0&&rt.getTransfer(y.map.colorSpace)===dt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===vn,flipSided:y.side===En,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:de&&y.extensions.derivatives===!0,extensionFragDepth:de&&y.extensions.fragDepth===!0,extensionDrawBuffers:de&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:de&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:de&&y.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function u(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)M.push(I),M.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(m(M,y),p(M,y),M.push(t.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function m(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function p(y,M){a.disableAll(),M.isWebGL2&&a.enable(0),M.supportsVertexTextures&&a.enable(1),M.instancing&&a.enable(2),M.instancingColor&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.skinning&&a.enable(4),M.morphTargets&&a.enable(5),M.morphNormals&&a.enable(6),M.morphColors&&a.enable(7),M.premultipliedAlpha&&a.enable(8),M.shadowMapEnabled&&a.enable(9),M.useLegacyLights&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),y.push(a.mask)}function S(y){let M=_[y.type],I;if(M){let D=Mi[M];I=NS.clone(D.uniforms)}else I=y.uniforms;return I}function A(y,M){let I;for(let D=0,G=c.length;D<G;D++){let N=c[D];if(N.cacheKey===M){I=N,++I.usedTimes;break}}return I===void 0&&(I=new Vb(t,M,y,s),c.push(I)),I}function b(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),y.destroy()}}function C(y){l.remove(y)}function E(){l.dispose()}return{getParameters:v,getProgramCacheKey:u,getUniforms:S,acquireProgram:A,releaseProgram:b,releaseShaderCache:C,programs:c,dispose:E}}function Xb(){let t=new WeakMap;function e(s){let o=t.get(s);return o===void 0&&(o={},t.set(s,o)),o}function n(s){t.delete(s)}function i(s,o,a){t.get(s)[o]=a}function r(){t=new WeakMap}return{get:e,remove:n,update:i,dispose:r}}function Yb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Ny(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Dy(){let t=[],e=0,n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(f,d,g,_,x,v){let u=t[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:g,groupOrder:_,renderOrder:f.renderOrder,z:x,group:v},t[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=g,u.groupOrder=_,u.renderOrder=f.renderOrder,u.z=x,u.group=v),e++,u}function a(f,d,g,_,x,v){let u=o(f,d,g,_,x,v);g.transmission>0?i.push(u):g.transparent===!0?r.push(u):n.push(u)}function l(f,d,g,_,x,v){let u=o(f,d,g,_,x,v);g.transmission>0?i.unshift(u):g.transparent===!0?r.unshift(u):n.unshift(u)}function c(f,d){n.length>1&&n.sort(f||Yb),i.length>1&&i.sort(d||Ny),r.length>1&&r.sort(d||Ny)}function h(){for(let f=e,d=t.length;f<d;f++){let g=t[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function qb(){let t=new WeakMap;function e(i,r){let s=t.get(i),o;return s===void 0?(o=new Dy,t.set(i,[o])):r>=s.length?(o=new Dy,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function $b(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new O,color:new Fe};break;case"SpotLight":n={position:new O,direction:new O,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":n={color:new Fe,position:new O,halfWidth:new O,halfHeight:new O};break}return t[e.id]=n,n}}}function Zb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var jb=0;function Jb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Kb(t,e){let n=new $b,i=Zb(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new O);let s=new O,o=new wt,a=new wt;function l(h,f){let d=0,g=0,_=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let x=0,v=0,u=0,m=0,p=0,S=0,A=0,b=0,C=0,E=0,y=0;h.sort(Jb);let M=f===!0?Math.PI:1;for(let D=0,G=h.length;D<G;D++){let N=h[D],B=N.color,V=N.intensity,k=N.distance,J=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)d+=B.r*V*M,g+=B.g*V*M,_+=B.b*V*M;else if(N.isLightProbe){for(let H=0;H<9;H++)r.probe[H].addScaledVector(N.sh.coefficients[H],V);y++}else if(N.isDirectionalLight){let H=n.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity*M),N.castShadow){let j=N.shadow,ee=i.get(N);ee.shadowBias=j.bias,ee.shadowNormalBias=j.normalBias,ee.shadowRadius=j.radius,ee.shadowMapSize=j.mapSize,r.directionalShadow[x]=ee,r.directionalShadowMap[x]=J,r.directionalShadowMatrix[x]=N.shadow.matrix,S++}r.directional[x]=H,x++}else if(N.isSpotLight){let H=n.get(N);H.position.setFromMatrixPosition(N.matrixWorld),H.color.copy(B).multiplyScalar(V*M),H.distance=k,H.coneCos=Math.cos(N.angle),H.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),H.decay=N.decay,r.spot[u]=H;let j=N.shadow;if(N.map&&(r.spotLightMap[C]=N.map,C++,j.updateMatrices(N),N.castShadow&&E++),r.spotLightMatrix[u]=j.matrix,N.castShadow){let ee=i.get(N);ee.shadowBias=j.bias,ee.shadowNormalBias=j.normalBias,ee.shadowRadius=j.radius,ee.shadowMapSize=j.mapSize,r.spotShadow[u]=ee,r.spotShadowMap[u]=J,b++}u++}else if(N.isRectAreaLight){let H=n.get(N);H.color.copy(B).multiplyScalar(V),H.halfWidth.set(N.width*.5,0,0),H.halfHeight.set(0,N.height*.5,0),r.rectArea[m]=H,m++}else if(N.isPointLight){let H=n.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity*M),H.distance=N.distance,H.decay=N.decay,N.castShadow){let j=N.shadow,ee=i.get(N);ee.shadowBias=j.bias,ee.shadowNormalBias=j.normalBias,ee.shadowRadius=j.radius,ee.shadowMapSize=j.mapSize,ee.shadowCameraNear=j.camera.near,ee.shadowCameraFar=j.camera.far,r.pointShadow[v]=ee,r.pointShadowMap[v]=J,r.pointShadowMatrix[v]=N.shadow.matrix,A++}r.point[v]=H,v++}else if(N.isHemisphereLight){let H=n.get(N);H.skyColor.copy(N.color).multiplyScalar(V*M),H.groundColor.copy(N.groundColor).multiplyScalar(V*M),r.hemi[p]=H,p++}}m>0&&(e.isWebGL2?t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ae.LTC_FLOAT_1,r.rectAreaLTC2=ae.LTC_FLOAT_2):(r.rectAreaLTC1=ae.LTC_HALF_1,r.rectAreaLTC2=ae.LTC_HALF_2):t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ae.LTC_FLOAT_1,r.rectAreaLTC2=ae.LTC_FLOAT_2):t.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=ae.LTC_HALF_1,r.rectAreaLTC2=ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=d,r.ambient[1]=g,r.ambient[2]=_;let I=r.hash;(I.directionalLength!==x||I.pointLength!==v||I.spotLength!==u||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==S||I.numPointShadows!==A||I.numSpotShadows!==b||I.numSpotMaps!==C||I.numLightProbes!==y)&&(r.directional.length=x,r.spot.length=u,r.rectArea.length=m,r.point.length=v,r.hemi.length=p,r.directionalShadow.length=S,r.directionalShadowMap.length=S,r.pointShadow.length=A,r.pointShadowMap.length=A,r.spotShadow.length=b,r.spotShadowMap.length=b,r.directionalShadowMatrix.length=S,r.pointShadowMatrix.length=A,r.spotLightMatrix.length=b+C-E,r.spotLightMap.length=C,r.numSpotLightShadowsWithMaps=E,r.numLightProbes=y,I.directionalLength=x,I.pointLength=v,I.spotLength=u,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=S,I.numPointShadows=A,I.numSpotShadows=b,I.numSpotMaps=C,I.numLightProbes=y,r.version=jb++)}function c(h,f){let d=0,g=0,_=0,x=0,v=0,u=f.matrixWorldInverse;for(let m=0,p=h.length;m<p;m++){let S=h[m];if(S.isDirectionalLight){let A=r.directional[d];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(u),d++}else if(S.isSpotLight){let A=r.spot[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(u),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(u),_++}else if(S.isRectAreaLight){let A=r.rectArea[x];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(u),a.identity(),o.copy(S.matrixWorld),o.premultiply(u),a.extractRotation(o),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let A=r.point[g];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(u),g++}else if(S.isHemisphereLight){let A=r.hemi[v];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(u),v++}}}return{setup:l,setupView:c,state:r}}function Uy(t,e){let n=new Kb(t,e),i=[],r=[];function s(){i.length=0,r.length=0}function o(f){i.push(f)}function a(f){r.push(f)}function l(f){n.setup(i,f)}function c(f){n.setupView(i,f)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:n},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Qb(t,e){let n=new WeakMap;function i(s,o=0){let a=n.get(s),l;return a===void 0?(l=new Uy(t,e),n.set(s,[l])):o>=a.length?(l=new Uy(t,e),a.push(l)):l=a[o],l}function r(){n=new WeakMap}return{get:i,dispose:r}}var $f=class extends Pr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zf=class extends Pr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},e2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t2=`uniform sampler2D shadow_pass;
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
}`;function n2(t,e,n){let i=new Ua,r=new Oe,s=new Oe,o=new Gt,a=new $f({depthPacking:$M}),l=new Zf,c={},h=n.maxTextureSize,f={[Ar]:En,[En]:Ar,[vn]:vn},d=new qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:e2,fragmentShader:t2}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let _=new Un;_.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new le(_,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vy;let u=this.type;this.render=function(b,C,E){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||b.length===0)return;let y=t.getRenderTarget(),M=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),D=t.state;D.setBlending(wr),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let G=u!==Bi&&this.type===Bi,N=u===Bi&&this.type!==Bi;for(let B=0,V=b.length;B<V;B++){let k=b[B],J=k.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;r.copy(J.mapSize);let H=J.getFrameExtents();if(r.multiply(H),s.copy(J.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/H.x),r.x=s.x*H.x,J.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/H.y),r.y=s.y*H.y,J.mapSize.y=s.y)),J.map===null||G===!0||N===!0){let ee=this.type!==Bi?{minFilter:pn,magFilter:pn}:{};J.map!==null&&J.map.dispose(),J.map=new Xi(r.x,r.y,ee),J.map.texture.name=k.name+".shadowMap",J.camera.updateProjectionMatrix()}t.setRenderTarget(J.map),t.clear();let j=J.getViewportCount();for(let ee=0;ee<j;ee++){let ce=J.getViewport(ee);o.set(s.x*ce.x,s.y*ce.y,s.x*ce.z,s.y*ce.w),D.viewport(o),J.updateMatrices(k,ee),i=J.getFrustum(),S(C,E,J.camera,k,this.type)}J.isPointLightShadow!==!0&&this.type===Bi&&m(J,E),J.needsUpdate=!1}u=this.type,v.needsUpdate=!1,t.setRenderTarget(y,M,I)};function m(b,C){let E=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Xi(r.x,r.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,t.setRenderTarget(b.mapPass),t.clear(),t.renderBufferDirect(C,null,E,d,x,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value=b.mapSize,g.uniforms.radius.value=b.radius,t.setRenderTarget(b.map),t.clear(),t.renderBufferDirect(C,null,E,g,x,null)}function p(b,C,E,y){let M=null,I=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)M=I;else if(M=E.isPointLight===!0?l:a,t.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let D=M.uuid,G=C.uuid,N=c[D];N===void 0&&(N={},c[D]=N);let B=N[G];B===void 0&&(B=M.clone(),N[G]=B,C.addEventListener("dispose",A)),M=B}if(M.visible=C.visible,M.wireframe=C.wireframe,y===Bi?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:f[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=t.properties.get(M);D.light=E}return M}function S(b,C,E,y,M){if(b.visible===!1)return;if(b.layers.test(C.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Bi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let G=e.update(b),N=b.material;if(Array.isArray(N)){let B=G.groups;for(let V=0,k=B.length;V<k;V++){let J=B[V],H=N[J.materialIndex];if(H&&H.visible){let j=p(b,H,y,M);b.onBeforeShadow(t,b,C,E,G,j,J),t.renderBufferDirect(E,null,G,j,b,J),b.onAfterShadow(t,b,C,E,G,j,J)}}}else if(N.visible){let B=p(b,N,y,M);b.onBeforeShadow(t,b,C,E,G,B,null),t.renderBufferDirect(E,null,G,B,b,null),b.onAfterShadow(t,b,C,E,G,B,null)}}let D=b.children;for(let G=0,N=D.length;G<N;G++)S(D[G],C,E,y,M)}function A(b){b.target.removeEventListener("dispose",A);for(let E in c){let y=c[E],M=b.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}function i2(t,e,n){let i=n.isWebGL2;function r(){let U=!1,he=new Gt,de=null,Le=new Gt(0,0,0,0);return{setMask:function(Ce){de!==Ce&&!U&&(t.colorMask(Ce,Ce,Ce,Ce),de=Ce)},setLocked:function(Ce){U=Ce},setClear:function(Ce,st,ot,Ft,on){on===!0&&(Ce*=Ft,st*=Ft,ot*=Ft),he.set(Ce,st,ot,Ft),Le.equals(he)===!1&&(t.clearColor(Ce,st,ot,Ft),Le.copy(he))},reset:function(){U=!1,de=null,Le.set(-1,0,0,0)}}}function s(){let U=!1,he=null,de=null,Le=null;return{setTest:function(Ce){Ce?De(t.DEPTH_TEST):Ae(t.DEPTH_TEST)},setMask:function(Ce){he!==Ce&&!U&&(t.depthMask(Ce),he=Ce)},setFunc:function(Ce){if(de!==Ce){switch(Ce){case EM:t.depthFunc(t.NEVER);break;case wM:t.depthFunc(t.ALWAYS);break;case TM:t.depthFunc(t.LESS);break;case Hc:t.depthFunc(t.LEQUAL);break;case bM:t.depthFunc(t.EQUAL);break;case AM:t.depthFunc(t.GEQUAL);break;case CM:t.depthFunc(t.GREATER);break;case RM:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}de=Ce}},setLocked:function(Ce){U=Ce},setClear:function(Ce){Le!==Ce&&(t.clearDepth(Ce),Le=Ce)},reset:function(){U=!1,he=null,de=null,Le=null}}}function o(){let U=!1,he=null,de=null,Le=null,Ce=null,st=null,ot=null,Ft=null,on=null;return{setTest:function(at){U||(at?De(t.STENCIL_TEST):Ae(t.STENCIL_TEST))},setMask:function(at){he!==at&&!U&&(t.stencilMask(at),he=at)},setFunc:function(at,an,pi){(de!==at||Le!==an||Ce!==pi)&&(t.stencilFunc(at,an,pi),de=at,Le=an,Ce=pi)},setOp:function(at,an,pi){(st!==at||ot!==an||Ft!==pi)&&(t.stencilOp(at,an,pi),st=at,ot=an,Ft=pi)},setLocked:function(at){U=at},setClear:function(at){on!==at&&(t.clearStencil(at),on=at)},reset:function(){U=!1,he=null,de=null,Le=null,Ce=null,st=null,ot=null,Ft=null,on=null}}}let a=new r,l=new s,c=new o,h=new WeakMap,f=new WeakMap,d={},g={},_=new WeakMap,x=[],v=null,u=!1,m=null,p=null,S=null,A=null,b=null,C=null,E=null,y=new Fe(0,0,0),M=0,I=!1,D=null,G=null,N=null,B=null,V=null,k=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,H=0,j=t.getParameter(t.VERSION);j.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(j)[1]),J=H>=1):j.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),J=H>=2);let ee=null,ce={},Z=t.getParameter(t.SCISSOR_BOX),K=t.getParameter(t.VIEWPORT),me=new Gt().fromArray(Z),Se=new Gt().fromArray(K);function Me(U,he,de,Le){let Ce=new Uint8Array(4),st=t.createTexture();t.bindTexture(U,st),t.texParameteri(U,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(U,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ot=0;ot<de;ot++)i&&(U===t.TEXTURE_3D||U===t.TEXTURE_2D_ARRAY)?t.texImage3D(he,0,t.RGBA,1,1,Le,0,t.RGBA,t.UNSIGNED_BYTE,Ce):t.texImage2D(he+ot,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Ce);return st}let Ne={};Ne[t.TEXTURE_2D]=Me(t.TEXTURE_2D,t.TEXTURE_2D,1),Ne[t.TEXTURE_CUBE_MAP]=Me(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ne[t.TEXTURE_2D_ARRAY]=Me(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ne[t.TEXTURE_3D]=Me(t.TEXTURE_3D,t.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),De(t.DEPTH_TEST),l.setFunc(Hc),Te(!1),R(mv),De(t.CULL_FACE),ue(wr);function De(U){d[U]!==!0&&(t.enable(U),d[U]=!0)}function Ae(U){d[U]!==!1&&(t.disable(U),d[U]=!1)}function je(U,he){return g[U]!==he?(t.bindFramebuffer(U,he),g[U]=he,i&&(U===t.DRAW_FRAMEBUFFER&&(g[t.FRAMEBUFFER]=he),U===t.FRAMEBUFFER&&(g[t.DRAW_FRAMEBUFFER]=he)),!0):!1}function L(U,he){let de=x,Le=!1;if(U)if(de=_.get(he),de===void 0&&(de=[],_.set(he,de)),U.isWebGLMultipleRenderTargets){let Ce=U.texture;if(de.length!==Ce.length||de[0]!==t.COLOR_ATTACHMENT0){for(let st=0,ot=Ce.length;st<ot;st++)de[st]=t.COLOR_ATTACHMENT0+st;de.length=Ce.length,Le=!0}}else de[0]!==t.COLOR_ATTACHMENT0&&(de[0]=t.COLOR_ATTACHMENT0,Le=!0);else de[0]!==t.BACK&&(de[0]=t.BACK,Le=!0);Le&&(n.isWebGL2?t.drawBuffers(de):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(de))}function q(U){return v!==U?(t.useProgram(U),v=U,!0):!1}let Y={[ts]:t.FUNC_ADD,[lM]:t.FUNC_SUBTRACT,[cM]:t.FUNC_REVERSE_SUBTRACT};if(i)Y[_v]=t.MIN,Y[xv]=t.MAX;else{let U=e.get("EXT_blend_minmax");U!==null&&(Y[_v]=U.MIN_EXT,Y[xv]=U.MAX_EXT)}let se={[uM]:t.ZERO,[hM]:t.ONE,[dM]:t.SRC_COLOR,[Cf]:t.SRC_ALPHA,[yM]:t.SRC_ALPHA_SATURATE,[gM]:t.DST_COLOR,[pM]:t.DST_ALPHA,[fM]:t.ONE_MINUS_SRC_COLOR,[Rf]:t.ONE_MINUS_SRC_ALPHA,[vM]:t.ONE_MINUS_DST_COLOR,[mM]:t.ONE_MINUS_DST_ALPHA,[_M]:t.CONSTANT_COLOR,[xM]:t.ONE_MINUS_CONSTANT_COLOR,[MM]:t.CONSTANT_ALPHA,[SM]:t.ONE_MINUS_CONSTANT_ALPHA};function ue(U,he,de,Le,Ce,st,ot,Ft,on,at){if(U===wr){u===!0&&(Ae(t.BLEND),u=!1);return}if(u===!1&&(De(t.BLEND),u=!0),U!==aM){if(U!==m||at!==I){if((p!==ts||b!==ts)&&(t.blendEquation(t.FUNC_ADD),p=ts,b=ts),at)switch(U){case po:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case gv:t.blendFunc(t.ONE,t.ONE);break;case vv:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case yv:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case po:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case gv:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case vv:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case yv:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,A=null,C=null,E=null,y.set(0,0,0),M=0,m=U,I=at}return}Ce=Ce||he,st=st||de,ot=ot||Le,(he!==p||Ce!==b)&&(t.blendEquationSeparate(Y[he],Y[Ce]),p=he,b=Ce),(de!==S||Le!==A||st!==C||ot!==E)&&(t.blendFuncSeparate(se[de],se[Le],se[st],se[ot]),S=de,A=Le,C=st,E=ot),(Ft.equals(y)===!1||on!==M)&&(t.blendColor(Ft.r,Ft.g,Ft.b,on),y.copy(Ft),M=on),m=U,I=!1}function Qe(U,he){U.side===vn?Ae(t.CULL_FACE):De(t.CULL_FACE);let de=U.side===En;he&&(de=!de),Te(de),U.blending===po&&U.transparent===!1?ue(wr):ue(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),a.setMask(U.colorWrite);let Le=U.stencilWrite;c.setTest(Le),Le&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),F(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?De(t.SAMPLE_ALPHA_TO_COVERAGE):Ae(t.SAMPLE_ALPHA_TO_COVERAGE)}function Te(U){D!==U&&(U?t.frontFace(t.CW):t.frontFace(t.CCW),D=U)}function R(U){U!==rM?(De(t.CULL_FACE),U!==G&&(U===mv?t.cullFace(t.BACK):U===sM?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ae(t.CULL_FACE),G=U}function w(U){U!==N&&(J&&t.lineWidth(U),N=U)}function F(U,he,de){U?(De(t.POLYGON_OFFSET_FILL),(B!==he||V!==de)&&(t.polygonOffset(he,de),B=he,V=de)):Ae(t.POLYGON_OFFSET_FILL)}function Q(U){U?De(t.SCISSOR_TEST):Ae(t.SCISSOR_TEST)}function te(U){U===void 0&&(U=t.TEXTURE0+k-1),ee!==U&&(t.activeTexture(U),ee=U)}function re(U,he,de){de===void 0&&(ee===null?de=t.TEXTURE0+k-1:de=ee);let Le=ce[de];Le===void 0&&(Le={type:void 0,texture:void 0},ce[de]=Le),(Le.type!==U||Le.texture!==he)&&(ee!==de&&(t.activeTexture(de),ee=de),t.bindTexture(U,he||Ne[U]),Le.type=U,Le.texture=he)}function Ee(){let U=ce[ee];U!==void 0&&U.type!==void 0&&(t.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function pe(){try{t.compressedTexImage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{t.compressedTexImage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{t.texSubImage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ve(){try{t.texSubImage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qe(){try{t.texStorage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ue(){try{t.texStorage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{t.texImage2D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{t.texImage3D.apply(t,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Be(U){me.equals(U)===!1&&(t.scissor(U.x,U.y,U.z,U.w),me.copy(U))}function et(U){Se.equals(U)===!1&&(t.viewport(U.x,U.y,U.z,U.w),Se.copy(U))}function xt(U,he){let de=f.get(he);de===void 0&&(de=new WeakMap,f.set(he,de));let Le=de.get(U);Le===void 0&&(Le=t.getUniformBlockIndex(he,U.name),de.set(U,Le))}function We(U,he){let Le=f.get(he).get(U);h.get(he)!==Le&&(t.uniformBlockBinding(he,Le,U.__bindingPointIndex),h.set(he,Le))}function oe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),i===!0&&(t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},ee=null,ce={},g={},_=new WeakMap,x=[],v=null,u=!1,m=null,p=null,S=null,A=null,b=null,C=null,E=null,y=new Fe(0,0,0),M=0,I=!1,D=null,G=null,N=null,B=null,V=null,me.set(0,0,t.canvas.width,t.canvas.height),Se.set(0,0,t.canvas.width,t.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:De,disable:Ae,bindFramebuffer:je,drawBuffers:L,useProgram:q,setBlending:ue,setMaterial:Qe,setFlipSided:Te,setCullFace:R,setLineWidth:w,setPolygonOffset:F,setScissorTest:Q,activeTexture:te,bindTexture:re,unbindTexture:Ee,compressedTexImage2D:pe,compressedTexImage3D:ye,texImage2D:be,texImage3D:_e,updateUBOMapping:xt,uniformBlockBinding:We,texStorage2D:qe,texStorage3D:Ue,texSubImage2D:Pe,texSubImage3D:Ve,compressedTexSubImage2D:ne,compressedTexSubImage3D:nt,scissor:Be,viewport:et,reset:oe}}function r2(t,e,n,i,r,s,o){let a=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,f,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,w){return g?new OffscreenCanvas(R,w):Zc("canvas")}function x(R,w,F,Q){let te=1;if((R.width>Q||R.height>Q)&&(te=Q/Math.max(R.width,R.height)),te<1||w===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){let re=w?$c:Math.floor,Ee=re(te*R.width),pe=re(te*R.height);f===void 0&&(f=_(Ee,pe));let ye=F?_(Ee,pe):f;return ye.width=Ee,ye.height=pe,ye.getContext("2d").drawImage(R,0,0,Ee,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+Ee+"x"+pe+")."),ye}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function v(R){return Of(R.width)&&Of(R.height)}function u(R){return a?!1:R.wrapS!==ci||R.wrapT!==ci||R.minFilter!==pn&&R.minFilter!==$n}function m(R,w){return R.generateMipmaps&&w&&R.minFilter!==pn&&R.minFilter!==$n}function p(R){t.generateMipmap(R)}function S(R,w,F,Q,te=!1){if(a===!1)return w;if(R!==null){if(t[R]!==void 0)return t[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let re=w;if(w===t.RED&&(F===t.FLOAT&&(re=t.R32F),F===t.HALF_FLOAT&&(re=t.R16F),F===t.UNSIGNED_BYTE&&(re=t.R8)),w===t.RED_INTEGER&&(F===t.UNSIGNED_BYTE&&(re=t.R8UI),F===t.UNSIGNED_SHORT&&(re=t.R16UI),F===t.UNSIGNED_INT&&(re=t.R32UI),F===t.BYTE&&(re=t.R8I),F===t.SHORT&&(re=t.R16I),F===t.INT&&(re=t.R32I)),w===t.RG&&(F===t.FLOAT&&(re=t.RG32F),F===t.HALF_FLOAT&&(re=t.RG16F),F===t.UNSIGNED_BYTE&&(re=t.RG8)),w===t.RGBA){let Ee=te?Wc:rt.getTransfer(Q);F===t.FLOAT&&(re=t.RGBA32F),F===t.HALF_FLOAT&&(re=t.RGBA16F),F===t.UNSIGNED_BYTE&&(re=Ee===dt?t.SRGB8_ALPHA8:t.RGBA8),F===t.UNSIGNED_SHORT_4_4_4_4&&(re=t.RGBA4),F===t.UNSIGNED_SHORT_5_5_5_1&&(re=t.RGB5_A1)}return(re===t.R16F||re===t.R32F||re===t.RG16F||re===t.RG32F||re===t.RGBA16F||re===t.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function A(R,w,F){return m(R,F)===!0||R.isFramebufferTexture&&R.minFilter!==pn&&R.minFilter!==$n?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function b(R){return R===pn||R===Mv||R===jd?t.NEAREST:t.LINEAR}function C(R){let w=R.target;w.removeEventListener("dispose",C),y(w),w.isVideoTexture&&h.delete(w)}function E(R){let w=R.target;w.removeEventListener("dispose",E),I(w)}function y(R){let w=i.get(R);if(w.__webglInit===void 0)return;let F=R.source,Q=d.get(F);if(Q){let te=Q[w.__cacheKey];te.usedTimes--,te.usedTimes===0&&M(R),Object.keys(Q).length===0&&d.delete(F)}i.remove(R)}function M(R){let w=i.get(R);t.deleteTexture(w.__webglTexture);let F=R.source,Q=d.get(F);delete Q[w.__cacheKey],o.memory.textures--}function I(R){let w=R.texture,F=i.get(R),Q=i.get(w);if(Q.__webglTexture!==void 0&&(t.deleteTexture(Q.__webglTexture),o.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(F.__webglFramebuffer[te]))for(let re=0;re<F.__webglFramebuffer[te].length;re++)t.deleteFramebuffer(F.__webglFramebuffer[te][re]);else t.deleteFramebuffer(F.__webglFramebuffer[te]);F.__webglDepthbuffer&&t.deleteRenderbuffer(F.__webglDepthbuffer[te])}else{if(Array.isArray(F.__webglFramebuffer))for(let te=0;te<F.__webglFramebuffer.length;te++)t.deleteFramebuffer(F.__webglFramebuffer[te]);else t.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&t.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&t.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let te=0;te<F.__webglColorRenderbuffer.length;te++)F.__webglColorRenderbuffer[te]&&t.deleteRenderbuffer(F.__webglColorRenderbuffer[te]);F.__webglDepthRenderbuffer&&t.deleteRenderbuffer(F.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let te=0,re=w.length;te<re;te++){let Ee=i.get(w[te]);Ee.__webglTexture&&(t.deleteTexture(Ee.__webglTexture),o.memory.textures--),i.remove(w[te])}i.remove(w),i.remove(R)}let D=0;function G(){D=0}function N(){let R=D;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),D+=1,R}function B(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function V(R,w){let F=i.get(R);if(R.isVideoTexture&&Qe(R),R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){let Q=R.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{me(F,R,w);return}}n.bindTexture(t.TEXTURE_2D,F.__webglTexture,t.TEXTURE0+w)}function k(R,w){let F=i.get(R);if(R.version>0&&F.__version!==R.version){me(F,R,w);return}n.bindTexture(t.TEXTURE_2D_ARRAY,F.__webglTexture,t.TEXTURE0+w)}function J(R,w){let F=i.get(R);if(R.version>0&&F.__version!==R.version){me(F,R,w);return}n.bindTexture(t.TEXTURE_3D,F.__webglTexture,t.TEXTURE0+w)}function H(R,w){let F=i.get(R);if(R.version>0&&F.__version!==R.version){Se(F,R,w);return}n.bindTexture(t.TEXTURE_CUBE_MAP,F.__webglTexture,t.TEXTURE0+w)}let j={[If]:t.REPEAT,[ci]:t.CLAMP_TO_EDGE,[Nf]:t.MIRRORED_REPEAT},ee={[pn]:t.NEAREST,[Mv]:t.NEAREST_MIPMAP_NEAREST,[jd]:t.NEAREST_MIPMAP_LINEAR,[$n]:t.LINEAR,[FM]:t.LINEAR_MIPMAP_NEAREST,[Ia]:t.LINEAR_MIPMAP_LINEAR},ce={[jM]:t.NEVER,[nS]:t.ALWAYS,[JM]:t.LESS,[Qy]:t.LEQUAL,[KM]:t.EQUAL,[tS]:t.GEQUAL,[QM]:t.GREATER,[eS]:t.NOTEQUAL};function Z(R,w,F){if(F?(t.texParameteri(R,t.TEXTURE_WRAP_S,j[w.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,j[w.wrapT]),(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)&&t.texParameteri(R,t.TEXTURE_WRAP_R,j[w.wrapR]),t.texParameteri(R,t.TEXTURE_MAG_FILTER,ee[w.magFilter]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,ee[w.minFilter])):(t.texParameteri(R,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(R,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)&&t.texParameteri(R,t.TEXTURE_WRAP_R,t.CLAMP_TO_EDGE),(w.wrapS!==ci||w.wrapT!==ci)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(R,t.TEXTURE_MAG_FILTER,b(w.magFilter)),t.texParameteri(R,t.TEXTURE_MIN_FILTER,b(w.minFilter)),w.minFilter!==pn&&w.minFilter!==$n&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,ce[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let Q=e.get("EXT_texture_filter_anisotropic");if(w.magFilter===pn||w.minFilter!==jd&&w.minFilter!==Ia||w.type===Er&&e.has("OES_texture_float_linear")===!1||a===!1&&w.type===Na&&e.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||i.get(w).__currentAnisotropy)&&(t.texParameterf(R,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy)}}function K(R,w){let F=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",C));let Q=w.source,te=d.get(Q);te===void 0&&(te={},d.set(Q,te));let re=B(w);if(re!==R.__cacheKey){te[re]===void 0&&(te[re]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,F=!0),te[re].usedTimes++;let Ee=te[R.__cacheKey];Ee!==void 0&&(te[R.__cacheKey].usedTimes--,Ee.usedTimes===0&&M(w)),R.__cacheKey=re,R.__webglTexture=te[re].texture}return F}function me(R,w,F){let Q=t.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=t.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=t.TEXTURE_3D);let te=K(R,w),re=w.source;n.bindTexture(Q,R.__webglTexture,t.TEXTURE0+F);let Ee=i.get(re);if(re.version!==Ee.__version||te===!0){n.activeTexture(t.TEXTURE0+F);let pe=rt.getPrimaries(rt.workingColorSpace),ye=w.colorSpace===Zn?null:rt.getPrimaries(w.colorSpace),Pe=w.colorSpace===Zn||pe===ye?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Ve=u(w)&&v(w.image)===!1,ne=x(w.image,Ve,!1,r.maxTextureSize);ne=Te(w,ne);let nt=v(ne)||a,qe=s.convert(w.format,w.colorSpace),Ue=s.convert(w.type),be=S(w.internalFormat,qe,Ue,w.colorSpace,w.isVideoTexture);Z(Q,w,nt);let _e,Be=w.mipmaps,et=a&&w.isVideoTexture!==!0&&be!==jy,xt=Ee.__version===void 0||te===!0,We=A(w,ne,nt);if(w.isDepthTexture)be=t.DEPTH_COMPONENT,a?w.type===Er?be=t.DEPTH_COMPONENT32F:w.type===Sr?be=t.DEPTH_COMPONENT24:w.type===rs?be=t.DEPTH24_STENCIL8:be=t.DEPTH_COMPONENT16:w.type===Er&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===ss&&be===t.DEPTH_COMPONENT&&w.type!==pp&&w.type!==Sr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Sr,Ue=s.convert(w.type)),w.format===_o&&be===t.DEPTH_COMPONENT&&(be=t.DEPTH_STENCIL,w.type!==rs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=rs,Ue=s.convert(w.type))),xt&&(et?n.texStorage2D(t.TEXTURE_2D,1,be,ne.width,ne.height):n.texImage2D(t.TEXTURE_2D,0,be,ne.width,ne.height,0,qe,Ue,null));else if(w.isDataTexture)if(Be.length>0&&nt){et&&xt&&n.texStorage2D(t.TEXTURE_2D,We,be,Be[0].width,Be[0].height);for(let oe=0,U=Be.length;oe<U;oe++)_e=Be[oe],et?n.texSubImage2D(t.TEXTURE_2D,oe,0,0,_e.width,_e.height,qe,Ue,_e.data):n.texImage2D(t.TEXTURE_2D,oe,be,_e.width,_e.height,0,qe,Ue,_e.data);w.generateMipmaps=!1}else et?(xt&&n.texStorage2D(t.TEXTURE_2D,We,be,ne.width,ne.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,ne.width,ne.height,qe,Ue,ne.data)):n.texImage2D(t.TEXTURE_2D,0,be,ne.width,ne.height,0,qe,Ue,ne.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){et&&xt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,We,be,Be[0].width,Be[0].height,ne.depth);for(let oe=0,U=Be.length;oe<U;oe++)_e=Be[oe],w.format!==ui?qe!==null?et?n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,_e.width,_e.height,ne.depth,qe,_e.data,0,0):n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,oe,be,_e.width,_e.height,ne.depth,0,_e.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?n.texSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,_e.width,_e.height,ne.depth,qe,Ue,_e.data):n.texImage3D(t.TEXTURE_2D_ARRAY,oe,be,_e.width,_e.height,ne.depth,0,qe,Ue,_e.data)}else{et&&xt&&n.texStorage2D(t.TEXTURE_2D,We,be,Be[0].width,Be[0].height);for(let oe=0,U=Be.length;oe<U;oe++)_e=Be[oe],w.format!==ui?qe!==null?et?n.compressedTexSubImage2D(t.TEXTURE_2D,oe,0,0,_e.width,_e.height,qe,_e.data):n.compressedTexImage2D(t.TEXTURE_2D,oe,be,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?n.texSubImage2D(t.TEXTURE_2D,oe,0,0,_e.width,_e.height,qe,Ue,_e.data):n.texImage2D(t.TEXTURE_2D,oe,be,_e.width,_e.height,0,qe,Ue,_e.data)}else if(w.isDataArrayTexture)et?(xt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,We,be,ne.width,ne.height,ne.depth),n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,qe,Ue,ne.data)):n.texImage3D(t.TEXTURE_2D_ARRAY,0,be,ne.width,ne.height,ne.depth,0,qe,Ue,ne.data);else if(w.isData3DTexture)et?(xt&&n.texStorage3D(t.TEXTURE_3D,We,be,ne.width,ne.height,ne.depth),n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,qe,Ue,ne.data)):n.texImage3D(t.TEXTURE_3D,0,be,ne.width,ne.height,ne.depth,0,qe,Ue,ne.data);else if(w.isFramebufferTexture){if(xt)if(et)n.texStorage2D(t.TEXTURE_2D,We,be,ne.width,ne.height);else{let oe=ne.width,U=ne.height;for(let he=0;he<We;he++)n.texImage2D(t.TEXTURE_2D,he,be,oe,U,0,qe,Ue,null),oe>>=1,U>>=1}}else if(Be.length>0&&nt){et&&xt&&n.texStorage2D(t.TEXTURE_2D,We,be,Be[0].width,Be[0].height);for(let oe=0,U=Be.length;oe<U;oe++)_e=Be[oe],et?n.texSubImage2D(t.TEXTURE_2D,oe,0,0,qe,Ue,_e):n.texImage2D(t.TEXTURE_2D,oe,be,qe,Ue,_e);w.generateMipmaps=!1}else et?(xt&&n.texStorage2D(t.TEXTURE_2D,We,be,ne.width,ne.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,qe,Ue,ne)):n.texImage2D(t.TEXTURE_2D,0,be,qe,Ue,ne);m(w,nt)&&p(Q),Ee.__version=re.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Se(R,w,F){if(w.image.length!==6)return;let Q=K(R,w),te=w.source;n.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+F);let re=i.get(te);if(te.version!==re.__version||Q===!0){n.activeTexture(t.TEXTURE0+F);let Ee=rt.getPrimaries(rt.workingColorSpace),pe=w.colorSpace===Zn?null:rt.getPrimaries(w.colorSpace),ye=w.colorSpace===Zn||Ee===pe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Pe=w.isCompressedTexture||w.image[0].isCompressedTexture,Ve=w.image[0]&&w.image[0].isDataTexture,ne=[];for(let oe=0;oe<6;oe++)!Pe&&!Ve?ne[oe]=x(w.image[oe],!1,!0,r.maxCubemapSize):ne[oe]=Ve?w.image[oe].image:w.image[oe],ne[oe]=Te(w,ne[oe]);let nt=ne[0],qe=v(nt)||a,Ue=s.convert(w.format,w.colorSpace),be=s.convert(w.type),_e=S(w.internalFormat,Ue,be,w.colorSpace),Be=a&&w.isVideoTexture!==!0,et=re.__version===void 0||Q===!0,xt=A(w,nt,qe);Z(t.TEXTURE_CUBE_MAP,w,qe);let We;if(Pe){Be&&et&&n.texStorage2D(t.TEXTURE_CUBE_MAP,xt,_e,nt.width,nt.height);for(let oe=0;oe<6;oe++){We=ne[oe].mipmaps;for(let U=0;U<We.length;U++){let he=We[U];w.format!==ui?Ue!==null?Be?n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,U,0,0,he.width,he.height,Ue,he.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,U,_e,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,U,0,0,he.width,he.height,Ue,be,he.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,U,_e,he.width,he.height,0,Ue,be,he.data)}}}else{We=w.mipmaps,Be&&et&&(We.length>0&&xt++,n.texStorage2D(t.TEXTURE_CUBE_MAP,xt,_e,ne[0].width,ne[0].height));for(let oe=0;oe<6;oe++)if(Ve){Be?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ne[oe].width,ne[oe].height,Ue,be,ne[oe].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,_e,ne[oe].width,ne[oe].height,0,Ue,be,ne[oe].data);for(let U=0;U<We.length;U++){let de=We[U].image[oe].image;Be?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,U+1,0,0,de.width,de.height,Ue,be,de.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,U+1,_e,de.width,de.height,0,Ue,be,de.data)}}else{Be?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ue,be,ne[oe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,_e,Ue,be,ne[oe]);for(let U=0;U<We.length;U++){let he=We[U];Be?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,U+1,0,0,Ue,be,he.image[oe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,U+1,_e,Ue,be,he.image[oe])}}}m(w,qe)&&p(t.TEXTURE_CUBE_MAP),re.__version=te.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Me(R,w,F,Q,te,re){let Ee=s.convert(F.format,F.colorSpace),pe=s.convert(F.type),ye=S(F.internalFormat,Ee,pe,F.colorSpace);if(!i.get(w).__hasExternalTextures){let Ve=Math.max(1,w.width>>re),ne=Math.max(1,w.height>>re);te===t.TEXTURE_3D||te===t.TEXTURE_2D_ARRAY?n.texImage3D(te,re,ye,Ve,ne,w.depth,0,Ee,pe,null):n.texImage2D(te,re,ye,Ve,ne,0,Ee,pe,null)}n.bindFramebuffer(t.FRAMEBUFFER,R),ue(w)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Q,te,i.get(F).__webglTexture,0,se(w)):(te===t.TEXTURE_2D||te>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,Q,te,i.get(F).__webglTexture,re),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ne(R,w,F){if(t.bindRenderbuffer(t.RENDERBUFFER,R),w.depthBuffer&&!w.stencilBuffer){let Q=a===!0?t.DEPTH_COMPONENT24:t.DEPTH_COMPONENT16;if(F||ue(w)){let te=w.depthTexture;te&&te.isDepthTexture&&(te.type===Er?Q=t.DEPTH_COMPONENT32F:te.type===Sr&&(Q=t.DEPTH_COMPONENT24));let re=se(w);ue(w)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,re,Q,w.width,w.height):t.renderbufferStorageMultisample(t.RENDERBUFFER,re,Q,w.width,w.height)}else t.renderbufferStorage(t.RENDERBUFFER,Q,w.width,w.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,R)}else if(w.depthBuffer&&w.stencilBuffer){let Q=se(w);F&&ue(w)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Q,t.DEPTH24_STENCIL8,w.width,w.height):ue(w)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Q,t.DEPTH24_STENCIL8,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_STENCIL,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.RENDERBUFFER,R)}else{let Q=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let te=0;te<Q.length;te++){let re=Q[te],Ee=s.convert(re.format,re.colorSpace),pe=s.convert(re.type),ye=S(re.internalFormat,Ee,pe,re.colorSpace),Pe=se(w);F&&ue(w)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Pe,ye,w.width,w.height):ue(w)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Pe,ye,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,ye,w.width,w.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function De(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);let Q=i.get(w.depthTexture).__webglTexture,te=se(w);if(w.depthTexture.format===ss)ue(w)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Q,0,te):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Q,0);else if(w.depthTexture.format===_o)ue(w)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Q,0,te):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ae(R){let w=i.get(R),F=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");De(w.__webglFramebuffer,R)}else if(F){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]=t.createRenderbuffer(),Ne(w.__webglDepthbuffer[Q],R,!1)}else n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=t.createRenderbuffer(),Ne(w.__webglDepthbuffer,R,!1);n.bindFramebuffer(t.FRAMEBUFFER,null)}function je(R,w,F){let Q=i.get(R);w!==void 0&&Me(Q.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),F!==void 0&&Ae(R)}function L(R){let w=R.texture,F=i.get(R),Q=i.get(w);R.addEventListener("dispose",E),R.isWebGLMultipleRenderTargets!==!0&&(Q.__webglTexture===void 0&&(Q.__webglTexture=t.createTexture()),Q.__version=w.version,o.memory.textures++);let te=R.isWebGLCubeRenderTarget===!0,re=R.isWebGLMultipleRenderTargets===!0,Ee=v(R)||a;if(te){F.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(a&&w.mipmaps&&w.mipmaps.length>0){F.__webglFramebuffer[pe]=[];for(let ye=0;ye<w.mipmaps.length;ye++)F.__webglFramebuffer[pe][ye]=t.createFramebuffer()}else F.__webglFramebuffer[pe]=t.createFramebuffer()}else{if(a&&w.mipmaps&&w.mipmaps.length>0){F.__webglFramebuffer=[];for(let pe=0;pe<w.mipmaps.length;pe++)F.__webglFramebuffer[pe]=t.createFramebuffer()}else F.__webglFramebuffer=t.createFramebuffer();if(re)if(r.drawBuffers){let pe=R.texture;for(let ye=0,Pe=pe.length;ye<Pe;ye++){let Ve=i.get(pe[ye]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=t.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&R.samples>0&&ue(R)===!1){let pe=re?w:[w];F.__webglMultisampledFramebuffer=t.createFramebuffer(),F.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ye=0;ye<pe.length;ye++){let Pe=pe[ye];F.__webglColorRenderbuffer[ye]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,F.__webglColorRenderbuffer[ye]);let Ve=s.convert(Pe.format,Pe.colorSpace),ne=s.convert(Pe.type),nt=S(Pe.internalFormat,Ve,ne,Pe.colorSpace,R.isXRRenderTarget===!0),qe=se(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,qe,nt,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ye,t.RENDERBUFFER,F.__webglColorRenderbuffer[ye])}t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer&&(F.__webglDepthRenderbuffer=t.createRenderbuffer(),Ne(F.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(te){n.bindTexture(t.TEXTURE_CUBE_MAP,Q.__webglTexture),Z(t.TEXTURE_CUBE_MAP,w,Ee);for(let pe=0;pe<6;pe++)if(a&&w.mipmaps&&w.mipmaps.length>0)for(let ye=0;ye<w.mipmaps.length;ye++)Me(F.__webglFramebuffer[pe][ye],R,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ye);else Me(F.__webglFramebuffer[pe],R,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(w,Ee)&&p(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(re){let pe=R.texture;for(let ye=0,Pe=pe.length;ye<Pe;ye++){let Ve=pe[ye],ne=i.get(Ve);n.bindTexture(t.TEXTURE_2D,ne.__webglTexture),Z(t.TEXTURE_2D,Ve,Ee),Me(F.__webglFramebuffer,R,Ve,t.COLOR_ATTACHMENT0+ye,t.TEXTURE_2D,0),m(Ve,Ee)&&p(t.TEXTURE_2D)}n.unbindTexture()}else{let pe=t.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(a?pe=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(pe,Q.__webglTexture),Z(pe,w,Ee),a&&w.mipmaps&&w.mipmaps.length>0)for(let ye=0;ye<w.mipmaps.length;ye++)Me(F.__webglFramebuffer[ye],R,w,t.COLOR_ATTACHMENT0,pe,ye);else Me(F.__webglFramebuffer,R,w,t.COLOR_ATTACHMENT0,pe,0);m(w,Ee)&&p(pe),n.unbindTexture()}R.depthBuffer&&Ae(R)}function q(R){let w=v(R)||a,F=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let Q=0,te=F.length;Q<te;Q++){let re=F[Q];if(m(re,w)){let Ee=R.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,pe=i.get(re).__webglTexture;n.bindTexture(Ee,pe),p(Ee),n.unbindTexture()}}}function Y(R){if(a&&R.samples>0&&ue(R)===!1){let w=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],F=R.width,Q=R.height,te=t.COLOR_BUFFER_BIT,re=[],Ee=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=i.get(R),ye=R.isWebGLMultipleRenderTargets===!0;if(ye)for(let Pe=0;Pe<w.length;Pe++)n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Pe=0;Pe<w.length;Pe++){re.push(t.COLOR_ATTACHMENT0+Pe),R.depthBuffer&&re.push(Ee);let Ve=pe.__ignoreDepthValues!==void 0?pe.__ignoreDepthValues:!1;if(Ve===!1&&(R.depthBuffer&&(te|=t.DEPTH_BUFFER_BIT),R.stencilBuffer&&(te|=t.STENCIL_BUFFER_BIT)),ye&&t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,pe.__webglColorRenderbuffer[Pe]),Ve===!0&&(t.invalidateFramebuffer(t.READ_FRAMEBUFFER,[Ee]),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[Ee])),ye){let ne=i.get(w[Pe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ne,0)}t.blitFramebuffer(0,0,F,Q,0,0,F,Q,te,t.NEAREST),c&&t.invalidateFramebuffer(t.READ_FRAMEBUFFER,re)}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ye)for(let Pe=0;Pe<w.length;Pe++){n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.RENDERBUFFER,pe.__webglColorRenderbuffer[Pe]);let Ve=i.get(w[Pe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.TEXTURE_2D,Ve,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}}function se(R){return Math.min(r.maxSamples,R.samples)}function ue(R){let w=i.get(R);return a&&R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Qe(R){let w=o.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Te(R,w){let F=R.colorSpace,Q=R.format,te=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===Uf||F!==Wi&&F!==Zn&&(rt.getTransfer(F)===dt?a===!1?e.has("EXT_sRGB")===!0&&Q===ui?(R.format=Uf,R.minFilter=$n,R.generateMipmaps=!1):w=jc.sRGBToLinear(w):(Q!==ui||te!==br)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),w}this.allocateTextureUnit=N,this.resetTextureUnits=G,this.setTexture2D=V,this.setTexture2DArray=k,this.setTexture3D=J,this.setTextureCube=H,this.rebindTextures=je,this.setupRenderTarget=L,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ue}function s2(t,e,n){let i=n.isWebGL2;function r(s,o=Zn){let a,l=rt.getTransfer(o);if(s===br)return t.UNSIGNED_BYTE;if(s===Xy)return t.UNSIGNED_SHORT_4_4_4_4;if(s===Yy)return t.UNSIGNED_SHORT_5_5_5_1;if(s===zM)return t.BYTE;if(s===BM)return t.SHORT;if(s===pp)return t.UNSIGNED_SHORT;if(s===Wy)return t.INT;if(s===Sr)return t.UNSIGNED_INT;if(s===Er)return t.FLOAT;if(s===Na)return i?t.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===HM)return t.ALPHA;if(s===ui)return t.RGBA;if(s===VM)return t.LUMINANCE;if(s===GM)return t.LUMINANCE_ALPHA;if(s===ss)return t.DEPTH_COMPONENT;if(s===_o)return t.DEPTH_STENCIL;if(s===Uf)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===WM)return t.RED;if(s===qy)return t.RED_INTEGER;if(s===XM)return t.RG;if(s===$y)return t.RG_INTEGER;if(s===Zy)return t.RGBA_INTEGER;if(s===Jd||s===Kd||s===Qd||s===ef)if(l===dt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===Jd)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Kd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Qd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===ef)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===Jd)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Kd)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Qd)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===ef)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Sv||s===Ev||s===wv||s===Tv)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===Sv)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Ev)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===wv)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Tv)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===jy)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===bv||s===Av)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===bv)return l===dt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===Av)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Cv||s===Rv||s===Pv||s===Lv||s===Iv||s===Nv||s===Dv||s===Uv||s===Ov||s===kv||s===Fv||s===zv||s===Bv||s===Hv)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===Cv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Rv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Pv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Lv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Iv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Nv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Dv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Uv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Ov)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===kv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Fv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===zv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Bv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Hv)return l===dt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===tf||s===Vv||s===Gv)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===tf)return l===dt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Vv)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Gv)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===YM||s===Wv||s===Xv||s===Yv)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===tf)return a.COMPRESSED_RED_RGTC1_EXT;if(s===Wv)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Xv)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Yv)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===rs?i?t.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):t[s]!==void 0?t[s]:null}return{convert:r}}var jf=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},xe=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},o2={type:"move"},La=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let v=n.getJointPose(x,i),u=this._getHandJoint(c,x);v!==null&&(u.matrix.fromArray(v.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=v.radius),u.visible=v!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),g=.02,_=.005;c.inputState.pinching&&d>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(o2)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new xe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},Jf=class extends Cr{constructor(e,n){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,g=null,_=null,x=n.getContextAttributes(),v=null,u=null,m=[],p=[],S=new Oe,A=null,b=new gn;b.layers.enable(1),b.viewport=new Gt;let C=new gn;C.layers.enable(2),C.viewport=new Gt;let E=[b,C],y=new jf;y.layers.enable(1),y.layers.enable(2);let M=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let K=m[Z];return K===void 0&&(K=new La,m[Z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Z){let K=m[Z];return K===void 0&&(K=new La,m[Z]=K),K.getGripSpace()},this.getHand=function(Z){let K=m[Z];return K===void 0&&(K=new La,m[Z]=K),K.getHandSpace()};function D(Z){let K=p.indexOf(Z.inputSource);if(K===-1)return;let me=m[K];me!==void 0&&(me.update(Z.inputSource,Z.frame,c||o),me.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",N);for(let Z=0;Z<m.length;Z++){let K=p[Z];K!==null&&(p[Z]=null,m[Z].disconnect(K))}M=null,I=null,e.setRenderTarget(v),g=null,d=null,f=null,r=null,u=null,ce.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",G),r.addEventListener("inputsourceschange",N),x.xrCompatible!==!0&&await n.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(S),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let K={antialias:r.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,n,K),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),u=new Xi(g.framebufferWidth,g.framebufferHeight,{format:ui,type:br,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let K=null,me=null,Se=null;x.depth&&(Se=x.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,K=x.stencil?_o:ss,me=x.stencil?rs:Sr);let Me={colorFormat:n.RGBA8,depthFormat:Se,scaleFactor:s};f=new XRWebGLBinding(r,n),d=f.createProjectionLayer(Me),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),u=new Xi(d.textureWidth,d.textureHeight,{format:ui,type:br,depthTexture:new au(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Ne=e.properties.get(u);Ne.__ignoreDepthValues=d.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ce.setContext(r),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function N(Z){for(let K=0;K<Z.removed.length;K++){let me=Z.removed[K],Se=p.indexOf(me);Se>=0&&(p[Se]=null,m[Se].disconnect(me))}for(let K=0;K<Z.added.length;K++){let me=Z.added[K],Se=p.indexOf(me);if(Se===-1){for(let Ne=0;Ne<m.length;Ne++)if(Ne>=p.length){p.push(me),Se=Ne;break}else if(p[Ne]===null){p[Ne]=me,Se=Ne;break}if(Se===-1)break}let Me=m[Se];Me&&Me.connect(me)}}let B=new O,V=new O;function k(Z,K,me){B.setFromMatrixPosition(K.matrixWorld),V.setFromMatrixPosition(me.matrixWorld);let Se=B.distanceTo(V),Me=K.projectionMatrix.elements,Ne=me.projectionMatrix.elements,De=Me[14]/(Me[10]-1),Ae=Me[14]/(Me[10]+1),je=(Me[9]+1)/Me[5],L=(Me[9]-1)/Me[5],q=(Me[8]-1)/Me[0],Y=(Ne[8]+1)/Ne[0],se=De*q,ue=De*Y,Qe=Se/(-q+Y),Te=Qe*-q;K.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Te),Z.translateZ(Qe),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert();let R=De+Qe,w=Ae+Qe,F=se-Te,Q=ue+(Se-Te),te=je*Ae/w*R,re=L*Ae/w*R;Z.projectionMatrix.makePerspective(F,Q,te,re,R,w),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}function J(Z,K){K===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(K.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;y.near=C.near=b.near=Z.near,y.far=C.far=b.far=Z.far,(M!==y.near||I!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),M=y.near,I=y.far);let K=Z.parent,me=y.cameras;J(y,K);for(let Se=0;Se<me.length;Se++)J(me[Se],K);me.length===2?k(y,b,C):y.projectionMatrix.copy(b.projectionMatrix),H(Z,y,K)};function H(Z,K,me){me===null?Z.matrix.copy(K.matrixWorld):(Z.matrix.copy(me.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(K.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(K.projectionMatrix),Z.projectionMatrixInverse.copy(K.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Da*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Z)};let j=null;function ee(Z,K){if(h=K.getViewerPose(c||o),_=K,h!==null){let me=h.views;g!==null&&(e.setRenderTargetFramebuffer(u,g.framebuffer),e.setRenderTarget(u));let Se=!1;me.length!==y.cameras.length&&(y.cameras.length=0,Se=!0);for(let Me=0;Me<me.length;Me++){let Ne=me[Me],De=null;if(g!==null)De=g.getViewport(Ne);else{let je=f.getViewSubImage(d,Ne);De=je.viewport,Me===0&&(e.setRenderTargetTextures(u,je.colorTexture,d.ignoreDepthValues?void 0:je.depthStencilTexture),e.setRenderTarget(u))}let Ae=E[Me];Ae===void 0&&(Ae=new gn,Ae.layers.enable(Me),Ae.viewport=new Gt,E[Me]=Ae),Ae.matrix.fromArray(Ne.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Ne.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(De.x,De.y,De.width,De.height),Me===0&&(y.matrix.copy(Ae.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),Se===!0&&y.cameras.push(Ae)}}for(let me=0;me<m.length;me++){let Se=p[me],Me=m[me];Se!==null&&Me!==void 0&&Me.update(Se,K,c||o)}j&&j(Z,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),_=null}let ce=new r_;ce.setAnimationLoop(ee),this.setAnimationLoop=function(Z){j=Z},this.dispose=function(){}}};function a2(t,e){function n(v,u){v.matrixAutoUpdate===!0&&v.updateMatrix(),u.value.copy(v.matrix)}function i(v,u){u.color.getRGB(v.fogColor.value,i_(t)),u.isFog?(v.fogNear.value=u.near,v.fogFar.value=u.far):u.isFogExp2&&(v.fogDensity.value=u.density)}function r(v,u,m,p,S){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(v,u):u.isMeshToonMaterial?(s(v,u),f(v,u)):u.isMeshPhongMaterial?(s(v,u),h(v,u)):u.isMeshStandardMaterial?(s(v,u),d(v,u),u.isMeshPhysicalMaterial&&g(v,u,S)):u.isMeshMatcapMaterial?(s(v,u),_(v,u)):u.isMeshDepthMaterial?s(v,u):u.isMeshDistanceMaterial?(s(v,u),x(v,u)):u.isMeshNormalMaterial?s(v,u):u.isLineBasicMaterial?(o(v,u),u.isLineDashedMaterial&&a(v,u)):u.isPointsMaterial?l(v,u,m,p):u.isSpriteMaterial?c(v,u):u.isShadowMaterial?(v.color.value.copy(u.color),v.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(v,u){v.opacity.value=u.opacity,u.color&&v.diffuse.value.copy(u.color),u.emissive&&v.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(v.map.value=u.map,n(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,n(u.alphaMap,v.alphaMapTransform)),u.bumpMap&&(v.bumpMap.value=u.bumpMap,n(u.bumpMap,v.bumpMapTransform),v.bumpScale.value=u.bumpScale,u.side===En&&(v.bumpScale.value*=-1)),u.normalMap&&(v.normalMap.value=u.normalMap,n(u.normalMap,v.normalMapTransform),v.normalScale.value.copy(u.normalScale),u.side===En&&v.normalScale.value.negate()),u.displacementMap&&(v.displacementMap.value=u.displacementMap,n(u.displacementMap,v.displacementMapTransform),v.displacementScale.value=u.displacementScale,v.displacementBias.value=u.displacementBias),u.emissiveMap&&(v.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,v.emissiveMapTransform)),u.specularMap&&(v.specularMap.value=u.specularMap,n(u.specularMap,v.specularMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest);let m=e.get(u).envMap;if(m&&(v.envMap.value=m,v.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=u.reflectivity,v.ior.value=u.ior,v.refractionRatio.value=u.refractionRatio),u.lightMap){v.lightMap.value=u.lightMap;let p=t._useLegacyLights===!0?Math.PI:1;v.lightMapIntensity.value=u.lightMapIntensity*p,n(u.lightMap,v.lightMapTransform)}u.aoMap&&(v.aoMap.value=u.aoMap,v.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,v.aoMapTransform))}function o(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,u.map&&(v.map.value=u.map,n(u.map,v.mapTransform))}function a(v,u){v.dashSize.value=u.dashSize,v.totalSize.value=u.dashSize+u.gapSize,v.scale.value=u.scale}function l(v,u,m,p){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.size.value=u.size*m,v.scale.value=p*.5,u.map&&(v.map.value=u.map,n(u.map,v.uvTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,n(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function c(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.rotation.value=u.rotation,u.map&&(v.map.value=u.map,n(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,n(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function h(v,u){v.specular.value.copy(u.specular),v.shininess.value=Math.max(u.shininess,1e-4)}function f(v,u){u.gradientMap&&(v.gradientMap.value=u.gradientMap)}function d(v,u){v.metalness.value=u.metalness,u.metalnessMap&&(v.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,v.metalnessMapTransform)),v.roughness.value=u.roughness,u.roughnessMap&&(v.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,v.roughnessMapTransform)),e.get(u).envMap&&(v.envMapIntensity.value=u.envMapIntensity)}function g(v,u,m){v.ior.value=u.ior,u.sheen>0&&(v.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),v.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(v.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,v.sheenColorMapTransform)),u.sheenRoughnessMap&&(v.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,v.sheenRoughnessMapTransform))),u.clearcoat>0&&(v.clearcoat.value=u.clearcoat,v.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(v.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,v.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(v.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===En&&v.clearcoatNormalScale.value.negate())),u.iridescence>0&&(v.iridescence.value=u.iridescence,v.iridescenceIOR.value=u.iridescenceIOR,v.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(v.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,v.iridescenceMapTransform)),u.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),u.transmission>0&&(v.transmission.value=u.transmission,v.transmissionSamplerMap.value=m.texture,v.transmissionSamplerSize.value.set(m.width,m.height),u.transmissionMap&&(v.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,v.transmissionMapTransform)),v.thickness.value=u.thickness,u.thicknessMap&&(v.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=u.attenuationDistance,v.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(v.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(v.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=u.specularIntensity,v.specularColor.value.copy(u.specularColor),u.specularColorMap&&(v.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,v.specularColorMapTransform)),u.specularIntensityMap&&(v.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,v.specularIntensityMapTransform))}function _(v,u){u.matcap&&(v.matcap.value=u.matcap)}function x(v,u){let m=e.get(u).light;v.referencePosition.value.setFromMatrixPosition(m.matrixWorld),v.nearDistance.value=m.shadow.camera.near,v.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function l2(t,e,n,i){let r={},s={},o=[],a=n.isWebGL2?t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(m,p){let S=p.program;i.uniformBlockBinding(m,S)}function c(m,p){let S=r[m.id];S===void 0&&(_(m),S=h(m),r[m.id]=S,m.addEventListener("dispose",v));let A=p.program;i.updateUBOMapping(m,A);let b=e.render.frame;s[m.id]!==b&&(d(m),s[m.id]=b)}function h(m){let p=f();m.__bindingPointIndex=p;let S=t.createBuffer(),A=m.__size,b=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,A,b),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,p,S),S}function f(){for(let m=0;m<a;m++)if(o.indexOf(m)===-1)return o.push(m),m;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(m){let p=r[m.id],S=m.uniforms,A=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,p);for(let b=0,C=S.length;b<C;b++){let E=Array.isArray(S[b])?S[b]:[S[b]];for(let y=0,M=E.length;y<M;y++){let I=E[y];if(g(I,b,y,A)===!0){let D=I.__offset,G=Array.isArray(I.value)?I.value:[I.value],N=0;for(let B=0;B<G.length;B++){let V=G[B],k=x(V);typeof V=="number"||typeof V=="boolean"?(I.__data[0]=V,t.bufferSubData(t.UNIFORM_BUFFER,D+N,I.__data)):V.isMatrix3?(I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0):(V.toArray(I.__data,N),N+=k.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,D,I.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function g(m,p,S,A){let b=m.value,C=p+"_"+S;if(A[C]===void 0)return typeof b=="number"||typeof b=="boolean"?A[C]=b:A[C]=b.clone(),!0;{let E=A[C];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return A[C]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function _(m){let p=m.uniforms,S=0,A=16;for(let C=0,E=p.length;C<E;C++){let y=Array.isArray(p[C])?p[C]:[p[C]];for(let M=0,I=y.length;M<I;M++){let D=y[M],G=Array.isArray(D.value)?D.value:[D.value];for(let N=0,B=G.length;N<B;N++){let V=G[N],k=x(V),J=S%A;J!==0&&A-J<k.boundary&&(S+=A-J),D.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=S,S+=k.storage}}}let b=S%A;return b>0&&(S+=A-b),m.__size=S,m.__cache={},this}function x(m){let p={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(p.boundary=4,p.storage=4):m.isVector2?(p.boundary=8,p.storage=8):m.isVector3||m.isColor?(p.boundary=16,p.storage=12):m.isVector4?(p.boundary=16,p.storage=16):m.isMatrix3?(p.boundary=48,p.storage=48):m.isMatrix4?(p.boundary=64,p.storage=64):m.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",m),p}function v(m){let p=m.target;p.removeEventListener("dispose",v);let S=o.indexOf(p.__bindingPointIndex);o.splice(S,1),t.deleteBuffer(r[p.id]),delete r[p.id],delete s[p.id]}function u(){for(let m in r)t.deleteBuffer(r[m]);o=[],r={},s={}}return{bind:l,update:c,dispose:u}}var Oa=class{constructor(e={}){let{canvas:n=vS(),context:i=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let g=new Uint32Array(4),_=new Int32Array(4),x=null,v=null,u=[],m=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Et,this._useLegacyLights=!1,this.toneMapping=Tr,this.toneMappingExposure=1;let p=this,S=!1,A=0,b=0,C=null,E=-1,y=null,M=new Gt,I=new Gt,D=null,G=new Fe(0),N=0,B=n.width,V=n.height,k=1,J=null,H=null,j=new Gt(0,0,B,V),ee=new Gt(0,0,B,V),ce=!1,Z=new Ua,K=!1,me=!1,Se=null,Me=new wt,Ne=new Oe,De=new O,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function je(){return C===null?k:1}let L=i;function q(P,z){for(let X=0;X<P.length;X++){let $=P[X],W=n.getContext($,z);if(W!==null)return W}return null}try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine","three.js r160"),n.addEventListener("webglcontextlost",oe,!1),n.addEventListener("webglcontextrestored",U,!1),n.addEventListener("webglcontextcreationerror",he,!1),L===null){let z=["webgl2","webgl","experimental-webgl"];if(p.isWebGL1Renderer===!0&&z.shift(),L=q(z,P),L===null)throw q(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&L instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),L.getShaderPrecisionFormat===void 0&&(L.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Y,se,ue,Qe,Te,R,w,F,Q,te,re,Ee,pe,ye,Pe,Ve,ne,nt,qe,Ue,be,_e,Be,et;function xt(){Y=new AT(L),se=new MT(L,Y,e),Y.init(se),_e=new s2(L,Y,se),ue=new i2(L,Y,se),Qe=new PT(L),Te=new Xb,R=new r2(L,Y,ue,Te,se,_e,Qe),w=new ET(p),F=new bT(p),Q=new FS(L,se),Be=new _T(L,Y,Q,se),te=new CT(L,Q,Qe,Be),re=new DT(L,te,Q,Qe),qe=new NT(L,se,R),Ve=new ST(Te),Ee=new Wb(p,w,F,Y,se,Be,Ve),pe=new a2(p,Te),ye=new qb,Pe=new Qb(Y,se),nt=new yT(p,w,F,ue,re,d,l),ne=new n2(p,re,se),et=new l2(L,Qe,se,ue),Ue=new xT(L,Y,Qe,se),be=new RT(L,Y,Qe,se),Qe.programs=Ee.programs,p.capabilities=se,p.extensions=Y,p.properties=Te,p.renderLists=ye,p.shadowMap=ne,p.state=ue,p.info=Qe}xt();let We=new Jf(p,L);this.xr=We,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let P=Y.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Y.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(P){P!==void 0&&(k=P,this.setSize(B,V,!1))},this.getSize=function(P){return P.set(B,V)},this.setSize=function(P,z,X=!0){if(We.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=P,V=z,n.width=Math.floor(P*k),n.height=Math.floor(z*k),X===!0&&(n.style.width=P+"px",n.style.height=z+"px"),this.setViewport(0,0,P,z)},this.getDrawingBufferSize=function(P){return P.set(B*k,V*k).floor()},this.setDrawingBufferSize=function(P,z,X){B=P,V=z,k=X,n.width=Math.floor(P*X),n.height=Math.floor(z*X),this.setViewport(0,0,P,z)},this.getCurrentViewport=function(P){return P.copy(M)},this.getViewport=function(P){return P.copy(j)},this.setViewport=function(P,z,X,$){P.isVector4?j.set(P.x,P.y,P.z,P.w):j.set(P,z,X,$),ue.viewport(M.copy(j).multiplyScalar(k).floor())},this.getScissor=function(P){return P.copy(ee)},this.setScissor=function(P,z,X,$){P.isVector4?ee.set(P.x,P.y,P.z,P.w):ee.set(P,z,X,$),ue.scissor(I.copy(ee).multiplyScalar(k).floor())},this.getScissorTest=function(){return ce},this.setScissorTest=function(P){ue.setScissorTest(ce=P)},this.setOpaqueSort=function(P){J=P},this.setTransparentSort=function(P){H=P},this.getClearColor=function(P){return P.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor.apply(nt,arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha.apply(nt,arguments)},this.clear=function(P=!0,z=!0,X=!0){let $=0;if(P){let W=!1;if(C!==null){let ge=C.texture.format;W=ge===Zy||ge===$y||ge===qy}if(W){let ge=C.texture.type,we=ge===br||ge===Sr||ge===pp||ge===rs||ge===Xy||ge===Yy,Re=nt.getClearColor(),Ie=nt.getClearAlpha(),Ge=Re.r,ke=Re.g,ze=Re.b;we?(g[0]=Ge,g[1]=ke,g[2]=ze,g[3]=Ie,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Ge,_[1]=ke,_[2]=ze,_[3]=Ie,L.clearBufferiv(L.COLOR,0,_))}else $|=L.COLOR_BUFFER_BIT}z&&($|=L.DEPTH_BUFFER_BIT),X&&($|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",oe,!1),n.removeEventListener("webglcontextrestored",U,!1),n.removeEventListener("webglcontextcreationerror",he,!1),ye.dispose(),Pe.dispose(),Te.dispose(),w.dispose(),F.dispose(),re.dispose(),Be.dispose(),et.dispose(),Ee.dispose(),We.dispose(),We.removeEventListener("sessionstart",on),We.removeEventListener("sessionend",at),Se&&(Se.dispose(),Se=null),an.stop()};function oe(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let P=Qe.autoReset,z=ne.enabled,X=ne.autoUpdate,$=ne.needsUpdate,W=ne.type;xt(),Qe.autoReset=P,ne.enabled=z,ne.autoUpdate=X,ne.needsUpdate=$,ne.type=W}function he(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function de(P){let z=P.target;z.removeEventListener("dispose",de),Le(z)}function Le(P){Ce(P),Te.remove(P)}function Ce(P){let z=Te.get(P).programs;z!==void 0&&(z.forEach(function(X){Ee.releaseProgram(X)}),P.isShaderMaterial&&Ee.releaseShaderCache(P))}this.renderBufferDirect=function(P,z,X,$,W,ge){z===null&&(z=Ae);let we=W.isMesh&&W.matrixWorld.determinant()<0,Re=L_(P,z,X,$,W);ue.setMaterial($,we);let Ie=X.index,Ge=1;if($.wireframe===!0){if(Ie=te.getWireframeAttribute(X),Ie===void 0)return;Ge=2}let ke=X.drawRange,ze=X.attributes.position,bt=ke.start*Ge,bn=(ke.start+ke.count)*Ge;ge!==null&&(bt=Math.max(bt,ge.start*Ge),bn=Math.min(bn,(ge.start+ge.count)*Ge)),Ie!==null?(bt=Math.max(bt,0),bn=Math.min(bn,Ie.count)):ze!=null&&(bt=Math.max(bt,0),bn=Math.min(bn,ze.count));let zt=bn-bt;if(zt<0||zt===1/0)return;Be.setup(W,$,Re,X,Ie);let wi,gt=Ue;if(Ie!==null&&(wi=Q.get(Ie),gt=be,gt.setIndex(wi)),W.isMesh)$.wireframe===!0?(ue.setLineWidth($.wireframeLinewidth*je()),gt.setMode(L.LINES)):gt.setMode(L.TRIANGLES);else if(W.isLine){let Xe=$.linewidth;Xe===void 0&&(Xe=1),ue.setLineWidth(Xe*je()),W.isLineSegments?gt.setMode(L.LINES):W.isLineLoop?gt.setMode(L.LINE_LOOP):gt.setMode(L.LINE_STRIP)}else W.isPoints?gt.setMode(L.POINTS):W.isSprite&&gt.setMode(L.TRIANGLES);if(W.isBatchedMesh)gt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)gt.renderInstances(bt,zt,W.count);else if(X.isInstancedBufferGeometry){let Xe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,bu=Math.min(X.instanceCount,Xe);gt.renderInstances(bt,zt,bu)}else gt.render(bt,zt)};function st(P,z,X){P.transparent===!0&&P.side===vn&&P.forceSinglePass===!1?(P.side=En,P.needsUpdate=!0,Wa(P,z,X),P.side=Ar,P.needsUpdate=!0,Wa(P,z,X),P.side=vn):Wa(P,z,X)}this.compile=function(P,z,X=null){X===null&&(X=P),v=Pe.get(X),v.init(),m.push(v),X.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),P!==X&&P.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(v.pushLight(W),W.castShadow&&v.pushShadow(W))}),v.setupLights(p._useLegacyLights);let $=new Set;return P.traverse(function(W){let ge=W.material;if(ge)if(Array.isArray(ge))for(let we=0;we<ge.length;we++){let Re=ge[we];st(Re,X,W),$.add(Re)}else st(ge,X,W),$.add(ge)}),m.pop(),v=null,$},this.compileAsync=function(P,z,X=null){let $=this.compile(P,z,X);return new Promise(W=>{function ge(){if($.forEach(function(we){Te.get(we).currentProgram.isReady()&&$.delete(we)}),$.size===0){W(P);return}setTimeout(ge,10)}Y.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let ot=null;function Ft(P){ot&&ot(P)}function on(){an.stop()}function at(){an.start()}let an=new r_;an.setAnimationLoop(Ft),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(P){ot=P,We.setAnimationLoop(P),P===null?an.stop():an.start()},We.addEventListener("sessionstart",on),We.addEventListener("sessionend",at),this.render=function(P,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),We.enabled===!0&&We.isPresenting===!0&&(We.cameraAutoUpdate===!0&&We.updateCamera(z),z=We.getCamera()),P.isScene===!0&&P.onBeforeRender(p,P,z,C),v=Pe.get(P,m.length),v.init(),m.push(v),Me.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Z.setFromProjectionMatrix(Me),me=this.localClippingEnabled,K=Ve.init(this.clippingPlanes,me),x=ye.get(P,u.length),x.init(),u.push(x),pi(P,z,0,p.sortObjects),x.finish(),p.sortObjects===!0&&x.sort(J,H),this.info.render.frame++,K===!0&&Ve.beginShadows();let X=v.state.shadowsArray;if(ne.render(X,P,z),K===!0&&Ve.endShadows(),this.info.autoReset===!0&&this.info.reset(),nt.render(x,P),v.setupLights(p._useLegacyLights),z.isArrayCamera){let $=z.cameras;for(let W=0,ge=$.length;W<ge;W++){let we=$[W];Cp(x,P,we,we.viewport)}}else Cp(x,P,z);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(p,P,z),Be.resetDefaultState(),E=-1,y=null,m.pop(),m.length>0?v=m[m.length-1]:v=null,u.pop(),u.length>0?x=u[u.length-1]:x=null};function pi(P,z,X,$){if(P.visible===!1)return;if(P.layers.test(z.layers)){if(P.isGroup)X=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(z);else if(P.isLight)v.pushLight(P),P.castShadow&&v.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Z.intersectsSprite(P)){$&&De.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Me);let we=re.update(P),Re=P.material;Re.visible&&x.push(P,we,Re,X,De.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Z.intersectsObject(P))){let we=re.update(P),Re=P.material;if($&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),De.copy(P.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),De.copy(we.boundingSphere.center)),De.applyMatrix4(P.matrixWorld).applyMatrix4(Me)),Array.isArray(Re)){let Ie=we.groups;for(let Ge=0,ke=Ie.length;Ge<ke;Ge++){let ze=Ie[Ge],bt=Re[ze.materialIndex];bt&&bt.visible&&x.push(P,we,bt,X,De.z,ze)}}else Re.visible&&x.push(P,we,Re,X,De.z,null)}}let ge=P.children;for(let we=0,Re=ge.length;we<Re;we++)pi(ge[we],z,X,$)}function Cp(P,z,X,$){let W=P.opaque,ge=P.transmissive,we=P.transparent;v.setupLightsView(X),K===!0&&Ve.setGlobalState(p.clippingPlanes,X),ge.length>0&&P_(W,ge,z,X),$&&ue.viewport(M.copy($)),W.length>0&&Ga(W,z,X),ge.length>0&&Ga(ge,z,X),we.length>0&&Ga(we,z,X),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function P_(P,z,X,$){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;let ge=se.isWebGL2;Se===null&&(Se=new Xi(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")?Na:br,minFilter:Ia,samples:ge?4:0})),p.getDrawingBufferSize(Ne),ge?Se.setSize(Ne.x,Ne.y):Se.setSize($c(Ne.x),$c(Ne.y));let we=p.getRenderTarget();p.setRenderTarget(Se),p.getClearColor(G),N=p.getClearAlpha(),N<1&&p.setClearColor(16777215,.5),p.clear();let Re=p.toneMapping;p.toneMapping=Tr,Ga(P,X,$),R.updateMultisampleRenderTarget(Se),R.updateRenderTargetMipmap(Se);let Ie=!1;for(let Ge=0,ke=z.length;Ge<ke;Ge++){let ze=z[Ge],bt=ze.object,bn=ze.geometry,zt=ze.material,wi=ze.group;if(zt.side===vn&&bt.layers.test($.layers)){let gt=zt.side;zt.side=En,zt.needsUpdate=!0,Rp(bt,X,$,bn,zt,wi),zt.side=gt,zt.needsUpdate=!0,Ie=!0}}Ie===!0&&(R.updateMultisampleRenderTarget(Se),R.updateRenderTargetMipmap(Se)),p.setRenderTarget(we),p.setClearColor(G,N),p.toneMapping=Re}function Ga(P,z,X){let $=z.isScene===!0?z.overrideMaterial:null;for(let W=0,ge=P.length;W<ge;W++){let we=P[W],Re=we.object,Ie=we.geometry,Ge=$===null?we.material:$,ke=we.group;Re.layers.test(X.layers)&&Rp(Re,z,X,Ie,Ge,ke)}}function Rp(P,z,X,$,W,ge){P.onBeforeRender(p,z,X,$,W,ge),P.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),W.onBeforeRender(p,z,X,$,P,ge),W.transparent===!0&&W.side===vn&&W.forceSinglePass===!1?(W.side=En,W.needsUpdate=!0,p.renderBufferDirect(X,z,$,W,P,ge),W.side=Ar,W.needsUpdate=!0,p.renderBufferDirect(X,z,$,W,P,ge),W.side=vn):p.renderBufferDirect(X,z,$,W,P,ge),P.onAfterRender(p,z,X,$,W,ge)}function Wa(P,z,X){z.isScene!==!0&&(z=Ae);let $=Te.get(P),W=v.state.lights,ge=v.state.shadowsArray,we=W.state.version,Re=Ee.getParameters(P,W.state,ge,z,X),Ie=Ee.getProgramCacheKey(Re),Ge=$.programs;$.environment=P.isMeshStandardMaterial?z.environment:null,$.fog=z.fog,$.envMap=(P.isMeshStandardMaterial?F:w).get(P.envMap||$.environment),Ge===void 0&&(P.addEventListener("dispose",de),Ge=new Map,$.programs=Ge);let ke=Ge.get(Ie);if(ke!==void 0){if($.currentProgram===ke&&$.lightsStateVersion===we)return Lp(P,Re),ke}else Re.uniforms=Ee.getUniforms(P),P.onBuild(X,Re,p),P.onBeforeCompile(Re,p),ke=Ee.acquireProgram(Re,Ie),Ge.set(Ie,ke),$.uniforms=Re.uniforms;let ze=$.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ze.clippingPlanes=Ve.uniform),Lp(P,Re),$.needsLights=N_(P),$.lightsStateVersion=we,$.needsLights&&(ze.ambientLightColor.value=W.state.ambient,ze.lightProbe.value=W.state.probe,ze.directionalLights.value=W.state.directional,ze.directionalLightShadows.value=W.state.directionalShadow,ze.spotLights.value=W.state.spot,ze.spotLightShadows.value=W.state.spotShadow,ze.rectAreaLights.value=W.state.rectArea,ze.ltc_1.value=W.state.rectAreaLTC1,ze.ltc_2.value=W.state.rectAreaLTC2,ze.pointLights.value=W.state.point,ze.pointLightShadows.value=W.state.pointShadow,ze.hemisphereLights.value=W.state.hemi,ze.directionalShadowMap.value=W.state.directionalShadowMap,ze.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ze.spotShadowMap.value=W.state.spotShadowMap,ze.spotLightMatrix.value=W.state.spotLightMatrix,ze.spotLightMap.value=W.state.spotLightMap,ze.pointShadowMap.value=W.state.pointShadowMap,ze.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=ke,$.uniformsList=null,ke}function Pp(P){if(P.uniformsList===null){let z=P.currentProgram.getUniforms();P.uniformsList=go.seqWithValue(z.seq,P.uniforms)}return P.uniformsList}function Lp(P,z){let X=Te.get(P);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function L_(P,z,X,$,W){z.isScene!==!0&&(z=Ae),R.resetTextureUnits();let ge=z.fog,we=$.isMeshStandardMaterial?z.environment:null,Re=C===null?p.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Wi,Ie=($.isMeshStandardMaterial?F:w).get($.envMap||we),Ge=$.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ke=!!X.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),ze=!!X.morphAttributes.position,bt=!!X.morphAttributes.normal,bn=!!X.morphAttributes.color,zt=Tr;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(zt=p.toneMapping);let wi=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,gt=wi!==void 0?wi.length:0,Xe=Te.get($),bu=v.state.lights;if(K===!0&&(me===!0||P!==y)){let zn=P===y&&$.id===E;Ve.setState($,P,zn)}let Mt=!1;$.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==bu.state.version||Xe.outputColorSpace!==Re||W.isBatchedMesh&&Xe.batching===!1||!W.isBatchedMesh&&Xe.batching===!0||W.isInstancedMesh&&Xe.instancing===!1||!W.isInstancedMesh&&Xe.instancing===!0||W.isSkinnedMesh&&Xe.skinning===!1||!W.isSkinnedMesh&&Xe.skinning===!0||W.isInstancedMesh&&Xe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Xe.instancingColor===!1&&W.instanceColor!==null||Xe.envMap!==Ie||$.fog===!0&&Xe.fog!==ge||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==Ve.numPlanes||Xe.numIntersection!==Ve.numIntersection)||Xe.vertexAlphas!==Ge||Xe.vertexTangents!==ke||Xe.morphTargets!==ze||Xe.morphNormals!==bt||Xe.morphColors!==bn||Xe.toneMapping!==zt||se.isWebGL2===!0&&Xe.morphTargetsCount!==gt)&&(Mt=!0):(Mt=!0,Xe.__version=$.version);let Ir=Xe.currentProgram;Mt===!0&&(Ir=Wa($,z,W));let Ip=!1,bo=!1,Au=!1,jt=Ir.getUniforms(),Nr=Xe.uniforms;if(ue.useProgram(Ir.program)&&(Ip=!0,bo=!0,Au=!0),$.id!==E&&(E=$.id,bo=!0),Ip||y!==P){jt.setValue(L,"projectionMatrix",P.projectionMatrix),jt.setValue(L,"viewMatrix",P.matrixWorldInverse);let zn=jt.map.cameraPosition;zn!==void 0&&zn.setValue(L,De.setFromMatrixPosition(P.matrixWorld)),se.logarithmicDepthBuffer&&jt.setValue(L,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&jt.setValue(L,"isOrthographic",P.isOrthographicCamera===!0),y!==P&&(y=P,bo=!0,Au=!0)}if(W.isSkinnedMesh){jt.setOptional(L,W,"bindMatrix"),jt.setOptional(L,W,"bindMatrixInverse");let zn=W.skeleton;zn&&(se.floatVertexTextures?(zn.boneTexture===null&&zn.computeBoneTexture(),jt.setValue(L,"boneTexture",zn.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}W.isBatchedMesh&&(jt.setOptional(L,W,"batchingTexture"),jt.setValue(L,"batchingTexture",W._matricesTexture,R));let Cu=X.morphAttributes;if((Cu.position!==void 0||Cu.normal!==void 0||Cu.color!==void 0&&se.isWebGL2===!0)&&qe.update(W,X,Ir),(bo||Xe.receiveShadow!==W.receiveShadow)&&(Xe.receiveShadow=W.receiveShadow,jt.setValue(L,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Nr.envMap.value=Ie,Nr.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),bo&&(jt.setValue(L,"toneMappingExposure",p.toneMappingExposure),Xe.needsLights&&I_(Nr,Au),ge&&$.fog===!0&&pe.refreshFogUniforms(Nr,ge),pe.refreshMaterialUniforms(Nr,$,k,V,Se),go.upload(L,Pp(Xe),Nr,R)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(go.upload(L,Pp(Xe),Nr,R),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&jt.setValue(L,"center",W.center),jt.setValue(L,"modelViewMatrix",W.modelViewMatrix),jt.setValue(L,"normalMatrix",W.normalMatrix),jt.setValue(L,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let zn=$.uniformsGroups;for(let Ru=0,D_=zn.length;Ru<D_;Ru++)if(se.isWebGL2){let Np=zn[Ru];et.update(Np,Ir),et.bind(Np,Ir)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ir}function I_(P,z){P.ambientLightColor.needsUpdate=z,P.lightProbe.needsUpdate=z,P.directionalLights.needsUpdate=z,P.directionalLightShadows.needsUpdate=z,P.pointLights.needsUpdate=z,P.pointLightShadows.needsUpdate=z,P.spotLights.needsUpdate=z,P.spotLightShadows.needsUpdate=z,P.rectAreaLights.needsUpdate=z,P.hemisphereLights.needsUpdate=z}function N_(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,z,X){Te.get(P.texture).__webglTexture=z,Te.get(P.depthTexture).__webglTexture=X;let $=Te.get(P);$.__hasExternalTextures=!0,$.__hasExternalTextures&&($.__autoAllocateDepthBuffer=X===void 0,$.__autoAllocateDepthBuffer||Y.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(P,z){let X=Te.get(P);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(P,z=0,X=0){C=P,A=z,b=X;let $=!0,W=null,ge=!1,we=!1;if(P){let Ie=Te.get(P);Ie.__useDefaultFramebuffer!==void 0?(ue.bindFramebuffer(L.FRAMEBUFFER,null),$=!1):Ie.__webglFramebuffer===void 0?R.setupRenderTarget(P):Ie.__hasExternalTextures&&R.rebindTextures(P,Te.get(P.texture).__webglTexture,Te.get(P.depthTexture).__webglTexture);let Ge=P.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(we=!0);let ke=Te.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ke[z])?W=ke[z][X]:W=ke[z],ge=!0):se.isWebGL2&&P.samples>0&&R.useMultisampledRTT(P)===!1?W=Te.get(P).__webglMultisampledFramebuffer:Array.isArray(ke)?W=ke[X]:W=ke,M.copy(P.viewport),I.copy(P.scissor),D=P.scissorTest}else M.copy(j).multiplyScalar(k).floor(),I.copy(ee).multiplyScalar(k).floor(),D=ce;if(ue.bindFramebuffer(L.FRAMEBUFFER,W)&&se.drawBuffers&&$&&ue.drawBuffers(P,W),ue.viewport(M),ue.scissor(I),ue.setScissorTest(D),ge){let Ie=Te.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ie.__webglTexture,X)}else if(we){let Ie=Te.get(P.texture),Ge=z||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ie.__webglTexture,X||0,Ge)}E=-1},this.readRenderTargetPixels=function(P,z,X,$,W,ge,we){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Te.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&we!==void 0&&(Re=Re[we]),Re){ue.bindFramebuffer(L.FRAMEBUFFER,Re);try{let Ie=P.texture,Ge=Ie.format,ke=Ie.type;if(Ge!==ui&&_e.convert(Ge)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ze=ke===Na&&(Y.has("EXT_color_buffer_half_float")||se.isWebGL2&&Y.has("EXT_color_buffer_float"));if(ke!==br&&_e.convert(ke)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ke===Er&&(se.isWebGL2||Y.has("OES_texture_float")||Y.has("WEBGL_color_buffer_float")))&&!ze){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=P.width-$&&X>=0&&X<=P.height-W&&L.readPixels(z,X,$,W,_e.convert(Ge),_e.convert(ke),ge)}finally{let Ie=C!==null?Te.get(C).__webglFramebuffer:null;ue.bindFramebuffer(L.FRAMEBUFFER,Ie)}}},this.copyFramebufferToTexture=function(P,z,X=0){let $=Math.pow(2,-X),W=Math.floor(z.image.width*$),ge=Math.floor(z.image.height*$);R.setTexture2D(z,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,P.x,P.y,W,ge),ue.unbindTexture()},this.copyTextureToTexture=function(P,z,X,$=0){let W=z.image.width,ge=z.image.height,we=_e.convert(X.format),Re=_e.convert(X.type);R.setTexture2D(X,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,X.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,X.unpackAlignment),z.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,$,P.x,P.y,W,ge,we,Re,z.image.data):z.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,$,P.x,P.y,z.mipmaps[0].width,z.mipmaps[0].height,we,z.mipmaps[0].data):L.texSubImage2D(L.TEXTURE_2D,$,P.x,P.y,we,Re,z.image),$===0&&X.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),ue.unbindTexture()},this.copyTextureToTexture3D=function(P,z,X,$,W=0){if(p.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ge=P.max.x-P.min.x+1,we=P.max.y-P.min.y+1,Re=P.max.z-P.min.z+1,Ie=_e.convert($.format),Ge=_e.convert($.type),ke;if($.isData3DTexture)R.setTexture3D($,0),ke=L.TEXTURE_3D;else if($.isDataArrayTexture||$.isCompressedArrayTexture)R.setTexture2DArray($,0),ke=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,$.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,$.unpackAlignment);let ze=L.getParameter(L.UNPACK_ROW_LENGTH),bt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),bn=L.getParameter(L.UNPACK_SKIP_PIXELS),zt=L.getParameter(L.UNPACK_SKIP_ROWS),wi=L.getParameter(L.UNPACK_SKIP_IMAGES),gt=X.isCompressedTexture?X.mipmaps[W]:X.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,gt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,gt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,P.min.x),L.pixelStorei(L.UNPACK_SKIP_ROWS,P.min.y),L.pixelStorei(L.UNPACK_SKIP_IMAGES,P.min.z),X.isDataTexture||X.isData3DTexture?L.texSubImage3D(ke,W,z.x,z.y,z.z,ge,we,Re,Ie,Ge,gt.data):X.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),L.compressedTexSubImage3D(ke,W,z.x,z.y,z.z,ge,we,Re,Ie,gt.data)):L.texSubImage3D(ke,W,z.x,z.y,z.z,ge,we,Re,Ie,Ge,gt),L.pixelStorei(L.UNPACK_ROW_LENGTH,ze),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,bt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,bn),L.pixelStorei(L.UNPACK_SKIP_ROWS,zt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,wi),W===0&&$.generateMipmaps&&L.generateMipmap(ke),ue.unbindTexture()},this.initTexture=function(P){P.isCubeTexture?R.setTextureCube(P,0):P.isData3DTexture?R.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?R.setTexture2DArray(P,0):R.setTexture2D(P,0),ue.unbindTexture()},this.resetState=function(){A=0,b=0,C=null,ue.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=e===mp?"display-p3":"srgb",n.unpackColorSpace=rt.workingColorSpace===yu?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Et?os:Jy}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===os?Et:Wi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Kf=class extends Oa{};Kf.prototype.isWebGL1Renderer=!0;var Mo=class t{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Fe(e),this.near=n,this.far=i}clone(){return new t(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},lu=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}},Qf=class{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Df,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new O,cu=class t{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)dn.fromBufferAttribute(this,n),dn.applyMatrix4(e),this.setXYZ(n,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)dn.fromBufferAttribute(this,n),dn.applyNormalMatrix(e),this.setXYZ(n,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)dn.fromBufferAttribute(this,n),dn.transformDirection(e),this.setXYZ(n,dn.x,dn.y,dn.z);return this}setX(e,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=it(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=Si(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=Si(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=Si(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=Si(n,this.array)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=it(n,this.array),i=it(i,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=it(n,this.array),i=it(i,this.array),r=it(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=it(n,this.array),i=it(i,this.array),r=it(r,this.array),s=it(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new wn(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ka=class extends Pr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},oo,Ea=new O,ao=new O,lo=new O,co=new Oe,wa=new Oe,u_=new wt,Oc=new O,Ta=new O,kc=new O,Oy=new Oe,bf=new Oe,ky=new Oe,uu=class extends Wt{constructor(e=new ka){if(super(),this.isSprite=!0,this.type="Sprite",oo===void 0){oo=new Un;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Qf(n,5);oo.setIndex([0,1,2,0,2,3]),oo.setAttribute("position",new cu(i,3,0,!1)),oo.setAttribute("uv",new cu(i,2,3,!1))}this.geometry=oo,this.material=e,this.center=new Oe(.5,.5)}raycast(e,n){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ao.setFromMatrixScale(this.matrixWorld),u_.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),lo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ao.multiplyScalar(-lo.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Fc(Oc.set(-.5,-.5,0),lo,o,ao,r,s),Fc(Ta.set(.5,-.5,0),lo,o,ao,r,s),Fc(kc.set(.5,.5,0),lo,o,ao,r,s),Oy.set(0,0),bf.set(1,0),ky.set(1,1);let a=e.ray.intersectTriangle(Oc,Ta,kc,!1,Ea);if(a===null&&(Fc(Ta.set(-.5,.5,0),lo,o,ao,r,s),bf.set(0,1),a=e.ray.intersectTriangle(Oc,kc,Ta,!1,Ea),a===null))return;let l=e.ray.origin.distanceTo(Ea);l<e.near||l>e.far||n.push({distance:l,point:Ea.clone(),uv:is.getInterpolation(Ea,Oc,Ta,kc,Oy,bf,ky,new Oe),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Fc(t,e,n,i,r,s){co.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(wa.x=s*co.x-r*co.y,wa.y=r*co.x+s*co.y):wa.copy(co),t.copy(e),t.x+=wa.x,t.y+=wa.y,t.applyMatrix4(u_)}var hu=class extends wn{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},uo=new wt,Fy=new wt,zc=[],zy=new Yi,c2=new wt,ba=new le,Aa=new as,du=class extends le{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new hu(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,c2)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,uo),zy.copy(e.boundingBox).applyMatrix4(uo),this.boundingBox.union(zy)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,uo),Aa.copy(e.boundingSphere).applyMatrix4(uo),this.boundingSphere.union(Aa)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}raycast(e,n){let i=this.matrixWorld,r=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Aa.copy(this.boundingSphere),Aa.applyMatrix4(i),e.ray.intersectsSphere(Aa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,uo),Fy.multiplyMatrices(i,uo),ba.matrixWorld=Fy,ba.raycast(e,zc);for(let o=0,a=zc.length;o<a;o++){let l=zc[o];l.instanceId=s,l.object=this,n.push(l)}zc.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new hu(new Float32Array(this.instanceMatrix.count*3),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ls=class extends jn{constructor(e,n,i,r,s,o,a,l,c){super(e,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fu=class t extends Un{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);let s=[],o=[],a=[],l=[],c=new O,h=new Oe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=n;f++,d+=3){let g=i+f/n*r;c.x=e*Math.cos(g),c.y=e*Math.sin(g),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=n;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zt=class t extends Un{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],d=[],g=[],_=0,x=[],v=i/2,u=0;m(),o===!1&&(e>0&&p(!0),n>0&&p(!1)),this.setIndex(h),this.setAttribute("position",new mt(f,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(g,2));function m(){let S=new O,A=new O,b=0,C=(n-e)/i;for(let E=0;E<=s;E++){let y=[],M=E/s,I=M*(n-e)+e;for(let D=0;D<=r;D++){let G=D/r,N=G*l+a,B=Math.sin(N),V=Math.cos(N);A.x=I*B,A.y=-M*i+v,A.z=I*V,f.push(A.x,A.y,A.z),S.set(B,C,V).normalize(),d.push(S.x,S.y,S.z),g.push(G,1-M),y.push(_++)}x.push(y)}for(let E=0;E<r;E++)for(let y=0;y<s;y++){let M=x[y][E],I=x[y+1][E],D=x[y+1][E+1],G=x[y][E+1];h.push(M,I,G),h.push(I,D,G),b+=6}c.addGroup(u,b,0),u+=b}function p(S){let A=_,b=new Oe,C=new O,E=0,y=S===!0?e:n,M=S===!0?1:-1;for(let D=1;D<=r;D++)f.push(0,v*M,0),d.push(0,M,0),g.push(.5,.5),_++;let I=_;for(let D=0;D<=r;D++){let N=D/r*l+a,B=Math.cos(N),V=Math.sin(N);C.x=y*V,C.y=v*M,C.z=y*B,f.push(C.x,C.y,C.z),d.push(0,M,0),b.x=B*.5+.5,b.y=V*.5*M+.5,g.push(b.x,b.y),_++}for(let D=0;D<r;D++){let G=A+D,N=I+D;S===!0?h.push(N,N+1,G):h.push(N+1,N,G),E+=3}c.addGroup(u,E,S===!0?1:2),u+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Tn=class t extends Zt{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new t(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ep=class t extends Un{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};let s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new mt(s,3)),this.setAttribute("normal",new mt(s.slice(),3)),this.setAttribute("uv",new mt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){let p=new O,S=new O,A=new O;for(let b=0;b<n.length;b+=3)g(n[b+0],p),g(n[b+1],S),g(n[b+2],A),l(p,S,A,m)}function l(m,p,S,A){let b=A+1,C=[];for(let E=0;E<=b;E++){C[E]=[];let y=m.clone().lerp(S,E/b),M=p.clone().lerp(S,E/b),I=b-E;for(let D=0;D<=I;D++)D===0&&E===b?C[E][D]=y:C[E][D]=y.clone().lerp(M,D/I)}for(let E=0;E<b;E++)for(let y=0;y<2*(b-E)-1;y++){let M=Math.floor(y/2);y%2===0?(d(C[E][M+1]),d(C[E+1][M]),d(C[E][M])):(d(C[E][M+1]),d(C[E+1][M+1]),d(C[E+1][M]))}}function c(m){let p=new O;for(let S=0;S<s.length;S+=3)p.x=s[S+0],p.y=s[S+1],p.z=s[S+2],p.normalize().multiplyScalar(m),s[S+0]=p.x,s[S+1]=p.y,s[S+2]=p.z}function h(){let m=new O;for(let p=0;p<s.length;p+=3){m.x=s[p+0],m.y=s[p+1],m.z=s[p+2];let S=v(m)/2/Math.PI+.5,A=u(m)/Math.PI+.5;o.push(S,1-A)}_(),f()}function f(){for(let m=0;m<o.length;m+=6){let p=o[m+0],S=o[m+2],A=o[m+4],b=Math.max(p,S,A),C=Math.min(p,S,A);b>.9&&C<.1&&(p<.2&&(o[m+0]+=1),S<.2&&(o[m+2]+=1),A<.2&&(o[m+4]+=1))}}function d(m){s.push(m.x,m.y,m.z)}function g(m,p){let S=m*3;p.x=e[S+0],p.y=e[S+1],p.z=e[S+2]}function _(){let m=new O,p=new O,S=new O,A=new O,b=new Oe,C=new Oe,E=new Oe;for(let y=0,M=0;y<s.length;y+=9,M+=6){m.set(s[y+0],s[y+1],s[y+2]),p.set(s[y+3],s[y+4],s[y+5]),S.set(s[y+6],s[y+7],s[y+8]),b.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),E.set(o[M+4],o[M+5]),A.copy(m).add(p).add(S).divideScalar(3);let I=v(A);x(b,M+0,m,I),x(C,M+2,p,I),x(E,M+4,S,I)}}function x(m,p,S,A){A<0&&m.x===1&&(o[p]=m.x-1),S.x===0&&S.z===0&&(o[p]=A/2/Math.PI+.5)}function v(m){return Math.atan2(m.z,-m.x)}function u(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}};var cs=class t extends ep{constructor(e=1,n=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}};var It=class t extends Un{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new O,d=new O,g=[],_=[],x=[],v=[];for(let u=0;u<=i;u++){let m=[],p=u/i,S=0;u===0&&o===0?S=.5/n:u===i&&l===Math.PI&&(S=-.5/n);for(let A=0;A<=n;A++){let b=A/n;f.x=-e*Math.cos(r+b*s)*Math.sin(o+p*a),f.y=e*Math.cos(o+p*a),f.z=e*Math.sin(r+b*s)*Math.sin(o+p*a),_.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),v.push(b+S,1-p),m.push(c++)}h.push(m)}for(let u=0;u<i;u++)for(let m=0;m<n;m++){let p=h[u][m+1],S=h[u][m],A=h[u+1][m],b=h[u+1][m+1];(u!==0||o>0)&&g.push(p,S,b),(u!==i-1||l<Math.PI)&&g.push(S,A,b)}this.setIndex(g),this.setAttribute("position",new mt(_,3)),this.setAttribute("normal",new mt(x,3)),this.setAttribute("uv",new mt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Jn=class t extends Un{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new O,f=new O,d=new O;for(let g=0;g<=i;g++)for(let _=0;_<=r;_++){let x=_/r*s,v=g/i*Math.PI*2;f.x=(e+n*Math.cos(v))*Math.cos(x),f.y=(e+n*Math.cos(v))*Math.sin(x),f.z=n*Math.sin(v),a.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(_/r),c.push(g/i)}for(let g=1;g<=i;g++)for(let _=1;_<=r;_++){let x=(r+1)*g+_-1,v=(r+1)*(g-1)+_-1,u=(r+1)*(g-1)+_,m=(r+1)*g+_;o.push(x,v,m),o.push(v,u,m)}this.setIndex(o),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var hi=class extends Pr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ky,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=fp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Bc(t,e,n){return!t||!n&&t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function u2(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var So=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=n[++i],e<r)break t}o=n.length;break n}if(!(e>=s)){let a=n[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<n[a]?o=a:i=a+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)n[o]=i[s+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},tp=class extends So{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qv,endingEnd:qv}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case $v:s=e,a=2*n-i;break;case Zv:s=r.length-2,a=n+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $v:o=e,l=2*i-n;break;case Zv:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,g=this._weightNext,_=(i-n)/(r-n),x=_*_,v=x*_,u=-d*v+2*d*x-d*_,m=(1+d)*v+(-1.5-2*d)*x+(-.5+d)*_+1,p=(-1-g)*v+(1.5+g)*x+.5*_,S=g*v-g*x;for(let A=0;A!==a;++A)s[A]=u*o[h+A]+m*o[c+A]+p*o[l+A]+S*o[f+A];return s}},np=class extends So{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-n)/(r-n),f=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*h;return s}},ip=class extends So{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},di=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bc(n,this.TimeBufferType),this.values=Bc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Bc(e.times,Array),values:Bc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ip(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new np(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tp(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case Vc:n=this.InterpolantFactoryMethodDiscrete;break;case Gc:n=this.InterpolantFactoryMethodLinear;break;case nf:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vc;case this.InterpolantFactoryMethodLinear:return Gc;case this.InterpolantFactoryMethodSmooth:return nf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e}return this}trim(e,n){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>n;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&u2(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===nf,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*i,d=f-i,g=f+i;for(let _=0;_!==i;++_){let x=n[f+_];if(x!==n[d+_]||x!==n[g+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,d=o*i;for(let g=0;g!==i;++g)n[d+g]=n[f+g]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)n[l+c]=n[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=n.slice(0,o*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,r}};di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=Gc;var us=class extends di{};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Vc;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var rp=class extends di{};rp.prototype.ValueTypeName="color";var sp=class extends di{};sp.prototype.ValueTypeName="number";var op=class extends So{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-n)/(r-n),c=e*a;for(let h=c+a;c!==h;c+=4)Rr.slerpFlat(s,0,o,c-a,o,c,l);return s}},Fa=class extends di{InterpolantFactoryMethodLinear(e){return new op(this.times,this.values,this.getValueSize(),e)}};Fa.prototype.ValueTypeName="quaternion";Fa.prototype.DefaultInterpolation=Gc;Fa.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends di{};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Vc;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var ap=class extends di{};ap.prototype.ValueTypeName="vector";var lp=class{constructor(e,n,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let g=c[f],_=c[f+1];if(g.global&&(g.lastIndex=0),g.test(h))return _}return null}}},h2=new lp,cp=class{constructor(e){this.manager=e!==void 0?e:h2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};cp.DEFAULT_MATERIAL_NAME="__DEFAULT";var pu=class extends Wt{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),n}},mu=class extends pu{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}},Af=new wt,By=new O,Hy=new O,up=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ua,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera,i=this.matrix;By.setFromMatrixPosition(e.matrixWorld),n.position.copy(By),Hy.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Hy),n.updateMatrixWorld(),Af.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Af),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Af)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var hp=class extends up{constructor(){super(new su(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gu=class extends pu{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new hp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var yp="\\[\\]\\.:\\/",d2=new RegExp("["+yp+"]","g"),_p="[^"+yp+"]",f2="[^"+yp.replace("\\.","")+"]",p2=/((?:WC+[\/:])*)/.source.replace("WC",_p),m2=/(WCOD+)?/.source.replace("WCOD",f2),g2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_p),v2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_p),y2=new RegExp("^"+p2+m2+g2+v2+"$"),_2=["material","materials","bones","map"],dp=class{constructor(e,n,i){let r=i||pt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},pt=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(d2,"")}static parseTrackName(e){let n=y2.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);_2.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===n||a.uuid===n)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=dp;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var h_={pivots:{body:[0,0,0],head:[0,1.66,0],leftArm:[-.37,1.16,0],rightArm:[.37,1.16,0],leftLeg:[-.17,.52,0],rightLeg:[.17,.52,0]},parts:[{name:"left trousers",kind:"rod",a:[0,0,0],b:[0,-.34,0],size:[.145,.145],color:"#624632",group:"leftLeg"},{name:"left shoe",kind:"sphere",pos:[0,-.43,.09],size:[.155,.09,.235],color:"#5a4636",group:"leftLeg",rot:[0,0,0]},{name:"right trousers",kind:"rod",a:[0,0,0],b:[0,-.34,0],size:[.145,.145],color:"#624632",group:"rightLeg"},{name:"right shoe",kind:"sphere",pos:[0,-.43,.09],size:[.155,.09,.235],color:"#5a4636",group:"rightLeg",rot:[0,0,0]},{name:"shirt body",kind:"sphere",pos:[0,.92,0],size:[.43,.48,.28],color:"#c68a36",group:"body",rot:[0,0,0]},{name:"shirt hem",kind:"sphere",pos:[0,.59,0],size:[.39,.115,.255],color:"#c68a36",group:"body",rot:[0,0,0]},{name:"neck",kind:"rod",a:[0,1.23,0],b:[0,1.42,0],size:[.145,.145],color:"#f1c9a5",group:"body"},{name:"collar",kind:"rod",a:[-.16,1.31,.19],b:[-.07,1.17,.26],size:[.044,.044],color:"#e8b963",group:"body"},{name:"collar",kind:"rod",a:[.16,1.31,.19],b:[.07,1.17,.26],size:[.044,.044],color:"#e8b963",group:"body"},{name:"placket",kind:"rod",a:[0,1.15,.278],b:[0,.64,.255],size:[.013,.013],color:"#e8b963",group:"body"},{name:"button",kind:"sphere",pos:[0,.77,.284],size:[.025,.025,.012],color:"#624632",group:"body",rot:[0,0,0]},{name:"button",kind:"sphere",pos:[0,.91,.284],size:[.025,.025,.012],color:"#624632",group:"body",rot:[0,0,0]},{name:"button",kind:"sphere",pos:[0,1.04,.284],size:[.025,.025,.012],color:"#624632",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[-.248,.77,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[-.192,.77,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[-.22,.798,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[-.22,.742,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[-.248,.99,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[-.192,.99,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[-.22,1.018,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[-.22,.962,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[.192,.77,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[.248,.77,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[.22,.798,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[.22,.742,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[.192,.99,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[.248,.99,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[.22,1.018,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"shirt motif",kind:"sphere",pos:[.22,.962,.246],size:[.018,.018,.013],color:"#e8b963",group:"body",rot:[0,0,0]},{name:"short sleeve",kind:"rod",a:[0,0,0],b:[-.075,-.17,0],size:[.145,.145],color:"#c68a36",group:"leftArm"},{name:"sleeve trim",kind:"rod",a:[-.075,-.145,0],b:[-.085,-.19,0],size:[.142,.142],color:"#e8b963",group:"leftArm"},{name:"forearm",kind:"rod",a:[-.09,-.19,0],b:[-.14,-.42,.015],size:[.085,.085],color:"#f1c9a5",group:"leftArm"},{name:"hand",kind:"sphere",pos:[-.145,-.46,.025],size:[.1,.12,.095],color:"#f1c9a5",group:"leftArm",rot:[0,0,0]},{name:"thumb",kind:"sphere",pos:[-.075,-.44,.09],size:[.042,.065,.045],color:"#f1c9a5",group:"leftArm",rot:[0,0,0]},{name:"short sleeve",kind:"rod",a:[0,0,0],b:[.075,-.17,0],size:[.145,.145],color:"#c68a36",group:"rightArm"},{name:"sleeve trim",kind:"rod",a:[.075,-.145,0],b:[.085,-.19,0],size:[.142,.142],color:"#e8b963",group:"rightArm"},{name:"forearm",kind:"rod",a:[.09,-.19,0],b:[.14,-.42,.015],size:[.085,.085],color:"#f1c9a5",group:"rightArm"},{name:"hand",kind:"sphere",pos:[.145,-.46,.025],size:[.1,.12,.095],color:"#f1c9a5",group:"rightArm",rot:[0,0,0]},{name:"thumb",kind:"sphere",pos:[.075,-.44,.09],size:[.042,.065,.045],color:"#f1c9a5",group:"rightArm",rot:[0,0,0]},{name:"head",kind:"sphere",pos:[0,0,0],size:[.38,.405,.345],color:"#f1c9a5",group:"head",rot:[0,0,0]},{name:"ear",kind:"sphere",pos:[-.365,-.015,0],size:[.085,.105,.065],color:"#f1c9a5",group:"head",rot:[0,0,0]},{name:"ear inset",kind:"sphere",pos:[-.397,-.01,.037],size:[.036,.061,.02],color:"#dfa68e",group:"head",rot:[0,0,0]},{name:"side hair",kind:"sphere",pos:[-.31,.125,-.1],size:[.105,.24,.21],color:"#e8e4de",group:"head",rot:[0,0,0]},{name:"temple hair",kind:"sphere",pos:[-.325,.18,.035],size:[.075,.13,.09],color:"#e8e4de",group:"head",rot:[0,0,0]},{name:"ear",kind:"sphere",pos:[.365,-.015,0],size:[.085,.105,.065],color:"#f1c9a5",group:"head",rot:[0,0,0]},{name:"ear inset",kind:"sphere",pos:[.397,-.01,.037],size:[.036,.061,.02],color:"#dfa68e",group:"head",rot:[0,0,0]},{name:"side hair",kind:"sphere",pos:[.31,.125,-.1],size:[.105,.24,.21],color:"#e8e4de",group:"head",rot:[0,0,0]},{name:"temple hair",kind:"sphere",pos:[.325,.18,.035],size:[.075,.13,.09],color:"#e8e4de",group:"head",rot:[0,0,0]},{name:"back hair",kind:"sphere",pos:[0,.105,-.195],size:[.335,.255,.15],color:"#e8e4de",group:"head",rot:[0,0,0]},{name:"white lock",kind:"sphere",pos:[-.17,.305,-.16],size:[.13,.1,.12],color:"#e8e4de",group:"head",rot:[0,0,-.12]},{name:"white lock",kind:"sphere",pos:[-.07,.34,-.18],size:[.13,.1,.12],color:"#e8e4de",group:"head",rot:[0,0,-.12]},{name:"white lock",kind:"sphere",pos:[.035,.34,-.19],size:[.13,.1,.12],color:"#e8e4de",group:"head",rot:[0,0,-.12]},{name:"white lock",kind:"sphere",pos:[.14,.31,-.17],size:[.13,.1,.12],color:"#e8e4de",group:"head",rot:[0,0,-.12]},{name:"eye",kind:"sphere",pos:[-.142,.025,.323],size:[.043,.058,.022],color:"#1e1410",group:"head",rot:[0,0,0]},{name:"highlight",kind:"sphere",pos:[-.155,.043,.344],size:[.012,.015,.006],color:"#ffffff",group:"head",rot:[0,0,0]},{name:"small highlight",kind:"sphere",pos:[-.12999999999999998,.008,.343],size:[.005,.007,.004],color:"#ffffff",group:"head",rot:[0,0,0]},{name:"eyebrow",kind:"sphere",pos:[-.142,.141,.302],size:[.085,.024,.025],color:"#e8e4de",group:"head",rot:[0,0,.1]},{name:"round glasses",kind:"torus",pos:[-.142,.031,.35],size:[.105,.014],color:"#5a4636",group:"head",rot:[0,0,0]},{name:"glasses arm",kind:"rod",a:[-.247,.048,.35],b:[-.35,.045,.06],size:[.012,.012],color:"#5a4636",group:"head"},{name:"cheek",kind:"sphere",pos:[-.239,-.085,.283],size:[.057,.034,.017],color:"#f7a9a8",group:"head",rot:[0,0,0]},{name:"eye",kind:"sphere",pos:[.142,.025,.323],size:[.043,.058,.022],color:"#1e1410",group:"head",rot:[0,0,0]},{name:"highlight",kind:"sphere",pos:[.12899999999999998,.043,.344],size:[.012,.015,.006],color:"#ffffff",group:"head",rot:[0,0,0]},{name:"small highlight",kind:"sphere",pos:[.154,.008,.343],size:[.005,.007,.004],color:"#ffffff",group:"head",rot:[0,0,0]},{name:"eyebrow",kind:"sphere",pos:[.142,.141,.302],size:[.085,.024,.025],color:"#e8e4de",group:"head",rot:[0,0,-.1]},{name:"round glasses",kind:"torus",pos:[.142,.031,.35],size:[.105,.014],color:"#5a4636",group:"head",rot:[0,0,0]},{name:"glasses arm",kind:"rod",a:[.247,.048,.35],b:[.35,.045,.06],size:[.012,.012],color:"#5a4636",group:"head"},{name:"cheek",kind:"sphere",pos:[.239,-.085,.283],size:[.057,.034,.017],color:"#f7a9a8",group:"head",rot:[0,0,0]},{name:"glasses bridge",kind:"rod",a:[-.04,.048,.36],b:[.04,.048,.36],size:[.015,.015],color:"#5a4636",group:"head"},{name:"nose",kind:"sphere",pos:[0,-.052,.354],size:[.067,.057,.063],color:"#f1c9a5",group:"head",rot:[0,0,0]},{name:"white moustache",kind:"sphere",pos:[-.065,-.117,.34],size:[.092,.034,.032],color:"#e8e4de",group:"head",rot:[0,0,-.18]},{name:"white moustache",kind:"sphere",pos:[.065,-.117,.34],size:[.092,.034,.032],color:"#e8e4de",group:"head",rot:[0,0,.18]},{name:"smile",kind:"rod",a:[-.062,-.172,.315],b:[-.031,-.186,.328],size:[.01,.01],color:"#5a4636",group:"head"},{name:"smile",kind:"rod",a:[-.031,-.186,.328],b:[0,-.191,.333],size:[.01,.01],color:"#5a4636",group:"head"},{name:"smile",kind:"rod",a:[0,-.191,.333],b:[.031,-.186,.328],size:[.01,.01],color:"#5a4636",group:"head"},{name:"smile",kind:"rod",a:[.031,-.186,.328],b:[.062,-.172,.315],size:[.01,.01],color:"#5a4636",group:"head"}]};function d_(){let t=new xe,e=new xe;t.add(e);let n={body:e};for(let[a,l]of Object.entries(h_.pivots)){if(a==="body")continue;let c=new xe;c.position.set(...l),e.add(c),n[a]=c}let i=new Map,r=[],s=[];for(let a of h_.parts){i.has(a.color)||i.set(a.color,new hi({color:a.color}));let l,c;if(a.kind==="rod"){let h=new O(...a.a),f=new O(...a.b),d=f.clone().sub(h);l=new Zt(a.size[1],a.size[0],d.length(),12),c=new le(l,i.get(a.color)),c.position.copy(h.clone().add(f).multiplyScalar(.5)),c.quaternion.setFromUnitVectors(new O(0,1,0),d.normalize())}else l=a.kind==="torus"?new Jn(a.size[0],a.size[1],8,24):new It(1,16,12),c=new le(l,i.get(a.color)),c.position.set(...a.pos),c.rotation.set(...a.rot),a.kind==="sphere"&&c.scale.set(...a.size);c.name=a.name,n[a.group].add(c),a.name==="eye"&&r.push(c),(a.name==="highlight"||a.name==="small highlight")&&s.push(c)}let o=r.map(a=>{let l=new xe;l.position.copy(a.position),n.head.add(l),a.position.set(0,0,0),l.add(a);for(let c of s)Math.sign(c.position.x)===Math.sign(l.position.x)&&(c.position.sub(l.position),l.add(c));return l});return{g:t,body:e,head:n.head,eyes:o,arms:[n.leftArm,n.rightArm],legs:[n.leftLeg,n.rightLeg],baseY:0}}var f_={harly:{fur:15460579,fluff:16250353,leg:14341840,hoof:11117467,ear:14605011,muzzle:13814980,nose:4864560,eye:1971216},sarabanji:{fur:15721677,fluff:16314848,leg:14273971,hoof:13352868,ear:14668471,muzzle:13482907,nose:4864560,eye:1971216},kagi:{fur:16511457,fluff:16775922,leg:15523012,hoof:14271408,ear:15979464,muzzle:14861232,nose:5914426,eye:2759188,bangs:!0,lashes:!0,flower:!0}},Xt=t=>new hi({color:t});function kt(t,e,n,i,r,s=1){let o=new le(new cs(n,s),Xt(r));return o.position.set(...e),i&&o.scale.set(...i),t.add(o),o}function x2(t){let e=new xe,n=new xe;e.add(n);let i=new xe;i.scale.setScalar(.68),i.position.y=.1,n.add(i);let r=[];[[-.18,.29],[.18,.29],[-.18,-.29],[.18,-.29]].forEach(([g,_])=>{let x=new xe;x.position.set(g,.44,_),i.add(x);let v=new le(new Zt(.065,.055,.44,6),Xt(t.leg));v.position.y=-.22,x.add(v),kt(x,[0,-.44,.03],.068,[1,.6,1.3],t.hoof),r.push(x)});let s=new xe;s.position.y=.7,i.add(s);let o=kt(s,[0,0,0],.4,[.8,.76,1.27],t.fur,2);kt(s,[0,.13,-.05],.36,[.72,.58,1.16],t.fluff,2),kt(s,[.14,.05,.27],.19,null,t.fluff),kt(s,[-.14,.05,-.29],.19,null,t.fluff);let a=kt(s,[0,.12,-.56],.1,null,t.fluff),l=new xe;l.position.set(0,.15,.41),s.add(l);let c=new le(new Zt(.105,.135,.66,8),Xt(t.fur));c.position.y=.32,l.add(c),kt(l,[0,.16,0],.165,null,t.fluff),kt(l,[0,.43,0],.14,null,t.fluff);let h=new xe;h.position.set(0,.71,-.1),h.rotation.x=-.12,h.scale.setScalar(1.2),l.add(h),[-.14,.14].forEach(g=>{let _=new le(new It(.038,10,8),new Ct({color:16230824,transparent:!0,opacity:.75}));_.position.set(g,-.03,.14),_.scale.set(1,.6,.4),h.add(_)}),kt(h,[0,0,0],.2,[.85,1,1.05],t.fur),kt(h,[0,.165,0],.18,[1.1,.9,1.1],t.fluff),kt(h,[0,.11,.12],.1,null,t.fluff),t.bangs&&(kt(h,[0,.13,.13],.095,null,t.fluff),kt(h,[-.075,.1,.14],.065,null,t.fluff),kt(h,[.075,.1,.14],.065,null,t.fluff));let f=new xe;f.position.set(0,-.07,.16),h.add(f),kt(f,[0,0,0],.1,[.9,.8,1.1],t.muzzle),kt(f,[0,.02,.1],.03,null,t.nose);let d=[-.12,.12].map(g=>{let _=new le(new cs(.045,0),new Ct({color:t.eye}));return _.position.set(g,.04,.13),h.add(_),_});if(t.lashes&&[[-1,.6],[1,-.6]].forEach(([g,_])=>{[[.158,.095,_],[.17,.062,_/4]].forEach(([x,v,u])=>{let m=new le(new Ei(.06,.014,.014),new Ct({color:t.eye}));m.position.set(g*x,v,.13),m.rotation.z=u,h.add(m)})}),[[-.1,.35],[.1,-.35]].forEach(([g,_])=>{let x=new xe;x.position.set(g,t.flower?.25:.24,-.04),x.rotation.z=_,h.add(x),kt(x,[0,0,0],.055,t.flower?[.6,2.4,.6]:[.7,2,.7],t.ear)}),t.flower){let g=new xe;g.position.set(.15,.2,.1),g.rotation.set(.15,-.45,-.3),g.scale.setScalar(1.25),h.add(g);for(let _=0;_<5;_++)kt(g,[Math.cos(_*Math.PI*2/5)*.075,Math.sin(_*Math.PI*2/5)*.075,0],.07,[1,1,.5],16735103);kt(g,[0,0,.035],.04,null,16767050)}return e.scale.setScalar(2.3),{g:e,body:n,neck:l,head:h,eyes:d,legs:r,tail:a,torso:o,baseY:0}}function M2(){let t=new xe,e=new xe;t.add(e);let n=Xt(14212318),i=Xt(12567752),r=Xt(3880248),s=Xt(9207682),o=Xt(14989492),a=m=>new It(m,16,12),l=new le(a(.6),n);l.scale.set(1,.85,1.25),l.position.y=1.15,e.add(l),[[-.35,1.6,-.2,.32],[.38,1.55,.1,.3],[0,1.72,-.5,.34],[-.45,1.15,.35,.3],[.45,1.1,-.35,.3],[0,1.65,.3,.3]].forEach(([m,p,S,A])=>{let b=new le(a(A),n);b.position.set(m,p,S),e.add(b)});let c=[];[[-.3,.5],[.3,.5],[-.3,-.5],[.3,-.5]].forEach(([m,p])=>{let S=new xe;S.position.set(m,.78,p),e.add(S);let A=new le(new Zt(.1,.12,.75,10),i);A.position.y=-.38,S.add(A);let b=new le(a(.12),r);b.scale.set(1,.6,1.2),b.position.set(0,-.74,.02),S.add(b),c.push(S)});let h=new le(a(.16),n);h.position.set(0,1.35,-.85),e.add(h);let f=new xe;f.position.set(0,1.4,.62),e.add(f);let d=new le(new Zt(.26,.36,.78,14),n);d.position.y=.38,f.add(d);let g=new xe;g.position.y=.82,f.add(g);let _=new le(a(.36),n);_.scale.set(1,1,1.05),g.add(_);let x=new le(a(.3),n);x.position.set(0,.26,-.02),g.add(x);let v=new le(a(.17),s);v.scale.set(1,.85,1),v.position.set(0,-.1,.33),g.add(v),[-.06,.06].forEach(m=>{let p=new le(a(.025),r);p.position.set(m,-.06,.49),g.add(p)}),[-.19,.19].forEach(m=>{let p=new le(new Tn(.1,.42,10),n);p.position.set(m,.5,-.02),p.rotation.z=m<0?.35:-.35,g.add(p);let S=new le(new Tn(.055,.28,8),o);S.position.set(m*1.02,.48,.03),S.rotation.z=m<0?.35:-.35,g.add(S)});let u=[-.15,.15].map(m=>{let p=new le(a(.05),r);p.position.set(m,.08,.3),g.add(p);let S=new le(a(.016),new Ct({color:16777215}));return S.position.set(.015,.02,.045),p.add(S),p});return[-.2,.2].forEach(m=>{let p=new le(a(.06),o);p.scale.set(1.2,.7,.4),p.position.set(m,-.04,.3),g.add(p)}),t.scale.setScalar(1.02),{g:t,body:e,neck:f,head:g,eyes:u,legs:c,tail:h,torso:l,baseY:0}}function $i(t){let e=new xe,n=new xe;e.add(n);let i=new le(new Zt(.38,.62,1.35,12),Xt(t.robe));if(i.position.y=.68,n.add(i),t.belt){let a=new le(new Zt(.47,.49,.16,12),Xt(t.belt));a.position.y=.85,n.add(a)}let r=new xe;r.position.y=1.62,n.add(r),r.add(new le(new It(.36,16,12),Xt(t.skin||15845797)));let s=[-.12,.12].map(a=>{let l=new le(new It(.045,8,6),new Ct({color:2759188}));return l.position.set(a,.05,.32),r.add(l),l});if([-.2,.2].forEach(a=>{let l=new le(new It(.06,8,6),new Ct({color:15966368,transparent:!0,opacity:.7}));l.scale.set(1.2,.6,.3),l.position.set(a,-.06,.3),r.add(l)}),t.angry&&[-1,1].forEach(a=>{let l=new le(new Ei(.14,.03,.03),new Ct({color:2759188}));l.position.set(a*.12,.16,.33),l.rotation.z=a*.4,r.add(l)}),t.hair){let a=new le(new It(.37,16,12,0,Math.PI*2,0,Math.PI/2.1),Xt(t.hair));a.position.y=.03,a.rotation.x=-.25,r.add(a)}if(t.bun){let a=new le(new It(.17,10,8),Xt(t.hair));a.position.set(0,.3,-.18),r.add(a)}if(t.beard){let a=new le(new Tn(.2,.42,10),Xt(16053492));a.position.set(0,-.36,.22),a.rotation.x=Math.PI,r.add(a)}if(t.hat){let a=new le(new Zt(.18,.3,.5,10),Xt(t.hat));a.position.set(0,.44,-.04),r.add(a)}if(t.flower){let a=new xe;a.position.set(.25,.22,.14),r.add(a);for(let l=0;l<5;l++){let c=new le(new It(.06,6,5),Xt(t.flower));c.position.set(Math.cos(l*1.257)*.07,Math.sin(l*1.257)*.07,0),a.add(c)}}let o=[-1,1].map(a=>{let l=new xe;l.position.set(a*.42,1.2,0),n.add(l);let c=new le(new Zt(.09,.11,.6,8),Xt(t.robe));c.position.y=-.28,l.add(c);let h=new le(new It(.1,8,6),Xt(t.skin||15845797));return h.position.y=-.6,l.add(h),l.rotation.z=a*.25,l});return e.scale.setScalar(t.scale||1.15),{g:e,body:n,head:r,eyes:s,arms:o,legs:[],baseY:0}}function p_(t,e,n,i=0){let r=n?11:0;t.legs.forEach((o,a)=>{o.rotation.x=n?Math.sin(e*r+(a%2?Math.PI:0)+(a>1?Math.PI:0))*.6:o.rotation.x*.8}),t.body.position.y=n?Math.abs(Math.sin(e*r))*.06:Math.sin(e*2+i)*.015,t.tail&&(t.tail.rotation.z=Math.sin(e*3+i)*.4),t.neck&&(t.neck.rotation.z=Math.sin(e*1.3+i)*.04);let s=(e+i*1.7)%3.6<.12;t.eyes.forEach(o=>{o.scale.y=s?.15:1}),t.arms&&t.arms.forEach((o,a)=>{o.rotation.x=Math.sin(e*1.5+a+i)*.08})}var S2={robe:3100554,belt:15320170,hair:15262942,bun:!0,flower:14885931,scale:1.05},E2=()=>$i(S2);function Mu(t){if(t==="ganjuu")return M2();if(t==="shizu")return E2();if(t==="chinen")return d_();if(f_[t])return x2(f_[t]);throw new Error("\u77E5\u3089\u306A\u3044\u30AD\u30E3\u30E9: "+t)}function m_({scene:t,M:e,box:n,cyl:i,ball:r,roofShape:s,house:o}){let a=new xe;a.position.set(300,0,0),t.add(a),a.visible=!1;let l={},c={},h=[],f=(E,y,M,I)=>{let D=new xe;return a.add(D),D.visible=!1,n(D,90,.2,90,M,0,-.11,0),l[E]={g:D,sky:new Fe(y),cam:I},D},d=(E,y,M,I,D,G=0,N=1.1,B=2759188)=>{let V=$i({robe:I,belt:16774365,hair:B,scale:N});return V.g.position.set(y,0,M),V.g.rotation.y=G,E.add(V.g),h.push({h:V,act:D,i:h.length}),V},g=(E,y,M,I,D)=>{let G=document.createElement("canvas");G.width=512,G.height=Math.round(512*M/y);let N=G.getContext("2d");N.fillStyle=I,N.beginPath(),N.roundRect?N.roundRect(6,6,500,G.height-12,60):N.rect(6,6,500,G.height-12),N.fill(),N.fillStyle=D;let B=G.height*.5;for(N.font=`900 ${B}px sans-serif`;N.measureText(E).width>440;)N.font=`900 ${B-=4}px sans-serif`;N.textAlign="center",N.textBaseline="middle",N.fillText(E,256,G.height/2+4);let V=new ls(G);return V.colorSpace=Et,V},_=(E,y,M,I,D,G)=>{let N=new uu(new ka({map:g(M,4.4,1.3,"#ffffff","#3a2a00"),depthTest:!1}));N.scale.set(4,1.18,1),N.position.set(I,D,G),N.renderOrder=9,y.add(N),c[E]=N},x=(E,y,M,I,D,G)=>{for(let N=0;N<4;N++)n(E,D/4-.08,1,.06,G,y-D/2+D/8+N*D/4,M,I)},v=(E,y,M,I,D=16765578)=>{let G=new le(new It(.3,12,10),new Ct({color:D}));G.scale.y=1.35,G.position.set(y,M,I),E.add(G)},u=(E,y,M,I)=>{for(let D=0;D<5;D++)r(E,.17,15218767,y+Math.cos(D*1.256)*.2,M+Math.sin(D*1.256)*.2,I);r(E,.11,16767050,y,M,I+.14)},m=(E,y,M,I)=>{let D=new xe;D.position.set(y,M,I),E.add(D),r(D,.42,14185530,0,.3,0),r(D,.36,14185530,0,.85,.1);for(let G of[-.14,.14])r(D,.07,16774365,G,.94,.42);n(D,.34,.08,.06,7023124,0,.72,.43);for(let G=0;G<7;G++)r(D,.13,9059615,Math.cos(G*.52)*.38,.85+Math.sin(G*.52)*.38,-.04)},p=E=>{n(E,7,3,2.6,15918792,0,1.5,-2.6),s(E,9.2,1.6,4.6,12865582,0,3.75,-2.6),n(E,4.4,2,.08,5913124,0,1.1,-1.28);for(let y=0;y<12;y++)n(E,.9,.5+y%3*.08,.8,y%2?10853516:12235424,(y<6?-8:3.6)+y%6*.9,.3,-1.6)},S=E=>{n(E,7.4,3.2,2.4,9067064,0,1.6,-2.6),s(E,9.4,1.3,4.2,4014930,0,3.75,-2.6),n(E,4.6,2.1,.08,3876376,0,1.15,-1.38);for(let y of[-3.2,-2.9,-2.6,2.6,2.9,3.2])n(E,.09,2.2,.08,14268554,y,1.2,-1.34)};{let E=f("kyo-thanks",15907210,10259834,[[0,2,0],[.1,.28,1],3.5,4.2]);S(E),x(E,0,2.3,-1.2,4.4,2572398),n(E,3.4,.8,1,7029286,.6,.4,0);for(let y=0;y<9;y++)r(E,.17,[16164288,10473594,16774365][y%3],-.7+y%5*.6,.96,y<5?.2:-.2);d(E,.8,-.8,6966419,"bow"),d(E,-2.2,.9,2792847,"idle",.9,.95),v(E,-3.1,2.4,-.9),v(E,3.1,2.4,-.9),_("kyo-thanks",E,"\u304A\u304A\u304D\u306B",.5,3.45,.6)}{let E=f("oki-thanks",9426670,15260078,[[0,2,0],[-.1,.28,1],3.5,4.2]);p(E),n(E,3.4,.8,1,12618314,.6,.4,0);for(let y=0;y<10;y++)r(E,.2,13206063,-.7+y%5*.6,.98,y<5?.2:-.22);for(let y=0;y<6;y++)r(E,.26,15899438,-2.6+y%3*.34,.24+Math.floor(y/3)*.36,.3);d(E,.8,-.8,2373214,"bow",0,1.1,15921129),d(E,-2,.9,15167313,"idle",.9,.95),u(E,-3,2.1,-1.2),u(E,3,1.6,-1.2),_("oki-thanks",E,"\u306B\u3075\u3047\u30FC\u3067\u30FC\u3073\u308B",.5,3.45,.6)}{let E=f("kyo-welcome",14262448,10259834,[[0,2.1,0],[-.35,.3,1],3.6,4.2]);S(E),x(E,0,2.3,-1.2,3,11024939);for(let y of[-2.2,2.2])v(E,y,2.2,-.9,16757850);i(E,.18,.24,2.4,5913124,4,1.2,0,7);for(let y=0;y<14;y++)r(E,.55,y%2?14238511:15764014,4+Math.cos(y*2.4)*1.1,2.6+y%4*.34,Math.sin(y*2.4)*.8);d(E,.2,-.5,12073579,"wave");for(let y=0;y<6;y++)n(E,1.1,.05,.7,12168600,y%2?.2:-.2,.03,.6+y*.8);_("kyo-welcome",E,"\u304A\u3044\u3067\u3084\u3059",.2,3.45,.6)}{let E=f("oki-welcome",8375272,15260078,[[0,2.1,0],[.35,.3,1],3.6,4.2]);p(E);for(let y of[-2.4,2.4])n(E,1,1.3,1,12235424,y,.65,.2),m(E,y,1.3,.2);for(let y=0;y<9;y++){let M=(y<5?-4.6:3.6)+y%4*.4;r(E,.5,3112266,M,.6+y%3*.4,-.6),u(E,M,.8+y%3*.5,0)}d(E,0,-.3,15311419,"wave"),_("oki-welcome",E,"\u3081\u3093\u305D\u30FC\u308C",0,3.45,.6)}{let E=f("c0q",12574960,14275264,[[0,2.2,-1],[.3,.34,1],3.6,6]);n(E,14,1.3,.5,16051932,0,.65,1.6),n(E,14.2,.25,.9,4014930,0,1.4,1.6);for(let y of[-1.5,1.5])i(E,.22,.22,2.4,5913124,y,1.2,2,8);s(E,5,1.1,2.4,4014930,0,2.95,2),n(E,9,2.4,3,16051932,0,1.2,-4);for(let y=-4;y<=4;y++)i(E,.13,.13,2.4,5913124,y*1.05,1.2,-2.4,8);s(E,13,2.8,6.4,4866104,0,3.8,-4);for(let y of[-7,-5.6,5.6,7]){i(E,.16,.22,2,5913124,y,1,-.6,6);for(let M=0;M<3;M++)r(E,.8-M*.18,3107654,y+(M%2?.4:-.2),2+M*.6,-.6)}}{let E=f("c0a",9426670,15260078,[[0,2.4,-1],[-.3,.34,1],3.6,5.6]);for(let y=-7;y<=7;y++)n(E,1,.7+y%2*.1,1,y%2?10853516:12235424,y,.36,1.8);for(let y=0;y<4;y++)n(E,3-y*.2,.2,.6,14272928,0,.1+y*.2,.6-y*.5);n(E,9,2.6,3,12597547,0,2,-3.4),n(E,9.4,.7,3.4,12235424,0,.35,-3.4);for(let y=-4;y<=4;y++)i(E,.14,.14,2.6,9314070,y*1.05,2,-1.8,8);s(E,12.4,1.2,6,13649964,0,3.9,-3.4),n(E,6.4,1,2.4,12597547,0,4.6,-3.4),s(E,9,1.8,4.6,13649964,0,5.9,-3.4),n(E,2.6,.16,1.2,14263584,0,3.4,-1.3);for(let y of[-2.4,2.4])i(E,.16,.16,2.6,14263584,y,1.9,-.9,8),r(E,.3,4168277,y,3.3,-.9)}{let E=f("c1q",12574960,7311202,[[0,.5,-1],[0,1.15,1],8,8.6]);n(E,10,.1,13,12168600,0,.04,0);for(let M=-4;M<=4;M+=1.6)for(let I=-5;I<=5;I+=1.7)n(E,1,.55,1.1,(M+I)%2>0?14205856:15261124,M,.35,I),s(E,1.3,.4,1.4,4014930,M,.82,I);n(E,.8,.12,13,5217220,4.9,.08,0);let y=(M,I,D,G)=>{let N=new le(new Tn(D,G,8),e((M+I)%2>0?4156234:5209429));N.position.set(M,G/2,I),E.add(N)};for(let M=-3;M<=3;M++)y(M*2.4,-8.6-M%2*.6,2.3,3.6+(M%2?.8:0));for(let M=-3;M<=2;M++)y(-7.6,M*2.4,2,3),y(7.6,M*2.4,2,3)}{let E=f("c1a",10476784,2793412,[[0,.4,0],[0,1.15,1],8,8]),y=(I,D,G,N,B)=>i(E,G,G,.3,N,I,B,D,14);[[0,0,3],[1.6,-2.6,2.4],[2.6,-4.6,1.6],[-.8,2.6,2.2],[-1.6,4.6,1.3]].forEach(([I,D,G])=>{y(I,D,G+.4,15916968,.05),y(I,D,G-.2,6137178,.2)});for(let I=0;I<9;I++){let D=-1.6+I%3*1.4,G=-2+Math.floor(I/3)*1.8;n(E,.7,.4,.7,15918792,D,.55,G),s(E,1,.4,1,12865582,D,.95,G)}let M=[];for(let I=0;I<40;I++){let D=I*2.4,G=5.2+I%5;M.push(n(E,.8,.06,.14,14677759,Math.cos(D)*G,.1,Math.sin(D)*G))}for(let[I,D]of[[-5,-2],[5.2,2],[4.4,-1]]){n(E,1.2,.35,.5,9067059,I,.25,D);let G=new le(new Tn(.5,1.2,3),e(16777215));G.position.set(I,1,D),E.add(G)}l.c1a.tick=I=>M.forEach((D,G)=>{D.scale.x=.6+.5*Math.abs(Math.sin(I*1.5+G))})}{let E=f("c2q",2500442,6969944,[[0,3.6,0],[.35,.18,1],4.8,4.4]);n(E,2.6,.35,2.6,7029286,0,1.4,0);for(let y of[-1.6,1.6]){let M=new le(new Jn(.75,.13,8,20),e(3876376));M.rotation.y=Math.PI/2,M.position.set(y,.88,0),E.add(M)}n(E,2.6,2.4,2.4,9314095,0,2.8,0),n(E,2.7,.2,2.5,14263584,0,4.05,0),s(E,4,1.2,3.8,2899563,0,5.3,0),i(E,.07,.09,3,9067059,0,7.2,0,6),r(E,.24,16767050,0,8.7,0);for(let y=0;y<4;y++)for(let M=0;M<=y;M++)v(E,(M-y/2)*.55,4.5-y*.68,1.45);for(let y of[-4.4,4.4]){o(E,y*1.25,-2,10120005,4014930);for(let M=0;M<3;M++)v(E,y,2.2,-1+M*1.3,16751194)}for(let y=0;y<10;y++)d(E,-3.6+y*.8,2.4+y%3*.5,[2572398,12073579,2792847,6966419,15311419][y%5],"idle",Math.PI,.8)}{let E=f("c2a",9426670,14272928,[[0,2.8,0],[.15,.42,1],4.4,5.6]),y=i(E,.55,.55,18,14203242,0,.75,0,12);y.rotation.z=Math.PI/2;for(let M=-8;M<=8;M++){let I=new le(new Jn(.57,.07,6,16),e(12096330));I.rotation.y=Math.PI/2+.35,I.position.set(M,.75,0),E.add(I)}for(let M=0;M<14;M++)d(E,-5.2+M*.8,M%2?1.1:-1.1,[2373214,12073515,16774365,2792847][M%4],"pull",M%2?Math.PI:0,.8);for(let[M,I]of[[-3.8,"#b83a2b"],[0,"#24365e"],[3.8,"#2f6b4f"]]){i(E,.09,.09,5.4,3876376,M,2.7,-2.4,6),i(E,.7,.45,.8,16774365,M,5.6,-2.4,10),i(E,.8,.8,.16,14263584,M,6.1,-2.4,10),r(E,.32,15218767,M,6.5,-2.4);let D=new le(new Lr(1,2.2),new Ct({color:I,side:vn}));D.position.set(M,3.8,-2.3),E.add(D),d(E,M,-2.1,2373214,"idle",0,.85)}}let A=Mu("sarabanji");A.g.scale.setScalar(1.3),a.add(A.g);let b={"kyo-thanks":[2.8,1,-.5],"oki-thanks":[2.8,1,-.5],"kyo-welcome":[-2.6,1.4,.5],"oki-welcome":[-1.4,1.6,.3],c0q:[-3.6,3,.4],c0a:[3.6,3,-.4]},C=null;return{root:a,show(E,y){let M=E!==C;return C=E&&l[E]?E:null,a.visible=!!C,Object.entries(l).forEach(([I,D])=>{D.g.visible=I===C}),Object.entries(c).forEach(([I,D])=>{D.visible=I===C&&!!y}),A.g.visible=!!b[C],b[C]&&(A.g.position.set(b[C][0],0,b[C][1]),A.g.rotation.y=b[C][2]),M},view(){let E=l[C];if(!E)return null;let[y,M,I,D]=E.cam;return{sky:E.sky,look:[y[0]+300,y[1],y[2]],dir:M,half:I,wide:D}},tick(E,y){C&&(y&&(E=0),h.forEach(({h:M,act:I,i:D})=>{if(I==="bow"){let G=Math.max(0,Math.sin(E*2.2));M.body&&(M.body.rotation.x=G*.45)}else I==="wave"?M.arms[1].rotation.z=2.4+Math.sin(E*7)*.35:I==="pull"?(M.arms.forEach(G=>{G.rotation.x=-1.2}),M.g.position.y=Math.abs(Math.sin(E*4+D%2))*.16):M.g.position.y=Math.abs(Math.sin(E*2+D))*.06}),l[C].tick?.(E))}}}var xp=new Map,Fn=t=>(xp.has(t)||xp.set(t,new hi({color:t})),xp.get(t)),Ze=(t,e,n,i,r,s=0,o=0,a=0)=>{let l=new le(new Ei(e,n,i),Fn(r));return l.position.set(s,o,a),t.add(l),l},On=(t,e,n,i,r,s=0,o=0,a=0,l=12)=>{let c=new le(new Zt(e,n,i,l),Fn(r));return c.position.set(s,o,a),t.add(c),c},kn=(t,e,n,i=0,r=0,s=0,o=1)=>{let a=new le(new cs(e,o),Fn(n));return a.position.set(i,r,s),t.add(a),a},Su=(t,e,n,i,r,s,o,a)=>{let l=new le(new Tn(Math.SQRT1_2,1,4),Fn(r));l.rotation.y=Math.PI/4;let c=new xe;return c.add(l),c.scale.set(e,n,i),c.position.set(s,o,a),t.add(c),c},g_=7,Rt=()=>(g_=g_*16807%2147483647)/2147483647;function w2(t){let e=document.createElement("canvas");e.width=256,e.height=192;let n=e.getContext("2d"),i={nami:"#14486b",hana:"#8e1f2f",tori:"#1f5a4a"}[t];if(n.fillStyle=i,n.fillRect(0,0,256,192),n.strokeStyle="#e9c46a",n.lineWidth=10,n.strokeRect(8,8,240,176),n.lineWidth=5,t==="nami")for(let s=0;s<4;s++)for(let o=0;o<6;o++)for(let a of[24,13])n.strokeStyle=a>20?"#bfe6f2":"#6cc0d8",n.beginPath(),n.arc(o*48+s%2*24,60+s*36,a,Math.PI,0),n.stroke();t==="hana"&&[[70,70],[180,120],[185,50],[70,142]].forEach(([s,o])=>{for(let a=0;a<5;a++)n.fillStyle="#ff8a9a",n.beginPath(),n.ellipse(s+Math.cos(a*1.256)*17,o+Math.sin(a*1.256)*17,17,13,a*1.256,0,7),n.fill();n.fillStyle="#ffd84a",n.beginPath(),n.arc(s,o,9,0,7),n.fill()}),t==="tori"&&[[80,70],[170,110],[90,140],[185,50]].forEach(([s,o])=>{n.strokeStyle="#fff4dd",n.lineWidth=8,n.beginPath(),n.moveTo(s-32,o-8),n.quadraticCurveTo(s-12,o-28,s,o),n.quadraticCurveTo(s+12,o-28,s+32,o-8),n.stroke()});let r=new ls(e);return r.colorSpace=Et,r}function T2(){let t=new xe,e=new xe;t.add(e);let n=[];[[-1.55,1.2],[1.55,1.2],[-1.55,-1.2],[1.55,-1.2]].forEach(([p,S])=>{let A=new xe;A.position.set(p,.95,S),t.add(A);let b=new le(new Jn(.82,.13,8,20),Fn(3876376));b.rotation.y=Math.PI/2,A.add(b);for(let C=0;C<4;C++)Ze(A,.08,1.6,.1,7029286).rotation.x=C*Math.PI/4;On(A,.18,.18,.3,14263584).rotation.z=Math.PI/2,n.push(A)});let i=new xe;e.add(i),Ze(i,2.8,.35,3.4,7029286,0,1.45,0);let r=[],s=[];[[-1.2,1.45],[1.2,1.45],[-1.2,-1.45],[1.2,-1.45]].forEach(([p,S])=>{r.push(Ze(e,.24,2.7,.24,12158290,p,2.95,S));let A=new xe;A.position.set(p,1.75,S),e.add(A);for(let b=0;b<4;b++){let C=new le(new Jn(.21,.05,6,14),Fn(15127194));C.rotation.x=Math.PI/2+(b%2?.25:-.25),C.position.y=b*.09,A.add(C)}s.push(A)});let o=new xe;e.add(o),Ze(o,3,.3,3.6,7029286,0,4.35,0);for(let p of[-1.7,1.7])Ze(o,3,.09,.09,12073515,0,4.95,p);for(let p of[-1.42,1.42])Ze(o,.09,.09,3.5,12073515,p,4.95,0);let a=new xe;e.add(a),[[-1.2,1.45],[1.2,1.45],[-1.2,-1.45],[1.2,-1.45]].forEach(([p,S])=>Ze(a,.16,1.5,.16,2759188,p,5.2,S));let l=new hi({color:2899563}),c=Su(a,4.2,1.5,4.8,2899563,0,6.7,0);c.children[0].material=l,Ze(a,3.2,.12,3.8,14263584,0,5.95,0);let h=[],f=new xe;e.add(f),[[0,3,1.76,0,2.6],[0,3,-1.76,Math.PI,2.6],[1.51,3,0,Math.PI/2,3.1],[-1.51,3,0,-Math.PI/2,3.1]].forEach(([p,S,A,b,C])=>{let E=new hi({color:16777215,side:vn});h.push(E);let y=new le(new Lr(C,2.1,8,1),E);y.position.set(p,S,A),y.rotation.y=b,f.add(y)});let d=[];for(let p=0;p<5;p++)for(let S of[1.98,-1.98]){let A=new le(new It(.17,10,8),new Ct({color:16766346}));A.scale.y=1.35,A.position.set(-1.2+p*.6,5.45,S),e.add(A),d.push(A)}let g=[-.7,.7].map((p,S)=>{let A=$i({robe:S?2899563:2054730,belt:16774365,hair:2759188,scale:.55});return A.g.position.set(p,4.5,1.25),o.add(A.g),A}),_=new xe;e.add(_),On(_,.07,.11,4.6,9067059,0,9.4,0,8);for(let p=0;p<4;p++)Ze(_,.7-p*.1,.1,.1,14263584,0,8.4+p*.7,0);let x={},v=new le(new Jn(.55,.14,8,24,Math.PI*1.35),Fn(16768890));v.rotation.z=Math.PI*.83,x.tsuki=v;let u=new xe;kn(u,.38,16747069,0,0,0,2);for(let p=0;p<8;p++){let S=Ze(u,.1,.32,.1,16767050,Math.cos(p*.785)*.6,Math.sin(p*.785)*.6,0);S.rotation.z=p*.785-Math.PI/2}x.taiyo=u;let m=new xe;for(let p=0;p<5;p++){let S=p*1.2566,A=new le(new Tn(.2,.55,4),Fn(16769658));A.position.set(-Math.sin(S)*.42,Math.cos(S)*.42,0),A.rotation.z=S,m.add(A)}return kn(m,.25,16769658),x.hoshi=m,Object.values(x).forEach(p=>{p.position.y=12.1,_.add(p)}),{g:t,sway:e,wheels:n,pillars:r,ropes:s,upper:o,roofG:a,roofMat:l,clothG:f,clothMats:h,pole:_,tops:x,lanterns:d,players:g,base:i}}function Mp(t,e,n,i,r,s=2.2){let o=new xe;o.position.set(e,0,n),t.add(o),Ze(o,2.8,s,2.8,i,0,s/2,0),Su(o,3.8,1.1,3.8,r,0,s+.55,0);let a=e<0?1.42:-1.42;return Ze(o,.05,.9,1.1,4861468,a,.46,-.4),Ze(o,.05,.5,.8,16769184,a,1.35,.7),o}function v_(t){let e=new Oa({canvas:t,antialias:!0,preserveDrawingBuffer:!1});e.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let n=new lu,i=new gn(42,1,.1,400);n.add(new mu(16773853,5917290,2.1));let r=new gu(16769712,1.6);r.position.set(6,14,8),n.add(r);let s=new xe;n.add(s),Ze(s,120,.1,160,9273194,0,-.06,20),Ze(s,8,.02,150,12168600,0,.01,20);for(let L of[-24,30,62])Ze(s,100,.03,7,12168600,0,.012,L);let o=[14205856,10120005,15261124,8016438];for(let L=-40;L<84;L+=4.2)if(![-24,30,62].some(q=>Math.abs(L-q)<5.5))for(let q of[-7,-11.5,7,11.5])q>0&&L>-2&&L<19||Mp(s,q,L,o[Math.floor(Rt()*4)],4014930,1.8+Rt());for(let L=0;L<16;L++){let q=-1.9+L*.25,Y=new le(new Tn(16,12+Rt()*7,7),Fn(L%2?5204826:4151890));Y.position.set(Math.sin(q)*70,3,-20-Math.cos(q)*55),s.add(Y)}for(let L of[6.6,10.8])for(let q=0;q<7;q++)Ze(s,.06,1,.05,14268554,-5.54,1.35,L+.42+q*.11);let a=Ze(s,7,.05,150,5217220,22,.03,20);Ze(s,9,.5,3,10120005,22,.3,30);let l=new xe;l.position.set(12,0,8),s.add(l),Ze(l,1.6,3.6,5.4,14243119,0,1.8,0);for(let L of[-1.8,1.8])Ze(l,.08,1.5,1.3,16774365,-.84,1.9,L);for(let L of[-2.75,-1.05,1.05,2.75])On(l,.16,.16,3.6,12071967,-.9,1.8,L,8);for(let L=0;L<3;L++)Ze(l,.5,.16,6.2-L*.3,12235424,-2+L*.45,.08+L*.12,0);for(let L of[-.55,.55])kn(l,.3,16774365,-1.1,2.3,L);Ze(l,1.7,1.8,2,3876376,0,.9,0),Su(l,4,1.4,7.4,4156245,0,4.3,0);let c=[];for(let L=-34;L<70;L+=5)for(let q of[-4.6,4.6]){if(Math.abs(L-30)<5||Math.abs(L+24)<5||L>3&&L<15)continue;On(s,.05,.05,2.2,3876376,q,1.1,L,6);let Y=new le(new It(.28,10,8),new Ct({color:L%10?16765578:16751194}));Y.scale.y=1.3,Y.position.set(q,2.35,L),s.add(Y),c.push(Y)}let h=new xe;n.add(h),h.visible=!1,Ze(h,60,.1,160,15260078,0,-.06,20),Ze(h,8,.02,150,14272928,0,.01,20);let f=Ze(h,60,.12,160,3520201,-42,.02,20);for(let L=-30;L<80;L+=5){Mp(h,-8,L,15918792,12865582,1.7);for(let q=0;q<4;q++)Ze(h,.8,.7+Rt()*.2,1.1,q%2?10853516:12235424,-4.9,.4,L-1.8+q*1.2);if(Math.floor(L/5)%2===0){let q=new xe;q.position.set(-4.9,1.1,L),h.add(q),kn(q,.34,14185530),kn(q,.28,14185530,.18,.34,0),kn(q,.07,16774365,.42,.42,.1),kn(q,.07,16774365,.42,.42,-.1)}}let d={},g=L=>{let q=new xe;return h.add(q),d[L]=q,q.visible=!1,q},_=[];{let L=g("umi");for(let q=0;q<26;q++){let Y=new xe;Y.scale.setScalar(1.7),kn(Y,.35,[16757053,16740241,16770140][q%3]).scale.set(1.5,.8,.5);let se=new le(new Tn(.22,.35,4),Fn(16747069));se.rotation.z=-Math.PI/2,se.position.x=-.6,Y.add(se),Y.position.set(-13-Rt()*8,.5,-12+Rt()*55),L.add(Y),_.push(Y)}for(let q=0;q<24;q++)On(L,.08,.22,.5+Rt(),16744302,-12.5-Rt()*10,.3,-10+Rt()*50,6)}let x=[];{let L=g("matsuri");for(let q=0;q<5;q++){let Y=q%2?-4:5.2,se=-2+q*5;On(L,.07,.07,5,3876376,Y,3,se,6),On(L,.55,.4,1,16774365,Y,5.9,se,8),On(L,.62,.62,.14,12073515,Y,6.45,se,8),kn(L,.35,16767050,Y,6.9,se),Ze(L,.9,1.9,.06,q%2?2899563:12073515,Y,4.2,se+.1);let ue=$i({robe:2899563,belt:16767050,hair:2759188,scale:.8});ue.g.position.set(Y,0,se),L.add(ue.g),x.push(ue)}}{let L=g("kotoba");for(let q=0;q<3;q++)for(let Y of[-1,1]){let se=$i({robe:[15167313,2792847,15320170][q],hair:Y>0?2759188:15262942,scale:.8});se.g.position.set(-3.4+Y*.55,0,3+q*4.5),se.g.rotation.y=-Y*Math.PI/2,L.add(se.g),x.push(se),kn(L,.24,16777215,-3.4+Y*.25,2.1+(Y>0?.25:0),3+q*4.5)}}{let L=g("mori");for(let q=0;q<34;q++){let Y=q%2?-10.4-Rt():5.6+Rt(),se=-20+q*2.4;On(L,.15,.22,1.4,8016438,Y,.7,se,6),kn(L,.9+Rt()*.5,q%3?4168277:3112266,Y,2.1,se)}Ze(L,1.4,.06,90,7327976,-5.8,.06,15)}{let L=g("yui");for(let q=0;q<10;q++){let Y=$i({robe:[15167313,2792847,15320170,9067176,4880578][q%5],hair:q%3?2759188:15262942,scale:.75+q%3*.08});Y.g.position.set(3.4+q%2*.5,0,-4+q*2.2),Y.g.rotation.y=-1.2,L.add(Y.g),x.push(Y)}}let v=[];{let L=g("heiwa");for(let q=0;q<14;q++){let Y=new xe;Y.scale.setScalar(.55),kn(Y,.28,16777215).scale.set(.8,.7,1.5);let se=[-1,1].map(ue=>Ze(Y,.9,.05,.4,16777215,ue*.5,.05,0));Y.userData={w:se,p:Rt()*6,x:-6+Rt()*12,y:5+Rt()*7,z:-6+Rt()*36},L.add(Y),v.push(Y)}}let u=T2();n.add(u.g);let m=new xe;n.add(m);let p=Mu("sarabanji");p.g.scale.setScalar(1.55),m.add(p.g);let S=new le(new Zt(.25,.28,.34,10,1,!0),new hi({color:2051724,side:vn}));S.position.set(0,.62,.02),S.scale.z=1.2,p.body.add(S);let A=[];for(let L=0;L<8;L++){let q=$i({robe:L%2?2051724:12073515,belt:16774365,hair:2759188,scale:.72});q.g.position.set(L%2?1.15:-1.15,0,4.2+Math.floor(L/2)*1.5),m.add(q.g),A.push(q)}let b=[-.85,.85].map(L=>{let q=On(m,.07,.07,6.4,15127194,L,.95,5.2,6);return q.rotation.x=Math.PI/2,q}),C=[0,1,2].map(L=>{let q=new xe;for(let Y=0;Y<5;Y++){let se=On(q,.09,.09,4.2,9420618,-.4+Y*.2,0,0,6);se.rotation.x=Math.PI/2}return q.position.set([-1.7,1.7,0][L],.1,30+[0,0,1.4][L]),L===2&&(q.rotation.y=Math.PI/2),q.visible=!1,n.add(q),q}),E=new le(new fu(3.2,32),new Ct({color:9427199,transparent:!0,opacity:0}));E.rotation.x=-Math.PI/2,E.position.set(0,.22,30),n.add(E);let y=140,M=new du(new Lr(.2,.3),new Ct({side:vn}),y);n.add(M),M.visible=!1,M.frustumCulled=!1;let I=[],D=new Fe,G=new Wt;for(let L=0;L<y;L++)I.push({x:Rt()*14-7,y:Rt()*14,z:Rt()*10-3,s:1+Rt()*2,r:Rt()*6}),M.setColorAt(L,D.set([16767050,16735103,5951720,16777215,8048746][L%5]));let N=m_({scene:n,M:Fn,box:Ze,cyl:On,ball:kn,roofShape:Su,house:Mp}),B=new xe;n.add(B),B.visible=!1,Ze(B,70,.1,70,12159576,0,-.06,0);for(let L=-34;L<=34;L+=2.4)Ze(B,.08,.02,70,9660476,L,0,0);for(let L of[0,1]){let q=new xe;B.add(q),L?(q.rotation.y=Math.PI/2,q.position.x=-9):q.position.z=-9,Ze(q,70,40,.2,7227956,0,20,-.2);for(let Y=-12;Y<=12;Y++)Ze(q,.3,40,.2,4861468,Y*2.8,20,0);for(let Y of[4.6,11,17])Ze(q,70,.35,.3,4861468,0,Y,.05);for(let Y=-20;Y<20;Y++)Ze(q,1.2,3.4,.1,Y%2?12073515:16051932,Y*1.2+.6,2.4,.25);for(let Y=-9;Y<=9;Y++){let se=new le(new It(.42,12,10),new Ct({color:16766346}));se.scale.y=1.3,se.position.set(Y*1.9,10.1,.6),q.add(se)}}for(let L=0;L<6;L++){let q=On(B,.16,.16,4.4,12158290,-5.4+L%3*.36,.18+Math.floor(L/3)*.32,-1,8);q.rotation.x=Math.PI/2}for(let L=0;L<4;L++){let q=new le(new Jn(.5,.13,8,18),Fn(15127194));q.rotation.x=-Math.PI/2,q.position.set(2+L%2*.25,.14+L*.2,-4.6),B.add(q)}let V=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,k={mode:"title",z:0,tz:0,yaw:0,tyaw:0,spot:null,view:null,say:!1,jolt:0,party:0,t:0,parts:{pillars:4,ropes:4,roof:1,cloth:1,top:1},deco:{},mirai:[]},J={},H=new O(14,8,18),j=new O(0,5,2),ee=new O,ce=new O,Z=1;function K(L,q,Y,se){let ue=Math.tan(e_.degToRad(i.fov/2)),Qe=Math.max(Y/ue,se/(ue*Z));ce.set(...L),ee.set(...q).normalize().multiplyScalar(Qe).add(ce)}function me(){let L=k.z;if(k.mode==="title"||k.mode==="party")K([0,5.4,L+2],[Math.sin(k.t*.15)*.35+.7,.22,1],12.5,5.6);else if(k.mode==="town"){let q={yasaka:[[12,2.4,8],[-1,.4,.35],4.6,4.6],kamo:[[18,1,30],[-.6,.8,1],7,8],machiya:[[-7,1.4,8.4],[1,.42,.3],3.2,3.2],kado:[[0,3,30],[.5,.7,1],9,8]}[k.spot];q?K(...q):K([2,0,24],[.35,1.7,1],20,15)}else k.mode==="build"?K([0,3.6,L],[.75,.35,1],4.6,3.4):k.mode==="deco"?K([0,7.1,L],[Math.sin(k.t*.4)*.5+.5,.1,1],7.6,3.4):k.mode==="pull"?K([0,4.6,L+3],[1,.3,.85],6.4,6.2):k.mode==="turn"?K([0,3,30],[.35,.95,1],6.6,5.2):k.mode==="mirai"&&K([-1.2,4.6,L+3],[.8,.5,1],8,6.2)}function Se(){let L=k.parts;u.pillars.forEach((w,F)=>{w.visible=F<L.pillars}),u.ropes.forEach((w,F)=>{let Q=F<L.ropes?1:L.ropeNow&&F===L.ropes?L.ropeNow:0;w.visible=Q>0,w.children.forEach((te,re)=>{te.visible=re<Math.ceil(Q*4)})}),u.upper.visible=L.pillars===4&&L.ropes===4,u.roofG.visible=u.clothG.visible=u.pole.visible=!!L.roof,u.lanterns.forEach(w=>{w.visible=!!L.roof});let q=k.deco,Y=q.roofColor??2899563;u.roofMat.color.set(Y);let se=q.cloth||"nami";J[se]||=w2(se),u.clothMats.forEach(w=>{w.map!==J[se]&&(w.map=J[se],w.needsUpdate=!0)}),Object.entries(u.tops).forEach(([w,F])=>{F.visible=w===(q.top||"tsuki")});let ue=k.mode==="mirai";h.visible=ue,s.visible=!ue,Object.entries(d).forEach(([w,F])=>{F.visible=k.mirai.includes(w)}),m.visible=!["build","town","deco"].includes(k.mode),C.forEach((w,F)=>{w.visible=k.mode==="turn"&&F<(k.bamboo||0)}),E.material.opacity=k.mode==="turn"?(k.water||0)*.6:0,n.background=new Fe(ue?9426670:15902840),n.fog=new Mo(n.background,55,130),u.g.visible=m.visible||k.mode!=="town",k.mode==="town"&&(u.g.visible=k.spot==="kado");let Qe=N.show(k.mode==="town"?k.view:null,k.say),Te=N.view();Te&&(s.visible=h.visible=u.g.visible=m.visible=!1,n.background=Te.sky,n.fog=new Mo(Te.sky,55,130)),Qe&&(k.cut=!0);let R=k.mode==="build"||k.mode==="deco";B.visible=R,R&&(s.visible=!1,n.background=new Fe(5913130),n.fog=new Mo(n.background,60,140))}function Me(){let L=t.clientWidth,q=t.clientHeight;!L||!q||(e.setSize(L,q,!1),Z=L/q,i.aspect=Z,i.updateProjectionMatrix())}let Ne=new ResizeObserver(Me);Ne.observe(t),Me();let De=0,Ae=performance.now();function je(L){if(De=requestAnimationFrame(je),document.hidden||!t.clientWidth){Ae=L;return}let q=Math.min(.05,(L-Ae)/1e3);Ae=L,k.t+=q;let Y=k.t,se=1-Math.exp(-q*3.2),ue=(k.tz-k.z)*(1-Math.exp(-q*2.4));k.z+=ue,k.yaw+=(k.tyaw-k.yaw)*se;let Qe=Math.abs(ue)>.006;u.g.position.z=k.mode==="town"?30:k.z,u.g.rotation.y=k.yaw,u.wheels.forEach(R=>{R.rotation.x+=ue/.95}),k.jolt*=Math.exp(-q*2),u.sway.rotation.z=V?0:Math.sin(Y*6)*.025*(k.jolt+(Qe?.35:0)),u.clothMats.forEach((R,w)=>{let F=u.clothG.children[w];F.rotation.x=V?0:Math.sin(Y*1.8+w)*.025}),u.lanterns.forEach((R,w)=>{R.position.x=-1.2+Math.floor(w/2)*.6+(V?0:Math.sin(Y*2+w)*.03)}),u.players.forEach((R,w)=>{R.arms.forEach((F,Q)=>{F.rotation.x=-.9+Math.sin(Y*8+w*2+Q)*.4})}),m.position.z=k.mode==="turn"?30:k.z,m.rotation.y=k.yaw,A.forEach((R,w)=>{R.g.position.y=Qe?Math.abs(Math.sin(Y*9+w))*.18:Math.sin(Y*2+w)*.02,R.body.rotation.x=-k.jolt*.25,R.arms.forEach(F=>{F.rotation.x=-1.1})}),p_(p,Y,Qe),k.mode==="title"||k.mode==="party"?(p.g.position.set(3.4,0,3.6),p.g.rotation.y=.5):(p.g.position.set(k.mode==="mirai"?2.6:2.9,0,6),p.g.rotation.y=.3),k.party>0&&(p.g.position.y=Math.abs(Math.sin(Y*6))*.5),x.forEach((R,w)=>{R.g.position.y=Math.abs(Math.sin(Y*4+w))*.15,R.arms.forEach((F,Q)=>{F.rotation.x=-2+Math.sin(Y*4+w+Q)*.5})}),_.forEach((R,w)=>{R.position.y=.4+Math.max(0,Math.sin(Y*2+w))*1.3,R.rotation.z=Math.cos(Y*2+w)*.5}),v.forEach(R=>{let w=R.userData;R.position.set(w.x+Math.sin(Y*.5+w.p)*2,w.y+Math.sin(Y+w.p)*.5,w.z+Math.cos(Y*.5+w.p)*2),w.w.forEach((F,Q)=>{F.rotation.z=(Q?-1:1)*Math.sin(Y*9+w.p)*.6})}),a.material=Fn(5217220),f.position.y=.02+Math.sin(Y)*.02,M.visible=k.party>0,k.party>0&&(k.party-=q,I.forEach((R,w)=>{R.y-=q*R.s*(V?.3:1),R.y<0&&(R.y+=14),G.position.set(R.x+Math.sin(Y+R.r)*.3,R.y,k.z+R.z+2),G.rotation.set(Y*R.s+R.r,R.r,Y),G.updateMatrix(),M.setMatrixAt(w,G.matrix)}),M.instanceMatrix.needsUpdate=!0),N.tick(Y,V);let Te=N.view();Te?K(Te.look,[Te.dir[0]+(V?0:Math.sin(Y*.5)*.12),Te.dir[1],Te.dir[2]],Te.half,Te.wide):me(),k.cut&&(k.cut=!1,H.copy(ee),j.copy(ce),Te&&!V&&H.lerp(j,-.18)),H.lerp(ee,se),j.lerp(ce,se),i.position.copy(H),i.lookAt(j),e.render(n,i)}return Se(),De=requestAnimationFrame(je),{set(L){let q=L.mode&&L.mode!==k.mode;Object.assign(k,L),L.tz!==void 0&&(q||L.snap)&&(k.z=L.tz),L.tyaw!==void 0&&(q||L.snap)&&(k.yaw=L.tyaw),Se()},jolt(){k.jolt=1},party(L=5){k.party=L},dispose(){cancelAnimationFrame(De),Ne.disconnect(),e.dispose()}}}var sn,wo,y_,Ep=!1,__=0,Zi=0,Eu="calm";function za(){let t=window.AudioContext||window.webkitAudioContext;t&&(sn||(sn=new t,wo=sn.createGain(),wo.gain.value=Ep?0:1,wo.connect(sn.destination)),sn.state==="suspended"&&sn.resume().catch(()=>{}),y_||(Zi=sn.currentTime+.1,y_=setInterval(C2,60)))}function fi(t,e,n,i="sine",r=.08,s){if(!sn)return;let o=sn.createOscillator(),a=sn.createGain();o.type=i,o.frequency.setValueAtTime(t,e),s&&o.frequency.exponentialRampToValueAtTime(s,e+n),a.gain.setValueAtTime(1e-4,e),a.gain.exponentialRampToValueAtTime(r,e+.01),a.gain.exponentialRampToValueAtTime(1e-4,e+n),o.connect(a),a.connect(wo),o.start(e),o.stop(e+n+.02)}var Sp=(t,e,n)=>{fi(e?1760:1320,t,.22,"triangle",n),fi(e?2637:1975,t,.12,"sine",n*.5)},b2=[587,0,659,784,0,880,784,659,587,0,523,587,0,0,440,0],A2=[523,659,698,784,988,1047,988,784,698,0,659,523,0,659,784,0];function C2(){if(sn)for(Zi<sn.currentTime&&(Zi=sn.currentTime+.05);Zi<sn.currentTime+.25;){let t=__%16;Eu==="festival"?([0,3,4,8,11,12,14].includes(t)&&Sp(Zi,t%4!==0,.028),t%4===0&&fi(110,Zi,.18,"sine",.14,60)):t%8===0&&Sp(Zi,!1,.012);let e=(Eu==="oki"?A2:b2)[t];e&&fi(e,Zi,.28,"sine",.026),__++,Zi+=Eu==="festival"?.2:.3}}var wp=t=>{Eu=t},x_=t=>{Ep=t,wo&&(wo.gain.value=t?0:1)};function Tt(t){if(!sn||Ep)return;let e=sn.currentTime;if(t==="tap"&&fi(520,e,.08,"triangle",.09),t==="good"&&[660,880,1175].forEach((n,i)=>fi(n,e+i*.07,.18,"triangle",.1)),t==="miss"&&fi(260,e,.2,"sine",.08,200),t==="wood"&&fi(200,e,.12,"square",.07,120),t==="water")for(let n=0;n<5;n++)fi(700+Math.random()*700,e+n*.03,.07,"sine",.04,300);t==="pull"&&(fi(150,e,.4,"sawtooth",.06,90),Sp(e,!0,.06)),t==="clear"&&[523,659,784,1047].forEach((n,i)=>fi(n,e+i*.12,.4,"triangle",.11))}var ds=[{id:"sora",name:"{\u7A7A|\u305D\u3089}\u306E {\u65C5|\u305F\u3073}"},{id:"town",name:"{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306E {\u753A|\u307E\u3061}"},{id:"build",name:"{\u5C71\u927E|\u3084\u307E\u307B\u3053}\u3092 \u304F\u3080"},{id:"deco",name:"\u304B\u3056\u308B"},{id:"pull",name:"\u3064\u306A\u3092 \u3072\u304F"},{id:"turn",name:"{\u8FBB\u56DE|\u3064\u3058\u307E\u308F}\u3057"},{id:"mirai",name:"\u307F\u3089\u3044{\u927E|\u307B\u3053}"}],Ba=[{id:"kyoto",name:"{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306F\u304B\u305B"},{id:"kumu",name:"\u304F\u307F{\u540D\u4EBA|\u3081\u3044\u3058\u3093}"},{id:"kazaru",name:"\u304B\u3056\u308A{\u540D\u4EBA|\u3081\u3044\u3058\u3093}"},{id:"iki",name:"\u3044\u304D{\u5408|\u3042}\u308F\u305B"},{id:"tsuji",name:"{\u8FBB\u56DE|\u3064\u3058\u307E\u308F}\u3057"},{id:"mirai",name:"\u307F\u3089\u3044\u3092 \u3048\u3089\u3093\u3060"}],Tp=[{id:"yasaka",name:"{\u516B\u5742|\u3084\u3055\u304B}{\u795E\u793E|\u3058\u3093\u3058\u3083}",text:"{\u7947\u5712\u796D|\u304E\u304A\u3093\u307E\u3064\u308A}\u306F \u3053\u306E {\u795E\u793E|\u3058\u3093\u3058\u3083}\u306E \u304A{\u796D|\u307E\u3064}\u308A\u3060\u3088\u3002"},{id:"kamo",name:"\u304B\u3082{\u5DDD|\u304C\u308F}",text:"{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306E {\u753A|\u307E\u3061}\u3092 {\u6D41|\u306A\u304C}\u308C\u308B {\u5DDD|\u304B\u308F}\u3002\u307E\u308F\u308A\u306E {\u4E09|\u307F\u3063}\u3064\u306E {\u65B9\u89D2|\u307B\u3046\u304C\u304F}\u306F {\u5C71|\u3084\u307E}\u3060\u3088\u3002"},{id:"machiya",name:"{\u753A\u5BB6|\u307E\u3061\u3084}",text:"{\u6614|\u3080\u304B\u3057}\u306A\u304C\u3089\u306E {\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306E {\u5BB6|\u3044\u3048}\u3002{\u4ECA|\u3044\u307E}\u3082 {\u5927\u5207|\u305F\u3044\u305B\u3064}\u306B \u3055\u308C\u3066 \u3044\u308B\u3088\u3002"},{id:"kado",name:"{\u56DB\u6761|\u3057\u3058\u3087\u3046}\u306E {\u4EA4\u5DEE\u70B9|\u3053\u3046\u3055\u3066\u3093}",text:"{\u5927|\u304A\u304A}\u304D\u306A {\u927E|\u307B\u3053}\u304C \u3053\u3053\u3067 \u307E\u304C\u308B\u3002\u3053\u308C\u304C {\u8FBB\u56DE|\u3064\u3058\u307E\u308F}\u3057\uFF01"}],bp=[{id:"thanks",kyo:"\u304A\u304A\u304D\u306B",oki:"\u306B\u3075\u3047\u30FC\u3067\u30FC\u3073\u308B",mean:"\u3042\u308A\u304C\u3068\u3046"},{id:"welcome",kyo:"\u304A\u3044\u3067\u3084\u3059",oki:"\u3081\u3093\u305D\u30FC\u308C",mean:"\u3044\u3089\u3063\u3057\u3083\u3044"}],Ha=[{q:"{\u9996\u91CC|\u3057\u3085\u308A}\u3082 {\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u3082\u3001{\u6614|\u3080\u304B\u3057}\u306E {\u90FD|\u307F\u3084\u3053}\u3002",a:!0,why:"{\u9996\u91CC|\u3057\u3085\u308A}\u306F \u308A\u3085\u3046\u304D\u3085\u3046{\u738B\u56FD|\u304A\u3046\u3053\u304F}\u306E {\u90FD|\u307F\u3084\u3053}\u3002{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306F 1000{\u5E74|\u306D\u3093}\u3088\u308A {\u9577|\u306A\u304C}\u304F {\u65E5\u672C|\u306B\u307B\u3093}\u306E {\u4E2D\u5FC3|\u3061\u3085\u3046\u3057\u3093}\u3060\u3063\u305F\u3088\u3002"},{q:"{\u753A|\u307E\u3061}\u306E \u307E\u308F\u308A\u306F \u3069\u3061\u3089\u3082 {\u6D77|\u3046\u307F}\u3002",a:!1,why:"\u3061\u304C\u3046\u3088\u3002{\u6C96\u7E04|\u304A\u304D\u306A\u308F}\u306F {\u6D77|\u3046\u307F}\u306B \u304B\u3053\u307E\u308C\u305F {\u5CF6|\u3057\u307E}\u3002{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306E {\u753A|\u307E\u3061}\u306F {\u5C71|\u3084\u307E}\u306B \u304B\u3053\u307E\u308C\u3066 \u3044\u308B\u3088\u3002"},{q:"{\u753A|\u307E\u3061}\u306E \u307F\u3093\u306A\u3067 \u3055\u3055\u3048\u308B \u304A{\u796D|\u307E\u3064}\u308A\u304C \u3042\u308B\u3002",a:!0,why:"{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306B\u306F {\u5C71\u927E|\u3084\u307E\u307B\u3053}\u3002{\u90A3\u8987|\u306A\u306F}\u306E {\u5927|\u304A\u304A}\u3064\u306A{\u5F15|\u3072}\u304D\u306B\u306F {\u65D7\u982D|\u306F\u305F\u304C\u3057\u3089}\u304C \u3042\u308B\u3088\u3002"}],wu={roof:[{id:"ai",name:"\u3053\u3093{\u8272|\u3044\u308D}",c:2899563},{id:"aka",name:"\u3057\u3085{\u8272|\u3044\u308D}",c:12073515},{id:"midori",name:"\u307F\u3069\u308A",c:3107663},{id:"kin",name:"{\u91D1\u8272|\u304D\u3093\u3044\u308D}",c:14263584,gold:!0}],cloth:[{id:"nami",name:"\u306A\u307F",icon:"\u{1F30A}"},{id:"hana",name:"{\u82B1|\u306F\u306A}",icon:"\u{1F33A}"},{id:"tori",name:"{\u9CE5|\u3068\u308A}",icon:"\u{1F54A}\uFE0F"}],top:[{id:"tsuki",name:"{\u6708|\u3064\u304D}",icon:"\u{1F319}"},{id:"taiyo",name:"{\u592A\u967D|\u305F\u3044\u3088\u3046}",icon:"\u2600\uFE0F"},{id:"hoshi",name:"{\u661F|\u307B\u3057}",icon:"\u2B50"}]},Tu=[{id:"umi",name:"\u304D\u308C\u3044\u306A {\u6D77|\u3046\u307F}",icon:"\u{1F420}",act:"\u306F\u307E\u3079\u3067 \u3054\u307F\u3092 1\u3064 \u3072\u308D\u3046"},{id:"kotoba",name:"\u3057\u307E\u304F\u3068\u3045\u3070",icon:"\u{1F4AC}",act:"\u304A\u3046\u3061\u306E {\u4EBA|\u3072\u3068}\u306B \u3053\u3068\u3070\u3092 1\u3064 {\u805E|\u304D}\u304F"},{id:"matsuri",name:"{\u796D|\u307E\u3064}\u308A",icon:"\u{1F941}",act:"{\u5730|\u3061}\u3044\u304D\u306E {\u796D|\u307E\u3064}\u308A\u3092 {\u898B|\u307F}\u306B {\u884C|\u3044}\u304F"},{id:"mori",name:"{\u68EE|\u3082\u308A}\u3068 {\u6C34|\u307F\u305A}",icon:"\u{1F333}",act:"{\u6C34|\u307F\u305A}\u3092 {\u51FA|\u3060}\u3057\u3063\u3071\u306A\u3057\u306B \u3057\u306A\u3044"},{id:"yui",name:"\u3086\u3044\u307E\u30FC\u308B",icon:"\u{1F91D}",act:"\u3053\u307E\u3063\u3066 \u3044\u308B {\u4EBA|\u3072\u3068}\u306B {\u58F0|\u3053\u3048}\u3092 \u304B\u3051\u308B"},{id:"heiwa",name:"{\u5E73\u548C|\u3078\u3044\u308F}",icon:"\u{1F54A}\uFE0F",act:"{\u53CB|\u3068\u3082}\u3060\u3061\u306E {\u8A71|\u306F\u306A\u3057}\u3092 {\u6700\u5F8C|\u3055\u3044\u3054}\u307E\u3067 {\u805E|\u304D}\u304F"}],fs=[{h:"{\u7947\u5712\u796D|\u304E\u304A\u3093\u307E\u3064\u308A}\u306E \u306F\u3058\u307E\u308A",t:"869{\u5E74|\u306D\u3093}\u3001{\u75C5\u6C17|\u3073\u3087\u3046\u304D}\u304C \u306F\u3084\u308A\u307E\u3057\u305F\u300266{\u672C|\u307D\u3093}\u306E \u307B\u3053\u3092 {\u7ACB|\u305F}\u3066\u3066 \u3044\u306E\u3063\u305F\u306E\u304C \u306F\u3058\u307E\u308A\u3068 {\u4F1D|\u3064\u305F}\u3048\u3089\u308C\u3066 \u3044\u307E\u3059\u3002"},{h:"{\u5927|\u304A\u304A}\u304D\u306A {\u927E|\u307B\u3053}",t:"{\u5C71\u927E|\u3084\u307E\u307B\u3053}\u306F {\u5168\u90E8|\u305C\u3093\u3076}\u3067 34\u3002\u3044\u3061\u3070\u3093 {\u5927|\u304A\u304A}\u304D\u306A {\u927E|\u307B\u3053}\u306F \u3084\u304F 12\u30C8\u30F3\u3001{\u9AD8|\u305F\u304B}\u3055\u306F \u3084\u304F 25\u30E1\u30FC\u30C8\u30EB\u300240\u301C50{\u4EBA|\u306B\u3093}\u3067 \u3064\u306A\u3092 \u3072\u304D\u307E\u3059\u3002\u304F\u304E\u3092 {\u4F7F|\u3064\u304B}\u308F\u305A\u306B\u3001\u306A\u308F\u3067 \u3057\u3070\u3063\u3066 \u304F\u307F\u307E\u3059\u3002"},{h:"{\u753A|\u307E\u3061}\u306E \u305F\u304B\u3089",t:"{\u5C71\u927E|\u3084\u307E\u307B\u3053}\u306F {\u7F8E|\u3046\u3064\u304F}\u3057\u3044 \u306C\u306E\u3067 \u304B\u3056\u3089\u308C\u300C{\u52D5|\u3046\u3054}\u304F {\u7F8E|\u3073}\u3058\u3085\u3064{\u9928|\u304B\u3093}\u300D\u3068 \u3088\u3070\u308C\u307E\u3059\u3002{\u5916\u56FD|\u304C\u3044\u3053\u304F}\u3067 {\u4F5C|\u3064\u304F}\u3089\u308C\u305F \u304A\u308A\u3082\u306E\u3082 \u3042\u308A\u307E\u3059\u3002{\u753A|\u307E\u3061}\u306E {\u4EBA|\u3072\u3068}\u305F\u3061\u304C {\u5B88|\u307E\u3082}\u308A \u3064\u3065\u3051\u3066 \u304D\u307E\u3057\u305F\u3002"}],M_=[["\u5185\u95A3\u5B98\u623F\uFF08\u4EAC\u90FD\u5FA1\u6240\uFF09","https://www.cas.go.jp/jp/seisaku/showa100nen/portal/pdf/report3_kyoto.pdf"],["\u30A8\u30A2\u30C8\u30EA\uFF08\u4EAC\u90FD\u3068\u7A7A\u6E2F\uFF09","https://www.airtrip.jp/travel-column/2780"],["\u4EAC\u90FD\u89B3\u5149Navi\uFF08\u7947\u5712\u796D\uFF09","https://ja.kyoto.travel/event/major/gion/understand.php"],["\u4EAC\u90FD\u5E02\uFF08\u753A\u3068\u5730\u5F62\uFF09","https://www.city.kyoto.lg.jp/tokei/cmsfiles/contents/0000282/282924/01_r.pdf"],["nippon.com\uFF08\u4EAC\u90FD\uFF09","https://www.nippon.com/ja/japan-topics/g00993/"],["\u90A3\u8987\u5E02\uFF08\u5927\u7DB1\u633D\uFF09","https://www.city.naha.okinawa.jp/_res/projects/default_project/_page_/001/005/290/siryou20230927_2.pdf"],["ANA\uFF08\u9996\u91CC\u57CE\uFF09","https://www.ana.co.jp/ja/jp/japan-travel-planner/okinawa/0000005.html"],["HIS\uFF08\u3057\u307E\u304F\u3068\u3045\u3070\uFF09","https://article.his-j.com/kokunai/okinawa/post-5740/"],["JLect\uFF08\u3081\u3093\u305D\u30FC\u308C\uFF09","https://www.jlect.com/entry/51/mensooree/"],["FUN! JAPAN\uFF08\u4EAC\u3053\u3068\u3070\uFF09","https://www.fun-japan.jp/jp/articles/14126"],["\u3064\u306A\u3050Japan\uFF08\u4EAC\u3053\u3068\u3070\uFF09","https://www.tsunagujapan.com/ja/wow_01704/"]];var S_=t=>t.replace(/\{[^|}]+\|([^}]+)\}/g,"$1").replace(/ /g,"");var w_="mirai-yamahoko-v1",P2=()=>{try{return JSON.parse(localStorage.getItem(w_))||{}}catch{return{}}},E_=t=>{try{localStorage.setItem(w_,JSON.stringify(t))}catch{}};function fe({s:t,long:e,as:n="span",...i}){let r=(0,T.useRef)(null);return(0,T.useLayoutEffect)(()=>{let s=t.replace(/\{([^|}]+)\|([^}]+)\}/g,"\u200B$1\u300A$2\u300B");window.LabCore.renderRubyText(r.current,s,{budoux:!!e&&!!window.customElements?.get("budoux-ja")})},[t,e]),T.default.createElement(n,{ref:r,...i})}var Je=({s:t,className:e="",children:n,...i})=>T.default.createElement("button",{type:"button",className:"gb "+e,...i},n,t&&T.default.createElement(fe,{s:t}));function T_(t){let e=window.speechSynthesis;if(!e)return;e.cancel();let n=new SpeechSynthesisUtterance(S_(t));n.lang="ja-JP",n.rate=.9,e.speak(n)}function L2({done:t}){let[e,n]=(0,T.useState)(0),i=(0,T.useRef)(null),r=(0,T.useRef)(!1),s=[18,76],o=[64,34],a=[80,17],l=e>=1,c=e>=2,[h,f]=l?[o,a]:[s,o],d=l?e-1:e,g=[h[0]+(f[0]-h[0])*d,h[1]+(f[1]-h[1])*d],_=v=>{let u=l?2:1,m=Math.min(u,Math.max(e,v));m>=u-.03&&e<u?(r.current=!1,Tt("clear"),n(u)):n(m)};return T.default.createElement("div",{className:"full sora"},T.default.createElement(fe,{as:"h2",s:"\u3072\u3053\u3046\u304D\u3068 {\u96FB\u8ECA|\u3067\u3093\u3057\u3083}\u3067 {\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u3078\uFF01"}),T.default.createElement("div",{className:"map",ref:i,onPointerMove:v=>{if(!r.current)return;let u=i.current.getBoundingClientRect(),m=(v.clientX-u.left)/u.width*100,p=(v.clientY-u.top)/u.height*100,S=((m-h[0])*(f[0]-h[0])+(p-h[1])*(f[1]-h[1]))/((f[0]-h[0])**2+(f[1]-h[1])**2);_((l?1:0)+S)},onPointerUp:()=>{r.current=!1},onPointerCancel:()=>{r.current=!1}},T.default.createElement("svg",{viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true"},T.default.createElement("path",{d:"M38 40 Q50 30 58 24 Q68 10 86 8 Q96 14 88 24 Q92 36 80 34 Q66 40 56 40 Q46 48 38 40Z",fill:"#8ac47a"}),T.default.createElement("path",{d:"M12 82 Q10 76 17 72 Q19 66 25 68 Q21 74 22 77 Q18 84 12 82Z",fill:"#8ac47a"}),T.default.createElement("path",{d:`M${s} L${o}`,stroke:"#fff",strokeWidth:".8",strokeDasharray:"2 2",fill:"none"}),T.default.createElement("path",{d:`M${o} L${a}`,stroke:"#3a2a00",strokeWidth:".8",strokeDasharray:"1.5 1",fill:"none"})),T.default.createElement("span",{className:"note"},T.default.createElement(fe,{s:"\u304B\u3093\u305F\u3093\u306A {\u7D75|\u3048}\u306E {\u5730\u56F3|\u3061\u305A}"})),T.default.createElement("span",{className:"pin",style:{left:s[0]+"%",top:s[1]+7+"%"}},T.default.createElement(fe,{s:"{\u90A3\u8987|\u306A\u306F}\uFF08{\u6C96\u7E04|\u304A\u304D\u306A\u308F}\uFF09"})),T.default.createElement("span",{className:"pin",style:{left:o[0]+"%",top:o[1]+9+"%"}},T.default.createElement(fe,{s:"{\u5927\u962A|\u304A\u304A\u3055\u304B}\u306E {\u7A7A\u6E2F|\u304F\u3046\u3053\u3046}"})),T.default.createElement("span",{className:"pin",style:{left:a[0]+"%",top:a[1]-15+"%"}},T.default.createElement(fe,{s:"{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}"})),T.default.createElement("button",{type:"button",className:"plane","aria-label":l?"\u96FB\u8ECA\u3092 \u3086\u3073\u3067 \u3046\u3054\u304B\u3059":"\u3072\u3053\u3046\u304D\u3092 \u3086\u3073\u3067 \u3046\u3054\u304B\u3059",style:{left:g[0]+"%",top:g[1]+"%"},onPointerDown:v=>{r.current=!0,i.current.setPointerCapture(v.pointerId)}},l?"\u{1F683}":"\u2708\uFE0F")),T.default.createElement(fe,{as:"p",className:"say",s:c?"\u3068\u3046\u3061\u3083\u304F\uFF01 {\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306F {\u6C96\u7E04|\u304A\u304D\u306A\u308F}\u3088\u308A {\u5317\u6771|\u307B\u304F\u3068\u3046}\u306B \u3042\u308B\u3088":l?"{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306B\u306F {\u7A7A\u6E2F|\u304F\u3046\u3053\u3046}\u304C \u306A\u3044\u3088\u3002\u3053\u3053\u304B\u3089\u306F {\u96FB\u8ECA|\u3067\u3093\u3057\u3083}\uFF01":"\u3072\u3053\u3046\u304D\u3092 \u3086\u3073\u3067 {\u5927\u962A|\u304A\u304A\u3055\u304B}\u307E\u3067 \u306F\u3053\u307C\u3046"}),c?T.default.createElement(Je,{className:"primary",s:"{\u753A|\u307E\u3061}\u3092 \u3042\u308B\u304F",onClick:t}):T.default.createElement(Je,{key:l?"t":"p",s:l?"{\u96FB\u8ECA|\u3067\u3093\u3057\u3083}\u3092 \u3059\u3059\u3081\u308B":"\u3072\u3053\u3046\u304D\u3092 \u3059\u3059\u3081\u308B",onClick:()=>_(e+.34)}))}function I2({world:t,done:e}){let[n,i]=(0,T.useState)(0),[r,s]=(0,T.useState)([]),[o,a]=(0,T.useState)(null),[l,c]=(0,T.useState)([50,88]),[h,f]=(0,T.useState)({}),[d,g]=(0,T.useState)(null),[_,x]=(0,T.useState)(0),[v,u]=(0,T.useState)(null),m={yasaka:[78,72],kamo:[76,24],machiya:[20,72],kado:[30,24]},p=y=>{Tt("tap");let[M,I]=m[y.id];c([l[0],I]),setTimeout(()=>c([M,I]),260),a(y),s(D=>D.includes(y.id)?D:[...D,y.id]),t().set({spot:y.id})};if(n===0)return T.default.createElement(T.default.Fragment,null,T.default.createElement(fe,{as:"p",className:"say",s:o?o.text:"\u3054\u3070\u3093\u306E{\u76EE|\u3081}\u306E {\u753A|\u307E\u3061}\u3060\u3088\u3002{\u884C|\u3044}\u304D\u305F\u3044 \u3070\u3057\u3087\u3092 \u30BF\u30C3\u30D7\uFF01",long:!0}),T.default.createElement("div",{className:"grid"},Tp.map(y=>T.default.createElement("button",{type:"button",key:y.id,className:"spot"+(r.includes(y.id)?" on":""),style:{left:m[y.id][0]+"%",top:m[y.id][1]+"%"},onClick:()=>p(y)},T.default.createElement(fe,{s:y.name}),r.includes(y.id)?" \u2713":"")),T.default.createElement("span",{className:"walker",style:{left:l[0]+"%",top:l[1]+"%"},"aria-hidden":"true"},"\u{1F999}")),T.default.createElement("div",{className:"row"},T.default.createElement("span",{className:"count"},r.length," / 4"),r.length===4&&T.default.createElement(Je,{className:"primary",s:"\u3053\u3068\u3070\u3092 \u3057\u3089\u3079\u308B",onClick:()=>{i(1),t().set({spot:null,view:"kyo-thanks",say:!1})}})));let S=y=>{let M=h[y.id]||{},I=M.kyo?M.oki?d&&d.id===y.id&&d.to==="kyo"?"oki":"kyo":"oki":"kyo";Tt("good"),T_(y[I]),g({id:y.id,to:I}),f(D=>({...D,[y.id]:{...D[y.id],[I]:!0}})),t().set({view:`${I}-${y.id}`,say:!0})},A=bp.every(y=>h[y.id]?.kyo&&h[y.id]?.oki);if(n===1)return T.default.createElement(T.default.Fragment,null,T.default.createElement(fe,{as:"p",className:"say",s:"\u30BF\u30C3\u30D7\u3057\u3066 {\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u3068 {\u6C96\u7E04|\u304A\u304D\u306A\u308F}\u306E \u3053\u3068\u3070\u3092 {\u805E|\u304D}\u3053\u3046"}),bp.map(y=>{let M=h[y.id]||{};return T.default.createElement("button",{type:"button",key:y.id,className:"card word"+(M.oki?" on":""),onClick:()=>S(y)},T.default.createElement("b",null,T.default.createElement(fe,{s:y.mean})),M.kyo?T.default.createElement("span",null,T.default.createElement(fe,{s:`{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u300C${y.kyo}\u300D`}),T.default.createElement("br",null),T.default.createElement(fe,{s:M.oki?`{\u6C96\u7E04|\u304A\u304D\u306A\u308F}\u300C${y.oki}\u300D`:"\u3082\u3046 \u3044\u3061\u3069 \u30BF\u30C3\u30D7 \u25B6 {\u6C96\u7E04|\u304A\u304D\u306A\u308F}"})):T.default.createElement("span",null,"\uFF1F"))}),T.default.createElement(fe,{as:"p",className:"small",s:"\u3061\u3044\u304D\u3084 {\u4EBA|\u3072\u3068}\u3067 \u3044\u3044{\u65B9|\u304B\u305F}\u306F \u3061\u304C\u3046\u3088"}),A&&T.default.createElement(Je,{className:"primary",s:"\u306B\u3066\u308B\uFF1F\u3061\u304C\u3046\uFF1F",onClick:()=>{i(2),t().set({view:"c0q",say:!1})}}));let b=Ha[_],C=[["{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}{\u5FA1\u6240|\u3054\u3057\u3087}\uFF08{\u6614|\u3080\u304B\u3057}\u306E \u3066\u3093\u306E\u3046\u306E \u3059\u307E\u3044\uFF09","{\u9996\u91CC|\u3057\u3085\u308A}{\u57CE|\u3058\u3087\u3046}"],["{\u5C71|\u3084\u307E}\u306B \u304B\u3053\u307E\u308C\u305F {\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306E {\u753A|\u307E\u3061}","{\u6D77|\u3046\u307F}\u306B \u304B\u3053\u307E\u308C\u305F {\u6C96\u7E04|\u304A\u304D\u306A\u308F}\u306E {\u5CF6|\u3057\u307E}"],["{\u591C|\u3088\u308B}\u306E {\u5C71\u927E|\u3084\u307E\u307B\u3053}\uFF08{\u7947\u5712\u796D|\u304E\u304A\u3093\u307E\u3064\u308A}\uFF09","{\u90A3\u8987|\u306A\u306F}\u306E {\u5927|\u304A\u304A}\u3064\u306A{\u5F15|\u3072}\u304D\u3068 {\u65D7\u982D|\u306F\u305F\u304C\u3057\u3089}"]],E=y=>{u(y),Tt(y===b.a?"good":"miss"),t().set({view:`c${_}a`})};return T.default.createElement(T.default.Fragment,null,T.default.createElement(fe,{as:"p",className:"count",s:`\u306B\u3066\u308B\uFF1F\u3061\u304C\u3046\uFF1F ${_+1} / ${Ha.length}`}),T.default.createElement(fe,{as:"p",className:"small",s:`\u3046\u3048\u306E {\u7D75|\u3048}\uFF1A${C[_][v===null?0:1]}`}),T.default.createElement(fe,{as:"p",className:"say big",s:b.q,long:!0}),v===null?T.default.createElement("div",{className:"row"},T.default.createElement(Je,{s:"\u2B55 \u305D\u3046\u3060\u306D",onClick:()=>E(!0)}),T.default.createElement(Je,{s:"\u274C \u3061\u304C\u3046\u306D",onClick:()=>E(!1)})):T.default.createElement(T.default.Fragment,null,T.default.createElement(fe,{as:"p",className:"say",s:(v===b.a?"\u305D\u306E\u3068\u304A\u308A\uFF01 ":"\u306A\u308B\u307B\u3069 \u30E1\u30E2\u3057\u3088\u3046\u3002")+b.why,long:!0}),T.default.createElement(Je,{className:"primary",s:_<Ha.length-1?"\u3064\u304E\u3078":"{\u5C71\u927E|\u3084\u307E\u307B\u3053}\u3092 \u304F\u307F\u306B {\u884C|\u3044}\u304F",onClick:()=>{_<Ha.length-1?(x(_+1),u(null),t().set({view:`c${_+1}q`})):e()}})))}function N2({world:t,done:e}){let[n,i]=(0,T.useState)(0),[r,s]=(0,T.useState)(0),[o,a]=(0,T.useState)(0),[l,c]=(0,T.useState)(null),h=(0,T.useRef)(null),f=(0,T.useRef)(null),d=(0,T.useRef)(0),g=(0,T.useRef)(0);(0,T.useEffect)(()=>{t().set({parts:{pillars:n,ropes:r,ropeNow:o,roof:0}})},[n,r,o]);let _=()=>{Tt("wood"),i(m=>Math.min(4,m+1))},x=m=>{if(!(g.current>=4)){if(m>=1){g.current++,d.current=0,f.current=null,a(0),s(g.current),Tt("good");return}a(m)}},v=m=>{if(!m.buttons&&m.pointerType==="mouse")return;let p=m.currentTarget.getBoundingClientRect(),S=Math.atan2(m.clientY-p.top-p.height/2,m.clientX-p.left-p.width/2);if(f.current!==null){let A=S-f.current;A>Math.PI&&(A-=2*Math.PI),A<-Math.PI&&(A+=2*Math.PI),d.current+=A,x(Math.abs(d.current)/5.5)}f.current=S},u=m=>{if(!l)return;let p=h.current.getBoundingClientRect();m.clientX>p.left-30&&m.clientX<p.right+30&&m.clientY>p.top-30&&m.clientY<p.bottom+30&&_(),c(null)};return n<4?T.default.createElement(T.default.Fragment,null,T.default.createElement(fe,{as:"p",className:"say",s:"{\u6728|\u304D}\u306E \u306F\u3057\u3089\u3092 \u305A\u306B \u306F\u3053\u307C\u3046\uFF084{\u672C|\u307B\u3093}\uFF09"}),T.default.createElement("div",{className:"build-row"},T.default.createElement("div",{className:"plan",ref:h},[0,1,2,3].map(m=>T.default.createElement("span",{key:m,className:"slot s"+m+(m<n?" on":"")})),T.default.createElement("i",null,"\u2193 \u3053\u3053\u3078")),T.default.createElement("button",{type:"button",className:"wood","aria-label":"\u306F\u3057\u3089\u3092 \u306F\u3053\u3076",onPointerDown:m=>{m.currentTarget.setPointerCapture(m.pointerId),c([m.clientX,m.clientY,m.clientX,m.clientY])},onPointerMove:m=>l&&c(p=>[m.clientX,m.clientY,p[2],p[3]]),onPointerUp:m=>{l&&Math.hypot(m.clientX-l[2],m.clientY-l[3])<8?(_(),c(null)):u(m)},onPointerCancel:()=>c(null),onKeyDown:m=>{(m.key==="Enter"||m.key===" ")&&_()}},"\u{1FAB5}")),T.default.createElement(fe,{as:"p",className:"small",s:"\u306F\u3057\u3089\u3092 \u30BF\u30C3\u30D7\u3057\u3066\u3082 \u306F\u3053\u3079\u308B\u3088"}),l&&T.default.createElement("span",{className:"ghost",style:{left:l[0],top:l[1]}},"\u{1FAB5}")):r<4?T.default.createElement(T.default.Fragment,null,T.default.createElement(fe,{as:"p",className:"say",s:`\u304F\u304E\u306F {\u4F7F|\u3064\u304B}\u308F\u306A\u3044\u3088\u3002\u3086\u3073\u3067 \u304F\u308B\u304F\u308B \u307E\u3044\u3066 \u3057\u3070\u308D\u3046\uFF08${r+1} / 4\uFF09`,long:!0}),T.default.createElement("div",{className:"circle",onPointerDown:m=>{m.currentTarget.setPointerCapture(m.pointerId),f.current=null},onPointerMove:v,onPointerUp:()=>{f.current=null},style:{"--p":o},role:"button","aria-label":"\u307E\u308B\u304F \u306A\u305E\u308B"},T.default.createElement("span",null,"\u{1F300}")),T.default.createElement(Je,{s:"\u30DC\u30BF\u30F3\u3067 \u307E\u304F",onClick:()=>x((o||0)+.34)})):T.default.createElement(T.default.Fragment,null,T.default.createElement(fe,{as:"p",className:"say big",s:"\u304F\u307F\u3042\u304C\u3063\u305F\uFF01 \u306A\u308F\u3067 \u3057\u3063\u304B\u308A \u3057\u3070\u308B\u3068\u3001\u3086\u308C\u3066\u3082 \u3053\u308F\u308C\u306B\u304F\u3044\u3093\u3060\u3002",long:!0}),T.default.createElement(Je,{className:"primary",s:"\u304B\u3056\u308A\u3092 \u3064\u3051\u308B",onClick:e}))}function D2({world:t,pick:e,setPick:n,done:i}){let[r,s]=(0,T.useState)("roof"),o={roof:"\u3084\u306D",cloth:"\u304B\u3056\u308A{\u5E03|\u306C\u306E}",top:"\u3066\u3063\u307A\u3093"};(0,T.useEffect)(()=>{t().set({parts:{pillars:4,ropes:4,roof:1},deco:{roofColor:wu.roof.find(l=>l.id===e.roof)?.c,cloth:e.cloth,top:e.top}})},[e]);let a=["roof","cloth","top"].filter(l=>e[l]).length;return T.default.createElement(T.default.Fragment,null,T.default.createElement(fe,{as:"p",className:"say",s:"\u3058\u3076\u3093\u306E {\u5C71\u927E|\u3084\u307E\u307B\u3053}\u3092 \u304B\u3056\u308D\u3046"}),T.default.createElement("div",{className:"row tabs"},Object.keys(o).map(l=>T.default.createElement(Je,{key:l,className:r===l?"sel":"","aria-pressed":r===l,onClick:()=>s(l),s:o[l]+(e[l]?" \u2713":"")}))),T.default.createElement("div",{className:"row"},wu[r].map(l=>T.default.createElement("button",{type:"button",key:l.id,className:"gb opt"+(e[r]===l.id?" sel":""),"aria-pressed":e[r]===l.id,onClick:()=>{Tt("good"),n({...e,[r]:l.id});let c=["roof","cloth","top"].find(h=>h!==r&&!e[h]);c&&setTimeout(()=>s(c),500)}},l.c!==void 0?T.default.createElement("i",{style:{background:"#"+l.c.toString(16).padStart(6,"0")}}):T.default.createElement("em",null,l.icon),T.default.createElement(fe,{s:l.name})))),a===3?T.default.createElement(Je,{className:"primary",s:"{\u753A|\u307E\u3061}\u3078 \u3072\u304D{\u51FA|\u3060}\u3059",onClick:i}):T.default.createElement("p",{className:"count"},a," / 3"))}var Va=8;function U2({world:t,done:e}){let[n,i]=(0,T.useState)(0),[r,s]=(0,T.useState)(""),[o,a]=(0,T.useState)(!1),l=(0,T.useRef)(null),c=(0,T.useRef)(null),h=(0,T.useRef)(performance.now()),f=(0,T.useRef)(0),d=(0,T.useRef)(-1),g=(0,T.useRef)(null),_=(0,T.useRef)(0),x=o?2600:1900,v=()=>{let p=performance.now()-h.current;return{i:Math.floor(p/x),f:p%x/x}};(0,T.useEffect)(()=>{let p,S=-1,A=()=>{let{i:b,f:C}=v();l.current&&(l.current.style.transform=`scale(${1.6-.65*Math.min(1,C/.8)})`,l.current.parentElement.classList.toggle("now",C>.55)),C>.72&&b!==S&&(S=b,Tt("tap")),p=requestAnimationFrame(A)};return p=requestAnimationFrame(A),()=>cancelAnimationFrame(p)},[x]);let u=p=>{c.current&&(c.current.style.transform=`translateY(${p}px)`)},m=()=>{if(_.current>=Va)return;let{i:p,f:S}=v();d.current!==p&&(d.current=p,o||S>.52?(_.current++,i(_.current),f.current=0,s("\u305D\u308C\u3063\uFF01 {\u52D5|\u3046\u3054}\u3044\u305F\uFF01"),Tt("pull"),u(34),setTimeout(()=>u(0),220),t().set({tz:_.current*1.5}),t().jolt(),_.current>=Va&&(t().party(4),Tt("clear"))):(f.current++,Tt("miss"),s("\u3059\u3053\u3057 \u306F\u3084\u3044\u3088\u3002\u300C\u3044\u307E\uFF01\u300D\u307E\u3067 \u307E\u3063\u3066\u306D"),f.current>=3&&!o&&(a(!0),d.current=-1,h.current=performance.now(),s("\u30B5\u30E9\u30D0\u30F3\u30B8\u304C \u3066\u3064\u3060\u3046\u3088\u3002\u3044\u3064 \u3072\u3044\u3066\u3082 \u3060\u3044\u3058\u3087\u3046\u3076\uFF01"))))};return n>=Va?T.default.createElement(T.default.Fragment,null,T.default.createElement(fe,{as:"p",className:"say big",s:"\u307F\u3093\u306A\u306E \u3044\u304D\u304C \u3042\u3063\u305F\uFF01"}),T.default.createElement(fe,{as:"p",className:"say",s:"{\u5927|\u304A\u304A}\u304D\u306A {\u927E|\u307B\u3053}\u306F \u3084\u304F 12\u30C8\u30F3\u3002{\u672C\u7269|\u307B\u3093\u3082\u306E}\u306F 40\u301C50{\u4EBA|\u306B\u3093}\u3067 \u3072\u304F\u3093\u3060\u3088\u3002\u3072\u3068\u308A\u3067\u306F {\u52D5|\u3046\u3054}\u304B\u305B\u306A\u3044\u306D\u3002",long:!0}),T.default.createElement(Je,{className:"primary",s:"{\u4EA4\u5DEE\u70B9|\u3053\u3046\u3055\u3066\u3093}\u3078 \u3059\u3059\u3080",onClick:e})):T.default.createElement(T.default.Fragment,null,T.default.createElement(fe,{as:"p",className:"say",s:"\u300C\u3044\u307E\uFF01\u300D\u304C {\u51FA|\u3067}\u305F\u3089\u3001\u3064\u306A\u3092 \u3086\u3073\u3067 {\u4E0B|\u3057\u305F}\u3078 \u3072\u3053\u3046"}),T.default.createElement("div",{className:"meter","aria-label":`${n}/${Va}`},T.default.createElement("i",{style:{width:n/Va*100+"%"}})),T.default.createElement("div",{className:"pad tug"+(o?" always":""),role:"button",tabIndex:0,"aria-label":"\u3064\u306A\u3092 \u4E0B\u3078 \u3072\u304F",onPointerDown:p=>{p.currentTarget.setPointerCapture(p.pointerId),g.current=p.clientY},onPointerMove:p=>{g.current!==null&&u(Math.max(0,Math.min(34,p.clientY-g.current)))},onPointerUp:p=>{u(0),g.current!==null&&p.clientY-g.current>30?m():g.current!==null&&s("{\u6307|\u3086\u3073}\u3092 {\u4E0B|\u3057\u305F}\u3078 \u3059\u3079\u3089\u305B\u3066\u306D"),g.current=null},onPointerCancel:()=>{u(0),g.current=null},onKeyDown:p=>{p.key==="Enter"&&m()}},T.default.createElement("span",{className:"cord",ref:c},T.default.createElement("i",null,"\u270A")),T.default.createElement("span",{className:"target"}),T.default.createElement("span",{className:"ring",ref:l}),T.default.createElement("b",{className:"wait"},"\u307E\u3063\u3066\u2026"),T.default.createElement("b",{className:"go"},"\u3044\u307E\uFF01",T.default.createElement("br",null),"\u2B07 \u3072\u304F")),T.default.createElement("div",{className:"row"},T.default.createElement(Je,{s:"\u30DC\u30BF\u30F3\u3067 \u3072\u304F",onClick:m}),T.default.createElement(fe,{as:"p",className:"small grow",s:r||"\u307E\u3061\u304C\u3048\u3066\u3082 \u3060\u3044\u3058\u3087\u3046\u3076",long:!0})))}function O2({world:t,done:e}){let[n,i]=(0,T.useState)(0),[r,s]=(0,T.useState)(0),[o,a]=(0,T.useState)(0),[l,c]=(0,T.useState)(0),[h,f]=(0,T.useState)(0),d=(0,T.useRef)(null),g=(0,T.useRef)(null),_=(0,T.useRef)(null),[x,v]=(0,T.useState)(0),[u,m]=(0,T.useState)(null);(0,T.useEffect)(()=>{t().set({bamboo:r,water:o,tyaw:-l*Math.PI/6})},[r,o,l]),(0,T.useEffect)(()=>()=>clearInterval(_.current),[]);let p=()=>{r>=3||(Tt("wood"),s(r+1),r+1>=3&&i(1))},S=E=>{Tt("water"),a(y=>{let M=Math.min(1,y+E);return M>=1&&i(I=>I===1?2:I),M})},A=()=>{c(E=>{if(E>=3)return E;let y=E+1;return Tt("pull"),t().jolt(),y===3&&(t().party(4),Tt("clear")),y}),f(0)};if(l>=3)return T.default.createElement(T.default.Fragment,null,T.default.createElement(fe,{as:"p",className:"say big",s:"{\u8FBB\u56DE|\u3064\u3058\u307E\u308F}\u3057 {\u6210\u529F|\u305B\u3044\u3053\u3046}\uFF01 90{\u5EA6|\u3069} \u307E\u304C\u3063\u305F\uFF01"}),T.default.createElement(fe,{as:"p",className:"say",s:"{\u672C\u7269|\u307B\u3093\u3082\u306E}\u3082\u3001\u308F\u3063\u305F{\u7AF9|\u305F\u3051}\u3092 \u3057\u3044\u3066 {\u6C34|\u307F\u305A}\u3092 \u304B\u3051\u3001\u3059\u3079\u3089\u305B\u3066 {\u5411|\u3080}\u304D\u3092 \u304B\u3048\u308B\u3088\u3002",long:!0}),T.default.createElement(Je,{className:"primary",s:"\u307F\u3089\u3044{\u927E|\u307B\u3053}\u3078",onClick:e}));if(n===0)return T.default.createElement(T.default.Fragment,null,T.default.createElement(fe,{as:"p",className:"say",s:`{\u8ECA|\u304F\u308B\u307E}\u306E {\u4E0B|\u3057\u305F}\u306B {\u7AF9|\u305F\u3051}\u3092 \u3057\u304F\u3088\u3002{\u7AF9|\u305F\u3051}\u3092 \u3086\u3073\u3067 {\u4E0B|\u3057\u305F}\u306E\u300C\u3053\u3053\u300D\u3078\uFF01\uFF08${r} / 3\uFF09`,long:!0}),T.default.createElement("div",{className:"pad lay",role:"button",tabIndex:0,"aria-label":"\u7AF9\u3092 \u4E0B\u3078 \u306F\u3053\u3076",onPointerDown:E=>{E.currentTarget.setPointerCapture(E.pointerId),g.current=E.clientY},onPointerMove:E=>{g.current!==null&&v(Math.max(0,Math.min(70,E.clientY-g.current)))},onPointerUp:E=>{g.current!==null&&E.clientY-g.current>30&&p(),g.current=null,v(0)},onPointerCancel:()=>{g.current=null,v(0)},onKeyDown:E=>{E.key==="Enter"&&p()}},T.default.createElement("span",{className:"stick",style:{transform:`translateY(${x}px)`}}),x===0&&T.default.createElement("span",{className:"demo down","aria-hidden":"true"},"\u{1F446}"),T.default.createElement("span",{className:"goal"},T.default.createElement(fe,{s:`\u3053\u3053 \u25BC ${"\u{1F38B}".repeat(r)}`}))),T.default.createElement(Je,{s:`\u30DC\u30BF\u30F3\u3067 \u3057\u304F\uFF08${r} / 3\uFF09`,onClick:p}));if(n===1)return T.default.createElement(T.default.Fragment,null,T.default.createElement(fe,{as:"p",className:"say",s:"{\u7AF9|\u305F\u3051}\u306B {\u6C34|\u307F\u305A}\u3092 \u307E\u304F\u3068 \u3059\u3079\u308B\u3088\u3002\u3086\u3073\u3092 {\u53F3|\u307F\u304E}\u3068 {\u5DE6|\u3072\u3060\u308A}\u3078 \u306A\u3093\u3069\u3082 {\u52D5|\u3046\u3054}\u304B\u305D\u3046",long:!0}),T.default.createElement("div",{className:"pad wet",role:"button",tabIndex:0,"aria-label":"\u3086\u3073\u3092 \u5DE6\u53F3\u306B \u3053\u3059\u3063\u3066 \u6C34\u3092 \u307E\u304F",onPointerDown:E=>{E.currentTarget.setPointerCapture(E.pointerId),d.current=[E.clientX,E.clientY]},onPointerMove:E=>{if(!d.current)return;let y=E.currentTarget.getBoundingClientRect();m([E.clientX-y.left,E.clientY-y.top]),Math.hypot(E.clientX-d.current[0],E.clientY-d.current[1])>45&&(d.current=[E.clientX,E.clientY],S(.1))},onPointerUp:()=>{d.current=null,m(null)},onPointerCancel:()=>{d.current=null,m(null)},onKeyDown:E=>{E.key==="Enter"&&S(.34)}},T.default.createElement("span",{className:"bars",style:{"--p":o}}),u?T.default.createElement("span",{className:"splash",style:{left:u[0],top:u[1]},"aria-hidden":"true"},"\u{1F4A6}"):T.default.createElement("span",{className:"demo side","aria-hidden":"true"},"\u{1F446}"),T.default.createElement("b",null,T.default.createElement(fe,{s:`\u2B05 \u3053\u3059\u308B \u27A1\u3000{\u6C34|\u307F\u305A} ${Math.round(o*100)}%`}))),T.default.createElement(Je,{s:"\u30DC\u30BF\u30F3\u3067 \u307E\u304F",onClick:()=>S(.34)}));let b=E=>{E.currentTarget.setPointerCapture(E.pointerId),g.current=E.clientX,clearInterval(_.current);let y=performance.now();_.current=setInterval(()=>{let M=Math.min(1,(performance.now()-y)/700);f(M),M>=1&&clearInterval(_.current)},50)},C=E=>{clearInterval(_.current),g.current!==null&&h>=1&&Math.abs(E.clientX-g.current)>40?A():f(0),g.current=null};return T.default.createElement(T.default.Fragment,null,T.default.createElement(fe,{as:"p",className:"say",s:`2\u3064\u306E \u3046\u3054\u304D\u3067 {\u927E|\u307B\u3053}\u3092 \u307E\u308F\u305D\u3046\uFF08${l} / 3\uFF09`}),T.default.createElement("div",{className:"turn-steps"},T.default.createElement("span",{className:h<1?"on":"done"},T.default.createElement(fe,{s:"\u2460 \u304A\u3057\u305F\u307E\u307E \u307E\u3064"})),T.default.createElement("span",{className:h>=1?"on":""},T.default.createElement(fe,{s:"\u2461 {\u53F3|\u307F\u304E}\u3078 \u3059\u3079\u3089\u305B\u308B"}))),T.default.createElement("div",{className:"pad turn"+(h>=1?" now":""),role:"button",tabIndex:0,"aria-label":"\u9577\u304A\u3057\u3057\u3066 \u53F3\u3078 \u3059\u3079\u3089\u305B\u308B",style:{"--p":h},onPointerDown:b,onPointerUp:C,onPointerCancel:()=>{clearInterval(_.current),f(0)},onKeyDown:E=>{E.key==="Enter"&&A()}},h>=1?T.default.createElement(T.default.Fragment,null,T.default.createElement("span",{className:"slide","aria-hidden":"true"},"\u{1F449}"),T.default.createElement("b",null,T.default.createElement(fe,{s:"\u3044\u307E\u3060\uFF01 {\u53F3|\u307F\u304E}\u3078 \u27A1\u27A1"}))):T.default.createElement(T.default.Fragment,null,T.default.createElement("em",{"aria-hidden":"true"},"\u270A"),T.default.createElement("b",null,T.default.createElement(fe,{s:h>0?`{\u529B|\u3061\u304B\u3089}\u3092 \u305F\u3081\u3066 \u3044\u308B\u3088\u2026 ${Math.round(h*100)}%`:"\u3053\u3053\u3092 \u304A\u3057\u305F\u307E\u307E \u307E\u3063\u3066"})))),T.default.createElement(Je,{s:"\u30DC\u30BF\u30F3\u3067 \u307E\u308F\u3059",onClick:A}))}function k2({world:t,pick:e,setPick:n,act:i,setAct:r,done:s}){let[o,a]=(0,T.useState)(0),[l,c]=(0,T.useState)(0);(0,T.useEffect)(()=>{t().set({mirai:[...e],tz:o===0?0:20})},[e,o]);let h=d=>{Tt("tap"),n(e.includes(d)?e.filter(g=>g!==d):e.length<3?[...e,d]:e)};if(o===0)return T.default.createElement(T.default.Fragment,null,T.default.createElement(fe,{as:"p",className:"say",s:"{\u6C96\u7E04|\u304A\u304D\u306A\u308F}\u306E \u307F\u3089\u3044\u306B \u306E\u3053\u3057\u305F\u3044 \u305F\u304B\u3089\u3092 3\u3064 \u3048\u3089\u307C\u3046",long:!0}),T.default.createElement("div",{className:"choices"},Tu.map(d=>T.default.createElement("button",{type:"button",key:d.id,"aria-pressed":e.includes(d.id),className:"gb opt"+(e.includes(d.id)?" sel":""),onClick:()=>h(d.id)},T.default.createElement("em",null,d.icon),T.default.createElement(fe,{s:d.name})))),e.length===3?T.default.createElement(Je,{className:"primary",s:"\u307F\u3089\u3044{\u927E|\u307B\u3053}\u3092 \u3059\u3059\u3081\u308B",onClick:()=>{a(1),r([]),t().party(5),Tt("clear")}}):T.default.createElement("p",{className:"count"},e.length," / 3"));if(o===1)return T.default.createElement(T.default.Fragment,null,T.default.createElement(fe,{as:"p",className:"say big",s:"{\u927E|\u307B\u3053}\u304C \u3059\u3059\u3080\u3068\u3001{\u753A|\u307E\u3061}\u304C \u304B\u308F\u3063\u305F\uFF01"}),T.default.createElement(fe,{as:"p",className:"say",s:"{\u90A3\u8987|\u306A\u306F}\u306E {\u5927|\u304A\u304A}\u3064\u306A{\u5F15|\u3072}\u304D\u3067\u3082\u3001{\u65D7\u982D|\u306F\u305F\u304C\u3057\u3089}\u3092 \u3082\u3063\u3066 {\u753A|\u307E\u3061}\u3092 \u306D\u308A{\u6B69|\u3042\u308B}\u304F\u3088\u3002\u3069\u308C\u3092 \u3048\u3089\u3093\u3067\u3082 \u3059\u3066\u304D\u306A \u307F\u3089\u3044\u3060\u306D\u3002",long:!0}),T.default.createElement(Je,{className:"primary",s:"{\u4ECA\u65E5|\u304D\u3087\u3046}\u304B\u3089 \u3067\u304D\u308B\u3053\u3068\u3092 \u3048\u3089\u3076",onClick:()=>a(2)}));let f=Tu.filter(d=>e.includes(d.id));return T.default.createElement(T.default.Fragment,null,T.default.createElement(fe,{as:"p",className:"say",s:"{\u4ECA\u65E5|\u304D\u3087\u3046}\u304B\u3089 \u3067\u304D\u308B\u3053\u3068\u3092 1\u3064 \u3048\u3089\u307C\u3046\u3002\u307B\u304B\u306E \u3053\u3068\u3067\u3082 \u3044\u3044\u3088",long:!0}),f.map(d=>T.default.createElement("button",{type:"button",key:d.id,className:"gb wide"+(i[0]===d.act?" sel":""),"aria-pressed":i[0]===d.act,onClick:()=>{Tt("good"),r([d.act])}},T.default.createElement("em",null,d.icon),T.default.createElement(fe,{s:d.act}))),i.length>0&&T.default.createElement(Je,{className:"primary",s:"\u30AB\u30FC\u30C9\u3092 {\u898B|\u307F}\u308B",onClick:s}))}function b_({className:t,reset:e,children:n}){let i=(0,T.useRef)(null),[r,s]=(0,T.useState)(!1),o=()=>{let a=i.current;a&&s(a.scrollHeight-a.scrollTop-a.clientHeight>3)};return(0,T.useEffect)(()=>{i.current.scrollTop=0},[e]),(0,T.useEffect)(()=>{o();let a=setTimeout(o,350);return window.addEventListener("resize",o),()=>{clearTimeout(a),window.removeEventListener("resize",o)}}),T.default.createElement(T.default.Fragment,null,T.default.createElement("div",{className:t,ref:i,onScroll:o,"data-reading-scroll":!0},n),r&&T.default.createElement("button",{type:"button",className:"more",onClick:()=>i.current.scrollBy({top:i.current.clientHeight*.7,behavior:"smooth"})},"\u25BC \u3064\u3065\u304D"))}function To({title:t,children:e,nav:n}){return T.default.createElement("div",{className:"reading"},T.default.createElement(b_,{className:"scroll",reset:t},T.default.createElement("article",null,T.default.createElement(fe,{as:"h2",s:t}),e)),T.default.createElement("nav",null,n))}function Ap(){let t=(0,T.useRef)(null),e=(0,T.useRef)(null),n=()=>e.current,i=(0,T.useRef)(P2()),[r,s]=(0,T.useState)("title"),[o,a]=(0,T.useState)(0),[l,c]=(0,T.useState)(0),[h,f]=(0,T.useState)(i.current.stamps||[]),[d,g]=(0,T.useState)(i.current.deco||{}),[_,x]=(0,T.useState)(i.current.mirai||[]),[v,u]=(0,T.useState)([]),[m,p]=(0,T.useState)(!!i.current.muted),[S,A]=(0,T.useState)(!1),[b,C]=(0,T.useState)(0);(0,T.useEffect)(()=>(e.current=v_(t.current),window.__world=e.current,()=>e.current.dispose()),[]),(0,T.useEffect)(()=>{x_(m)},[m]),(0,T.useEffect)(()=>{E_({...i.current,stamps:h,deco:d,mirai:_,muted:m})},[h,d,_,m]),(0,T.useEffect)(()=>()=>window.speechSynthesis?.cancel(),[r]);let E={roofColor:wu.roof.find(H=>H.id===d.roof)?.c,cloth:d.cloth,top:d.top},y={pillars:4,ropes:4,roof:1},M=H=>{za(),window.speechSynthesis?.cancel();let j=ds[H].id;wp(j==="mirai"?"oki":j==="pull"||j==="turn"?"festival":"calm");let ee={party:0,spot:null,view:null,say:!1,bamboo:0,water:0,tyaw:0,snap:!0,deco:E,parts:y,mirai:_},ce={sora:{mode:"town",tz:0},town:{mode:"town",tz:0},build:{mode:"build",tz:0,parts:{pillars:0,ropes:0,roof:0}},deco:{mode:"deco",tz:0},pull:{mode:"pull",tz:0},turn:{mode:"turn",tz:30},mirai:{mode:"mirai",tz:0,mirai:[]}}[j];n().set({...ee,...ce}),j==="mirai"&&(x([]),u([])),i.current.at=H,E_({...i.current,stamps:h,deco:d,mirai:_,muted:m}),a(H),c(Z=>Z+1),s("play")},I=H=>f(j=>j.includes(H)?j:[...j,H]),D=()=>{let H=ds[o].id,j={town:"kyoto",build:"kumu",deco:"kazaru",pull:"iki",turn:"tsuji",mirai:"mirai"}[H];j&&I(j),o<ds.length-1?(Tt("clear"),M(o+1)):(Tt("clear"),s("result"),n().set({mode:"mirai",tz:20,mirai:_,deco:E,parts:y}),new Set([...h,"mirai"]).size===Ba.length?n().party(12):n().party(3))},G=()=>{window.speechSynthesis?.cancel(),wp("calm"),n().set({mode:"title",tz:0,tyaw:0,party:0,spot:null,deco:E,parts:y,snap:!0}),s("title")},N=H=>{za(),Tt("tap"),s(H),C(0)},B=()=>T_([...document.querySelectorAll(".sheet .say, .reading article p, .full h2, .full .say")].map(H=>{let j=H.cloneNode(!0);return j.querySelectorAll("ruby").forEach(ee=>ee.replaceWith(ee.querySelector("rt").textContent)),j.textContent.replace(/\u200b/g,"").replace(/ /g,"")}).join("\u3002")),V=ds[o].id,k=T.default.createElement("button",{type:"button",className:"ico","aria-label":"\u30BF\u30A4\u30C8\u30EB\u753B\u9762\u306B\u3082\u3069\u308B",onClick:G},"\u{1F3E0}"),J=T.default.createElement("a",{className:"gb link",href:"../"},T.default.createElement(fe,{s:"\u30E9\u30DC \u3044\u3061\u3089\u3093"}));return T.default.createElement("div",{className:"app "+r+" "+(r==="play"?V:"")},T.default.createElement("canvas",{ref:t,className:"stage","aria-label":"3D\u306E {\u5C71\u927E|\u3084\u307E\u307B\u3053}"}),r!=="title"&&T.default.createElement("header",{inert:S?"":void 0},k,T.default.createElement("span",{className:"step"},r==="play"?T.default.createElement(fe,{s:`${o+1}/7 ${ds[o].name}`}):null),T.default.createElement("button",{type:"button",className:"ico","aria-label":"\u3088\u307F\u3042\u3052",onClick:B},"\u{1F5E3}\uFE0F"),T.default.createElement("button",{type:"button",className:"ico","aria-label":m?"\u97F3\u3092 \u51FA\u3059":"\u97F3\u3092 \u6B62\u3081\u308B","aria-pressed":m,onClick:()=>{za(),p(!m)}},m?"\u{1F507}":"\u{1F50A}")),r==="title"&&T.default.createElement("div",{className:"title"},T.default.createElement("div",{className:"head"},T.default.createElement(fe,{as:"p",className:"eyebrow",s:"\u30A2\u30EB\u30D1\u30AB\u3059\u304F\u301C\u308B\u30E9\u30DC"}),T.default.createElement(fe,{as:"h1",s:"\u3072\u3051\uFF01\u307F\u3089\u3044\u306E \u3084\u307E\u307B\u3053"}),T.default.createElement(fe,{as:"p",s:"{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306E {\u7947\u5712\u796D|\u304E\u304A\u3093\u307E\u3064\u308A}\u304B\u3089\u3001{\u6C96\u7E04|\u304A\u304D\u306A\u308F}\u306E \u307F\u3089\u3044\u3078"})),T.default.createElement("div",{className:"menu"},T.default.createElement(Je,{className:"primary",s:"\u306F\u3058\u3081\u308B",onClick:()=>N("intro")}),T.default.createElement("div",{className:"row"},i.current.at>0&&T.default.createElement(Je,{s:"\u3064\u3065\u304D\u304B\u3089",onClick:()=>M(i.current.at)}),T.default.createElement(Je,{s:"{\u5834\u9762|\u3070\u3081\u3093}\u3092 \u3048\u3089\u3076",onClick:()=>N("select")})),T.default.createElement("div",{className:"row"},T.default.createElement(Je,{s:"\u{1F46A} \u304A\u3068\u306A\u306E{\u65B9|\u304B\u305F}\u3078",onClick:()=>N("adult")}),J,T.default.createElement("button",{type:"button",className:"ico","aria-label":m?"\u97F3\u3092 \u51FA\u3059":"\u97F3\u3092 \u6B62\u3081\u308B","aria-pressed":m,onClick:()=>{za(),p(!m)}},m?"\u{1F507}":"\u{1F50A}")))),r==="intro"&&T.default.createElement(To,{title:"\u3053\u306E\u30B2\u30FC\u30E0\u306E \u304A{\u8A71|\u306F\u306A\u3057}",nav:T.default.createElement(T.default.Fragment,null,T.default.createElement(Je,{s:"\u25C0 \u3082\u3069\u308B",onClick:G}),T.default.createElement(Je,{className:"primary",s:"\u306F\u3058\u3081\u308B \u25B6",onClick:()=>M(0)}))},T.default.createElement(fe,{as:"p",className:"ask",s:"{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306E {\u5927|\u304A\u304A}\u304D\u306A {\u5C71\u927E|\u3084\u307E\u307B\u3053}\u3001\u3072\u3068\u308A\u3067 {\u52D5|\u3046\u3054}\u304B\u305B\u308B\u304B\u306A\uFF1F",long:!0}),T.default.createElement("ol",null,T.default.createElement("li",null,T.default.createElement(fe,{s:"{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u3078 {\u884C|\u3044}\u3063\u3066 {\u753A|\u307E\u3061}\u3092 \u3057\u3089\u3079\u308B"})),T.default.createElement("li",null,T.default.createElement(fe,{s:"{\u5C71\u927E|\u3084\u307E\u307B\u3053}\u3092 \u304F\u3093\u3067\u3001\u304B\u3056\u3063\u3066\u3001\u307F\u3093\u306A\u3067 \u3072\u304F"})),T.default.createElement("li",null,T.default.createElement(fe,{s:"{\u6C96\u7E04|\u304A\u304D\u306A\u308F}\u306E \u307F\u3089\u3044\u306E {\u927E|\u307B\u3053}\u3092 \u3064\u304F\u308B"}))),T.default.createElement(fe,{as:"p",s:"\u307E\u3061\u304C\u3048\u3066\u3082 \u3060\u3044\u3058\u3087\u3046\u3076\u3002{\u4F55\u56DE|\u306A\u3093\u304B\u3044}\u3067\u3082 \u3067\u304D\u308B\u3088\u3002",long:!0})),r==="adult"&&T.default.createElement(To,{title:"\u{1F46A} \u304A\u3068\u306A\u306E{\u65B9|\u304B\u305F}\u3078",nav:T.default.createElement(Je,{className:"primary span",s:"\u25C0 \u3082\u3069\u308B",onClick:G})},T.default.createElement(fe,{as:"p",s:"{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306E {\u7947\u5712\u796D|\u304E\u304A\u3093\u307E\u3064\u308A}\u306E {\u5C71\u927E|\u3084\u307E\u307B\u3053}\u3092 {\u984C\u6750|\u3060\u3044\u3056\u3044}\u306B\u3001{\u529B|\u3061\u304B\u3089}\u3092 {\u5408|\u3042}\u308F\u305B\u308B\u3053\u3068\u3068\u3001{\u753A|\u307E\u3061}\u306E {\u6587\u5316|\u3076\u3093\u304B}\u3092 \u3046\u3051\u3064\u3050\u3053\u3068\u3092 {\u4F53\u9A13|\u305F\u3044\u3051\u3093}\u3059\u308B \u30B2\u30FC\u30E0\u3067\u3059\u3002",long:!0}),T.default.createElement(fe,{as:"p",s:"{\u5F8C\u534A|\u3053\u3046\u306F\u3093}\u3067\u306F\u3001{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u3068 {\u6C96\u7E04|\u304A\u304D\u306A\u308F}\u306E \u306B\u3066\u3044\u308B \u3068\u3053\u308D\u30FB\u3061\u304C\u3046 \u3068\u3053\u308D\u3092 \u3082\u3068\u306B\u3001{\u6C96\u7E04|\u304A\u304D\u306A\u308F}\u306E {\u672A\u6765|\u307F\u3089\u3044}\u306B \u306E\u3053\u3057\u305F\u3044 \u3082\u306E\u3092 \u3048\u3089\u3073\u307E\u3059\u3002{\u6B63\u89E3|\u305B\u3044\u304B\u3044}\u306F \u3042\u308A\u307E\u305B\u3093\u3002",long:!0}),T.default.createElement(fe,{as:"p",s:"\u3042\u305D\u3093\u3060 \u3042\u3068\u306B\u300C\u3069\u308C\u3092 \u306E\u3053\u3057\u305F\u3044\uFF1F \u3069\u3046\u3057\u3066\uFF1F\u300D\u3068 {\u805E|\u304D}\u3044\u3066 \u307F\u3066\u304F\u3060\u3055\u3044\u3002",long:!0}),T.default.createElement(fe,{as:"p",s:"\u30B2\u30FC\u30E0\u306E {\u4E2D|\u306A\u304B}\u306E {\u5F62|\u304B\u305F\u3061}\u30FB{\u97F3|\u304A\u3068}\u30FB{\u52D5|\u3046\u3054}\u304B\u3057{\u65B9|\u304B\u305F}\u306F\u3001\u308F\u304B\u308A\u3084\u3059\u304F \u304B\u3093\u305F\u3093\u306B \u3057\u305F \u3082\u306E\u3067\u3059\u3002{\u672C\u7269|\u307B\u3093\u3082\u306E}\u306E {\u796D|\u307E\u3064}\u308A\u3068\u306F \u3061\u304C\u3044\u307E\u3059\u3002{\u8A18\u9332|\u304D\u308D\u304F}\u306F \u3053\u306E \u30B9\u30DE\u30DB\u306A\u3069\u306E {\u4E2D|\u306A\u304B}\u3060\u3051\u306B \u306E\u3053\u308A\u307E\u3059\u3002",long:!0})),r==="select"&&T.default.createElement(To,{title:"{\u5834\u9762|\u3070\u3081\u3093}\u3092 \u3048\u3089\u3076",nav:T.default.createElement(Je,{className:"primary span",s:"\u25C0 \u3082\u3069\u308B",onClick:G})},T.default.createElement("div",{className:"list"},ds.map((H,j)=>T.default.createElement(Je,{key:H.id,s:`${j+1}\u3000${H.name}`,onClick:()=>M(j)})))),r==="play"&&(V==="sora"?T.default.createElement(L2,{key:l,done:D}):T.default.createElement("section",{className:"sheet "+V,key:l,inert:S?"":void 0},V==="town"&&T.default.createElement(T.default.Fragment,null,T.default.createElement(I2,{world:n,done:D})),V==="build"&&T.default.createElement(N2,{world:n,done:D}),V==="deco"&&T.default.createElement(D2,{world:n,pick:d,setPick:g,done:D}),V==="pull"&&T.default.createElement(U2,{world:n,done:D}),V==="turn"&&T.default.createElement(O2,{world:n,done:D}),V==="mirai"&&T.default.createElement(k2,{world:n,pick:_,setPick:x,act:v,setAct:u,done:D}))),r==="play"&&V==="town"&&T.default.createElement("button",{type:"button",className:"zbtn",inert:S?"":void 0,onClick:()=>A(!0)},T.default.createElement(fe,{s:"\u{1F4D8} \u305A\u304B\u3093"})),r==="result"&&T.default.createElement(To,{title:"\u308F\u305F\u3057\u306E \u307F\u3089\u3044{\u927E|\u307B\u3053}",nav:T.default.createElement(T.default.Fragment,null,T.default.createElement(Je,{s:"\u25C0 \u3082\u3069\u308B",onClick:()=>M(6)}),T.default.createElement(Je,{className:"primary",s:"{\u672C\u5F53|\u307B\u3093\u3068\u3046}\u306E \u304A{\u8A71|\u306F\u306A\u3057} \u25B6",onClick:()=>N("story")}))},T.default.createElement("div",{className:"mycard"},Tu.filter(H=>_.includes(H.id)).map(H=>T.default.createElement("p",{key:H.id},T.default.createElement("em",null,H.icon)," ",T.default.createElement(fe,{s:H.name}))),v[0]&&T.default.createElement(fe,{as:"p",s:"{\u4ECA\u65E5|\u304D\u3087\u3046}\u304B\u3089\uFF1A"+v[0],long:!0})),T.default.createElement(fe,{as:"h3",s:`\u30B9\u30BF\u30F3\u30D7 ${h.length} / ${Ba.length}`}),T.default.createElement("ul",{className:"stamps"},Ba.map(H=>T.default.createElement("li",{key:H.id,className:h.includes(H.id)?"on":""},T.default.createElement("b",null,h.includes(H.id)?"\u{1F3EE}":"\u30FB"),T.default.createElement(fe,{s:H.name})))),h.length===Ba.length&&T.default.createElement(fe,{as:"p",className:"ask",s:"\u305C\u3093\u3076 \u305D\u308D\u3063\u305F\uFF01 {\u82B1\u706B|\u306F\u306A\u3073}\u306E \u304B\u308F\u308A\u306B {\u7D19|\u304B\u307F}\u3075\u3076\u304D\u3067 \u304A\u3044\u308F\u3044\uFF01",long:!0})),r==="story"&&T.default.createElement(To,{key:b,title:fs[b].h,nav:T.default.createElement(T.default.Fragment,null,T.default.createElement(Je,{s:"\u25C0 \u3082\u3069\u308B",onClick:()=>b?C(b-1):s("result")}),T.default.createElement(Je,{className:"primary",s:b<fs.length-1?"\u3064\u304E\u3078 \u25B6":"{\u51FA|\u3067}\u3069\u3053\u308D \u25B6",onClick:()=>b<fs.length-1?C(b+1):s("sources")}))},T.default.createElement(fe,{as:"p",s:fs[b].t,long:!0}),T.default.createElement("p",{className:"page"},b+1," / ",fs.length)),r==="sources"&&T.default.createElement(To,{title:"{\u51FA\u5178|\u3057\u3085\u3063\u3066\u3093}\u3068 {\u53C2\u8003|\u3055\u3093\u3053\u3046} {\u8CC7\u6599|\u3057\u308A\u3087\u3046}",nav:T.default.createElement("div",{className:"grid4"},T.default.createElement(Je,{s:"\u25C0 \u3082\u3069\u308B",onClick:()=>{s("story"),C(fs.length-1)}}),T.default.createElement("button",{type:"button",className:"gb","aria-label":"\u30BF\u30A4\u30C8\u30EB\u753B\u9762\u306B\u3082\u3069\u308B",onClick:G},"\u{1F3E0} \u30DB\u30FC\u30E0"),T.default.createElement(Je,{className:"primary",s:"\u3082\u3046{\u4E00\u5EA6|\u3044\u3061\u3069}",onClick:()=>M(0)}),J)},T.default.createElement("ul",{className:"src"},M_.map(([H,j])=>T.default.createElement("li",{key:j},T.default.createElement("a",{href:j,target:"_blank",rel:"noopener noreferrer"},H)))),T.default.createElement(fe,{as:"p",className:"small",s:"{\u97F3|\u304A\u3068}\u30FB{\u7D75|\u3048}\u30FB3D\u306E {\u5F62|\u304B\u305F\u3061}\u306F\u3001\u3053\u306E \u30B2\u30FC\u30E0\u306E \u305F\u3081\u306B {\u4F5C|\u3064\u304F}\u3063\u305F \u3082\u306E\u3067\u3059\u3002",long:!0})),r==="play"&&V==="mirai"&&_.includes("kotoba")&&T.default.createElement("div",{className:"kotoba-chips","aria-label":"\u3057\u307E\u304F\u3068\u3045\u3070"},["\u306F\u3044\u3055\u3044","\u306B\u3075\u3047\u30FC\u3067\u30FC\u3073\u308B","\u3081\u3093\u305D\u30FC\u308C","\u3061\u3085\u3089"].map(H=>T.default.createElement("span",{key:H},H))),S&&T.default.createElement("div",{className:"modal",role:"dialog","aria-modal":"true","aria-label":"\u4EAC\u90FD\u305A\u304B\u3093"},T.default.createElement("div",null,T.default.createElement(fe,{as:"h2",s:"{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u305A\u304B\u3093"}),T.default.createElement(b_,{className:"scroll"},Tp.map(H=>T.default.createElement("div",{key:H.id},T.default.createElement(fe,{as:"h3",s:H.name}),T.default.createElement(fe,{as:"p",s:H.text,long:!0}))),T.default.createElement(fe,{as:"p",s:"{\u4EAC\u90FD|\u304D\u3087\u3046\u3068}\u306E {\u753A|\u307E\u3061}\u306F\u3001{\u6614|\u3080\u304B\u3057}\u306E {\u90FD|\u307F\u3084\u3053}\u300C{\u5E73\u5B89\u4EAC|\u3078\u3044\u3042\u3093\u304D\u3087\u3046}\u300D\u304B\u3089 \u3064\u3065\u3044\u3066 \u3044\u308B\u3088\u3002794{\u5E74|\u306D\u3093}\u306B \u3067\u304D\u307E\u3057\u305F\u3002",long:!0})),T.default.createElement(Je,{className:"primary",s:"\u3068\u3058\u308B",onClick:()=>A(!1)}))))}var A_=()=>{window.LabCore.init(),(0,R_.createRoot)(document.getElementById("game-root")).render(C_.default.createElement(Ap,null))};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",A_):A_();})();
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
