var DT=Object.defineProperty;var NT=(n,e,t)=>e in n?DT(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Ce=(n,e,t)=>NT(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();function IT(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var sS={exports:{}},Ud={},oS={exports:{}},nt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var tc=Symbol.for("react.element"),UT=Symbol.for("react.portal"),OT=Symbol.for("react.fragment"),FT=Symbol.for("react.strict_mode"),kT=Symbol.for("react.profiler"),BT=Symbol.for("react.provider"),zT=Symbol.for("react.context"),HT=Symbol.for("react.forward_ref"),GT=Symbol.for("react.suspense"),VT=Symbol.for("react.memo"),WT=Symbol.for("react.lazy"),d0=Symbol.iterator;function XT(n){return n===null||typeof n!="object"?null:(n=d0&&n[d0]||n["@@iterator"],typeof n=="function"?n:null)}var aS={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},lS=Object.assign,uS={};function xl(n,e,t){this.props=n,this.context=e,this.refs=uS,this.updater=t||aS}xl.prototype.isReactComponent={};xl.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};xl.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function cS(){}cS.prototype=xl.prototype;function Tg(n,e,t){this.props=n,this.context=e,this.refs=uS,this.updater=t||aS}var wg=Tg.prototype=new cS;wg.constructor=Tg;lS(wg,xl.prototype);wg.isPureReactComponent=!0;var h0=Array.isArray,fS=Object.prototype.hasOwnProperty,Ag={current:null},dS={key:!0,ref:!0,__self:!0,__source:!0};function hS(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)fS.call(e,i)&&!dS.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:tc,type:n,key:s,ref:o,props:r,_owner:Ag.current}}function YT(n,e){return{$$typeof:tc,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Rg(n){return typeof n=="object"&&n!==null&&n.$$typeof===tc}function qT(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var p0=/\/+/g;function oh(n,e){return typeof n=="object"&&n!==null&&n.key!=null?qT(""+n.key):e.toString(36)}function hf(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case tc:case UT:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+oh(o,0):i,h0(r)?(t="",n!=null&&(t=n.replace(p0,"$&/")+"/"),hf(r,e,t,"",function(u){return u})):r!=null&&(Rg(r)&&(r=YT(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(p0,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",h0(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+oh(s,a);o+=hf(s,e,t,l,r)}else if(l=XT(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+oh(s,a++),o+=hf(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function pc(n,e,t){if(n==null)return n;var i=[],r=0;return hf(n,i,"","",function(s){return e.call(t,s,r++)}),i}function $T(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var li={current:null},pf={transition:null},KT={ReactCurrentDispatcher:li,ReactCurrentBatchConfig:pf,ReactCurrentOwner:Ag};function pS(){throw Error("act(...) is not supported in production builds of React.")}nt.Children={map:pc,forEach:function(n,e,t){pc(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return pc(n,function(){e++}),e},toArray:function(n){return pc(n,function(e){return e})||[]},only:function(n){if(!Rg(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};nt.Component=xl;nt.Fragment=OT;nt.Profiler=kT;nt.PureComponent=Tg;nt.StrictMode=FT;nt.Suspense=GT;nt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=KT;nt.act=pS;nt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=lS({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Ag.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)fS.call(e,l)&&!dS.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:tc,type:n.type,key:r,ref:s,props:i,_owner:o}};nt.createContext=function(n){return n={$$typeof:zT,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:BT,_context:n},n.Consumer=n};nt.createElement=hS;nt.createFactory=function(n){var e=hS.bind(null,n);return e.type=n,e};nt.createRef=function(){return{current:null}};nt.forwardRef=function(n){return{$$typeof:HT,render:n}};nt.isValidElement=Rg;nt.lazy=function(n){return{$$typeof:WT,_payload:{_status:-1,_result:n},_init:$T}};nt.memo=function(n,e){return{$$typeof:VT,type:n,compare:e===void 0?null:e}};nt.startTransition=function(n){var e=pf.transition;pf.transition={};try{n()}finally{pf.transition=e}};nt.unstable_act=pS;nt.useCallback=function(n,e){return li.current.useCallback(n,e)};nt.useContext=function(n){return li.current.useContext(n)};nt.useDebugValue=function(){};nt.useDeferredValue=function(n){return li.current.useDeferredValue(n)};nt.useEffect=function(n,e){return li.current.useEffect(n,e)};nt.useId=function(){return li.current.useId()};nt.useImperativeHandle=function(n,e,t){return li.current.useImperativeHandle(n,e,t)};nt.useInsertionEffect=function(n,e){return li.current.useInsertionEffect(n,e)};nt.useLayoutEffect=function(n,e){return li.current.useLayoutEffect(n,e)};nt.useMemo=function(n,e){return li.current.useMemo(n,e)};nt.useReducer=function(n,e,t){return li.current.useReducer(n,e,t)};nt.useRef=function(n){return li.current.useRef(n)};nt.useState=function(n){return li.current.useState(n)};nt.useSyncExternalStore=function(n,e,t){return li.current.useSyncExternalStore(n,e,t)};nt.useTransition=function(){return li.current.useTransition()};nt.version="18.3.1";oS.exports=nt;var ai=oS.exports;const ZT=IT(ai);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var QT=ai,jT=Symbol.for("react.element"),JT=Symbol.for("react.fragment"),e1=Object.prototype.hasOwnProperty,t1=QT.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,n1={key:!0,ref:!0,__self:!0,__source:!0};function mS(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)e1.call(e,i)&&!n1.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:jT,type:n,key:s,ref:o,props:r,_owner:t1.current}}Ud.Fragment=JT;Ud.jsx=mS;Ud.jsxs=mS;sS.exports=Ud;var se=sS.exports,gS={exports:{}},Ki={},_S={exports:{}},vS={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(B,O){var C=B.length;B.push(O);e:for(;0<C;){var Z=C-1>>>1,ce=B[Z];if(0<r(ce,O))B[Z]=O,B[C]=ce,C=Z;else break e}}function t(B){return B.length===0?null:B[0]}function i(B){if(B.length===0)return null;var O=B[0],C=B.pop();if(C!==O){B[0]=C;e:for(var Z=0,ce=B.length,Ue=ce>>>1;Z<Ue;){var q=2*(Z+1)-1,ue=B[q],Se=q+1,Te=B[Se];if(0>r(ue,C))Se<ce&&0>r(Te,ue)?(B[Z]=Te,B[Se]=C,Z=Se):(B[Z]=ue,B[q]=C,Z=q);else if(Se<ce&&0>r(Te,C))B[Z]=Te,B[Se]=C,Z=Se;else break e}}return O}function r(B,O){var C=B.sortIndex-O.sortIndex;return C!==0?C:B.id-O.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,h=null,f=3,d=!1,g=!1,x=!1,_=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(B){for(var O=t(u);O!==null;){if(O.callback===null)i(u);else if(O.startTime<=B)i(u),O.sortIndex=O.expirationTime,e(l,O);else break;O=t(u)}}function S(B){if(x=!1,y(B),!g)if(t(l)!==null)g=!0,X(E);else{var O=t(u);O!==null&&k(S,O.startTime-B)}}function E(B,O){g=!1,x&&(x=!1,p(M),M=-1),d=!0;var C=f;try{for(y(O),h=t(l);h!==null&&(!(h.expirationTime>O)||B&&!N());){var Z=h.callback;if(typeof Z=="function"){h.callback=null,f=h.priorityLevel;var ce=Z(h.expirationTime<=O);O=n.unstable_now(),typeof ce=="function"?h.callback=ce:h===t(l)&&i(l),y(O)}else i(l);h=t(l)}if(h!==null)var Ue=!0;else{var q=t(u);q!==null&&k(S,q.startTime-O),Ue=!1}return Ue}finally{h=null,f=C,d=!1}}var T=!1,v=null,M=-1,P=5,R=-1;function N(){return!(n.unstable_now()-R<P)}function I(){if(v!==null){var B=n.unstable_now();R=B;var O=!0;try{O=v(!0,B)}finally{O?H():(T=!1,v=null)}}else T=!1}var H;if(typeof m=="function")H=function(){m(I)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,V=L.port2;L.port1.onmessage=I,H=function(){V.postMessage(null)}}else H=function(){_(I,0)};function X(B){v=B,T||(T=!0,H())}function k(B,O){M=_(function(){B(n.unstable_now())},O)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(B){B.callback=null},n.unstable_continueExecution=function(){g||d||(g=!0,X(E))},n.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<B?Math.floor(1e3/B):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(B){switch(f){case 1:case 2:case 3:var O=3;break;default:O=f}var C=f;f=O;try{return B()}finally{f=C}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(B,O){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var C=f;f=B;try{return O()}finally{f=C}},n.unstable_scheduleCallback=function(B,O,C){var Z=n.unstable_now();switch(typeof C=="object"&&C!==null?(C=C.delay,C=typeof C=="number"&&0<C?Z+C:Z):C=Z,B){case 1:var ce=-1;break;case 2:ce=250;break;case 5:ce=1073741823;break;case 4:ce=1e4;break;default:ce=5e3}return ce=C+ce,B={id:c++,callback:O,priorityLevel:B,startTime:C,expirationTime:ce,sortIndex:-1},C>Z?(B.sortIndex=C,e(u,B),t(l)===null&&B===t(u)&&(x?(p(M),M=-1):x=!0,k(S,C-Z))):(B.sortIndex=ce,e(l,B),g||d||(g=!0,X(E))),B},n.unstable_shouldYield=N,n.unstable_wrapCallback=function(B){var O=f;return function(){var C=f;f=O;try{return B.apply(this,arguments)}finally{f=C}}}})(vS);_S.exports=vS;var i1=_S.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var r1=ai,Yi=i1;function he(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var xS=new Set,Eu={};function ta(n,e){tl(n,e),tl(n+"Capture",e)}function tl(n,e){for(Eu[n]=e,n=0;n<e.length;n++)xS.add(e[n])}var ds=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Sp=Object.prototype.hasOwnProperty,s1=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m0={},g0={};function o1(n){return Sp.call(g0,n)?!0:Sp.call(m0,n)?!1:s1.test(n)?g0[n]=!0:(m0[n]=!0,!1)}function a1(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function l1(n,e,t,i){if(e===null||typeof e>"u"||a1(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function ui(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var Un={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){Un[n]=new ui(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];Un[e]=new ui(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){Un[n]=new ui(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){Un[n]=new ui(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){Un[n]=new ui(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){Un[n]=new ui(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){Un[n]=new ui(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){Un[n]=new ui(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){Un[n]=new ui(n,5,!1,n.toLowerCase(),null,!1,!1)});var Cg=/[\-:]([a-z])/g;function bg(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(Cg,bg);Un[e]=new ui(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(Cg,bg);Un[e]=new ui(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(Cg,bg);Un[e]=new ui(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){Un[n]=new ui(n,1,!1,n.toLowerCase(),null,!1,!1)});Un.xlinkHref=new ui("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){Un[n]=new ui(n,1,!1,n.toLowerCase(),null,!0,!0)});function Pg(n,e,t,i){var r=Un.hasOwnProperty(e)?Un[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(l1(e,t,r,i)&&(t=null),i||r===null?o1(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var xs=r1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,mc=Symbol.for("react.element"),Aa=Symbol.for("react.portal"),Ra=Symbol.for("react.fragment"),Lg=Symbol.for("react.strict_mode"),yp=Symbol.for("react.profiler"),SS=Symbol.for("react.provider"),yS=Symbol.for("react.context"),Dg=Symbol.for("react.forward_ref"),Mp=Symbol.for("react.suspense"),Ep=Symbol.for("react.suspense_list"),Ng=Symbol.for("react.memo"),Ls=Symbol.for("react.lazy"),MS=Symbol.for("react.offscreen"),_0=Symbol.iterator;function wl(n){return n===null||typeof n!="object"?null:(n=_0&&n[_0]||n["@@iterator"],typeof n=="function"?n:null)}var Xt=Object.assign,ah;function Gl(n){if(ah===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);ah=e&&e[1]||""}return`
`+ah+n}var lh=!1;function uh(n,e){if(!n||lh)return"";lh=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{lh=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Gl(n):""}function u1(n){switch(n.tag){case 5:return Gl(n.type);case 16:return Gl("Lazy");case 13:return Gl("Suspense");case 19:return Gl("SuspenseList");case 0:case 2:case 15:return n=uh(n.type,!1),n;case 11:return n=uh(n.type.render,!1),n;case 1:return n=uh(n.type,!0),n;default:return""}}function Tp(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Ra:return"Fragment";case Aa:return"Portal";case yp:return"Profiler";case Lg:return"StrictMode";case Mp:return"Suspense";case Ep:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case yS:return(n.displayName||"Context")+".Consumer";case SS:return(n._context.displayName||"Context")+".Provider";case Dg:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Ng:return e=n.displayName||null,e!==null?e:Tp(n.type)||"Memo";case Ls:e=n._payload,n=n._init;try{return Tp(n(e))}catch{}}return null}function c1(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Tp(e);case 8:return e===Lg?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function io(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function ES(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function f1(n){var e=ES(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function gc(n){n._valueTracker||(n._valueTracker=f1(n))}function TS(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=ES(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Gf(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function wp(n,e){var t=e.checked;return Xt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function v0(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=io(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function wS(n,e){e=e.checked,e!=null&&Pg(n,"checked",e,!1)}function Ap(n,e){wS(n,e);var t=io(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Rp(n,e.type,t):e.hasOwnProperty("defaultValue")&&Rp(n,e.type,io(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function x0(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Rp(n,e,t){(e!=="number"||Gf(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Vl=Array.isArray;function Ha(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+io(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Cp(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(he(91));return Xt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function S0(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(he(92));if(Vl(t)){if(1<t.length)throw Error(he(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:io(t)}}function AS(n,e){var t=io(e.value),i=io(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function y0(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function RS(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function bp(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?RS(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var _c,CS=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(_c=_c||document.createElement("div"),_c.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=_c.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Tu(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var nu={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},d1=["Webkit","ms","Moz","O"];Object.keys(nu).forEach(function(n){d1.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),nu[e]=nu[n]})});function bS(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||nu.hasOwnProperty(n)&&nu[n]?(""+e).trim():e+"px"}function PS(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=bS(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var h1=Xt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Pp(n,e){if(e){if(h1[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(he(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(he(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(he(61))}if(e.style!=null&&typeof e.style!="object")throw Error(he(62))}}function Lp(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Dp=null;function Ig(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Np=null,Ga=null,Va=null;function M0(n){if(n=rc(n)){if(typeof Np!="function")throw Error(he(280));var e=n.stateNode;e&&(e=zd(e),Np(n.stateNode,n.type,e))}}function LS(n){Ga?Va?Va.push(n):Va=[n]:Ga=n}function DS(){if(Ga){var n=Ga,e=Va;if(Va=Ga=null,M0(n),e)for(n=0;n<e.length;n++)M0(e[n])}}function NS(n,e){return n(e)}function IS(){}var ch=!1;function US(n,e,t){if(ch)return n(e,t);ch=!0;try{return NS(n,e,t)}finally{ch=!1,(Ga!==null||Va!==null)&&(IS(),DS())}}function wu(n,e){var t=n.stateNode;if(t===null)return null;var i=zd(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(he(231,e,typeof t));return t}var Ip=!1;if(ds)try{var Al={};Object.defineProperty(Al,"passive",{get:function(){Ip=!0}}),window.addEventListener("test",Al,Al),window.removeEventListener("test",Al,Al)}catch{Ip=!1}function p1(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var iu=!1,Vf=null,Wf=!1,Up=null,m1={onError:function(n){iu=!0,Vf=n}};function g1(n,e,t,i,r,s,o,a,l){iu=!1,Vf=null,p1.apply(m1,arguments)}function _1(n,e,t,i,r,s,o,a,l){if(g1.apply(this,arguments),iu){if(iu){var u=Vf;iu=!1,Vf=null}else throw Error(he(198));Wf||(Wf=!0,Up=u)}}function na(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function OS(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function E0(n){if(na(n)!==n)throw Error(he(188))}function v1(n){var e=n.alternate;if(!e){if(e=na(n),e===null)throw Error(he(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return E0(r),n;if(s===i)return E0(r),e;s=s.sibling}throw Error(he(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(he(189))}}if(t.alternate!==i)throw Error(he(190))}if(t.tag!==3)throw Error(he(188));return t.stateNode.current===t?n:e}function FS(n){return n=v1(n),n!==null?kS(n):null}function kS(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=kS(n);if(e!==null)return e;n=n.sibling}return null}var BS=Yi.unstable_scheduleCallback,T0=Yi.unstable_cancelCallback,x1=Yi.unstable_shouldYield,S1=Yi.unstable_requestPaint,tn=Yi.unstable_now,y1=Yi.unstable_getCurrentPriorityLevel,Ug=Yi.unstable_ImmediatePriority,zS=Yi.unstable_UserBlockingPriority,Xf=Yi.unstable_NormalPriority,M1=Yi.unstable_LowPriority,HS=Yi.unstable_IdlePriority,Od=null,zr=null;function E1(n){if(zr&&typeof zr.onCommitFiberRoot=="function")try{zr.onCommitFiberRoot(Od,n,void 0,(n.current.flags&128)===128)}catch{}}var Tr=Math.clz32?Math.clz32:A1,T1=Math.log,w1=Math.LN2;function A1(n){return n>>>=0,n===0?32:31-(T1(n)/w1|0)|0}var vc=64,xc=4194304;function Wl(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Yf(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=Wl(a):(s&=o,s!==0&&(i=Wl(s)))}else o=t&~r,o!==0?i=Wl(o):s!==0&&(i=Wl(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Tr(e),r=1<<t,i|=n[t],e&=~r;return i}function R1(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function C1(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Tr(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=R1(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function Op(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function GS(){var n=vc;return vc<<=1,!(vc&4194240)&&(vc=64),n}function fh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function nc(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Tr(e),n[e]=t}function b1(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Tr(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Og(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Tr(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var Tt=0;function VS(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var WS,Fg,XS,YS,qS,Fp=!1,Sc=[],Xs=null,Ys=null,qs=null,Au=new Map,Ru=new Map,Ns=[],P1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function w0(n,e){switch(n){case"focusin":case"focusout":Xs=null;break;case"dragenter":case"dragleave":Ys=null;break;case"mouseover":case"mouseout":qs=null;break;case"pointerover":case"pointerout":Au.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ru.delete(e.pointerId)}}function Rl(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=rc(e),e!==null&&Fg(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function L1(n,e,t,i,r){switch(e){case"focusin":return Xs=Rl(Xs,n,e,t,i,r),!0;case"dragenter":return Ys=Rl(Ys,n,e,t,i,r),!0;case"mouseover":return qs=Rl(qs,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Au.set(s,Rl(Au.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ru.set(s,Rl(Ru.get(s)||null,n,e,t,i,r)),!0}return!1}function $S(n){var e=Co(n.target);if(e!==null){var t=na(e);if(t!==null){if(e=t.tag,e===13){if(e=OS(t),e!==null){n.blockedOn=e,qS(n.priority,function(){XS(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function mf(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=kp(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Dp=i,t.target.dispatchEvent(i),Dp=null}else return e=rc(t),e!==null&&Fg(e),n.blockedOn=t,!1;e.shift()}return!0}function A0(n,e,t){mf(n)&&t.delete(e)}function D1(){Fp=!1,Xs!==null&&mf(Xs)&&(Xs=null),Ys!==null&&mf(Ys)&&(Ys=null),qs!==null&&mf(qs)&&(qs=null),Au.forEach(A0),Ru.forEach(A0)}function Cl(n,e){n.blockedOn===e&&(n.blockedOn=null,Fp||(Fp=!0,Yi.unstable_scheduleCallback(Yi.unstable_NormalPriority,D1)))}function Cu(n){function e(r){return Cl(r,n)}if(0<Sc.length){Cl(Sc[0],n);for(var t=1;t<Sc.length;t++){var i=Sc[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Xs!==null&&Cl(Xs,n),Ys!==null&&Cl(Ys,n),qs!==null&&Cl(qs,n),Au.forEach(e),Ru.forEach(e),t=0;t<Ns.length;t++)i=Ns[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Ns.length&&(t=Ns[0],t.blockedOn===null);)$S(t),t.blockedOn===null&&Ns.shift()}var Wa=xs.ReactCurrentBatchConfig,qf=!0;function N1(n,e,t,i){var r=Tt,s=Wa.transition;Wa.transition=null;try{Tt=1,kg(n,e,t,i)}finally{Tt=r,Wa.transition=s}}function I1(n,e,t,i){var r=Tt,s=Wa.transition;Wa.transition=null;try{Tt=4,kg(n,e,t,i)}finally{Tt=r,Wa.transition=s}}function kg(n,e,t,i){if(qf){var r=kp(n,e,t,i);if(r===null)yh(n,e,i,$f,t),w0(n,i);else if(L1(r,n,e,t,i))i.stopPropagation();else if(w0(n,i),e&4&&-1<P1.indexOf(n)){for(;r!==null;){var s=rc(r);if(s!==null&&WS(s),s=kp(n,e,t,i),s===null&&yh(n,e,i,$f,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else yh(n,e,i,null,t)}}var $f=null;function kp(n,e,t,i){if($f=null,n=Ig(i),n=Co(n),n!==null)if(e=na(n),e===null)n=null;else if(t=e.tag,t===13){if(n=OS(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return $f=n,null}function KS(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(y1()){case Ug:return 1;case zS:return 4;case Xf:case M1:return 16;case HS:return 536870912;default:return 16}default:return 16}}var Os=null,Bg=null,gf=null;function ZS(){if(gf)return gf;var n,e=Bg,t=e.length,i,r="value"in Os?Os.value:Os.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return gf=r.slice(n,1<i?1-i:void 0)}function _f(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function yc(){return!0}function R0(){return!1}function Zi(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?yc:R0,this.isPropagationStopped=R0,this}return Xt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=yc)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=yc)},persist:function(){},isPersistent:yc}),e}var Sl={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},zg=Zi(Sl),ic=Xt({},Sl,{view:0,detail:0}),U1=Zi(ic),dh,hh,bl,Fd=Xt({},ic,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Hg,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==bl&&(bl&&n.type==="mousemove"?(dh=n.screenX-bl.screenX,hh=n.screenY-bl.screenY):hh=dh=0,bl=n),dh)},movementY:function(n){return"movementY"in n?n.movementY:hh}}),C0=Zi(Fd),O1=Xt({},Fd,{dataTransfer:0}),F1=Zi(O1),k1=Xt({},ic,{relatedTarget:0}),ph=Zi(k1),B1=Xt({},Sl,{animationName:0,elapsedTime:0,pseudoElement:0}),z1=Zi(B1),H1=Xt({},Sl,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),G1=Zi(H1),V1=Xt({},Sl,{data:0}),b0=Zi(V1),W1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},X1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Y1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function q1(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=Y1[n])?!!e[n]:!1}function Hg(){return q1}var $1=Xt({},ic,{key:function(n){if(n.key){var e=W1[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=_f(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?X1[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Hg,charCode:function(n){return n.type==="keypress"?_f(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?_f(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),K1=Zi($1),Z1=Xt({},Fd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),P0=Zi(Z1),Q1=Xt({},ic,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Hg}),j1=Zi(Q1),J1=Xt({},Sl,{propertyName:0,elapsedTime:0,pseudoElement:0}),ew=Zi(J1),tw=Xt({},Fd,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),nw=Zi(tw),iw=[9,13,27,32],Gg=ds&&"CompositionEvent"in window,ru=null;ds&&"documentMode"in document&&(ru=document.documentMode);var rw=ds&&"TextEvent"in window&&!ru,QS=ds&&(!Gg||ru&&8<ru&&11>=ru),L0=" ",D0=!1;function jS(n,e){switch(n){case"keyup":return iw.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function JS(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ca=!1;function sw(n,e){switch(n){case"compositionend":return JS(e);case"keypress":return e.which!==32?null:(D0=!0,L0);case"textInput":return n=e.data,n===L0&&D0?null:n;default:return null}}function ow(n,e){if(Ca)return n==="compositionend"||!Gg&&jS(n,e)?(n=ZS(),gf=Bg=Os=null,Ca=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return QS&&e.locale!=="ko"?null:e.data;default:return null}}var aw={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function N0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!aw[n.type]:e==="textarea"}function ey(n,e,t,i){LS(i),e=Kf(e,"onChange"),0<e.length&&(t=new zg("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var su=null,bu=null;function lw(n){fy(n,0)}function kd(n){var e=La(n);if(TS(e))return n}function uw(n,e){if(n==="change")return e}var ty=!1;if(ds){var mh;if(ds){var gh="oninput"in document;if(!gh){var I0=document.createElement("div");I0.setAttribute("oninput","return;"),gh=typeof I0.oninput=="function"}mh=gh}else mh=!1;ty=mh&&(!document.documentMode||9<document.documentMode)}function U0(){su&&(su.detachEvent("onpropertychange",ny),bu=su=null)}function ny(n){if(n.propertyName==="value"&&kd(bu)){var e=[];ey(e,bu,n,Ig(n)),US(lw,e)}}function cw(n,e,t){n==="focusin"?(U0(),su=e,bu=t,su.attachEvent("onpropertychange",ny)):n==="focusout"&&U0()}function fw(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return kd(bu)}function dw(n,e){if(n==="click")return kd(e)}function hw(n,e){if(n==="input"||n==="change")return kd(e)}function pw(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Ar=typeof Object.is=="function"?Object.is:pw;function Pu(n,e){if(Ar(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Sp.call(e,r)||!Ar(n[r],e[r]))return!1}return!0}function O0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function F0(n,e){var t=O0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=O0(t)}}function iy(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?iy(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function ry(){for(var n=window,e=Gf();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Gf(n.document)}return e}function Vg(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function mw(n){var e=ry(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&iy(t.ownerDocument.documentElement,t)){if(i!==null&&Vg(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=F0(t,s);var o=F0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var gw=ds&&"documentMode"in document&&11>=document.documentMode,ba=null,Bp=null,ou=null,zp=!1;function k0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;zp||ba==null||ba!==Gf(i)||(i=ba,"selectionStart"in i&&Vg(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ou&&Pu(ou,i)||(ou=i,i=Kf(Bp,"onSelect"),0<i.length&&(e=new zg("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=ba)))}function Mc(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Pa={animationend:Mc("Animation","AnimationEnd"),animationiteration:Mc("Animation","AnimationIteration"),animationstart:Mc("Animation","AnimationStart"),transitionend:Mc("Transition","TransitionEnd")},_h={},sy={};ds&&(sy=document.createElement("div").style,"AnimationEvent"in window||(delete Pa.animationend.animation,delete Pa.animationiteration.animation,delete Pa.animationstart.animation),"TransitionEvent"in window||delete Pa.transitionend.transition);function Bd(n){if(_h[n])return _h[n];if(!Pa[n])return n;var e=Pa[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in sy)return _h[n]=e[t];return n}var oy=Bd("animationend"),ay=Bd("animationiteration"),ly=Bd("animationstart"),uy=Bd("transitionend"),cy=new Map,B0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function co(n,e){cy.set(n,e),ta(e,[n])}for(var vh=0;vh<B0.length;vh++){var xh=B0[vh],_w=xh.toLowerCase(),vw=xh[0].toUpperCase()+xh.slice(1);co(_w,"on"+vw)}co(oy,"onAnimationEnd");co(ay,"onAnimationIteration");co(ly,"onAnimationStart");co("dblclick","onDoubleClick");co("focusin","onFocus");co("focusout","onBlur");co(uy,"onTransitionEnd");tl("onMouseEnter",["mouseout","mouseover"]);tl("onMouseLeave",["mouseout","mouseover"]);tl("onPointerEnter",["pointerout","pointerover"]);tl("onPointerLeave",["pointerout","pointerover"]);ta("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ta("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ta("onBeforeInput",["compositionend","keypress","textInput","paste"]);ta("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ta("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ta("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Xl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),xw=new Set("cancel close invalid load scroll toggle".split(" ").concat(Xl));function z0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,_1(i,e,void 0,n),n.currentTarget=null}function fy(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;z0(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;z0(r,a,u),s=l}}}if(Wf)throw n=Up,Wf=!1,Up=null,n}function Nt(n,e){var t=e[Xp];t===void 0&&(t=e[Xp]=new Set);var i=n+"__bubble";t.has(i)||(dy(e,n,2,!1),t.add(i))}function Sh(n,e,t){var i=0;e&&(i|=4),dy(t,n,i,e)}var Ec="_reactListening"+Math.random().toString(36).slice(2);function Lu(n){if(!n[Ec]){n[Ec]=!0,xS.forEach(function(t){t!=="selectionchange"&&(xw.has(t)||Sh(t,!1,n),Sh(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Ec]||(e[Ec]=!0,Sh("selectionchange",!1,e))}}function dy(n,e,t,i){switch(KS(e)){case 1:var r=N1;break;case 4:r=I1;break;default:r=kg}t=r.bind(null,e,t,n),r=void 0,!Ip||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function yh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Co(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}US(function(){var u=s,c=Ig(t),h=[];e:{var f=cy.get(n);if(f!==void 0){var d=zg,g=n;switch(n){case"keypress":if(_f(t)===0)break e;case"keydown":case"keyup":d=K1;break;case"focusin":g="focus",d=ph;break;case"focusout":g="blur",d=ph;break;case"beforeblur":case"afterblur":d=ph;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=C0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=F1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=j1;break;case oy:case ay:case ly:d=z1;break;case uy:d=ew;break;case"scroll":d=U1;break;case"wheel":d=nw;break;case"copy":case"cut":case"paste":d=G1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=P0}var x=(e&4)!==0,_=!x&&n==="scroll",p=x?f!==null?f+"Capture":null:f;x=[];for(var m=u,y;m!==null;){y=m;var S=y.stateNode;if(y.tag===5&&S!==null&&(y=S,p!==null&&(S=wu(m,p),S!=null&&x.push(Du(m,S,y)))),_)break;m=m.return}0<x.length&&(f=new d(f,g,null,t,c),h.push({event:f,listeners:x}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",d=n==="mouseout"||n==="pointerout",f&&t!==Dp&&(g=t.relatedTarget||t.fromElement)&&(Co(g)||g[hs]))break e;if((d||f)&&(f=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,d?(g=t.relatedTarget||t.toElement,d=u,g=g?Co(g):null,g!==null&&(_=na(g),g!==_||g.tag!==5&&g.tag!==6)&&(g=null)):(d=null,g=u),d!==g)){if(x=C0,S="onMouseLeave",p="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(x=P0,S="onPointerLeave",p="onPointerEnter",m="pointer"),_=d==null?f:La(d),y=g==null?f:La(g),f=new x(S,m+"leave",d,t,c),f.target=_,f.relatedTarget=y,S=null,Co(c)===u&&(x=new x(p,m+"enter",g,t,c),x.target=y,x.relatedTarget=_,S=x),_=S,d&&g)t:{for(x=d,p=g,m=0,y=x;y;y=oa(y))m++;for(y=0,S=p;S;S=oa(S))y++;for(;0<m-y;)x=oa(x),m--;for(;0<y-m;)p=oa(p),y--;for(;m--;){if(x===p||p!==null&&x===p.alternate)break t;x=oa(x),p=oa(p)}x=null}else x=null;d!==null&&H0(h,f,d,x,!1),g!==null&&_!==null&&H0(h,_,g,x,!0)}}e:{if(f=u?La(u):window,d=f.nodeName&&f.nodeName.toLowerCase(),d==="select"||d==="input"&&f.type==="file")var E=uw;else if(N0(f))if(ty)E=hw;else{E=fw;var T=cw}else(d=f.nodeName)&&d.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(E=dw);if(E&&(E=E(n,u))){ey(h,E,t,c);break e}T&&T(n,f,u),n==="focusout"&&(T=f._wrapperState)&&T.controlled&&f.type==="number"&&Rp(f,"number",f.value)}switch(T=u?La(u):window,n){case"focusin":(N0(T)||T.contentEditable==="true")&&(ba=T,Bp=u,ou=null);break;case"focusout":ou=Bp=ba=null;break;case"mousedown":zp=!0;break;case"contextmenu":case"mouseup":case"dragend":zp=!1,k0(h,t,c);break;case"selectionchange":if(gw)break;case"keydown":case"keyup":k0(h,t,c)}var v;if(Gg)e:{switch(n){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else Ca?jS(n,t)&&(M="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(M="onCompositionStart");M&&(QS&&t.locale!=="ko"&&(Ca||M!=="onCompositionStart"?M==="onCompositionEnd"&&Ca&&(v=ZS()):(Os=c,Bg="value"in Os?Os.value:Os.textContent,Ca=!0)),T=Kf(u,M),0<T.length&&(M=new b0(M,n,null,t,c),h.push({event:M,listeners:T}),v?M.data=v:(v=JS(t),v!==null&&(M.data=v)))),(v=rw?sw(n,t):ow(n,t))&&(u=Kf(u,"onBeforeInput"),0<u.length&&(c=new b0("onBeforeInput","beforeinput",null,t,c),h.push({event:c,listeners:u}),c.data=v))}fy(h,e)})}function Du(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Kf(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=wu(n,t),s!=null&&i.unshift(Du(n,s,r)),s=wu(n,e),s!=null&&i.push(Du(n,s,r))),n=n.return}return i}function oa(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function H0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=wu(t,s),l!=null&&o.unshift(Du(t,l,a))):r||(l=wu(t,s),l!=null&&o.push(Du(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var Sw=/\r\n?/g,yw=/\u0000|\uFFFD/g;function G0(n){return(typeof n=="string"?n:""+n).replace(Sw,`
`).replace(yw,"")}function Tc(n,e,t){if(e=G0(e),G0(n)!==e&&t)throw Error(he(425))}function Zf(){}var Hp=null,Gp=null;function Vp(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Wp=typeof setTimeout=="function"?setTimeout:void 0,Mw=typeof clearTimeout=="function"?clearTimeout:void 0,V0=typeof Promise=="function"?Promise:void 0,Ew=typeof queueMicrotask=="function"?queueMicrotask:typeof V0<"u"?function(n){return V0.resolve(null).then(n).catch(Tw)}:Wp;function Tw(n){setTimeout(function(){throw n})}function Mh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Cu(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Cu(e)}function $s(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function W0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var yl=Math.random().toString(36).slice(2),Ir="__reactFiber$"+yl,Nu="__reactProps$"+yl,hs="__reactContainer$"+yl,Xp="__reactEvents$"+yl,ww="__reactListeners$"+yl,Aw="__reactHandles$"+yl;function Co(n){var e=n[Ir];if(e)return e;for(var t=n.parentNode;t;){if(e=t[hs]||t[Ir]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=W0(n);n!==null;){if(t=n[Ir])return t;n=W0(n)}return e}n=t,t=n.parentNode}return null}function rc(n){return n=n[Ir]||n[hs],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function La(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(he(33))}function zd(n){return n[Nu]||null}var Yp=[],Da=-1;function fo(n){return{current:n}}function It(n){0>Da||(n.current=Yp[Da],Yp[Da]=null,Da--)}function Dt(n,e){Da++,Yp[Da]=n.current,n.current=e}var ro={},Zn=fo(ro),gi=fo(!1),Wo=ro;function nl(n,e){var t=n.type.contextTypes;if(!t)return ro;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function _i(n){return n=n.childContextTypes,n!=null}function Qf(){It(gi),It(Zn)}function X0(n,e,t){if(Zn.current!==ro)throw Error(he(168));Dt(Zn,e),Dt(gi,t)}function hy(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(he(108,c1(n)||"Unknown",r));return Xt({},t,i)}function jf(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||ro,Wo=Zn.current,Dt(Zn,n),Dt(gi,gi.current),!0}function Y0(n,e,t){var i=n.stateNode;if(!i)throw Error(he(169));t?(n=hy(n,e,Wo),i.__reactInternalMemoizedMergedChildContext=n,It(gi),It(Zn),Dt(Zn,n)):It(gi),Dt(gi,t)}var Jr=null,Hd=!1,Eh=!1;function py(n){Jr===null?Jr=[n]:Jr.push(n)}function Rw(n){Hd=!0,py(n)}function ho(){if(!Eh&&Jr!==null){Eh=!0;var n=0,e=Tt;try{var t=Jr;for(Tt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}Jr=null,Hd=!1}catch(r){throw Jr!==null&&(Jr=Jr.slice(n+1)),BS(Ug,ho),r}finally{Tt=e,Eh=!1}}return null}var Na=[],Ia=0,Jf=null,ed=0,er=[],tr=0,Xo=null,rs=1,ss="";function Eo(n,e){Na[Ia++]=ed,Na[Ia++]=Jf,Jf=n,ed=e}function my(n,e,t){er[tr++]=rs,er[tr++]=ss,er[tr++]=Xo,Xo=n;var i=rs;n=ss;var r=32-Tr(i)-1;i&=~(1<<r),t+=1;var s=32-Tr(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,rs=1<<32-Tr(e)+r|t<<r|i,ss=s+n}else rs=1<<s|t<<r|i,ss=n}function Wg(n){n.return!==null&&(Eo(n,1),my(n,1,0))}function Xg(n){for(;n===Jf;)Jf=Na[--Ia],Na[Ia]=null,ed=Na[--Ia],Na[Ia]=null;for(;n===Xo;)Xo=er[--tr],er[tr]=null,ss=er[--tr],er[tr]=null,rs=er[--tr],er[tr]=null}var Vi=null,Bi=null,Ft=!1,Sr=null;function gy(n,e){var t=sr(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function q0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,Vi=n,Bi=$s(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,Vi=n,Bi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Xo!==null?{id:rs,overflow:ss}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=sr(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,Vi=n,Bi=null,!0):!1;default:return!1}}function qp(n){return(n.mode&1)!==0&&(n.flags&128)===0}function $p(n){if(Ft){var e=Bi;if(e){var t=e;if(!q0(n,e)){if(qp(n))throw Error(he(418));e=$s(t.nextSibling);var i=Vi;e&&q0(n,e)?gy(i,t):(n.flags=n.flags&-4097|2,Ft=!1,Vi=n)}}else{if(qp(n))throw Error(he(418));n.flags=n.flags&-4097|2,Ft=!1,Vi=n}}}function $0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Vi=n}function wc(n){if(n!==Vi)return!1;if(!Ft)return $0(n),Ft=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Vp(n.type,n.memoizedProps)),e&&(e=Bi)){if(qp(n))throw _y(),Error(he(418));for(;e;)gy(n,e),e=$s(e.nextSibling)}if($0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(he(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){Bi=$s(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}Bi=null}}else Bi=Vi?$s(n.stateNode.nextSibling):null;return!0}function _y(){for(var n=Bi;n;)n=$s(n.nextSibling)}function il(){Bi=Vi=null,Ft=!1}function Yg(n){Sr===null?Sr=[n]:Sr.push(n)}var Cw=xs.ReactCurrentBatchConfig;function Pl(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(he(309));var i=t.stateNode}if(!i)throw Error(he(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(he(284));if(!t._owner)throw Error(he(290,n))}return n}function Ac(n,e){throw n=Object.prototype.toString.call(e),Error(he(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function K0(n){var e=n._init;return e(n._payload)}function vy(n){function e(p,m){if(n){var y=p.deletions;y===null?(p.deletions=[m],p.flags|=16):y.push(m)}}function t(p,m){if(!n)return null;for(;m!==null;)e(p,m),m=m.sibling;return null}function i(p,m){for(p=new Map;m!==null;)m.key!==null?p.set(m.key,m):p.set(m.index,m),m=m.sibling;return p}function r(p,m){return p=js(p,m),p.index=0,p.sibling=null,p}function s(p,m,y){return p.index=y,n?(y=p.alternate,y!==null?(y=y.index,y<m?(p.flags|=2,m):y):(p.flags|=2,m)):(p.flags|=1048576,m)}function o(p){return n&&p.alternate===null&&(p.flags|=2),p}function a(p,m,y,S){return m===null||m.tag!==6?(m=Ph(y,p.mode,S),m.return=p,m):(m=r(m,y),m.return=p,m)}function l(p,m,y,S){var E=y.type;return E===Ra?c(p,m,y.props.children,S,y.key):m!==null&&(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Ls&&K0(E)===m.type)?(S=r(m,y.props),S.ref=Pl(p,m,y),S.return=p,S):(S=Tf(y.type,y.key,y.props,null,p.mode,S),S.ref=Pl(p,m,y),S.return=p,S)}function u(p,m,y,S){return m===null||m.tag!==4||m.stateNode.containerInfo!==y.containerInfo||m.stateNode.implementation!==y.implementation?(m=Lh(y,p.mode,S),m.return=p,m):(m=r(m,y.children||[]),m.return=p,m)}function c(p,m,y,S,E){return m===null||m.tag!==7?(m=Io(y,p.mode,S,E),m.return=p,m):(m=r(m,y),m.return=p,m)}function h(p,m,y){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Ph(""+m,p.mode,y),m.return=p,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case mc:return y=Tf(m.type,m.key,m.props,null,p.mode,y),y.ref=Pl(p,null,m),y.return=p,y;case Aa:return m=Lh(m,p.mode,y),m.return=p,m;case Ls:var S=m._init;return h(p,S(m._payload),y)}if(Vl(m)||wl(m))return m=Io(m,p.mode,y,null),m.return=p,m;Ac(p,m)}return null}function f(p,m,y,S){var E=m!==null?m.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return E!==null?null:a(p,m,""+y,S);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case mc:return y.key===E?l(p,m,y,S):null;case Aa:return y.key===E?u(p,m,y,S):null;case Ls:return E=y._init,f(p,m,E(y._payload),S)}if(Vl(y)||wl(y))return E!==null?null:c(p,m,y,S,null);Ac(p,y)}return null}function d(p,m,y,S,E){if(typeof S=="string"&&S!==""||typeof S=="number")return p=p.get(y)||null,a(m,p,""+S,E);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case mc:return p=p.get(S.key===null?y:S.key)||null,l(m,p,S,E);case Aa:return p=p.get(S.key===null?y:S.key)||null,u(m,p,S,E);case Ls:var T=S._init;return d(p,m,y,T(S._payload),E)}if(Vl(S)||wl(S))return p=p.get(y)||null,c(m,p,S,E,null);Ac(m,S)}return null}function g(p,m,y,S){for(var E=null,T=null,v=m,M=m=0,P=null;v!==null&&M<y.length;M++){v.index>M?(P=v,v=null):P=v.sibling;var R=f(p,v,y[M],S);if(R===null){v===null&&(v=P);break}n&&v&&R.alternate===null&&e(p,v),m=s(R,m,M),T===null?E=R:T.sibling=R,T=R,v=P}if(M===y.length)return t(p,v),Ft&&Eo(p,M),E;if(v===null){for(;M<y.length;M++)v=h(p,y[M],S),v!==null&&(m=s(v,m,M),T===null?E=v:T.sibling=v,T=v);return Ft&&Eo(p,M),E}for(v=i(p,v);M<y.length;M++)P=d(v,p,M,y[M],S),P!==null&&(n&&P.alternate!==null&&v.delete(P.key===null?M:P.key),m=s(P,m,M),T===null?E=P:T.sibling=P,T=P);return n&&v.forEach(function(N){return e(p,N)}),Ft&&Eo(p,M),E}function x(p,m,y,S){var E=wl(y);if(typeof E!="function")throw Error(he(150));if(y=E.call(y),y==null)throw Error(he(151));for(var T=E=null,v=m,M=m=0,P=null,R=y.next();v!==null&&!R.done;M++,R=y.next()){v.index>M?(P=v,v=null):P=v.sibling;var N=f(p,v,R.value,S);if(N===null){v===null&&(v=P);break}n&&v&&N.alternate===null&&e(p,v),m=s(N,m,M),T===null?E=N:T.sibling=N,T=N,v=P}if(R.done)return t(p,v),Ft&&Eo(p,M),E;if(v===null){for(;!R.done;M++,R=y.next())R=h(p,R.value,S),R!==null&&(m=s(R,m,M),T===null?E=R:T.sibling=R,T=R);return Ft&&Eo(p,M),E}for(v=i(p,v);!R.done;M++,R=y.next())R=d(v,p,M,R.value,S),R!==null&&(n&&R.alternate!==null&&v.delete(R.key===null?M:R.key),m=s(R,m,M),T===null?E=R:T.sibling=R,T=R);return n&&v.forEach(function(I){return e(p,I)}),Ft&&Eo(p,M),E}function _(p,m,y,S){if(typeof y=="object"&&y!==null&&y.type===Ra&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case mc:e:{for(var E=y.key,T=m;T!==null;){if(T.key===E){if(E=y.type,E===Ra){if(T.tag===7){t(p,T.sibling),m=r(T,y.props.children),m.return=p,p=m;break e}}else if(T.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Ls&&K0(E)===T.type){t(p,T.sibling),m=r(T,y.props),m.ref=Pl(p,T,y),m.return=p,p=m;break e}t(p,T);break}else e(p,T);T=T.sibling}y.type===Ra?(m=Io(y.props.children,p.mode,S,y.key),m.return=p,p=m):(S=Tf(y.type,y.key,y.props,null,p.mode,S),S.ref=Pl(p,m,y),S.return=p,p=S)}return o(p);case Aa:e:{for(T=y.key;m!==null;){if(m.key===T)if(m.tag===4&&m.stateNode.containerInfo===y.containerInfo&&m.stateNode.implementation===y.implementation){t(p,m.sibling),m=r(m,y.children||[]),m.return=p,p=m;break e}else{t(p,m);break}else e(p,m);m=m.sibling}m=Lh(y,p.mode,S),m.return=p,p=m}return o(p);case Ls:return T=y._init,_(p,m,T(y._payload),S)}if(Vl(y))return g(p,m,y,S);if(wl(y))return x(p,m,y,S);Ac(p,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,m!==null&&m.tag===6?(t(p,m.sibling),m=r(m,y),m.return=p,p=m):(t(p,m),m=Ph(y,p.mode,S),m.return=p,p=m),o(p)):t(p,m)}return _}var rl=vy(!0),xy=vy(!1),td=fo(null),nd=null,Ua=null,qg=null;function $g(){qg=Ua=nd=null}function Kg(n){var e=td.current;It(td),n._currentValue=e}function Kp(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Xa(n,e){nd=n,qg=Ua=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(pi=!0),n.firstContext=null)}function cr(n){var e=n._currentValue;if(qg!==n)if(n={context:n,memoizedValue:e,next:null},Ua===null){if(nd===null)throw Error(he(308));Ua=n,nd.dependencies={lanes:0,firstContext:n}}else Ua=Ua.next=n;return e}var bo=null;function Zg(n){bo===null?bo=[n]:bo.push(n)}function Sy(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Zg(e)):(t.next=r.next,r.next=t),e.interleaved=t,ps(n,i)}function ps(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Ds=!1;function Qg(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function yy(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function ls(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Ks(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,ht&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,ps(n,t)}return r=i.interleaved,r===null?(e.next=e,Zg(i)):(e.next=r.next,r.next=e),i.interleaved=e,ps(n,t)}function vf(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Og(n,t)}}function Z0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function id(n,e,t,i){var r=n.updateQueue;Ds=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,c=u=l=null,a=s;do{var f=a.lane,d=a.eventTime;if((i&f)===f){c!==null&&(c=c.next={eventTime:d,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=n,x=a;switch(f=e,d=t,x.tag){case 1:if(g=x.payload,typeof g=="function"){h=g.call(d,h,f);break e}h=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=x.payload,f=typeof g=="function"?g.call(d,h,f):g,f==null)break e;h=Xt({},h,f);break e;case 2:Ds=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else d={eventTime:d,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=d,l=h):c=c.next=d,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(c===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);qo|=o,n.lanes=o,n.memoizedState=h}}function Q0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(he(191,r));r.call(i)}}}var sc={},Hr=fo(sc),Iu=fo(sc),Uu=fo(sc);function Po(n){if(n===sc)throw Error(he(174));return n}function jg(n,e){switch(Dt(Uu,e),Dt(Iu,n),Dt(Hr,sc),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:bp(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=bp(e,n)}It(Hr),Dt(Hr,e)}function sl(){It(Hr),It(Iu),It(Uu)}function My(n){Po(Uu.current);var e=Po(Hr.current),t=bp(e,n.type);e!==t&&(Dt(Iu,n),Dt(Hr,t))}function Jg(n){Iu.current===n&&(It(Hr),It(Iu))}var Ht=fo(0);function rd(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Th=[];function e_(){for(var n=0;n<Th.length;n++)Th[n]._workInProgressVersionPrimary=null;Th.length=0}var xf=xs.ReactCurrentDispatcher,wh=xs.ReactCurrentBatchConfig,Yo=0,Wt=null,gn=null,wn=null,sd=!1,au=!1,Ou=0,bw=0;function Bn(){throw Error(he(321))}function t_(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Ar(n[t],e[t]))return!1;return!0}function n_(n,e,t,i,r,s){if(Yo=s,Wt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,xf.current=n===null||n.memoizedState===null?Nw:Iw,n=t(i,r),au){s=0;do{if(au=!1,Ou=0,25<=s)throw Error(he(301));s+=1,wn=gn=null,e.updateQueue=null,xf.current=Uw,n=t(i,r)}while(au)}if(xf.current=od,e=gn!==null&&gn.next!==null,Yo=0,wn=gn=Wt=null,sd=!1,e)throw Error(he(300));return n}function i_(){var n=Ou!==0;return Ou=0,n}function Pr(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return wn===null?Wt.memoizedState=wn=n:wn=wn.next=n,wn}function fr(){if(gn===null){var n=Wt.alternate;n=n!==null?n.memoizedState:null}else n=gn.next;var e=wn===null?Wt.memoizedState:wn.next;if(e!==null)wn=e,gn=n;else{if(n===null)throw Error(he(310));gn=n,n={memoizedState:gn.memoizedState,baseState:gn.baseState,baseQueue:gn.baseQueue,queue:gn.queue,next:null},wn===null?Wt.memoizedState=wn=n:wn=wn.next=n}return wn}function Fu(n,e){return typeof e=="function"?e(n):e}function Ah(n){var e=fr(),t=e.queue;if(t===null)throw Error(he(311));t.lastRenderedReducer=n;var i=gn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((Yo&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var h={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Wt.lanes|=c,qo|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Ar(i,e.memoizedState)||(pi=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Wt.lanes|=s,qo|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Rh(n){var e=fr(),t=e.queue;if(t===null)throw Error(he(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Ar(s,e.memoizedState)||(pi=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function Ey(){}function Ty(n,e){var t=Wt,i=fr(),r=e(),s=!Ar(i.memoizedState,r);if(s&&(i.memoizedState=r,pi=!0),i=i.queue,r_(Ry.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||wn!==null&&wn.memoizedState.tag&1){if(t.flags|=2048,ku(9,Ay.bind(null,t,i,r,e),void 0,null),Rn===null)throw Error(he(349));Yo&30||wy(t,e,r)}return r}function wy(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Wt.updateQueue,e===null?(e={lastEffect:null,stores:null},Wt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Ay(n,e,t,i){e.value=t,e.getSnapshot=i,Cy(e)&&by(n)}function Ry(n,e,t){return t(function(){Cy(e)&&by(n)})}function Cy(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Ar(n,t)}catch{return!0}}function by(n){var e=ps(n,1);e!==null&&wr(e,n,1,-1)}function j0(n){var e=Pr();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Fu,lastRenderedState:n},e.queue=n,n=n.dispatch=Dw.bind(null,Wt,n),[e.memoizedState,n]}function ku(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Wt.updateQueue,e===null?(e={lastEffect:null,stores:null},Wt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function Py(){return fr().memoizedState}function Sf(n,e,t,i){var r=Pr();Wt.flags|=n,r.memoizedState=ku(1|e,t,void 0,i===void 0?null:i)}function Gd(n,e,t,i){var r=fr();i=i===void 0?null:i;var s=void 0;if(gn!==null){var o=gn.memoizedState;if(s=o.destroy,i!==null&&t_(i,o.deps)){r.memoizedState=ku(e,t,s,i);return}}Wt.flags|=n,r.memoizedState=ku(1|e,t,s,i)}function J0(n,e){return Sf(8390656,8,n,e)}function r_(n,e){return Gd(2048,8,n,e)}function Ly(n,e){return Gd(4,2,n,e)}function Dy(n,e){return Gd(4,4,n,e)}function Ny(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Iy(n,e,t){return t=t!=null?t.concat([n]):null,Gd(4,4,Ny.bind(null,e,n),t)}function s_(){}function Uy(n,e){var t=fr();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&t_(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function Oy(n,e){var t=fr();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&t_(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function Fy(n,e,t){return Yo&21?(Ar(t,e)||(t=GS(),Wt.lanes|=t,qo|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,pi=!0),n.memoizedState=t)}function Pw(n,e){var t=Tt;Tt=t!==0&&4>t?t:4,n(!0);var i=wh.transition;wh.transition={};try{n(!1),e()}finally{Tt=t,wh.transition=i}}function ky(){return fr().memoizedState}function Lw(n,e,t){var i=Qs(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},By(n))zy(e,t);else if(t=Sy(n,e,t,i),t!==null){var r=oi();wr(t,n,i,r),Hy(t,e,i)}}function Dw(n,e,t){var i=Qs(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(By(n))zy(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Ar(a,o)){var l=e.interleaved;l===null?(r.next=r,Zg(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=Sy(n,e,r,i),t!==null&&(r=oi(),wr(t,n,i,r),Hy(t,e,i))}}function By(n){var e=n.alternate;return n===Wt||e!==null&&e===Wt}function zy(n,e){au=sd=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Hy(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Og(n,t)}}var od={readContext:cr,useCallback:Bn,useContext:Bn,useEffect:Bn,useImperativeHandle:Bn,useInsertionEffect:Bn,useLayoutEffect:Bn,useMemo:Bn,useReducer:Bn,useRef:Bn,useState:Bn,useDebugValue:Bn,useDeferredValue:Bn,useTransition:Bn,useMutableSource:Bn,useSyncExternalStore:Bn,useId:Bn,unstable_isNewReconciler:!1},Nw={readContext:cr,useCallback:function(n,e){return Pr().memoizedState=[n,e===void 0?null:e],n},useContext:cr,useEffect:J0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Sf(4194308,4,Ny.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Sf(4194308,4,n,e)},useInsertionEffect:function(n,e){return Sf(4,2,n,e)},useMemo:function(n,e){var t=Pr();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Pr();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=Lw.bind(null,Wt,n),[i.memoizedState,n]},useRef:function(n){var e=Pr();return n={current:n},e.memoizedState=n},useState:j0,useDebugValue:s_,useDeferredValue:function(n){return Pr().memoizedState=n},useTransition:function(){var n=j0(!1),e=n[0];return n=Pw.bind(null,n[1]),Pr().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Wt,r=Pr();if(Ft){if(t===void 0)throw Error(he(407));t=t()}else{if(t=e(),Rn===null)throw Error(he(349));Yo&30||wy(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,J0(Ry.bind(null,i,s,n),[n]),i.flags|=2048,ku(9,Ay.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Pr(),e=Rn.identifierPrefix;if(Ft){var t=ss,i=rs;t=(i&~(1<<32-Tr(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Ou++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=bw++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},Iw={readContext:cr,useCallback:Uy,useContext:cr,useEffect:r_,useImperativeHandle:Iy,useInsertionEffect:Ly,useLayoutEffect:Dy,useMemo:Oy,useReducer:Ah,useRef:Py,useState:function(){return Ah(Fu)},useDebugValue:s_,useDeferredValue:function(n){var e=fr();return Fy(e,gn.memoizedState,n)},useTransition:function(){var n=Ah(Fu)[0],e=fr().memoizedState;return[n,e]},useMutableSource:Ey,useSyncExternalStore:Ty,useId:ky,unstable_isNewReconciler:!1},Uw={readContext:cr,useCallback:Uy,useContext:cr,useEffect:r_,useImperativeHandle:Iy,useInsertionEffect:Ly,useLayoutEffect:Dy,useMemo:Oy,useReducer:Rh,useRef:Py,useState:function(){return Rh(Fu)},useDebugValue:s_,useDeferredValue:function(n){var e=fr();return gn===null?e.memoizedState=n:Fy(e,gn.memoizedState,n)},useTransition:function(){var n=Rh(Fu)[0],e=fr().memoizedState;return[n,e]},useMutableSource:Ey,useSyncExternalStore:Ty,useId:ky,unstable_isNewReconciler:!1};function vr(n,e){if(n&&n.defaultProps){e=Xt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Zp(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Xt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Vd={isMounted:function(n){return(n=n._reactInternals)?na(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=oi(),r=Qs(n),s=ls(i,r);s.payload=e,t!=null&&(s.callback=t),e=Ks(n,s,r),e!==null&&(wr(e,n,r,i),vf(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=oi(),r=Qs(n),s=ls(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Ks(n,s,r),e!==null&&(wr(e,n,r,i),vf(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=oi(),i=Qs(n),r=ls(t,i);r.tag=2,e!=null&&(r.callback=e),e=Ks(n,r,i),e!==null&&(wr(e,n,i,t),vf(e,n,i))}};function ev(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Pu(t,i)||!Pu(r,s):!0}function Gy(n,e,t){var i=!1,r=ro,s=e.contextType;return typeof s=="object"&&s!==null?s=cr(s):(r=_i(e)?Wo:Zn.current,i=e.contextTypes,s=(i=i!=null)?nl(n,r):ro),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Vd,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function tv(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Vd.enqueueReplaceState(e,e.state,null)}function Qp(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Qg(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=cr(s):(s=_i(e)?Wo:Zn.current,r.context=nl(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Zp(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Vd.enqueueReplaceState(r,r.state,null),id(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function ol(n,e){try{var t="",i=e;do t+=u1(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Ch(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function jp(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var Ow=typeof WeakMap=="function"?WeakMap:Map;function Vy(n,e,t){t=ls(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){ld||(ld=!0,lm=i),jp(n,e)},t}function Wy(n,e,t){t=ls(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){jp(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){jp(n,e),typeof i!="function"&&(Zs===null?Zs=new Set([this]):Zs.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function nv(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new Ow;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=Zw.bind(null,n,e,t),e.then(n,n))}function iv(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function rv(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=ls(-1,1),e.tag=2,Ks(t,e,1))),t.lanes|=1),n)}var Fw=xs.ReactCurrentOwner,pi=!1;function ni(n,e,t,i){e.child=n===null?xy(e,null,t,i):rl(e,n.child,t,i)}function sv(n,e,t,i,r){t=t.render;var s=e.ref;return Xa(e,r),i=n_(n,e,t,i,s,r),t=i_(),n!==null&&!pi?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,ms(n,e,r)):(Ft&&t&&Wg(e),e.flags|=1,ni(n,e,i,r),e.child)}function ov(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!h_(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,Xy(n,e,s,i,r)):(n=Tf(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Pu,t(o,i)&&n.ref===e.ref)return ms(n,e,r)}return e.flags|=1,n=js(s,i),n.ref=e.ref,n.return=e,e.child=n}function Xy(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Pu(s,i)&&n.ref===e.ref)if(pi=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(pi=!0);else return e.lanes=n.lanes,ms(n,e,r)}return Jp(n,e,t,i,r)}function Yy(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Dt(Fa,Ni),Ni|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Dt(Fa,Ni),Ni|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Dt(Fa,Ni),Ni|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Dt(Fa,Ni),Ni|=i;return ni(n,e,r,t),e.child}function qy(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Jp(n,e,t,i,r){var s=_i(t)?Wo:Zn.current;return s=nl(e,s),Xa(e,r),t=n_(n,e,t,i,s,r),i=i_(),n!==null&&!pi?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,ms(n,e,r)):(Ft&&i&&Wg(e),e.flags|=1,ni(n,e,t,r),e.child)}function av(n,e,t,i,r){if(_i(t)){var s=!0;jf(e)}else s=!1;if(Xa(e,r),e.stateNode===null)yf(n,e),Gy(e,t,i),Qp(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=cr(u):(u=_i(t)?Wo:Zn.current,u=nl(e,u));var c=t.getDerivedStateFromProps,h=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&tv(e,o,i,u),Ds=!1;var f=e.memoizedState;o.state=f,id(e,i,o,r),l=e.memoizedState,a!==i||f!==l||gi.current||Ds?(typeof c=="function"&&(Zp(e,t,c,i),l=e.memoizedState),(a=Ds||ev(e,t,a,i,f,l,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,yy(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:vr(e.type,a),o.props=u,h=e.pendingProps,f=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=cr(l):(l=_i(t)?Wo:Zn.current,l=nl(e,l));var d=t.getDerivedStateFromProps;(c=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||f!==l)&&tv(e,o,i,l),Ds=!1,f=e.memoizedState,o.state=f,id(e,i,o,r);var g=e.memoizedState;a!==h||f!==g||gi.current||Ds?(typeof d=="function"&&(Zp(e,t,d,i),g=e.memoizedState),(u=Ds||ev(e,t,u,i,f,g,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return em(n,e,t,i,s,r)}function em(n,e,t,i,r,s){qy(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Y0(e,t,!1),ms(n,e,s);i=e.stateNode,Fw.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=rl(e,n.child,null,s),e.child=rl(e,null,a,s)):ni(n,e,a,s),e.memoizedState=i.state,r&&Y0(e,t,!0),e.child}function $y(n){var e=n.stateNode;e.pendingContext?X0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&X0(n,e.context,!1),jg(n,e.containerInfo)}function lv(n,e,t,i,r){return il(),Yg(r),e.flags|=256,ni(n,e,t,i),e.child}var tm={dehydrated:null,treeContext:null,retryLane:0};function nm(n){return{baseLanes:n,cachePool:null,transitions:null}}function Ky(n,e,t){var i=e.pendingProps,r=Ht.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Dt(Ht,r&1),n===null)return $p(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Yd(o,i,0,null),n=Io(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=nm(t),e.memoizedState=tm,n):o_(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return kw(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=js(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=js(a,s):(s=Io(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?nm(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=tm,i}return s=n.child,n=s.sibling,i=js(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function o_(n,e){return e=Yd({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Rc(n,e,t,i){return i!==null&&Yg(i),rl(e,n.child,null,t),n=o_(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function kw(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Ch(Error(he(422))),Rc(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Yd({mode:"visible",children:i.children},r,0,null),s=Io(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&rl(e,n.child,null,o),e.child.memoizedState=nm(o),e.memoizedState=tm,s);if(!(e.mode&1))return Rc(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(he(419)),i=Ch(s,i,void 0),Rc(n,e,o,i)}if(a=(o&n.childLanes)!==0,pi||a){if(i=Rn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,ps(n,r),wr(i,n,r,-1))}return d_(),i=Ch(Error(he(421))),Rc(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=Qw.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,Bi=$s(r.nextSibling),Vi=e,Ft=!0,Sr=null,n!==null&&(er[tr++]=rs,er[tr++]=ss,er[tr++]=Xo,rs=n.id,ss=n.overflow,Xo=e),e=o_(e,i.children),e.flags|=4096,e)}function uv(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Kp(n.return,e,t)}function bh(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function Zy(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(ni(n,e,i.children,t),i=Ht.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&uv(n,t,e);else if(n.tag===19)uv(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Dt(Ht,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&rd(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),bh(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&rd(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}bh(e,!0,t,null,s);break;case"together":bh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function yf(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function ms(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),qo|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(he(153));if(e.child!==null){for(n=e.child,t=js(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=js(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function Bw(n,e,t){switch(e.tag){case 3:$y(e),il();break;case 5:My(e);break;case 1:_i(e.type)&&jf(e);break;case 4:jg(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Dt(td,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Dt(Ht,Ht.current&1),e.flags|=128,null):t&e.child.childLanes?Ky(n,e,t):(Dt(Ht,Ht.current&1),n=ms(n,e,t),n!==null?n.sibling:null);Dt(Ht,Ht.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Zy(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Dt(Ht,Ht.current),i)break;return null;case 22:case 23:return e.lanes=0,Yy(n,e,t)}return ms(n,e,t)}var Qy,im,jy,Jy;Qy=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};im=function(){};jy=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Po(Hr.current);var s=null;switch(t){case"input":r=wp(n,r),i=wp(n,i),s=[];break;case"select":r=Xt({},r,{value:void 0}),i=Xt({},i,{value:void 0}),s=[];break;case"textarea":r=Cp(n,r),i=Cp(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Zf)}Pp(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Eu.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Eu.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Nt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};Jy=function(n,e,t,i){t!==i&&(e.flags|=4)};function Ll(n,e){if(!Ft)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function zn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function zw(n,e,t){var i=e.pendingProps;switch(Xg(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return zn(e),null;case 1:return _i(e.type)&&Qf(),zn(e),null;case 3:return i=e.stateNode,sl(),It(gi),It(Zn),e_(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(wc(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Sr!==null&&(fm(Sr),Sr=null))),im(n,e),zn(e),null;case 5:Jg(e);var r=Po(Uu.current);if(t=e.type,n!==null&&e.stateNode!=null)jy(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(he(166));return zn(e),null}if(n=Po(Hr.current),wc(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Ir]=e,i[Nu]=s,n=(e.mode&1)!==0,t){case"dialog":Nt("cancel",i),Nt("close",i);break;case"iframe":case"object":case"embed":Nt("load",i);break;case"video":case"audio":for(r=0;r<Xl.length;r++)Nt(Xl[r],i);break;case"source":Nt("error",i);break;case"img":case"image":case"link":Nt("error",i),Nt("load",i);break;case"details":Nt("toggle",i);break;case"input":v0(i,s),Nt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Nt("invalid",i);break;case"textarea":S0(i,s),Nt("invalid",i)}Pp(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Tc(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Tc(i.textContent,a,n),r=["children",""+a]):Eu.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Nt("scroll",i)}switch(t){case"input":gc(i),x0(i,s,!0);break;case"textarea":gc(i),y0(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Zf)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=RS(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Ir]=e,n[Nu]=i,Qy(n,e,!1,!1),e.stateNode=n;e:{switch(o=Lp(t,i),t){case"dialog":Nt("cancel",n),Nt("close",n),r=i;break;case"iframe":case"object":case"embed":Nt("load",n),r=i;break;case"video":case"audio":for(r=0;r<Xl.length;r++)Nt(Xl[r],n);r=i;break;case"source":Nt("error",n),r=i;break;case"img":case"image":case"link":Nt("error",n),Nt("load",n),r=i;break;case"details":Nt("toggle",n),r=i;break;case"input":v0(n,i),r=wp(n,i),Nt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Xt({},i,{value:void 0}),Nt("invalid",n);break;case"textarea":S0(n,i),r=Cp(n,i),Nt("invalid",n);break;default:r=i}Pp(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?PS(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&CS(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Tu(n,l):typeof l=="number"&&Tu(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Eu.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Nt("scroll",n):l!=null&&Pg(n,s,l,o))}switch(t){case"input":gc(n),x0(n,i,!1);break;case"textarea":gc(n),y0(n);break;case"option":i.value!=null&&n.setAttribute("value",""+io(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?Ha(n,!!i.multiple,s,!1):i.defaultValue!=null&&Ha(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Zf)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return zn(e),null;case 6:if(n&&e.stateNode!=null)Jy(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(he(166));if(t=Po(Uu.current),Po(Hr.current),wc(e)){if(i=e.stateNode,t=e.memoizedProps,i[Ir]=e,(s=i.nodeValue!==t)&&(n=Vi,n!==null))switch(n.tag){case 3:Tc(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Tc(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Ir]=e,e.stateNode=i}return zn(e),null;case 13:if(It(Ht),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Ft&&Bi!==null&&e.mode&1&&!(e.flags&128))_y(),il(),e.flags|=98560,s=!1;else if(s=wc(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(he(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(he(317));s[Ir]=e}else il(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;zn(e),s=!1}else Sr!==null&&(fm(Sr),Sr=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Ht.current&1?vn===0&&(vn=3):d_())),e.updateQueue!==null&&(e.flags|=4),zn(e),null);case 4:return sl(),im(n,e),n===null&&Lu(e.stateNode.containerInfo),zn(e),null;case 10:return Kg(e.type._context),zn(e),null;case 17:return _i(e.type)&&Qf(),zn(e),null;case 19:if(It(Ht),s=e.memoizedState,s===null)return zn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Ll(s,!1);else{if(vn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=rd(n),o!==null){for(e.flags|=128,Ll(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Dt(Ht,Ht.current&1|2),e.child}n=n.sibling}s.tail!==null&&tn()>al&&(e.flags|=128,i=!0,Ll(s,!1),e.lanes=4194304)}else{if(!i)if(n=rd(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Ll(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Ft)return zn(e),null}else 2*tn()-s.renderingStartTime>al&&t!==1073741824&&(e.flags|=128,i=!0,Ll(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=tn(),e.sibling=null,t=Ht.current,Dt(Ht,i?t&1|2:t&1),e):(zn(e),null);case 22:case 23:return f_(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Ni&1073741824&&(zn(e),e.subtreeFlags&6&&(e.flags|=8192)):zn(e),null;case 24:return null;case 25:return null}throw Error(he(156,e.tag))}function Hw(n,e){switch(Xg(e),e.tag){case 1:return _i(e.type)&&Qf(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return sl(),It(gi),It(Zn),e_(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Jg(e),null;case 13:if(It(Ht),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(he(340));il()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return It(Ht),null;case 4:return sl(),null;case 10:return Kg(e.type._context),null;case 22:case 23:return f_(),null;case 24:return null;default:return null}}var Cc=!1,Xn=!1,Gw=typeof WeakSet=="function"?WeakSet:Set,Pe=null;function Oa(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Kt(n,e,i)}else t.current=null}function rm(n,e,t){try{t()}catch(i){Kt(n,e,i)}}var cv=!1;function Vw(n,e){if(Hp=qf,n=ry(),Vg(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,h=n,f=null;t:for(;;){for(var d;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(d=h.firstChild)!==null;)f=h,h=d;for(;;){if(h===n)break t;if(f===t&&++u===r&&(a=o),f===s&&++c===i&&(l=o),(d=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=d}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Gp={focusedElem:n,selectionRange:t},qf=!1,Pe=e;Pe!==null;)if(e=Pe,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Pe=n;else for(;Pe!==null;){e=Pe;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var x=g.memoizedProps,_=g.memoizedState,p=e.stateNode,m=p.getSnapshotBeforeUpdate(e.elementType===e.type?x:vr(e.type,x),_);p.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(he(163))}}catch(S){Kt(e,e.return,S)}if(n=e.sibling,n!==null){n.return=e.return,Pe=n;break}Pe=e.return}return g=cv,cv=!1,g}function lu(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&rm(e,t,s)}r=r.next}while(r!==i)}}function Wd(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function sm(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function eM(n){var e=n.alternate;e!==null&&(n.alternate=null,eM(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Ir],delete e[Nu],delete e[Xp],delete e[ww],delete e[Aw])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function tM(n){return n.tag===5||n.tag===3||n.tag===4}function fv(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||tM(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function om(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Zf));else if(i!==4&&(n=n.child,n!==null))for(om(n,e,t),n=n.sibling;n!==null;)om(n,e,t),n=n.sibling}function am(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(am(n,e,t),n=n.sibling;n!==null;)am(n,e,t),n=n.sibling}var Pn=null,xr=!1;function Es(n,e,t){for(t=t.child;t!==null;)nM(n,e,t),t=t.sibling}function nM(n,e,t){if(zr&&typeof zr.onCommitFiberUnmount=="function")try{zr.onCommitFiberUnmount(Od,t)}catch{}switch(t.tag){case 5:Xn||Oa(t,e);case 6:var i=Pn,r=xr;Pn=null,Es(n,e,t),Pn=i,xr=r,Pn!==null&&(xr?(n=Pn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):Pn.removeChild(t.stateNode));break;case 18:Pn!==null&&(xr?(n=Pn,t=t.stateNode,n.nodeType===8?Mh(n.parentNode,t):n.nodeType===1&&Mh(n,t),Cu(n)):Mh(Pn,t.stateNode));break;case 4:i=Pn,r=xr,Pn=t.stateNode.containerInfo,xr=!0,Es(n,e,t),Pn=i,xr=r;break;case 0:case 11:case 14:case 15:if(!Xn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&rm(t,e,o),r=r.next}while(r!==i)}Es(n,e,t);break;case 1:if(!Xn&&(Oa(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Kt(t,e,a)}Es(n,e,t);break;case 21:Es(n,e,t);break;case 22:t.mode&1?(Xn=(i=Xn)||t.memoizedState!==null,Es(n,e,t),Xn=i):Es(n,e,t);break;default:Es(n,e,t)}}function dv(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new Gw),e.forEach(function(i){var r=jw.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function hr(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Pn=a.stateNode,xr=!1;break e;case 3:Pn=a.stateNode.containerInfo,xr=!0;break e;case 4:Pn=a.stateNode.containerInfo,xr=!0;break e}a=a.return}if(Pn===null)throw Error(he(160));nM(s,o,r),Pn=null,xr=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Kt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)iM(e,n),e=e.sibling}function iM(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(hr(e,n),Rr(n),i&4){try{lu(3,n,n.return),Wd(3,n)}catch(x){Kt(n,n.return,x)}try{lu(5,n,n.return)}catch(x){Kt(n,n.return,x)}}break;case 1:hr(e,n),Rr(n),i&512&&t!==null&&Oa(t,t.return);break;case 5:if(hr(e,n),Rr(n),i&512&&t!==null&&Oa(t,t.return),n.flags&32){var r=n.stateNode;try{Tu(r,"")}catch(x){Kt(n,n.return,x)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&wS(r,s),Lp(a,o);var u=Lp(a,s);for(o=0;o<l.length;o+=2){var c=l[o],h=l[o+1];c==="style"?PS(r,h):c==="dangerouslySetInnerHTML"?CS(r,h):c==="children"?Tu(r,h):Pg(r,c,h,u)}switch(a){case"input":Ap(r,s);break;case"textarea":AS(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var d=s.value;d!=null?Ha(r,!!s.multiple,d,!1):f!==!!s.multiple&&(s.defaultValue!=null?Ha(r,!!s.multiple,s.defaultValue,!0):Ha(r,!!s.multiple,s.multiple?[]:"",!1))}r[Nu]=s}catch(x){Kt(n,n.return,x)}}break;case 6:if(hr(e,n),Rr(n),i&4){if(n.stateNode===null)throw Error(he(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(x){Kt(n,n.return,x)}}break;case 3:if(hr(e,n),Rr(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Cu(e.containerInfo)}catch(x){Kt(n,n.return,x)}break;case 4:hr(e,n),Rr(n);break;case 13:hr(e,n),Rr(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(u_=tn())),i&4&&dv(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(Xn=(u=Xn)||c,hr(e,n),Xn=u):hr(e,n),Rr(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(Pe=n,c=n.child;c!==null;){for(h=Pe=c;Pe!==null;){switch(f=Pe,d=f.child,f.tag){case 0:case 11:case 14:case 15:lu(4,f,f.return);break;case 1:Oa(f,f.return);var g=f.stateNode;if(typeof g.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(x){Kt(i,t,x)}}break;case 5:Oa(f,f.return);break;case 22:if(f.memoizedState!==null){pv(h);continue}}d!==null?(d.return=f,Pe=d):pv(h)}c=c.sibling}e:for(c=null,h=n;;){if(h.tag===5){if(c===null){c=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=bS("display",o))}catch(x){Kt(n,n.return,x)}}}else if(h.tag===6){if(c===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(x){Kt(n,n.return,x)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;c===h&&(c=null),h=h.return}c===h&&(c=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:hr(e,n),Rr(n),i&4&&dv(n);break;case 21:break;default:hr(e,n),Rr(n)}}function Rr(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(tM(t)){var i=t;break e}t=t.return}throw Error(he(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Tu(r,""),i.flags&=-33);var s=fv(n);am(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=fv(n);om(n,a,o);break;default:throw Error(he(161))}}catch(l){Kt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function Ww(n,e,t){Pe=n,rM(n)}function rM(n,e,t){for(var i=(n.mode&1)!==0;Pe!==null;){var r=Pe,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Cc;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Xn;a=Cc;var u=Xn;if(Cc=o,(Xn=l)&&!u)for(Pe=r;Pe!==null;)o=Pe,l=o.child,o.tag===22&&o.memoizedState!==null?mv(r):l!==null?(l.return=o,Pe=l):mv(r);for(;s!==null;)Pe=s,rM(s),s=s.sibling;Pe=r,Cc=a,Xn=u}hv(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Pe=s):hv(n)}}function hv(n){for(;Pe!==null;){var e=Pe;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Xn||Wd(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Xn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:vr(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Q0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Q0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var h=c.dehydrated;h!==null&&Cu(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(he(163))}Xn||e.flags&512&&sm(e)}catch(f){Kt(e,e.return,f)}}if(e===n){Pe=null;break}if(t=e.sibling,t!==null){t.return=e.return,Pe=t;break}Pe=e.return}}function pv(n){for(;Pe!==null;){var e=Pe;if(e===n){Pe=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Pe=t;break}Pe=e.return}}function mv(n){for(;Pe!==null;){var e=Pe;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Wd(4,e)}catch(l){Kt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Kt(e,r,l)}}var s=e.return;try{sm(e)}catch(l){Kt(e,s,l)}break;case 5:var o=e.return;try{sm(e)}catch(l){Kt(e,o,l)}}}catch(l){Kt(e,e.return,l)}if(e===n){Pe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Pe=a;break}Pe=e.return}}var Xw=Math.ceil,ad=xs.ReactCurrentDispatcher,a_=xs.ReactCurrentOwner,lr=xs.ReactCurrentBatchConfig,ht=0,Rn=null,fn=null,Nn=0,Ni=0,Fa=fo(0),vn=0,Bu=null,qo=0,Xd=0,l_=0,uu=null,fi=null,u_=0,al=1/0,Qr=null,ld=!1,lm=null,Zs=null,bc=!1,Fs=null,ud=0,cu=0,um=null,Mf=-1,Ef=0;function oi(){return ht&6?tn():Mf!==-1?Mf:Mf=tn()}function Qs(n){return n.mode&1?ht&2&&Nn!==0?Nn&-Nn:Cw.transition!==null?(Ef===0&&(Ef=GS()),Ef):(n=Tt,n!==0||(n=window.event,n=n===void 0?16:KS(n.type)),n):1}function wr(n,e,t,i){if(50<cu)throw cu=0,um=null,Error(he(185));nc(n,t,i),(!(ht&2)||n!==Rn)&&(n===Rn&&(!(ht&2)&&(Xd|=t),vn===4&&Is(n,Nn)),vi(n,i),t===1&&ht===0&&!(e.mode&1)&&(al=tn()+500,Hd&&ho()))}function vi(n,e){var t=n.callbackNode;C1(n,e);var i=Yf(n,n===Rn?Nn:0);if(i===0)t!==null&&T0(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&T0(t),e===1)n.tag===0?Rw(gv.bind(null,n)):py(gv.bind(null,n)),Ew(function(){!(ht&6)&&ho()}),t=null;else{switch(VS(i)){case 1:t=Ug;break;case 4:t=zS;break;case 16:t=Xf;break;case 536870912:t=HS;break;default:t=Xf}t=dM(t,sM.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function sM(n,e){if(Mf=-1,Ef=0,ht&6)throw Error(he(327));var t=n.callbackNode;if(Ya()&&n.callbackNode!==t)return null;var i=Yf(n,n===Rn?Nn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=cd(n,i);else{e=i;var r=ht;ht|=2;var s=aM();(Rn!==n||Nn!==e)&&(Qr=null,al=tn()+500,No(n,e));do try{$w();break}catch(a){oM(n,a)}while(!0);$g(),ad.current=s,ht=r,fn!==null?e=0:(Rn=null,Nn=0,e=vn)}if(e!==0){if(e===2&&(r=Op(n),r!==0&&(i=r,e=cm(n,r))),e===1)throw t=Bu,No(n,0),Is(n,i),vi(n,tn()),t;if(e===6)Is(n,i);else{if(r=n.current.alternate,!(i&30)&&!Yw(r)&&(e=cd(n,i),e===2&&(s=Op(n),s!==0&&(i=s,e=cm(n,s))),e===1))throw t=Bu,No(n,0),Is(n,i),vi(n,tn()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(he(345));case 2:To(n,fi,Qr);break;case 3:if(Is(n,i),(i&130023424)===i&&(e=u_+500-tn(),10<e)){if(Yf(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){oi(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Wp(To.bind(null,n,fi,Qr),e);break}To(n,fi,Qr);break;case 4:if(Is(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Tr(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=tn()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Xw(i/1960))-i,10<i){n.timeoutHandle=Wp(To.bind(null,n,fi,Qr),i);break}To(n,fi,Qr);break;case 5:To(n,fi,Qr);break;default:throw Error(he(329))}}}return vi(n,tn()),n.callbackNode===t?sM.bind(null,n):null}function cm(n,e){var t=uu;return n.current.memoizedState.isDehydrated&&(No(n,e).flags|=256),n=cd(n,e),n!==2&&(e=fi,fi=t,e!==null&&fm(e)),n}function fm(n){fi===null?fi=n:fi.push.apply(fi,n)}function Yw(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Ar(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Is(n,e){for(e&=~l_,e&=~Xd,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Tr(e),i=1<<t;n[t]=-1,e&=~i}}function gv(n){if(ht&6)throw Error(he(327));Ya();var e=Yf(n,0);if(!(e&1))return vi(n,tn()),null;var t=cd(n,e);if(n.tag!==0&&t===2){var i=Op(n);i!==0&&(e=i,t=cm(n,i))}if(t===1)throw t=Bu,No(n,0),Is(n,e),vi(n,tn()),t;if(t===6)throw Error(he(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,To(n,fi,Qr),vi(n,tn()),null}function c_(n,e){var t=ht;ht|=1;try{return n(e)}finally{ht=t,ht===0&&(al=tn()+500,Hd&&ho())}}function $o(n){Fs!==null&&Fs.tag===0&&!(ht&6)&&Ya();var e=ht;ht|=1;var t=lr.transition,i=Tt;try{if(lr.transition=null,Tt=1,n)return n()}finally{Tt=i,lr.transition=t,ht=e,!(ht&6)&&ho()}}function f_(){Ni=Fa.current,It(Fa)}function No(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,Mw(t)),fn!==null)for(t=fn.return;t!==null;){var i=t;switch(Xg(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Qf();break;case 3:sl(),It(gi),It(Zn),e_();break;case 5:Jg(i);break;case 4:sl();break;case 13:It(Ht);break;case 19:It(Ht);break;case 10:Kg(i.type._context);break;case 22:case 23:f_()}t=t.return}if(Rn=n,fn=n=js(n.current,null),Nn=Ni=e,vn=0,Bu=null,l_=Xd=qo=0,fi=uu=null,bo!==null){for(e=0;e<bo.length;e++)if(t=bo[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}bo=null}return n}function oM(n,e){do{var t=fn;try{if($g(),xf.current=od,sd){for(var i=Wt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}sd=!1}if(Yo=0,wn=gn=Wt=null,au=!1,Ou=0,a_.current=null,t===null||t.return===null){vn=1,Bu=e,fn=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=Nn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,h=c.tag;if(!(c.mode&1)&&(h===0||h===11||h===15)){var f=c.alternate;f?(c.updateQueue=f.updateQueue,c.memoizedState=f.memoizedState,c.lanes=f.lanes):(c.updateQueue=null,c.memoizedState=null)}var d=iv(o);if(d!==null){d.flags&=-257,rv(d,o,a,s,e),d.mode&1&&nv(s,u,e),e=d,l=u;var g=e.updateQueue;if(g===null){var x=new Set;x.add(l),e.updateQueue=x}else g.add(l);break e}else{if(!(e&1)){nv(s,u,e),d_();break e}l=Error(he(426))}}else if(Ft&&a.mode&1){var _=iv(o);if(_!==null){!(_.flags&65536)&&(_.flags|=256),rv(_,o,a,s,e),Yg(ol(l,a));break e}}s=l=ol(l,a),vn!==4&&(vn=2),uu===null?uu=[s]:uu.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=Vy(s,l,e);Z0(s,p);break e;case 1:a=l;var m=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Zs===null||!Zs.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=Wy(s,a,e);Z0(s,S);break e}}s=s.return}while(s!==null)}uM(t)}catch(E){e=E,fn===t&&t!==null&&(fn=t=t.return);continue}break}while(!0)}function aM(){var n=ad.current;return ad.current=od,n===null?od:n}function d_(){(vn===0||vn===3||vn===2)&&(vn=4),Rn===null||!(qo&268435455)&&!(Xd&268435455)||Is(Rn,Nn)}function cd(n,e){var t=ht;ht|=2;var i=aM();(Rn!==n||Nn!==e)&&(Qr=null,No(n,e));do try{qw();break}catch(r){oM(n,r)}while(!0);if($g(),ht=t,ad.current=i,fn!==null)throw Error(he(261));return Rn=null,Nn=0,vn}function qw(){for(;fn!==null;)lM(fn)}function $w(){for(;fn!==null&&!x1();)lM(fn)}function lM(n){var e=fM(n.alternate,n,Ni);n.memoizedProps=n.pendingProps,e===null?uM(n):fn=e,a_.current=null}function uM(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=Hw(t,e),t!==null){t.flags&=32767,fn=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{vn=6,fn=null;return}}else if(t=zw(t,e,Ni),t!==null){fn=t;return}if(e=e.sibling,e!==null){fn=e;return}fn=e=n}while(e!==null);vn===0&&(vn=5)}function To(n,e,t){var i=Tt,r=lr.transition;try{lr.transition=null,Tt=1,Kw(n,e,t,i)}finally{lr.transition=r,Tt=i}return null}function Kw(n,e,t,i){do Ya();while(Fs!==null);if(ht&6)throw Error(he(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(he(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(b1(n,s),n===Rn&&(fn=Rn=null,Nn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||bc||(bc=!0,dM(Xf,function(){return Ya(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=lr.transition,lr.transition=null;var o=Tt;Tt=1;var a=ht;ht|=4,a_.current=null,Vw(n,t),iM(t,n),mw(Gp),qf=!!Hp,Gp=Hp=null,n.current=t,Ww(t),S1(),ht=a,Tt=o,lr.transition=s}else n.current=t;if(bc&&(bc=!1,Fs=n,ud=r),s=n.pendingLanes,s===0&&(Zs=null),E1(t.stateNode),vi(n,tn()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(ld)throw ld=!1,n=lm,lm=null,n;return ud&1&&n.tag!==0&&Ya(),s=n.pendingLanes,s&1?n===um?cu++:(cu=0,um=n):cu=0,ho(),null}function Ya(){if(Fs!==null){var n=VS(ud),e=lr.transition,t=Tt;try{if(lr.transition=null,Tt=16>n?16:n,Fs===null)var i=!1;else{if(n=Fs,Fs=null,ud=0,ht&6)throw Error(he(331));var r=ht;for(ht|=4,Pe=n.current;Pe!==null;){var s=Pe,o=s.child;if(Pe.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Pe=u;Pe!==null;){var c=Pe;switch(c.tag){case 0:case 11:case 15:lu(8,c,s)}var h=c.child;if(h!==null)h.return=c,Pe=h;else for(;Pe!==null;){c=Pe;var f=c.sibling,d=c.return;if(eM(c),c===u){Pe=null;break}if(f!==null){f.return=d,Pe=f;break}Pe=d}}}var g=s.alternate;if(g!==null){var x=g.child;if(x!==null){g.child=null;do{var _=x.sibling;x.sibling=null,x=_}while(x!==null)}}Pe=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Pe=o;else e:for(;Pe!==null;){if(s=Pe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:lu(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,Pe=p;break e}Pe=s.return}}var m=n.current;for(Pe=m;Pe!==null;){o=Pe;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,Pe=y;else e:for(o=m;Pe!==null;){if(a=Pe,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Wd(9,a)}}catch(E){Kt(a,a.return,E)}if(a===o){Pe=null;break e}var S=a.sibling;if(S!==null){S.return=a.return,Pe=S;break e}Pe=a.return}}if(ht=r,ho(),zr&&typeof zr.onPostCommitFiberRoot=="function")try{zr.onPostCommitFiberRoot(Od,n)}catch{}i=!0}return i}finally{Tt=t,lr.transition=e}}return!1}function _v(n,e,t){e=ol(t,e),e=Vy(n,e,1),n=Ks(n,e,1),e=oi(),n!==null&&(nc(n,1,e),vi(n,e))}function Kt(n,e,t){if(n.tag===3)_v(n,n,t);else for(;e!==null;){if(e.tag===3){_v(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Zs===null||!Zs.has(i))){n=ol(t,n),n=Wy(e,n,1),e=Ks(e,n,1),n=oi(),e!==null&&(nc(e,1,n),vi(e,n));break}}e=e.return}}function Zw(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=oi(),n.pingedLanes|=n.suspendedLanes&t,Rn===n&&(Nn&t)===t&&(vn===4||vn===3&&(Nn&130023424)===Nn&&500>tn()-u_?No(n,0):l_|=t),vi(n,e)}function cM(n,e){e===0&&(n.mode&1?(e=xc,xc<<=1,!(xc&130023424)&&(xc=4194304)):e=1);var t=oi();n=ps(n,e),n!==null&&(nc(n,e,t),vi(n,t))}function Qw(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),cM(n,t)}function jw(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(he(314))}i!==null&&i.delete(e),cM(n,t)}var fM;fM=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||gi.current)pi=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return pi=!1,Bw(n,e,t);pi=!!(n.flags&131072)}else pi=!1,Ft&&e.flags&1048576&&my(e,ed,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;yf(n,e),n=e.pendingProps;var r=nl(e,Zn.current);Xa(e,t),r=n_(null,e,i,n,r,t);var s=i_();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,_i(i)?(s=!0,jf(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Qg(e),r.updater=Vd,e.stateNode=r,r._reactInternals=e,Qp(e,i,n,t),e=em(null,e,i,!0,s,t)):(e.tag=0,Ft&&s&&Wg(e),ni(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(yf(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=eA(i),n=vr(i,n),r){case 0:e=Jp(null,e,i,n,t);break e;case 1:e=av(null,e,i,n,t);break e;case 11:e=sv(null,e,i,n,t);break e;case 14:e=ov(null,e,i,vr(i.type,n),t);break e}throw Error(he(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:vr(i,r),Jp(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:vr(i,r),av(n,e,i,r,t);case 3:e:{if($y(e),n===null)throw Error(he(387));i=e.pendingProps,s=e.memoizedState,r=s.element,yy(n,e),id(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=ol(Error(he(423)),e),e=lv(n,e,i,t,r);break e}else if(i!==r){r=ol(Error(he(424)),e),e=lv(n,e,i,t,r);break e}else for(Bi=$s(e.stateNode.containerInfo.firstChild),Vi=e,Ft=!0,Sr=null,t=xy(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(il(),i===r){e=ms(n,e,t);break e}ni(n,e,i,t)}e=e.child}return e;case 5:return My(e),n===null&&$p(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Vp(i,r)?o=null:s!==null&&Vp(i,s)&&(e.flags|=32),qy(n,e),ni(n,e,o,t),e.child;case 6:return n===null&&$p(e),null;case 13:return Ky(n,e,t);case 4:return jg(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=rl(e,null,i,t):ni(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:vr(i,r),sv(n,e,i,r,t);case 7:return ni(n,e,e.pendingProps,t),e.child;case 8:return ni(n,e,e.pendingProps.children,t),e.child;case 12:return ni(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Dt(td,i._currentValue),i._currentValue=o,s!==null)if(Ar(s.value,o)){if(s.children===r.children&&!gi.current){e=ms(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=ls(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Kp(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(he(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Kp(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}ni(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Xa(e,t),r=cr(r),i=i(r),e.flags|=1,ni(n,e,i,t),e.child;case 14:return i=e.type,r=vr(i,e.pendingProps),r=vr(i.type,r),ov(n,e,i,r,t);case 15:return Xy(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:vr(i,r),yf(n,e),e.tag=1,_i(i)?(n=!0,jf(e)):n=!1,Xa(e,t),Gy(e,i,r),Qp(e,i,r,t),em(null,e,i,!0,n,t);case 19:return Zy(n,e,t);case 22:return Yy(n,e,t)}throw Error(he(156,e.tag))};function dM(n,e){return BS(n,e)}function Jw(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function sr(n,e,t,i){return new Jw(n,e,t,i)}function h_(n){return n=n.prototype,!(!n||!n.isReactComponent)}function eA(n){if(typeof n=="function")return h_(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Dg)return 11;if(n===Ng)return 14}return 2}function js(n,e){var t=n.alternate;return t===null?(t=sr(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Tf(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")h_(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case Ra:return Io(t.children,r,s,e);case Lg:o=8,r|=8;break;case yp:return n=sr(12,t,e,r|2),n.elementType=yp,n.lanes=s,n;case Mp:return n=sr(13,t,e,r),n.elementType=Mp,n.lanes=s,n;case Ep:return n=sr(19,t,e,r),n.elementType=Ep,n.lanes=s,n;case MS:return Yd(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case SS:o=10;break e;case yS:o=9;break e;case Dg:o=11;break e;case Ng:o=14;break e;case Ls:o=16,i=null;break e}throw Error(he(130,n==null?n:typeof n,""))}return e=sr(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function Io(n,e,t,i){return n=sr(7,n,i,e),n.lanes=t,n}function Yd(n,e,t,i){return n=sr(22,n,i,e),n.elementType=MS,n.lanes=t,n.stateNode={isHidden:!1},n}function Ph(n,e,t){return n=sr(6,n,null,e),n.lanes=t,n}function Lh(n,e,t){return e=sr(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function tA(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=fh(0),this.expirationTimes=fh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function p_(n,e,t,i,r,s,o,a,l){return n=new tA(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=sr(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Qg(s),n}function nA(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Aa,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function hM(n){if(!n)return ro;n=n._reactInternals;e:{if(na(n)!==n||n.tag!==1)throw Error(he(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(_i(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(he(171))}if(n.tag===1){var t=n.type;if(_i(t))return hy(n,t,e)}return e}function pM(n,e,t,i,r,s,o,a,l){return n=p_(t,i,!0,n,r,s,o,a,l),n.context=hM(null),t=n.current,i=oi(),r=Qs(t),s=ls(i,r),s.callback=e??null,Ks(t,s,r),n.current.lanes=r,nc(n,r,i),vi(n,i),n}function qd(n,e,t,i){var r=e.current,s=oi(),o=Qs(r);return t=hM(t),e.context===null?e.context=t:e.pendingContext=t,e=ls(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Ks(r,e,o),n!==null&&(wr(n,r,o,s),vf(n,r,o)),o}function fd(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function vv(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function m_(n,e){vv(n,e),(n=n.alternate)&&vv(n,e)}function iA(){return null}var mM=typeof reportError=="function"?reportError:function(n){console.error(n)};function g_(n){this._internalRoot=n}$d.prototype.render=g_.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(he(409));qd(n,e,null,null)};$d.prototype.unmount=g_.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;$o(function(){qd(null,n,null,null)}),e[hs]=null}};function $d(n){this._internalRoot=n}$d.prototype.unstable_scheduleHydration=function(n){if(n){var e=YS();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Ns.length&&e!==0&&e<Ns[t].priority;t++);Ns.splice(t,0,n),t===0&&$S(n)}};function __(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Kd(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function xv(){}function rA(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=fd(o);s.call(u)}}var o=pM(e,i,n,0,null,!1,!1,"",xv);return n._reactRootContainer=o,n[hs]=o.current,Lu(n.nodeType===8?n.parentNode:n),$o(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=fd(l);a.call(u)}}var l=p_(n,0,!1,null,null,!1,!1,"",xv);return n._reactRootContainer=l,n[hs]=l.current,Lu(n.nodeType===8?n.parentNode:n),$o(function(){qd(e,l,t,i)}),l}function Zd(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=fd(o);a.call(l)}}qd(e,o,n,r)}else o=rA(t,e,n,r,i);return fd(o)}WS=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Wl(e.pendingLanes);t!==0&&(Og(e,t|1),vi(e,tn()),!(ht&6)&&(al=tn()+500,ho()))}break;case 13:$o(function(){var i=ps(n,1);if(i!==null){var r=oi();wr(i,n,1,r)}}),m_(n,1)}};Fg=function(n){if(n.tag===13){var e=ps(n,134217728);if(e!==null){var t=oi();wr(e,n,134217728,t)}m_(n,134217728)}};XS=function(n){if(n.tag===13){var e=Qs(n),t=ps(n,e);if(t!==null){var i=oi();wr(t,n,e,i)}m_(n,e)}};YS=function(){return Tt};qS=function(n,e){var t=Tt;try{return Tt=n,e()}finally{Tt=t}};Np=function(n,e,t){switch(e){case"input":if(Ap(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=zd(i);if(!r)throw Error(he(90));TS(i),Ap(i,r)}}}break;case"textarea":AS(n,t);break;case"select":e=t.value,e!=null&&Ha(n,!!t.multiple,e,!1)}};NS=c_;IS=$o;var sA={usingClientEntryPoint:!1,Events:[rc,La,zd,LS,DS,c_]},Dl={findFiberByHostInstance:Co,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},oA={bundleType:Dl.bundleType,version:Dl.version,rendererPackageName:Dl.rendererPackageName,rendererConfig:Dl.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:xs.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=FS(n),n===null?null:n.stateNode},findFiberByHostInstance:Dl.findFiberByHostInstance||iA,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Pc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Pc.isDisabled&&Pc.supportsFiber)try{Od=Pc.inject(oA),zr=Pc}catch{}}Ki.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=sA;Ki.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!__(e))throw Error(he(200));return nA(n,e,null,t)};Ki.createRoot=function(n,e){if(!__(n))throw Error(he(299));var t=!1,i="",r=mM;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=p_(n,1,!1,null,null,t,!1,i,r),n[hs]=e.current,Lu(n.nodeType===8?n.parentNode:n),new g_(e)};Ki.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(he(188)):(n=Object.keys(n).join(","),Error(he(268,n)));return n=FS(e),n=n===null?null:n.stateNode,n};Ki.flushSync=function(n){return $o(n)};Ki.hydrate=function(n,e,t){if(!Kd(e))throw Error(he(200));return Zd(null,n,e,!0,t)};Ki.hydrateRoot=function(n,e,t){if(!__(n))throw Error(he(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=mM;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=pM(e,null,n,1,t??null,r,!1,s,o),n[hs]=e.current,Lu(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new $d(e)};Ki.render=function(n,e,t){if(!Kd(e))throw Error(he(200));return Zd(null,n,e,!1,t)};Ki.unmountComponentAtNode=function(n){if(!Kd(n))throw Error(he(40));return n._reactRootContainer?($o(function(){Zd(null,null,n,!1,function(){n._reactRootContainer=null,n[hs]=null})}),!0):!1};Ki.unstable_batchedUpdates=c_;Ki.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Kd(t))throw Error(he(200));if(n==null||n._reactInternals===void 0)throw Error(he(38));return Zd(n,e,t,!1,i)};Ki.version="18.3.1-next-f1338f8080-20240426";function gM(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(gM)}catch(n){console.error(n)}}gM(),gS.exports=Ki;var aA=gS.exports,_M,Sv=aA;_M=Sv.createRoot,Sv.hydrateRoot;function jr(n){if(n===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}function vM(n,e){n.prototype=Object.create(e.prototype),n.prototype.constructor=n,n.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Wi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},zu={duration:.5,overwrite:!1,delay:0},v_,In,kt,or=1e8,wt=1/or,dm=Math.PI*2,lA=dm/4,uA=0,xM=Math.sqrt,cA=Math.cos,fA=Math.sin,Cn=function(e){return typeof e=="string"},Qt=function(e){return typeof e=="function"},gs=function(e){return typeof e=="number"},x_=function(e){return typeof e>"u"},Vr=function(e){return typeof e=="object"},xi=function(e){return e!==!1},S_=function(){return typeof window<"u"},Lc=function(e){return Qt(e)||Cn(e)},SM=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},$n=Array.isArray,dA=/random\([^)]+\)/g,hA=/,\s*/g,yv=/(?:-?\.?\d|\.)+/gi,yM=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ka=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Dh=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,MM=/[+-]=-?[.\d]+/,pA=/[^,'"\[\]\s]+/gi,mA=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Gt,Lr,hm,y_,qi={},dd={},EM,TM=function(e){return(dd=ll(e,qi))&&Ri},M_=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Hu=function(e,t){return!t&&console.warn(e)},wM=function(e,t){return e&&(qi[e]=t)&&dd&&(dd[e]=t)||qi},Gu=function(){return 0},gA={suppressEvents:!0,isStart:!0,kill:!1},wf={suppressEvents:!0,kill:!1},_A={suppressEvents:!0},E_={},Js=[],pm={},AM,Ui={},Nh={},Mv=30,Af=[],T_="",w_=function(e){var t=e[0],i,r;if(Vr(t)||Qt(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(r=Af.length;r--&&!Af[r].targetTest(t););i=Af[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new $M(e[r],i)))||e.splice(r,1);return e},Uo=function(e){return e._gsap||w_(ar(e))[0]._gsap},RM=function(e,t,i){return(i=e[t])&&Qt(i)?e[t]():x_(i)&&e.getAttribute&&e.getAttribute(t)||i},Si=function(e,t){return(e=e.split(",")).forEach(t)||e},en=function(e){return Math.round(e*1e5)/1e5||0},zt=function(e){return Math.round(e*1e7)/1e7||0},qa=function(e,t){var i=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+r:i==="-"?e-r:i==="*"?e*r:e/r},vA=function(e,t){for(var i=t.length,r=0;e.indexOf(t[r])<0&&++r<i;);return r<i},hd=function(){var e=Js.length,t=Js.slice(0),i,r;for(pm={},Js.length=0,i=0;i<e;i++)r=t[i],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},A_=function(e){return!!(e._initted||e._startAt||e.add)},CM=function(e,t,i,r){Js.length&&!In&&hd(),e.render(t,i,!!(In&&t<0&&A_(e))),Js.length&&!In&&hd()},bM=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(pA).length<2?t:Cn(e)?e.trim():e},PM=function(e){return e},$i=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},xA=function(e){return function(t,i){for(var r in i)r in t||r==="duration"&&e||r==="ease"||(t[r]=i[r])}},ll=function(e,t){for(var i in t)e[i]=t[i];return e},Ev=function n(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=Vr(t[i])?n(e[i]||(e[i]={}),t[i]):t[i]);return e},pd=function(e,t){var i={},r;for(r in e)r in t||(i[r]=e[r]);return i},fu=function(e){var t=e.parent||Gt,i=e.keyframes?xA($n(e.keyframes)):$i;if(xi(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},SA=function(e,t){for(var i=e.length,r=i===t.length;r&&i--&&e[i]===t[i];);return i<0},LM=function(e,t,i,r,s){var o=e[r],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[r]=t,t._prev=o,t.parent=t._dp=e,t},Qd=function(e,t,i,r){i===void 0&&(i="_first"),r===void 0&&(r="_last");var s=t._prev,o=t._next;s?s._next=o:e[i]===t&&(e[i]=o),o?o._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},so=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Oo=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},yA=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},mm=function(e,t,i,r){return e._startAt&&(In?e._startAt.revert(wf):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},MA=function n(e){return!e||e._ts&&n(e.parent)},Tv=function(e){return e._repeat?ul(e._tTime,e=e.duration()+e._rDelay)*e:0},ul=function(e,t){var i=Math.floor(e=zt(e/t));return e&&i===e?i-1:i},md=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},jd=function(e){return e._end=zt(e._start+(e._tDur/Math.abs(e._ts||e._rts||wt)||0))},Jd=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=zt(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),jd(e),i._dirty||Oo(i,e)),e},DM=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=md(e.rawTime(),t),(!t._dur||oc(0,t.totalDuration(),i)-t._tTime>wt)&&t.render(i,!0)),Oo(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-wt}},Ur=function(e,t,i,r){return t.parent&&so(t),t._start=zt((gs(i)?i:!i&&gd(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==Gt?Ji(e,i,t):e._time)+t._delay),t._end=zt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),LM(e,t,"_first","_last",e._sort?"_start":0),gd(t)||(e._recent=t),r||DM(e,t),e._ts<0&&Jd(e,e._tTime),e},NM=function(e,t){return(qi.ScrollTrigger||M_("scrollTrigger",t))&&qi.ScrollTrigger.create(t,e)},IM=function(e,t,i,r,s){if(C_(e,t,s),!e._initted)return 1;if(!i&&e._pt&&!In&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&AM!==ki.frame)return Js.push(e),e._lazy=[s,r],1},EA=function n(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||n(t))},gd=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},TA=function(e,t,i,r){var s=e.ratio,o=t<0||!t&&(!e._start&&EA(e)&&!(!e._initted&&gd(e))||(e._ts<0||e._dp._ts<0)&&!gd(e))?0:1,a=e._rDelay,l=0,u,c,h;if(a&&e._repeat&&(l=oc(0,e._tDur,t),c=ul(l,a),e._yoyo&&c&1&&(o=1-o),c!==ul(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||In||r||e._zTime===wt||!t&&e._zTime){if(!e._initted&&IM(e,t,r,i,l))return;for(h=e._zTime,e._zTime=t||(i?wt:0),i||(i=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,u=e._pt;u;)u.r(o,u.d),u=u._next;t<0&&mm(e,t,i,!0),e._onUpdate&&!i&&zi(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&zi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&so(e,1),!i&&!In&&(zi(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},wA=function(e,t,i){var r;if(i>t)for(r=e._first;r&&r._start<=i;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=i;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},cl=function(e,t,i,r){var s=e._repeat,o=zt(t)||0,a=e._tTime/e._tDur;return a&&!r&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:zt(o*(s+1)+e._rDelay*s):o,a>0&&!r&&Jd(e,e._tTime=e._tDur*a),e.parent&&jd(e),i||Oo(e.parent,e),e},wv=function(e){return e instanceof di?Oo(e):cl(e,e._dur)},AA={_start:0,endTime:Gu,totalDuration:Gu},Ji=function n(e,t,i){var r=e.labels,s=e._recent||AA,o=e.duration()>=or?s.endTime(!1):e._dur,a,l,u;return Cn(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),u=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(u?(a<0?s:i).totalDuration()/100:1)):a<0?(t in r||(r[t]=o),r[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),u&&i&&(l=l/100*($n(i)?i[0]:i).totalDuration()),a>1?n(e,t.substr(0,a-1),i)+l:o+l)):t==null?o:+t},du=function(e,t,i){var r=gs(t[1]),s=(r?2:1)+(e<2?0:1),o=t[s],a,l;if(r&&(o.duration=t[1]),o.parent=i,e){for(a=o,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=xi(l.vars.inherit)&&l.parent;o.immediateRender=xi(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new cn(t[0],o,t[s+1])},po=function(e,t){return e||e===0?t(e):t},oc=function(e,t,i){return i<e?e:i>t?t:i},Yn=function(e,t){return!Cn(e)||!(t=mA.exec(e))?"":t[1]},RA=function(e,t,i){return po(i,function(r){return oc(e,t,r)})},gm=[].slice,UM=function(e,t){return e&&Vr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Vr(e[0]))&&!e.nodeType&&e!==Lr},CA=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(r){var s;return Cn(r)&&!t||UM(r,1)?(s=i).push.apply(s,ar(r)):i.push(r)})||i},ar=function(e,t,i){return kt&&!t&&kt.selector?kt.selector(e):Cn(e)&&!i&&(hm||!fl())?gm.call((t||y_).querySelectorAll(e),0):$n(e)?CA(e,i):UM(e)?gm.call(e,0):e?[e]:[]},_m=function(e){return e=ar(e)[0]||Hu("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return ar(t,i.querySelectorAll?i:i===e?Hu("Invalid scope")||y_.createElement("div"):e)}},OM=function(e){return e.sort(function(){return .5-Math.random()})},FM=function(e){if(Qt(e))return e;var t=Vr(e)?e:{each:e},i=Fo(t.ease),r=t.from||0,s=parseFloat(t.base)||0,o={},a=r>0&&r<1,l=isNaN(r)||a,u=t.axis,c=r,h=r;return Cn(r)?c=h={center:.5,edges:.5,end:1}[r]||0:!a&&l&&(c=r[0],h=r[1]),function(f,d,g){var x=(g||t).length,_=o[x],p,m,y,S,E,T,v,M,P;if(!_){if(P=t.grid==="auto"?0:(t.grid||[1,or])[1],!P){for(v=-or;v<(v=g[P++].getBoundingClientRect().left)&&P<x;);P<x&&P--}for(_=o[x]=[],p=l?Math.min(P,x)*c-.5:r%P,m=P===or?0:l?x*h/P-.5:r/P|0,v=0,M=or,T=0;T<x;T++)y=T%P-p,S=m-(T/P|0),_[T]=E=u?Math.abs(u==="y"?S:y):xM(y*y+S*S),E>v&&(v=E),E<M&&(M=E);r==="random"&&OM(_),_.max=v-M,_.min=M,_.v=x=(parseFloat(t.amount)||parseFloat(t.each)*(P>x?x-1:u?u==="y"?x/P:P:Math.max(P,x/P))||0)*(r==="edges"?-1:1),_.b=x<0?s-x:s,_.u=Yn(t.amount||t.each)||0,i=i&&x<0?HA(i):i}return x=(_[f]-_.min)/_.max||0,zt(_.b+(i?i(x):x)*_.v)+_.u}},vm=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var r=zt(Math.round(parseFloat(i)/e)*e*t);return(r-r%1)/t+(gs(i)?0:Yn(i))}},kM=function(e,t){var i=$n(e),r,s;return!i&&Vr(e)&&(r=i=e.radius||or,e.values?(e=ar(e.values),(s=!gs(e[0]))&&(r*=r)):e=vm(e.increment)),po(t,i?Qt(e)?function(o){return s=e(o),Math.abs(s-o)<=r?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),u=or,c=0,h=e.length,f,d;h--;)s?(f=e[h].x-a,d=e[h].y-l,f=f*f+d*d):f=Math.abs(e[h]-a),f<u&&(u=f,c=h);return c=!r||u<=r?e[c]:o,s||c===o||gs(o)?c:c+Yn(o)}:vm(e))},BM=function(e,t,i,r){return po($n(e)?!t:i===!0?!!(i=0):!r,function(){return $n(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(r=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*r)/r})},bA=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(r){return t.reduce(function(s,o){return o(s)},r)}},PA=function(e,t){return function(i){return e(parseFloat(i))+(t||Yn(i))}},LA=function(e,t,i){return HM(e,t,0,1,i)},zM=function(e,t,i){return po(i,function(r){return e[~~t(r)]})},DA=function n(e,t,i){var r=t-e;return $n(e)?zM(e,n(0,e.length),t):po(i,function(s){return(r+(s-e)%r)%r+e})},NA=function n(e,t,i){var r=t-e,s=r*2;return $n(e)?zM(e,n(0,e.length-1),t):po(i,function(o){return o=(s+(o-e)%s)%s||0,e+(o>r?s-o:o)})},Vu=function(e){return e.replace(dA,function(t){var i=t.indexOf("[")+1,r=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(hA);return BM(i?r:+r[0],i?0:+r[1],+r[2]||1e-5)})},HM=function(e,t,i,r,s){var o=t-e,a=r-i;return po(s,function(l){return i+((l-e)/o*a||0)})},IA=function n(e,t,i,r){var s=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!s){var o=Cn(e),a={},l,u,c,h,f;if(i===!0&&(r=1)&&(i=null),o)e={p:e},t={p:t};else if($n(e)&&!$n(t)){for(c=[],h=e.length,f=h-2,u=1;u<h;u++)c.push(n(e[u-1],e[u]));h--,s=function(g){g*=h;var x=Math.min(f,~~g);return c[x](g-x)},i=t}else r||(e=ll($n(e)?[]:{},e));if(!c){for(l in t)R_.call(a,e,l,"get",t[l]);s=function(g){return L_(g,a)||(o?e.p:e)}}}return po(i,s)},Av=function(e,t,i){var r=e.labels,s=or,o,a,l;for(o in r)a=r[o]-t,a<0==!!i&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},zi=function(e,t,i){var r=e.vars,s=r[t],o=kt,a=e._ctx,l,u,c;if(s)return l=r[t+"Params"],u=r.callbackScope||e,i&&Js.length&&hd(),a&&(kt=a),c=l?s.apply(u,l):s.call(u),kt=o,c},Yl=function(e){return so(e),e.scrollTrigger&&e.scrollTrigger.kill(!!In),e.progress()<1&&zi(e,"onInterrupt"),e},Ba,GM=[],VM=function(e){if(e)if(e=!e.name&&e.default||e,S_()||e.headless){var t=e.name,i=Qt(e),r=t&&!i&&e.init?function(){this._props=[]}:e,s={init:Gu,render:L_,add:R_,kill:QA,modifier:ZA,rawVars:0},o={targetTest:0,get:0,getSetter:P_,aliases:{},register:0};if(fl(),e!==r){if(Ui[t])return;$i(r,$i(pd(e,s),o)),ll(r.prototype,ll(s,pd(e,o))),Ui[r.prop=t]=r,e.targetTest&&(Af.push(r),E_[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}wM(t,r),e.register&&e.register(Ri,r,yi)}else GM.push(e)},Pt=255,ql={aqua:[0,Pt,Pt],lime:[0,Pt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Pt],navy:[0,0,128],white:[Pt,Pt,Pt],olive:[128,128,0],yellow:[Pt,Pt,0],orange:[Pt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Pt,0,0],pink:[Pt,192,203],cyan:[0,Pt,Pt],transparent:[Pt,Pt,Pt,0]},Ih=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*Pt+.5|0},WM=function(e,t,i){var r=e?gs(e)?[e>>16,e>>8&Pt,e&Pt]:0:ql.black,s,o,a,l,u,c,h,f,d,g;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),ql[e])r=ql[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Pt,r&Pt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Pt,e&Pt]}else if(e.substr(0,3)==="hsl"){if(r=g=e.match(yv),!t)l=+r[0]%360/360,u=+r[1]/100,c=+r[2]/100,o=c<=.5?c*(u+1):c+u-c*u,s=c*2-o,r.length>3&&(r[3]*=1),r[0]=Ih(l+1/3,s,o),r[1]=Ih(l,s,o),r[2]=Ih(l-1/3,s,o);else if(~e.indexOf("="))return r=e.match(yM),i&&r.length<4&&(r[3]=1),r}else r=e.match(yv)||ql.transparent;r=r.map(Number)}return t&&!g&&(s=r[0]/Pt,o=r[1]/Pt,a=r[2]/Pt,h=Math.max(s,o,a),f=Math.min(s,o,a),c=(h+f)/2,h===f?l=u=0:(d=h-f,u=c>.5?d/(2-h-f):d/(h+f),l=h===s?(o-a)/d+(o<a?6:0):h===o?(a-s)/d+2:(s-o)/d+4,l*=60),r[0]=~~(l+.5),r[1]=~~(u*100+.5),r[2]=~~(c*100+.5)),i&&r.length<4&&(r[3]=1),r},XM=function(e){var t=[],i=[],r=-1;return e.split(eo).forEach(function(s){var o=s.match(ka)||[];t.push.apply(t,o),i.push(r+=o.length+1)}),t.c=i,t},Rv=function(e,t,i){var r="",s=(e+r).match(eo),o=t?"hsla(":"rgba(",a=0,l,u,c,h;if(!s)return e;if(s=s.map(function(f){return(f=WM(f,t,1))&&o+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),i&&(c=XM(e),l=i.c,l.join(r)!==c.c.join(r)))for(u=e.replace(eo,"1").split(ka),h=u.length-1;a<h;a++)r+=u[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(c.length?c:s.length?s:i).shift());if(!u)for(u=e.split(eo),h=u.length-1;a<h;a++)r+=u[a]+s[a];return r+u[h]},eo=function(){var n="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in ql)n+="|"+e+"\\b";return new RegExp(n+")","gi")}(),UA=/hsl[a]?\(/,YM=function(e){var t=e.join(" "),i;if(eo.lastIndex=0,eo.test(t))return i=UA.test(t),e[1]=Rv(e[1],i),e[0]=Rv(e[0],i,XM(e[1])),!0},Wu,ki=function(){var n=Date.now,e=500,t=33,i=n(),r=i,s=1e3/240,o=s,a=[],l,u,c,h,f,d,g=function x(_){var p=n()-r,m=_===!0,y,S,E,T;if((p>e||p<0)&&(i+=p-t),r+=p,E=r-i,y=E-o,(y>0||m)&&(T=++h.frame,f=E-h.time*1e3,h.time=E=E/1e3,o+=y+(y>=s?0:s-y),S=1),m||(l=u(x)),S)for(d=0;d<a.length;d++)a[d](E,f,T,_)};return h={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(_){return f/(1e3/(_||60))},wake:function(){EM&&(!hm&&S_()&&(Lr=hm=window,y_=Lr.document||{},qi.gsap=Ri,(Lr.gsapVersions||(Lr.gsapVersions=[])).push(Ri.version),TM(dd||Lr.GreenSockGlobals||!Lr.gsap&&Lr||{}),GM.forEach(VM)),c=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),u=c||function(_){return setTimeout(_,o-h.time*1e3+1|0)},Wu=1,g(2))},sleep:function(){(c?cancelAnimationFrame:clearTimeout)(l),Wu=0,u=Gu},lagSmoothing:function(_,p){e=_||1/0,t=Math.min(p||33,e)},fps:function(_){s=1e3/(_||240),o=h.time*1e3+s},add:function(_,p,m){var y=p?function(S,E,T,v){_(S,E,T,v),h.remove(y)}:_;return h.remove(_),a[m?"unshift":"push"](y),fl(),y},remove:function(_,p){~(p=a.indexOf(_))&&a.splice(p,1)&&d>=p&&d--},_listeners:a},h}(),fl=function(){return!Wu&&ki.wake()},lt={},OA=/^[\d.\-M][\d.\-,\s]/,FA=/["']/g,kA=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),r=i[0],s=1,o=i.length,a,l,u;s<o;s++)l=i[s],a=s!==o-1?l.lastIndexOf(","):l.length,u=l.substr(0,a),t[r]=isNaN(u)?u.replace(FA,"").trim():+u,r=l.substr(a+1).trim();return t},BA=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<i?e.indexOf(")",i+1):i)},zA=function(e){var t=(e+"").split("("),i=lt[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[kA(t[1])]:BA(e).split(",").map(bM)):lt._CE&&OA.test(e)?lt._CE("",e):i},HA=function(e){return function(t){return 1-e(1-t)}},Fo=function(e,t){return e&&(Qt(e)?e:lt[e]||zA(e))||t},ia=function(e,t,i,r){i===void 0&&(i=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:i,easeInOut:r},o;return Si(e,function(a){lt[a]=qi[a]=s,lt[o=a.toLowerCase()]=i;for(var l in s)lt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=lt[a+"."+l]=s[l]}),s},qM=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Uh=function n(e,t,i){var r=t>=1?t:1,s=(i||(e?.3:.45))/(t<1?t:1),o=s/dm*(Math.asin(1/r)||0),a=function(c){return c===1?1:r*Math.pow(2,-10*c)*fA((c-o)*s)+1},l=e==="out"?a:e==="in"?function(u){return 1-a(1-u)}:qM(a);return s=dm/s,l.config=function(u,c){return n(e,u,c)},l},Oh=function n(e,t){t===void 0&&(t=1.70158);var i=function(o){return o?--o*o*((t+1)*o+t)+1:0},r=e==="out"?i:e==="in"?function(s){return 1-i(1-s)}:qM(i);return r.config=function(s){return n(e,s)},r};Si("Linear,Quad,Cubic,Quart,Quint,Strong",function(n,e){var t=e<5?e+1:e;ia(n+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});lt.Linear.easeNone=lt.none=lt.Linear.easeIn;ia("Elastic",Uh("in"),Uh("out"),Uh());(function(n,e){var t=1/e,i=2*t,r=2.5*t,s=function(a){return a<t?n*a*a:a<i?n*Math.pow(a-1.5/e,2)+.75:a<r?n*(a-=2.25/e)*a+.9375:n*Math.pow(a-2.625/e,2)+.984375};ia("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);ia("Expo",function(n){return Math.pow(2,10*(n-1))*n+n*n*n*n*n*n*(1-n)});ia("Circ",function(n){return-(xM(1-n*n)-1)});ia("Sine",function(n){return n===1?1:-cA(n*lA)+1});ia("Back",Oh("in"),Oh("out"),Oh());lt.SteppedEase=lt.steps=qi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,r=e+(t?0:1),s=t?1:0,o=1-wt;return function(a){return((r*oc(0,o,a)|0)+s)*i}}};zu.ease=lt["quad.out"];Si("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(n){return T_+=n+","+n+"Params,"});var $M=function(e,t){this.id=uA++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:RM,this.set=t?t.getSetter:P_},Xu=function(){function n(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,cl(this,+t.duration,1,1),this.data=t.data,kt&&(this._ctx=kt,kt.data.push(this)),Wu||ki.wake()}var e=n.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,cl(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,r){if(fl(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Jd(this,i),!s._dp||s.parent||DM(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&Ur(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===wt||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),CM(this,i,r)),this},e.time=function(i,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+Tv(this))%(this._dur+this._rDelay)||(i?this._dur:0),r):this._time},e.totalProgress=function(i,r){return arguments.length?this.totalTime(this.totalDuration()*i,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+Tv(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,r):this._repeat?ul(this._tTime,s)+1:1},e.timeScale=function(i,r){if(!arguments.length)return this._rts===-wt?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?md(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-wt?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(oc(-Math.abs(this._delay),a,s),r!==!1),jd(this),yA(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{fl(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==wt,o;if(s)for(this._tTime-=wt,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=r+wt){s=!1;break}o=o._next}this.totalTime(r,s)}return this},e.startTime=function(i){if(arguments.length){this._start=zt(i);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&Ur(r,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(xi(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var r=this.parent||this._dp;return r?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?md(r.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=_A);var r=In;return In=i,A_(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),In=r,this},e.globalTime=function(i){for(var r=this,s=arguments.length?i:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,wv(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var r=this._time;return this._rDelay=i,wv(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,r){return this.totalTime(Ji(this,i),xi(r))},e.restart=function(i,r){return this.play().totalTime(i?-this._delay:0,xi(r)),this._dur||(this._zTime=-wt),this},e.play=function(i,r){return i!=null&&this.seek(i,r),this.reversed(!1).paused(!1)},e.reverse=function(i,r){return i!=null&&this.seek(i||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(i,r){return i!=null&&this.seek(i,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-wt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-wt,this},e.isActive=function(){var i=this.parent||this._dp,r=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=r&&s<this.endTime(!0)-wt)},e.eventCallback=function(i,r,s){var o=this.vars;return arguments.length>1?(r?(o[i]=r,s&&(o[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=r)):delete o[i],this):o[i]},e.then=function(i){var r=this,s=r._prom;return new Promise(function(o){var a=Qt(i)?i:PM,l=function(){var c=r.then;r.then=null,s&&s(),Qt(a)&&(a=a(r))&&(a.then||a===r)&&(r.then=c),o(a),r.then=c};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){Yl(this)},n}();$i(Xu.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-wt,_prom:0,_ps:!1,_rts:1});var di=function(n){vM(e,n);function e(i,r){var s;return i===void 0&&(i={}),s=n.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=xi(i.sortChildren),Gt&&Ur(i.parent||Gt,jr(s),r),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&NM(jr(s),i.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,o){return du(0,arguments,this),this},t.from=function(r,s,o){return du(1,arguments,this),this},t.fromTo=function(r,s,o,a){return du(2,arguments,this),this},t.set=function(r,s,o){return s.duration=0,s.parent=this,fu(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new cn(r,s,Ji(this,o),1),this},t.call=function(r,s,o){return Ur(this,cn.delayedCall(0,r,s),o)},t.staggerTo=function(r,s,o,a,l,u,c){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=u,o.onCompleteParams=c,o.parent=this,new cn(r,o,Ji(this,l)),this},t.staggerFrom=function(r,s,o,a,l,u,c){return o.runBackwards=1,fu(o).immediateRender=xi(o.immediateRender),this.staggerTo(r,s,o,a,l,u,c)},t.staggerFromTo=function(r,s,o,a,l,u,c,h){return a.startAt=o,fu(a).immediateRender=xi(a.immediateRender),this.staggerTo(r,s,a,l,u,c,h)},t.render=function(r,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,u=this._dur,c=r<=0?0:zt(r),h=this._zTime<0!=r<0&&(this._initted||!u),f,d,g,x,_,p,m,y,S,E,T,v;if(this!==Gt&&c>l&&r>=0&&(c=l),c!==this._tTime||o||h){if(a!==this._time&&u&&(c+=this._time-a,r+=this._time-a),f=c,S=this._start,y=this._ts,p=!y,h&&(u||(a=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(T=this._yoyo,_=u+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(_*100+r,s,o);if(f=zt(c%_),c===l?(x=this._repeat,f=u):(E=zt(c/_),x=~~E,x&&x===E&&(f=u,x--),f>u&&(f=u)),E=ul(this._tTime,_),!a&&this._tTime&&E!==x&&this._tTime-E*_-this._dur<=0&&(E=x),T&&x&1&&(f=u-f,v=1),x!==E&&!this._lock){var M=T&&E&1,P=M===(T&&x&1);if(x<E&&(M=!M),a=M?0:c%u?u:c,this._lock=1,this.render(a||(v?0:zt(x*_)),s,!u)._lock=0,this._tTime=c,!s&&this.parent&&zi(this,"onRepeat"),this.vars.repeatRefresh&&!v&&(this.invalidate()._lock=1,E=x),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(u=this._dur,l=this._tDur,P&&(this._lock=2,a=M?u:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!v&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=wA(this,zt(a),zt(f)),m&&(c-=f-(f=m._start))),this._tTime=c,this._time=f,this._act=!!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,a=0),!a&&c&&u&&!s&&!E&&(zi(this,"onStart"),this._tTime!==c))return this;if(f>=a&&r>=0)for(d=this._first;d;){if(g=d._next,(d._act||f>=d._start)&&d._ts&&m!==d){if(d.parent!==this)return this.render(r,s,o);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,s,o),f!==this._time||!this._ts&&!p){m=0,g&&(c+=this._zTime=-wt);break}}d=g}else{d=this._last;for(var R=r<0?r:f;d;){if(g=d._prev,(d._act||R<=d._end)&&d._ts&&m!==d){if(d.parent!==this)return this.render(r,s,o);if(d.render(d._ts>0?(R-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(R-d._start)*d._ts,s,o||In&&A_(d)),f!==this._time||!this._ts&&!p){m=0,g&&(c+=this._zTime=R?-wt:wt);break}}d=g}}if(m&&!s&&(this.pause(),m.render(f>=a?0:-wt)._zTime=f>=a?1:-1,this._ts))return this._start=S,jd(this),this.render(r,s,o);this._onUpdate&&!s&&zi(this,"onUpdate",!0),(c===l&&this._tTime>=this.totalDuration()||!c&&a)&&(S===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((r||!u)&&(c===l&&this._ts>0||!c&&this._ts<0)&&so(this,1),!s&&!(r<0&&!a)&&(c||a||!l)&&(zi(this,c===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(c<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var o=this;if(gs(s)||(s=Ji(this,s,r)),!(r instanceof Xu)){if($n(r))return r.forEach(function(a){return o.add(a,s)}),this;if(Cn(r))return this.addLabel(r,s);if(Qt(r))r=cn.delayedCall(0,r);else return this}return this!==r?Ur(this,r,s):this},t.getChildren=function(r,s,o,a){r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-or);for(var l=[],u=this._first;u;)u._start>=a&&(u instanceof cn?s&&l.push(u):(o&&l.push(u),r&&l.push.apply(l,u.getChildren(!0,s,o)))),u=u._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===r)return s[o]},t.remove=function(r){return Cn(r)?this.removeLabel(r):Qt(r)?this.killTweensOf(r):(r.parent===this&&Qd(this,r),r===this._recent&&(this._recent=this._last),Oo(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=zt(ki.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),n.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=Ji(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,o){var a=cn.delayedCall(0,s||Gu,o);return a.data="isPause",this._hasPause=1,Ur(this,a,Ji(this,r))},t.removePause=function(r){var s=this._first;for(r=Ji(this,r);s;)s._start===r&&s.data==="isPause"&&so(s),s=s._next},t.killTweensOf=function(r,s,o){for(var a=this.getTweensOf(r,o),l=a.length;l--;)ks!==a[l]&&a[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var o=[],a=ar(r),l=this._first,u=gs(s),c;l;)l instanceof cn?vA(l._targets,a)&&(u?(!ks||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(c=l.getTweensOf(a,s)).length&&o.push.apply(o,c),l=l._next;return o},t.tweenTo=function(r,s){s=s||{};var o=this,a=Ji(o,r),l=s,u=l.startAt,c=l.onStart,h=l.onStartParams,f=l.immediateRender,d,g=cn.to(o,$i({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(u&&"time"in u?u.time:o._time))/o.timeScale())||wt,onStart:function(){if(o.pause(),!d){var _=s.duration||Math.abs((a-(u&&"time"in u?u.time:o._time))/o.timeScale());g._dur!==_&&cl(g,_,0,1).render(g._time,!0,!0),d=1}c&&c.apply(g,h||[])}},s));return f?g.render(0):g},t.tweenFromTo=function(r,s,o){return this.tweenTo(s,$i({startAt:{time:Ji(this,r)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),Av(this,Ji(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),Av(this,Ji(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+wt)},t.shiftChildren=function(r,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,u;for(r=zt(r);a;)a._start>=o&&(a._start+=r,a._end+=r),a=a._next;if(s)for(u in l)l[u]>=o&&(l[u]+=r);return Oo(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return n.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Oo(this)},t.totalDuration=function(r){var s=0,o=this,a=o._last,l=or,u,c,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(h=o.parent;a;)u=a._prev,a._dirty&&a.totalDuration(),c=a._start,c>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Ur(o,a,c-a._delay,1)._lock=0):l=c,c<0&&a._ts&&(s-=c,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=zt(c/o._ts),o._time-=c,o._tTime-=c),o.shiftChildren(-c,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=u;cl(o,o===Gt&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(r){if(Gt._ts&&(CM(Gt,md(r,Gt)),AM=ki.frame),ki.frame>=Mv){Mv+=Wi.autoSleep||120;var s=Gt._first;if((!s||!s._ts)&&Wi.autoSleep&&ki._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ki.sleep()}}},e}(Xu);$i(di.prototype,{_lock:0,_hasPause:0,_forcing:0});var GA=function(e,t,i,r,s,o,a){var l=new yi(this._pt,e,t,0,1,JM,null,s),u=0,c=0,h,f,d,g,x,_,p,m;for(l.b=i,l.e=r,i+="",r+="",(p=~r.indexOf("random("))&&(r=Vu(r)),o&&(m=[i,r],o(m,e,t),i=m[0],r=m[1]),f=i.match(Dh)||[];h=Dh.exec(r);)g=h[0],x=r.substring(u,h.index),d?d=(d+1)%5:x.substr(-5)==="rgba("&&(d=1),g!==f[c++]&&(_=parseFloat(f[c-1])||0,l._pt={_next:l._pt,p:x||c===1?x:",",s:_,c:g.charAt(1)==="="?qa(_,g)-_:parseFloat(g)-_,m:d&&d<4?Math.round:0},u=Dh.lastIndex);return l.c=u<r.length?r.substring(u,r.length):"",l.fp=a,(MM.test(r)||p)&&(l.e=0),this._pt=l,l},R_=function(e,t,i,r,s,o,a,l,u,c){Qt(r)&&(r=r(s||0,e,o));var h=e[t],f=i!=="get"?i:Qt(h)?u?e[t.indexOf("set")||!Qt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](u):e[t]():h,d=Qt(h)?u?qA:QM:b_,g;if(Cn(r)&&(~r.indexOf("random(")&&(r=Vu(r)),r.charAt(1)==="="&&(g=qa(f,r)+(Yn(f)||0),(g||g===0)&&(r=g))),!c||f!==r||xm)return!isNaN(f*r)&&r!==""?(g=new yi(this._pt,e,t,+f||0,r-(f||0),typeof h=="boolean"?KA:jM,0,d),u&&(g.fp=u),a&&g.modifier(a,this,e),this._pt=g):(!h&&!(t in e)&&M_(t,r),GA.call(this,e,t,f,r,d,l||Wi.stringFilter,u))},VA=function(e,t,i,r,s){if(Qt(e)&&(e=hu(e,s,t,i,r)),!Vr(e)||e.style&&e.nodeType||$n(e)||SM(e))return Cn(e)?hu(e,s,t,i,r):e;var o={},a;for(a in e)o[a]=hu(e[a],s,t,i,r);return o},KM=function(e,t,i,r,s,o){var a,l,u,c;if(Ui[e]&&(a=new Ui[e]).init(s,a.rawVars?t[e]:VA(t[e],r,s,o,i),i,r,o)!==!1&&(i._pt=l=new yi(i._pt,s,e,0,1,a.render,a,0,a.priority),i!==Ba))for(u=i._ptLookup[i._targets.indexOf(s)],c=a._props.length;c--;)u[a._props[c]]=l;return a},ks,xm,C_=function n(e,t,i){var r=e.vars,s=r.ease,o=r.startAt,a=r.immediateRender,l=r.lazy,u=r.onUpdate,c=r.runBackwards,h=r.yoyoEase,f=r.keyframes,d=r.autoRevert,g=e._dur,x=e._startAt,_=e._targets,p=e.parent,m=p&&p.data==="nested"?p.vars.targets:_,y=e._overwrite==="auto"&&!v_,S=e.timeline,E=r.easeReverse||h,T,v,M,P,R,N,I,H,L,V,X,k,B;if(S&&(!f||!s)&&(s="none"),e._ease=Fo(s,zu.ease),e._rEase=E&&(Fo(E)||e._ease),e._from=!S&&!!r.runBackwards,e._from&&(e.ratio=1),!S||f&&!r.stagger){if(H=_[0]?Uo(_[0]).harness:0,k=H&&r[H.prop],T=pd(r,E_),x&&(x._zTime<0&&x.progress(1),t<0&&c&&a&&!d?x.render(-1,!0):x.revert(c&&g?wf:gA),x._lazy=0),o){if(so(e._startAt=cn.set(_,$i({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!x&&xi(l),startAt:null,delay:0,onUpdate:u&&function(){return zi(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(In||!a&&!d)&&e._startAt.revert(wf),a&&g&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(c&&g&&!x){if(t&&(a=!1),M=$i({overwrite:!1,data:"isFromStart",lazy:a&&!x&&xi(l),immediateRender:a,stagger:0,parent:p},T),k&&(M[H.prop]=k),so(e._startAt=cn.set(_,M)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(In?e._startAt.revert(wf):e._startAt.render(-1,!0)),e._zTime=t,!a)n(e._startAt,wt,wt);else if(!t)return}for(e._pt=e._ptCache=0,l=g&&xi(l)||l&&!g,v=0;v<_.length;v++){if(R=_[v],I=R._gsap||w_(_)[v]._gsap,e._ptLookup[v]=V={},pm[I.id]&&Js.length&&hd(),X=m===_?v:m.indexOf(R),H&&(L=new H).init(R,k||T,e,X,m)!==!1&&(e._pt=P=new yi(e._pt,R,L.name,0,1,L.render,L,0,L.priority),L._props.forEach(function(O){V[O]=P}),L.priority&&(N=1)),!H||k)for(M in T)Ui[M]&&(L=KM(M,T,e,X,R,m))?L.priority&&(N=1):V[M]=P=R_.call(e,R,M,"get",T[M],X,m,0,r.stringFilter);e._op&&e._op[v]&&e.kill(R,e._op[v]),y&&e._pt&&(ks=e,Gt.killTweensOf(R,V,e.globalTime(t)),B=!e.parent,ks=0),e._pt&&l&&(pm[I.id]=1)}N&&eE(e),e._onInit&&e._onInit(e)}e._onUpdate=u,e._initted=(!e._op||e._pt)&&!B,f&&t<=0&&S.render(or,!0,!0)},WA=function(e,t,i,r,s,o,a,l){var u=(e._pt&&e._ptCache||(e._ptCache={}))[t],c,h,f,d;if(!u)for(u=e._ptCache[t]=[],f=e._ptLookup,d=e._targets.length;d--;){if(c=f[d][t],c&&c.d&&c.d._pt)for(c=c.d._pt;c&&c.p!==t&&c.fp!==t;)c=c._next;if(!c)return xm=1,e.vars[t]="+=0",C_(e,a),xm=0,l?Hu(t+" not eligible for reset. Try splitting into individual properties"):1;u.push(c)}for(d=u.length;d--;)h=u[d],c=h._pt||h,c.s=(r||r===0)&&!s?r:c.s+(r||0)+o*c.c,c.c=i-c.s,h.e&&(h.e=en(i)+Yn(h.e)),h.b&&(h.b=c.s+Yn(h.b))},XA=function(e,t){var i=e[0]?Uo(e[0]).harness:0,r=i&&i.aliases,s,o,a,l;if(!r)return t;s=ll({},t);for(o in r)if(o in s)for(l=r[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},YA=function(e,t,i,r){var s=t.ease||r||"power1.inOut",o,a;if($n(t))a=i[e]||(i[e]=[]),t.forEach(function(l,u){return a.push({t:u/(t.length-1)*100,v:l,e:s})});else for(o in t)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},hu=function(e,t,i,r,s){return Qt(e)?e.call(t,i,r,s):Cn(e)&&~e.indexOf("random(")?Vu(e):e},_d=T_+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",ZM={};Si(_d+",id,stagger,delay,duration,paused,scrollTrigger",function(n){return ZM[n]=1});_d=_d.split(",");var cn=function(n){vM(e,n);function e(i,r,s,o){var a;typeof r=="number"&&(s.duration=r,r=s,s=null),a=n.call(this,o?r:fu(r))||this;var l=a.vars,u=l.duration,c=l.delay,h=l.immediateRender,f=l.stagger,d=l.overwrite,g=l.keyframes,x=l.defaults,_=l.scrollTrigger,p=r.parent||Gt,m=($n(i)||SM(i)?gs(i[0]):"length"in r)?[i]:ar(i),y,S,E,T,v,M,P,R;if(a._targets=m.length?w_(m):Hu("GSAP target "+i+" not found. https://gsap.com",!Wi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,g||f||Lc(u)||Lc(c)){r=a.vars;var N=r.easeReverse||r.yoyoEase;if(y=a.timeline=new di({data:"nested",defaults:x||{},targets:p&&p.data==="nested"?p.vars.targets:m}),y.kill(),y.parent=y._dp=jr(a),y._start=0,f||Lc(u)||Lc(c)){if(T=m.length,P=f&&FM(f),Vr(f))for(v in f)~_d.indexOf(v)&&(R||(R={}),R[v]=f[v]);for(S=0;S<T;S++)E=pd(r,ZM),E.stagger=0,N&&(E.easeReverse=N),R&&ll(E,R),M=m[S],E.duration=+hu(u,jr(a),S,M,m),E.delay=(+hu(c,jr(a),S,M,m)||0)-a._delay,!f&&T===1&&E.delay&&(a._delay=c=E.delay,a._start+=c,E.delay=0),y.to(M,E,P?P(S,M,m):0),y._ease=lt.none;y.duration()?u=c=0:a.timeline=0}else if(g){fu($i(y.vars.defaults,{ease:"none"})),y._ease=Fo(g.ease||r.ease||"none");var I=0,H,L,V;if($n(g))g.forEach(function(X){return y.to(m,X,">")}),y.duration();else{E={};for(v in g)v==="ease"||v==="easeEach"||YA(v,g[v],E,g.easeEach);for(v in E)for(H=E[v].sort(function(X,k){return X.t-k.t}),I=0,S=0;S<H.length;S++)L=H[S],V={ease:L.e,duration:(L.t-(S?H[S-1].t:0))/100*u},V[v]=L.v,y.to(m,V,I),I+=V.duration;y.duration()<u&&y.to({},{duration:u-y.duration()})}}u||a.duration(u=y.duration())}else a.timeline=0;return d===!0&&!v_&&(ks=jr(a),Gt.killTweensOf(m),ks=0),Ur(p,jr(a),s),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(h||!u&&!g&&a._start===zt(p._time)&&xi(h)&&MA(jr(a))&&p.data!=="nested")&&(a._tTime=-wt,a.render(Math.max(0,-c)||0)),_&&NM(jr(a),_),a}var t=e.prototype;return t.render=function(r,s,o){var a=this._time,l=this._tDur,u=this._dur,c=r<0,h=r>l-wt&&!c?l:r<wt?0:r,f,d,g,x,_,p,m,y;if(!u)TA(this,r,s,o);else if(h!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==c||this._lazy){if(f=h,y=this.timeline,this._repeat){if(x=u+this._rDelay,this._repeat<-1&&c)return this.totalTime(x*100+r,s,o);if(f=zt(h%x),h===l?(g=this._repeat,f=u):(_=zt(h/x),g=~~_,g&&g===_?(f=u,g--):f>u&&(f=u)),p=this._yoyo&&g&1,p&&(f=u-f),_=ul(this._tTime,x),f===a&&!o&&this._initted&&g===_)return this._tTime=h,this;g!==_&&this.vars.repeatRefresh&&!p&&!this._lock&&f!==x&&this._initted&&(this._lock=o=1,this.render(zt(x*g),!0).invalidate()._lock=0)}if(!this._initted){if(IM(this,c?r:f,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==_))return this;if(u!==this._dur)return this.render(r,s,o)}if(this._rEase){var S=f<a;if(S!==this._inv){var E=S?a:u-a;this._inv=S,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=E?(S?-1:1)/E:0,this._invScale=S?-this.ratio:1-this.ratio,this._invEase=S?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(f/u);if(this._from&&(this.ratio=m=1-m),this._tTime=h,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&h&&!s&&!_&&(zi(this,"onStart"),this._tTime!==h))return this;for(d=this._pt;d;)d.r(m,d.d),d=d._next;y&&y.render(r<0?r:y._dur*y._ease(f/this._dur),s,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(c&&mm(this,r,s,o),zi(this,"onUpdate")),this._repeat&&g!==_&&this.vars.onRepeat&&!s&&this.parent&&zi(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(c&&!this._onUpdate&&mm(this,r,!0,!0),(r||!u)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&so(this,1),!s&&!(c&&!a)&&(h||a||p)&&(zi(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),n.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,o,a,l){Wu||ki.wake(),this._ts||this.play();var u=Math.min(this._dur,(this._dp._time-this._start)*this._ts),c;return this._initted||C_(this,u),c=this._ease(u/this._dur),WA(this,r,s,o,a,c,u,l)?this.resetTo(r,s,o,a,1):(Jd(this,0),this.parent||LM(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Yl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!In),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,ks&&ks.vars.overwrite!==!0)._first||Yl(this),this.parent&&o!==this.timeline.totalDuration()&&cl(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=r?ar(r):a,u=this._ptLookup,c=this._pt,h,f,d,g,x,_,p;if((!s||s==="all")&&SA(a,l))return s==="all"&&(this._pt=0),Yl(this);for(h=this._op=this._op||[],s!=="all"&&(Cn(s)&&(x={},Si(s,function(m){return x[m]=1}),s=x),s=XA(a,s)),p=a.length;p--;)if(~l.indexOf(a[p])){f=u[p],s==="all"?(h[p]=s,g=f,d={}):(d=h[p]=h[p]||{},g=s);for(x in g)_=f&&f[x],_&&((!("kill"in _.d)||_.d.kill(x)===!0)&&Qd(this,_,"_pt"),delete f[x]),d!=="all"&&(d[x]=1)}return this._initted&&!this._pt&&c&&Yl(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return du(1,arguments)},e.delayedCall=function(r,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(r,s,o){return du(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,o){return Gt.killTweensOf(r,s,o)},e}(Xu);$i(cn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Si("staggerTo,staggerFrom,staggerFromTo",function(n){cn[n]=function(){var e=new di,t=gm.call(arguments,0);return t.splice(n==="staggerFromTo"?5:4,0,0),e[n].apply(e,t)}});var b_=function(e,t,i){return e[t]=i},QM=function(e,t,i){return e[t](i)},qA=function(e,t,i,r){return e[t](r.fp,i)},$A=function(e,t,i){return e.setAttribute(t,i)},P_=function(e,t){return Qt(e[t])?QM:x_(e[t])&&e.setAttribute?$A:b_},jM=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},KA=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},JM=function(e,t){var i=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;i;)r=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+r,i=i._next;r+=t.c}t.set(t.t,t.p,r,t)},L_=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},ZA=function(e,t,i,r){for(var s=this._pt,o;s;)o=s._next,s.p===r&&s.modifier(e,t,i),s=o},QA=function(e){for(var t=this._pt,i,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Qd(this,t,"_pt"):t.dep||(i=1),t=r;return!i},jA=function(e,t,i,r){r.mSet(e,t,r.m.call(r.tween,i,r.mt),r)},eE=function(e){for(var t=e._pt,i,r,s,o;t;){for(i=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:o)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:o=t,t=i}e._pt=s},yi=function(){function n(t,i,r,s,o,a,l,u,c){this.t=i,this.s=s,this.c=o,this.p=r,this.r=a||jM,this.d=l||this,this.set=u||b_,this.pr=c||0,this._next=t,t&&(t._prev=this)}var e=n.prototype;return e.modifier=function(i,r,s){this.mSet=this.mSet||this.set,this.set=jA,this.m=i,this.mt=s,this.tween=r},n}();Si(T_+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(n){return E_[n]=1});qi.TweenMax=qi.TweenLite=cn;qi.TimelineLite=qi.TimelineMax=di;Gt=new di({sortChildren:!1,defaults:zu,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Wi.stringFilter=YM;var ko=[],Rf={},JA=[],Cv=0,eR=0,Fh=function(e){return(Rf[e]||JA).map(function(t){return t()})},Yu=function(){var e=Date.now(),t=[];e-Cv>2&&(Fh("matchMediaInit"),ko.forEach(function(i){var r=i.queries,s=i.conditions,o,a,l,u;for(a in r)o=Lr.matchMedia(r[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,u=1);u&&(i.revert(),l&&t.push(i))}),Fh("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(r){return i.add(null,r)})}),Cv=e,Fh("matchMedia"))},tE=function(){function n(t,i){this.selector=i&&_m(i),this.data=[],this._r=[],this.isReverted=!1,this.id=eR++,t&&this.add(t)}var e=n.prototype;return e.add=function(i,r,s){Qt(i)&&(s=r,r=i,i=Qt);var o=this,a=function(){var u=kt,c=o.selector,h;return u&&u!==o&&u.data.push(o),s&&(o.selector=_m(s)),kt=o,h=r.apply(o,arguments),Qt(h)&&o._r.push(h),kt=u,o.selector=c,o.isReverted=!1,h};return o.last=a,i===Qt?a(o,function(l){return o.add(null,l)}):i?o[i]=a:a},e.ignore=function(i){var r=kt;kt=null,i(this),kt=r},e.getTweens=function(){var i=[];return this.data.forEach(function(r){return r instanceof n?i.push.apply(i,r.getTweens()):r instanceof cn&&!(r.parent&&r.parent.data==="nested")&&i.push(r)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,r){var s=this;if(i?function(){for(var a=s.getTweens(),l=s.data.length,u;l--;)u=s.data[l],u.data==="isFlip"&&(u.revert(),u.getChildren(!0,!0,!1).forEach(function(c){return a.splice(a.indexOf(c),1)}));for(a.map(function(c){return{g:c._dur||c._delay||c._sat&&!c._sat.vars.immediateRender?c.globalTime(0):-1/0,t:c}}).sort(function(c,h){return h.g-c.g||-1/0}).forEach(function(c){return c.t.revert(i)}),l=s.data.length;l--;)u=s.data[l],u instanceof di?u.data!=="nested"&&(u.scrollTrigger&&u.scrollTrigger.revert(),u.kill()):!(u instanceof cn)&&u.revert&&u.revert(i);s._r.forEach(function(c){return c(i,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),r){for(var o=ko.length;o--;)ko[o].id===this.id&&ko.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Yu):a.removeEventListener("change",Yu)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},n}(),tR=function(){function n(t){this.contexts=[],this.scope=t,kt&&kt.data.push(this)}var e=n.prototype;return e.add=function(i,r,s){Vr(i)||(i={matches:i});var o=new tE(0,s||this.scope),a=o.conditions={},l,u,c;kt&&!o.selector&&(o.selector=kt.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=i;for(u in i)u==="all"?c=1:(l=Lr.matchMedia(i[u]),l&&(ko.indexOf(o)<0&&ko.push(o),(a[u]=l.matches)&&(c=1),l.addListener?l.addListener(Yu):l.addEventListener("change",Yu),(o._mqs||(o._mqs=[])).push(l)));return c&&r(o,function(h){return o.add(null,h)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(r){return r.kill(i,!0)})},n}(),vd={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(r){return VM(r)})},timeline:function(e){return new di(e)},getTweensOf:function(e,t){return Gt.getTweensOf(e,t)},getProperty:function(e,t,i,r){Cn(e)&&(e=ar(e)[0]);var s=Uo(e||{}).get,o=i?PM:bM;return i==="native"&&(i=""),e&&(t?o((Ui[t]&&Ui[t].get||s)(e,t,i,r)):function(a,l,u){return o((Ui[a]&&Ui[a].get||s)(e,a,l,u))})},quickSetter:function(e,t,i){if(e=ar(e),e.length>1){var r=e.map(function(c){return Ri.quickSetter(c,t,i)}),s=r.length;return function(c){for(var h=s;h--;)r[h](c)}}e=e[0]||{};var o=Ui[t],a=Uo(e),l=a.harness&&(a.harness.aliases||{})[t]||t,u=o?function(c){var h=new o;Ba._pt=0,h.init(e,i?c+i:c,Ba,0,[e]),h.render(1,h),Ba._pt&&L_(1,Ba)}:a.set(e,l);return o?u:function(c){return u(e,l,i?c+i:c,a,1)}},quickTo:function(e,t,i){var r,s=Ri.to(e,$i((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),i||{})),o=function(l,u,c){return s.resetTo(t,l,u,c)};return o.tween=s,o},isTweening:function(e){return Gt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Fo(e.ease,zu.ease)),Ev(zu,e||{})},config:function(e){return Ev(Wi,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,r=e.plugins,s=e.defaults,o=e.extendTimeline;(r||"").split(",").forEach(function(a){return a&&!Ui[a]&&!qi[a]&&Hu(t+" effect requires "+a+" plugin.")}),Nh[t]=function(a,l,u){return i(ar(a),$i(l||{},s),u)},o&&(di.prototype[t]=function(a,l,u){return this.add(Nh[t](a,Vr(l)?l:(u=l)&&{},this),u)})},registerEase:function(e,t){lt[e]=Fo(t)},parseEase:function(e,t){return arguments.length?Fo(e,t):lt},getById:function(e){return Gt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new di(e),r,s;for(i.smoothChildTiming=xi(e.smoothChildTiming),Gt.remove(i),i._dp=0,i._time=i._tTime=Gt._time,r=Gt._first;r;)s=r._next,(t||!(!r._dur&&r instanceof cn&&r.vars.onComplete===r._targets[0]))&&Ur(i,r,r._start-r._delay),r=s;return Ur(Gt,i,0),i},context:function(e,t){return e?new tE(e,t):kt},matchMedia:function(e){return new tR(e)},matchMediaRefresh:function(){return ko.forEach(function(e){var t=e.conditions,i,r;for(r in t)t[r]&&(t[r]=!1,i=1);i&&e.revert()})||Yu()},addEventListener:function(e,t){var i=Rf[e]||(Rf[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=Rf[e],r=i&&i.indexOf(t);r>=0&&i.splice(r,1)},utils:{wrap:DA,wrapYoyo:NA,distribute:FM,random:BM,snap:kM,normalize:LA,getUnit:Yn,clamp:RA,splitColor:WM,toArray:ar,selector:_m,mapRange:HM,pipe:bA,unitize:PA,interpolate:IA,shuffle:OM},install:TM,effects:Nh,ticker:ki,updateRoot:di.updateRoot,plugins:Ui,globalTimeline:Gt,core:{PropTween:yi,globals:wM,Tween:cn,Timeline:di,Animation:Xu,getCache:Uo,_removeLinkedListItem:Qd,reverting:function(){return In},context:function(e){return e&&kt&&(kt.data.push(e),e._ctx=kt),kt},suppressOverwrites:function(e){return v_=e}}};Si("to,from,fromTo,delayedCall,set,killTweensOf",function(n){return vd[n]=cn[n]});ki.add(di.updateRoot);Ba=vd.to({},{duration:0});var nR=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},iR=function(e,t){var i=e._targets,r,s,o;for(r in t)for(s=i.length;s--;)o=e._ptLookup[s][r],o&&(o=o.d)&&(o._pt&&(o=nR(o,r)),o&&o.modifier&&o.modifier(t[r],e,i[s],r))},kh=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,o){o._onInit=function(a){var l,u;if(Cn(s)&&(l={},Si(s,function(c){return l[c]=1}),s=l),t){l={};for(u in s)l[u]=t(s[u]);s=l}iR(a,s)}}}},Ri=vd.registerPlugin({name:"attr",init:function(e,t,i,r,s){var o,a,l;this.tween=i;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],r,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var i=t._pt;i;)In?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},kh("roundProps",vm),kh("modifiers"),kh("snap",kM))||vd;cn.version=di.version=Ri.version="3.15.1";EM=1;S_()&&fl();lt.Power0;lt.Power1;lt.Power2;lt.Power3;lt.Power4;lt.Linear;lt.Quad;lt.Cubic;lt.Quart;lt.Quint;lt.Strong;lt.Elastic;lt.Back;lt.SteppedEase;lt.Bounce;lt.Sine;lt.Expo;lt.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var bv,Bs,$a,D_,Lo,Pv,N_,rR=function(){return typeof window<"u"},_s={},wo=180/Math.PI,Ka=Math.PI/180,aa=Math.atan2,Lv=1e8,I_=/([A-Z])/g,sR=/(left|right|width|margin|padding|x)/i,oR=/[\s,\(]\S/,Or={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Sm=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},aR=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},lR=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},uR=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},cR=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},nE=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},iE=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},fR=function(e,t,i){return e.style[t]=i},dR=function(e,t,i){return e.style.setProperty(t,i)},hR=function(e,t,i){return e._gsap[t]=i},pR=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},mR=function(e,t,i,r,s){var o=e._gsap;o.scaleX=o.scaleY=i,o.renderTransform(s,o)},gR=function(e,t,i,r,s){var o=e._gsap;o[t]=i,o.renderTransform(s,o)},Vt="transform",Mi=Vt+"Origin",_R=function n(e,t){var i=this,r=this.target,s=r.style,o=r._gsap;if(e in _s&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Or[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return i.tfm[a]=es(r,a)}):this.tfm[e]=o.x?o[e]:es(r,e),e===Mi&&(this.tfm.zOrigin=o.zOrigin);else return Or.transform.split(",").forEach(function(a){return n.call(i,a,t)});if(this.props.indexOf(Vt)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(Mi,t,"")),e=Vt}(s||t)&&this.props.push(e,t,s[e])},rE=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},vR=function(){var e=this.props,t=this.target,i=t.style,r=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?i[e[s]]=e[s+2]:i.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(I_,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=N_(),(!s||!s.isStart)&&!i[Vt]&&(rE(i),r.zOrigin&&i[Mi]&&(i[Mi]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},sE=function(e,t){var i={target:e,props:[],revert:vR,save:_R};return e._gsap||Ri.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return i.save(r)}),i},oE,ym=function(e,t){var i=Bs.createElementNS?Bs.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Bs.createElement(e);return i&&i.style?i:Bs.createElement(e)},Hi=function n(e,t,i){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(I_,"-$1").toLowerCase())||r.getPropertyValue(t)||!i&&n(e,dl(t)||t,1)||""},Dv="O,Moz,ms,Ms,Webkit".split(","),dl=function(e,t,i){var r=t||Lo,s=r.style,o=5;if(e in s&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Dv[o]+e in s););return o<0?null:(o===3?"ms":o>=0?Dv[o]:"")+e},Mm=function(){rR()&&window.document&&(bv=window,Bs=bv.document,$a=Bs.documentElement,Lo=ym("div")||{style:{}},ym("div"),Vt=dl(Vt),Mi=Vt+"Origin",Lo.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",oE=!!dl("perspective"),N_=Ri.core.reverting,D_=1)},Nv=function(e){var t=e.ownerSVGElement,i=ym("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",i.appendChild(r),$a.appendChild(i);try{s=r.getBBox()}catch{}return i.removeChild(r),$a.removeChild(i),s},Iv=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},aE=function(e){var t,i;try{t=e.getBBox()}catch{t=Nv(e),i=1}return t&&(t.width||t.height)||i||(t=Nv(e)),t&&!t.width&&!t.x&&!t.y?{x:+Iv(e,["x","cx","x1"])||0,y:+Iv(e,["y","cy","y1"])||0,width:0,height:0}:t},lE=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&aE(e))},oo=function(e,t){if(t){var i=e.style,r;t in _s&&t!==Mi&&(t=Vt),i.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(r==="--"?t:t.replace(I_,"-$1").toLowerCase())):i.removeAttribute(t)}},zs=function(e,t,i,r,s,o){var a=new yi(e._pt,t,i,0,1,o?iE:nE);return e._pt=a,a.b=r,a.e=s,e._props.push(i),a},Uv={deg:1,rad:1,turn:1},xR={grid:1,flex:1},ao=function n(e,t,i,r){var s=parseFloat(i)||0,o=(i+"").trim().substr((s+"").length)||"px",a=Lo.style,l=sR.test(t),u=e.tagName.toLowerCase()==="svg",c=(u?"client":"offset")+(l?"Width":"Height"),h=100,f=r==="px",d=r==="%",g,x,_,p;if(r===o||!s||Uv[r]||Uv[o])return s;if(o!=="px"&&!f&&(s=n(e,t,i,"px")),p=e.getCTM&&lE(e),(d||o==="%")&&(_s[t]||~t.indexOf("adius")))return g=p?e.getBBox()[l?"width":"height"]:e[c],en(d?s/g*h:s/100*g);if(a[l?"width":"height"]=h+(f?o:r),x=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!u?e:e.parentNode,p&&(x=(e.ownerSVGElement||{}).parentNode),(!x||x===Bs||!x.appendChild)&&(x=Bs.body),_=x._gsap,_&&d&&_.width&&l&&_.time===ki.time&&!_.uncache)return en(s/_.width*h);if(d&&(t==="height"||t==="width")){var m=e.style[t];e.style[t]=h+r,g=e[c],m?e.style[t]=m:oo(e,t)}else(d||o==="%")&&!xR[Hi(x,"display")]&&(a.position=Hi(e,"position")),x===e&&(a.position="static"),x.appendChild(Lo),g=Lo[c],x.removeChild(Lo),a.position="absolute";return l&&d&&(_=Uo(x),_.time=ki.time,_.width=x[c]),en(f?g*s/h:g&&s?h/g*s:0)},es=function(e,t,i,r){var s;return D_||Mm(),t in Or&&t!=="transform"&&(t=Or[t],~t.indexOf(",")&&(t=t.split(",")[0])),_s[t]&&t!=="transform"?(s=$u(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Sd(Hi(e,Mi))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=xd[t]&&xd[t](e,t,i)||Hi(e,t)||RM(e,t)||(t==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?ao(e,t,s,i)+i:s},SR=function(e,t,i,r){if(!i||i==="none"){var s=dl(t,e,1),o=s&&Hi(e,s,1);o&&o!==i?(t=s,i=o):t==="borderColor"&&(i=Hi(e,"borderTopColor"))}var a=new yi(this._pt,e.style,t,0,1,JM),l=0,u=0,c,h,f,d,g,x,_,p,m,y,S,E;if(a.b=i,a.e=r,i+="",r+="",r.substring(0,6)==="var(--"&&(r=Hi(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(x=e.style[t],e.style[t]=r,r=Hi(e,t)||r,x?e.style[t]=x:oo(e,t)),c=[i,r],YM(c),i=c[0],r=c[1],f=i.match(ka)||[],E=r.match(ka)||[],E.length){for(;h=ka.exec(r);)_=h[0],m=r.substring(l,h.index),g?g=(g+1)%5:(m.substr(-5)==="rgba("||m.substr(-5)==="hsla(")&&(g=1),_!==(x=f[u++]||"")&&(d=parseFloat(x)||0,S=x.substr((d+"").length),_.charAt(1)==="="&&(_=qa(d,_)+S),p=parseFloat(_),y=_.substr((p+"").length),l=ka.lastIndex-y.length,y||(y=y||Wi.units[t]||S,l===r.length&&(r+=y,a.e+=y)),S!==y&&(d=ao(e,t,x,y)||0),a._pt={_next:a._pt,p:m||u===1?m:",",s:d,c:p-d,m:g&&g<4||t==="zIndex"?Math.round:0});a.c=l<r.length?r.substring(l,r.length):""}else a.r=t==="display"&&r==="none"?iE:nE;return MM.test(r)&&(a.e=0),this._pt=a,a},Ov={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},yR=function(e){var t=e.split(" "),i=t[0],r=t[1]||"50%";return(i==="top"||i==="bottom"||r==="left"||r==="right")&&(e=i,i=r,r=e),t[0]=Ov[i]||i,t[1]=Ov[r]||r,t.join(" ")},MR=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,r=i.style,s=t.u,o=i._gsap,a,l,u;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),u=s.length;--u>-1;)a=s[u],_s[a]&&(l=1,a=a==="transformOrigin"?Mi:Vt),oo(i,a);l&&(oo(i,Vt),o&&(o.svg&&i.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",$u(i,1),o.uncache=1,rE(r)))}},xd={clearProps:function(e,t,i,r,s){if(s.data!=="isFromStart"){var o=e._pt=new yi(e._pt,t,i,0,0,MR);return o.u=r,o.pr=-10,o.tween=s,e._props.push(i),1}}},qu=[1,0,0,1,0,0],uE={},cE=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Fv=function(e){var t=Hi(e,Vt);return cE(t)?qu:t.substr(7).match(yM).map(en)},U_=function(e,t){var i=e._gsap||Uo(e),r=e.style,s=Fv(e),o,a,l,u;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?qu:s):(s===qu&&!e.offsetParent&&e!==$a&&!i.svg&&(l=r.display,r.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(u=1,a=e.nextElementSibling,$a.appendChild(e)),s=Fv(e),l?r.display=l:oo(e,"display"),u&&(a?o.insertBefore(e,a):o?o.appendChild(e):$a.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Em=function(e,t,i,r,s,o){var a=e._gsap,l=s||U_(e,!0),u=a.xOrigin||0,c=a.yOrigin||0,h=a.xOffset||0,f=a.yOffset||0,d=l[0],g=l[1],x=l[2],_=l[3],p=l[4],m=l[5],y=t.split(" "),S=parseFloat(y[0])||0,E=parseFloat(y[1])||0,T,v,M,P;i?l!==qu&&(v=d*_-g*x)&&(M=S*(_/v)+E*(-x/v)+(x*m-_*p)/v,P=S*(-g/v)+E*(d/v)-(d*m-g*p)/v,S=M,E=P):(T=aE(e),S=T.x+(~y[0].indexOf("%")?S/100*T.width:S),E=T.y+(~(y[1]||y[0]).indexOf("%")?E/100*T.height:E)),r||r!==!1&&a.smooth?(p=S-u,m=E-c,a.xOffset=h+(p*d+m*x)-p,a.yOffset=f+(p*g+m*_)-m):a.xOffset=a.yOffset=0,a.xOrigin=S,a.yOrigin=E,a.smooth=!!r,a.origin=t,a.originIsAbsolute=!!i,e.style[Mi]="0px 0px",o&&(zs(o,a,"xOrigin",u,S),zs(o,a,"yOrigin",c,E),zs(o,a,"xOffset",h,a.xOffset),zs(o,a,"yOffset",f,a.yOffset)),e.setAttribute("data-svg-origin",S+" "+E)},$u=function(e,t){var i=e._gsap||new $M(e);if("x"in i&&!t&&!i.uncache)return i;var r=e.style,s=i.scaleX<0,o="px",a="deg",l=getComputedStyle(e),u=Hi(e,Mi)||"0",c,h,f,d,g,x,_,p,m,y,S,E,T,v,M,P,R,N,I,H,L,V,X,k,B,O,C,Z,ce,Ue,q,ue;return c=h=f=x=_=p=m=y=S=0,d=g=1,i.svg=!!(e.getCTM&&lE(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[Vt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Vt]!=="none"?l[Vt]:"")),r.scale=r.rotate=r.translate="none"),v=U_(e,i.svg),i.svg&&(i.uncache?(B=e.getBBox(),u=i.xOrigin-B.x+"px "+(i.yOrigin-B.y)+"px",k=""):k=!t&&e.getAttribute("data-svg-origin"),Em(e,k||u,!!k||i.originIsAbsolute,i.smooth!==!1,v)),E=i.xOrigin||0,T=i.yOrigin||0,v!==qu&&(N=v[0],I=v[1],H=v[2],L=v[3],c=V=v[4],h=X=v[5],v.length===6?(d=Math.sqrt(N*N+I*I),g=Math.sqrt(L*L+H*H),x=N||I?aa(I,N)*wo:0,m=H||L?aa(H,L)*wo+x:0,m&&(g*=Math.abs(Math.cos(m*Ka))),i.svg&&(c-=E-(E*N+T*H),h-=T-(E*I+T*L))):(ue=v[6],Ue=v[7],C=v[8],Z=v[9],ce=v[10],q=v[11],c=v[12],h=v[13],f=v[14],M=aa(ue,ce),_=M*wo,M&&(P=Math.cos(-M),R=Math.sin(-M),k=V*P+C*R,B=X*P+Z*R,O=ue*P+ce*R,C=V*-R+C*P,Z=X*-R+Z*P,ce=ue*-R+ce*P,q=Ue*-R+q*P,V=k,X=B,ue=O),M=aa(-H,ce),p=M*wo,M&&(P=Math.cos(-M),R=Math.sin(-M),k=N*P-C*R,B=I*P-Z*R,O=H*P-ce*R,q=L*R+q*P,N=k,I=B,H=O),M=aa(I,N),x=M*wo,M&&(P=Math.cos(M),R=Math.sin(M),k=N*P+I*R,B=V*P+X*R,I=I*P-N*R,X=X*P-V*R,N=k,V=B),_&&Math.abs(_)+Math.abs(x)>359.9&&(_=x=0,p=180-p),d=en(Math.sqrt(N*N+I*I+H*H)),g=en(Math.sqrt(X*X+ue*ue)),M=aa(V,X),m=Math.abs(M)>2e-4?M*wo:0,S=q?1/(q<0?-q:q):0),i.svg&&(k=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!cE(Hi(e,Vt)),k&&e.setAttribute("transform",k))),Math.abs(m)>90&&Math.abs(m)<270&&(s?(d*=-1,m+=x<=0?180:-180,x+=x<=0?180:-180):(g*=-1,m+=m<=0?180:-180)),t=t||i.uncache,i.x=c-((i.xPercent=c&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-c)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+o,i.y=h-((i.yPercent=h&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+o,i.z=f+o,i.scaleX=en(d),i.scaleY=en(g),i.rotation=en(x)+a,i.rotationX=en(_)+a,i.rotationY=en(p)+a,i.skewX=m+a,i.skewY=y+a,i.transformPerspective=S+o,(i.zOrigin=parseFloat(u.split(" ")[2])||!t&&i.zOrigin||0)&&(r[Mi]=Sd(u)),i.xOffset=i.yOffset=0,i.force3D=Wi.force3D,i.renderTransform=i.svg?TR:oE?fE:ER,i.uncache=0,i},Sd=function(e){return(e=e.split(" "))[0]+" "+e[1]},Bh=function(e,t,i){var r=Yn(t);return en(parseFloat(t)+parseFloat(ao(e,"x",i+"px",r)))+r},ER=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,fE(e,t)},_o="0deg",Nl="0px",vo=") ",fE=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.z,u=i.rotation,c=i.rotationY,h=i.rotationX,f=i.skewX,d=i.skewY,g=i.scaleX,x=i.scaleY,_=i.transformPerspective,p=i.force3D,m=i.target,y=i.zOrigin,S="",E=p==="auto"&&e&&e!==1||p===!0;if(y&&(h!==_o||c!==_o)){var T=parseFloat(c)*Ka,v=Math.sin(T),M=Math.cos(T),P;T=parseFloat(h)*Ka,P=Math.cos(T),o=Bh(m,o,v*P*-y),a=Bh(m,a,-Math.sin(T)*-y),l=Bh(m,l,M*P*-y+y)}_!==Nl&&(S+="perspective("+_+vo),(r||s)&&(S+="translate("+r+"%, "+s+"%) "),(E||o!==Nl||a!==Nl||l!==Nl)&&(S+=l!==Nl||E?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+vo),u!==_o&&(S+="rotate("+u+vo),c!==_o&&(S+="rotateY("+c+vo),h!==_o&&(S+="rotateX("+h+vo),(f!==_o||d!==_o)&&(S+="skew("+f+", "+d+vo),(g!==1||x!==1)&&(S+="scale("+g+", "+x+vo),m.style[Vt]=S||"translate(0, 0)"},TR=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.rotation,u=i.skewX,c=i.skewY,h=i.scaleX,f=i.scaleY,d=i.target,g=i.xOrigin,x=i.yOrigin,_=i.xOffset,p=i.yOffset,m=i.forceCSS,y=parseFloat(o),S=parseFloat(a),E,T,v,M,P;l=parseFloat(l),u=parseFloat(u),c=parseFloat(c),c&&(c=parseFloat(c),u+=c,l+=c),l||u?(l*=Ka,u*=Ka,E=Math.cos(l)*h,T=Math.sin(l)*h,v=Math.sin(l-u)*-f,M=Math.cos(l-u)*f,u&&(c*=Ka,P=Math.tan(u-c),P=Math.sqrt(1+P*P),v*=P,M*=P,c&&(P=Math.tan(c),P=Math.sqrt(1+P*P),E*=P,T*=P)),E=en(E),T=en(T),v=en(v),M=en(M)):(E=h,M=f,T=v=0),(y&&!~(o+"").indexOf("px")||S&&!~(a+"").indexOf("px"))&&(y=ao(d,"x",o,"px"),S=ao(d,"y",a,"px")),(g||x||_||p)&&(y=en(y+g-(g*E+x*v)+_),S=en(S+x-(g*T+x*M)+p)),(r||s)&&(P=d.getBBox(),y=en(y+r/100*P.width),S=en(S+s/100*P.height)),P="matrix("+E+","+T+","+v+","+M+","+y+","+S+")",d.setAttribute("transform",P),m&&(d.style[Vt]=P)},wR=function(e,t,i,r,s){var o=360,a=Cn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?wo:1),u=l-r,c=r+u+"deg",h,f;return a&&(h=s.split("_")[1],h==="short"&&(u%=o,u!==u%(o/2)&&(u+=u<0?o:-o)),h==="cw"&&u<0?u=(u+o*Lv)%o-~~(u/o)*o:h==="ccw"&&u>0&&(u=(u-o*Lv)%o-~~(u/o)*o)),e._pt=f=new yi(e._pt,t,i,r,u,aR),f.e=c,f.u="deg",e._props.push(i),f},kv=function(e,t){for(var i in t)e[i]=t[i];return e},AR=function(e,t,i){var r=kv({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,l,u,c,h,f,d,g;r.svg?(u=i.getAttribute("transform"),i.setAttribute("transform",""),o[Vt]=t,a=$u(i,1),oo(i,Vt),i.setAttribute("transform",u)):(u=getComputedStyle(i)[Vt],o[Vt]=t,a=$u(i,1),o[Vt]=u);for(l in _s)u=r[l],c=a[l],u!==c&&s.indexOf(l)<0&&(d=Yn(u),g=Yn(c),h=d!==g?ao(i,l,u,g):parseFloat(u),f=parseFloat(c),e._pt=new yi(e._pt,a,l,h,f-h,Sm),e._pt.u=g||0,e._props.push(l));kv(a,r)};Si("padding,margin,Width,Radius",function(n,e){var t="Top",i="Right",r="Bottom",s="Left",o=(e<3?[t,i,r,s]:[t+s,t+i,r+i,r+s]).map(function(a){return e<2?n+a:"border"+a+n});xd[e>1?"border"+n:n]=function(a,l,u,c,h){var f,d;if(arguments.length<4)return f=o.map(function(g){return es(a,g,u)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(c+"").split(" "),d={},o.forEach(function(g,x){return d[g]=f[x]=f[x]||f[(x-1)/2|0]}),a.init(l,d,h)}});var dE={name:"css",register:Mm,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,r,s){var o=this._props,a=e.style,l=i.vars.startAt,u,c,h,f,d,g,x,_,p,m,y,S,E,T,v,M,P;D_||Mm(),this.styles=this.styles||sE(e),M=this.styles.props,this.tween=i;for(x in t)if(x!=="autoRound"&&(c=t[x],!(Ui[x]&&KM(x,t,i,r,e,s)))){if(d=typeof c,g=xd[x],d==="function"&&(c=c.call(i,r,e,s),d=typeof c),d==="string"&&~c.indexOf("random(")&&(c=Vu(c)),g)g(this,e,x,c,i)&&(v=1);else if(x.substr(0,2)==="--")u=(getComputedStyle(e).getPropertyValue(x)+"").trim(),c+="",eo.lastIndex=0,eo.test(u)||(_=Yn(u),p=Yn(c),p?_!==p&&(u=ao(e,x,u,p)+p):_&&(c+=_)),this.add(a,"setProperty",u,c,r,s,0,0,x),o.push(x),M.push(x,0,a[x]);else if(d!=="undefined"){if(l&&x in l?(u=typeof l[x]=="function"?l[x].call(i,r,e,s):l[x],Cn(u)&&~u.indexOf("random(")&&(u=Vu(u)),Yn(u+"")||u==="auto"||(u+=Wi.units[x]||Yn(es(e,x))||""),(u+"").charAt(1)==="="&&(u=es(e,x))):u=es(e,x),f=parseFloat(u),m=d==="string"&&c.charAt(1)==="="&&c.substr(0,2),m&&(c=c.substr(2)),h=parseFloat(c),x in Or&&(x==="autoAlpha"&&(f===1&&es(e,"visibility")==="hidden"&&h&&(f=0),M.push("visibility",0,a.visibility),zs(this,a,"visibility",f?"inherit":"hidden",h?"inherit":"hidden",!h)),x!=="scale"&&x!=="transform"&&(x=Or[x],~x.indexOf(",")&&(x=x.split(",")[0]))),y=x in _s,y){if(this.styles.save(x),P=c,d==="string"&&c.substring(0,6)==="var(--"){if(c=Hi(e,c.substring(4,c.indexOf(")"))),c.substring(0,5)==="calc("){var R=e.style.perspective;e.style.perspective=c,c=Hi(e,"perspective"),R?e.style.perspective=R:oo(e,"perspective")}h=parseFloat(c)}if(S||(E=e._gsap,E.renderTransform&&!t.parseTransform||$u(e,t.parseTransform),T=t.smoothOrigin!==!1&&E.smooth,S=this._pt=new yi(this._pt,a,Vt,0,1,E.renderTransform,E,0,-1),S.dep=1),x==="scale")this._pt=new yi(this._pt,E,"scaleY",E.scaleY,(m?qa(E.scaleY,m+h):h)-E.scaleY||0,Sm),this._pt.u=0,o.push("scaleY",x),x+="X";else if(x==="transformOrigin"){M.push(Mi,0,a[Mi]),c=yR(c),E.svg?Em(e,c,0,T,0,this):(p=parseFloat(c.split(" ")[2])||0,p!==E.zOrigin&&zs(this,E,"zOrigin",E.zOrigin,p),zs(this,a,x,Sd(u),Sd(c)));continue}else if(x==="svgOrigin"){Em(e,c,1,T,0,this);continue}else if(x in uE){wR(this,E,x,f,m?qa(f,m+c):c);continue}else if(x==="smoothOrigin"){zs(this,E,"smooth",E.smooth,c);continue}else if(x==="force3D"){E[x]=c;continue}else if(x==="transform"){AR(this,c,e);continue}}else x in a||(x=dl(x)||x);if(y||(h||h===0)&&(f||f===0)&&!oR.test(c)&&x in a)_=(u+"").substr((f+"").length),h||(h=0),p=Yn(c)||(x in Wi.units?Wi.units[x]:_),_!==p&&(f=ao(e,x,u,p)),this._pt=new yi(this._pt,y?E:a,x,f,(m?qa(f,m+h):h)-f,!y&&(p==="px"||x==="zIndex")&&t.autoRound!==!1?cR:Sm),this._pt.u=p||0,y&&P!==c?(this._pt.b=u,this._pt.e=P,this._pt.r=uR):_!==p&&p!=="%"&&(this._pt.b=u,this._pt.r=lR);else if(x in a)SR.call(this,e,x,u,m?m+c:c);else if(x in e)this.add(e,x,u||e[x],m?m+c:c,r,s);else if(x!=="parseTransform"){M_(x,c);continue}y||(x in a?M.push(x,0,a[x]):typeof e[x]=="function"?M.push(x,2,e[x]()):M.push(x,1,u||e[x])),o.push(x)}}v&&eE(this)},render:function(e,t){if(t.tween._time||!N_())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:es,aliases:Or,getSetter:function(e,t,i){var r=Or[t];return r&&r.indexOf(",")<0&&(t=r),t in _s&&t!==Mi&&(e._gsap.x||es(e,"x"))?i&&Pv===i?t==="scale"?pR:hR:(Pv=i||{})&&(t==="scale"?mR:gR):e.style&&!x_(e.style[t])?fR:~t.indexOf("-")?dR:P_(e,t)},core:{_removeProperty:oo,_getMatrix:U_}};Ri.utils.checkPrefix=dl;Ri.core.getStyleSaver=sE;(function(n,e,t,i){var r=Si(n+","+e+","+t,function(s){_s[s]=1});Si(e,function(s){Wi.units[s]="deg",uE[s]=1}),Or[r[13]]=n+","+e,Si(i,function(s){var o=s.split(":");Or[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Si("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(n){Wi.units[n]="px"});Ri.registerPlugin(dE);var An=Ri.registerPlugin(dE)||Ri;An.core.Tween;function RR(n,e){for(var t=0;t<e.length;t++){var i=e[t];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(n,i.key,i)}}function CR(n,e,t){return e&&RR(n.prototype,e),n}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ln,Cf,hi,Hs,Gs,Za,hE,Ao,Qa,pE,os,_r,mE,gE=function(){return Ln||typeof window<"u"&&(Ln=window.gsap)&&Ln.registerPlugin&&Ln},_E=1,za=[],Je=[],Gr=[],pu=Date.now,Tm=function(e,t){return t},bR=function(){var e=Qa.core,t=e.bridge||{},i=e._scrollers,r=e._proxies;i.push.apply(i,Je),r.push.apply(r,Gr),Je=i,Gr=r,Tm=function(o,a){return t[o](a)}},to=function(e,t){return~Gr.indexOf(e)&&Gr[Gr.indexOf(e)+1][t]},mu=function(e){return!!~pE.indexOf(e)},Jn=function(e,t,i,r,s){return e.addEventListener(t,i,{passive:r!==!1,capture:!!s})},jn=function(e,t,i,r){return e.removeEventListener(t,i,!!r)},Dc="scrollLeft",Nc="scrollTop",wm=function(){return os&&os.isPressed||Je.cache++},yd=function(e,t){var i=function r(s){if(s||s===0){_E&&hi.history.scrollRestoration!=="manual"&&(hi.history.scrollRestoration="manual");var o=os&&os.isPressed;s=r.v=Math.round(s)||(os&&os.iOS?1:0),e(s),r.cacheID=Je.cache,o&&Tm("ss",s)}else(t||Je.cache!==r.cacheID||Tm("ref"))&&(r.cacheID=Je.cache,r.v=e());return r.v+r.offset};return i.offset=0,e&&i},si={s:Dc,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:yd(function(n){return arguments.length?hi.scrollTo(n,_n.sc()):hi.pageXOffset||Hs[Dc]||Gs[Dc]||Za[Dc]||0})},_n={s:Nc,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:si,sc:yd(function(n){return arguments.length?hi.scrollTo(si.sc(),n):hi.pageYOffset||Hs[Nc]||Gs[Nc]||Za[Nc]||0})},ci=function(e,t){return(t&&t._ctx&&t._ctx.selector||Ln.utils.toArray)(e)[0]||(typeof e=="string"&&Ln.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},PR=function(e,t){for(var i=t.length;i--;)if(t[i]===e||t[i].contains(e))return!0;return!1},lo=function(e,t){var i=t.s,r=t.sc;mu(e)&&(e=Hs.scrollingElement||Gs);var s=Je.indexOf(e),o=r===_n.sc?1:2;!~s&&(s=Je.push(e)-1),Je[s+o]||Jn(e,"scroll",wm);var a=Je[s+o],l=a||(Je[s+o]=yd(to(e,i),!0)||(mu(e)?r:yd(function(u){return arguments.length?e[i]=u:e[i]})));return l.target=e,a||(l.smooth=Ln.getProperty(e,"scrollBehavior")==="smooth"),l},Am=function(e,t,i){var r=e,s=e,o=pu(),a=o,l=t||50,u=Math.max(500,l*3),c=function(g,x){var _=pu();x||_-o>l?(s=r,r=g,a=o,o=_):i?r+=g:r=s+(g-s)/(_-a)*(o-a)},h=function(){s=r=i?0:r,a=o=0},f=function(g){var x=a,_=s,p=pu();return(g||g===0)&&g!==r&&c(g),o===a||p-a>u?0:(r+(i?_:-_))/((i?p:o)-x)*1e3};return{update:c,reset:h,getVelocity:f}},Il=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Bv=function(e){var t=Math.max.apply(Math,e),i=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(i)?t:i},vE=function(){Qa=Ln.core.globals().ScrollTrigger,Qa&&Qa.core&&bR()},xE=function(e){return Ln=e||gE(),!Cf&&Ln&&typeof document<"u"&&document.body&&(hi=window,Hs=document,Gs=Hs.documentElement,Za=Hs.body,pE=[hi,Hs,Gs,Za],Ln.utils.clamp,mE=Ln.core.context||function(){},Ao="onpointerenter"in Za?"pointer":"mouse",hE=nn.isTouch=hi.matchMedia&&hi.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in hi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,_r=nn.eventTypes=("ontouchstart"in Gs?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Gs?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return _E=0},500),Cf=1),Qa||vE(),Cf};si.op=_n;Je.cache=0;var nn=function(){function n(t){this.init(t)}var e=n.prototype;return e.init=function(i){Cf||xE(Ln)||console.warn("Please gsap.registerPlugin(Observer)"),Qa||vE();var r=i.tolerance,s=i.dragMinimum,o=i.type,a=i.target,l=i.lineHeight,u=i.debounce,c=i.preventDefault,h=i.onStop,f=i.onStopDelay,d=i.ignore,g=i.wheelSpeed,x=i.event,_=i.onDragStart,p=i.onDragEnd,m=i.onDrag,y=i.onPress,S=i.onRelease,E=i.onRight,T=i.onLeft,v=i.onUp,M=i.onDown,P=i.onChangeX,R=i.onChangeY,N=i.onChange,I=i.onToggleX,H=i.onToggleY,L=i.onHover,V=i.onHoverEnd,X=i.onMove,k=i.ignoreCheck,B=i.isNormalizer,O=i.onGestureStart,C=i.onGestureEnd,Z=i.onWheel,ce=i.onEnable,Ue=i.onDisable,q=i.onClick,ue=i.scrollSpeed,Se=i.capture,Te=i.allowClicks,ve=i.lockAxis,ke=i.onLockAxis;this.target=a=ci(a)||Gs,this.vars=i,d&&(d=Ln.utils.toArray(d)),r=r||1e-9,s=s||0,g=g||1,ue=ue||1,o=o||"wheel,touch,pointer",u=u!==!1,l||(l=parseFloat(hi.getComputedStyle(Za).lineHeight)||22);var yt,be,We,Oe,ze,pt,ct,Q=this,et=0,rn=0,At=i.passive||!c&&i.passive!==!1,st=lo(a,si),Yt=lo(a,_n),Jt=st(),F=Yt(),_t=~o.indexOf("touch")&&!~o.indexOf("pointer")&&_r[0]==="pointerdown",ft=mu(a),Ve=a.ownerDocument||Hs,pe=[0,0,0],mt=[0,0,0],Fe=0,He=function(){return Fe=pu()},b=function(_e,re){return(Q.event=_e)&&d&&PR(_e.target,d)||re&&_t&&_e.pointerType!=="touch"||k&&k(_e,re)},w=function(){Q._vx.reset(),Q._vy.reset(),be.pause(),h&&h(Q)},G=function(){var _e=Q.deltaX=Bv(pe),re=Q.deltaY=Bv(mt),te=Math.abs(_e)>=r,ye=Math.abs(re)>=r;N&&(te||ye)&&N(Q,_e,re,pe,mt),te&&(E&&Q.deltaX>0&&E(Q),T&&Q.deltaX<0&&T(Q),P&&P(Q),I&&Q.deltaX<0!=et<0&&I(Q),et=Q.deltaX,pe[0]=pe[1]=pe[2]=0),ye&&(M&&Q.deltaY>0&&M(Q),v&&Q.deltaY<0&&v(Q),R&&R(Q),H&&Q.deltaY<0!=rn<0&&H(Q),rn=Q.deltaY,mt[0]=mt[1]=mt[2]=0),(Oe||We)&&(X&&X(Q),We&&(_&&We===1&&_(Q),m&&m(Q),We=0),Oe=!1),pt&&!(pt=!1)&&ke&&ke(Q),ze&&(Z(Q),ze=!1),yt=0},oe=function(_e,re,te){pe[te]+=_e,mt[te]+=re,Q._vx.update(_e),Q._vy.update(re),u?yt||(yt=requestAnimationFrame(G)):G()},ie=function(_e,re){ve&&!ct&&(Q.axis=ct=Math.abs(_e)>Math.abs(re)?"x":"y",pt=!0),ct!=="y"&&(pe[2]+=_e,Q._vx.update(_e,!0)),ct!=="x"&&(mt[2]+=re,Q._vy.update(re,!0)),u?yt||(yt=requestAnimationFrame(G)):G()},de=function(_e){if(!b(_e,1)){_e=Il(_e,c);var re=_e.clientX,te=_e.clientY,ye=re-Q.x,ne=te-Q.y,Ae=Q.isDragging;Q.x=re,Q.y=te,(Ae||(ye||ne)&&(Math.abs(Q.startX-re)>=s||Math.abs(Q.startY-te)>=s))&&(We||(We=Ae?2:1),Ae||(Q.isDragging=!0),ie(ye,ne))}},xe=Q.onPress=function(ae){b(ae,1)||ae&&ae.button||(Q.axis=ct=null,be.pause(),Q.isPressed=!0,ae=Il(ae),et=rn=0,Q.startX=Q.x=ae.clientX,Q.startY=Q.y=ae.clientY,Q._vx.reset(),Q._vy.reset(),Jn(B?a:Ve,_r[1],de,At,!0),Q.deltaX=Q.deltaY=0,y&&y(Q))},W=Q.onRelease=function(ae){if(!b(ae,1)){jn(B?a:Ve,_r[1],de,!0);var _e=!isNaN(Q.y-Q.startY),re=Q.isDragging,te=re&&(Math.abs(Q.x-Q.startX)>3||Math.abs(Q.y-Q.startY)>3),ye=Il(ae);!te&&_e&&(Q._vx.reset(),Q._vy.reset(),c&&Te&&Ln.delayedCall(.08,function(){if(pu()-Fe>300&&!ae.defaultPrevented){if(ae.target.click)ae.target.click();else if(Ve.createEvent){var ne=Ve.createEvent("MouseEvents");ne.initMouseEvent("click",!0,!0,hi,1,ye.screenX,ye.screenY,ye.clientX,ye.clientY,!1,!1,!1,!1,0,null),ae.target.dispatchEvent(ne)}}})),Q.isDragging=Q.isGesturing=Q.isPressed=!1,h&&re&&!B&&be.restart(!0),We&&G(),p&&re&&p(Q),S&&S(Q,te)}},ee=function(_e){return _e.touches&&_e.touches.length>1&&(Q.isGesturing=!0)&&O(_e,Q.isDragging)},fe=function(){return(Q.isGesturing=!1)||C(Q)},D=function(_e){if(!b(_e)){var re=st(),te=Yt();oe((re-Jt)*ue,(te-F)*ue,1),Jt=re,F=te,h&&be.restart(!0)}},J=function(_e){if(!b(_e)){_e=Il(_e,c),Z&&(ze=!0);var re=(_e.deltaMode===1?l:_e.deltaMode===2?hi.innerHeight:1)*g;oe(_e.deltaX*re,_e.deltaY*re,0),h&&!B&&be.restart(!0)}},j=function(_e){if(!b(_e)){var re=_e.clientX,te=_e.clientY,ye=re-Q.x,ne=te-Q.y;Q.x=re,Q.y=te,Oe=!0,h&&be.restart(!0),(ye||ne)&&ie(ye,ne)}},me=function(_e){Q.event=_e,L(Q)},le=function(_e){Q.event=_e,V(Q)},ge=function(_e){return b(_e)||Il(_e,c)&&q(Q)};be=Q._dc=Ln.delayedCall(f||.25,w).pause(),Q.deltaX=Q.deltaY=0,Q._vx=Am(0,50,!0),Q._vy=Am(0,50,!0),Q.scrollX=st,Q.scrollY=Yt,Q.isDragging=Q.isGesturing=Q.isPressed=!1,mE(this),Q.enable=function(ae){return Q.isEnabled||(Jn(ft?Ve:a,"scroll",wm),o.indexOf("scroll")>=0&&Jn(ft?Ve:a,"scroll",D,At,Se),o.indexOf("wheel")>=0&&Jn(a,"wheel",J,At,Se),(o.indexOf("touch")>=0&&hE||o.indexOf("pointer")>=0)&&(Jn(a,_r[0],xe,At,Se),Jn(Ve,_r[2],W),Jn(Ve,_r[3],W),Te&&Jn(a,"click",He,!0,!0),q&&Jn(a,"click",ge),O&&Jn(Ve,"gesturestart",ee),C&&Jn(Ve,"gestureend",fe),L&&Jn(a,Ao+"enter",me),V&&Jn(a,Ao+"leave",le),X&&Jn(a,Ao+"move",j)),Q.isEnabled=!0,Q.isDragging=Q.isGesturing=Q.isPressed=Oe=We=!1,Q._vx.reset(),Q._vy.reset(),Jt=st(),F=Yt(),ae&&ae.type&&xe(ae),ce&&ce(Q)),Q},Q.disable=function(){Q.isEnabled&&(za.filter(function(ae){return ae!==Q&&mu(ae.target)}).length||jn(ft?Ve:a,"scroll",wm),Q.isPressed&&(Q._vx.reset(),Q._vy.reset(),jn(B?a:Ve,_r[1],de,!0)),jn(ft?Ve:a,"scroll",D,Se),jn(a,"wheel",J,Se),jn(a,_r[0],xe,Se),jn(Ve,_r[2],W),jn(Ve,_r[3],W),jn(a,"click",He,!0),jn(a,"click",ge),jn(Ve,"gesturestart",ee),jn(Ve,"gestureend",fe),jn(a,Ao+"enter",me),jn(a,Ao+"leave",le),jn(a,Ao+"move",j),Q.isEnabled=Q.isPressed=Q.isDragging=!1,Ue&&Ue(Q))},Q.kill=Q.revert=function(){Q.disable();var ae=za.indexOf(Q);ae>=0&&za.splice(ae,1),os===Q&&(os=0)},za.push(Q),B&&mu(a)&&(os=Q),Q.enable(x)},CR(n,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),n}();nn.version="3.15.1";nn.create=function(n){return new nn(n)};nn.register=xE;nn.getAll=function(){return za.slice()};nn.getById=function(n){return za.filter(function(e){return e.vars.id===n})[0]};gE()&&Ln.registerPlugin(nn);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Le,Ea,je,Mt,Fi,St,O_,Md,Ku,gu,$l,Ic,Vn,eh,Rm,ii,zv,Hv,Ta,SE,zh,yE,ti,Cm,ME,EE,Ps,bm,F_,ja,k_,no,Pm,Hh,Uc=1,Wn=Date.now,Gh=Wn(),ur=0,Kl=0,Gv=function(e,t,i){var r=Ii(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return i["_"+t+"Clamp"]=r,r?e.substr(6,e.length-7):e},Vv=function(e,t){return t&&(!Ii(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},LR=function n(){return Kl&&requestAnimationFrame(n)},Wv=function(){return eh=1},Xv=function(){return eh=0},Dr=function(e){return e},Zl=function(e){return Math.round(e*1e5)/1e5||0},TE=function(){return typeof window<"u"},wE=function(){return Le||TE()&&(Le=window.gsap)&&Le.registerPlugin&&Le},Ko=function(e){return!!~O_.indexOf(e)},AE=function(e){return(e==="Height"?k_:je["inner"+e])||Fi["client"+e]||St["client"+e]},RE=function(e){return to(e,"getBoundingClientRect")||(Ko(e)?function(){return Nf.width=je.innerWidth,Nf.height=k_,Nf}:function(){return ns(e)})},DR=function(e,t,i){var r=i.d,s=i.d2,o=i.a;return(o=to(e,"getBoundingClientRect"))?function(){return o()[r]}:function(){return(t?AE(s):e["client"+s])||0}},NR=function(e,t){return!t||~Gr.indexOf(e)?RE(e):function(){return Nf}},Fr=function(e,t){var i=t.s,r=t.d2,s=t.d,o=t.a;return Math.max(0,(i="scroll"+r)&&(o=to(e,i))?o()-RE(e)()[s]:Ko(e)?(Fi[i]||St[i])-AE(r):e[i]-e["offset"+r])},Oc=function(e,t){for(var i=0;i<Ta.length;i+=3)(!t||~t.indexOf(Ta[i+1]))&&e(Ta[i],Ta[i+1],Ta[i+2])},Ii=function(e){return typeof e=="string"},qn=function(e){return typeof e=="function"},Ql=function(e){return typeof e=="number"},Ro=function(e){return typeof e=="object"},Ul=function(e,t,i){return e&&e.progress(t?0:1)&&i&&e.pause()},la=function(e,t,i){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,i)}):t(e,i);r&&r.totalTime&&(e.callbackAnimation=r)}},ua=Math.abs,CE="left",bE="top",B_="right",z_="bottom",Bo="width",zo="height",_u="Right",vu="Left",xu="Top",Su="Bottom",un="padding",nr="margin",hl="Width",H_="Height",mn="px",ir=function(e){return je.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},IR=function(e){var t=ir(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Yv=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},ns=function(e,t){var i=t&&ir(e)[Rm]!=="matrix(1, 0, 0, 1, 0, 0)"&&Le.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return i&&i.progress(0).kill(),r},Ed=function(e,t){var i=t.d2;return e["offset"+i]||e["client"+i]||0},PE=function(e){var t=[],i=e.labels,r=e.duration(),s;for(s in i)t.push(i[s]/r);return t},UR=function(e){return function(t){return Le.utils.snap(PE(e),t)}},G_=function(e){var t=Le.utils.snap(e),i=Array.isArray(e)&&e.slice(0).sort(function(r,s){return r-s});return i?function(r,s,o){o===void 0&&(o=.001);var a;if(!s)return t(r);if(s>0){for(r-=o,a=0;a<i.length;a++)if(i[a]>=r)return i[a];return i[a-1]}else for(a=i.length,r+=o;a--;)if(i[a]<=r)return i[a];return i[0]}:function(r,s,o){o===void 0&&(o=.001);var a=t(r);return!s||Math.abs(a-r)<o||a-r<0==s<0?a:t(s<0?r-e:r+e)}},OR=function(e){return function(t,i){return G_(PE(e))(t,i.direction)}},Fc=function(e,t,i,r){return i.split(",").forEach(function(s){return e(t,s,r)})},Tn=function(e,t,i,r,s){return e.addEventListener(t,i,{passive:!r,capture:!!s})},En=function(e,t,i,r){return e.removeEventListener(t,i,!!r)},kc=function(e,t,i){i=i&&i.wheelHandler,i&&(e(t,"wheel",i),e(t,"touchmove",i))},qv={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Bc={toggleActions:"play",anticipatePin:0},Td={top:0,left:0,center:.5,bottom:1,right:1},bf=function(e,t){if(Ii(e)){var i=e.indexOf("="),r=~i?+(e.charAt(i-1)+1)*parseFloat(e.substr(i+1)):0;~i&&(e.indexOf("%")>i&&(r*=t/100),e=e.substr(0,i-1)),e=r+(e in Td?Td[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},zc=function(e,t,i,r,s,o,a,l){var u=s.startColor,c=s.endColor,h=s.fontSize,f=s.indent,d=s.fontWeight,g=Mt.createElement("div"),x=Ko(i)||to(i,"pinType")==="fixed",_=e.indexOf("scroller")!==-1,p=x?St:i.tagName==="IFRAME"?i.contentDocument.body:i,m=e.indexOf("start")!==-1,y=m?u:c,S="border-color:"+y+";font-size:"+h+";color:"+y+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return S+="position:"+((_||l)&&x?"fixed;":"absolute;"),(_||l||!x)&&(S+=(r===_n?B_:z_)+":"+(o+parseFloat(f))+"px;"),a&&(S+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=m,g.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),g.style.cssText=S,g.innerText=t||t===0?e+"-"+t:e,p.children[0]?p.insertBefore(g,p.children[0]):p.appendChild(g),g._offset=g["offset"+r.op.d2],Pf(g,0,r,m),g},Pf=function(e,t,i,r){var s={display:"block"},o=i[r?"os2":"p2"],a=i[r?"p2":"os2"];e._isFlipped=r,s[i.a+"Percent"]=r?-100:0,s[i.a]=r?"1px":0,s["border"+o+hl]=1,s["border"+a+hl]=0,s[i.p]=t+"px",Le.set(e,s)},Qe=[],Lm={},Zu,$v=function(){return Wn()-ur>34&&(Zu||(Zu=requestAnimationFrame(us)))},ca=function(){(!ti||!ti.isPressed||ti.startX>St.clientWidth)&&(Je.cache++,ti?Zu||(Zu=requestAnimationFrame(us)):us(),ur||Qo("scrollStart"),ur=Wn())},Vh=function(){EE=je.innerWidth,ME=je.innerHeight},jl=function(e){Je.cache++,(e===!0||!Vn&&!yE&&!Mt.fullscreenElement&&!Mt.webkitFullscreenElement&&(!Cm||EE!==je.innerWidth||Math.abs(je.innerHeight-ME)>je.innerHeight*.25))&&Md.restart(!0)},Zo={},FR=[],LE=function n(){return En(Ze,"scrollEnd",n)||Do(!0)},Qo=function(e){return Zo[e]&&Zo[e].map(function(t){return t()})||FR},Di=[],DE=function(e){for(var t=0;t<Di.length;t+=5)(!e||Di[t+4]&&Di[t+4].query===e)&&(Di[t].style.cssText=Di[t+1],Di[t].getBBox&&Di[t].setAttribute("transform",Di[t+2]||""),Di[t+3].uncache=1)},NE=function(){Je.cache++,Je.forEach(function(e){return qn(e)&&(e.rec=e())})},V_=function(e,t){var i;for(ii=0;ii<Qe.length;ii++)i=Qe[ii],i&&(!t||i._ctx===t)&&(e?i.kill(1):i.revert(!0,!0));no=!0,t&&DE(t),t||Qo("revert")},IE=function(e,t){Je.cache++,(t||!ri)&&Je.forEach(function(i){return qn(i)&&i.cacheID++&&(i.rec=0)}),Ii(e)&&(F_=e,je.history.scrollRestoration!==e&&(je.history.scrollRestoration=e))},ri,Ho=0,Kv,kR=function(){if(Kv!==Ho){var e=Kv=Ho;requestAnimationFrame(function(){return e===Ho&&Do(!0)})}},UE=function(){St.appendChild(ja),k_=!ti&&ja.offsetHeight||je.innerHeight,St.removeChild(ja)},Zv=function(e){return Ku(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Do=function(e,t){if(Fi=Mt.documentElement,St=Mt.body,O_=[je,Mt,Fi,St],ur&&!e&&!no){Tn(Ze,"scrollEnd",LE);return}UE(),ri=Ze.isRefreshing=!0,no||NE();var i=Qo("refreshInit");SE&&Ze.sort(),t||V_(),Je.forEach(function(r){qn(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),Qe.slice(0).forEach(function(r){return r.refresh()}),no=!1,Qe.forEach(function(r){if(r._subPinOffset&&r.pin){var s=r.vars.horizontal?"offsetWidth":"offsetHeight",o=r.pin[s];r.revert(!0,1),r.adjustPinSpacing(r.pin[s]-o),r.refresh()}}),Pm=1,Zv(!0),Qe.forEach(function(r){var s=Fr(r.scroller,r._dir),o=r.vars.end==="max"||r._endClamp&&r.end>s,a=r._startClamp&&r.start>=s;(o||a)&&r.setPositions(a?s-1:r.start,o?Math.max(a?s:r.start+1,s):r.end,!0)}),Zv(!1),Pm=0,i.forEach(function(r){return r&&r.render&&r.render(-1)}),Je.forEach(function(r){qn(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),IE(F_,1),Md.pause(),Ho++,ri=2,us(2),Qe.forEach(function(r){return qn(r.vars.onRefresh)&&r.vars.onRefresh(r)}),ri=Ze.isRefreshing=!1,Qo("refresh")},Dm=0,Lf=1,yu,us=function(e){if(e===2||!ri&&!no){Ze.isUpdating=!0,yu&&yu.update(0);var t=Qe.length,i=Wn(),r=i-Gh>=50,s=t&&Qe[0].scroll();if(Lf=Dm>s?-1:1,ri||(Dm=s),r&&(ur&&!eh&&i-ur>200&&(ur=0,Qo("scrollEnd")),$l=Gh,Gh=i),Lf<0){for(ii=t;ii-- >0;)Qe[ii]&&Qe[ii].update(0,r);Lf=1}else for(ii=0;ii<t;ii++)Qe[ii]&&Qe[ii].update(0,r);Ze.isUpdating=!1}Zu=0},Nm=[CE,bE,z_,B_,nr+Su,nr+_u,nr+xu,nr+vu,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Df=Nm.concat([Bo,zo,"boxSizing","max"+hl,"max"+H_,"position",nr,un,un+xu,un+_u,un+Su,un+vu]),BR=function(e,t,i){Ja(i);var r=e._gsap;if(r.spacerIsNative)Ja(r.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},Wh=function(e,t,i,r){if(!e._gsap.swappedIn){for(var s=Nm.length,o=t.style,a=e.style,l;s--;)l=Nm[s],o[l]=i[l];o.position=i.position==="absolute"?"absolute":"relative",i.display==="inline"&&(o.display="inline-block"),a[z_]=a[B_]="auto",o.flexBasis=i.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Bo]=Ed(e,si)+mn,o[zo]=Ed(e,_n)+mn,o[un]=a[nr]=a[bE]=a[CE]="0",Ja(r),a[Bo]=a["max"+hl]=i[Bo],a[zo]=a["max"+H_]=i[zo],a[un]=i[un],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},zR=/([A-Z])/g,Ja=function(e){if(e){var t=e.t.style,i=e.length,r=0,s,o;for((e.t._gsap||Le.core.getCache(e.t)).uncache=1;r<i;r+=2)o=e[r+1],s=e[r],o?t[s]=o:t[s]&&t.removeProperty(s.replace(zR,"-$1").toLowerCase())}},Hc=function(e){for(var t=Df.length,i=e.style,r=[],s=0;s<t;s++)r.push(Df[s],i[Df[s]]);return r.t=e,r},HR=function(e,t,i){for(var r=[],s=e.length,o=i?8:0,a;o<s;o+=2)a=e[o],r.push(a,a in t?t[a]:e[o+1]);return r.t=e.t,r},Nf={left:0,top:0},Qv=function(e,t,i,r,s,o,a,l,u,c,h,f,d,g){qn(e)&&(e=e(l)),Ii(e)&&e.substr(0,3)==="max"&&(e=f+(e.charAt(4)==="="?bf("0"+e.substr(3),i):0));var x=d?d.time():0,_,p,m;if(d&&d.seek(0),isNaN(e)||(e=+e),Ql(e))d&&(e=Le.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,f,e)),a&&Pf(a,i,r,!0);else{qn(t)&&(t=t(l));var y=(e||"0").split(" "),S,E,T,v;m=ci(t,l)||St,S=ns(m)||{},(!S||!S.left&&!S.top)&&ir(m).display==="none"&&(v=m.style.display,m.style.display="block",S=ns(m),v?m.style.display=v:m.style.removeProperty("display")),E=bf(y[0],S[r.d]),T=bf(y[1]||"0",i),e=S[r.p]-u[r.p]-c+E+s-T,a&&Pf(a,T,r,i-T<20||a._isStart&&T>20),i-=i-T}if(g&&(l[g]=e||-.001,e<0&&(e=0)),o){var M=e+i,P=o._isStart;_="scroll"+r.d2,Pf(o,M,r,P&&M>20||!P&&(h?Math.max(St[_],Fi[_]):o.parentNode[_])<=M+1),h&&(u=ns(a),h&&(o.style[r.op.p]=u[r.op.p]-r.op.m-o._offset+mn))}return d&&m&&(_=ns(m),d.seek(f),p=ns(m),d._caScrollDist=_[r.p]-p[r.p],e=e/d._caScrollDist*f),d&&d.seek(x),d?e:Math.round(e)},GR=/(webkit|moz|length|cssText|inset)/i,jv=function(e,t,i,r){if(e.parentNode!==t){var s=e.style,o,a;if(t===St){e._stOrig=s.cssText,a=ir(e);for(o in a)!+o&&!GR.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=i,s.left=r}else s.cssText=e._stOrig;Le.core.getCache(e).uncache=1,t.appendChild(e)}},OE=function(e,t,i){var r=t,s=r;return function(o){var a=Math.round(e());return a!==r&&a!==s&&Math.abs(a-r)>3&&Math.abs(a-s)>3&&(o=a,i&&i()),s=r,r=Math.round(o),r}},Gc=function(e,t,i){var r={};r[t.p]="+="+i,Le.set(e,r)},Jv=function(e,t){var i=lo(e,t),r="_scroll"+t.p2,s=function o(a,l,u,c,h){var f=o.tween,d=l.onComplete,g={};u=u||i();var x=OE(i,u,function(){f.kill(),o.tween=0});return h=c&&h||0,c=c||a-u,f&&f.kill(),l[r]=a,l.inherit=!1,l.modifiers=g,g[r]=function(){return x(u+c*f.ratio+h*f.ratio*f.ratio)},l.onUpdate=function(){Je.cache++,o.tween&&us()},l.onComplete=function(){o.tween=0,d&&d.call(f)},f=o.tween=Le.to(e,l),f};return e[r]=i,i.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},Tn(e,"wheel",i.wheelHandler),Ze.isTouch&&Tn(e,"touchmove",i.wheelHandler),s},Ze=function(){function n(t,i){Ea||n.register(Le)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),bm(this),this.init(t,i)}var e=n.prototype;return e.init=function(i,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Kl){this.update=this.refresh=this.kill=Dr;return}i=Yv(Ii(i)||Ql(i)||i.nodeType?{trigger:i}:i,Bc);var s=i,o=s.onUpdate,a=s.toggleClass,l=s.id,u=s.onToggle,c=s.onRefresh,h=s.scrub,f=s.trigger,d=s.pin,g=s.pinSpacing,x=s.invalidateOnRefresh,_=s.anticipatePin,p=s.onScrubComplete,m=s.onSnapComplete,y=s.once,S=s.snap,E=s.pinReparent,T=s.pinSpacer,v=s.containerAnimation,M=s.fastScrollEnd,P=s.preventOverlaps,R=i.horizontal||i.containerAnimation&&i.horizontal!==!1?si:_n,N=!h&&h!==0,I=ci(i.scroller||je),H=Le.core.getCache(I),L=Ko(I),V=("pinType"in i?i.pinType:to(I,"pinType")||L&&"fixed")==="fixed",X=[i.onEnter,i.onLeave,i.onEnterBack,i.onLeaveBack],k=N&&i.toggleActions.split(" "),B="markers"in i?i.markers:Bc.markers,O=L?0:parseFloat(ir(I)["border"+R.p2+hl])||0,C=this,Z=i.onRefreshInit&&function(){return i.onRefreshInit(C)},ce=DR(I,L,R),Ue=NR(I,L),q=0,ue=0,Se=0,Te=lo(I,R),ve,ke,yt,be,We,Oe,ze,pt,ct,Q,et,rn,At,st,Yt,Jt,F,_t,ft,Ve,pe,mt,Fe,He,b,w,G,oe,ie,de,xe,W,ee,fe,D,J,j,me,le;if(C._startClamp=C._endClamp=!1,C._dir=R,_*=45,C.scroller=I,C.scroll=v?v.time.bind(v):Te,be=Te(),no&&Te.rec==null&&(Te.rec=be),C.vars=i,r=r||i.animation,"refreshPriority"in i&&(SE=1,i.refreshPriority===-9999&&(yu=C)),H.tweenScroll=H.tweenScroll||{top:Jv(I,_n),left:Jv(I,si)},C.tweenTo=ve=H.tweenScroll[R.p],C.scrubDuration=function(te){ee=Ql(te)&&te,ee?W?W.duration(te):W=Le.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:ee,paused:!0,onComplete:function(){return p&&p(C)}}):(W&&W.progress(1).kill(),W=0)},r&&(r.vars.lazy=!1,r._initted&&!C.isReverted||r.vars.immediateRender!==!1&&i.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),C.animation=r.pause(),r.scrollTrigger=C,C.scrubDuration(h),de=0,l||(l=r.vars.id)),S&&((!Ro(S)||S.push)&&(S={snapTo:S}),"scrollBehavior"in St.style&&Le.set(L?[St,Fi]:I,{scrollBehavior:"auto"}),Je.forEach(function(te){return qn(te)&&te.target===(L?Mt.scrollingElement||Fi:I)&&(te.smooth=!1)}),yt=qn(S.snapTo)?S.snapTo:S.snapTo==="labels"?UR(r):S.snapTo==="labelsDirectional"?OR(r):S.directional!==!1?function(te,ye){return G_(S.snapTo)(te,Wn()-ue<500?0:ye.direction)}:Le.utils.snap(S.snapTo),fe=S.duration||{min:.1,max:2},fe=Ro(fe)?gu(fe.min,fe.max):gu(fe,fe),D=Le.delayedCall(S.delay||ee/2||.1,function(){var te=Te(),ye=Wn()-ue<500,ne=ve.tween;if((ye||Math.abs(C.getVelocity())<10)&&!ne&&!eh&&q!==te){var Ae=(te-Oe)/st,tt=r&&!N?r.totalProgress():Ae,Ye=ye?0:(tt-xe)/(Wn()-$l)*1e3||0,Ut=Le.utils.clamp(-Ae,1-Ae,ua(Ye/2)*Ye/.185),sn=Ae+(S.inertia===!1?0:Ut),Ot,Rt,xt=S,dn=xt.onStart,Ct=xt.onInterrupt,On=xt.onComplete;if(Ot=yt(sn,C),Ql(Ot)||(Ot=sn),Rt=Math.max(0,Math.round(Oe+Ot*st)),te<=ze&&te>=Oe&&Rt!==te){if(ne&&!ne._initted&&ne.data<=ua(Rt-te))return;S.inertia===!1&&(Ut=Ot-Ae),ve(Rt,{duration:fe(ua(Math.max(ua(sn-tt),ua(Ot-tt))*.185/Ye/.05||0)),ease:S.ease||"power3",data:ua(Rt-te),onInterrupt:function(){return D.restart(!0)&&Ct&&la(C,Ct)},onComplete:function(){C.update(),q=Te(),r&&!N&&(W?W.resetTo("totalProgress",Ot,r._tTime/r._tDur):r.progress(Ot)),de=xe=r&&!N?r.totalProgress():C.progress,m&&m(C),On&&la(C,On)}},te,Ut*st,Rt-te-Ut*st),dn&&la(C,dn,ve.tween)}}else C.isActive&&q!==te&&D.restart(!0)}).pause()),l&&(Lm[l]=C),f=C.trigger=ci(f||d!==!0&&d),le=f&&f._gsap&&f._gsap.stRevert,le&&(le=le(C)),d=d===!0?f:ci(d),Ii(a)&&(a={targets:f,className:a}),d&&(g===!1||g===nr||(g=!g&&d.parentNode&&d.parentNode.style&&ir(d.parentNode).display==="flex"?!1:un),C.pin=d,ke=Le.core.getCache(d),ke.spacer?Yt=ke.pinState:(T&&(T=ci(T),T&&!T.nodeType&&(T=T.current||T.nativeElement),ke.spacerIsNative=!!T,T&&(ke.spacerState=Hc(T))),ke.spacer=_t=T||Mt.createElement("div"),_t.classList.add("pin-spacer"),l&&_t.classList.add("pin-spacer-"+l),ke.pinState=Yt=Hc(d)),i.force3D!==!1&&Le.set(d,{force3D:!0}),C.spacer=_t=ke.spacer,ie=ir(d),He=ie[g+R.os2],Ve=Le.getProperty(d),pe=Le.quickSetter(d,R.a,mn),Wh(d,_t,ie),F=Hc(d)),B){rn=Ro(B)?Yv(B,qv):qv,Q=zc("scroller-start",l,I,R,rn,0),et=zc("scroller-end",l,I,R,rn,0,Q),ft=Q["offset"+R.op.d2];var ge=ci(to(I,"content")||I);pt=this.markerStart=zc("start",l,ge,R,rn,ft,0,v),ct=this.markerEnd=zc("end",l,ge,R,rn,ft,0,v),v&&(me=Le.quickSetter([pt,ct],R.a,mn)),!V&&!(Gr.length&&to(I,"fixedMarkers")===!0)&&(IR(L?St:I),Le.set([Q,et],{force3D:!0}),w=Le.quickSetter(Q,R.a,mn),oe=Le.quickSetter(et,R.a,mn))}if(v){var ae=v.vars.onUpdate,_e=v.vars.onUpdateParams;v.eventCallback("onUpdate",function(){C.update(0,0,1),ae&&ae.apply(v,_e||[])})}if(C.previous=function(){return Qe[Qe.indexOf(C)-1]},C.next=function(){return Qe[Qe.indexOf(C)+1]},C.revert=function(te,ye){if(!ye)return C.kill(!0);var ne=te!==!1||!C.enabled,Ae=Vn;ne!==C.isReverted&&(ne&&(J=Math.max(Te(),C.scroll.rec||0),Se=C.progress,j=r&&r.progress()),pt&&[pt,ct,Q,et].forEach(function(tt){return tt.style.display=ne?"none":"block"}),ne&&(Vn=C,C.update(ne)),d&&(!E||!C.isActive)&&(ne?BR(d,_t,Yt):Wh(d,_t,ir(d),b)),ne||C.update(ne),Vn=Ae,C.isReverted=ne)},C.refresh=function(te,ye,ne,Ae){if(!((Vn||!C.enabled)&&!ye)){if(d&&te&&ur){Tn(n,"scrollEnd",LE);return}!ri&&Z&&Z(C),Vn=C,ve.tween&&!ne&&(ve.tween.kill(),ve.tween=0),W&&W.pause(),x&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(z){return z.vars.immediateRender&&z.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),C.isReverted||C.revert(!0,!0),C._subPinOffset=!1;var tt=ce(),Ye=Ue(),Ut=v?v.duration():Fr(I,R),sn=st<=.01||!st,Ot=0,Rt=Ae||0,xt=Ro(ne)?ne.end:i.end,dn=i.endTrigger||f,Ct=Ro(ne)?ne.start:i.start||(i.start===0||!f?0:d?"0 0":"0 100%"),On=C.pinnedContainer=i.pinnedContainer&&ci(i.pinnedContainer,C),Ci=f&&Math.max(0,Qe.indexOf(C))||0,qt=Ci,on,hn,bi,sa,pn,$t,Qi,Tl,dc,ys,A,U,K;for(B&&Ro(ne)&&(U=Le.getProperty(Q,R.p),K=Le.getProperty(et,R.p));qt-- >0;)$t=Qe[qt],$t.end||$t.refresh(0,1)||(Vn=C),Qi=$t.pin,Qi&&(Qi===f||Qi===d||Qi===On)&&!$t.isReverted&&(ys||(ys=[]),ys.unshift($t),$t.revert(!0,!0)),$t!==Qe[qt]&&(Ci--,qt--);for(qn(Ct)&&(Ct=Ct(C)),Ct=Gv(Ct,"start",C),Oe=Qv(Ct,f,tt,R,Te(),pt,Q,C,Ye,O,V,Ut,v,C._startClamp&&"_startClamp")||(d?-.001:0),qn(xt)&&(xt=xt(C)),Ii(xt)&&!xt.indexOf("+=")&&(~xt.indexOf(" ")?xt=(Ii(Ct)?Ct.split(" ")[0]:"")+xt:(Ot=bf(xt.substr(2),tt),xt=Ii(Ct)?Ct:(v?Le.utils.mapRange(0,v.duration(),v.scrollTrigger.start,v.scrollTrigger.end,Oe):Oe)+Ot,dn=f)),xt=Gv(xt,"end",C),ze=Math.max(Oe,Qv(xt||(dn?"100% 0":Ut),dn,tt,R,Te()+Ot,ct,et,C,Ye,O,V,Ut,v,C._endClamp&&"_endClamp"))||-.001,Ot=0,qt=Ci;qt--;)$t=Qe[qt]||{},Qi=$t.pin,Qi&&$t.start-$t._pinPush<=Oe&&!v&&$t.end>0&&(on=$t.end-(C._startClamp?Math.max(0,$t.start):$t.start),(Qi===f&&$t.start-$t._pinPush<Oe||Qi===On)&&isNaN(Ct)&&(Ot+=on*(1-$t.progress)),Qi===d&&(Rt+=on));if(Oe+=Ot,ze+=Ot,C._startClamp&&(C._startClamp+=Ot),C._endClamp&&!ri&&(C._endClamp=ze||-.001,ze=Math.min(ze,Fr(I,R))),st=ze-Oe||(Oe-=.01)&&.001,sn&&(Se=Le.utils.clamp(0,1,Le.utils.normalize(Oe,ze,J))),C._pinPush=Rt,pt&&Ot&&(on={},on[R.a]="+="+Ot,On&&(on[R.p]="-="+Te()),Le.set([pt,ct],on)),d&&!(Pm&&C.end>=Fr(I,R)))on=ir(d),sa=R===_n,bi=Te(),mt=parseFloat(Ve(R.a))+Rt,!Ut&&ze>1&&(A=(L?Mt.scrollingElement||Fi:I).style,A={style:A,value:A["overflow"+R.a.toUpperCase()]},L&&ir(St)["overflow"+R.a.toUpperCase()]!=="scroll"&&(A.style["overflow"+R.a.toUpperCase()]="scroll")),Wh(d,_t,on),F=Hc(d),hn=ns(d,!0),Tl=V&&lo(I,sa?si:_n)(),g?(b=[g+R.os2,st+Rt+mn],b.t=_t,qt=g===un?Ed(d,R)+st+Rt:0,qt&&(b.push(R.d,qt+mn),_t.style.flexBasis!=="auto"&&(_t.style.flexBasis=qt+mn)),Ja(b),On&&Qe.forEach(function(z){z.pin===On&&z.vars.pinSpacing!==!1&&(z._subPinOffset=!0)}),V&&Te(J)):(qt=Ed(d,R),qt&&_t.style.flexBasis!=="auto"&&(_t.style.flexBasis=qt+mn)),V&&(pn={top:hn.top+(sa?bi-Oe:Tl)+mn,left:hn.left+(sa?Tl:bi-Oe)+mn,boxSizing:"border-box",position:"fixed"},pn[Bo]=pn["max"+hl]=Math.ceil(hn.width)+mn,pn[zo]=pn["max"+H_]=Math.ceil(hn.height)+mn,pn[nr]=pn[nr+xu]=pn[nr+_u]=pn[nr+Su]=pn[nr+vu]="0",pn[un]=on[un],pn[un+xu]=on[un+xu],pn[un+_u]=on[un+_u],pn[un+Su]=on[un+Su],pn[un+vu]=on[un+vu],Jt=HR(Yt,pn,E),ri&&Te(0)),r?(dc=r._initted,zh(1),r.render(r.duration(),!0,!0),Fe=Ve(R.a)-mt+st+Rt,G=Math.abs(st-Fe)>1,V&&G&&Jt.splice(Jt.length-2,2),r.render(0,!0,!0),dc||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),zh(0)):Fe=st,A&&(A.value?A.style["overflow"+R.a.toUpperCase()]=A.value:A.style.removeProperty("overflow-"+R.a));else if(f&&Te()&&!v)for(hn=f.parentNode;hn&&hn!==St;)hn._pinOffset&&(Oe-=hn._pinOffset,ze-=hn._pinOffset),hn=hn.parentNode;ys&&ys.forEach(function(z){return z.revert(!1,!0)}),C.start=Oe,C.end=ze,be=We=ri?J:Te(),!v&&!ri&&!no&&(be<J&&Te(J),C.scroll.rec=0),C.revert(!1,!0),ue=Wn(),D&&(q=-1,D.restart(!0)),Vn=0,r&&N&&(r._initted||j)&&r.progress()!==j&&r.progress(j||0,!0).render(r.time(),!0,!0),(sn||Se!==C.progress||v||x||r&&!r._initted)&&(r&&!N&&(r._initted||Se||r.vars.immediateRender!==!1)&&r.totalProgress(v&&Oe<-.001&&!Se?Le.utils.normalize(Oe,ze,0):Se,!0),C.progress=sn||(be-Oe)/st===Se?0:Se),d&&g&&(_t._pinOffset=Math.round(C.progress*Fe)),W&&W.invalidate(),isNaN(U)||(U-=Le.getProperty(Q,R.p),K-=Le.getProperty(et,R.p),Gc(Q,R,U),Gc(pt,R,U-(Ae||0)),Gc(et,R,K),Gc(ct,R,K-(Ae||0))),sn&&!ri&&C.update(),c&&!ri&&!At&&(At=!0,c(C),At=!1)}},C.getVelocity=function(){return(Te()-We)/(Wn()-$l)*1e3||0},C.endAnimation=function(){Ul(C.callbackAnimation),r&&(W?W.progress(1):r.paused()?N||Ul(r,C.direction<0,1):Ul(r,r.reversed()))},C.labelToScroll=function(te){return r&&r.labels&&(Oe||C.refresh()||Oe)+r.labels[te]/r.duration()*st||0},C.getTrailing=function(te){var ye=Qe.indexOf(C),ne=C.direction>0?Qe.slice(0,ye).reverse():Qe.slice(ye+1);return(Ii(te)?ne.filter(function(Ae){return Ae.vars.preventOverlaps===te}):ne).filter(function(Ae){return C.direction>0?Ae.end<=Oe:Ae.start>=ze})},C.update=function(te,ye,ne){if(!(v&&!ne&&!te)){var Ae=ri===!0?J:C.scroll(),tt=te?0:(Ae-Oe)/st,Ye=tt<0?0:tt>1?1:tt||0,Ut=C.progress,sn,Ot,Rt,xt,dn,Ct,On,Ci;if(ye&&(We=be,be=v?Te():Ae,S&&(xe=de,de=r&&!N?r.totalProgress():Ye)),_&&d&&!Vn&&!Uc&&ur&&(!Ye&&Oe<Ae+(Ae-We)/(Wn()-$l)*_?Ye=1e-4:Ye===1&&ze>Ae+(Ae-We)/(Wn()-$l)*_&&(Ye=.9999)),Ye!==Ut&&C.enabled){if(sn=C.isActive=!!Ye&&Ye<1,Ot=!!Ut&&Ut<1,Ct=sn!==Ot,dn=Ct||!!Ye!=!!Ut,C.direction=Ye>Ut?1:-1,C.progress=Ye,dn&&!Vn&&(Rt=Ye&&!Ut?0:Ye===1?1:Ut===1?2:3,N&&(xt=!Ct&&k[Rt+1]!=="none"&&k[Rt+1]||k[Rt],Ci=r&&(xt==="complete"||xt==="reset"||xt in r))),P&&(Ct||Ci)&&(Ci||h||!r)&&(qn(P)?P(C):C.getTrailing(P).forEach(function(bi){return bi.endAnimation()})),N||(W&&!Vn&&!Uc?(W._dp._time-W._start!==W._time&&W.render(W._dp._time-W._start),W.resetTo?W.resetTo("totalProgress",Ye,r._tTime/r._tDur):(W.vars.totalProgress=Ye,W.invalidate().restart())):r&&r.totalProgress(Ye,!!(Vn&&(ue||te)))),d){if(te&&g&&(_t.style[g+R.os2]=He),!V)pe(Zl(mt+Fe*Ye));else if(dn){if(On=!te&&Ye>Ut&&ze+1>Ae&&Ae+1>=Fr(I,R),E)if(!te&&(sn||On)){var qt=ns(d,!0),on=Ae-Oe;jv(d,St,qt.top+(R===_n?on:0)+mn,qt.left+(R===_n?0:on)+mn)}else jv(d,_t);Ja(sn||On?Jt:F),G&&Ye<1&&sn||pe(mt+(Ye===1&&!On?Fe:0))}}S&&!ve.tween&&!Vn&&!Uc&&D.restart(!0),a&&(Ct||y&&Ye&&(Ye<1||!Hh))&&Ku(a.targets).forEach(function(bi){return bi.classList[sn||y?"add":"remove"](a.className)}),o&&!N&&!te&&o(C),dn&&!Vn?(N&&(Ci&&(xt==="complete"?r.pause().totalProgress(1):xt==="reset"?r.restart(!0).pause():xt==="restart"?r.restart(!0):r[xt]()),o&&o(C)),(Ct||!Hh)&&(u&&Ct&&la(C,u),X[Rt]&&la(C,X[Rt]),y&&(Ye===1?C.kill(!1,1):X[Rt]=0),Ct||(Rt=Ye===1?1:3,X[Rt]&&la(C,X[Rt]))),M&&!sn&&Math.abs(C.getVelocity())>(Ql(M)?M:2500)&&(Ul(C.callbackAnimation),W?W.progress(1):Ul(r,xt==="reverse"?1:!Ye,1))):N&&o&&!Vn&&o(C)}if(oe){var hn=v?Ae/v.duration()*(v._caScrollDist||0):Ae;w(hn+(Q._isFlipped?1:0)),oe(hn)}me&&me(-Ae/v.duration()*(v._caScrollDist||0))}},C.enable=function(te,ye){C.enabled||(C.enabled=!0,Tn(I,"resize",jl),L||Tn(I,"scroll",ca),Z&&Tn(n,"refreshInit",Z),te!==!1&&(C.progress=Se=0,be=We=q=Te()),ye!==!1&&C.refresh())},C.getTween=function(te){return te&&ve?ve.tween:W},C.setPositions=function(te,ye,ne,Ae){if(v){var tt=v.scrollTrigger,Ye=v.duration(),Ut=tt.end-tt.start;te=tt.start+Ut*te/Ye,ye=tt.start+Ut*ye/Ye}C.refresh(!1,!1,{start:Vv(te,ne&&!!C._startClamp),end:Vv(ye,ne&&!!C._endClamp)},Ae),C.update()},C.adjustPinSpacing=function(te){if(b&&te){var ye=b.indexOf(R.d)+1;b[ye]=parseFloat(b[ye])+te+mn,b[1]=parseFloat(b[1])+te+mn,Ja(b)}},C.disable=function(te,ye){if(te!==!1&&C.revert(!0,!0),C.enabled&&(C.enabled=C.isActive=!1,ye||W&&W.pause(),J=0,ke&&(ke.uncache=1),Z&&En(n,"refreshInit",Z),D&&(D.pause(),ve.tween&&ve.tween.kill()&&(ve.tween=0)),!L)){for(var ne=Qe.length;ne--;)if(Qe[ne].scroller===I&&Qe[ne]!==C)return;En(I,"resize",jl),L||En(I,"scroll",ca)}},C.kill=function(te,ye){C.disable(te,ye),W&&!ye&&W.kill(),l&&delete Lm[l];var ne=Qe.indexOf(C);ne>=0&&Qe.splice(ne,1),ne===ii&&Lf>0&&ii--,ne=0,Qe.forEach(function(Ae){return Ae.scroller===C.scroller&&(ne=1)}),ne||ri||no||(C.scroll.rec=0),r&&(r.scrollTrigger=null,te&&r.revert({kill:!1}),ye||r.kill()),pt&&[pt,ct,Q,et].forEach(function(Ae){return Ae.parentNode&&Ae.parentNode.removeChild(Ae)}),yu===C&&(yu=0),d&&(ke&&(ke.uncache=1),ne=0,Qe.forEach(function(Ae){return Ae.pin===d&&ne++}),ne||(ke.spacer=0)),i.onKill&&i.onKill(C)},Qe.push(C),C.enable(!1,!1),le&&le(C),r&&r.add&&!st){var re=C.update;C.update=function(){C.update=re,Je.cache++,Oe||ze||C.refresh()},Le.delayedCall(.01,C.update),st=.01,Oe=ze=0}else C.refresh();d&&kR()},n.register=function(i){return Ea||(Le=i||wE(),TE()&&window.document&&n.enable(),Ea=Kl),Ea},n.defaults=function(i){if(i)for(var r in i)Bc[r]=i[r];return Bc},n.disable=function(i,r){Kl=0,Qe.forEach(function(o){return o[r?"kill":"disable"](i)}),En(je,"wheel",ca),En(Mt,"scroll",ca),clearInterval(Ic),En(Mt,"touchcancel",Dr),En(St,"touchstart",Dr),Fc(En,Mt,"pointerdown,touchstart,mousedown",Wv),Fc(En,Mt,"pointerup,touchend,mouseup",Xv),Md.kill(),Oc(En);for(var s=0;s<Je.length;s+=3)kc(En,Je[s],Je[s+1]),kc(En,Je[s],Je[s+2])},n.enable=function(){if(je=window,Mt=document,Fi=Mt.documentElement,St=Mt.body,Le){if(Ku=Le.utils.toArray,gu=Le.utils.clamp,bm=Le.core.context||Dr,zh=Le.core.suppressOverwrites||Dr,F_=je.history.scrollRestoration||"auto",Dm=je.pageYOffset||0,Le.core.globals("ScrollTrigger",n),St){Kl=1,ja=document.createElement("div"),ja.style.height="100vh",ja.style.position="absolute",UE(),LR(),nn.register(Le),n.isTouch=nn.isTouch,Ps=nn.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Cm=nn.isTouch===1,Tn(je,"wheel",ca),O_=[je,Mt,Fi,St],Le.matchMedia?(n.matchMedia=function(c){var h=Le.matchMedia(),f;for(f in c)h.add(f,c[f]);return h},Le.addEventListener("matchMediaInit",function(){NE(),V_()}),Le.addEventListener("matchMediaRevert",function(){return DE()}),Le.addEventListener("matchMedia",function(){Do(0,1),Qo("matchMedia")}),Le.matchMedia().add("(orientation: portrait)",function(){return Vh(),Vh})):console.warn("Requires GSAP 3.11.0 or later"),Vh(),Tn(Mt,"scroll",ca);var i=St.hasAttribute("style"),r=St.style,s=r.borderTopStyle,o=Le.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",a=ns(St),_n.m=Math.round(a.top+_n.sc())||0,si.m=Math.round(a.left+si.sc())||0,s?r.borderTopStyle=s:r.removeProperty("border-top-style"),i||(St.setAttribute("style",""),St.removeAttribute("style")),Ic=setInterval($v,250),Le.delayedCall(.5,function(){return Uc=0}),Tn(Mt,"touchcancel",Dr),Tn(St,"touchstart",Dr),Fc(Tn,Mt,"pointerdown,touchstart,mousedown",Wv),Fc(Tn,Mt,"pointerup,touchend,mouseup",Xv),Rm=Le.utils.checkPrefix("transform"),Df.push(Rm),Ea=Wn(),Md=Le.delayedCall(.2,Do).pause(),Ta=[Mt,"visibilitychange",function(){var c=je.innerWidth,h=je.innerHeight;Mt.hidden?(zv=c,Hv=h):(zv!==c||Hv!==h)&&jl()},Mt,"DOMContentLoaded",Do,je,"load",Do,je,"resize",jl],Oc(Tn),Qe.forEach(function(c){return c.enable(0,1)}),l=0;l<Je.length;l+=3)kc(En,Je[l],Je[l+1]),kc(En,Je[l],Je[l+2])}else if(Mt){var u=function c(){n.enable(),Mt.removeEventListener("DOMContentLoaded",c)};Mt.addEventListener("DOMContentLoaded",u)}}},n.config=function(i){"limitCallbacks"in i&&(Hh=!!i.limitCallbacks);var r=i.syncInterval;r&&clearInterval(Ic)||(Ic=r)&&setInterval($v,r),"ignoreMobileResize"in i&&(Cm=n.isTouch===1&&i.ignoreMobileResize),"autoRefreshEvents"in i&&(Oc(En)||Oc(Tn,i.autoRefreshEvents||"none"),yE=(i.autoRefreshEvents+"").indexOf("resize")===-1)},n.scrollerProxy=function(i,r){var s=ci(i),o=Je.indexOf(s),a=Ko(s);~o&&Je.splice(o,a?6:2),r&&(a?Gr.unshift(je,r,St,r,Fi,r):Gr.unshift(s,r))},n.clearMatchMedia=function(i){Qe.forEach(function(r){return r._ctx&&r._ctx.query===i&&r._ctx.kill(!0,!0)})},n.isInViewport=function(i,r,s){var o=(Ii(i)?ci(i):i).getBoundingClientRect(),a=o[s?Bo:zo]*r||0;return s?o.right-a>0&&o.left+a<je.innerWidth:o.bottom-a>0&&o.top+a<je.innerHeight},n.positionInViewport=function(i,r,s){Ii(i)&&(i=ci(i));var o=i.getBoundingClientRect(),a=o[s?Bo:zo],l=r==null?a/2:r in Td?Td[r]*a:~r.indexOf("%")?parseFloat(r)*a/100:parseFloat(r)||0;return s?(o.left+l)/je.innerWidth:(o.top+l)/je.innerHeight},n.killAll=function(i){if(Qe.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),i!==!0){var r=Zo.killAll||[];Zo={},r.forEach(function(s){return s()})}},n}();Ze.version="3.15.1";Ze.saveStyles=function(n){return n?Ku(n).forEach(function(e){if(e&&e.style){var t=Di.indexOf(e);t>=0&&Di.splice(t,5),Di.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Le.core.getCache(e),bm())}}):Di};Ze.revert=function(n,e){return V_(!n,e)};Ze.create=function(n,e){return new Ze(n,e)};Ze.refresh=function(n){return n?jl(!0):(Ea||Ze.register())&&Do(!0)};Ze.update=function(n){return++Je.cache&&us(n===!0?2:0)};Ze.clearScrollMemory=IE;Ze.maxScroll=function(n,e){return Fr(n,e?si:_n)};Ze.getScrollFunc=function(n,e){return lo(ci(n),e?si:_n)};Ze.getById=function(n){return Lm[n]};Ze.getAll=function(){return Qe.filter(function(n){return n.vars.id!=="ScrollSmoother"})};Ze.isScrolling=function(){return!!ur};Ze.snapDirectional=G_;Ze.addEventListener=function(n,e){var t=Zo[n]||(Zo[n]=[]);~t.indexOf(e)||t.push(e)};Ze.removeEventListener=function(n,e){var t=Zo[n],i=t&&t.indexOf(e);i>=0&&t.splice(i,1)};Ze.batch=function(n,e){var t=[],i={},r=e.interval||.016,s=e.batchMax||1e9,o=function(u,c){var h=[],f=[],d=Le.delayedCall(r,function(){c(h,f),h=[],f=[]}).pause();return function(g){h.length||d.restart(!0),h.push(g.trigger),f.push(g),s<=h.length&&d.progress(1)}},a;for(a in e)i[a]=a.substr(0,2)==="on"&&qn(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return qn(s)&&(s=s(),Tn(Ze,"refresh",function(){return s=e.batchMax()})),Ku(n).forEach(function(l){var u={};for(a in i)u[a]=i[a];u.trigger=l,t.push(Ze.create(u))}),t};var ex=function(e,t,i,r){return t>r?e(r):t<0&&e(0),i>r?(r-t)/(i-t):i<0?t/(t-i):1},Xh=function n(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(nn.isTouch?" pinch-zoom":""):"none",e===Fi&&n(St,t)},Vc={auto:1,scroll:1},VR=function(e){var t=e.event,i=e.target,r=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||Le.core.getCache(s),a=Wn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==St&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Vc[(l=ir(s)).overflowY]||Vc[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==i&&!Ko(s)&&(Vc[(l=ir(s)).overflowY]||Vc[l.overflowX]),o._isScrollT=a}(o._isScroll||r==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},FE=function(e,t,i,r){return nn.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r=r&&VR,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return i&&Tn(Mt,nn.eventTypes[0],nx,!1,!0)},onDisable:function(){return En(Mt,nn.eventTypes[0],nx,!0)}})},WR=/(input|label|select|textarea)/i,tx,nx=function(e){var t=WR.test(e.target.tagName);(t||tx)&&(e._gsapAllow=!0,tx=t)},XR=function(e){Ro(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,i=t.normalizeScrollX,r=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,u=ci(e.target)||Fi,c=Le.core.globals().ScrollSmoother,h=c&&c.get(),f=Ps&&(e.content&&ci(e.content)||h&&e.content!==!1&&!h.smooth()&&h.content()),d=lo(u,_n),g=lo(u,si),x=1,_=(nn.isTouch&&je.visualViewport?je.visualViewport.scale*je.visualViewport.width:je.outerWidth)/je.innerWidth,p=0,m=qn(r)?function(){return r(a)}:function(){return r||2.8},y,S,E=FE(u,e.type,!0,s),T=function(){return S=!1},v=Dr,M=Dr,P=function(){l=Fr(u,_n),M=gu(Ps?1:0,l),i&&(v=gu(0,Fr(u,si))),y=Ho},R=function(){f._gsap.y=Zl(parseFloat(f._gsap.y)+d.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},N=function(){if(S){requestAnimationFrame(T);var B=Zl(a.deltaY/2),O=M(d.v-B);if(f&&O!==d.v+d.offset){d.offset=O-d.v;var C=Zl((parseFloat(f&&f._gsap.y)||0)-d.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+C+", 0, 1)",f._gsap.y=C+"px",d.cacheID=Je.cache,us()}return!0}d.offset&&R(),S=!0},I,H,L,V,X=function(){P(),I.isActive()&&I.vars.scrollY>l&&(d()>l?I.progress(1)&&d(l):I.resetTo("scrollY",l))};return f&&Le.set(f,{y:"+=0"}),e.ignoreCheck=function(k){return Ps&&k.type==="touchmove"&&N()||x>1.05&&k.type!=="touchstart"||a.isGesturing||k.touches&&k.touches.length>1},e.onPress=function(){S=!1;var k=x;x=Zl((je.visualViewport&&je.visualViewport.scale||1)/_),I.pause(),k!==x&&Xh(u,x>1.01?!0:i?!1:"x"),H=g(),L=d(),P(),y=Ho},e.onRelease=e.onGestureStart=function(k,B){if(d.offset&&R(),!B)V.restart(!0);else{Je.cache++;var O=m(),C,Z;i&&(C=g(),Z=C+O*.05*-k.velocityX/.227,O*=ex(g,C,Z,Fr(u,si)),I.vars.scrollX=v(Z)),C=d(),Z=C+O*.05*-k.velocityY/.227,O*=ex(d,C,Z,Fr(u,_n)),I.vars.scrollY=M(Z),I.invalidate().duration(O).play(.01),(Ps&&I.vars.scrollY>=l||C>=l-1)&&Le.to({},{onUpdate:X,duration:O})}o&&o(k)},e.onWheel=function(){I._ts&&I.pause(),Wn()-p>1e3&&(y=0,p=Wn())},e.onChange=function(k,B,O,C,Z){if(Ho!==y&&P(),B&&i&&g(v(C[2]===B?H+(k.startX-k.x):g()+B-C[1])),O){d.offset&&R();var ce=Z[2]===O,Ue=ce?L+k.startY-k.y:d()+O-Z[1],q=M(Ue);ce&&Ue!==q&&(L+=q-Ue),d(q)}(O||B)&&us()},e.onEnable=function(){Xh(u,i?!1:"x"),Ze.addEventListener("refresh",X),Tn(je,"resize",X),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=g.smooth=!1),E.enable()},e.onDisable=function(){Xh(u,!0),En(je,"resize",X),Ze.removeEventListener("refresh",X),E.kill()},e.lockAxis=e.lockAxis!==!1,a=new nn(e),a.iOS=Ps,Ps&&!d()&&d(1),Ps&&Le.ticker.add(Dr),V=a._dc,I=Le.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:i?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:OE(d,d(),function(){return I.pause()})},onUpdate:us,onComplete:V.vars.onComplete}),a};Ze.sort=function(n){if(qn(n))return Qe.sort(n);var e=je.pageYOffset||0;return Ze.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+je.innerHeight}),Qe.sort(n||function(t,i){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((i.vars.containerAnimation?1e6:i._sortY)+(i.vars.refreshPriority||0)*-1e6)})};Ze.observe=function(n){return new nn(n)};Ze.normalizeScroll=function(n){if(typeof n>"u")return ti;if(n===!0&&ti)return ti.enable();if(n===!1){ti&&ti.kill(),ti=n;return}var e=n instanceof nn?n:XR(n);return ti&&ti.target===e.target&&ti.kill(),Ko(e.target)&&(ti=e),e};Ze.core={_getVelocityProp:Am,_inputObserver:FE,_scrollers:Je,_proxies:Gr,bridge:{ss:function(){ur||Qo("scrollStart"),ur=Wn()},ref:function(){return Vn}}};wE()&&Le.registerPlugin(Ze);var ix="1.3.30";function kE(n,e,t){return Math.max(n,Math.min(e,t))}function YR(n,e,t){return(1-t)*n+t*e}function qR(n,e,t,i){return YR(n,e,1-Math.exp(-t*i))}function $R(n,e){return(n%e+e)%e}const KR=.05;var ZR=class{constructor(){Ce(this,"isRunning",!1);Ce(this,"value",0);Ce(this,"from",0);Ce(this,"to",0);Ce(this,"currentTime",0);Ce(this,"lerp");Ce(this,"duration");Ce(this,"easing");Ce(this,"onUpdate")}advance(n){var t;if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=n;const i=kE(0,this.currentTime/this.duration,1);e=i>=1;const r=e?1:this.easing(i);this.value=this.from+(this.to-this.from)*r}else this.lerp?(this.value=qR(this.value,this.to,this.lerp*60,n),Math.abs(this.to-this.value)<KR&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),(t=this.onUpdate)==null||t.call(this,this.value,e)}stop(){this.isRunning=!1}fromTo(n,e,{lerp:t,duration:i,easing:r,onStart:s,onUpdate:o}){this.from=this.value=n,this.to=e,this.lerp=t,this.duration=i,this.easing=r,this.currentTime=0,this.isRunning=!0,s==null||s(),this.onUpdate=o}};function QR(n,e){let t;return function(...i){clearTimeout(t),t=setTimeout(()=>{t=void 0,n.apply(this,i)},e)}}var jR=class{constructor(n,e,{autoResize:t=!0,debounce:i=250}={}){Ce(this,"wrapper");Ce(this,"content");Ce(this,"width",0);Ce(this,"height",0);Ce(this,"scrollHeight",0);Ce(this,"scrollWidth",0);Ce(this,"debouncedResize");Ce(this,"wrapperResizeObserver");Ce(this,"contentResizeObserver");Ce(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Ce(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Ce(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=n,this.content=e,t&&(this.debouncedResize=QR(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var n,e;(n=this.wrapperResizeObserver)==null||n.disconnect(),(e=this.contentResizeObserver)==null||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},BE=class{constructor(){Ce(this,"events",{})}emit(n,...e){var i;const t=this.events[n]||[];for(let r=0,s=t.length;r<s;r++)(i=t[r])==null||i.call(t,...e)}on(n,e){return this.events[n]?this.events[n].push(e):this.events[n]=[e],()=>{var t;this.events[n]=(t=this.events[n])==null?void 0:t.filter(i=>e!==i)}}off(n,e){var t;this.events[n]=(t=this.events[n])==null?void 0:t.filter(i=>e!==i)}destroy(){this.events={}}};const JR=100/6,Ts={passive:!1};function rx(n,e){return n===1?JR:n===2?e:1}var eC=class{constructor(n,e={wheelMultiplier:1,touchMultiplier:1}){Ce(this,"element");Ce(this,"options");Ce(this,"touchStart",{x:0,y:0});Ce(this,"lastDelta",{x:0,y:0});Ce(this,"window",{width:0,height:0});Ce(this,"emitter",new BE);Ce(this,"onTouchStart",n=>{const{clientX:e,clientY:t}=n.targetTouches?n.targetTouches[0]:n;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:n})});Ce(this,"onTouchMove",n=>{const{clientX:e,clientY:t}=n.targetTouches?n.targetTouches[0]:n,i=-(e-this.touchStart.x)*this.options.touchMultiplier,r=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:i,y:r},this.emitter.emit("scroll",{deltaX:i,deltaY:r,event:n})});Ce(this,"onTouchEnd",n=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:n})});Ce(this,"onWheel",n=>{let{deltaX:e,deltaY:t,deltaMode:i}=n;const r=rx(i,this.window.width),s=rx(i,this.window.height);e*=r,t*=s,e*=this.options.wheelMultiplier,t*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:t,event:n})});Ce(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=n,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Ts),this.element.addEventListener("touchstart",this.onTouchStart,Ts),this.element.addEventListener("touchmove",this.onTouchMove,Ts),this.element.addEventListener("touchend",this.onTouchEnd,Ts)}on(n,e){return this.emitter.on(n,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Ts),this.element.removeEventListener("touchstart",this.onTouchStart,Ts),this.element.removeEventListener("touchmove",this.onTouchMove,Ts),this.element.removeEventListener("touchend",this.onTouchEnd,Ts)}};const sx=n=>Math.min(1,1.001-2**(-10*n)),Ol=new WeakMap;var tC=class zE{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:i=e,smoothWheel:r=!0,syncTouch:s=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:u,lerp:c=.1,infinite:h=!1,orientation:f="vertical",gestureOrientation:d=f==="horizontal"?"both":"vertical",touchMultiplier:g=1,wheelMultiplier:x=1,autoResize:_=!0,prevent:p,virtualScroll:m,overscroll:y=!0,autoRaf:S=!1,anchors:E=!1,autoToggle:T=!1,allowNestedScroll:v=!1,__experimental__naiveDimensions:M=!1,naiveDimensions:P=M,stopInertiaOnNavigate:R=!1,respectReducedMotion:N=!0}={}){Ce(this,"_isScrolling",!1);Ce(this,"_isStopped",!1);Ce(this,"_isLocked",!1);Ce(this,"_isManuallyLocked",!1);Ce(this,"_preventNextNativeScrollEvent",!1);Ce(this,"_resetVelocityTimeout",null);Ce(this,"_rafId",null);Ce(this,"_isDraggingSelection",!1);Ce(this,"nestedInstances",new Set);Ce(this,"_nestedSweepFrame",0);Ce(this,"_adopter",null);Ce(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Ce(this,"isTouching");Ce(this,"isIos");Ce(this,"time",0);Ce(this,"userData",{});Ce(this,"lastVelocity",0);Ce(this,"velocity",0);Ce(this,"direction",0);Ce(this,"options");Ce(this,"targetScroll");Ce(this,"animatedScroll");Ce(this,"animate",new ZR);Ce(this,"emitter",new BE);Ce(this,"dimensions");Ce(this,"virtualScroll");Ce(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});Ce(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Ce(this,"onTransitionEnd",e=>{var t;(t=e.propertyName)!=null&&t.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});Ce(this,"onClick",e=>{const t=e.composedPath().filter(r=>r instanceof HTMLAnchorElement&&r.href).map(r=>new URL(r.href)),i=new URL(window.location.href);if(this.options.anchors){const r=t.find(s=>i.host===s.host&&i.pathname===s.pathname&&s.hash);if(r){const s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,o=decodeURIComponent(r.hash);this.scrollTo(o,s);return}}if(this.options.stopInertiaOnNavigate&&t.some(r=>i.host===r.host&&i.pathname!==r.pathname)){this.internalReset();return}});Ce(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});Ce(this,"onVirtualScroll",e=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:t,deltaY:i,event:r}=e;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:i,event:r}),r.ctrlKey||r.lenisStopPropagation)return;const s=r.type.includes("touch"),o=r.type.includes("wheel");if(s&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";const a=t===0&&i===0;if(this.options.syncTouch&&s&&r.type==="touchstart"&&a&&!this.isStopped&&!this.isLocked){this.internalReset();return}const l=this.options.gestureOrientation==="vertical"&&i===0||this.options.gestureOrientation==="horizontal"&&t===0,u=this.options.allowNestedScroll==="smooth";if(a||l&&!u)return;const c=Math.abs(t)>=Math.abs(i)?"horizontal":"vertical";if(this._adopter&&c!==(this.isHorizontal?"horizontal":"vertical"))return;let h=r.composedPath();h=h.slice(0,h.indexOf(this.rootElement));const f=this.options.prevent,d=S=>{var E,T,v,M,P;return typeof f=="function"&&(f==null?void 0:f(S))||((E=S.hasAttribute)==null?void 0:E.call(S,"data-lenis-prevent"))||c==="vertical"&&((T=S.hasAttribute)==null?void 0:T.call(S,"data-lenis-prevent-vertical"))||c==="horizontal"&&((v=S.hasAttribute)==null?void 0:v.call(S,"data-lenis-prevent-horizontal"))||s&&((M=S.hasAttribute)==null?void 0:M.call(S,"data-lenis-prevent-touch"))||o&&((P=S.hasAttribute)==null?void 0:P.call(S,"data-lenis-prevent-wheel"))},g=h.find(S=>S instanceof HTMLElement&&(d(S)||this.options.allowNestedScroll&&this.hasNestedScroll(S,{deltaX:t,deltaY:i})));if(g){u&&(o&&this.options.smoothWheel||s&&this.options.syncTouch)&&!h.slice(h.indexOf(g)).some(S=>S instanceof HTMLElement&&d(S))&&this.isNestedAdoptable(g)&&this.adoptNestedScroller(g,e);return}if(l)return;const x=this.options.syncTouch&&s||this.options.smoothWheel&&o,_=!x&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!_){r.cancelable&&r.preventDefault();return}if(!x){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let p=i;this.options.gestureOrientation==="both"?p=Math.abs(i)>Math.abs(t)?i:t:this.options.gestureOrientation==="horizontal"&&(p=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?p:i)>0||this.animatedScroll===this.limit&&(this._adopter?p:i)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();const m=s&&this.options.syncTouch,y=s&&r.type==="touchend";y&&(p=Math.sign(p)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+p,{programmatic:!1,...m?{lerp:y?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Ce(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Ce(this,"raf",e=>{const t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(const i of this.nestedInstances)i.time=t,i.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=ix,window.lenis||(window.lenis={}),window.lenis.version=ix,f==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof u!="function"?u=sx:typeof u=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:i,smoothWheel:r,syncTouch:s,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:u,lerp:c,infinite:h,gestureOrientation:d,orientation:f,touchMultiplier:g,wheelMultiplier:x,autoResize:_,prevent:p,virtualScroll:m,overscroll:y,autoRaf:S,anchors:E,autoToggle:T,allowNestedScroll:v,naiveDimensions:P,stopInertiaOnNavigate:R,respectReducedMotion:N},this.dimensions=new jR(e,t,{autoResize:_}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new eC(i,{touchMultiplier:g,wheelMultiplier:x}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Ol.set(this.rootElement,this)}static get(e){return Ol.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),Ol.get(this.rootElement)===this&&Ol.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;const i=e.targetTouches[0]??e.changedTouches[0];if(!i)return!1;const r=t.getRangeAt(0).getClientRects();if(r.length===0)return!1;const s=r[0],o=r[r.length-1],a=40,l=Math.hypot(i.clientX-s.left,i.clientY-s.top)<=a,u=Math.hypot(i.clientX-o.right,i.clientY-o.bottom)<=a;return l||u}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:i=!1,lock:r=!1,programmatic:s=!0,lerp:o=s?this.options.lerp:void 0,duration:a=s?this.options.duration:void 0,easing:l=s?this.options.easing:void 0,onStart:u,onComplete:c,force:h=!1,userData:f}={}){if(this.prefersReducedMotion&&(s?i=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!h)return;let d=e,g=t;if(typeof d=="string"&&["top","left","start","#"].includes(d))d=0;else if(typeof d=="string"&&["bottom","right","end"].includes(d))d=this.limit;else{let x=null;if(typeof d=="string"?(x=d.startsWith("#")?document.getElementById(d.slice(1)):document.querySelector(d),x||(d==="#top"?d=0:console.warn("Lenis: Target not found",d))):d instanceof Element&&(x=d),x){if(this.options.wrapper!==window){const E=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?E.left:E.top}const _=x.getBoundingClientRect(),p=getComputedStyle(x),m=this.isHorizontal?Number.parseFloat(p.scrollMarginLeft):Number.parseFloat(p.scrollMarginTop),y=getComputedStyle(this.rootElement),S=this.isHorizontal?Number.parseFloat(y.scrollPaddingLeft):Number.parseFloat(y.scrollPaddingTop);d=(this.isHorizontal?_.left:_.top)+this.animatedScroll-(Number.isNaN(m)?0:m)-(Number.isNaN(S)?0:S)}}if(typeof d=="number"){if(d+=g,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;const x=d-this.animatedScroll;x>this.limit/2?d-=this.limit:x<-this.limit/2&&(d+=this.limit)}}else d=kE(0,d,this.limit);if(d===this.targetScroll){u==null||u(this),c==null||c(this);return}if(this.userData=f??{},i){this.animatedScroll=this.targetScroll=d,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),c==null||c(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=d),typeof a=="number"&&typeof l!="function"?l=sx:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,d,{duration:a,easing:l,lerp:o,onStart:()=>{r&&(this.isLocked=!0),this.isScrolling="smooth",u==null||u(this)},onUpdate:(x,_)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=x-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=x,this.setScroll(this.scroll),s&&(this.targetScroll=x),_||this.emit(),_&&(this.internalReset(),this.emit(),c==null||c(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(Ol.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){var u;const i=getComputedStyle(e),r=["auto","overlay","scroll"].includes(i.overflowX)&&e.scrollWidth>e.clientWidth,s=["auto","overlay","scroll"].includes(i.overflowY)&&e.scrollHeight>e.clientHeight,o=r&&!s?"horizontal":"vertical",a=(u=window.lenis)==null?void 0:u.horizontal,l=new zE({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:i}){const r=Date.now();e._lenis||(e._lenis={});const s=e._lenis;let o,a,l,u,c,h,f,d,g,x;if(r-(s.time??0)>2e3){s.time=Date.now();const v=window.getComputedStyle(e);if(s.computedStyle=v,o=["auto","overlay","scroll"].includes(v.overflowX),a=["auto","overlay","scroll"].includes(v.overflowY),c=["auto"].includes(v.overscrollBehaviorX),h=["auto"].includes(v.overscrollBehaviorY),s.hasOverflowX=o,s.hasOverflowY=a,!(o||a))return!1;f=e.scrollWidth,d=e.scrollHeight,g=e.clientWidth,x=e.clientHeight,l=f>g,u=d>x,s.isScrollableX=l,s.isScrollableY=u,s.scrollWidth=f,s.scrollHeight=d,s.clientWidth=g,s.clientHeight=x,s.hasOverscrollBehaviorX=c,s.hasOverscrollBehaviorY=h}else l=s.isScrollableX,u=s.isScrollableY,o=s.hasOverflowX,a=s.hasOverflowY,f=s.scrollWidth,d=s.scrollHeight,g=s.clientWidth,x=s.clientHeight,c=s.hasOverscrollBehaviorX,h=s.hasOverscrollBehaviorY;if(!(o&&l||a&&u))return!1;const _=Math.abs(t)>=Math.abs(i)?"horizontal":"vertical";let p,m,y,S,E,T;if(_==="horizontal")p=Math.round(e.scrollLeft),m=f-g,y=t,S=o,E=l,T=c;else if(_==="vertical")p=Math.round(e.scrollTop),m=d-x,y=i,S=a,E=u,T=h;else return!1;return!T&&(p>=m||p<=0)?!0:(y>0?p<m:p>0)&&S&&E}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?$R(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const W_="187",nC=0,ox=1,iC=2,If=1,rC=2,Jl=3,jo=0,Ei=1,is=2,Go=0,Mu=1,Im=2,ax=3,lx=4,sC=5,wa=100,oC=101,aC=102,lC=103,uC=104,cC=200,fC=201,dC=202,hC=203,HE=204,GE=205,pC=206,mC=207,gC=208,_C=209,vC=210,xC=211,SC=212,yC=213,MC=214,Um=0,Om=1,Fm=2,Qu=3,km=4,Bm=5,zm=6,Hm=7,VE=0,EC=1,TC=2,cs=0,WE=1,XE=2,YE=3,qE=4,$E=5,KE=6,ZE=7,QE=300,pl=301,ju=302,Yh=303,qh=304,Gm=1e3,as=1001,Vm=1002,Dn=1003,wC=1004,Wc=1005,mi=1006,$h=1007,Vs=1008,rr=1009,jE=1010,JE=1011,Ju=1012,X_=1013,Wr=1014,kr=1015,Ti=1016,Y_=1017,q_=1018,ml=1020,eT=35902,tT=35899,nT=1021,iT=1022,Br=1023,uo=1026,Ws=1027,rT=1028,$_=1029,Jo=1030,K_=1031,Z_=1033,Uf=33776,Of=33777,Ff=33778,kf=33779,Wm=35840,Xm=35841,Ym=35842,qm=35843,$m=36196,Km=37492,Zm=37496,Qm=37488,jm=37489,wd=37490,Jm=37491,eg=37808,tg=37809,ng=37810,ig=37811,rg=37812,sg=37813,og=37814,ag=37815,lg=37816,ug=37817,cg=37818,fg=37819,dg=37820,hg=37821,pg=36492,mg=36494,gg=36495,_g=36283,vg=36284,Ad=36285,xg=36286,AC=3200,ux=0,RC=1,Us="",Oi="srgb",Rd="srgb-linear",Cd="linear",Et="srgb",Kh=7680,CC=519,bC=512,PC=513,LC=514,sT=515,DC=516,NC=517,oT=518,aT=519,IC=35044,cx="300 es",Er=2e3,bd=2001;function UC(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Pd(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function OC(){const n=Pd("canvas");return n.style.display="block",n}const fx={};function dx(...n){const e="THREE."+n.shift();console.log(e,...n)}function lT(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=lT(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function gt(...n){n=lT(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Bf(...n){const e=n.join(" ");e in fx||(fx[e]=!0,Ge(...n))}function FC(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const kC={[Um]:Um,[Fm]:zm,[km]:km,[Qu]:Bm,[Om]:Om,[zm]:Fm,[Hm]:Hm,[Bm]:Qu};class ra{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zh=Math.PI/180,Sg=180/Math.PI;function ac(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function BC(n,e){return(n%e+e)%e}function Qh(n,e,t){return(1-t)*n+t*e}function zC(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Q_(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function HC(n,e){if(e.constructor===Float32Array)return n;const t=Q_(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function GC(n,e){if(e.constructor===Float32Array)return n;const t=Q_(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const a0=class a0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};a0.prototype.isVector2=!0;let $e=a0;class Ml{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],h=i[r+3],f=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(h!==x||l!==f||u!==d||c!==g){let _=l*f+u*d+c*g+h*x;_<0&&(f=-f,d=-d,g=-g,x=-x,_=-_);let p=1-a;if(_<.9995){const m=Math.acos(_),y=Math.sin(m);p=Math.sin(p*m)/y,a=Math.sin(a*m)/y,l=l*p+f*a,u=u*p+d*a,c=c*p+g*a,h=h*p+x*a}else{l=l*p+f*a,u=u*p+d*a,c=c*p+g*a,h=h*p+x*a;const m=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=m,u*=m,c*=m,h*=m}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+c*h+l*d-u*f,e[t+1]=l*g+c*f+u*h-a*d,e[t+2]=u*g+c*d+a*f-l*h,e[t+3]=c*g-a*h-l*f-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),h=a(s/2),f=l(i/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*c*h+u*d*g,this._y=u*d*h-f*c*g,this._z=u*c*g+f*d*h,this._w=u*c*h-f*d*g;break;case"YXZ":this._x=f*c*h+u*d*g,this._y=u*d*h-f*c*g,this._z=u*c*g-f*d*h,this._w=u*c*h+f*d*g;break;case"ZXY":this._x=f*c*h-u*d*g,this._y=u*d*h+f*c*g,this._z=u*c*g+f*d*h,this._w=u*c*h-f*d*g;break;case"ZYX":this._x=f*c*h-u*d*g,this._y=u*d*h+f*c*g,this._z=u*c*g-f*d*h,this._w=u*c*h+f*d*g;break;case"YZX":this._x=f*c*h+u*d*g,this._y=u*d*h+f*c*g,this._z=u*c*g-f*d*h,this._w=u*c*h-f*d*g;break;case"XZY":this._x=f*c*h-u*d*g,this._y=u*d*h-f*c*g,this._z=u*c*g+f*d*h,this._w=u*c*h+f*d*g;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],h=t[10],f=i+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-l)*d,this._y=(s-u)*d,this._z=(o-r)*d}else if(i>a&&i>h){const d=2*Math.sqrt(1+i-a-h);this._w=(c-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+u)/d}else if(a>h){const d=2*Math.sqrt(1+a-i-h);this._w=(s-u)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+c)/d}else{const d=2*Math.sqrt(1+h-i-a);this._w=(o-r)/d,this._x=(s+u)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const l0=class l0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hx.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hx.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*u+o*h-a*c,this.y=i+l*c+a*u-s*h,this.z=r+l*h+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return jh.copy(this).projectOnVector(e),this.sub(jh)}reflect(e){return this.sub(jh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};l0.prototype.isVector3=!0;let $=l0;const jh=new $,hx=new Ml,u0=class u0{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],h=i[7],f=i[2],d=i[5],g=i[8],x=r[0],_=r[3],p=r[6],m=r[1],y=r[4],S=r[7],E=r[2],T=r[5],v=r[8];return s[0]=o*x+a*m+l*E,s[3]=o*_+a*y+l*T,s[6]=o*p+a*S+l*v,s[1]=u*x+c*m+h*E,s[4]=u*_+c*y+h*T,s[7]=u*p+c*S+h*v,s[2]=f*x+d*m+g*E,s[5]=f*_+d*y+g*T,s[8]=f*p+d*S+g*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=c*o-a*u,f=a*l-c*s,d=u*s-o*l,g=t*h+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=h*x,e[1]=(r*u-c*i)*x,e[2]=(a*i-r*o)*x,e[3]=f*x,e[4]=(c*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(i*l-u*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return Bf("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jh.makeScale(e,t)),this}rotate(e){return Bf("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jh.makeRotation(-e)),this}translate(e,t){return Bf("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};u0.prototype.isMatrix3=!0;let Xe=u0;const Jh=new Xe,px=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mx=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function VC(){const n={enabled:!0,workingColorSpace:Rd,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Et&&(r.r=fs(r.r),r.g=fs(r.g),r.b=fs(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(r.r=el(r.r),r.g=el(r.g),r.b=el(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Us?Cd:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Rd]:{primaries:e,whitePoint:i,transfer:Cd,toXYZ:px,fromXYZ:mx,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Oi},outputColorSpaceConfig:{drawingBufferColorSpace:Oi}},[Oi]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:px,fromXYZ:mx,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Oi}}}),n}const ot=VC();function fs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function el(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let fa;class WC{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{fa===void 0&&(fa=Pd("canvas")),fa.width=e.width,fa.height=e.height;const r=fa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=fa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Pd("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=fs(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(fs(t[i]/255)*255):t[i]=fs(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let XC=0;class j_{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:XC++}),this.uuid=ac(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ep(r[o].image)):s.push(ep(r[o]))}else s=ep(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function ep(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?WC.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}let YC=0;const tp=new $;class Kn extends ra{constructor(e=Kn.DEFAULT_IMAGE,t=Kn.DEFAULT_MAPPING,i=as,r=as,s=mi,o=Vs,a=Br,l=rr,u=Kn.DEFAULT_ANISOTROPY,c=Us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:YC++}),this.uuid=ac(),this.name="",this.source=new j_(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tp).x}get height(){return this.source.getSize(tp).y}get depth(){return this.source.getSize(tp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==QE)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gm:e.x=e.x-Math.floor(e.x);break;case as:e.x=e.x<0?0:1;break;case Vm:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gm:e.y=e.y-Math.floor(e.y);break;case as:e.y=e.y<0?0:1;break;case Vm:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=QE;Kn.DEFAULT_ANISOTROPY=1;const c0=class c0{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],_=l[6],p=l[10];if(Math.abs(c-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-_)<.01){if(Math.abs(c+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+_)<.1&&Math.abs(u+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(u+1)/2,S=(d+1)/2,E=(p+1)/2,T=(c+f)/4,v=(h+x)/4,M=(g+_)/4;return y>S&&y>E?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=T/i,s=v/i):S>E?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=T/r,s=M/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=v/s,r=M/s),this.set(i,r,s,t),this}let m=Math.sqrt((_-g)*(_-g)+(h-x)*(h-x)+(f-c)*(f-c));return Math.abs(m)<.001&&(m=1),this.x=(_-g)/m,this.y=(h-x)/m,this.z=(f-c)/m,this.w=Math.acos((u+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};c0.prototype.isVector4=!0;let Zt=c0;class qC extends ra{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Kn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:mi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new j_(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wi extends qC{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class uT extends Kn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $C extends Kn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Id=class Id{constructor(e,t,i,r,s,o,a,l,u,c,h,f,d,g,x,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,h,f,d,g,x,_)}set(e,t,i,r,s,o,a,l,u,c,h,f,d,g,x,_){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=u,p[6]=c,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Id().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/da.setFromMatrixColumn(e,0).length(),s=1/da.setFromMatrixColumn(e,1).length(),o=1/da.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*c,d=o*h,g=a*c,x=a*h;t[0]=l*c,t[4]=-l*h,t[8]=u,t[1]=d+g*u,t[5]=f-x*u,t[9]=-a*l,t[2]=x-f*u,t[6]=g+d*u,t[10]=o*l}else if(e.order==="YXZ"){const f=l*c,d=l*h,g=u*c,x=u*h;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*u,t[1]=o*h,t[5]=o*c,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*c,d=l*h,g=u*c,x=u*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*c,t[9]=x-f*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*c,d=o*h,g=a*c,x=a*h;t[0]=l*c,t[4]=g*u-d,t[8]=f*u+x,t[1]=l*h,t[5]=x*u+f,t[9]=d*u-g,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,d=o*u,g=a*l,x=a*u;t[0]=l*c,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){const f=o*l,d=o*u,g=a*l,x=a*u;t[0]=l*c,t[4]=-h,t[8]=u*c,t[1]=f*h+x,t[5]=o*c,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*c,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(KC,e,ZC)}lookAt(e,t,i){const r=this.elements;return Pi.subVectors(e,t),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),ws.crossVectors(i,Pi),ws.lengthSq()===0&&(Math.abs(i.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),ws.crossVectors(i,Pi)),ws.normalize(),Xc.crossVectors(Pi,ws),r[0]=ws.x,r[4]=Xc.x,r[8]=Pi.x,r[1]=ws.y,r[5]=Xc.y,r[9]=Pi.y,r[2]=ws.z,r[6]=Xc.z,r[10]=Pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],h=i[5],f=i[9],d=i[13],g=i[2],x=i[6],_=i[10],p=i[14],m=i[3],y=i[7],S=i[11],E=i[15],T=r[0],v=r[4],M=r[8],P=r[12],R=r[1],N=r[5],I=r[9],H=r[13],L=r[2],V=r[6],X=r[10],k=r[14],B=r[3],O=r[7],C=r[11],Z=r[15];return s[0]=o*T+a*R+l*L+u*B,s[4]=o*v+a*N+l*V+u*O,s[8]=o*M+a*I+l*X+u*C,s[12]=o*P+a*H+l*k+u*Z,s[1]=c*T+h*R+f*L+d*B,s[5]=c*v+h*N+f*V+d*O,s[9]=c*M+h*I+f*X+d*C,s[13]=c*P+h*H+f*k+d*Z,s[2]=g*T+x*R+_*L+p*B,s[6]=g*v+x*N+_*V+p*O,s[10]=g*M+x*I+_*X+p*C,s[14]=g*P+x*H+_*k+p*Z,s[3]=m*T+y*R+S*L+E*B,s[7]=m*v+y*N+S*V+E*O,s[11]=m*M+y*I+S*X+E*C,s[15]=m*P+y*H+S*k+E*Z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],_=e[11],p=e[15],m=l*d-u*f,y=a*d-u*h,S=a*f-l*h,E=o*d-u*c,T=o*f-l*c,v=o*h-a*c;return t*(x*m-_*y+p*S)-i*(g*m-_*E+p*T)+r*(g*y-x*E+p*v)-s*(g*S-x*T+_*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],_=e[14],p=e[15],m=t*a-i*o,y=t*l-r*o,S=t*u-s*o,E=i*l-r*a,T=i*u-s*a,v=r*u-s*l,M=c*x-h*g,P=c*_-f*g,R=c*p-d*g,N=h*_-f*x,I=h*p-d*x,H=f*p-d*_,L=m*H-y*I+S*N+E*R-T*P+v*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/L;return e[0]=(a*H-l*I+u*N)*V,e[1]=(r*I-i*H-s*N)*V,e[2]=(x*v-_*T+p*E)*V,e[3]=(f*T-h*v-d*E)*V,e[4]=(l*R-o*H-u*P)*V,e[5]=(t*H-r*R+s*P)*V,e[6]=(_*S-g*v-p*y)*V,e[7]=(c*v-f*S+d*y)*V,e[8]=(o*I-a*R+u*M)*V,e[9]=(i*R-t*I-s*M)*V,e[10]=(g*T-x*S+p*m)*V,e[11]=(h*S-c*T-d*m)*V,e[12]=(a*P-o*N-l*M)*V,e[13]=(t*N-i*P+r*M)*V,e[14]=(x*y-g*E-_*m)*V,e[15]=(c*E-h*y+f*m)*V,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,h=a+a,f=s*u,d=s*c,g=s*h,x=o*c,_=o*h,p=a*h,m=l*u,y=l*c,S=l*h,E=i.x,T=i.y,v=i.z;return r[0]=(1-(x+p))*E,r[1]=(d+S)*E,r[2]=(g-y)*E,r[3]=0,r[4]=(d-S)*T,r[5]=(1-(f+p))*T,r[6]=(_+m)*T,r[7]=0,r[8]=(g+y)*v,r[9]=(_-m)*v,r[10]=(1-(f+x))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=da.set(r[0],r[1],r[2]).length();const a=da.set(r[4],r[5],r[6]).length(),l=da.set(r[8],r[9],r[10]).length();s<0&&(o=-o),pr.copy(this);const u=1/o,c=1/a,h=1/l;return pr.elements[0]*=u,pr.elements[1]*=u,pr.elements[2]*=u,pr.elements[4]*=c,pr.elements[5]*=c,pr.elements[6]*=c,pr.elements[8]*=h,pr.elements[9]*=h,pr.elements[10]*=h,t.setFromRotationMatrix(pr),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Er,l=!1){const u=this.elements,c=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r);let g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===Er)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===bd)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=h,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Er,l=!1){const u=this.elements,c=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),d=-(i+r)/(i-r);let g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===Er)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===bd)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=h,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=g,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Id.prototype.isMatrix4=!0;let jt=Id;const da=new $,pr=new jt,KC=new $(0,0,0),ZC=new $(1,1,1),ws=new $,Xc=new $,Pi=new $,gx=new jt,_x=new Ml;class ea{constructor(e=0,t=0,i=0,r=ea.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-at(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,d),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gx,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _x.setFromEuler(this),this.setFromQuaternion(_x,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ea.DEFAULT_ORDER="XYZ";class J_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let QC=0;const vx=new $,ha=new Ml,Yr=new jt,Yc=new $,Fl=new $,jC=new $,JC=new Ml,xx=new $(1,0,0),Sx=new $(0,1,0),yx=new $(0,0,1),Mx={type:"added"},eb={type:"removed"},pa={type:"childadded",child:null},np={type:"childremoved",child:null};class Xi extends ra{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:QC++}),this.uuid=ac(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xi.DEFAULT_UP.clone();const e=new $,t=new ea,i=new Ml,r=new $(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new jt},normalMatrix:{value:new Xe}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=Xi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new J_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ha.setFromAxisAngle(e,t),this.quaternion.multiply(ha),this}rotateOnWorldAxis(e,t){return ha.setFromAxisAngle(e,t),this.quaternion.premultiply(ha),this}rotateX(e){return this.rotateOnAxis(xx,e)}rotateY(e){return this.rotateOnAxis(Sx,e)}rotateZ(e){return this.rotateOnAxis(yx,e)}translateOnAxis(e,t){return vx.copy(e).applyQuaternion(this.quaternion),this.position.add(vx.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xx,e)}translateY(e){return this.translateOnAxis(Sx,e)}translateZ(e){return this.translateOnAxis(yx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Yc.copy(e):Yc.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Fl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yr.lookAt(Fl,Yc,this.up):Yr.lookAt(Yc,Fl,this.up),this.quaternion.setFromRotationMatrix(Yr),r&&(Yr.extractRotation(r.matrixWorld),ha.setFromRotationMatrix(Yr),this.quaternion.premultiply(ha.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mx),pa.child=e,this.dispatchEvent(pa),pa.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eb),np.child=e,this.dispatchEvent(np),np.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mx),pa.child=e,this.dispatchEvent(pa),pa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fl,e,jC),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fl,JC,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Xi.DEFAULT_UP=new $(0,1,0);Xi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class eu extends Xi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tb={type:"move"};class ip{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new eu,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new eu,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new eu,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const x of e.hand.values()){const _=t.getJointPose(x,i),p=this._getHandJoint(u,x);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}const c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=c.position.distanceTo(h.position),d=.02,g=.005;u.inputState.pinching&&f>d+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=d-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tb)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new eu;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const cT={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},qc={h:0,s:0,l:0};function rp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ut{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){if(e=BC(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=rp(o,s,e+1/3),this.g=rp(o,s,e),this.b=rp(o,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=Oi){function i(s){s!==void 0&&parseFloat(s)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Oi){const i=cT[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=el(e.r),this.g=el(e.g),this.b=el(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Oi){return ot.workingToColorSpace(Gn.copy(this),e),Math.round(at(Gn.r*255,0,255))*65536+Math.round(at(Gn.g*255,0,255))*256+Math.round(at(Gn.b*255,0,255))}getHexString(e=Oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Gn.copy(this),t);const i=Gn.r,r=Gn.g,s=Gn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=c<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=Oi){ot.workingToColorSpace(Gn.copy(this),e);const t=Gn.r,i=Gn.g,r=Gn.b;return e!==Oi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(As),this.setHSL(As.h+e,As.s+t,As.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(As),e.getHSL(qc);const i=Qh(As.h,qc.h,t),r=Qh(As.s,qc.s,t),s=Qh(As.l,qc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new ut;ut.NAMES=cT;class nb extends Xi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ea,this.environmentIntensity=1,this.environmentRotation=new ea,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const mr=new $,qr=new $,sp=new $,$r=new $,ma=new $,ga=new $,Ex=new $,op=new $,ap=new $,lp=new $,up=new Zt,cp=new Zt,fp=new Zt;class Mr{constructor(e=new $,t=new $,i=new $){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),mr.subVectors(e,t),r.cross(mr);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){mr.subVectors(r,t),qr.subVectors(i,t),sp.subVectors(e,t);const o=mr.dot(mr),a=mr.dot(qr),l=mr.dot(sp),u=qr.dot(qr),c=qr.dot(sp),h=o*u-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(u*l-a*c)*f,g=(o*c-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,$r)===null?!1:$r.x>=0&&$r.y>=0&&$r.x+$r.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,$r)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$r.x),l.addScaledVector(o,$r.y),l.addScaledVector(a,$r.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return up.setScalar(0),cp.setScalar(0),fp.setScalar(0),up.fromBufferAttribute(e,t),cp.fromBufferAttribute(e,i),fp.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(up,s.x),o.addScaledVector(cp,s.y),o.addScaledVector(fp,s.z),o}static isFrontFacing(e,t,i,r){return mr.subVectors(i,t),qr.subVectors(e,t),mr.cross(qr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mr.subVectors(this.c,this.b),qr.subVectors(this.a,this.b),mr.cross(qr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Mr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Mr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Mr.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Mr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Mr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;ma.subVectors(r,i),ga.subVectors(s,i),op.subVectors(e,i);const l=ma.dot(op),u=ga.dot(op);if(l<=0&&u<=0)return t.copy(i);ap.subVectors(e,r);const c=ma.dot(ap),h=ga.dot(ap);if(c>=0&&h<=c)return t.copy(r);const f=l*h-c*u;if(f<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(ma,o);lp.subVectors(e,s);const d=ma.dot(lp),g=ga.dot(lp);if(g>=0&&d<=g)return t.copy(s);const x=d*u-l*g;if(x<=0&&u>=0&&g<=0)return a=u/(u-g),t.copy(i).addScaledVector(ga,a);const _=c*g-d*h;if(_<=0&&h-c>=0&&d-g>=0)return Ex.subVectors(s,r),a=(h-c)/(h-c+(d-g)),t.copy(r).addScaledVector(Ex,a);const p=1/(_+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(ma,o).addScaledVector(ga,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class lc{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=gr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gr):gr.fromBufferAttribute(s,o),gr.applyMatrix4(e.matrixWorld),this.expandByPoint(gr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$c.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$c.copy(i.boundingBox)),$c.applyMatrix4(e.matrixWorld),this.union($c)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gr),gr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kl),Kc.subVectors(this.max,kl),_a.subVectors(e.a,kl),va.subVectors(e.b,kl),xa.subVectors(e.c,kl),Rs.subVectors(va,_a),Cs.subVectors(xa,va),xo.subVectors(_a,xa);let t=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-xo.z,xo.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,xo.z,0,-xo.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-xo.y,xo.x,0];return!dp(t,_a,va,xa,Kc)||(t=[1,0,0,0,1,0,0,0,1],!dp(t,_a,va,xa,Kc))?!1:(Zc.crossVectors(Rs,Cs),t=[Zc.x,Zc.y,Zc.z],dp(t,_a,va,xa,Kc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Kr=[new $,new $,new $,new $,new $,new $,new $,new $],gr=new $,$c=new lc,_a=new $,va=new $,xa=new $,Rs=new $,Cs=new $,xo=new $,kl=new $,Kc=new $,Zc=new $,So=new $;function dp(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){So.fromArray(n,s);const a=r.x*Math.abs(So.x)+r.y*Math.abs(So.y)+r.z*Math.abs(So.z),l=e.dot(So),u=t.dot(So),c=i.dot(So);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const ln=new $,Qc=new $e;let ib=0;class Vo extends ra{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ib++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=IC,this.updateRanges=[],this.gpuType=kr,this.version=0,this._normalizationScale=e!==void 0?Q_(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qc.fromBufferAttribute(this,t),Qc.applyMatrix3(e),this.setXY(t,Qc.x,Qc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):HC(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):GC(e,this.array)}}class fT extends Vo{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class dT extends Vo{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ai extends Vo{constructor(e,t,i){super(new Float32Array(e),t,i)}}const rb=new lc,Bl=new $,hp=new $;class e0{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):rb.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bl.subVectors(e,this.center);const t=Bl.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Bl,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bl.copy(e.center).add(hp)),this.expandByPoint(Bl.copy(e.center).sub(hp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let sb=0;const ji=new jt,pp=new Xi,Sa=new $,Li=new lc,zl=new lc,Mn=new $;class Ss extends ra{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sb++}),this.uuid=ac(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(UC(e)?dT:fT)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Xe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ji.makeRotationFromQuaternion(e),this.applyMatrix4(ji),this}rotateX(e){return ji.makeRotationX(e),this.applyMatrix4(ji),this}rotateY(e){return ji.makeRotationY(e),this.applyMatrix4(ji),this}rotateZ(e){return ji.makeRotationZ(e),this.applyMatrix4(ji),this}translate(e,t,i){return ji.makeTranslation(e,t,i),this.applyMatrix4(ji),this}scale(e,t,i){return ji.makeScale(e,t,i),this.applyMatrix4(ji),this}lookAt(e){return pp.lookAt(e),pp.updateMatrix(),this.applyMatrix4(pp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sa).negate(),this.translate(Sa.x,Sa.y,Sa.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ai(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Li.setFromBufferAttribute(s),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,Li.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,Li.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(Li.min),this.boundingBox.expandByPoint(Li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new e0);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const i=this.boundingSphere.center;if(Li.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];zl.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(Li.min,zl.min),Li.expandByPoint(Mn),Mn.addVectors(Li.max,zl.max),Li.expandByPoint(Mn)):(Li.expandByPoint(zl.min),Li.expandByPoint(zl.max))}Li.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Mn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Mn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)Mn.fromBufferAttribute(a,u),l&&(Sa.fromBufferAttribute(e,u),Mn.add(Sa)),r=Math.max(r,i.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Vo(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new $,l[P]=new $;const c=new $,h=new $,f=new $,d=new $e,g=new $e,x=new $e,_=new $,p=new $;function m(P,R,N){u[P]=u[R]=u[N]=1,c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,N),d.fromBufferAttribute(s,P),g.fromBufferAttribute(s,R),x.fromBufferAttribute(s,N),h.sub(c),f.sub(c),g.sub(d),x.sub(d);const I=1/(g.x*x.y-x.x*g.y);isFinite(I)&&(_.copy(h).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(I),p.copy(f).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(I),a[P].add(_),a[R].add(_),a[N].add(_),l[P].add(p),l[R].add(p),l[N].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,R=y.length;P<R;++P){const N=y[P],I=N.start,H=N.count;for(let L=I,V=I+H;L<V;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const S=new $,E=new $,T=new $,v=new $;function M(P){T.fromBufferAttribute(r,P),v.copy(T);const R=a[P];S.copy(R),S.sub(T.multiplyScalar(T.dot(R))).normalize(),E.crossVectors(v,R);const I=E.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,I)}for(let P=0,R=i.count;P<R;++P)u[P]&&M(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Vo(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const r=new $,s=new $,o=new $,a=new $,l=new $,u=new $,c=new $,h=new $;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),x=e.getX(f+1),_=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,_),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,_),a.add(c),l.add(c),u.add(c),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(_,u.x,u.y,u.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),c.subVectors(o,s),h.subVectors(r,s),c.cross(h),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,h=a.normalized,f=new u.constructor(l.length*c);let d=0,g=0;for(let x=0,_=l.length;x<_;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*c;for(let p=0;p<c;p++)f[g++]=u[d++]}return new Vo(f,c,h)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ss,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,h=u.length;c<h;c++){const f=u[c],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let h=0,f=u.length;h<f;h++){const d=u[h];c.push(d.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],h=s[u];for(let f=0,d=h.length;f<d;f++)c.push(h[f].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const mp=new $,ob=new $,ab=new Xe;class ts{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=mp.subVectors(i,t).cross(ob.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(mp),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||ab.getNormalMatrix(e),r=this.coplanarPoint(mp).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let lb=0;class th extends ra{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lb++}),this.uuid=ac(),this.name="",this.type="Material",this.blending=Mu,this.side=jo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=HE,this.blendDst=GE,this.blendEquation=wa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=Qu,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=CC,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kh,this.stencilZFail=Kh,this.stencilZPass=Kh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ut().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ts().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new $e().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Zr=new $,gp=new $,jc=new $,Jc=new $;class hT{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zr.copy(this.origin).addScaledVector(this.direction,t),Zr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){gp.copy(e).add(t).multiplyScalar(.5),jc.copy(t).sub(e).normalize(),Jc.copy(this.origin).sub(gp);const s=e.distanceTo(t)*.5,o=-this.direction.dot(jc),a=Jc.dot(this.direction),l=-Jc.dot(jc),u=Jc.lengthSq(),c=Math.abs(1-o*o);let h,f,d,g;if(c>0)if(h=o*l-a,f=o*a-l,g=s*c,h>=0)if(f>=-g)if(f<=g){const x=1/c;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+u}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+u;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+u;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+u):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+u):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+u);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(gp).addScaledVector(jc,f),d}intersectSphere(e,t){if(e.radius<0)return null;Zr.subVectors(e.center,this.origin);const i=Zr.dot(this.direction),r=Zr.dot(Zr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),c>=0?(s=(e.min.y-f.y)*c,o=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,o=(e.min.y-f.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Zr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,g=t.x-o.x,x=t.y-o.y,_=t.z-o.z,p=i.x-o.x,m=i.y-o.y,y=i.z-o.z,S=Math.abs(l),E=Math.abs(u),T=Math.abs(c);let v,M,P,R,N,I,H,L,V,X,k,B;if(S>=E&&S>=T?(P=l,I=h,V=g,B=p,l>=0?(v=u,M=c,R=f,N=d,H=x,L=_,X=m,k=y):(v=c,M=u,R=d,N=f,H=_,L=x,X=y,k=m)):E>=T?(P=u,I=f,V=x,B=m,u>=0?(v=c,M=l,R=d,N=h,H=_,L=g,X=y,k=p):(v=l,M=c,R=h,N=d,H=g,L=_,X=p,k=y)):(P=c,I=d,V=_,B=y,c>=0?(v=l,M=u,R=h,N=f,H=g,L=x,X=p,k=m):(v=u,M=l,R=f,N=h,H=x,L=g,X=m,k=p)),P===0)return null;const O=v/P,C=M/P,Z=1/P,ce=R-O*I,Ue=N-C*I,q=H-O*V,ue=L-C*V,Se=X-O*B,Te=k-C*B,ve=Se*ue-Te*q,ke=ce*Te-Ue*Se,yt=q*Ue-ue*ce;if(r){if(ve<0||ke<0||yt<0)return null}else if((ve<0||ke<0||yt<0)&&(ve>0||ke>0||yt>0))return null;const be=ve+ke+yt;if(be===0)return null;const We=Z*(ve*I+ke*V+yt*B);return(be>0?We<0:We>0)?null:this.at(We/be,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class t0 extends th{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ea,this.combine=VE,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Tx=new jt,yo=new hT,ef=new e0,wx=new $,tf=new $,nf=new $,rf=new $,_p=new $,sf=new $,Ax=new $,of=new $;class vs extends Xi{constructor(e=new Ss,t=new t0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){sf.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],h=s[l];c!==0&&(_p.fromBufferAttribute(h,e),o?sf.addScaledVector(_p,c):sf.addScaledVector(_p.sub(t),c))}t.add(sf)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ef.copy(i.boundingSphere),ef.applyMatrix4(s),yo.copy(e.ray).recast(e.near),!(ef.containsPoint(yo.origin)===!1&&(yo.intersectSphere(ef,wx)===null||yo.origin.distanceToSquared(wx)>(e.far-e.near)**2))&&(Tx.copy(s).invert(),yo.copy(e.ray).applyMatrix4(Tx),!(i.boundingBox!==null&&yo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,yo)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const _=f[g],p=o[_.materialIndex],m=Math.max(_.start,d.start),y=Math.min(a.count,Math.min(_.start+_.count,d.start+d.count));for(let S=m,E=y;S<E;S+=3){const T=a.getX(S),v=a.getX(S+1),M=a.getX(S+2);r=af(this,p,e,i,u,c,h,T,v,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let _=g,p=x;_<p;_+=3){const m=a.getX(_),y=a.getX(_+1),S=a.getX(_+2);r=af(this,o,e,i,u,c,h,m,y,S),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){const _=f[g],p=o[_.materialIndex],m=Math.max(_.start,d.start),y=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let S=m,E=y;S<E;S+=3){const T=S,v=S+1,M=S+2;r=af(this,p,e,i,u,c,h,T,v,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let _=g,p=x;_<p;_+=3){const m=_,y=_+1,S=_+2;r=af(this,o,e,i,u,c,h,m,y,S),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}}function ub(n,e,t,i,r,s,o,a){let l;if(e.side===Ei?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===jo,a),l===null)return null;of.copy(a),of.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(of);return u<t.near||u>t.far?null:{distance:u,point:of.clone(),object:n}}function af(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,tf),n.getVertexPosition(l,nf),n.getVertexPosition(u,rf);const c=ub(n,e,t,i,tf,nf,rf,Ax);if(c){const h=new $;Mr.getBarycoord(Ax,tf,nf,rf,h),r&&(c.uv=Mr.getInterpolatedAttribute(r,a,l,u,h,new $e)),s&&(c.uv1=Mr.getInterpolatedAttribute(s,a,l,u,h,new $e)),o&&(c.normal=Mr.getInterpolatedAttribute(o,a,l,u,h,new $),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const f={a,b:l,c:u,normal:new $,materialIndex:0};Mr.getNormal(tf,nf,rf,f.normal),c.face=f,c.barycoord=h}return c}class cb extends Kn{constructor(e=null,t=1,i=1,r,s,o,a,l,u=Dn,c=Dn,h,f){super(null,o,a,l,u,c,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Mo=new e0,fb=new $e(.5,.5),lf=new $;class Ld{constructor(e=new ts,t=new ts,i=new ts,r=new ts,s=new ts,o=new ts){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Er,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],h=s[5],f=s[6],d=s[7],g=s[8],x=s[9],_=s[10],p=s[11],m=s[12],y=s[13],S=s[14],E=s[15];if(r[0].setComponents(u-o,d-c,p-g,E-m).normalize(),r[1].setComponents(u+o,d+c,p+g,E+m).normalize(),r[2].setComponents(u+a,d+h,p+x,E+y).normalize(),r[3].setComponents(u-a,d-h,p-x,E-y).normalize(),i)r[4].setComponents(l,f,_,S).normalize(),r[5].setComponents(u-l,d-f,p-_,E-S).normalize();else if(r[4].setComponents(u-l,d-f,p-_,E-S).normalize(),t===Er)r[5].setComponents(u+l,d+f,p+_,E+S).normalize();else if(t===bd)r[5].setComponents(l,f,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mo)}intersectsSprite(e){Mo.center.set(0,0,0);const t=fb.distanceTo(e.center);return Mo.radius=.7071067811865476+t,Mo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mo)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(lf.x=r.normal.x>0?e.max.x:e.min.x,lf.y=r.normal.y>0?e.max.y:e.min.y,lf.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(lf)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Rx=new jt;class n0{constructor(){this.coordinateSystem=Er,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Rx.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ld),i[r].setFromProjectionMatrix(Rx,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ld),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n0().copy(this)}}class pT extends Kn{constructor(e=[],t=pl,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class db extends Kn{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class gl extends Kn{constructor(e,t,i=Wr,r,s,o,a=Dn,l=Dn,u,c=uo,h=1){if(c!==uo&&c!==Ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new j_(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class mT extends gl{constructor(e,t=Wr,i=pl,r,s,o=Dn,a=Dn,l,u=uo){const c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class gT extends Kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class uc extends Ss{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ai(u,3)),this.setAttribute("normal",new Ai(c,3)),this.setAttribute("uv",new Ai(h,2));function g(x,_,p,m,y,S,E,T,v,M,P){const R=S/v,N=E/M,I=S/2,H=E/2,L=T/2,V=v+1,X=M+1;let k=0,B=0;const O=new $;for(let C=0;C<X;C++){const Z=C*N-H;for(let ce=0;ce<V;ce++){const Ue=ce*R-I;O[x]=Ue*m,O[_]=Z*y,O[p]=L,u.push(O.x,O.y,O.z),O[x]=0,O[_]=0,O[p]=T>0?1:-1,c.push(O.x,O.y,O.z),h.push(ce/v),h.push(1-C/M),k+=1}}for(let C=0;C<M;C++)for(let Z=0;Z<v;Z++){const ce=f+Z+V*C,Ue=f+Z+V*(C+1),q=f+(Z+1)+V*(C+1),ue=f+(Z+1)+V*C;l.push(ce,Ue,ue),l.push(Ue,q,ue),B+=6}a.addGroup(d,B,P),d+=B,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uc(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class nh extends Ss{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,h=e/a,f=t/l,d=[],g=[],x=[],_=[];for(let p=0;p<c;p++){const m=p*f-o;for(let y=0;y<u;y++){const S=y*h-s;g.push(S,-m,0),x.push(0,0,1),_.push(y/a),_.push(1-p/l)}}for(let p=0;p<l;p++)for(let m=0;m<a;m++){const y=m+u*p,S=m+u*(p+1),E=m+1+u*(p+1),T=m+1+u*p;d.push(y,S,T),d.push(S,E,T)}this.setIndex(d),this.setAttribute("position",new Ai(g,3)),this.setAttribute("normal",new Ai(x,3)),this.setAttribute("uv",new Ai(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nh(e.width,e.height,e.widthSegments,e.heightSegments)}}class i0 extends Ss{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],h=new $,f=new $,d=[],g=[],x=[],_=[];for(let p=0;p<=i;p++){const m=[],y=p/i,S=o+y*a,E=e*Math.cos(S),T=Math.sqrt(e*e-E*E);let v=0;p===0&&o===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){const P=M/t,R=r+P*s;h.x=-T*Math.cos(R),h.y=E,h.z=T*Math.sin(R),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),_.push(P+v,1-y),m.push(u++)}c.push(m)}for(let p=0;p<i;p++)for(let m=0;m<t;m++){const y=c[p][m+1],S=c[p][m],E=c[p+1][m],T=c[p+1][m+1];(p!==0||o>0)&&d.push(y,S,T),(p!==i-1||l<Math.PI)&&d.push(S,E,T)}this.setIndex(d),this.setAttribute("position",new Ai(g,3)),this.setAttribute("normal",new Ai(x,3)),this.setAttribute("uv",new Ai(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i0(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function _l(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Cx(r))r.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Cx(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function ei(n){const e={};for(let t=0;t<n.length;t++){const i=_l(n[t]);for(const r in i)e[r]=i[r]}return e}function Cx(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function hb(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function _T(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const Dd={clone:_l,merge:ei};var pb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gi extends th{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pb,this.fragmentShader=mb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_l(e.uniforms),this.uniformsGroups=hb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new ut().setHex(r.value);break;case"v2":this.uniforms[i].value=new $e().fromArray(r.value);break;case"v3":this.uniforms[i].value=new $().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Zt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Xe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new jt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class gb extends Gi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class _b extends th{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=AC,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class vb extends th{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const uf=new $,cf=new Ml,Cr=new $;class vT extends Xi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Er,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uf,cf,Cr),Cr.x===1&&Cr.y===1&&Cr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uf,cf,Cr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(uf,cf,Cr),Cr.x===1&&Cr.y===1&&Cr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uf,cf,Cr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const bs=new $,bx=new $e,Px=new $e;class yr extends vT{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Sg*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Zh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sg*2*Math.atan(Math.tan(Zh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,bx,Px),t.subVectors(Px,bx)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Zh*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class xT extends vT{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ya=-90,Ma=1;class yg extends Xi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new yr(ya,Ma,e,t);r.layers=this.layers,this.add(r);const s=new yr(ya,Ma,e,t);s.layers=this.layers,this.add(s);const o=new yr(ya,Ma,e,t);o.layers=this.layers,this.add(o);const a=new yr(ya,Ma,e,t);a.layers=this.layers,this.add(a);const l=new yr(ya,Ma,e,t);l.layers=this.layers,this.add(l);const u=new yr(ya,Ma,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Er)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===bd)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class xb extends yr{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Sb{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=yb.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function yb(){this._document.hidden===!1&&this.reset()}const Lx=new jt;class Mb{constructor(e,t,i=0,r=1/0){this.ray=new hT(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new J_,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):gt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Lx.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lx),this}intersectObject(e,t=!0,i=[]){return Mg(e,this,i,t),i.sort(Dx),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Mg(e[r],this,i,t);return i.sort(Dx),i}}function Dx(n,e){return n.distance-e.distance}function Mg(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,a=s.length;o<a;o++)Mg(s[o],e,t,!0)}}class Eb{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ge("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Nx(n,e,t,i){const r=Tb(i);switch(t){case nT:return n*e;case rT:return n*e/r.components*r.byteLength;case $_:return n*e/r.components*r.byteLength;case Jo:return n*e*2/r.components*r.byteLength;case K_:return n*e*2/r.components*r.byteLength;case iT:return n*e*3/r.components*r.byteLength;case Br:return n*e*4/r.components*r.byteLength;case Z_:return n*e*4/r.components*r.byteLength;case Uf:case Of:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ff:case kf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xm:case qm:return Math.max(n,16)*Math.max(e,8)/4;case Wm:case Ym:return Math.max(n,8)*Math.max(e,8)/2;case $m:case Km:case Qm:case jm:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zm:case wd:case Jm:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case eg:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tg:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ng:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ig:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case rg:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case sg:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case og:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ag:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case lg:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ug:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case cg:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case fg:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dg:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case hg:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case pg:case mg:case gg:return Math.ceil(n/4)*Math.ceil(e/4)*16;case _g:case vg:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ad:case xg:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tb(n){switch(n){case rr:case jE:return{byteLength:1,components:1};case Ju:case JE:case Ti:return{byteLength:2,components:1};case Y_:case q_:return{byteLength:2,components:4};case Wr:case X_:case kr:return{byteLength:4,components:1};case eT:case tT:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:W_}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=W_);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ST(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function wb(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,u,c),a.onUploadCallback();let d;if(u instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=n.SHORT;else if(u instanceof Uint32Array)d=n.UNSIGNED_INT;else if(u instanceof Int32Array)d=n.INT;else if(u instanceof Int8Array)d=n.BYTE;else if(u instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,u){const c=l.array,h=l.updateRanges;if(n.bindBuffer(u,a),h.length===0)n.bufferSubData(u,0,c);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const x=h[d];n.bufferSubData(u,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var Ab=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rb=`#ifdef USE_ALPHAHASH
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
#endif`,Cb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Db=`#ifdef USE_AOMAP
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
#endif`,Nb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ib=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ub=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ob=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bb=`#ifdef USE_IRIDESCENCE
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
#endif`,zb=`#ifdef USE_BUMPMAP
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
#endif`,Hb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$b=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Kb=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Zb=`vec3 transformedNormal = objectNormal;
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
#endif`,Qb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eP=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tP="gl_FragColor = linearToOutputTexel( gl_FragColor );",nP=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iP=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,rP=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sP=`#ifdef USE_ENVMAP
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
#endif`,oP=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,aP=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lP=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uP=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cP=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fP=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dP=`#ifdef USE_GRADIENTMAP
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
}`,hP=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pP=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mP=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gP=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,_P=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,vP=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xP=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,SP=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yP=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,MP=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,EP=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,TP=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,wP=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,AP=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,RP=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,CP=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bP=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,PP=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,LP=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,DP=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,NP=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,IP=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,UP=`#if defined( USE_POINTS_UV )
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
#endif`,OP=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,FP=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kP=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,BP=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zP=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,HP=`#ifdef USE_MORPHTARGETS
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
#endif`,GP=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VP=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,WP=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,XP=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YP=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qP=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$P=`#ifdef USE_NORMALMAP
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
#endif`,KP=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ZP=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,QP=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jP=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,JP=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eL=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,tL=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nL=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iL=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rL=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sL=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oL=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,aL=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,lL=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,uL=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,cL=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,fL=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dL=`#ifdef USE_SKINNING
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
#endif`,hL=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pL=`#ifdef USE_SKINNING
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
#endif`,mL=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gL=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_L=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vL=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xL=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,SL=`#ifdef USE_TRANSMISSION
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
#endif`,yL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,ML=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,EL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,TL=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wL=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,AL=`uniform sampler2D t2D;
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
}`,RL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CL=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PL=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LL=`#include <common>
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
}`,DL=`#if DEPTH_PACKING == 3200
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
}`,NL=`#define DISTANCE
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
}`,IL=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,UL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,OL=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FL=`uniform float scale;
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
}`,kL=`uniform vec3 diffuse;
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
}`,BL=`#include <common>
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
}`,zL=`uniform vec3 diffuse;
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
}`,HL=`#define LAMBERT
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
}`,GL=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,VL=`#define MATCAP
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
}`,WL=`#define MATCAP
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
}`,XL=`#define NORMAL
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
}`,YL=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,qL=`#define PHONG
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
}`,$L=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,KL=`#define STANDARD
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
}`,ZL=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,QL=`#define TOON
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
}`,jL=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,JL=`uniform float size;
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
}`,e3=`uniform vec3 diffuse;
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
}`,t3=`#include <common>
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
}`,n3=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,i3=`uniform float rotation;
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
}`,r3=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Ab,alphahash_pars_fragment:Rb,alphamap_fragment:Cb,alphamap_pars_fragment:bb,alphatest_fragment:Pb,alphatest_pars_fragment:Lb,aomap_fragment:Db,aomap_pars_fragment:Nb,batching_pars_vertex:Ib,batching_vertex:Ub,begin_vertex:Ob,beginnormal_vertex:Fb,bsdfs:kb,iridescence_fragment:Bb,bumpmap_pars_fragment:zb,clipping_planes_fragment:Hb,clipping_planes_pars_fragment:Gb,clipping_planes_pars_vertex:Vb,clipping_planes_vertex:Wb,color_fragment:Xb,color_pars_fragment:Yb,color_pars_vertex:qb,color_vertex:$b,common:Kb,defaultnormal_vertex:Zb,displacementmap_pars_vertex:Qb,displacementmap_vertex:jb,emissivemap_fragment:Jb,emissivemap_pars_fragment:eP,colorspace_fragment:tP,colorspace_pars_fragment:nP,envmap_fragment:iP,envmap_common_pars_fragment:rP,envmap_pars_fragment:sP,envmap_pars_vertex:oP,envmap_physical_pars_fragment:_P,envmap_vertex:aP,fog_vertex:lP,fog_pars_vertex:uP,fog_fragment:cP,fog_pars_fragment:fP,gradientmap_pars_fragment:dP,lightmap_pars_fragment:hP,lights_lambert_fragment:pP,lights_lambert_pars_fragment:mP,lights_pars_begin:gP,lights_toon_fragment:vP,lights_toon_pars_fragment:xP,lights_phong_fragment:SP,lights_phong_pars_fragment:yP,lights_physical_fragment:MP,lights_physical_pars_fragment:EP,lights_fragment_begin:TP,lights_fragment_maps:wP,lights_fragment_end:AP,lightprobes_pars_fragment:RP,logdepthbuf_fragment:CP,logdepthbuf_pars_fragment:bP,logdepthbuf_pars_vertex:PP,logdepthbuf_vertex:LP,map_fragment:DP,map_pars_fragment:NP,map_particle_fragment:IP,map_particle_pars_fragment:UP,metalnessmap_fragment:OP,metalnessmap_pars_fragment:FP,morphinstance_vertex:kP,morphcolor_vertex:BP,morphnormal_vertex:zP,morphtarget_pars_vertex:HP,morphtarget_vertex:GP,normal_fragment_begin:VP,normal_fragment_maps:WP,normal_pars_fragment:XP,normal_pars_vertex:YP,normal_vertex:qP,normalmap_pars_fragment:$P,clearcoat_normal_fragment_begin:KP,clearcoat_normal_fragment_maps:ZP,clearcoat_pars_fragment:QP,iridescence_pars_fragment:jP,opaque_fragment:JP,packing:eL,premultiplied_alpha_fragment:tL,project_vertex:nL,dithering_fragment:iL,dithering_pars_fragment:rL,roughnessmap_fragment:sL,roughnessmap_pars_fragment:oL,shadowmap_pars_fragment:aL,shadowmap_pars_vertex:lL,shadowmap_vertex:uL,shadowmask_pars_fragment:cL,skinbase_vertex:fL,skinning_pars_vertex:dL,skinning_vertex:hL,skinnormal_vertex:pL,specularmap_fragment:mL,specularmap_pars_fragment:gL,tonemapping_fragment:_L,tonemapping_pars_fragment:vL,transmission_fragment:xL,transmission_pars_fragment:SL,uv_pars_fragment:yL,uv_pars_vertex:ML,uv_vertex:EL,worldpos_vertex:TL,background_vert:wL,background_frag:AL,backgroundCube_vert:RL,backgroundCube_frag:CL,cube_vert:bL,cube_frag:PL,depth_vert:LL,depth_frag:DL,distance_vert:NL,distance_frag:IL,equirect_vert:UL,equirect_frag:OL,linedashed_vert:FL,linedashed_frag:kL,meshbasic_vert:BL,meshbasic_frag:zL,meshlambert_vert:HL,meshlambert_frag:GL,meshmatcap_vert:VL,meshmatcap_frag:WL,meshnormal_vert:XL,meshnormal_frag:YL,meshphong_vert:qL,meshphong_frag:$L,meshphysical_vert:KL,meshphysical_frag:ZL,meshtoon_vert:QL,meshtoon_frag:jL,points_vert:JL,points_frag:e3,shadow_vert:t3,shadow_frag:n3,sprite_vert:i3,sprite_frag:r3},we={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Nr={basic:{uniforms:ei([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:ei([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:ei([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:ei([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:ei([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new ut(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:ei([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:ei([we.points,we.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:ei([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:ei([we.common,we.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:ei([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:ei([we.sprite,we.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:ei([we.common,we.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:ei([we.lights,we.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Nr.physical={uniforms:ei([Nr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const ff={r:0,b:0,g:0},s3=new jt,yT=new Xe;yT.set(-1,0,0,0,1,0,0,0,1);function o3(n,e,t,i,r,s){const o=new ut(0);let a=r===!0?0:1,l,u,c=null,h=0,f=null;function d(m){let y=m.isScene===!0?m.background:null;if(y&&y.isTexture){const S=m.backgroundBlurriness>0;y=e.get(y,S)}return y}function g(m){let y=!1;const S=d(m);S===null?_(o,a):S&&S.isColor&&(_(S,1),y=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(m,y){const S=d(y);S&&S.isCubeTexture?(u===void 0&&(u=new vs(new uc(1,1,1),new Gi({name:"BackgroundCubeMaterial",uniforms:_l(Nr.backgroundCube.uniforms),vertexShader:Nr.backgroundCube.vertexShader,fragmentShader:Nr.backgroundCube.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(s3.makeRotationFromEuler(y.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(yT),u.material.toneMapped=ot.getTransfer(S.colorSpace)!==Et,(c!==S||h!==S.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,c=S,h=S.version,f=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new vs(new nh(2,2),new Gi({name:"BackgroundMaterial",uniforms:_l(Nr.background.uniforms),vertexShader:Nr.background.vertexShader,fragmentShader:Nr.background.fragmentShader,side:jo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ot.getTransfer(S.colorSpace)!==Et,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(c!==S||h!==S.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,c=S,h=S.version,f=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,y){m.getRGB(ff,_T(n)),t.buffers.color.setClear(ff.r,ff.g,ff.b,y,s)}function p(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,y=1){o.set(m),a=y,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,_(o,a)},render:g,addToRenderList:x,dispose:p}}function a3(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(N,I,H,L,V){let X=!1;const k=h(N,L,H,I);s!==k&&(s=k,u(s.object)),X=d(N,L,H,V),X&&g(N,L,H,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,S(N,I,H,L),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function u(N){return n.bindVertexArray(N)}function c(N){return n.deleteVertexArray(N)}function h(N,I,H,L){const V=L.wireframe===!0;let X=i[I.id];X===void 0&&(X={},i[I.id]=X);const k=N.isInstancedMesh===!0?N.id:0;let B=X[k];B===void 0&&(B={},X[k]=B);let O=B[H.id];O===void 0&&(O={},B[H.id]=O);let C=O[V];return C===void 0&&(C=f(l()),O[V]=C),C}function f(N){const I=[],H=[],L=[];for(let V=0;V<t;V++)I[V]=0,H[V]=0,L[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:L,object:N,attributes:{},index:null}}function d(N,I,H,L){const V=s.attributes,X=I.attributes;let k=0;const B=H.getAttributes();for(const O in B)if(B[O].location>=0){const Z=V[O];let ce=X[O];if(ce===void 0&&(O==="instanceMatrix"&&N.instanceMatrix&&(ce=N.instanceMatrix),O==="instanceColor"&&N.instanceColor&&(ce=N.instanceColor)),Z===void 0||Z.attribute!==ce||ce&&Z.data!==ce.data)return!0;k++}return s.attributesNum!==k||s.index!==L}function g(N,I,H,L){const V={},X=I.attributes;let k=0;const B=H.getAttributes();for(const O in B)if(B[O].location>=0){let Z=X[O];Z===void 0&&(O==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),O==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor));const ce={};ce.attribute=Z,Z&&Z.data&&(ce.data=Z.data),V[O]=ce,k++}s.attributes=V,s.attributesNum=k,s.index=L}function x(){const N=s.newAttributes;for(let I=0,H=N.length;I<H;I++)N[I]=0}function _(N){p(N,0)}function p(N,I){const H=s.newAttributes,L=s.enabledAttributes,V=s.attributeDivisors;H[N]=1,L[N]===0&&(n.enableVertexAttribArray(N),L[N]=1),V[N]!==I&&(n.vertexAttribDivisor(N,I),V[N]=I)}function m(){const N=s.newAttributes,I=s.enabledAttributes;for(let H=0,L=I.length;H<L;H++)I[H]!==N[H]&&(n.disableVertexAttribArray(H),I[H]=0)}function y(N,I,H,L,V,X,k){k===!0?n.vertexAttribIPointer(N,I,H,V,X):n.vertexAttribPointer(N,I,H,L,V,X)}function S(N,I,H,L){x();const V=L.attributes,X=H.getAttributes(),k=I.defaultAttributeValues;for(const B in X){const O=X[B];if(O.location>=0){let C=V[B];if(C===void 0&&(B==="instanceMatrix"&&N.instanceMatrix&&(C=N.instanceMatrix),B==="instanceColor"&&N.instanceColor&&(C=N.instanceColor)),C!==void 0){const Z=C.normalized,ce=C.itemSize,Ue=e.get(C);if(Ue===void 0)continue;const q=Ue.buffer,ue=Ue.type,Se=Ue.bytesPerElement,Te=ue===n.INT||ue===n.UNSIGNED_INT||C.gpuType===X_;if(C.isInterleavedBufferAttribute){const ve=C.data,ke=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,yt=C.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let be=0;be<O.locationSize;be++)p(O.location+be,ve.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let be=0;be<O.locationSize;be++)_(O.location+be);n.bindBuffer(n.ARRAY_BUFFER,q);for(let be=0;be<O.locationSize;be++)y(O.location+be,ce/O.locationSize,ue,Z,ke*Se,(yt+ce/O.locationSize*be)*Se,Te)}else{if(C.isInstancedBufferAttribute){for(let ve=0;ve<O.locationSize;ve++)p(O.location+ve,C.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let ve=0;ve<O.locationSize;ve++)_(O.location+ve);n.bindBuffer(n.ARRAY_BUFFER,q);for(let ve=0;ve<O.locationSize;ve++)y(O.location+ve,ce/O.locationSize,ue,Z,ce*Se,ce/O.locationSize*ve*Se,Te)}}else if(k!==void 0){const Z=k[B];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(O.location,Z);break;case 3:n.vertexAttrib3fv(O.location,Z);break;case 4:n.vertexAttrib4fv(O.location,Z);break;default:n.vertexAttrib1fv(O.location,Z)}}}}m()}function E(){P();for(const N in i){const I=i[N];for(const H in I){const L=I[H];for(const V in L){const X=L[V];for(const k in X)c(X[k].object),delete X[k];delete L[V]}}delete i[N]}}function T(N){if(i[N.id]===void 0)return;const I=i[N.id];for(const H in I){const L=I[H];for(const V in L){const X=L[V];for(const k in X)c(X[k].object),delete X[k];delete L[V]}}delete i[N.id]}function v(N){for(const I in i){const H=i[I];for(const L in H){const V=H[L];if(V[N.id]===void 0)continue;const X=V[N.id];for(const k in X)c(X[k].object),delete X[k];delete V[N.id]}}}function M(N){for(const I in i){const H=i[I],L=N.isInstancedMesh===!0?N.id:0,V=H[L];if(V!==void 0){for(const X in V){const k=V[X];for(const B in k)c(k[B].object),delete k[B];delete V[X]}delete H[L],Object.keys(H).length===0&&delete i[I]}}}function P(){R(),o=!0,s!==r&&(s=r,u(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:_,disableUnusedAttributes:m}}function l3(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let f=0;for(let d=0;d<c;d++)f+=u[d];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function u3(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(v){return!(v!==Br&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){const M=v===Ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==rr&&v!==kr&&!M&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(Ge("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:S,maxSamples:E,samples:T}}function c3(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new ts,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||i!==0||r;return r=f,i=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=c(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,x=h.clipIntersection,_=h.clipShadows,p=n.get(h);if(!r||g===null||g.length===0||s&&!_)s?c(null):u();else{const m=s?0:i,y=m*4;let S=p.clippingState||null;l.value=S,S=c(g,f,y,d);for(let E=0;E!==y;++E)S[E]=t[E];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(h,f,d,g){const x=h!==null?h.length:0;let _=null;if(x!==0){if(_=l.value,g!==!0||_===null){const p=d+x*4,m=f.matrixWorldInverse;a.getNormalMatrix(m),(_===null||_.length<p)&&(_=new Float32Array(p));for(let y=0,S=d;y!==x;++y,S+=4)o.copy(h[y]).applyMatrix4(m,a),o.normal.toArray(_,S),_[S+3]=o.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,_}}class r0 extends wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new pT(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new uc(5,5,5),s=new Gi({name:"CubemapFromEquirect",uniforms:_l(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ei,blending:Go});s.uniforms.tEquirect.value=t;const o=new vs(r,s),a=t.minFilter;return t.minFilter===Vs&&(t.minFilter=mi),new yg(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Ix=256,f3=3,d3=20,MT=256,ET=16,h3=3,p3=new $,m3=new ut;class Nd{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new yg(1,10,null),this._boxMesh=new vs(new uc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=p3}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(m3));const _=new yg(i,r,c);return _.position.copy(a),_.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=x,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ox(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ix,zC(e))}_fromTexture(e,t){e.mapping===pl||e.mapping===ju?this._setSize(e.image.length===0?Ix:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Ux(e,!1,!1),i=Math.log2(e)-f3;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ux(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===pl||e.mapping===ju?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fx()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ox()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=g3(),this._integrationMaterial=_3());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ET);for(let o=0;o<=i;o++){const a=Nd.lodToRoughness(o,i);if(o>i-h3)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(MT*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=v3());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Ux(n,e,t){return new r0(n,{minFilter:Vs,generateMipmaps:e,type:Ti,colorSpace:Rd,depthBuffer:t})}function cc(n,e,t){return new Gi({name:n,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:Ei,blending:Go,depthTest:!1,depthWrite:!1})}function g3(){return cc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${MT}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _3(){return cc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ET}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function v3(){return cc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d3}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ox(){return cc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Fx(){return cc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function x3(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,d=!1){return f==null?null:d?o(f):s(f)}function s(f){if(f&&f.isTexture){const d=f.mapping;if(d===Yh||d===qh)if(e.has(f)){const g=e.get(f).texture;return a(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const x=new r0(g.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",u),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,g=d===Yh||d===qh,x=d===pl||d===ju;if(g||x){let _=t.get(f);const p=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new Nd(n)),_=g?i.fromEquirectangular(f,_):i.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),_.texture;if(_!==void 0)return _.texture;{const m=f.image;return g&&m&&m.height>0||x&&m&&l(m)?(i===null&&(i=new Nd(n)),_=g?i.fromEquirectangular(f):i.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),f.addEventListener("dispose",c),_.texture):null}}}return f}function a(f,d){return d===Yh?f.mapping=pl:d===qh&&(f.mapping=ju),f}function l(f){let d=0;const g=6;for(let x=0;x<g;x++)f[x]!==void 0&&d++;return d===g}function u(f){const d=f.target;d.removeEventListener("dispose",u);const g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function c(f){const d=f.target;d.removeEventListener("dispose",c);const g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function S3(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Bf("WebGLRenderer: "+i+" extension not supported."),r}}}function y3(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const _ in g.attributes)e.remove(g.attributes[_]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);const x=s.get(g);x&&(e.remove(x),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(g,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function c(g){const x=g.attributes;for(const _ in x)e.update(x[_],n.ARRAY_BUFFER)}function h(g){const x=g.index,_=g.attributes.position;let p=0;if(_===void 0)return;const m=x!==null?x.array.length:_.array.length/3-1,y=_.count>=65535?dT:fT,S=new y(Math.ceil(m/3)*6,1),E=S.array;if(x!==null){const v=x.array;p=x.version;for(let M=0,P=0;M<m;M+=3){const R=v[M+0],N=v[M+1],I=v[M+2];E[P++]=R,E[P++]=N,E[P++]=N,E[P++]=I,E[P++]=I,E[P++]=R}}else{p=_.version;for(let v=0,M=0;v<m;v+=3){const P=v+0,R=v+1,N=v+2;E[M++]=P,E[M++]=R,E[M++]=R,E[M++]=N,E[M++]=N,E[M++]=P}}S.version=p;const T=s.get(g);T&&e.remove(T),s.set(g,S)}function f(g){const x=s.get(g);if(x){const _=g.index;_!==null&&x.version<_.version&&h(g)}else h(g);return s.get(g)}function d(){for(const g in r){const x=r[g].deref();x!==void 0&&l(x)}}return{get:u,update:c,getWireframeAttribute:f,dispose:d}}function M3(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function u(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,s,h*o,d),t.update(f,i,d))}function c(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,d);let x=0;for(let _=0;_<d;_++)x+=f[_];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function E3(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:gt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function T3(n,e,t){const i=new WeakMap,r=new Zt;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let P=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],m=a.morphAttributes.color||[];let y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let S=a.attributes.position.count*y,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const T=new Float32Array(S*E*4*h),v=new uT(T,S,E,h);v.type=kr,v.needsUpdate=!0;const M=y*4;for(let R=0;R<h;R++){const N=_[R],I=p[R],H=m[R],L=S*E*4*R;for(let V=0;V<N.count;V++){const X=V*M;d===!0&&(r.fromBufferAttribute(N,V),T[L+X+0]=r.x,T[L+X+1]=r.y,T[L+X+2]=r.z,T[L+X+3]=0),g===!0&&(r.fromBufferAttribute(I,V),T[L+X+4]=r.x,T[L+X+5]=r.y,T[L+X+6]=r.z,T[L+X+7]=0),x===!0&&(r.fromBufferAttribute(H,V),T[L+X+8]=r.x,T[L+X+9]=r.y,T[L+X+10]=r.z,T[L+X+11]=H.itemSize===4?r.w:1)}}f={count:h,texture:v,size:new $e(S,E)},i.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<u.length;x++)d+=u[x];const g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function w3(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,h=u.geometry,f=e.get(u,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const d=u.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const A3={[WE]:"LINEAR_TONE_MAPPING",[XE]:"REINHARD_TONE_MAPPING",[YE]:"CINEON_TONE_MAPPING",[qE]:"ACES_FILMIC_TONE_MAPPING",[KE]:"AGX_TONE_MAPPING",[ZE]:"NEUTRAL_TONE_MAPPING",[$E]:"CUSTOM_TONE_MAPPING"};function R3(n,e,t,i,r,s){const o=new wi(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new Ss;c.setAttribute("position",new Ai([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ai([0,2,0,0,2,0],2));const h=new gb({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new vs(c,h),d=new xT(-1,1,1,-1,0,1);let g=null,x=null,_=!1,p,m=null,y=[],S=!1;this.setSize=function(E,T){o.setSize(E,T),a!==null&&a.setSize(E,T),l!==null&&l.setSize(E,T);for(let v=0;v<y.length;v++){const M=y[v];M.setSize&&M.setSize(E,T)}},this.setEffects=function(E){y=E,S=y.length>0&&y[0].isRenderPass===!0;const T=o.width,v=o.height;y.length>0&&a===null&&(a=new wi(T,v,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),l=new wi(T,v,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));const M=r===!0&&y.some(P=>P.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&u===null&&(u=new gl(T,v),s===!0&&(u.format=Ws,u.type=ml)),o.dispose(),o.depthTexture=M?u:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let P=0;P<y.length;P++){const R=y[P];R.setSize&&R.setSize(T,v),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(u)}},this.begin=function(E,T){if(_||E.toneMapping===cs&&y.length===0)return!1;if(m=T,T!==null){const v=T.width,M=T.height;(o.width!==v||o.height!==M)&&this.setSize(v,M)}return S===!1&&E.setRenderTarget(o),p=E.toneMapping,E.toneMapping=cs,!0},this.hasRenderPass=function(){return S},this.end=function(E,T){E.toneMapping=p,_=!0;let v=o,M=a;for(let P=0;P<y.length;P++){const R=y[P];R.enabled!==!1&&(R.render(E,M,v,T),R.needsSwap!==!1&&(v=M,M=M===a?l:a))}if(g!==E.outputColorSpace||x!==E.toneMapping){g=E.outputColorSpace,x=E.toneMapping,h.defines={},ot.getTransfer(g)===Et&&(h.defines.SRGB_TRANSFER="");const P=A3[x];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(m),E.render(f,d),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}const TT=new Kn,wT=new gl(1,1),AT=new mT(1),RT=new uT,CT=new $C,bT=new pT,kx=[],Bx=[],zx=new Float32Array(16),Hx=new Float32Array(9),Gx=new Float32Array(4);function El(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=kx[r];if(s===void 0&&(s=new Float32Array(r),kx[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function xn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ih(n,e){let t=Bx[e];t===void 0&&(t=new Int32Array(e),Bx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function C3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function b3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2fv(this.addr,e),Sn(t,e)}}function P3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;n.uniform3fv(this.addr,e),Sn(t,e)}}function L3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4fv(this.addr,e),Sn(t,e)}}function D3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(xn(t,i))return;Gx.set(i),n.uniformMatrix2fv(this.addr,!1,Gx),Sn(t,i)}}function N3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(xn(t,i))return;Hx.set(i),n.uniformMatrix3fv(this.addr,!1,Hx),Sn(t,i)}}function I3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(xn(t,i))return;zx.set(i),n.uniformMatrix4fv(this.addr,!1,zx),Sn(t,i)}}function U3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function O3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2iv(this.addr,e),Sn(t,e)}}function F3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;n.uniform3iv(this.addr,e),Sn(t,e)}}function k3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4iv(this.addr,e),Sn(t,e)}}function B3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function z3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2uiv(this.addr,e),Sn(t,e)}}function H3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;n.uniform3uiv(this.addr,e),Sn(t,e)}}function G3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4uiv(this.addr,e),Sn(t,e)}}function rh(n){return n.version===0&&(n.compareFunction=aT,n.needsUpdate=!0),n}function V3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=rh(wT):s=TT,t.setTexture2D(e||s,r)}function W3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||CT,r)}function X3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=rh(AT):s=bT,t.setTextureCube(e||s,r)}function Y3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||RT,r)}function q3(n){switch(n){case 5126:return C3;case 35664:return b3;case 35665:return P3;case 35666:return L3;case 35674:return D3;case 35675:return N3;case 35676:return I3;case 5124:case 35670:return U3;case 35667:case 35671:return O3;case 35668:case 35672:return F3;case 35669:case 35673:return k3;case 5125:return B3;case 36294:return z3;case 36295:return H3;case 36296:return G3;case 35678:case 36198:case 36298:case 36306:case 35682:return V3;case 35679:case 36299:case 36307:return W3;case 35680:case 36300:case 36308:case 36293:return X3;case 36289:case 36303:case 36311:case 36292:return Y3}}function $3(n,e){n.uniform1fv(this.addr,e)}function K3(n,e){const t=El(e,this.size,2);n.uniform2fv(this.addr,t)}function Z3(n,e){const t=El(e,this.size,3);n.uniform3fv(this.addr,t)}function Q3(n,e){const t=El(e,this.size,4);n.uniform4fv(this.addr,t)}function j3(n,e){const t=El(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function J3(n,e){const t=El(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function eD(n,e){const t=El(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function tD(n,e){n.uniform1iv(this.addr,e)}function nD(n,e){n.uniform2iv(this.addr,e)}function iD(n,e){n.uniform3iv(this.addr,e)}function rD(n,e){n.uniform4iv(this.addr,e)}function sD(n,e){n.uniform1uiv(this.addr,e)}function oD(n,e){n.uniform2uiv(this.addr,e)}function aD(n,e){n.uniform3uiv(this.addr,e)}function lD(n,e){n.uniform4uiv(this.addr,e)}function uD(n,e,t){const i=this.cache,r=e.length,s=ih(t,r);xn(i,s)||(n.uniform1iv(this.addr,s),Sn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=rh(wT):o=TT;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function cD(n,e,t){const i=this.cache,r=e.length,s=ih(t,r);xn(i,s)||(n.uniform1iv(this.addr,s),Sn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||CT,s[o])}function fD(n,e,t){const i=this.cache,r=e.length,s=ih(t,r);xn(i,s)||(n.uniform1iv(this.addr,s),Sn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=rh(AT):o=bT;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function dD(n,e,t){const i=this.cache,r=e.length,s=ih(t,r);xn(i,s)||(n.uniform1iv(this.addr,s),Sn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||RT,s[o])}function hD(n){switch(n){case 5126:return $3;case 35664:return K3;case 35665:return Z3;case 35666:return Q3;case 35674:return j3;case 35675:return J3;case 35676:return eD;case 5124:case 35670:return tD;case 35667:case 35671:return nD;case 35668:case 35672:return iD;case 35669:case 35673:return rD;case 5125:return sD;case 36294:return oD;case 36295:return aD;case 36296:return lD;case 35678:case 36198:case 36298:case 36306:case 35682:return uD;case 35679:case 36299:case 36307:return cD;case 35680:case 36300:case 36308:case 36293:return fD;case 36289:case 36303:case 36311:case 36292:return dD}}class pD{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=q3(t.type)}}class mD{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hD(t.type)}}class gD{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const vp=/(\w+)(\])?(\[|\.)?/g;function Vx(n,e){n.seq.push(e),n.map[e.id]=e}function _D(n,e,t){const i=n.name,r=i.length;for(vp.lastIndex=0;;){const s=vp.exec(i),o=vp.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){Vx(t,u===void 0?new pD(a,n,e):new mD(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new gD(a),Vx(t,h)),t=h}}}class zf{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);_D(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Wx(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const vD=37297;let xD=0;function SD(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Xx=new Xe;function yD(n){ot._getMatrix(Xx,ot.workingColorSpace,n);const e=`mat3( ${Xx.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case Cd:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Yx(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+SD(n.getShaderSource(e),a)}else return s}function MD(n,e){const t=yD(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ED={[WE]:"Linear",[XE]:"Reinhard",[YE]:"Cineon",[qE]:"ACESFilmic",[KE]:"AgX",[ZE]:"Neutral",[$E]:"Custom"};function TD(n,e){const t=ED[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const df=new $;function wD(){ot.getLuminanceCoefficients(df);const n=df.x.toFixed(4),e=df.y.toFixed(4),t=df.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function AD(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tu).join(`
`)}function RD(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function CD(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function tu(n){return n!==""}function qx(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $x(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const bD=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eg(n){return n.replace(bD,PD)}function PD(n,e){const t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Eg(t)}const LD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kx(n){return n.replace(LD,DD)}function DD(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Zx(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const ND={[If]:"SHADOWMAP_TYPE_PCF",[Jl]:"SHADOWMAP_TYPE_VSM"};function ID(n){return ND[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const UD={[ju]:"ENVMAP_MODE_REFRACTION"};function OD(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":UD[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const FD={[VE]:"ENVMAP_BLENDING_MULTIPLY",[EC]:"ENVMAP_BLENDING_MIX",[TC]:"ENVMAP_BLENDING_ADD"};function kD(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":FD[n.combine]||"ENVMAP_BLENDING_NONE"}function BD(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=ID(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=OD(t),h=kD(t),f=AD(t),d=RD(s),g=r.createProgram();let x,_,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(tu).join(`
`),x.length>0&&(x+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(tu).join(`
`),_.length>0&&(_+=`
`)):(x=[Zx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tu).join(`
`),_=[Zx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cs?"#define TONE_MAPPING":"",t.toneMapping!==cs?Ke.tonemapping_pars_fragment:"",t.toneMapping!==cs?TD("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,MD("linearToOutputTexel",t.outputColorSpace),wD(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(tu).join(`
`)),o=Eg(o),o=qx(o,t),o=$x(o,t),a=Eg(a),a=qx(a,t),a=$x(a,t),o=Kx(o),a=Kx(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,_=["#define varying in",t.glslVersion===cx?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const m=p+x+o,y=p+_+a,S=Wx(r,r.VERTEX_SHADER,m),E=Wx(r,r.FRAGMENT_SHADER,y);r.attachShader(g,S),r.attachShader(g,E),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function T(R){if(n.debug.checkShaderErrors){const N=r.getProgramInfoLog(g)||"",I=r.getShaderInfoLog(S)||"",H=r.getShaderInfoLog(E)||"",L=N.trim(),V=I.trim(),X=H.trim();let k=!0,B=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,S,E);else{const O=Yx(r,S,"vertex"),C=Yx(r,E,"fragment");gt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+O+`
`+C)}else L!==""?Ge("WebGLProgram: Program Info Log:",L):(V===""||X==="")&&(B=!1);B&&(R.diagnostics={runnable:k,programLog:L,vertexShader:{log:V,prefix:x},fragmentShader:{log:X,prefix:_}})}r.deleteShader(S),r.deleteShader(E),v=new zf(r,g),M=CD(r,g)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(g,vD)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xD++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=E,this}let zD=0;class HD{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new GD(e),t.set(e,i)),i}}class GD{constructor(e){this.id=zD++,this.code=e,this.usedTimes=0}}function VD(n){return n===Jo||n===wd||n===Ad}function WD(n,e,t,i,r,s){const o=new J_,a=new HD,l=new Set,u=[],c=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,M,P,R,N,I){const H=R.fog,L=N.geometry,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=e.get(v.envMap||V,X),B=f[v.type];let O=i.precision;v.precision!==null&&(O=i.getMaxPrecision(v.precision),O!==v.precision&&Ge("WebGLProgram.getParameters:",v.precision,"not supported, using",O,"instead."));const C=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Z=C!==void 0?C.length:0;let ce=0;L.morphAttributes.position!==void 0&&(ce=1),L.morphAttributes.normal!==void 0&&(ce=2),L.morphAttributes.color!==void 0&&(ce=3);let Ue,q,ue,Se;if(B){const ne=Nr[B];Ue=ne.vertexShader,q=ne.fragmentShader}else{Ue=v.vertexShader,q=v.fragmentShader;const ne=a.getVertexShaderStage(v),Ae=a.getFragmentShaderStage(v);a.update(v,ne,Ae),ue=ne.id,Se=Ae.id}const Te=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),ke=N.isInstancedMesh===!0,yt=N.isBatchedMesh===!0,be=!!v.map,We=!!v.matcap,Oe=!!k,ze=Oe&&k.isPMREMTexture===!0,pt=!!v.aoMap,ct=!!v.lightMap,Q=!!v.bumpMap&&v.wireframe===!1,et=!!v.normalMap,rn=!!v.displacementMap,At=!!v.emissiveMap,st=!!v.metalnessMap,Yt=!!v.roughnessMap,Jt=v.anisotropy>0,F=v.clearcoat>0,_t=v.diffuseRoughness>0,ft=v.dispersion>0,Ve=v.retroreflectivity>0,pe=v.iridescence>0,mt=v.sheen>0,Fe=v.transmission>0,He=Jt&&!!v.anisotropyMap,b=F&&!!v.clearcoatMap,w=F&&!!v.clearcoatNormalMap,G=F&&!!v.clearcoatRoughnessMap,oe=_t&&!!v.diffuseRoughnessMap,ie=pe&&!!v.iridescenceMap,de=pe&&!!v.iridescenceThicknessMap,xe=mt&&!!v.sheenColorMap,W=mt&&!!v.sheenRoughnessMap,ee=!!v.specularMap,fe=!!v.specularColorMap,D=!!v.specularIntensityMap,J=Fe&&!!v.transmissionMap,j=Fe&&!!v.thicknessMap,me=!!v.gradientMap,le=!!v.alphaMap,ge=v.alphaTest>0,ae=!!v.alphaHash,_e=!!v.extensions;let re=cs;v.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(re=n.toneMapping);const te=ze?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ye={shaderID:B,shaderType:v.type,shaderName:v.name,vertexShader:Ue,fragmentShader:q,defines:v.defines,customVertexShaderID:ue,customFragmentShaderID:Se,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:O,batching:yt,batchingColor:yt&&N._colorsTexture!==null,instancing:ke,instancingColor:ke&&N.instanceColor!==null,instancingMorph:ke&&N.morphTexture!==null,outputColorSpace:Te===null?n.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:be,matcap:We,envMap:Oe,envMapMode:Oe&&k.mapping,envMapPMREM:ze,envMapMaxLod:ze?te.length-1:null,envMapSize:ze?te[0].width:null,aoMap:pt,lightMap:ct,bumpMap:Q,normalMap:et,displacementMap:rn,emissiveMap:At,normalMapObjectSpace:et&&v.normalMapType===RC,normalMapTangentSpace:et&&v.normalMapType===ux,packedNormalMap:et&&v.normalMapType===ux&&VD(v.normalMap.format),metalnessMap:st,roughnessMap:Yt,anisotropy:Jt,anisotropyMap:He,clearcoat:F,clearcoatMap:b,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:_t,diffuseRoughnessMap:oe,dispersion:ft,retroreflection:Ve,iridescence:pe,iridescenceMap:ie,iridescenceThicknessMap:de,sheen:mt,sheenColorMap:xe,sheenRoughnessMap:W,specularMap:ee,specularColorMap:fe,specularIntensityMap:D,transmission:Fe,transmissionMap:J,thicknessMap:j,gradientMap:me,opaque:v.transparent===!1&&v.blending===Mu&&v.alphaToCoverage===!1,alphaMap:le,alphaTest:ge,alphaHash:ae,combine:v.combine,mapUv:be&&d(v.map.channel),aoMapUv:pt&&d(v.aoMap.channel),lightMapUv:ct&&d(v.lightMap.channel),bumpMapUv:Q&&d(v.bumpMap.channel),normalMapUv:et&&d(v.normalMap.channel),displacementMapUv:rn&&d(v.displacementMap.channel),emissiveMapUv:At&&d(v.emissiveMap.channel),metalnessMapUv:st&&d(v.metalnessMap.channel),roughnessMapUv:Yt&&d(v.roughnessMap.channel),anisotropyMapUv:He&&d(v.anisotropyMap.channel),clearcoatMapUv:b&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:de&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:W&&d(v.sheenRoughnessMap.channel),specularMapUv:ee&&d(v.specularMap.channel),specularColorMapUv:fe&&d(v.specularColorMap.channel),specularIntensityMapUv:D&&d(v.specularIntensityMap.channel),transmissionMapUv:J&&d(v.transmissionMap.channel),thicknessMapUv:j&&d(v.thicknessMap.channel),alphaMapUv:le&&d(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(et||Jt),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(be||le),fog:!!H,useFog:v.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&et===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ce,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:I.filter(ne=>ne.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:be&&v.map.isVideoTexture===!0&&ot.getTransfer(v.map.colorSpace)===Et,decodeVideoTextureEmissive:At&&v.emissiveMap.isVideoTexture===!0&&ot.getTransfer(v.emissiveMap.colorSpace)===Et,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===is,flipSided:v.side===Ei,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:_e&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&v.extensions.multiDraw===!0||yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function x(v){const M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(const P in v.defines)M.push(P),M.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(_(M,v),p(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function _(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function p(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function m(v){const M=f[v.type];let P;if(M){const R=Nr[M];P=Dd.clone(R.uniforms)}else P=v.uniforms;return P}function y(v,M){let P=c.get(M);return P!==void 0?++P.usedTimes:(P=new BD(n,M,v,r),u.push(P),c.set(M,P)),P}function S(v){if(--v.usedTimes===0){const M=u.indexOf(v);u[M]=u[u.length-1],u.pop(),c.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function T(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:m,acquireProgram:y,releaseProgram:S,releaseShaderCache:E,programs:u,dispose:T}}function XD(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function YD(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Qx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function jx(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,x,_,p){let m=n[e];return m===void 0?(m={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:_,group:p},n[e]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=g,m.materialVariant=o(f),m.groupOrder=x,m.renderOrder=f.renderOrder,m.z=_,m.group=p),e++,m}function l(f,d,g,x,_,p,m){m.reversedDepth===!0&&(_=-_);const y=a(f,d,g,x,_,p);g.transmission>0?i.push(y):g.transparent===!0?r.push(y):t.push(y)}function u(f,d,g,x,_,p){const m=a(f,d,g,x,_,p);g.transmission>0?i.unshift(m):g.transparent===!0?r.unshift(m):t.unshift(m)}function c(f,d){t.length>1&&t.sort(f||YD),i.length>1&&i.sort(d||Qx),r.length>1&&r.sort(d||Qx)}function h(){for(let f=e,d=n.length;f<d;f++){const g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:h,sort:c}}function qD(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new jx,n.set(i,[o])):r>=s.length?(o=new jx,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function $D(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new $,color:new ut};break;case"SpotLight":t={position:new $,direction:new $,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":t={color:new ut,position:new $,halfWidth:new $,halfHeight:new $};break}return n[e.id]=t,t}}}function KD(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let ZD=0;function QD(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function jD(n){const e=new $D,t=KD(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new $);const r=new $,s=new jt,o=new jt;function a(u){let c=0,h=0,f=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let d=0,g=0,x=0,_=0,p=0,m=0,y=0,S=0,E=0,T=0,v=0,M=0,P=0,R=0;u.sort(QD);for(let I=0,H=u.length;I<H;I++){const L=u[I],V=L.color,X=L.intensity,k=L.distance;let B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Jo?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)c+=V.r*X,h+=V.g*X,f+=V.b*X;else if(L.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(L.sh.coefficients[O],X);R++}else if(L.isSunLight){const O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const C=L.shadow,Z=t.get(L);Z.shadowIntensity=C.intensity,Z.shadowBias=C.bias,Z.shadowNormalBias=C.normalBias,Z.shadowRadius=C.radius,Z.shadowMapSize.copy(C.mapSize).multiply(C.getFrameExtents()),i.sunShadow[g]=Z,i.sunShadowMap[g]=B;const ce=C.getViewportCount();for(let Ue=0;Ue<ce;Ue++)i.sunShadowMatrix[x+Ue]=C.getMatrix(Ue),i.sunShadowCascade[x+Ue]=C._cascadeData[Ue];x+=ce,g++}i.sun[d]=O,d++}else if(L.isDirectionalLight){const O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const C=L.shadow,Z=t.get(L);Z.shadowIntensity=C.intensity,Z.shadowBias=C.bias,Z.shadowNormalBias=C.normalBias,Z.shadowRadius=C.radius,Z.shadowMapSize=C.mapSize,i.directionalShadow[_]=Z,i.directionalShadowMap[_]=B,i.directionalShadowMatrix[_]=L.shadow.matrix,E++}i.directional[_]=O,_++}else if(L.isSpotLight){const O=e.get(L);O.position.setFromMatrixPosition(L.matrixWorld),O.color.copy(V).multiplyScalar(X),O.distance=k,O.coneCos=Math.cos(L.angle),O.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),O.decay=L.decay,i.spot[m]=O;const C=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,C.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[m]=C.matrix,L.castShadow){const Z=t.get(L);Z.shadowIntensity=C.intensity,Z.shadowBias=C.bias,Z.shadowNormalBias=C.normalBias,Z.shadowRadius=C.radius,Z.shadowMapSize=C.mapSize,i.spotShadow[m]=Z,i.spotShadowMap[m]=B,v++}m++}else if(L.isRectAreaLight){const O=e.get(L);O.color.copy(V).multiplyScalar(X),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),i.rectArea[y]=O,y++}else if(L.isPointLight){const O=e.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),O.distance=L.distance,O.decay=L.decay,L.castShadow){const C=L.shadow,Z=t.get(L);Z.shadowIntensity=C.intensity,Z.shadowBias=C.bias,Z.shadowNormalBias=C.normalBias,Z.shadowRadius=C.radius,Z.shadowMapSize=C.mapSize,Z.shadowCameraNear=C.camera.near,Z.shadowCameraFar=C.camera.far,i.pointShadow[p]=Z,i.pointShadowMap[p]=B,i.pointShadowMatrix[p]=L.shadow.matrix,T++}i.point[p]=O,p++}else if(L.isHemisphereLight){const O=e.get(L);O.skyColor.copy(L.color).multiplyScalar(X),O.groundColor.copy(L.groundColor).multiplyScalar(X),i.hemi[S]=O,S++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=h,i.ambient[2]=f;const N=i.hash;(N.sunLength!==d||N.directionalLength!==_||N.pointLength!==p||N.spotLength!==m||N.rectAreaLength!==y||N.hemiLength!==S||N.numSunShadows!==g||N.numDirectionalShadows!==E||N.numPointShadows!==T||N.numSpotShadows!==v||N.numSpotMaps!==M||N.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=_,i.spot.length=m,i.rectArea.length=y,i.point.length=p,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-P,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,N.sunLength=d,N.directionalLength=_,N.pointLength=p,N.spotLength=m,N.rectAreaLength=y,N.hemiLength=S,N.numSunShadows=g,N.numDirectionalShadows=E,N.numPointShadows=T,N.numSpotShadows=v,N.numSpotMaps=M,N.numLightProbes=R,i.version=ZD++)}function l(u,c){let h=0,f=0,d=0,g=0,x=0,_=0;const p=c.matrixWorldInverse;for(let m=0,y=u.length;m<y;m++){const S=u[m];if(S.isSunLight){const E=i.sun[h];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),h++}else if(S.isDirectionalLight){const E=i.directional[f];E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),f++}else if(S.isSpotLight){const E=i.spot[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),g++}else if(S.isRectAreaLight){const E=i.rectArea[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),o.identity(),s.copy(S.matrixWorld),s.premultiply(p),o.extractRotation(s),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){const E=i.point[d];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){const E=i.hemi[_];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:i}}function Jx(n){const e=new jD(n),t=[],i=[],r=[];function s(h){c.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function u(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function JD(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Jx(n),e.set(r,[a])):s>=o.length?(a=new Jx(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const e2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,n2=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],i2=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],eS=new jt,Hl=new $,xp=new $;function r2(n,e,t){let i=new Ld;const r=new $e,s=new $e,o=new Zt,a=new _b,l=new vb,u={},c=t.maxTextureSize,h={[jo]:Ei,[Ei]:jo,[is]:is},f=new Gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:e2,fragmentShader:t2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ss;g.setAttribute("position",new Vo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new vs(g,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=If;let p=this.type;this.render=function(T,v,M){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||T.length===0)return;this.type===rC&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=If);const P=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Go),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const H=p!==this.type;H&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(V=>V.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,V=T.length;L<V;L++){const X=T[L],k=X.shadow;if(k===void 0){Ge("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const B=k.getFrameExtents();r.multiply(B),s.copy(k.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/B.x),r.x=s.x*B.x,k.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/B.y),r.y=s.y*B.y,k.mapSize.y=s.y));const O=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=O,k.map===null||H===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Jl){if(X.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new wi(r.x,r.y,{format:Jo,type:Ti,minFilter:mi,magFilter:mi,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new gl(r.x,r.y,kr),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=uo,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Dn,k.map.depthTexture.magFilter=Dn}else X.isPointLight?(k.map=new r0(r.x),k.map.depthTexture=new mT(r.x,Wr)):(k.map=new wi(r.x,r.y),k.map.depthTexture=new gl(r.x,r.y,Wr)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=uo,this.type===If?(k.map.depthTexture.compareFunction=O?oT:sT,k.map.depthTexture.minFilter=mi,k.map.depthTexture.magFilter=mi):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Dn,k.map.depthTexture.magFilter=Dn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);const C=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,M);const Z=k.camera.layers.mask&4294967294?k.camera.layers:M.layers;for(let ce=0;ce<C;ce++){const Ue=k.getCamera(ce);if(X.isPointLight){const q=k.camera,ue=k.matrix,Se=X.distance||q.far;Se!==q.far&&(q.far=Se,q.updateProjectionMatrix()),Hl.setFromMatrixPosition(X.matrixWorld),q.position.copy(Hl),xp.copy(q.position),xp.add(n2[ce]),q.up.copy(i2[ce]),q.lookAt(xp),q.updateMatrixWorld(),ue.makeTranslation(-Hl.x,-Hl.y,-Hl.z),eS.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),k._frustum.setFromProjectionMatrix(eS,q.coordinateSystem,q.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,ce),n.clear();else{ce===0&&(n.setRenderTarget(k.map),n.clear());const q=k.getViewport(ce);o.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),I.viewport(o)}i=k.getFrustum(ce),S(v,M,Ue,X,Z,this.type)}k.isPointLightShadow!==!0&&this.type===Jl&&m(k,M),k.needsUpdate=!1}p=this.type,_.needsUpdate=!1,n.setRenderTarget(P,R,N)};function m(T,v){const M=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new wi(r.x,r.y,{format:Jo,type:Ti}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(v,null,M,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(v,null,M,d,x,null)}function y(T,v,M,P){let R=null;const N=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)R=N;else if(R=M.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const I=R.uuid,H=v.uuid;let L=u[I];L===void 0&&(L={},u[I]=L);let V=L[H];V===void 0&&(V=R.clone(),L[H]=V,v.addEventListener("dispose",E)),R=V}if(R.visible=v.visible,R.wireframe=v.wireframe,P===Jl?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:h[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const I=n.properties.get(R);I.light=M}return R}function S(T,v,M,P,R,N){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===Jl)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);const L=e.update(T),V=T.material;if(Array.isArray(V)){const X=L.groups;for(let k=0,B=X.length;k<B;k++){const O=X[k],C=V[O.materialIndex];if(C&&C.visible){const Z=y(T,C,P,N);T.onBeforeShadow(n,T,v,M,L,Z,O),n.renderBufferDirect(M,null,L,Z,T,O),T.onAfterShadow(n,T,v,M,L,Z,O)}}}else if(V.visible){const X=y(T,V,P,N);T.onBeforeShadow(n,T,v,M,L,X,null),n.renderBufferDirect(M,null,L,X,T,null),T.onAfterShadow(n,T,v,M,L,X,null)}}const H=T.children;for(let L=0,V=H.length;L<V;L++)S(H[L],v,M,P,R,N)}function E(T){T.target.removeEventListener("dispose",E);for(const M in u){const P=u[M],R=T.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function s2(n,e){function t(){let D=!1;const J=new Zt;let j=null;const me=new Zt(0,0,0,0);return{setMask:function(le){j!==le&&!D&&(n.colorMask(le,le,le,le),j=le)},setLocked:function(le){D=le},setClear:function(le,ge,ae,_e,re){re===!0&&(le*=_e,ge*=_e,ae*=_e),J.set(le,ge,ae,_e),me.equals(J)===!1&&(n.clearColor(le,ge,ae,_e),me.copy(J))},reset:function(){D=!1,j=null,me.set(-1,0,0,0)}}}function i(){let D=!1,J=!1,j=null,me=null,le=null;return{setReversed:function(ge){if(J!==ge){const ae=e.get("EXT_clip_control");ge?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),J=ge;const _e=le;le=null,this.setClear(_e)}},getReversed:function(){return J},setTest:function(ge){ge?ve(n.DEPTH_TEST):ke(n.DEPTH_TEST)},setMask:function(ge){j!==ge&&!D&&(n.depthMask(ge),j=ge)},setFunc:function(ge){if(J&&(ge=kC[ge]),me!==ge){switch(ge){case Um:n.depthFunc(n.NEVER);break;case Om:n.depthFunc(n.ALWAYS);break;case Fm:n.depthFunc(n.LESS);break;case Qu:n.depthFunc(n.LEQUAL);break;case km:n.depthFunc(n.EQUAL);break;case Bm:n.depthFunc(n.GEQUAL);break;case zm:n.depthFunc(n.GREATER);break;case Hm:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=ge}},setLocked:function(ge){D=ge},setClear:function(ge){le!==ge&&(le=ge,J&&(ge=1-ge),n.clearDepth(ge))},reset:function(){D=!1,j=null,me=null,le=null,J=!1}}}function r(){let D=!1,J=null,j=null,me=null,le=null,ge=null,ae=null,_e=null,re=null;return{setTest:function(te){D||(te?ve(n.STENCIL_TEST):ke(n.STENCIL_TEST))},setMask:function(te){J!==te&&!D&&(n.stencilMask(te),J=te)},setFunc:function(te,ye,ne){(j!==te||me!==ye||le!==ne)&&(n.stencilFunc(te,ye,ne),j=te,me=ye,le=ne)},setOp:function(te,ye,ne){(ge!==te||ae!==ye||_e!==ne)&&(n.stencilOp(te,ye,ne),ge=te,ae=ye,_e=ne)},setLocked:function(te){D=te},setClear:function(te){re!==te&&(n.clearStencil(te),re=te)},reset:function(){D=!1,J=null,j=null,me=null,le=null,ge=null,ae=null,_e=null,re=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},h={},f={},d=new WeakMap,g=[],x=null,_=!1,p=null,m=null,y=null,S=null,E=null,T=null,v=null,M=new ut(0,0,0),P=0,R=!1,N=null,I=null,H=null,L=null,V=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,B=0;const O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(O)[1]),k=B>=1):O.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),k=B>=2);let C=null,Z={};const ce=n.getParameter(n.SCISSOR_BOX),Ue=n.getParameter(n.VIEWPORT),q=new Zt().fromArray(ce),ue=new Zt().fromArray(Ue);function Se(D,J,j,me){const le=new Uint8Array(4),ge=n.createTexture();n.bindTexture(D,ge),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ae=0;ae<j;ae++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(J+ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return ge}const Te={};Te[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),Te[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Te[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(n.DEPTH_TEST),o.setFunc(Qu),Q(!1),et(ox),ve(n.CULL_FACE),pt(Go);function ve(D){c[D]!==!0&&(n.enable(D),c[D]=!0)}function ke(D){c[D]!==!1&&(n.disable(D),c[D]=!1)}function yt(D,J){return f[D]!==J?(n.bindFramebuffer(D,J),f[D]=J,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=J),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=J),!0):!1}function be(D,J){let j=g,me=!1;if(D){j=d.get(J),j===void 0&&(j=[],d.set(J,j));const le=D.textures;if(j.length!==le.length||j[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,ae=le.length;ge<ae;ge++)j[ge]=n.COLOR_ATTACHMENT0+ge;j.length=le.length,me=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,me=!0);me&&n.drawBuffers(j)}function We(D){return x!==D?(n.useProgram(D),x=D,!0):!1}const Oe={[wa]:n.FUNC_ADD,[oC]:n.FUNC_SUBTRACT,[aC]:n.FUNC_REVERSE_SUBTRACT};Oe[lC]=n.MIN,Oe[uC]=n.MAX;const ze={[cC]:n.ZERO,[fC]:n.ONE,[dC]:n.SRC_COLOR,[HE]:n.SRC_ALPHA,[vC]:n.SRC_ALPHA_SATURATE,[gC]:n.DST_COLOR,[pC]:n.DST_ALPHA,[hC]:n.ONE_MINUS_SRC_COLOR,[GE]:n.ONE_MINUS_SRC_ALPHA,[_C]:n.ONE_MINUS_DST_COLOR,[mC]:n.ONE_MINUS_DST_ALPHA,[xC]:n.CONSTANT_COLOR,[SC]:n.ONE_MINUS_CONSTANT_COLOR,[yC]:n.CONSTANT_ALPHA,[MC]:n.ONE_MINUS_CONSTANT_ALPHA};function pt(D,J,j,me,le,ge,ae,_e,re,te){if(D===Go){_===!0&&(ke(n.BLEND),_=!1);return}if(_===!1&&(ve(n.BLEND),_=!0),D!==sC){if(D!==p||te!==R){if((m!==wa||E!==wa)&&(n.blendEquation(n.FUNC_ADD),m=wa,E=wa),te)switch(D){case Mu:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Im:n.blendFunc(n.ONE,n.ONE);break;case ax:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lx:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:gt("WebGLState: Invalid blending: ",D);break}else switch(D){case Mu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Im:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ax:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lx:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",D);break}y=null,S=null,T=null,v=null,M.set(0,0,0),P=0,p=D,R=te}return}le=le||J,ge=ge||j,ae=ae||me,(J!==m||le!==E)&&(n.blendEquationSeparate(Oe[J],Oe[le]),m=J,E=le),(j!==y||me!==S||ge!==T||ae!==v)&&(n.blendFuncSeparate(ze[j],ze[me],ze[ge],ze[ae]),y=j,S=me,T=ge,v=ae),(_e.equals(M)===!1||re!==P)&&(n.blendColor(_e.r,_e.g,_e.b,re),M.copy(_e),P=re),p=D,R=!1}function ct(D,J){D.side===is?ke(n.CULL_FACE):ve(n.CULL_FACE);let j=D.side===Ei;J&&(j=!j),Q(j),D.blending===Mu&&D.transparent===!1?pt(Go):pt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);const me=D.stencilWrite;a.setTest(me),me&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),At(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(D){N!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),N=D)}function et(D){D!==nC?(ve(n.CULL_FACE),D!==I&&(D===ox?n.cullFace(n.BACK):D===iC?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ke(n.CULL_FACE),I=D}function rn(D){D!==H&&(k&&n.lineWidth(D),H=D)}function At(D,J,j){D?(ve(n.POLYGON_OFFSET_FILL),(L!==J||V!==j)&&(L=J,V=j,o.getReversed()&&(J=-J,j=-j),n.polygonOffset(J,j))):ke(n.POLYGON_OFFSET_FILL)}function st(D){D?ve(n.SCISSOR_TEST):ke(n.SCISSOR_TEST)}function Yt(D){D===void 0&&(D=n.TEXTURE0+X-1),C!==D&&(n.activeTexture(D),C=D)}function Jt(D,J,j){j===void 0&&(C===null?j=n.TEXTURE0+X-1:j=C);let me=Z[j];me===void 0&&(me={type:void 0,texture:void 0},Z[j]=me),(me.type!==D||me.texture!==J)&&(C!==j&&(n.activeTexture(j),C=j),n.bindTexture(D,J||Te[D]),me.type=D,me.texture=J)}function F(){const D=Z[C];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function _t(){try{n.compressedTexImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function ft(){try{n.compressedTexImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function Ve(){try{n.texSubImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function pe(){try{n.texSubImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function mt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function He(){try{n.texStorage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function b(){try{n.texStorage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function w(){try{n.texImage2D(...arguments)}catch(D){gt("WebGLState:",D)}}function G(){try{n.texImage3D(...arguments)}catch(D){gt("WebGLState:",D)}}function oe(D){return h[D]!==void 0?h[D]:n.getParameter(D)}function ie(D,J){h[D]!==J&&(n.pixelStorei(D,J),h[D]=J)}function de(D){q.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),q.copy(D))}function xe(D){ue.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ue.copy(D))}function W(D,J){let j=u.get(J);j===void 0&&(j=new WeakMap,u.set(J,j));let me=j.get(D);me===void 0&&(me=n.getUniformBlockIndex(J,D.name),n.uniformBlockBinding(J,me,me),j.set(D,me))}function ee(D,J,j){const le=u.get(J).get(D);l[le]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,le,j),l[le]=j)}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},h={},C=null,Z={},f={},l={},d=new WeakMap,g=[],x=null,_=!1,p=null,m=null,y=null,S=null,E=null,T=null,v=null,M=new ut(0,0,0),P=0,R=!1,N=null,I=null,H=null,L=null,V=null,q.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ve,disable:ke,bindFramebuffer:yt,drawBuffers:be,useProgram:We,setBlending:pt,setMaterial:ct,setFlipSided:Q,setCullFace:et,setLineWidth:rn,setPolygonOffset:At,setScissorTest:st,activeTexture:Yt,bindTexture:Jt,unbindTexture:F,compressedTexImage2D:_t,compressedTexImage3D:ft,texImage2D:w,texImage3D:G,pixelStorei:ie,getParameter:oe,updateUBOMapping:W,uniformBlockBinding:ee,texStorage2D:He,texStorage3D:b,texSubImage2D:Ve,texSubImage3D:pe,compressedTexSubImage2D:mt,compressedTexSubImage3D:Fe,scissor:de,viewport:xe,reset:fe}}function o2(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new $e,c=new WeakMap,h=new Set;let f;const d=new WeakMap,g=new Set,x=new FinalizationRegistry(b=>g.delete(b));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(b,w){return _?new OffscreenCanvas(b,w):Pd("canvas")}function m(b,w,G){let oe=1;const ie=He(b);if((ie.width>G||ie.height>G)&&(oe=G/Math.max(ie.width,ie.height)),oe<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const de=Math.floor(oe*ie.width),xe=Math.floor(oe*ie.height);f===void 0&&(f=p(de,xe));const W=w?p(de,xe):f;return W.width=de,W.height=xe,W.getContext("2d").drawImage(b,0,0,de,xe),Ge("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+de+"x"+xe+")."),W}else return"data"in b&&Ge("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),b;return b}function y(b){return b.generateMipmaps}function S(b){n.generateMipmap(b)}function E(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(b,w,G,oe,ie,de=!1){if(b!==null){if(n[b]!==void 0)return n[b];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let xe;oe&&(xe=e.get("EXT_texture_norm16"),xe||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=w;if(w===n.RED&&(G===n.FLOAT&&(W=n.R32F),G===n.HALF_FLOAT&&(W=n.R16F),G===n.UNSIGNED_BYTE&&(W=n.R8),G===n.UNSIGNED_SHORT&&xe&&(W=xe.R16_EXT),G===n.SHORT&&xe&&(W=xe.R16_SNORM_EXT)),w===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(W=n.R8UI),G===n.UNSIGNED_SHORT&&(W=n.R16UI),G===n.UNSIGNED_INT&&(W=n.R32UI),G===n.BYTE&&(W=n.R8I),G===n.SHORT&&(W=n.R16I),G===n.INT&&(W=n.R32I)),w===n.RG&&(G===n.FLOAT&&(W=n.RG32F),G===n.HALF_FLOAT&&(W=n.RG16F),G===n.UNSIGNED_BYTE&&(W=n.RG8),G===n.UNSIGNED_SHORT&&xe&&(W=xe.RG16_EXT),G===n.SHORT&&xe&&(W=xe.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(W=n.RG8UI),G===n.UNSIGNED_SHORT&&(W=n.RG16UI),G===n.UNSIGNED_INT&&(W=n.RG32UI),G===n.BYTE&&(W=n.RG8I),G===n.SHORT&&(W=n.RG16I),G===n.INT&&(W=n.RG32I)),w===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(W=n.RGB8UI),G===n.UNSIGNED_SHORT&&(W=n.RGB16UI),G===n.UNSIGNED_INT&&(W=n.RGB32UI),G===n.BYTE&&(W=n.RGB8I),G===n.SHORT&&(W=n.RGB16I),G===n.INT&&(W=n.RGB32I)),w===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(W=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(W=n.RGBA16UI),G===n.UNSIGNED_INT&&(W=n.RGBA32UI),G===n.BYTE&&(W=n.RGBA8I),G===n.SHORT&&(W=n.RGBA16I),G===n.INT&&(W=n.RGBA32I)),w===n.RGB&&(G===n.UNSIGNED_SHORT&&xe&&(W=xe.RGB16_EXT),G===n.SHORT&&xe&&(W=xe.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(W=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(W=n.R11F_G11F_B10F)),w===n.RGBA){const ee=de?Cd:ot.getTransfer(ie);G===n.FLOAT&&(W=n.RGBA32F),G===n.HALF_FLOAT&&(W=n.RGBA16F),G===n.UNSIGNED_BYTE&&(W=ee===Et?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&xe&&(W=xe.RGBA16_EXT),G===n.SHORT&&xe&&(W=xe.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(W=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(W=n.RGB5_A1)}return(W===n.R16F||W===n.R32F||W===n.RG16F||W===n.RG32F||W===n.RGBA16F||W===n.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function v(b,w){let G;return b?w===null||w===Wr||w===ml?G=n.DEPTH24_STENCIL8:w===kr?G=n.DEPTH32F_STENCIL8:w===Ju&&(G=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Wr||w===ml?G=n.DEPTH_COMPONENT24:w===kr?G=n.DEPTH_COMPONENT32F:w===Ju&&(G=n.DEPTH_COMPONENT16),G}function M(b,w){return y(b)===!0||b.isFramebufferTexture&&b.minFilter!==Dn&&b.minFilter!==mi?Math.log2(Math.max(w.width,w.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?w.mipmaps.length:1}function P(b){const w=new WeakRef(b);i.get(b).__ref=w,g.add(w),x.register(b,w,w)}function R(b){const w=i.get(b).__ref;w!==void 0&&(g.delete(w),x.unregister(w))}function N(b){H(b.target)}function I(b){L(b.target)}function H(b){b.removeEventListener("dispose",N),R(b),X(b),b.isVideoTexture&&c.delete(b),b.isHTMLTexture&&h.delete(b)}function L(b){b.removeEventListener("dispose",I),R(b),B(b)}function V(){for(const b of g){const w=b.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):H(w))}g.clear(),h.clear()}function X(b){const w=i.get(b);if(w.__webglInit===void 0)return;const G=b.source,oe=d.get(G);if(oe){const ie=oe[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&k(b),Object.keys(oe).length===0&&d.delete(G)}i.remove(b)}function k(b){const w=i.get(b);n.deleteTexture(w.__webglTexture);const G=b.source,oe=d.get(G);delete oe[w.__cacheKey],o.memory.textures--}function B(b){const w=i.get(b);w.__depthDisposeCallback&&w.__depthDisposeCallback();const G=b.depthTexture;if(G&&G.renderTarget===b&&H(G),b.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(w.__webglFramebuffer[ie]))for(let de=0;de<w.__webglFramebuffer[ie].length;de++)n.deleteFramebuffer(w.__webglFramebuffer[ie][de]);else n.deleteFramebuffer(w.__webglFramebuffer[ie]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ie])}else{if(Array.isArray(w.__webglFramebuffer))for(let ie=0;ie<w.__webglFramebuffer.length;ie++)n.deleteFramebuffer(w.__webglFramebuffer[ie]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ie=0;ie<w.__webglColorRenderbuffer.length;ie++)w.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ie]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const oe=b.textures;for(let ie=0,de=oe.length;ie<de;ie++){const xe=i.get(oe[ie]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),o.memory.textures--),i.remove(oe[ie])}i.remove(b)}let O=0;function C(){O=0}function Z(){return O}function ce(b){O=b}function Ue(){const b=O;return b>=r.maxTextures&&Ge("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+r.maxTextures),O+=1,b}function q(b){const w=[];return w.push(b.wrapS),w.push(b.wrapT),w.push(b.wrapR||0),w.push(b.magFilter),w.push(b.minFilter),w.push(b.anisotropy),w.push(b.internalFormat),w.push(b.format),w.push(b.type),w.push(b.generateMipmaps),w.push(b.mipmapsAutoUpdate),w.push(b.premultiplyAlpha),w.push(b.flipY),w.push(b.unpackAlignment),w.push(b.colorSpace),w.join()}function ue(b,w){const G=i.get(b);if(b.isVideoTexture&&mt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&G.__version!==b.version){const oe=b.image;if(oe===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(G,b,w);return}}else b.isExternalTexture&&(G.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+w)}function Se(b,w){const G=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&G.__version!==b.version){ct(G,b,w);return}else b.isExternalTexture&&(G.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+w)}function Te(b,w){const G=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&G.__version!==b.version){ct(G,b,w);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+w)}function ve(b,w){const G=i.get(b);if(b.version>0&&G.__version!==b.version){Q(G,b,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+w)}const ke={[Gm]:n.REPEAT,[as]:n.CLAMP_TO_EDGE,[Vm]:n.MIRRORED_REPEAT},yt={[Dn]:n.NEAREST,[wC]:n.NEAREST_MIPMAP_NEAREST,[Wc]:n.NEAREST_MIPMAP_LINEAR,[mi]:n.LINEAR,[$h]:n.LINEAR_MIPMAP_NEAREST,[Vs]:n.LINEAR_MIPMAP_LINEAR},be={[bC]:n.NEVER,[aT]:n.ALWAYS,[PC]:n.LESS,[sT]:n.LEQUAL,[LC]:n.EQUAL,[oT]:n.GEQUAL,[DC]:n.GREATER,[NC]:n.NOTEQUAL};function We(b,w){if(w.type===kr&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===mi||w.magFilter===$h||w.magFilter===Wc||w.magFilter===Vs||w.minFilter===mi||w.minFilter===$h||w.minFilter===Wc||w.minFilter===Vs)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,ke[w.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,ke[w.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,ke[w.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,yt[w.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,yt[w.minFilter]),w.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,be[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Dn||w.minFilter!==Wc&&w.minFilter!==Vs||w.type===kr&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Oe(b,w){let G=!1;b.__webglInit===void 0&&(b.__webglInit=!0,w.addEventListener("dispose",N),P(w));const oe=w.source;let ie=d.get(oe);ie===void 0&&(ie={},d.set(oe,ie));const de=q(w);if(de!==b.__cacheKey){ie[de]===void 0&&(ie[de]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ie[de].usedTimes++;const xe=ie[b.__cacheKey];xe!==void 0&&(ie[b.__cacheKey].usedTimes--,xe.usedTimes===0&&k(w)),b.__cacheKey=de,b.__webglTexture=ie[de].texture}return G}function ze(b,w,G){return Math.floor(Math.floor(b/G)/w)}function pt(b,w,G,oe){const de=b.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,G,oe,w.data);else{de.sort((D,J)=>D.start-J.start);let xe=0;for(let D=1;D<de.length;D++){const J=de[xe],j=de[D],me=J.start+J.count,le=ze(j.start,w.width,4),ge=ze(J.start,w.width,4);j.start<=me+1&&le===ge&&ze(j.start+j.count-1,w.width,4)===le?J.count=Math.max(J.count,j.start+j.count-J.start):(++xe,de[xe]=j)}de.length=xe+1;const W=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let D=0,J=de.length;D<J;D++){const j=de[D],me=Math.floor(j.start/4),le=Math.ceil(j.count/4),ge=me%w.width,ae=Math.floor(me/w.width),_e=le,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(n.UNPACK_SKIP_ROWS,ae),t.texSubImage2D(n.TEXTURE_2D,0,ge,ae,_e,re,G,oe,w.data)}b.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,W),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function ct(b,w,G){let oe=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(oe=n.TEXTURE_3D);const ie=Oe(b,w),de=w.source;t.bindTexture(oe,b.__webglTexture,n.TEXTURE0+G);const xe=i.get(de);if(de.version!==xe.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const re=ot.getPrimaries(ot.workingColorSpace),te=w.colorSpace===Us?null:ot.getPrimaries(w.colorSpace),ye=w.colorSpace===Us||re===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let ee=m(w.image,!1,r.maxTextureSize);ee=Fe(w,ee);const fe=s.convert(w.format,w.colorSpace),D=s.convert(w.type);let J=T(w.internalFormat,fe,D,w.normalized,w.colorSpace,w.isVideoTexture);We(oe,w);let j;const me=w.mipmaps,le=w.isVideoTexture!==!0,ge=xe.__version===void 0||ie===!0,ae=de.dataReady,_e=M(w,ee);if(w.isDepthTexture)J=v(w.format===Ws,w.type),ge&&(le?t.texStorage2D(n.TEXTURE_2D,1,J,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,J,ee.width,ee.height,0,fe,D,null));else if(w.isDataTexture)if(me.length>0){le&&ge&&t.texStorage2D(n.TEXTURE_2D,_e,J,me[0].width,me[0].height);for(let re=0,te=me.length;re<te;re++)j=me[re],le?ae&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,j.width,j.height,fe,D,j.data):t.texImage2D(n.TEXTURE_2D,re,J,j.width,j.height,0,fe,D,j.data);w.generateMipmaps=!1}else le?(ge&&t.texStorage2D(n.TEXTURE_2D,_e,J,ee.width,ee.height),ae&&pt(w,ee,fe,D)):t.texImage2D(n.TEXTURE_2D,0,J,ee.width,ee.height,0,fe,D,ee.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){le&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,J,me[0].width,me[0].height,ee.depth);for(let re=0,te=me.length;re<te;re++)if(j=me[re],w.format!==Br)if(fe!==null)if(le){if(ae)if(w.layerUpdates.size>0){const ye=Nx(j.width,j.height,w.format,w.type);for(const ne of w.layerUpdates){const Ae=j.data.subarray(ne*ye/j.data.BYTES_PER_ELEMENT,(ne+1)*ye/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,ne,j.width,j.height,1,fe,Ae)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,j.width,j.height,ee.depth,fe,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,J,j.width,j.height,ee.depth,0,j.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,j.width,j.height,ee.depth,fe,D,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,J,j.width,j.height,ee.depth,0,fe,D,j.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{le&&ge&&t.texStorage2D(n.TEXTURE_2D,_e,J,me[0].width,me[0].height);for(let re=0,te=me.length;re<te;re++)j=me[re],w.format!==Br?fe!==null?le?ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,j.width,j.height,fe,j.data):t.compressedTexImage2D(n.TEXTURE_2D,re,J,j.width,j.height,0,j.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?ae&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,j.width,j.height,fe,D,j.data):t.texImage2D(n.TEXTURE_2D,re,J,j.width,j.height,0,fe,D,j.data)}else if(w.isDataArrayTexture)if(le){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,J,ee.width,ee.height,ee.depth),ae)if(w.layerUpdates.size>0){const re=Nx(ee.width,ee.height,w.format,w.type);for(const te of w.layerUpdates){const ye=ee.data.subarray(te*re/ee.data.BYTES_PER_ELEMENT,(te+1)*re/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,ee.width,ee.height,1,fe,D,ye)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,fe,D,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,J,ee.width,ee.height,ee.depth,0,fe,D,ee.data);else if(w.isData3DTexture)le?(ge&&t.texStorage3D(n.TEXTURE_3D,_e,J,ee.width,ee.height,ee.depth),ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,fe,D,ee.data)):t.texImage3D(n.TEXTURE_3D,0,J,ee.width,ee.height,ee.depth,0,fe,D,ee.data);else if(w.isFramebufferTexture){if(ge)if(le)t.texStorage2D(n.TEXTURE_2D,_e,J,ee.width,ee.height);else{let re=ee.width,te=ee.height;for(let ye=0;ye<_e;ye++)t.texImage2D(n.TEXTURE_2D,ye,J,re,te,0,fe,D,null),re>>=1,te>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){const re=n.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),ee.parentNode!==re){re.appendChild(ee),h.add(w),re.onpaint=te=>{const ye=te.changedElements;for(const ne of h)ye.includes(ne.image)&&(ne.needsUpdate=!0)},re.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ee);else{const ye=n.RGBA,ne=n.RGBA,Ae=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ye,ne,Ae,ee)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(le&&ge){const re=He(me[0]);t.texStorage2D(n.TEXTURE_2D,_e,J,re.width,re.height)}for(let re=0,te=me.length;re<te;re++)j=me[re],le?ae&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,fe,D,j):t.texImage2D(n.TEXTURE_2D,re,J,fe,D,j);w.generateMipmaps=!1}else if(le){if(ge){const re=He(ee);t.texStorage2D(n.TEXTURE_2D,_e,J,re.width,re.height)}ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,D,ee)}else t.texImage2D(n.TEXTURE_2D,0,J,fe,D,ee);y(w)&&w.mipmapsAutoUpdate===!0&&S(oe),xe.__version=de.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function Q(b,w,G){if(w.image.length!==6)return;const oe=Oe(b,w),ie=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+G);const de=i.get(ie);if(ie.version!==de.__version||oe===!0){t.activeTexture(n.TEXTURE0+G);const xe=ot.getPrimaries(ot.workingColorSpace),W=w.colorSpace===Us?null:ot.getPrimaries(w.colorSpace),ee=w.colorSpace===Us||xe===W?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const fe=w.isCompressedTexture||w.image[0].isCompressedTexture,D=w.image[0]&&w.image[0].isDataTexture,J=[];for(let ne=0;ne<6;ne++)!fe&&!D?J[ne]=m(w.image[ne],!0,r.maxCubemapSize):J[ne]=D?w.image[ne].image:w.image[ne],J[ne]=Fe(w,J[ne]);const j=J[0],me=s.convert(w.format,w.colorSpace),le=s.convert(w.type);let ge=T(w.internalFormat,me,le,w.normalized,w.colorSpace);const ae=w.isVideoTexture!==!0,_e=de.__version===void 0||oe===!0,re=ie.dataReady;let te=M(w,j);We(n.TEXTURE_CUBE_MAP,w);let ye;if(w.isDepthTexture){if(ge=v(w.format===Ws,w.type),_e)if(ae)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ge,j.width,j.height);else for(let ne=0;ne<6;ne++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ge,j.width,j.height,0,me,le,null)}else if(fe){ae&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,te,ge,j.width,j.height);for(let ne=0;ne<6;ne++){ye=J[ne].mipmaps;for(let Ae=0;Ae<ye.length;Ae++){const tt=ye[Ae];w.format!==Br?me!==null?ae?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,0,0,tt.width,tt.height,me,tt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,ge,tt.width,tt.height,0,tt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,0,0,tt.width,tt.height,me,le,tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae,ge,tt.width,tt.height,0,me,le,tt.data)}}}else{if(ye=w.mipmaps,ae&&_e){ye.length>0&&te++;const ne=He(J[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,te,ge,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(D){ae?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,J[ne].width,J[ne].height,me,le,J[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ge,J[ne].width,J[ne].height,0,me,le,J[ne].data);for(let Ae=0;Ae<ye.length;Ae++){const Ye=ye[Ae].image[ne].image;ae?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,0,0,Ye.width,Ye.height,me,le,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,ge,Ye.width,Ye.height,0,me,le,Ye.data)}}else{ae?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,me,le,J[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,ge,me,le,J[ne]);for(let Ae=0;Ae<ye.length;Ae++){const tt=ye[Ae];ae?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,0,0,me,le,tt.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Ae+1,ge,me,le,tt.image[ne])}}}y(w)&&w.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),de.__version=ie.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function et(b,w,G,oe,ie,de){const xe=s.convert(G.format,G.colorSpace),W=s.convert(G.type),ee=T(G.internalFormat,xe,W,G.normalized,G.colorSpace),fe=i.get(w),D=i.get(G);if(D.__renderTarget=w,!fe.__hasExternalTextures){const J=Math.max(1,w.width>>de),j=Math.max(1,w.height>>de);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,de,ee,J,j,w.depth,0,xe,W,null):t.texImage2D(ie,de,ee,J,j,0,xe,W,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),pe(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,ie,D.__webglTexture,0,Ve(w)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,ie,D.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function rn(b,w,G){if(n.bindRenderbuffer(n.RENDERBUFFER,b),w.depthBuffer){const oe=w.depthTexture,ie=oe&&oe.isDepthTexture?oe.type:null,de=v(w.stencilBuffer,ie),xe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pe(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve(w),de,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve(w),de,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,de,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xe,n.RENDERBUFFER,b)}else{const oe=w.textures;for(let ie=0;ie<oe.length;ie++){const de=oe[ie],xe=s.convert(de.format,de.colorSpace),W=s.convert(de.type),ee=T(de.internalFormat,xe,W,de.normalized,de.colorSpace);pe(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve(w),ee,w.width,w.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve(w),ee,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ee,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function At(b,w,G){const oe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=i.get(w.depthTexture);ie.__renderTarget=w;const de=oe?w.depthTexture.image[0]:w.depthTexture.image;(!ie.__webglTexture||de.width!==w.width||de.height!==w.height)&&(de.width=w.width,de.height=w.height,w.depthTexture.needsUpdate=!0),oe?ve(w.depthTexture,0):ue(w.depthTexture,0);const xe=ie.__webglTexture,W=Ve(w),ee=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,fe=w.depthTexture.format===Ws?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===uo)pe(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ee,xe,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,fe,ee,xe,0);else if(w.depthTexture.format===Ws)pe(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ee,xe,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,fe,ee,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(b){const w=i.get(b),G=b.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==b.depthTexture){const oe=b.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),oe){const ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,oe.removeEventListener("dispose",ie)};oe.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=oe}if(b.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let oe=0;oe<6;oe++)At(w.__webglFramebuffer[oe],b,oe);else b.texture.mipmaps.length>0?At(w.__webglFramebuffer[0],b,0):At(w.__webglFramebuffer,b,0);else if(G){w.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[oe]),w.__webglDepthbuffer[oe]===void 0)w.__webglDepthbuffer[oe]=n.createRenderbuffer(),rn(w.__webglDepthbuffer[oe],b,!1);else{const ie=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=w.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,de)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),rn(w.__webglDepthbuffer,b,!1);else{const ie=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(b,w,G){const oe=i.get(b);w!==void 0&&et(oe.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&st(b)}function Jt(b){const w=b.texture,G=i.get(b),oe=i.get(w);b.addEventListener("dispose",I),P(b);const ie=b.textures,de=b.isWebGLCubeRenderTarget===!0,xe=ie.length>1;if(xe||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=w.version,o.memory.textures++),de){G.__webglFramebuffer=[];for(let W=0;W<6;W++)if(w.mipmaps.length>0){G.__webglFramebuffer[W]=[];for(let ee=0;ee<w.mipmaps.length;ee++)G.__webglFramebuffer[W][ee]=n.createFramebuffer()}else G.__webglFramebuffer[W]=n.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let W=0;W<w.mipmaps.length;W++)G.__webglFramebuffer[W]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(xe)for(let W=0,ee=ie.length;W<ee;W++){const fe=i.get(ie[W]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),o.memory.textures++)}if(b.samples>0&&pe(b)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let W=0;W<ie.length;W++){const ee=ie[W];G.__webglColorRenderbuffer[W]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[W]);const fe=s.convert(ee.format,ee.colorSpace),D=s.convert(ee.type),J=T(ee.internalFormat,fe,D,ee.normalized,ee.colorSpace,b.isXRRenderTarget===!0),j=Ve(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,J,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.RENDERBUFFER,G.__webglColorRenderbuffer[W])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),rn(G.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),We(n.TEXTURE_CUBE_MAP,w);for(let W=0;W<6;W++)if(w.mipmaps.length>0)for(let ee=0;ee<w.mipmaps.length;ee++)et(G.__webglFramebuffer[W][ee],b,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,ee);else et(G.__webglFramebuffer[W],b,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);y(w)?S(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let W=0,ee=ie.length;W<ee;W++){const fe=ie[W],D=i.get(fe);let J=n.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(J=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,D.__webglTexture),We(J,fe),et(G.__webglFramebuffer,b,fe,n.COLOR_ATTACHMENT0+W,J,0),y(fe)&&S(J)}t.unbindTexture()}else{let W=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(W=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(W,oe.__webglTexture),We(W,w),w.mipmaps.length>0)for(let ee=0;ee<w.mipmaps.length;ee++)et(G.__webglFramebuffer[ee],b,w,n.COLOR_ATTACHMENT0,W,ee);else et(G.__webglFramebuffer,b,w,n.COLOR_ATTACHMENT0,W,0);y(w)?S(W):w.mipmaps.length>0&&n.texParameteri(W,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&st(b)}function F(b){const w=b.textures;for(let G=0,oe=w.length;G<oe;G++){const ie=w[G];if(y(ie)&&ie.mipmapsAutoUpdate===!0){const de=E(b),xe=i.get(ie).__webglTexture;t.bindTexture(de,xe),S(de),t.unbindTexture()}}}const _t=[];function ft(b){if(b.samples>0){if(pe(b)===!1){const w=b.textures,G=b.width,oe=b.height;let ie=n.COLOR_BUFFER_BIT;const de=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(b),W=w.length>1;if(W)for(let fe=0;fe<w.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let fe=0;fe<w.length;fe++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),W){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[fe]);const D=i.get(w[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,G,oe,0,0,G,oe,ie,n.NEAREST),l===!0&&(_t.length=0,_t.push(n.COLOR_ATTACHMENT0+fe),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&_t.push(de),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),W)for(let fe=0;fe<w.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,xe.__webglColorRenderbuffer[fe]);const D=i.get(w[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){const w=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Ve(b){return Math.min(r.maxSamples,b.samples)}function pe(b){const w=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function mt(b){const w=o.render.frame;c.get(b)!==w&&(c.set(b,w),b.update())}function Fe(b,w){const G=b.colorSpace,oe=b.format,ie=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||G!==Rd&&G!==Us&&(ot.getTransfer(G)===Et?(oe!==Br||ie!==rr)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",G)),w}function He(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(u.width=b.naturalWidth||b.width,u.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(u.width=b.displayWidth,u.height=b.displayHeight):(u.width=b.width,u.height=b.height),u}this.allocateTextureUnit=Ue,this.resetTextureUnits=C,this.getTextureUnits=Z,this.setTextureUnits=ce,this.setTexture2D=ue,this.setTexture2DArray=Se,this.setTexture3D=Te,this.setTextureCube=ve,this.rebindTextures=Yt,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=et,this.useMultisampledRTT=pe,this.dispose=V}function a2(n,e){function t(i,r=Us){let s;const o=ot.getTransfer(r);if(i===rr)return n.UNSIGNED_BYTE;if(i===Y_)return n.UNSIGNED_SHORT_4_4_4_4;if(i===q_)return n.UNSIGNED_SHORT_5_5_5_1;if(i===eT)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===tT)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jE)return n.BYTE;if(i===JE)return n.SHORT;if(i===Ju)return n.UNSIGNED_SHORT;if(i===X_)return n.INT;if(i===Wr)return n.UNSIGNED_INT;if(i===kr)return n.FLOAT;if(i===Ti)return n.HALF_FLOAT;if(i===nT)return n.ALPHA;if(i===iT)return n.RGB;if(i===Br)return n.RGBA;if(i===uo)return n.DEPTH_COMPONENT;if(i===Ws)return n.DEPTH_STENCIL;if(i===rT)return n.RED;if(i===$_)return n.RED_INTEGER;if(i===Jo)return n.RG;if(i===K_)return n.RG_INTEGER;if(i===Z_)return n.RGBA_INTEGER;if(i===Uf||i===Of||i===Ff||i===kf)if(o===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Uf)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Of)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ff)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kf)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Uf)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Of)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ff)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kf)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wm||i===Xm||i===Ym||i===qm)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Wm)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xm)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ym)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qm)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$m||i===Km||i===Zm||i===Qm||i===jm||i===wd||i===Jm)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===$m||i===Km)return o===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Zm)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Qm)return s.COMPRESSED_R11_EAC;if(i===jm)return s.COMPRESSED_SIGNED_R11_EAC;if(i===wd)return s.COMPRESSED_RG11_EAC;if(i===Jm)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===eg||i===tg||i===ng||i===ig||i===rg||i===sg||i===og||i===ag||i===lg||i===ug||i===cg||i===fg||i===dg||i===hg)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===eg)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tg)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ng)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ig)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rg)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sg)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===og)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ag)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lg)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ug)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cg)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fg)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dg)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hg)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pg||i===mg||i===gg)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===pg)return o===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mg)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gg)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_g||i===vg||i===Ad||i===xg)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===_g)return s.COMPRESSED_RED_RGTC1_EXT;if(i===vg)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ad)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xg)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ml?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const l2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u2=`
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

}`;class c2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new gT(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Gi({vertexShader:l2,fragmentShader:u2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vs(new nh(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class f2 extends ra{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,h=null,f=null,d=null,g=null;const x=typeof XRWebGLBinding<"u",_=new c2,p={},m=t.getContextAttributes();let y=null,S=null;const E=[],T=[],v=new $e;let M=null,P=null;const R=new yr;R.viewport=new Zt;const N=new yr;N.viewport=new Zt;const I=[R,N],H=new xb;let L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ue=E[q];return ue===void 0&&(ue=new ip,E[q]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(q){let ue=E[q];return ue===void 0&&(ue=new ip,E[q]=ue),ue.getGripSpace()},this.getHand=function(q){let ue=E[q];return ue===void 0&&(ue=new ip,E[q]=ue),ue.getHandSpace()};function X(q){const ue=T.indexOf(q.inputSource);if(ue===-1)return;const Se=E[ue];Se!==void 0&&(Se.update(q.inputSource,q.frame,u||o),Se.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",B);for(let q=0;q<E.length;q++){const ue=T[q];ue!==null&&(T[q]=null,E[q].disconnect(ue))}L=null,V=null,_.reset();for(const q in p)delete p[q];if(e.setRenderTarget(y),d=null,f=null,h=null,r=null,S=null,Ue.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),P!==null){const q=P.camera;q.fov=P.fov,q.zoom=P.zoom,q.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(q){u=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",k),r.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Te=null,ve=null;m.depth&&(ve=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=m.stencil?Ws:uo,Te=m.stencil?ml:Wr);const ke={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(ke),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new wi(f.textureWidth,f.textureHeight,{format:Br,type:rr,depthTexture:new gl(f.textureWidth,f.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Se={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Se),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new wi(d.framebufferWidth,d.framebufferHeight,{format:Br,type:rr,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),Ue.setContext(r),Ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function B(q){for(let ue=0;ue<q.removed.length;ue++){const Se=q.removed[ue],Te=T.indexOf(Se);Te>=0&&(T[Te]=null,E[Te].disconnect(Se))}for(let ue=0;ue<q.added.length;ue++){const Se=q.added[ue];let Te=T.indexOf(Se);if(Te===-1){for(let ke=0;ke<E.length;ke++)if(ke>=T.length){T.push(Se),Te=ke;break}else if(T[ke]===null){T[ke]=Se,Te=ke;break}if(Te===-1)break}const ve=E[Te];ve&&ve.connect(Se)}}function O(q,ue){ue===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ue.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ue=q.near,Se=q.far;_.texture!==null&&(_.depthNear>0&&(ue=_.depthNear),_.depthFar>0&&(Se=_.depthFar)),H.near=N.near=R.near=ue,H.far=N.far=R.far=Se,(L!==H.near||V!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),L=H.near,V=H.far),H.layers.mask=q.layers.mask|6,R.layers.mask=H.layers.mask&-5,N.layers.mask=H.layers.mask&-3;const Te=q.parent,ve=H.cameras;O(H,Te);for(let ke=0;ke<ve.length;ke++)O(ve[ke],Te);H.projectionMatrix.copy(R.projectionMatrix),H.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&q.isPerspectiveCamera&&(P={camera:q,fov:q.fov,zoom:q.zoom}),C(q,H,Te)};function C(q,ue,Se){Se===null?q.matrix.copy(ue.matrixWorld):(q.matrix.copy(Se.matrixWorld),q.matrix.invert(),q.matrix.multiply(ue.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ue.projectionMatrix),q.projectionMatrixInverse.copy(ue.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Sg*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(H)},this.getCameraTexture=function(q){return p[q]};let Z=null;function ce(q,ue){if(c=ue.getViewerPose(u||o),g=ue,c!==null){const Se=c.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let Te=!1;Se.length!==H.cameras.length&&(H.cameras.length=0,Te=!0);for(let be=0;be<Se.length;be++){const We=Se[be];let Oe=null;if(d!==null)Oe=d.getViewport(We);else{const pt=h.getViewSubImage(f,We);Oe=pt.viewport,be===0&&(e.setRenderTargetTextures(S,pt.colorTexture,pt.depthStencilTexture),e.setRenderTarget(S))}let ze=I[be];ze===void 0&&(ze=new yr,ze.layers.enable(be),ze.viewport=new Zt,I[be]=ze),ze.matrix.fromArray(We.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(We.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),be===0&&(H.matrix.copy(ze.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Te===!0&&H.cameras.push(ze)}const ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();const be=h.getDepthInformation(Se[0]);be&&be.isValid&&be.texture&&_.init(be,r.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let be=0;be<Se.length;be++){const We=Se[be].camera;if(We){let Oe=p[We];Oe||(Oe=new gT,p[We]=Oe);const ze=h.getCameraImage(We);Oe.sourceTexture=ze}}}}for(let Se=0;Se<E.length;Se++){const Te=T[Se],ve=E[Se];Te!==null&&ve!==void 0&&ve.update(Te,ue,u||o)}Z&&Z(q,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),g=null}const Ue=new ST;Ue.setAnimationLoop(ce),this.setAnimationLoop=function(q){Z=q},this.dispose=function(){}}}const d2=new jt,PT=new Xe;PT.set(-1,0,0,0,1,0,0,0,1);function h2(n,e){function t(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function i(_,p){p.color.getRGB(_.fogColor.value,_T(n)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function r(_,p,m,y,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(_,p):p.isMeshLambertMaterial?(s(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(_,p),h(_,p)):p.isMeshPhongMaterial?(s(_,p),c(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(_,p),f(_,p),p.isMeshPhysicalMaterial&&d(_,p,S)):p.isMeshMatcapMaterial?(s(_,p),g(_,p)):p.isMeshDepthMaterial?s(_,p):p.isMeshDistanceMaterial?(s(_,p),x(_,p)):p.isMeshNormalMaterial?s(_,p):p.isLineBasicMaterial?(o(_,p),p.isLineDashedMaterial&&a(_,p)):p.isPointsMaterial?l(_,p,m,y):p.isSpriteMaterial?u(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,t(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===Ei&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,t(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===Ei&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,t(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,t(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);const m=e.get(p),y=m.envMap,S=m.envMapRotation;y&&(_.envMap.value=y,_.envMapRotation.value.setFromMatrix4(d2.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(PT),_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,_.aoMapTransform))}function o(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform))}function a(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function l(_,p,m,y){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*m,_.scale.value=y*.5,p.map&&(_.map.value=p.map,t(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function u(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function c(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function h(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function f(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function d(_,p,m){_.ior.value=p.ior,p.diffuseRoughness>0&&(_.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ei&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.retroreflectivity>0&&(_.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=m.texture,_.transmissionSamplerSize.value.set(m.width,m.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,p){p.matcap&&(_.matcap.value=p.matcap)}function x(_,p){const m=e.get(p).light;_.referencePosition.value.setFromMatrixPosition(m.matrixWorld),_.nearDistance.value=m.shadow.camera.near,_.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function p2(n,e,t,i){let r={},s={};function o(m,y){const S=y.program;i.uniformBlockBinding(m,S,r[m.id])}function a(m,y){let S=r[m.id];S===void 0&&(g(m),S=l(m),r[m.id]=S,m.addEventListener("dispose",_));const E=y.program;i.updateUBOMapping(m,E);const T=e.render.frame;s[m.id]!==T&&(u(m),s[m.id]=T)}function l(m){const y=n.createBuffer(),S=m.__size,E=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function u(m){const y=r[m.id],S=m.uniforms,E=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let T=0,v=S.length;T<v;T++){const M=S[T];if(Array.isArray(M))for(let P=0,R=M.length;P<R;P++)c(M[P],T,P,E);else c(M,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(m,y,S,E){if(f(m,y,S,E)===!0){const T=m.__offset,v=m.value;if(Array.isArray(v)){let M=0;for(let P=0;P<v.length;P++){const R=v[P],N=x(R,!0);h(R,m.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,m.__data)}}function h(m,y,S){typeof m=="number"||typeof m=="boolean"?y[S]=m:m.isMatrix3?(y[S]=m.elements[0],y[S+1]=m.elements[1],y[S+2]=m.elements[2],y[S+3]=0,y[S+4]=m.elements[3],y[S+5]=m.elements[4],y[S+6]=m.elements[5],y[S+7]=0,y[S+8]=m.elements[6],y[S+9]=m.elements[7],y[S+10]=m.elements[8],y[S+11]=0):ArrayBuffer.isView(m)?y.set(m.subarray(0,y.length-S),S):m.toArray(y,S)}function f(m,y,S,E){const T=m.value,v=y+"_"+S;if(Array.isArray(T)){E[v]===void 0&&(E[v]=[]);const M=E[v];let P=!1;for(let R=0;R<T.length;R++)d(T[R],M,R)===!0&&(P=!0);return P}return d(T,E,v)}function d(m,y,S){if(y[S]===void 0)return typeof m=="number"||typeof m=="boolean"?y[S]=m:ArrayBuffer.isView(m)?y[S]=m.slice():y[S]=m.clone(),!0;{const E=y[S];if(typeof m=="number"||typeof m=="boolean"){if(E!==m)return y[S]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(E.equals(m)===!1)return E.copy(m),!0}}return!1}function g(m){const y=m.uniforms;let S=0;const E=16;for(let v=0,M=y.length;v<M;v++){const P=Array.isArray(y[v])?y[v]:[y[v]];for(let R=0,N=P.length;R<N;R++){const I=P[R],H=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(y[v])||Array.isArray(I.value);let V=S;for(let k=0,B=H.length;k<B;k++){const O=H[k],C=x(O,L),Z=S%E,ce=Z%C.boundary,Ue=Z+ce;S+=ce,Ue!==0&&E-Ue<C.storage&&(S+=E-Ue),k===0&&(V=S),S+=C.storage}const X=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new X((S-V)/Float32Array.BYTES_PER_ELEMENT),I.__offset=V}}const T=S%E;return T>0&&(S+=E-T),m.__size=S,m.__cache={},this}function x(m,y){const S={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(S.boundary=4,S.storage=4):m.isVector2?(S.boundary=8,S.storage=8):m.isVector3||m.isColor?(S.boundary=16,S.storage=12):m.isVector4?(S.boundary=16,S.storage=16):m.isMatrix3?(S.boundary=16,S.storage=48):m.isMatrix4?(S.boundary=16,S.storage=64):m.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(S.boundary=16,S.storage=m.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",m),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function _(m){const y=m.target;y.removeEventListener("dispose",_),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(const m in r)n.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:p}}const m2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let br=null;function g2(){return br===null&&(br=new cb(m2,16,16,Jo,Ti),br.name="DFG_LUT",br.minFilter=mi,br.magFilter=mi,br.wrapS=as,br.wrapT=as,br.generateMipmaps=!1,br.needsUpdate=!0),br}class _2{constructor(e={}){const{canvas:t=OC(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=rr}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const x=d,_=new Set([Z_,K_,$_]),p=new Set([rr,Wr,Ju,ml,Y_,q_]),m=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let E=null,T=null;const v=[],M=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let N=!1,I=null,H=null,L=null,V=null;this._outputColorSpace=Oi;let X=0,k=0,B=null,O=-1,C=null;const Z=new Zt,ce=new Zt;let Ue=null;const q=new ut(0);let ue=0,Se=t.width,Te=t.height,ve=1,ke=null,yt=null;const be=new Zt(0,0,Se,Te),We=new Zt(0,0,Se,Te);let Oe=!1;const ze=new Ld,pt=new n0;let ct=!1,Q=!1;const et=new jt,rn=new $,At=new Zt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function Jt(){return B===null?ve:1}let F=i;function _t(A,U){return t.getContext(A,U)}let ft,Ve,pe,mt,Fe,He,b,w,G,oe,ie,de,xe,W,ee,fe,D,J,j,me,le,ge,ae;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${W_}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",ne,!1),F===null){const U="webgl2";if(F=_t(U,A),F===null)throw _t(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(A){throw t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),gt("WebGLRenderer: "+A.message),A}function _e(){ft=new S3(F),ft.init(),le=new a2(F,ft),Ve=new u3(F,ft,e,le),pe=new s2(F,ft),Ve.reversedDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),H=F.createFramebuffer(),L=F.createFramebuffer(),V=F.createFramebuffer(),mt=new E3(F),Fe=new XD,He=new o2(F,ft,pe,Fe,Ve,le,mt),b=new x3(R),w=new wb(F),ge=new a3(F,w),G=new y3(F,w,mt,ge),oe=new w3(F,G,w,ge,mt),J=new T3(F,Ve,He),ee=new c3(Fe),ie=new WD(R,b,ft,Ve,ge,ee),de=new h2(R,Fe),xe=new qD,W=new JD(ft),D=new o3(R,b,pe,oe,g,l),fe=new r2(R,oe,Ve),ae=new p2(F,mt,Ve,pe),j=new l3(F,ft,mt),me=new M3(F,ft,mt),mt.programs=ie.programs,R.capabilities=Ve,R.extensions=ft,R.properties=Fe,R.renderLists=xe,R.shadowMap=fe,R.state=pe,R.info=mt}x!==rr&&(P=new R3(x,t.width,t.height,a,r,s));const re=new f2(R,F);this.xr=re,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const A=ft.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ft.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(A){A!==void 0&&(ve=A,this.setSize(Se,Te,!1))},this.getSize=function(A){return A.set(Se,Te)},this.setSize=function(A,U,K=!0){if(re.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=A,Te=U,t.width=Math.floor(A*ve),t.height=Math.floor(U*ve),K===!0&&(t.style.width=A+"px",t.style.height=U+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(Se*ve,Te*ve).floor()},this.setDrawingBufferSize=function(A,U,K){Se=A,Te=U,ve=K,t.width=Math.floor(A*K),t.height=Math.floor(U*K),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(x===rr){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Z)},this.getViewport=function(A){return A.copy(be)},this.setViewport=function(A,U,K,z){A.isVector4?be.set(A.x,A.y,A.z,A.w):be.set(A,U,K,z),pe.viewport(Z.copy(be).multiplyScalar(Jt()).round())},this.getScissor=function(A){return A.copy(We)},this.setScissor=function(A,U,K,z){A.isVector4?We.set(A.x,A.y,A.z,A.w):We.set(A,U,K,z),pe.scissor(ce.copy(We).multiplyScalar(Jt()).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(A){pe.setScissorTest(Oe=A)},this.setOpaqueSort=function(A){ke=A},this.setTransparentSort=function(A){yt=A},this.getClearColor=function(A){return A.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,K=!0){let z=0;if(A){let Y=!1;if(B!==null){const Ee=B.texture.format;Y=_.has(Ee)}if(Y){const Ee=B.texture.type,De=p.has(Ee),Me=D.getClearColor(),Re=D.getClearAlpha(),Be=Me.r,qe=Me.g,it=Me.b;De?(m[0]=Be,m[1]=qe,m[2]=it,m[3]=Re,F.clearBufferuiv(F.COLOR,0,m)):(y[0]=Be,y[1]=qe,y[2]=it,y[3]=Re,F.clearBufferiv(F.COLOR,0,y))}else z|=F.COLOR_BUFFER_BIT}U&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),D.dispose(),xe.dispose(),W.dispose(),He.dispose(),Fe.dispose(),b.dispose(),oe.dispose(),G.dispose(),ge.dispose(),ae.dispose(),ie.dispose(),re.dispose(),re.removeEventListener("sessionstart",Rt),re.removeEventListener("sessionend",xt),dn.stop()};function te(A){A.preventDefault(),dx("WebGLRenderer: Context Lost."),N=!0}function ye(){dx("WebGLRenderer: Context Restored."),N=!1;const A=mt.autoReset,U=fe.enabled,K=fe.autoUpdate,z=fe.needsUpdate,Y=fe.type;_e(),mt.autoReset=A,fe.enabled=U,fe.autoUpdate=K,fe.needsUpdate=z,fe.type=Y}function ne(A){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ae(A){const U=A.target;U.removeEventListener("dispose",Ae),tt(U)}function tt(A){Ye(A),Fe.remove(A)}function Ye(A){const U=Fe.get(A).programs;U!==void 0&&(U.forEach(function(K){ie.releaseProgram(K)}),A.isShaderMaterial&&ie.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,K,z,Y,Ee){U===null&&(U=st);const De=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Me=Qi(A,U,K,z,Y);pe.setMaterial(z,De);let Re=K.index,Be=1;if(z.wireframe===!0){if(Re=G.getWireframeAttribute(K),Re===void 0)return;Be=2}const qe=K.drawRange,it=K.attributes.position;let Ne=qe.start*Be,rt=(qe.start+qe.count)*Be;Ee!==null&&(Ne=Math.max(Ne,Ee.start*Be),rt=Math.min(rt,(Ee.start+Ee.count)*Be)),Re!==null?(Ne=Math.max(Ne,0),rt=Math.min(rt,Re.count)):it!=null&&(Ne=Math.max(Ne,0),rt=Math.min(rt,it.count));const an=rt-Ne;if(an<0||an===1/0)return;ge.setup(Y,z,Me,K,Re);let Lt,bt=j;if(Re!==null&&(Lt=w.get(Re),bt=me,bt.setIndex(Lt)),Y.isMesh)z.wireframe===!0?(pe.setLineWidth(z.wireframeLinewidth*Jt()),bt.setMode(F.LINES)):bt.setMode(F.TRIANGLES);else if(Y.isLine){let Fn=z.linewidth;Fn===void 0&&(Fn=1),pe.setLineWidth(Fn*Jt()),Y.isLineSegments?bt.setMode(F.LINES):Y.isLineLoop?bt.setMode(F.LINE_LOOP):bt.setMode(F.LINE_STRIP)}else Y.isPoints?bt.setMode(F.POINTS):Y.isSprite&&bt.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))bt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Fn=Y._multiDrawStarts,Ie=Y._multiDrawCounts,Qn=Y._multiDrawCount,vt=Re?w.get(Re).bytesPerElement:1,mo=Fe.get(z).currentProgram.getUniforms();for(let kn=0;kn<Qn;kn++)mo.setValue(F,"_gl_DrawID",kn),bt.render(Fn[kn]/vt,Ie[kn])}else if(Y.isInstancedMesh)bt.renderInstances(Ne,an,Y.count);else if(K.isInstancedBufferGeometry){const Fn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ie=Math.min(K.instanceCount,Fn);bt.renderInstances(Ne,an,Ie)}else bt.render(Ne,an)};function Ut(A,U,K,z){I!==null&&A.isNodeMaterial&&I.setObject(z,A),ct===!0&&ee.setState(A,K,!1),A.transparent===!0&&A.side===is&&A.forceSinglePass===!1?(A.side=Ei,A.needsUpdate=!0,bi(A,U,z),A.side=jo,A.needsUpdate=!0,bi(A,U,z),A.side=is):bi(A,U,z)}this.compile=function(A,U,K=null){K===null&&(K=A),I!==null&&I.renderStart(A,U,K),T=W.get(K),T.init(U),M.push(T),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),A!==K&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),T.setupLights(),I!==null&&I.updateLights(T.state.lightsArray),Q=this.localClippingEnabled,ct=ee.init(this.clippingPlanes,Q),ct===!0&&ee.setGlobalState(this.clippingPlanes,U),I!==null&&fe.render(T.state.shadowsArray,K,U);const z=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Ee=Y.material;if(Ee)if(Array.isArray(Ee))for(let De=0;De<Ee.length;De++){const Me=Ee[De];Ut(Me,K,U,Y),z.add(Me)}else Ut(Ee,K,U,Y),z.add(Ee)}),T=M.pop(),I!==null&&I.renderEnd(),z},this.compileAsync=function(A,U,K=null){const z=this.compile(A,U,K);return new Promise(Y=>{function Ee(){if(z.forEach(function(De){const Re=Fe.get(De).currentProgram;(Re===void 0||Re.isReady())&&z.delete(De)}),z.size===0){Y(A);return}setTimeout(Ee,10)}ft.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let sn=null;function Ot(A){sn&&sn(A)}function Rt(){dn.stop()}function xt(){dn.start()}const dn=new ST;dn.setAnimationLoop(Ot),typeof self<"u"&&dn.setContext(self),this.setAnimationLoop=function(A){sn=A,re.setAnimationLoop(A),A===null?dn.stop():dn.start()},re.addEventListener("sessionstart",Rt),re.addEventListener("sessionend",xt),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;I!==null&&I.renderStart(A,U);const K=re.enabled===!0&&re.isPresenting===!0,z=P!==null&&(B===null||K)&&P.begin(R,B);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(U),U=re.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,U,B),T=W.get(A,M.length),T.init(U),T.state.textureUnits=He.getTextureUnits(),M.push(T),et.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?pt.setFromArrayCamera(U):ze.setFromProjectionMatrix(et,Er,U.reversedDepth),Q=this.localClippingEnabled,ct=ee.init(this.clippingPlanes,Q),E=xe.get(A,v.length),E.init(),v.push(E),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){const De=R.xr.getDepthSensingMesh();De!==null&&Ct(De,U,-1/0,R.sortObjects)}Ct(A,U,0,R.sortObjects),E.finish(),I!==null&&I.updateLights(T.state.lightsArray),R.sortObjects===!0&&E.sort(ke,yt),Yt=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Yt&&D.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),ct===!0&&ee.beginShadows();const Y=T.state.shadowsArray;if(fe.render(Y,A,U),ct===!0&&ee.endShadows(),(z&&P.hasRenderPass())===!1){const De=E.opaque,Me=E.transmissive;if(T.setupLights(),U.isArrayCamera){const Re=U.cameras;if(Me.length>0)for(let Be=0,qe=Re.length;Be<qe;Be++){const it=Re[Be];Ci(De,Me,A,it)}Yt&&D.render(A);for(let Be=0,qe=Re.length;Be<qe;Be++){const it=Re[Be];On(E,A,it,it.viewport)}}else Me.length>0&&Ci(De,Me,A,U),Yt&&D.render(A),On(E,A,U)}B!==null&&k===0&&(He.updateMultisampleRenderTarget(B),He.updateRenderTargetMipmap(B)),z&&P.end(R),A.isScene===!0&&A.onAfterRender(R,A,U),ge.resetDefaultState(),O=-1,C=null,M.pop(),M.length>0?(T=M[M.length-1],He.setTextureUnits(T.state.textureUnits),ct===!0&&ee.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,I!==null&&I.renderEnd()};function Ct(A,U,K,z){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){const De=U.isArrayCamera?pt:ze;if(!A.frustumCulled||A.intersectsFrustum(De)){z&&At.setFromMatrixPosition(A.matrixWorld).applyMatrix4(et);const Me=oe.update(A),Re=A.material;Re.visible&&E.push(A,Me,Re,K,At.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){const De=U.isArrayCamera?pt:ze;if(!A.frustumCulled||A.intersectsFrustum(De)){const Me=oe.update(A),Re=A.material;if(z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),At.copy(A.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),At.copy(Me.boundingSphere.center)),At.applyMatrix4(A.matrixWorld).applyMatrix4(et)),Array.isArray(Re)){const Be=Me.groups;for(let qe=0,it=Be.length;qe<it;qe++){const Ne=Be[qe],rt=Re[Ne.materialIndex];rt&&rt.visible&&E.push(A,Me,rt,K,At.z,Ne,U)}}else Re.visible&&E.push(A,Me,Re,K,At.z,null,U)}}}const Ee=A.children;for(let De=0,Me=Ee.length;De<Me;De++)Ct(Ee[De],U,K,z)}function On(A,U,K,z){const{opaque:Y,transmissive:Ee,transparent:De}=A;T.setupLightsView(K),ct===!0&&ee.setGlobalState(R.clippingPlanes,K),z&&pe.viewport(Z.copy(z)),Y.length>0&&qt(Y,U,K),Ee.length>0&&qt(Ee,U,K),De.length>0&&qt(De,U,K),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Ci(A,U,K,z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){const Ne=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new wi(1,1,{generateMipmaps:!0,type:Ne?Ti:rr,minFilter:Vs,samples:Math.max(4,Ve.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}const Ee=T.state.transmissionRenderTarget[z.id],De=z.viewport||Z;Ee.setSize(De.z*R.transmissionResolutionScale,De.w*R.transmissionResolutionScale);const Me=R.getRenderTarget(),Re=R.getActiveCubeFace(),Be=R.getActiveMipmapLevel();R.setRenderTarget(Ee),R.getClearColor(q),ue=R.getClearAlpha(),ue<1&&R.setClearColor(16777215,.5),R.clear(),Yt&&D.render(K);const qe=R.toneMapping;R.toneMapping=cs;const it=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),ct===!0&&ee.setGlobalState(R.clippingPlanes,z),qt(A,K,z),He.updateMultisampleRenderTarget(Ee),He.updateRenderTargetMipmap(Ee),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let rt=0,an=U.length;rt<an;rt++){const Lt=U[rt],{object:bt,geometry:Fn,material:Ie,group:Qn}=Lt;if(Ie.side===is&&bt.layers.test(z.layers)){const vt=Ie.side;Ie.side=Ei,Ie.needsUpdate=!0,on(bt,K,z,Fn,Ie,Qn),Ie.side=vt,Ie.needsUpdate=!0,Ne=!0}}Ne===!0&&(He.updateMultisampleRenderTarget(Ee),He.updateRenderTargetMipmap(Ee))}R.setRenderTarget(Me,Re,Be),R.setClearColor(q,ue),it!==void 0&&(z.viewport=it),R.toneMapping=qe}function qt(A,U,K){const z=U.isScene===!0?U.overrideMaterial:null;for(let Y=0,Ee=A.length;Y<Ee;Y++){const De=A[Y],{object:Me,geometry:Re,group:Be}=De;let qe=De.material;qe.allowOverride===!0&&z!==null&&(qe=z),Me.layers.test(K.layers)&&on(Me,U,K,Re,qe,Be)}}function on(A,U,K,z,Y,Ee){I!==null&&Y.isNodeMaterial&&I.setObject(A,Y),A.onBeforeRender(R,U,K,z,Y,Ee),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(R,U,K,z,A,Ee),Y.transparent===!0&&Y.side===is&&Y.forceSinglePass===!1?(Y.side=Ei,Y.needsUpdate=!0,R.renderBufferDirect(K,U,z,Y,A,Ee),Y.side=jo,Y.needsUpdate=!0,R.renderBufferDirect(K,U,z,Y,A,Ee),Y.side=is):R.renderBufferDirect(K,U,z,Y,A,Ee),A.onAfterRender(R,U,K,z,Y,Ee)}function hn(A){let U=0;for(const K of A)K.texture!==null&&U++;return U}function bi(A,U,K){U.isScene!==!0&&(U=st);const z=Fe.get(A),Y=T.state.lights,Ee=T.state.shadowsArray,De=Y.state.version,Me=ie.getParameters(A,Y.state,Ee,U,K,T.state.lightProbeGridArray),Re=ie.getProgramCacheKey(Me);let Be=z.programs;z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;const qe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;z.envMap=b.get(A.envMap||z.environment,qe),z.envMapRotation=z.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Be===void 0&&(A.addEventListener("dispose",Ae),Be=new Map,z.programs=Be,z.programVariants=new Map);let it=Be.get(Re);if(it!==void 0){if(z.currentProgram===it&&z.lightsStateVersion===De)return $t(A,Me),it}else Me.uniforms=ie.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,K,Me),A.onBeforeCompile(Me,R),it=ie.acquireProgram(Me,Re),Be.set(Re,it),z.uniforms=Me.uniforms;const Ne=z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ne.clippingPlanes=ee.uniform),$t(A,Me),z.needsLights=dc(A),z.lightsStateVersion=De,z.needsLights&&(Ne.ambientLightColor.value=Y.state.ambient,Ne.lightProbe.value=Y.state.probe,Ne.sunLights.value=Y.state.sun,Ne.sunLightShadows.value=Y.state.sunShadow,Ne.directionalLights.value=Y.state.directional,Ne.directionalLightShadows.value=Y.state.directionalShadow,Ne.spotLights.value=Y.state.spot,Ne.spotLightShadows.value=Y.state.spotShadow,Ne.rectAreaLights.value=Y.state.rectArea,Ne.ltc_1.value=Y.state.rectAreaLTC1,Ne.ltc_2.value=Y.state.rectAreaLTC2,Ne.pointLights.value=Y.state.point,Ne.pointLightShadows.value=Y.state.pointShadow,Ne.hemisphereLights.value=Y.state.hemi,Ne.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ne.sunShadowCascade.value=Y.state.sunShadowCascade,Ne.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ne.spotLightMatrix.value=Y.state.spotLightMatrix,Ne.spotLightMap.value=Y.state.spotLightMap,Ne.pointShadowMatrix.value=Y.state.pointShadowMatrix),z.numLightProbeGrids=hn(T.state.lightProbeGridArray),z.currentProgram=it,z.uniformsList=null,it}function sa(A,U,K,z,Y){const Ee=Fe.get(A),De=Ee.currentProgram.id+","+z+","+Y;let Me=Ee.programVariants.get(De);return Me===void 0?(Me=bi(A,U,K),Ee.programVariants.set(De,Me)):(Ee.currentProgram=Me,Ee.uniformsList=null,Ee.outputColorSpace=z,Ee.toneMapping=Y),Me}function pn(A){if(A.uniformsList===null){const U=A.currentProgram.getUniforms();A.uniformsList=zf.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function $t(A,U){const K=Fe.get(A);K.outputColorSpace=U.outputColorSpace,K.batching=U.batching,K.batchingColor=U.batchingColor,K.instancing=U.instancing,K.instancingColor=U.instancingColor,K.instancingMorph=U.instancingMorph,K.skinning=U.skinning,K.morphTargets=U.morphTargets,K.morphNormals=U.morphNormals,K.morphColors=U.morphColors,K.morphTargetsCount=U.morphTargetsCount,K.numClippingPlanes=U.numClippingPlanes,K.numIntersection=U.numClipIntersection,K.vertexAlphas=U.vertexAlphas,K.vertexTangents=U.vertexTangents,K.toneMapping=U.toneMapping}function Qi(A,U,K,z,Y){U.isScene!==!0&&(U=st),He.resetTextureUnits();const Ee=U.fog,De=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,Me=B===null?R.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ot.workingColorSpace,Re=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Be=b.get(z.envMap||De,Re),qe=z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,it=!!K.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ne=!!K.morphAttributes.position,rt=!!K.morphAttributes.normal,an=!!K.morphAttributes.color;let Lt=cs;z.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Lt=R.toneMapping);const bt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Fn=bt!==void 0?bt.length:0,Ie=Fe.get(z),Qn=T.state.lights;if(ct===!0&&(Q===!0||A!==C)){const Bt=A===C&&z.id===O;ee.setState(z,A,Bt)}let vt=!1,mo=!1;z.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==Qn.state.version||Y.isBatchedMesh&&Ie.batching===!1||!Y.isBatchedMesh&&Ie.batching===!0||Y.isBatchedMesh&&Ie.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ie.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ie.instancing===!1||!Y.isInstancedMesh&&Ie.instancing===!0||Y.isSkinnedMesh&&Ie.skinning===!1||!Y.isSkinnedMesh&&Ie.skinning===!0||Y.isInstancedMesh&&Ie.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ie.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ie.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ie.instancingMorph===!1&&Y.morphTexture!==null||Ie.envMap!==Be||z.fog===!0&&Ie.fog!==Ee||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ee.numPlanes||Ie.numIntersection!==ee.numIntersection)||Ie.vertexAlphas!==qe||Ie.vertexTangents!==it||Ie.morphTargets!==Ne||Ie.morphNormals!==rt||Ie.morphColors!==an||Ie.morphTargetsCount!==Fn||Ie.numLightProbeGrids!==hn(T.state.lightProbeGridArray)?vt=!0:(Ie.outputColorSpace!==Me||Ie.toneMapping!==Lt)&&(mo=!0):(vt=!0,Ie.__version=z.version);let kn=Ie.currentProgram;(vt===!0||mo===!0)&&(kn=mo===!0?sa(z,U,Y,Me,Lt):bi(z,U,Y),I&&z.isNodeMaterial&&I.onUpdateProgram(z,kn,Ie));let hc=!1,Ms=!1,go=!1;const dt=kn.getUniforms(),bn=Ie.uniforms;if(pe.useProgram(kn.program)&&(hc=!0,Ms=!0,go=!0),z.id!==O&&(O=z.id,Ms=!0),hc||C!==A){pe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),dt.setValue(F,"projectionMatrix",A.projectionMatrix),dt.setValue(F,"viewMatrix",A.matrixWorldInverse);const yn=dt.map.cameraPosition;yn!==void 0&&yn.setValue(F,rn.setFromMatrixPosition(A.matrixWorld)),Ve.logarithmicDepthBuffer&&dt.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&dt.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),C!==A&&(C=A,Ms=!0,go=!0)}if(Ie.needsLights&&(Qn.state.sunShadowMap.length>0&&dt.setValue(F,"sunShadowMap",Qn.state.sunShadowMap,He),Qn.state.directionalShadowMap.length>0&&dt.setValue(F,"directionalShadowMap",Qn.state.directionalShadowMap,He),Qn.state.spotShadowMap.length>0&&dt.setValue(F,"spotShadowMap",Qn.state.spotShadowMap,He),Qn.state.pointShadowMap.length>0&&dt.setValue(F,"pointShadowMap",Qn.state.pointShadowMap,He)),Y.isSkinnedMesh){dt.setOptional(F,Y,"bindMatrix"),dt.setOptional(F,Y,"bindMatrixInverse");const Bt=Y.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),dt.setValue(F,"boneTexture",Bt.boneTexture,He))}Y.isBatchedMesh&&(dt.setOptional(F,Y,"batchingTexture"),dt.setValue(F,"batchingTexture",Y._matricesTexture,He),dt.setOptional(F,Y,"batchingIdTexture"),dt.setValue(F,"batchingIdTexture",Y._indirectTexture,He),dt.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&dt.setValue(F,"batchingColorTexture",Y._colorsTexture,He));const dr=K.morphAttributes;if((dr.position!==void 0||dr.normal!==void 0||dr.color!==void 0)&&J.update(Y,K,kn),(Ms||Ie.receiveShadow!==Y.receiveShadow)&&(Ie.receiveShadow=Y.receiveShadow,dt.setValue(F,"receiveShadow",Y.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(bn.envMapIntensity.value=U.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=g2()),Ms){if(dt.setValue(F,"toneMappingExposure",R.toneMappingExposure),Ie.needsLights&&Tl(bn,go),Ee&&z.fog===!0&&de.refreshFogUniforms(bn,Ee),de.refreshMaterialUniforms(bn,z,ve,Te,T.state.transmissionRenderTarget[A.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){const Bt=S;let yn=0;for(const Xr of T.state.lightProbeGridArray)Xr.texture!==null&&(Bt.textures[yn]=Xr.texture,Bt.min[yn]=Xr.boundingBox.min,Bt.max[yn]=Xr.boundingBox.max,Bt.resolution[yn]=Xr.resolution,yn++);for(const Xr in Bt)Bt[Xr].length=yn;bn.probesSH.value=Bt.textures,bn.probesMin.value=Bt.min,bn.probesMax.value=Bt.max,bn.probesResolution.value=Bt.resolution}zf.upload(F,pn(Ie),bn,He)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(zf.upload(F,pn(Ie),bn,He),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&dt.setValue(F,"center",Y.center),dt.setValue(F,"modelViewMatrix",Y.modelViewMatrix),dt.setValue(F,"normalMatrix",Y.normalMatrix),dt.setValue(F,"modelMatrix",Y.matrixWorld),z.uniformsGroups!==void 0){const Bt=z.uniformsGroups;for(let yn=0,Xr=Bt.length;yn<Xr;yn++){const f0=Bt[yn];ae.update(f0,kn),ae.bind(f0,kn)}}return kn}function Tl(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function dc(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(A,U,K){const z=Fe.get(A);z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Fe.get(A.texture).__webglTexture=U,Fe.get(A.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:K,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){const K=Fe.get(A);K.__webglFramebuffer=U,K.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,K=0){B=A,X=U,k=K;let z=null,Y=!1,Ee=!1;if(A){const Me=Fe.get(A);if(Me.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(F.FRAMEBUFFER,Me.__webglFramebuffer),Z.copy(A.viewport),ce.copy(A.scissor),Ue=A.scissorTest,pe.viewport(Z),pe.scissor(ce),pe.setScissorTest(Ue),O=-1;return}else if(Me.__webglFramebuffer===void 0)He.setupRenderTarget(A);else if(Me.__hasExternalTextures)He.rebindTextures(A,Fe.get(A.texture).__webglTexture,Fe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const qe=A.depthTexture;if(Me.__boundDepthTexture!==qe){if(qe!==null&&Fe.has(qe)&&(A.width!==qe.image.width||A.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(A)}}const Re=A.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(Ee=!0);const Be=Fe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Be[U])?z=Be[U][K]:z=Be[U],Y=!0):A.samples>0&&He.useMultisampledRTT(A)===!1?z=Fe.get(A).__webglMultisampledFramebuffer:Array.isArray(Be)?z=Be[K]:z=Be,Z.copy(A.viewport),ce.copy(A.scissor),Ue=A.scissorTest}else Z.copy(be).multiplyScalar(ve).floor(),ce.copy(We).multiplyScalar(ve).floor(),Ue=Oe;if(K!==0&&(z=H),pe.bindFramebuffer(F.FRAMEBUFFER,z)&&pe.drawBuffers(A,z),pe.viewport(Z),pe.scissor(ce),pe.setScissorTest(Ue),Y){const Me=Fe.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,Me.__webglTexture,K)}else if(Ee){const Me=U;for(let Re=0;Re<A.textures.length;Re++){const Be=Fe.get(A.textures[Re]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Re,Be.__webglTexture,K,Me)}}else if(A!==null&&K!==0){const Me=Fe.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Me.__webglTexture,K)}O=-1};function ys(A){const U=Fe.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=Ve.textureFormatReadable(A.format),U.__typeReadable=Ve.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,K,z,Y,Ee,De,Me=0){if(!(A&&A.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Re=Re[De],Array.isArray(Re)&&(Re=Re[0])),Re){pe.bindFramebuffer(F.FRAMEBUFFER,Re);try{const Be=A.textures[Me],qe=Be.format,it=Be.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Me);const Ne=ys(Be);if(Ne.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-z&&K>=0&&K<=A.height-Y&&F.readPixels(U,K,z,Y,le.convert(qe),le.convert(it),Ee)}finally{const Be=B!==null?Fe.get(B).__webglFramebuffer:null;pe.bindFramebuffer(F.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(A,U,K,z,Y,Ee,De,Me=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(Re=Re[De],Array.isArray(Re)&&(Re=Re[0])),Re)if(U>=0&&U<=A.width-z&&K>=0&&K<=A.height-Y){pe.bindFramebuffer(F.FRAMEBUFFER,Re);const Be=A.textures[Me],qe=Be.format,it=Be.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Me);const Ne=ys(Be);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const rt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,rt),F.bufferData(F.PIXEL_PACK_BUFFER,Ee.byteLength,F.STREAM_READ),F.readPixels(U,K,z,Y,le.convert(qe),le.convert(it),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const an=B!==null?Fe.get(B).__webglFramebuffer:null;pe.bindFramebuffer(F.FRAMEBUFFER,an);const Lt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await FC(F,Lt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,rt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ee),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(rt),F.deleteSync(Lt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,K=0){const z=Math.pow(2,-K),Y=Math.floor(A.image.width*z),Ee=Math.floor(A.image.height*z),De=U!==null?U.x:0,Me=U!==null?U.y:0;He.setTexture2D(A,0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,De,Me,Y,Ee),pe.unbindTexture()},this.copyTextureToTexture=function(A,U,K=null,z=null,Y=0,Ee=0){let De,Me,Re,Be,qe,it,Ne,rt,an;const Lt=A.isCompressedTexture?A.mipmaps[Ee]:A.image;if(K!==null)De=K.max.x-K.min.x,Me=K.max.y-K.min.y,Re=K.isBox3?K.max.z-K.min.z:1,Be=K.min.x,qe=K.min.y,it=K.isBox3?K.min.z:0;else{const dt=Math.pow(2,-Y);De=Math.floor(Lt.width*dt),Me=Math.floor(Lt.height*dt),A.isDataArrayTexture?Re=Lt.depth:A.isData3DTexture?Re=Math.floor(Lt.depth*dt):Re=1,Be=0,qe=0,it=0}z!==null?(Ne=z.x,rt=z.y,an=z.z):(Ne=0,rt=0,an=0);const bt=le.convert(U.format),Fn=le.convert(U.type);let Ie;U.isData3DTexture?(He.setTexture3D(U,0),Ie=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(He.setTexture2DArray(U,0),Ie=F.TEXTURE_2D_ARRAY):(He.setTexture2D(U,0),Ie=F.TEXTURE_2D),pe.activeTexture(F.TEXTURE0),pe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),pe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),pe.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const Qn=pe.getParameter(F.UNPACK_ROW_LENGTH),vt=pe.getParameter(F.UNPACK_IMAGE_HEIGHT),mo=pe.getParameter(F.UNPACK_SKIP_PIXELS),kn=pe.getParameter(F.UNPACK_SKIP_ROWS),hc=pe.getParameter(F.UNPACK_SKIP_IMAGES);pe.pixelStorei(F.UNPACK_ROW_LENGTH,Lt.width),pe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Lt.height),pe.pixelStorei(F.UNPACK_SKIP_PIXELS,Be),pe.pixelStorei(F.UNPACK_SKIP_ROWS,qe),pe.pixelStorei(F.UNPACK_SKIP_IMAGES,it);const Ms=A.isDataArrayTexture||A.isData3DTexture,go=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){const dt=Fe.get(A),bn=Fe.get(U),dr=Fe.get(dt.__renderTarget),Bt=Fe.get(bn.__renderTarget);pe.bindFramebuffer(F.READ_FRAMEBUFFER,dr.__webglFramebuffer),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let yn=0;yn<Re;yn++)Ms&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Fe.get(A).__webglTexture,Y,it+yn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Fe.get(U).__webglTexture,Ee,an+yn)),F.blitFramebuffer(Be,qe,Be+De,qe+Me,Ne,rt,Ne+De,rt+Me,F.DEPTH_BUFFER_BIT,F.NEAREST);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||Fe.has(A)){const dt=Fe.get(A),bn=Fe.get(U);pe.bindFramebuffer(F.READ_FRAMEBUFFER,L),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);for(let dr=0;dr<Re;dr++)Ms?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,dt.__webglTexture,Y,it+dr):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,dt.__webglTexture,Y),go?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bn.__webglTexture,Ee,an+dr):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,bn.__webglTexture,Ee),Y!==0?F.blitFramebuffer(Be,qe,Be+De,qe+Me,Ne,rt,Ne+De,rt+Me,F.COLOR_BUFFER_BIT,F.NEAREST):go?F.copyTexSubImage3D(Ie,Ee,Ne,rt,an+dr,Be,qe,De,Me):F.copyTexSubImage2D(Ie,Ee,Ne,rt,Be,qe,De,Me);pe.bindFramebuffer(F.READ_FRAMEBUFFER,null),pe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else go?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Ie,Ee,Ne,rt,an,De,Me,Re,bt,Fn,Lt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Ie,Ee,Ne,rt,an,De,Me,Re,bt,Lt.data):F.texSubImage3D(Ie,Ee,Ne,rt,an,De,Me,Re,bt,Fn,Lt):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ee,Ne,rt,De,Me,bt,Fn,Lt.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ee,Ne,rt,Lt.width,Lt.height,bt,Lt.data):F.texSubImage2D(F.TEXTURE_2D,Ee,Ne,rt,De,Me,bt,Fn,Lt);pe.pixelStorei(F.UNPACK_ROW_LENGTH,Qn),pe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,vt),pe.pixelStorei(F.UNPACK_SKIP_PIXELS,mo),pe.pixelStorei(F.UNPACK_SKIP_ROWS,kn),pe.pixelStorei(F.UNPACK_SKIP_IMAGES,hc),Ee===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Ie),pe.unbindTexture()},this.initRenderTarget=function(A){Fe.get(A).__webglFramebuffer===void 0&&He.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?He.setTextureCube(A,0):A.isData3DTexture?He.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?He.setTexture2DArray(A,0):He.setTexture2D(A,0),pe.unbindTexture()},this.resetState=function(){X=0,k=0,B=null,pe.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Er}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}const Hf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class fc{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const v2=new xT(-1,1,1,-1,0,1);class x2 extends Ss{constructor(){super(),this.setAttribute("position",new Ai([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ai([0,2,0,0,2,0],2))}}const S2=new x2;class LT{constructor(e){this._mesh=new vs(S2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,v2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class y2 extends fc{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Gi?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Dd.clone(e.uniforms),this.material=new Gi({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new LT(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class tS extends fc{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class M2 extends fc{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class E2{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new $e);this._width=i.width,this._height=i.height,t=new wi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ti}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new y2(Hf),this.copyPass.material.blending=Go,this.timer=new Sb}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}tS!==void 0&&(o instanceof tS?i=!0:o instanceof M2&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new $e);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class T2 extends fc{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ut}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const w2={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ut(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class vl extends fc{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new $e(e.x,e.y):new $e(256,256),this.clearColor=new ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new wi(s,o,{type:Ti,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const h=new wi(s,o,{type:Ti,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new wi(s,o,{type:Ti,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=w2;this.highPassUniforms=Dd.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Gi({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new $e(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Dd.clone(Hf.uniforms),this.blendMaterial=new Gi({uniforms:this.copyUniforms,vertexShader:Hf.vertexShader,fragmentShader:Hf.fragmentShader,premultipliedAlpha:!0,blending:Im,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ut,this._oldClearAlpha=1,this._basic=new t0,this._fsQuad=new LT(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new $e(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=vl.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=vl.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new Gi({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new $e(.5,.5)},direction:{value:new $e(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Gi({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}vl.BlurDirectionX=new $e(1,0);vl.BlurDirectionY=new $e(0,1);const nS=["#7c4dff","#2de2e6","#a78bfa","#67e8f9"];function A2(n,e){const i=document.createElement("canvas");i.width=i.height=256;const r=i.getContext("2d"),s=r.createRadialGradient(256*.38,256*.34,256*.08,256/2,256/2,256/2);s.addColorStop(0,"#d9d2f5"),s.addColorStop(.22,e),s.addColorStop(1,"#0a0a12"),r.fillStyle=s,r.fillRect(0,0,256,256),r.font="700 30px Cairo, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillStyle="rgba(6,6,10,0.85)";const o=n.split(" ");o.length>1?(r.fillText(o[0],256/2,256/2-18),r.fillText(o.slice(1).join(" "),256/2,256/2+18)):r.fillText(n,256/2,256/2);const a=new db(i);return a.colorSpace=Oi,a}function R2(n,e,{reduced:t=!1}={}){const i=new _2({canvas:n,antialias:!0,alpha:!0});i.setClearColor(0,0);const r=new nb,s=new yr(42,1,.1,100);s.position.z=14;const o=new eu;r.add(o);const a=[],l=new i0(1,48,48);e.forEach((M,P)=>{const R=M.length>9?1.25:1,N=new t0({map:A2(M,nS[P%nS.length])}),I=new vs(l,N),H=P%4,L=Math.floor(P/4);I.userData={home:new $((H-1.5)*3.1,(L-1)*3,(P%3-1)*1.4),vel:new $,phase:Math.random()*Math.PI*2,r:R},I.position.copy(I.userData.home),I.scale.setScalar(R),o.add(I),a.push(I)});const u=new E2(i);u.addPass(new T2(r,s));const c=new vl(new $e(1,1),.85,.5,.7);u.addPass(c);const h=new $e(10,10),f=M=>{const P=n.getBoundingClientRect();h.set((M.clientX-P.left)/P.width*2-1,-((M.clientY-P.top)/P.height)*2+1)},d=()=>h.set(10,10);n.addEventListener("pointermove",f),n.addEventListener("pointerleave",d);let g=!0,x=0;const _=new Mb,p=new ts(new $(0,0,1),0),m=new $,y=new Eb;function S(){const M=n.clientWidth||1,P=n.clientHeight||1,R=Math.min(window.devicePixelRatio||1,1.5);i.setPixelRatio(R),i.setSize(M,P,!1),u.setSize(M*R,P*R),s.aspect=M/P,s.updateProjectionMatrix();const N=Math.max(.55,Math.min(1,M/1100));a.forEach(I=>{I.userData.spread=N})}S();const E=new ResizeObserver(S);E.observe(n);function T(){const M=y.getElapsedTime();_.setFromCamera(h,s),_.ray.intersectPlane(p,m),a.forEach(P=>{const R=P.userData,N=R.home.clone().multiplyScalar(R.spread||1);if(N.y+=Math.sin(M*.7+R.phase)*.28,m){const I=P.position.clone().sub(m),H=I.length();H<3.4&&N.add(I.normalize().multiplyScalar((3.4-H)*1.1))}R.vel.add(N.sub(P.position).multiplyScalar(.02)),R.vel.multiplyScalar(.9),P.position.add(R.vel),P.rotation.y+=.002}),o.rotation.y=Math.sin(M*.1)*.06,u.render(),g&&(x=requestAnimationFrame(T))}const v=new IntersectionObserver(([M])=>{const P=M.isIntersecting;P&&!g?(g=!0,y.getDelta(),x=requestAnimationFrame(T)):!P&&g&&(g=!1,cancelAnimationFrame(x))},{threshold:.05});return v.observe(n),t?(g=!1,u.render()):x=requestAnimationFrame(T),()=>{g=!1,cancelAnimationFrame(x),E.disconnect(),v.disconnect(),n.removeEventListener("pointermove",f),n.removeEventListener("pointerleave",d),a.forEach(M=>{M.material.map.dispose(),M.material.dispose()}),l.dispose(),i.dispose()}}const C2=""+new URL("portrait-neon-DVFwewoB.webp",import.meta.url).href,b2=""+new URL("remind-opening-DWYupLzz.jpg",import.meta.url).href,P2=""+new URL("app-forma-CJvNlyGu.jpg",import.meta.url).href,L2=""+new URL("app-forma-m-DUS-9rCz.jpg",import.meta.url).href,D2=""+new URL("app-pulse-Q1bM4vmj.jpg",import.meta.url).href,N2=""+new URL("app-pulse-m-xSVDlb6g.jpg",import.meta.url).href,I2=""+new URL("app-calma-I6yBWTKC.jpg",import.meta.url).href,U2=""+new URL("app-calma-m-CyaHU4XQ.jpg",import.meta.url).href,O2=""+new URL("reel-title-D9FoYm29.jpg",import.meta.url).href;An.registerPlugin(Ze);const ec=["home","about","remind","reel","forma","pulse","calma","toolkit","contact"],F2={home:"Home",about:"About",remind:"ReMind",reel:"Reel",forma:"Forma",pulse:"Pulse",calma:"Calma",toolkit:"Toolkit",contact:"Contact"},k2=["Motion graphics","Scriptwriting","Kinetic type","Logo reveals","Arabic type","Photoshop","Illustrator","React"],iS=["Motion design","React","Cairo","Portfolio 2026","Kinetic type","Arabic type"],rS=n=>`./videos/${n}`,B2=[{id:"remind",no:"01",kind:"Motion short",name:"REMIND",sub:"قصة دقيقة واحدة",tagline:"A 60-second 2D motion short about losing half an hour to the scroll.",media:{type:"video",src:rS("remind.mp4"),poster:b2,caption:"The film · 60 s"},blocks:[["The brief","A 60-second 2D motion short about how a quick look at short videos can take half an hour from a creative task."],["The story","Younes, a design student, is one line away from finishing a poster. His phone lights up, the swipes build into a spiral staircase, and half an hour is gone. A reminder app helps him put the phone down and finish the line."],["My part","Motion graphics and scriptwriting, on a team project with three other students."]],spec:[["Project","ReMind"],["Format","2D motion short"],["Duration","60 seconds"],["Role","Motion graphics, scriptwriting"]]},{id:"reel",no:"02",kind:"Showreel",name:"BRAND IN MOTION",sub:"براندك، بيتحرك",tagline:"An Arabic showreel: people decide in seconds whether to stop at an ad.",media:{type:"video",src:rS("reel.mp4"),poster:O2,caption:"The reel · 34 s"},blocks:[["The idea","An Arabic showreel that opens on one point: people decide in seconds whether to stop at an ad."],["The showcase","A logo reveal, a product ad and kinetic type set to the beat, each shown as a short scene."],["The close","Every move has a reason. The reel ends on a call to put a brand in motion."]],spec:[["Project","Showreel"],["Format","16:9, 34 seconds"],["Language","Arabic"],["Scenes","Logo, product ad, kinetic type"]]},{id:"forma",no:"03",kind:"Frontend",name:"FORMA",sub:"Modern objects for home",tagline:"A small storefront for handmade objects.",media:{type:"img",src:P2,alt:"FORMA home page",caption:"Home page"},app:{m:L2,mAlt:"FORMA on a phone"},blocks:[["The brief","A storefront for a home goods brand, built to practise product browsing, cart state and checkout flow."],["What it does","Product grid with filters, a cart that keeps its count, and a mock checkout. Motion is done with Framer Motion."],["Notes","Sample products and a mock checkout. No payments are taken."]],spec:[["Project","FORMA"],["Type","React storefront"],["Motion","Framer Motion"],["Data","Sample products"]],links:[{label:"Live demo ↗",href:"https://elsaeed2005.github.io/forma/"},{label:"Source on GitHub ↗",href:"https://github.com/ElSaeed2005/forma",alt:!0}]},{id:"pulse",no:"04",kind:"Frontend",name:"PULSE",sub:"Analytics dashboard",tagline:"A dashboard where the charts are hand-built SVG.",media:{type:"img",src:D2,alt:"PULSE dashboard overview",caption:"Overview"},app:{m:N2,mAlt:"PULSE on a phone"},blocks:[["The brief","An analytics dashboard, built to practise data display without a charting library."],["What it does","Revenue chart, traffic sources, weekly users and activity, with 7, 30 and 90 day ranges and a dark and light theme."],["Notes","Sample data. Every chart is drawn in SVG by hand."]],spec:[["Project","PULSE"],["Type","React dashboard"],["Charts","Hand-built SVG"],["Data","Sample data"]],links:[{label:"Live demo ↗",href:"https://elsaeed2005.github.io/pulse/"},{label:"Source on GitHub ↗",href:"https://github.com/ElSaeed2005/pulse",alt:!0}]},{id:"calma",no:"05",kind:"Frontend",name:"CALMA",sub:"Clinic booking",tagline:"Care that fits your calendar.",media:{type:"img",src:I2,alt:"Calma booking page",caption:"Booking page"},app:{m:U2,mAlt:"Calma on a phone"},blocks:[["The brief","An appointment booking app for a clinic in Cairo, built to practise multi-step forms."],["What it does","A four step flow: service, date and time, details, done. A separate page lists the appointments."],["Notes","Sample clinic and sample slots. Nothing is sent anywhere."]],spec:[["Project","Calma"],["Type","React booking app"],["Flow","Four steps"],["Data","Sample slots"]],links:[{label:"Live demo ↗",href:"https://elsaeed2005.github.io/calma/"},{label:"Source on GitHub ↗",href:"https://github.com/ElSaeed2005/calma",alt:!0}]}];function z2(){ai.useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("reduced");return}const e=new tC({lerp:.11});e.on("scroll",Ze.update);const t=i=>e.raf(i*1e3);return An.ticker.add(t),An.ticker.lagSmoothing(0),window.__lenis=e,()=>{An.ticker.remove(t),e.destroy(),window.__lenis=null}},[])}function H2(n){const e=ec.indexOf(n);if(e<0)return;if(window.matchMedia("(min-width: 901px)").matches){const s=(document.querySelector(".track").scrollWidth-window.innerWidth)/(ec.length-1)*e;window.__lenis?window.__lenis.scrollTo(s,{duration:1.4}):window.scrollTo({top:s,behavior:"smooth"})}else{const i=document.getElementById(n);if(!i)return;window.__lenis?window.__lenis.scrollTo(i,{offset:-56,duration:1.2}):i.scrollIntoView({behavior:"smooth"})}}function G2({active:n}){const[e,t]=ai.useState(!1),i=r=>s=>{s.preventDefault(),t(!1),H2(r)};return se.jsxs("div",{className:"pf-nav"+(e?" is-open":""),children:[se.jsx("span",{className:"pf-cur",children:"M. EL SAEED"}),se.jsx("nav",{className:"pf-pills","aria-label":"Sections",children:ec.map(r=>se.jsx("a",{href:`#${r}`,onClick:i(r),className:r===n?"is-on":"","aria-current":r===n?"true":void 0,children:F2[r]},r))}),se.jsx("button",{type:"button",className:"pf-menu","aria-expanded":e,onClick:()=>t(!e),children:e?"CLOSE":"MENU"}),se.jsx("span",{className:"pf-count",children:String(ec.indexOf(n)+1).padStart(2,"0")})]})}function sh({left:n,right:e}){return se.jsxs("div",{className:"pf-head","data-reveal":!0,children:[se.jsx("span",{children:n}),se.jsx("span",{children:e})]})}function s0({items:n}){return se.jsxs(se.Fragment,{children:[se.jsx("div",{className:"pf-ruler","data-reveal":!0}),se.jsx("div",{className:"pf-cols",children:n.map(([e,t],i)=>se.jsxs("div",{className:"pf-col","data-reveal":!0,children:[se.jsx("small",{children:String(i+1).padStart(2,"0")}),se.jsx("em",{children:e}),se.jsx("b",{children:t})]},e))})]})}function o0({text:n,className:e}){return se.jsx("div",{className:e,"data-reveal":!0,children:n.split(" ").map((t,i)=>se.jsxs("span",{className:"pf-w",children:[t,i<n.split(" ").length-1?" ":""]},i))})}function V2({m:n}){const e=ai.useRef(null);return ai.useEffect(()=>{if(n.type!=="video"||!e.current)return;const t=e.current,i=new IntersectionObserver(([r])=>{r.isIntersecting?t.play().catch(()=>{}):t.pause()},{threshold:.15});return i.observe(t),()=>i.disconnect()},[n.type]),se.jsxs("figure",{className:"pf-media","data-reveal":!0,children:[n.type==="video"?se.jsx("video",{ref:e,src:n.src,poster:n.poster,autoPlay:!0,muted:!0,loop:!0,playsInline:!0,preload:"metadata"}):se.jsx("img",{src:n.src,alt:n.alt,loading:"lazy"}),se.jsx("figcaption",{children:n.caption})]})}function W2(){const n=ai.useRef(null);return ai.useEffect(()=>{const e=window.matchMedia("(prefers-reduced-motion: reduce)").matches,t=An.context(()=>{if(e)return;An.timeline({defaults:{ease:"power4.out"}}).from(".pf-giant .pf-ch",{yPercent:112,duration:1.1,stagger:.045},.1).from(".pf-portrait",{clipPath:"inset(100% 0 0 0)",duration:1.3,ease:"power3.inOut"},.35).from(".pf-who > *",{y:26,opacity:0,duration:.8,stagger:.1},.9);const r=An.utils.toArray(".pf-role span"),s=An.timeline({repeat:-1,delay:1.6});r.forEach((o,a)=>{const l=r[(a+1)%r.length];s.to(o,{opacity:0,duration:.6,ease:"power2.inOut"},"+=2.4").to(l,{opacity:1,duration:.6,ease:"power2.inOut"},"<")})},n);return()=>t.revert()},[]),se.jsxs("section",{id:"home",className:"pf-sec pf-cover","data-nav":"home",ref:n,children:[se.jsx("div",{className:"pf-giant","aria-label":"Portfolio",children:"PORTFOLIO".split("").map((e,t)=>se.jsx("span",{className:"pf-ch","aria-hidden":"true",children:e},t))}),se.jsxs("figure",{className:"pf-portrait",children:[se.jsx("img",{src:C2,alt:"Portrait of Mohamed El Saeed"}),se.jsxs("figcaption",{children:[se.jsx("span",{children:"+ MOHAMED EL SAEED"}),se.jsx("span",{children:"CAIRO"})]})]}),se.jsxs("div",{className:"pf-kinetic","aria-hidden":"true",children:[se.jsxs("div",{className:"pf-k-row",children:[se.jsx("span",{children:"MOTION GRAPHICS ✦ KINETIC TYPE ✦ LOGO REVEALS ✦ ARABIC TYPE ✦ REACT ✦ STORY FIRST ✦ "}),se.jsx("span",{children:"MOTION GRAPHICS ✦ KINETIC TYPE ✦ LOGO REVEALS ✦ ARABIC TYPE ✦ REACT ✦ STORY FIRST ✦ "})]}),se.jsxs("div",{className:"pf-k-row alt",children:[se.jsx("span",{children:"براندك بيتحرك ✦ قصة قبل الحركة ✦ تصميم ✦ موشن ✦ براندك بيتحرك ✦ قصة قبل الحركة ✦ تصميم ✦ موشن ✦ "}),se.jsx("span",{children:"براندك بيتحرك ✦ قصة قبل الحركة ✦ تصميم ✦ موشن ✦ براندك بيتحرك ✦ قصة قبل الحركة ✦ تصميم ✦ موشن ✦ "})]})]}),se.jsxs("div",{className:"pf-who",children:[se.jsx("h1",{children:"MOHAMED EL SAEED"}),se.jsxs("p",{className:"pf-role","aria-label":"Motion designer and frontend developer",children:[se.jsx("span",{children:"MOTION DESIGNER"}),se.jsx("span",{children:"FRONTEND DEVELOPER"})]})]}),se.jsx("div",{className:"pf-who-r",children:se.jsx("p",{children:"SELECTED WORK · 2026"})})]})}function X2(){return se.jsxs("section",{id:"about",className:"pf-sec pf-about","data-nav":"about",children:[se.jsx(sh,{left:"(02) — ABOUT",right:"WHO I AM"}),se.jsx(o0,{className:"pf-title",text:"Mohamed El Saeed"}),se.jsxs("p",{className:"pf-lede","data-reveal":!0,children:["I design ",se.jsx("b",{children:"motion"})," for stories, brands and social, and I build ",se.jsx("b",{children:"interfaces"})," in React. This portfolio shows both: two motion pieces and three small web apps."]}),se.jsxs("div",{className:"pf-focus",children:[se.jsxs("div",{"data-reveal":!0,children:[se.jsx("h3",{children:"Motion"}),se.jsx("p",{children:"2D motion graphics, kinetic type, logo reveals and scriptwriting for shorts and social ads, in Arabic and English."})]}),se.jsxs("div",{"data-reveal":!0,children:[se.jsx("h3",{children:"Frontend"}),se.jsx("p",{children:"Small, complete web apps in React with Vite. Interfaces, state, hand-built charts and multi-step flows."})]})]}),se.jsx(s0,{items:[["Designer","Mohamed El Saeed"],["Based in","Cairo, Egypt"],["Discipline","Motion and frontend"],["Portfolio","2026"]]})]})}function Y2({p:n}){return se.jsxs("section",{id:n.id,className:"pf-sec pf-case","data-nav":n.id,children:[se.jsx(sh,{left:`(${String(Number(n.no)+2).padStart(2,"0")}) — PROJECT ${n.no}`,right:"CASE STUDY"}),se.jsx("p",{className:"pf-kind","data-reveal":!0,children:n.kind}),se.jsx(o0,{className:"pf-title",text:n.name}),n.sub&&se.jsx("p",{className:"pf-sub"+(/[؀-ۿ]/.test(n.sub)?" pf-ar":""),"data-reveal":!0,children:n.sub}),se.jsxs("div",{className:"pf-case-grid",children:[se.jsxs("div",{children:[se.jsx(V2,{m:n.media}),n.app&&se.jsx("div",{className:"pf-apps",style:{marginTop:16},children:se.jsxs("figure",{className:"pf-shot","data-reveal":!0,children:[se.jsx("img",{src:n.app.m,alt:n.app.mAlt,loading:"lazy"}),se.jsx("figcaption",{children:"Mobile"})]})})]}),se.jsxs("div",{children:[se.jsx("p",{className:"pf-tagline"+(/[؀-ۿ]/.test(n.tagline)?" pf-ar":""),"data-reveal":!0,children:n.tagline}),n.blocks.map(([e,t])=>se.jsxs("div",{className:"pf-block","data-reveal":!0,children:[se.jsx("h3",{children:e}),se.jsx("p",{children:t})]},e)),n.links&&se.jsx("div",{className:"pf-links","data-reveal":!0,children:n.links.map(e=>se.jsx("a",{className:e.alt?"alt":"",href:e.href,target:"_blank",rel:"noreferrer",children:e.label},e.href))})]})]}),se.jsx(s0,{items:n.spec})]})}function q2(){const n=ai.useRef(null);return ai.useEffect(()=>{const e=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(!n.current)return;let t;try{t=R2(n.current,k2,{reduced:e})}catch{n.current.classList.add("is-static")}return()=>t&&t()},[]),se.jsxs("section",{id:"toolkit",className:"pf-sec","data-nav":"toolkit",children:[se.jsx(sh,{left:"(08) — TOOLKIT",right:"PLAY WITH IT"}),se.jsx(o0,{className:"pf-title pf-tool-title",text:"MY TOOLKIT"}),se.jsx("div",{className:"pf-tool-box","data-reveal":!0,children:se.jsx("canvas",{ref:n,"aria-label":"Floating spheres labelled with my skills"})}),se.jsx("p",{className:"pf-tool-hint","data-reveal":!0,children:"Move your cursor through the spheres · they drift back"})]})}function $2(){return se.jsxs("section",{id:"contact",className:"pf-sec pf-contact-sec","data-nav":"contact",children:[se.jsx(sh,{left:"(09) — THANK YOU",right:"CLOSING"}),se.jsx("h2",{className:"pf-thanks","data-reveal":!0,children:"Thank you"}),se.jsx("p",{className:"pf-thanks-name","data-reveal":!0,children:"MOHAMED EL SAEED"}),se.jsx("p",{className:"pf-thanks-ar pf-ar","data-reveal":!0,children:"محمد السعيد"}),se.jsx("p",{className:"pf-thanks-role","data-reveal":!0,children:"MOTION DESIGNER AND FRONTEND DEVELOPER / CAIRO"}),se.jsxs("div",{className:"pf-contact",children:[se.jsxs("a",{href:"https://wa.me/201023280764",target:"_blank",rel:"noreferrer","data-reveal":!0,children:[se.jsx("small",{children:"WhatsApp"}),"+20 102 328 0764 ↗"]}),se.jsxs("a",{href:"https://www.linkedin.com/in/mohamed-esmial-728104363/",target:"_blank",rel:"noreferrer","data-reveal":!0,children:[se.jsx("small",{children:"LinkedIn"}),"mohamed-esmial ↗"]}),se.jsxs("a",{href:"https://github.com/ElSaeed2005",target:"_blank",rel:"noreferrer","data-reveal":!0,children:[se.jsx("small",{children:"GitHub"}),"ElSaeed2005 ↗"]})]}),se.jsx(s0,{items:[["Designer","Mohamed El Saeed"],["Based in","Cairo, Egypt"],["Discipline","Motion and frontend"],["Portfolio","2026"]]})]})}function K2(){const n=ai.useRef(null);ai.useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||!n.current)return;const i=An.to(n.current,{xPercent:-50,ease:"none",duration:22,repeat:-1});return()=>i.kill()},[]);const e=[...iS,...iS];return se.jsx("div",{className:"pf-marquee","aria-hidden":"true",children:se.jsx("div",{className:"pf-marquee-in",ref:n,children:[0,1].map(t=>se.jsx(ZT.Fragment,{children:e.map((i,r)=>se.jsxs("span",{children:[i," ✦"]},r))},t))})})}function Z2(){const[n,e]=ai.useState("home");return z2(),ai.useEffect(()=>{const t=window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=An.matchMedia();return i.add("(min-width: 901px)",()=>{const r=document.querySelector(".track"),s=An.utils.toArray(".pf-sec"),o=An.to(r,{x:()=>-(r.scrollWidth-window.innerWidth),ease:"none",scrollTrigger:{trigger:".hz",start:"top top",end:()=>"+="+(r.scrollWidth-window.innerWidth),pin:!0,scrub:1,snap:t?!1:{snapTo:1/(s.length-1),duration:{min:.15,max:.5},ease:"power2.out"},invalidateOnRefresh:!0,anticipatePin:1}});if(s.forEach(a=>{Ze.create({trigger:a,containerAnimation:o,start:"left center",end:"right center",onToggle:l=>{l.isActive&&e(a.dataset.nav)}})}),t||s.forEach(a=>{if(a.classList.contains("pf-cover"))return;const l=a.querySelectorAll("[data-reveal]");An.from(l,{y:44,opacity:0,duration:.8,stagger:.07,ease:"power3.out",scrollTrigger:{trigger:a,containerAnimation:o,start:"left 72%",toggleActions:"play none none reverse"}})}),window.matchMedia("(pointer: fine)").matches){const a=document.querySelector(".pf-cursor");a.style.display="block";const l=An.quickTo(a,"x",{duration:.5,ease:"power3"}),u=An.quickTo(a,"y",{duration:.5,ease:"power3"}),c=h=>{l(h.clientX),u(h.clientY)};return window.addEventListener("pointermove",c),()=>window.removeEventListener("pointermove",c)}}),i.add("(max-width: 900px)",()=>{ec.forEach(r=>{Ze.create({trigger:`#${r}`,start:"top 55%",end:"bottom 55%",onToggle:s=>{s.isActive&&e(r)}})}),t||An.utils.toArray(".pf-sec:not(.pf-cover) [data-reveal]").forEach(r=>{An.from(r,{y:36,opacity:0,duration:.9,ease:"power3.out",scrollTrigger:{trigger:r,start:"top 90%",once:!0}})})}),()=>i.revert()},[]),se.jsxs(se.Fragment,{children:[se.jsx("div",{className:"pf-bg"}),se.jsx("div",{className:"pf-cursor","aria-hidden":"true"}),se.jsx(G2,{active:n}),se.jsx("main",{className:"hz",children:se.jsxs("div",{className:"track",children:[se.jsx(W2,{}),se.jsx(X2,{}),B2.map(t=>se.jsx(Y2,{p:t},t.id)),se.jsx(q2,{}),se.jsx($2,{})]})}),se.jsx(K2,{})]})}_M(document.getElementById("root")).render(se.jsx(Z2,{}));
