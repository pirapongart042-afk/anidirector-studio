var Sx=Object.defineProperty;var Ex=(r,c,d)=>c in r?Sx(r,c,{enumerable:!0,configurable:!0,writable:!0,value:d}):r[c]=d;var E_=(r,c,d)=>Ex(r,typeof c!="symbol"?c+"":c,d);(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const m of document.querySelectorAll('link[rel="modulepreload"]'))u(m);new MutationObserver(m=>{for(const p of m)if(p.type==="childList")for(const S of p.addedNodes)S.tagName==="LINK"&&S.rel==="modulepreload"&&u(S)}).observe(document,{childList:!0,subtree:!0});function d(m){const p={};return m.integrity&&(p.integrity=m.integrity),m.referrerPolicy&&(p.referrerPolicy=m.referrerPolicy),m.crossOrigin==="use-credentials"?p.credentials="include":m.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function u(m){if(m.ep)return;m.ep=!0;const p=d(m);fetch(m.href,p)}})();function lh(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Nu={exports:{}},es={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var N_;function Nx(){if(N_)return es;N_=1;var r=Symbol.for("react.transitional.element"),c=Symbol.for("react.fragment");function d(u,m,p){var S=null;if(p!==void 0&&(S=""+p),m.key!==void 0&&(S=""+m.key),"key"in m){p={};for(var T in m)T!=="key"&&(p[T]=m[T])}else p=m;return m=p.ref,{$$typeof:r,type:u,key:S,ref:m!==void 0?m:null,props:p}}return es.Fragment=c,es.jsx=d,es.jsxs=d,es}var A_;function Ax(){return A_||(A_=1,Nu.exports=Nx()),Nu.exports}var i=Ax(),Au={exports:{}},ke={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var T_;function Tx(){if(T_)return ke;T_=1;var r=Symbol.for("react.transitional.element"),c=Symbol.for("react.portal"),d=Symbol.for("react.fragment"),u=Symbol.for("react.strict_mode"),m=Symbol.for("react.profiler"),p=Symbol.for("react.consumer"),S=Symbol.for("react.context"),T=Symbol.for("react.forward_ref"),M=Symbol.for("react.suspense"),w=Symbol.for("react.memo"),h=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),k=Symbol.for("react.view_transition"),X=Symbol.iterator;function P(x){return x===null||typeof x!="object"?null:(x=X&&x[X]||x["@@iterator"],typeof x=="function"?x:null)}var Z={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},$=Object.assign,O={};function q(x,I,le){this.props=x,this.context=I,this.refs=O,this.updater=le||Z}q.prototype.isReactComponent={},q.prototype.setState=function(x,I){if(typeof x!="object"&&typeof x!="function"&&x!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,x,I,"setState")},q.prototype.forceUpdate=function(x){this.updater.enqueueForceUpdate(this,x,"forceUpdate")};function W(){}W.prototype=q.prototype;function ie(x,I,le){this.props=x,this.context=I,this.refs=O,this.updater=le||Z}var ee=ie.prototype=new W;ee.constructor=ie,$(ee,q.prototype),ee.isPureReactComponent=!0;var ge=Array.isArray;function re(){}var ue={H:null,A:null,T:null,S:null},Ae=Object.prototype.hasOwnProperty;function we(x,I,le){var J=le.ref;return{$$typeof:r,type:x,key:I,ref:J!==void 0?J:null,props:le}}function Re(x,I){return we(x.type,I,x.props)}function Te(x){return typeof x=="object"&&x!==null&&x.$$typeof===r}function ce(x){var I={"=":"=0",":":"=2"};return"$"+x.replace(/[=:]/g,function(le){return I[le]})}var Ye=/\/+/g;function Ee(x,I){return typeof x=="object"&&x!==null&&x.key!=null?ce(""+x.key):I.toString(36)}function Y(x){switch(x.status){case"fulfilled":return x.value;case"rejected":throw x.reason;default:switch(typeof x.status=="string"?x.then(re,re):(x.status="pending",x.then(function(I){x.status==="pending"&&(x.status="fulfilled",x.value=I)},function(I){x.status==="pending"&&(x.status="rejected",x.reason=I)})),x.status){case"fulfilled":return x.value;case"rejected":throw x.reason}}throw x}function de(x,I,le,J,he){var te=typeof x;(te==="undefined"||te==="boolean")&&(x=null);var ye=!1;if(x===null)ye=!0;else switch(te){case"bigint":case"string":case"number":ye=!0;break;case"object":switch(x.$$typeof){case r:case c:ye=!0;break;case h:return ye=x._init,de(ye(x._payload),I,le,J,he)}}if(ye)return he=he(x),ye=J===""?"."+Ee(x,0):J,ge(he)?(le="",ye!=null&&(le=ye.replace(Ye,"$&/")+"/"),de(he,I,le,"",function(tt){return tt})):he!=null&&(Te(he)&&(he=Re(he,le+(he.key==null||x&&x.key===he.key?"":(""+he.key).replace(Ye,"$&/")+"/")+ye)),I.push(he)),1;ye=0;var se=J===""?".":J+":";if(ge(x))for(var xe=0;xe<x.length;xe++)J=x[xe],te=se+Ee(J,xe),ye+=de(J,I,le,te,he);else if(xe=P(x),typeof xe=="function")for(x=xe.call(x),xe=0;!(J=x.next()).done;)J=J.value,te=se+Ee(J,xe++),ye+=de(J,I,le,te,he);else if(te==="object"){if(typeof x.then=="function")return de(Y(x),I,le,J,he);throw I=String(x),Error("Objects are not valid as a React child (found: "+(I==="[object Object]"?"object with keys {"+Object.keys(x).join(", ")+"}":I)+"). If you meant to render a collection of children, use an array instead.")}return ye}function ne(x,I,le){if(x==null)return x;var J=[],he=0;return de(x,J,"","",function(te){return I.call(le,te,he++)}),J}function Oe(x){if(x._status===-1){var I=x._result,le=I();le.then(function(J){(x._status===0||x._status===-1)&&(x._status=1,x._result=J,le.status===void 0&&(le.status="fulfilled",le.value=J))},function(J){(x._status===0||x._status===-1)&&(x._status=2,x._result=J,le.status===void 0&&(le.status="rejected",le.reason=J))}),x._status===-1&&(x._status=0,x._result=le)}if(x._status===1)return x._result.default;throw x._result}var Q=typeof reportError=="function"?reportError:function(x){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var I=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof x=="object"&&x!==null&&typeof x.message=="string"?String(x.message):String(x),error:x});if(!window.dispatchEvent(I))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",x);return}console.error(x)};function fe(x){var I=ue.T,le={};le.types=I!==null?I.types:null,ue.T=le;try{var J=x(),he=ue.S;he!==null&&he(le,J),typeof J=="object"&&J!==null&&typeof J.then=="function"&&J.then(re,Q)}catch(te){Q(te)}finally{I!==null&&le.types!==null&&(I.types=le.types),ue.T=I}}function He(x){var I=ue.T;if(I!==null){var le=I.types;le===null?I.types=[x]:le.indexOf(x)===-1&&le.push(x)}else fe(He.bind(null,x))}var Ze={map:ne,forEach:function(x,I,le){ne(x,function(){I.apply(this,arguments)},le)},count:function(x){var I=0;return ne(x,function(){I++}),I},toArray:function(x){return ne(x,function(I){return I})||[]},only:function(x){if(!Te(x))throw Error("React.Children.only expected to receive a single React element child.");return x}};return ke.Activity=g,ke.Children=Ze,ke.Component=q,ke.Fragment=d,ke.Profiler=m,ke.PureComponent=ie,ke.StrictMode=u,ke.Suspense=M,ke.ViewTransition=k,ke.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ue,ke.__COMPILER_RUNTIME={__proto__:null,c:function(x){return ue.H.useMemoCache(x)}},ke.addTransitionType=He,ke.cache=function(x){return function(){return x.apply(null,arguments)}},ke.cacheSignal=function(){return null},ke.cloneElement=function(x,I,le){if(x==null)throw Error("The argument must be a React element, but you passed "+x+".");var J=$({},x.props),he=x.key;if(I!=null)for(te in I.key!==void 0&&(he=""+I.key),I)!Ae.call(I,te)||te==="key"||te==="__self"||te==="__source"||te==="ref"&&I.ref===void 0||(J[te]=I[te]);var te=arguments.length-2;if(te===1)J.children=le;else if(1<te){for(var ye=Array(te),se=0;se<te;se++)ye[se]=arguments[se+2];J.children=ye}return we(x.type,he,J)},ke.createContext=function(x){return x={$$typeof:S,_currentValue:x,_currentValue2:x,_threadCount:0,Provider:null,Consumer:null},x.Provider=x,x.Consumer={$$typeof:p,_context:x},x},ke.createElement=function(x,I,le){var J,he={},te=null;if(I!=null)for(J in I.key!==void 0&&(te=""+I.key),I)Ae.call(I,J)&&J!=="key"&&J!=="__self"&&J!=="__source"&&(he[J]=I[J]);var ye=arguments.length-2;if(ye===1)he.children=le;else if(1<ye){for(var se=Array(ye),xe=0;xe<ye;xe++)se[xe]=arguments[xe+2];he.children=se}if(x&&x.defaultProps)for(J in ye=x.defaultProps,ye)he[J]===void 0&&(he[J]=ye[J]);return we(x,te,he)},ke.createRef=function(){return{current:null}},ke.forwardRef=function(x){return{$$typeof:T,render:x}},ke.isValidElement=Te,ke.lazy=function(x){return{$$typeof:h,_payload:{_status:-1,_result:x},_init:Oe}},ke.memo=function(x,I){return{$$typeof:w,type:x,compare:I===void 0?null:I}},ke.startTransition=fe,ke.unstable_useCacheRefresh=function(){return ue.H.useCacheRefresh()},ke.use=function(x){return ue.H.use(x)},ke.useActionState=function(x,I,le){return ue.H.useActionState(x,I,le)},ke.useCallback=function(x,I){return ue.H.useCallback(x,I)},ke.useContext=function(x){return ue.H.useContext(x)},ke.useDebugValue=function(){},ke.useDeferredValue=function(x,I){return ue.H.useDeferredValue(x,I)},ke.useEffect=function(x,I){return ue.H.useEffect(x,I)},ke.useEffectEvent=function(x){return ue.H.useEffectEvent(x)},ke.useId=function(){return ue.H.useId()},ke.useImperativeHandle=function(x,I,le){return ue.H.useImperativeHandle(x,I,le)},ke.useInsertionEffect=function(x,I){return ue.H.useInsertionEffect(x,I)},ke.useLayoutEffect=function(x,I){return ue.H.useLayoutEffect(x,I)},ke.useMemo=function(x,I){return ue.H.useMemo(x,I)},ke.useOptimistic=function(x,I){return ue.H.useOptimistic(x,I)},ke.useReducer=function(x,I,le){return ue.H.useReducer(x,I,le)},ke.useRef=function(x){return ue.H.useRef(x)},ke.useState=function(x){return ue.H.useState(x)},ke.useSyncExternalStore=function(x,I,le){return ue.H.useSyncExternalStore(x,I,le)},ke.useTransition=function(){return ue.H.useTransition()},ke.version="19.3.1",ke}var j_;function Ku(){return j_||(j_=1,Au.exports=Tx()),Au.exports}var U=Ku();const jx=lh(U);var Tu={exports:{}},ts={},ju={exports:{}},Cu={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var C_;function Cx(){return C_||(C_=1,(function(r){function c(Y,de){var ne=Y.length;Y.push(de);e:for(;0<ne;){var Oe=ne-1>>>1,Q=Y[Oe];if(0<m(Q,de))Y[Oe]=de,Y[ne]=Q,ne=Oe;else break e}}function d(Y){return Y.length===0?null:Y[0]}function u(Y){if(Y.length===0)return null;var de=Y[0],ne=Y.pop();if(ne!==de){Y[0]=ne;e:for(var Oe=0,Q=Y.length,fe=Q>>>1;Oe<fe;){var He=2*(Oe+1)-1,Ze=Y[He],x=He+1,I=Y[x];if(0>m(Ze,ne))x<Q&&0>m(I,Ze)?(Y[Oe]=I,Y[x]=ne,Oe=x):(Y[Oe]=Ze,Y[He]=ne,Oe=He);else if(x<Q&&0>m(I,ne))Y[Oe]=I,Y[x]=ne,Oe=x;else break e}}return de}function m(Y,de){var ne=Y.sortIndex-de.sortIndex;return ne!==0?ne:Y.id-de.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var p=performance;r.unstable_now=function(){return p.now()}}else{var S=Date,T=S.now();r.unstable_now=function(){return S.now()-T}}var M=[],w=[],h=1,g=null,k=3,X=!1,P=!1,Z=!1,$=!1,O=typeof setTimeout=="function"?setTimeout:null,q=typeof clearTimeout=="function"?clearTimeout:null,W=typeof setImmediate<"u"?setImmediate:null;function ie(Y){for(var de=d(w);de!==null;){if(de.callback===null)u(w);else if(de.startTime<=Y)u(w),de.sortIndex=de.expirationTime,c(M,de);else break;de=d(w)}}function ee(Y){if(Z=!1,ie(Y),!P)if(d(M)!==null)P=!0,ge||(ge=!0,Te());else{var de=d(w);de!==null&&Ee(ee,de.startTime-Y)}}var ge=!1,re=-1,ue=5,Ae=-1;function we(){return $?!0:!(r.unstable_now()-Ae<ue)}function Re(){if($=!1,ge){var Y=r.unstable_now();Ae=Y;var de=!0;try{e:{P=!1,Z&&(Z=!1,q(re),re=-1),X=!0;var ne=k;try{t:{for(ie(Y),g=d(M);g!==null&&!(g.expirationTime>Y&&we());){var Oe=g.callback;if(typeof Oe=="function"){g.callback=null,k=g.priorityLevel;var Q=Oe(g.expirationTime<=Y);if(Y=r.unstable_now(),typeof Q=="function"){g.callback=Q,ie(Y),de=!0;break t}g===d(M)&&u(M),ie(Y)}else u(M);g=d(M)}if(g!==null)de=!0;else{var fe=d(w);fe!==null&&Ee(ee,fe.startTime-Y),de=!1}}break e}finally{g=null,k=ne,X=!1}de=void 0}}finally{de?Te():ge=!1}}}var Te;if(typeof W=="function")Te=function(){W(Re)};else if(typeof MessageChannel<"u"){var ce=new MessageChannel,Ye=ce.port2;ce.port1.onmessage=Re,Te=function(){Ye.postMessage(null)}}else Te=function(){O(Re,0)};function Ee(Y,de){re=O(function(){Y(r.unstable_now())},de)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(Y){Y.callback=null},r.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ue=0<Y?Math.floor(1e3/Y):5},r.unstable_getCurrentPriorityLevel=function(){return k},r.unstable_next=function(Y){switch(k){case 1:case 2:case 3:var de=3;break;default:de=k}var ne=k;k=de;try{return Y()}finally{k=ne}},r.unstable_requestPaint=function(){$=!0},r.unstable_runWithPriority=function(Y,de){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var ne=k;k=Y;try{return de()}finally{k=ne}},r.unstable_scheduleCallback=function(Y,de,ne){var Oe=r.unstable_now();switch(typeof ne=="object"&&ne!==null?(ne=ne.delay,ne=typeof ne=="number"&&0<ne?Oe+ne:Oe):ne=Oe,Y){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=ne+Q,Y={id:h++,callback:de,priorityLevel:Y,startTime:ne,expirationTime:Q,sortIndex:-1},ne>Oe?(Y.sortIndex=ne,c(w,Y),d(M)===null&&Y===d(w)&&(Z?(q(re),re=-1):Z=!0,Ee(ee,ne-Oe))):(Y.sortIndex=Q,c(M,Y),P||X||(P=!0,ge||(ge=!0,Te()))),Y},r.unstable_shouldYield=we,r.unstable_wrapCallback=function(Y){var de=k;return function(){var ne=k;k=de;try{return Y.apply(this,arguments)}finally{k=ne}}}})(Cu)),Cu}var D_;function Dx(){return D_||(D_=1,ju.exports=Cx()),ju.exports}var Du={exports:{}},Ht={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var k_;function kx(){if(k_)return Ht;k_=1;var r=Ku();function c(h){var g="https://react.dev/errors/"+h;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var k=2;k<arguments.length;k++)g+="&args[]="+encodeURIComponent(arguments[k])}return"Minified React error #"+h+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(){}var u={d:{f:d,r:function(){throw Error(c(522))},D:d,C:d,L:d,m:d,X:d,S:d,M:d},p:0,findDOMNode:null},m=Symbol.for("react.portal"),p=Symbol.for("react.recoverable"),S=Symbol.for("react.optimistic_key");function T(h,g,k){var X=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:m,key:X==null?null:X===S?S:""+X,children:h,containerInfo:g,implementation:k}}var M=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function w(h,g){if(h==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Ht.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=u,Ht.browser=function(h){return{$$typeof:p,_reason:h}},Ht.createPortal=function(h,g){var k=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(c(299));return T(h,g,null,k)},Ht.flushSync=function(h){var g=M.T,k=u.p;try{if(M.T=null,u.p=2,h)return h()}finally{M.T=g,u.p=k,u.d.f()}},Ht.preconnect=function(h,g){typeof h=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,u.d.C(h,g))},Ht.prefetchDNS=function(h){typeof h=="string"&&u.d.D(h)},Ht.preinit=function(h,g){if(typeof h=="string"&&g&&typeof g.as=="string"){var k=g.as,X=w(k,g.crossOrigin),P=typeof g.integrity=="string"?g.integrity:void 0,Z=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;k==="style"?u.d.S(h,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:X,integrity:P,fetchPriority:Z}):k==="script"&&u.d.X(h,{crossOrigin:X,integrity:P,fetchPriority:Z,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Ht.preinitModule=function(h,g){if(typeof h=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var k=w(g.as,g.crossOrigin);u.d.M(h,{crossOrigin:k,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&u.d.M(h)},Ht.preload=function(h,g){if(typeof h=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var k=g.as,X=w(k,g.crossOrigin);u.d.L(h,k,{crossOrigin:X,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Ht.preloadModule=function(h,g){if(typeof h=="string")if(g){var k=w(g.as,g.crossOrigin);u.d.m(h,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:k,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else u.d.m(h)},Ht.requestFormReset=function(h){u.d.r(h)},Ht.unstable_batchedUpdates=function(h,g){return h(g)},Ht.useFormState=function(h,g,k){return M.H.useFormState(h,g,k)},Ht.useFormStatus=function(){return M.H.useHostTransitionStatus()},Ht.version="19.3.1",Ht}var O_;function nh(){if(O_)return Du.exports;O_=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(c){console.error(c)}}return r(),Du.exports=kx(),Du.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var R_;function Ox(){if(R_)return ts;R_=1;var r=Dx(),c=Ku(),d=nh();function u(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function m(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function p(e){for(var t=e,a=t;a&&!a.alternate;)t=a,(t.flags&4098)!==0&&(e=t.return),a=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function S(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function T(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function M(e){if(p(e)!==e)throw Error(u(188))}function w(e){var t=e.alternate;if(!t){if(t=p(e),t===null)throw Error(u(188));return t!==e?null:e}for(var a=e,l=t;;){var n=a.return;if(n===null)break;var s=n.alternate;if(s===null){if(l=n.return,l!==null){a=l;continue}break}if(n.child===s.child){for(s=n.child;s;){if(s===a)return M(n),e;if(s===l)return M(n),t;s=s.sibling}throw Error(u(188))}if(a.return!==l.return)a=n,l=s;else{for(var o=!1,f=n.child;f;){if(f===a){o=!0,a=n,l=s;break}if(f===l){o=!0,l=n,a=s;break}f=f.sibling}if(!o){for(f=s.child;f;){if(f===a){o=!0,a=s,l=n;break}if(f===l){o=!0,l=s,a=n;break}f=f.sibling}if(!o)throw Error(u(189))}}if(a.alternate!==l)throw Error(u(190))}if(a.tag!==3)throw Error(u(188));return a.stateNode.current===a?e:t}function h(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=h(e),t!==null)return t;e=e.sibling}return null}function g(e,t,a,l,n,s){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,l,n,s)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&g(e.child,t,a,l,n,s))return!0;e=e.sibling}return!1}function k(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function X(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function P(e){var t=[null,null],a=k(e);return a===null||Z(t,e,a.child,{foundSelf:!1}),t}function Z(e,t,a,l){for(;a!==null;){if(a===t)l.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(l.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&Z(e,t,a.child,l))return!0;a=a.sibling}return!1}function $(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(u(559))}}var O=null,q=null;function W(e,t,a){return e===a?!0:e===t?(O=e,!0):!1}function ie(e,t,a){return e===a?(q=e,!1):e===t?(q!==null&&(O=e),!0):!1}function ee(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ge(e,t,a){for(var l=0,n=e;n;n=a(n))l++;n=0;for(var s=t;s;s=a(s))n++;for(;0<l-n;)e=a(e),l--;for(;0<n-l;)t=a(t),n--;for(;l--;){if(e===t||t!==null&&e===t.alternate)return e;e=a(e),t=a(t)}return null}var re=Object.assign,ue=Symbol.for("react.element"),Ae=Symbol.for("react.transitional.element"),we=Symbol.for("react.portal"),Re=Symbol.for("react.fragment"),Te=Symbol.for("react.strict_mode"),ce=Symbol.for("react.profiler"),Ye=Symbol.for("react.consumer"),Ee=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),de=Symbol.for("react.suspense"),ne=Symbol.for("react.suspense_list"),Oe=Symbol.for("react.memo"),Q=Symbol.for("react.lazy"),fe=Symbol.for("react.activity"),He=Symbol.for("react.legacy_hidden"),Ze=Symbol.for("react.memo_cache_sentinel"),x=Symbol.for("react.view_transition"),I=Symbol.for("react.recoverable"),le=Symbol.iterator;function J(e){return e===null||typeof e!="object"?null:(e=le&&e[le]||e["@@iterator"],typeof e=="function"?e:null)}var he=Symbol.for("react.client.reference");function te(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===he?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Re:return"Fragment";case ce:return"Profiler";case Te:return"StrictMode";case de:return"Suspense";case ne:return"SuspenseList";case fe:return"Activity";case x:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case we:return"Portal";case Ee:return e.displayName||"Context";case Ye:return(e._context.displayName||"Context")+".Consumer";case Y:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Oe:return t=e.displayName||null,t!==null?t:te(e.type)||"Memo";case Q:t=e._payload,e=e._init;try{return te(e(t))}catch{}}return null}var ye=Array.isArray,se=c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,xe=d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,tt={pending:!1,data:null,method:null,action:null},_t=[],ht=-1;function gt(e){return{current:e}}function y(e){0>ht||(e.current=_t[ht],_t[ht]=null,ht--)}function H(e,t){ht++,_t[ht]=e.current,e.current=t}var oe=gt(null),Ie=gt(null),st=gt(null),xt=gt(null);function rt(e,t){switch(H(st,t),H(Ie,e),H(oe,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Rp(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Rp(t),e=Mp(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}y(oe),H(oe,e)}function E(){y(oe),y(Ie),y(st)}function G(e){var t=e.memoizedState;t!==null&&(Wn._currentValue=t.memoizedState,H(xt,e)),t=oe.current;var a=Mp(t,e.type);t!==a&&(H(Ie,e),H(oe,a))}function Se(e){Ie.current===e&&(y(oe),y(Ie)),xt.current===e&&(y(xt),Wn._currentValue=tt)}var Ce,ut;function Me(e){if(Ce===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Ce=t&&t[1]||"",ut=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ce+e+ut}var kt=!1;function at(e,t){if(!e||kt)return"";kt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(t){var B=function(){throw Error()};if(Object.defineProperty(B.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(B,[])}catch(ae){var N=ae}Reflect.construct(e,[],B)}else{try{B.call()}catch(ae){N=ae}B=!1;try{var R=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),B=!0,new e}finally{B&&(R!==void 0?Object.defineProperty(e.prototype,"props",R):delete e.prototype.props)}}}else{try{throw Error()}catch(ae){N=ae}(B=e())&&typeof B.catch=="function"&&B.catch(function(){})}}catch(ae){if(ae&&N&&typeof ae.stack=="string")return[ae.stack,N.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=l.DetermineComponentFrameRoot(),o=s[0],f=s[1];if(o&&f){var _=o.split(`
`),j=f.split(`
`);for(n=l=0;l<_.length&&!_[l].includes("DetermineComponentFrameRoot");)l++;for(;n<j.length&&!j[n].includes("DetermineComponentFrameRoot");)n++;if(l===_.length||n===j.length)for(l=_.length-1,n=j.length-1;1<=l&&0<=n&&_[l]!==j[n];)n--;for(;1<=l&&0<=n;l--,n--)if(_[l]!==j[n]){if(l!==1||n!==1)do if(l--,n--,0>n||_[l]!==j[n]){var L=`
`+_[l].replace(" at new "," at ");return e.displayName&&L.includes("<anonymous>")&&(L=L.replace("<anonymous>",e.displayName)),L}while(1<=l&&0<=n);break}}}finally{kt=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Me(a):""}function V(e,t){switch(e.tag){case 26:case 27:case 5:return Me(e.type);case 16:return Me("Lazy");case 13:return e.child!==t&&t!==null?Me("Suspense Fallback"):Me("Suspense");case 19:return Me("SuspenseList");case 0:case 15:return at(e.type,!1);case 11:return at(e.type.render,!1);case 1:return at(e.type,!0);case 31:return Me("Activity");case 30:return Me("ViewTransition");default:return""}}function be(e){try{var t="",a=null;do t+=V(e,a),a=e,e=e.return;while(e);return t}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var K=Object.prototype.hasOwnProperty,ze=r.unstable_scheduleCallback,Ke=r.unstable_cancelCallback,Jt=r.unstable_shouldYield,We=r.unstable_requestPaint,Et=r.unstable_now,fl=r.unstable_getCurrentPriorityLevel,Na=r.unstable_ImmediatePriority,C=r.unstable_UserBlockingPriority,b=r.unstable_NormalPriority,F=r.unstable_LowPriority,pe=r.unstable_IdlePriority,Pe=r.log,Qe=r.unstable_setDisableYieldValue,Ot=null,Nt=null;function La(e){if(typeof Pe=="function"&&Qe(e),Nt&&typeof Nt.setStrictMode=="function")try{Nt.setStrictMode(Ot,e)}catch{}}var sa=Math.clz32?Math.clz32:Uh,Mh=Math.log,Lh=Math.LN2;function Uh(e){return e>>>=0,e===0?32:31-(Mh(e)/Lh|0)|0}var us=256,ds=262144,fs=4194304;function Vl(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ms(e,t,a){var l=e.pendingLanes;if(l===0)return 0;var n=0,s=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var f=l&134217727;return f!==0?(l=f&~s,l!==0?n=Vl(l):(o&=f,o!==0?n=Vl(o):a||(a=f&~e,a!==0&&(n=Vl(a))))):(f=l&~s,f!==0?n=Vl(f):o!==0?n=Vl(o):a||(a=l&~e,a!==0&&(n=Vl(a)))),n===0?0:t!==0&&t!==n&&(t&s)===0&&(s=n&-n,a=t&-t,s>=a||s===32&&(a&4194048)!==0)?t:n}function oi(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function nd(e,t){(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var l=31-sa(a),n=1<<l;t|=e[l],a&=~n}return t}function Fh(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function id(){var e=fs;return fs<<=1,(fs&62914560)===0&&(fs=4194304),e}function Qr(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function ci(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function zh(e,t,a,l,n,s){var o=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var f=e.entanglements,_=e.expirationTimes,j=e.hiddenUpdates;for(a=o&~a;0<a;){var L=31-sa(a),B=1<<L;f[L]=0,_[L]=-1;var N=j[L];if(N!==null)for(j[L]=null,L=0;L<N.length;L++){var R=N[L];R!==null&&(R.lane&=-536870913)}a&=~B}l!==0&&sd(e,l,0),s!==0&&n===0&&e.tag!==0&&(e.suspendedLanes|=s&~(o&~t))}function sd(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var l=31-sa(t);e.entangledLanes|=t,e.entanglements[l]=e.entanglements[l]|1073741824|a&261930}function rd(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var l=31-sa(a),n=1<<l;n&t|e[l]&t&&(e[l]|=t),a&=~n}}function od(e,t){var a=t&-t;return a=(a&42)!==0?1:Jr(a),(a&(e.suspendedLanes|t))!==0?0:a}function Jr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Wr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function cd(){var e=xe.p;return e!==0?e:(e=window.event,e===void 0?32:g_(e.type))}function ud(e,t){var a=xe.p;try{return xe.p=e,t()}finally{xe.p=a}}var Xa=Math.random().toString(36).slice(2),zt="__reactFiber$"+Xa,Wt="__reactProps$"+Xa,mn="__reactContainer$"+Xa,dd="__reactEvents$"+Xa,Bh="__reactListeners$"+Xa,Gh="__reactHandles$"+Xa,fd="__reactResources$"+Xa,ui="__reactMarker$"+Xa,ps="__reactLoad$"+Xa;function _s(e){delete e[zt],delete e[Wt],delete e[Bh],delete e[Gh]}function ql(e){var t;if(t=e[zt])return t;for(var a=e.parentNode;a;){if(t=a[mn]||a[zt]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Qp(e);e!==null;){if(a=e[zt])return a;e=Qp(e)}return t}e=a,a=e.parentNode}return null}function pn(e){if(e=e[zt]||e[mn]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function di(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(u(33))}function _n(e){var t=e[fd];return t||(t=e[fd]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Mt(e){e[ui]=!0}function md(e){e[ps]=void 0}var pd=new Set,_d={};function Hl(e,t){hn(e,t),hn(e+"Capture",t)}function hn(e,t){for(_d[e]=t,e=0;e<t.length;e++)pd.add(t[e])}var Ih=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),hd={},gd={};function Vh(e){return K.call(gd,e)?!0:K.call(hd,e)?!1:Ih.test(e)?gd[e]=!0:(hd[e]=!0,!1)}var Xe=!1;function xd(){var e=Xe;return Xe=!1,e}function hs(e,t,a){if(Vh(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var l=t.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,a)}}function gs(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,a)}}function Za(e,t,a,l){if(l===null)e.removeAttribute(a);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,l)}}function ra(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function bd(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function qh(e,t,a){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var n=l.get,s=l.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return n.call(this)},set:function(o){a=""+o,s.call(this,o)}}),Object.defineProperty(e,t,{enumerable:l.enumerable}),{getValue:function(){return a},setValue:function(o){a=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function eo(e){if(!e._valueTracker){var t=bd(e)?"checked":"value";e._valueTracker=qh(e,t,""+e[t])}}function yd(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),l="";return e&&(l=bd(e)?e.checked?"true":"false":e.value),e=l,e!==a?(t.setValue(e),!0):!1}var Hh=/[\n"\\]/g;function _a(e){return e.replace(Hh,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function to(e,t,a,l,n,s,o,f){e.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.type=o:e.removeAttribute("type"),t!=null?o==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ra(t)):e.value!==""+ra(t)&&(e.value=""+ra(t)):o!=="submit"&&o!=="reset"||e.removeAttribute("value"),t!=null?o==="number"&&e.value==t?ao(e,ra(e.value)):ao(e,ra(t)):a!=null?ao(e,ra(a)):l!=null&&e.removeAttribute("value"),n==null&&s!=null&&(e.defaultChecked=!!s),n!=null&&(e.checked=n&&typeof n!="function"&&typeof n!="symbol"),f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?e.name=""+ra(f):e.removeAttribute("name")}function vd(e,t,a,l,n,s,o,f){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.type=s),t!=null||a!=null){if(!(s!=="submit"&&s!=="reset"||t!=null)){eo(e);return}a=a!=null?""+ra(a):"",t=t!=null?""+ra(t):a,f||t===e.value||(e.value=t),e.defaultValue=t}l=l??n,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=f?e.checked:!!l,e.defaultChecked=!!l,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.name=o),eo(e)}function ao(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function gn(e,t,a,l){if(e=e.options,t){t={};for(var n=0;n<a.length;n++)t["$"+a[n]]=!0;for(a=0;a<e.length;a++)n=t.hasOwnProperty("$"+e[a].value),e[a].selected!==n&&(e[a].selected=n),n&&l&&(e[a].defaultSelected=!0)}else{for(a=""+ra(a),t=null,n=0;n<e.length;n++){if(e[n].value===a){e[n].selected=!0,l&&(e[n].defaultSelected=!0);return}t!==null||e[n].disabled||(t=e[n])}t!==null&&(t.selected=!0)}}function wd(e,t,a){if(t!=null&&(t=""+ra(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+ra(a):""}function Sd(e,t,a,l){if(t==null){if(l!=null){if(a!=null)throw Error(u(92));if(ye(l)){if(1<l.length)throw Error(u(93));l=l[0]}a=l}a==null&&(a=""),t=a}a=ra(t),e.defaultValue=a,l=e.textContent,l===a&&l!==""&&l!==null&&(e.value=l),eo(e)}function xn(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Ph=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ed(e,t,a){var l=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?l?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":l?e.setProperty(t,a):typeof a!="number"||a===0||Ph.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function Nd(e,t,a){if(t!=null&&typeof t!="object")throw Error(u(62));if(e=e.style,a!=null){for(var l in a)!a.hasOwnProperty(l)||t!=null&&t.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",Xe=!0);for(var n in t)l=t[n],t.hasOwnProperty(n)&&a[n]!==l&&(Ed(e,n,l),Xe=!0)}else for(var s in t)t.hasOwnProperty(s)&&Ed(e,s,t[s])}function lo(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var $h=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Yh=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function xs(e){return Yh.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ua(){}var no=null;function io(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var bn=null,yn=null;function Ad(e){var t=pn(e);if(t&&(e=t.stateNode)){var a=e[Wt]||null;e:switch(e=t.stateNode,t.type){case"input":if(to(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+_a(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var l=a[t];if(l!==e&&l.form===e.form){var n=l[Wt]||null;if(!n)throw Error(u(90));to(l,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<a.length;t++)l=a[t],l.form===e.form&&yd(l)}break e;case"textarea":wd(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&gn(e,!!a.multiple,t,!1)}}}var so=!1;function Td(e,t,a){if(so)return e(t,a);so=!0;try{var l=e(t);return l}finally{if(so=!1,(bn!==null||yn!==null)&&(xr(),bn&&(t=bn,e=yn,yn=bn=null,Ad(t),e)))for(t=0;t<e.length;t++)Ad(e[t])}}function fi(e,t){var a=e.stateNode;if(a===null)return null;var l=a[Wt]||null;if(l===null)return null;a=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(u(231,t,typeof a));return a}var Ka=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ro=!1;if(Ka)try{var mi={};Object.defineProperty(mi,"passive",{get:function(){ro=!0}}),window.addEventListener("test",mi,mi),window.removeEventListener("test",mi,mi)}catch{ro=!1}var ml=null,oo=null,bs=null;function jd(){if(bs)return bs;var e,t=oo,a=t.length,l,n="value"in ml?ml.value:ml.textContent,s=n.length;for(e=0;e<a&&t[e]===n[e];e++);var o=a-e;for(l=1;l<=o&&t[a-l]===n[s-l];l++);return bs=n.slice(e,1<l?1-l:void 0)}function ys(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function vs(){return!0}function Cd(){return!1}function Yt(e){function t(a,l,n,s,o){this._reactName=a,this._targetInst=n,this.type=l,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(a=e[f],this[f]=a?a(s):s[f]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?vs:Cd,this.isPropagationStopped=Cd,this}return re(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=vs)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=vs)},persist:function(){},isPersistent:vs}),t}var pl={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ws=Yt(pl),pi=re({},pl,{view:0,detail:0}),Xh=Yt(pi),co,uo,_i,Ss=re({},pi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:mo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==_i&&(_i&&e.type==="mousemove"?(co=e.screenX-_i.screenX,uo=e.screenY-_i.screenY):uo=co=0,_i=e),co)},movementY:function(e){return"movementY"in e?e.movementY:uo}}),Dd=Yt(Ss),Zh=re({},Ss,{dataTransfer:0}),Kh=Yt(Zh),Qh=re({},pi,{relatedTarget:0}),fo=Yt(Qh),Jh=re({},pl,{animationName:0,elapsedTime:0,pseudoElement:0}),Wh=Yt(Jh),e0=re({},pl,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),t0=Yt(e0),a0=re({},pl,{data:0}),kd=Yt(a0),l0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},n0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},i0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function s0(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=i0[e])?!!t[e]:!1}function mo(){return s0}var r0=re({},pi,{key:function(e){if(e.key){var t=l0[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ys(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?n0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:mo,charCode:function(e){return e.type==="keypress"?ys(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ys(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),o0=Yt(r0),c0=re({},Ss,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Od=Yt(c0),u0=re({},pl,{submitter:0}),d0=Yt(u0),f0=re({},pi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:mo}),m0=Yt(f0),p0=re({},pl,{propertyName:0,elapsedTime:0,pseudoElement:0}),_0=Yt(p0),h0=re({},Ss,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),g0=Yt(h0),x0=re({},pl,{newState:0,oldState:0,source:0}),b0=Yt(x0),y0=[9,13,27,32],po=Ka&&"CompositionEvent"in window,hi=null;Ka&&"documentMode"in document&&(hi=document.documentMode);var v0=Ka&&"TextEvent"in window&&!hi,Rd=Ka&&(!po||hi&&8<hi&&11>=hi),Md=" ",Ld=!1;function Ud(e,t){switch(e){case"keyup":return y0.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Fd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var vn=!1;function w0(e,t){switch(e){case"compositionend":return Fd(t);case"keypress":return t.which!==32?null:(Ld=!0,Md);case"textInput":return e=t.data,e===Md&&Ld?null:e;default:return null}}function S0(e,t){if(vn)return e==="compositionend"||!po&&Ud(e,t)?(e=jd(),bs=oo=ml=null,vn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Rd&&t.locale!=="ko"?null:t.data;default:return null}}var E0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function zd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!E0[e.type]:t==="textarea"}function Bd(e,t,a,l){bn?yn?yn.push(l):yn=[l]:bn=l,t=Er(t,"onChange"),0<t.length&&(a=new ws("onChange","change",null,a,l),e.push({event:a,listeners:t}))}var gi=null,xi=null;function N0(e){Tp(e,0)}function Es(e){var t=di(e);if(yd(t))return e}function Gd(e,t){if(e==="change")return t}var Id=!1;if(Ka){var _o;if(Ka){var ho="oninput"in document;if(!ho){var Vd=document.createElement("div");Vd.setAttribute("oninput","return;"),ho=typeof Vd.oninput=="function"}_o=ho}else _o=!1;Id=_o&&(!document.documentMode||9<document.documentMode)}function qd(){gi&&(gi.detachEvent("onpropertychange",Hd),xi=gi=null)}function Hd(e){if(e.propertyName==="value"&&Es(xi)){var t=[];Bd(t,xi,e,io(e)),Td(N0,t)}}function A0(e,t,a){e==="focusin"?(qd(),gi=t,xi=a,gi.attachEvent("onpropertychange",Hd)):e==="focusout"&&qd()}function T0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Es(xi)}function j0(e,t){if(e==="click")return Es(t)}function C0(e,t){if(e==="input"||e==="change")return Es(t)}function D0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var oa=typeof Object.is=="function"?Object.is:D0;function bi(e,t){if(oa(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),l=Object.keys(t);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var n=a[l];if(!K.call(t,n)||!oa(e[n],t[n]))return!1}return!0}function go(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Pd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function $d(e,t){var a=Pd(e);e=0;for(var l;a;){if(a.nodeType===3){if(l=e+a.textContent.length,e<=t&&l>=t)return{node:a,offset:t-e};e=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Pd(a)}}function Yd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Yd(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Xd(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=go(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=go(e.document)}return t}function xo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var k0=Ka&&"documentMode"in document&&11>=document.documentMode,wn=null,bo=null,yi=null,yo=!1;function Zd(e,t,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;yo||wn==null||wn!==go(l)||(l=wn,"selectionStart"in l&&xo(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),yi&&bi(yi,l)||(yi=l,l=Er(bo,"onSelect"),0<l.length&&(t=new ws("onSelect","select",null,t,a),e.push({event:t,listeners:l}),t.target=wn)))}function Pl(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Sn={animationend:Pl("Animation","AnimationEnd"),animationiteration:Pl("Animation","AnimationIteration"),animationstart:Pl("Animation","AnimationStart"),transitionrun:Pl("Transition","TransitionRun"),transitionstart:Pl("Transition","TransitionStart"),transitioncancel:Pl("Transition","TransitionCancel"),transitionend:Pl("Transition","TransitionEnd")},vo={},Kd={};Ka&&(Kd=document.createElement("div").style,"AnimationEvent"in window||(delete Sn.animationend.animation,delete Sn.animationiteration.animation,delete Sn.animationstart.animation),"TransitionEvent"in window||delete Sn.transitionend.transition);function $l(e){if(vo[e])return vo[e];if(!Sn[e])return e;var t=Sn[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Kd)return vo[e]=t[a];return e}var Qd=$l("animationend"),Jd=$l("animationiteration"),Wd=$l("animationstart"),O0=$l("transitionrun"),R0=$l("transitionstart"),M0=$l("transitioncancel"),ef=$l("transitionend"),tf=new Map,wo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");wo.push("scrollEnd");function Aa(e,t){tf.set(e,t),Hl(t,[e])}var L0=0;function Qa(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Da.identifierPrefix;var a=L0++;return e="_"+e+"t_"+a.toString(32)+"_",t.autoName=e}function af(e){if(e==null||typeof e=="string")return e;var t=null,a=qn;if(a!==null)for(var l=0;l<a.length;l++){var n=e[a[l]];if(n!=null){if(n==="none")return"none";t=t==null?n:t+(" "+n)}}return t??e.default}function Ja(e,t){return e=af(e),t=af(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Ns=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ha=[],En=0,So=0;function As(){for(var e=En,t=So=En=0;t<e;){var a=ha[t];ha[t++]=null;var l=ha[t];ha[t++]=null;var n=ha[t];ha[t++]=null;var s=ha[t];if(ha[t++]=null,l!==null&&n!==null){var o=l.pending;o===null?n.next=n:(n.next=o.next,o.next=n),l.pending=n}s!==0&&lf(a,n,s)}}function Ts(e,t,a,l){ha[En++]=e,ha[En++]=t,ha[En++]=a,ha[En++]=l,So|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function Eo(e,t,a,l){return Ts(e,t,a,l),js(e)}function Yl(e,t){return Ts(e,null,null,t),js(e)}function lf(e,t,a){e.lanes|=a;var l=e.alternate;l!==null&&(l.lanes|=a);for(var n=!1,s=e.return;s!==null;)s.childLanes|=a,l=s.alternate,l!==null&&(l.childLanes|=a),s.tag===22&&(e=s.stateNode,e===null||e._visibility&1||(n=!0)),e=s,s=s.return;return e.tag===3?(s=e.stateNode,n&&t!==null&&(n=31-sa(a),e=s.hiddenUpdates,l=e[n],l===null?e[n]=[t]:l.push(t),t.lane=a|536870912),s):null}function js(e){if(50<Vi)throw Vi=0,gr=null,Error(u(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Nn={};function U0(e,t,a,l){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ea(e,t,a,l){return new U0(e,t,a,l)}function No(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Wa(e,t){var a=e.alternate;return a===null?(a=ea(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function nf(e,t){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Cs(e,t,a,l,n,s){var o=0;if(l=e,typeof l=="function")No(l)&&(o=1);else if(typeof l=="string")o=ux(e,a,oe.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case fe:return e=ea(31,a,t,n),e.elementType=fe,e.lanes=s,e;case Re:return Xl(a.children,n,s,t);case Te:o=8,n|=24;break;case ce:return e=ea(12,a,t,n|2),e.elementType=ce,e.lanes=s,e;case de:return e=ea(13,a,t,n),e.elementType=de,e.lanes=s,e;case ne:return e=ea(19,a,t,n),e.elementType=ne,e.lanes=s,e;case He:case x:return e=n|32,e=ea(30,a,t,e),e.elementType=x,e.lanes=s,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case Ee:o=10;break e;case Ye:o=9;break e;case Y:o=11;break e;case Oe:o=14;break e;case Q:o=16,l=null;break e}o=29,a=Error(u(130,e===null?"null":typeof e,"")),l=null}return t=ea(o,a,t,n),t.elementType=e,t.type=l,t.lanes=s,t}function Xl(e,t,a,l){return e=ea(7,e,l,t),e.lanes=a,e}function Ao(e,t,a){return e=ea(6,e,null,t),e.lanes=a,e}function sf(e){var t=ea(18,null,null,0);return t.stateNode=e,t}function To(e,t,a){return t=ea(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var rf=new WeakMap;function ga(e,t){if(typeof e=="object"&&e!==null){var a=rf.get(e);return a!==void 0?a:(t={value:e,source:t,stack:be(t)},rf.set(e,t),t)}return{value:e,source:t,stack:be(t)}}var An=[],Tn=0,Ds=null,vi=0,xa=[],ba=0,_l=null,Fa=1,za="";function el(e,t){An[Tn++]=vi,An[Tn++]=Ds,Ds=e,vi=t}function of(e,t,a){xa[ba++]=Fa,xa[ba++]=za,xa[ba++]=_l,_l=e;var l=Fa;e=za;var n=32-sa(l)-1;l&=~(1<<n),a+=1;var s=32-sa(t)+n;if(30<s){var o=n-n%5;s=(l&(1<<o)-1).toString(32),l>>=o,n-=o,Fa=1<<32-sa(t)+n|a<<n|l,za=s+e}else Fa=1<<s|a<<n|l,za=e}function ks(e){e.return!==null&&(el(e,1),of(e,1,0))}function jo(e){for(;e===Ds;)Ds=An[--Tn],An[Tn]=null,vi=An[--Tn],An[Tn]=null;for(;e===_l;)_l=xa[--ba],xa[ba]=null,za=xa[--ba],xa[ba]=null,Fa=xa[--ba],xa[ba]=null}function cf(e,t){xa[ba++]=Fa,xa[ba++]=za,xa[ba++]=_l,Fa=t.id,za=t.overflow,_l=e}var Lt=null,mt=null,Fe=!1,hl=null,ya=!1,Co=Error(u(519));function gl(e){var t=Error(u(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw wi(ga(t,e)),Co}function uf(e){var t=e.stateNode,a=e.type,l=e.memoizedProps;switch(t[zt]=e,t[Wt]=l,a){case"dialog":Ge("cancel",t),Ge("close",t);break;case"iframe":case"object":case"embed":Ge("load",t);break;case"video":case"audio":for(a=0;a<Hi.length;a++)Ge(Hi[a],t);break;case"source":Ge("error",t);break;case"img":case"image":case"link":Ge("error",t),Ge("load",t);break;case"details":Ge("toggle",t);break;case"input":Ge("invalid",t),vd(t,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":Ge("invalid",t);break;case"textarea":Ge("invalid",t),Sd(t,l.value,l.defaultValue,l.children)}a=l.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||l.suppressHydrationWarning===!0||kp(t.textContent,a)?(l.popover!=null&&(Ge("beforetoggle",t),Ge("toggle",t)),l.onScroll!=null&&Ge("scroll",t),l.onScrollEnd!=null&&Ge("scrollend",t),l.onClick!=null&&(t.onclick=Ua),t=!0):t=!1,t||gl(e,!0)}function Os(e){for(Lt=e.return;Lt;)switch(Lt.tag){case 5:case 31:case 13:ya=!1;return;case 27:case 3:ya=!0;return;default:Lt=Lt.return}}function jn(e){if(e!==Lt)return!1;if(!Fe)return Os(e),Fe=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||iu(e.type,e.memoizedProps)),a=!a),a&&mt&&gl(e),Os(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));mt=Kp(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));mt=Kp(e)}else t===27?(t=mt,Rl(e.type)?(e=pu,pu=null,mt=e):mt=t):mt=Lt?wa(e.stateNode.nextSibling):null;return!0}function Zl(){mt=Lt=null,Fe=!1}function Do(){var e=hl;return e!==null&&(la===null?la=e:la.push.apply(la,e),hl=null),e}function wi(e){hl===null?hl=[e]:hl.push(e)}var ko=gt(null),Kl=null,tl=null;function xl(e,t,a){H(ko,t._currentValue),t._currentValue=a}function al(e){e._currentValue=ko.current,y(ko)}function Rs(e,t,a){for(;e!==null;){var l=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),e===a)break;e=e.return}}function Oo(e,t,a,l){var n=e.child;for(n!==null&&(n.return=e);n!==null;){var s=n.dependencies;if(s!==null){var o=n.child;s=s.firstContext;e:for(;s!==null;){var f=s;s=n;for(var _=0;_<t.length;_++)if(f.context===t[_]){s.lanes|=a,f=s.alternate,f!==null&&(f.lanes|=a),Rs(s.return,a,e),l||(o=null);break e}s=f.next}}else if(n.tag===18){if(o=n.return,o===null)throw Error(u(341));o.lanes|=a,s=o.alternate,s!==null&&(s.lanes|=a),Rs(o,a,e),o=null}else n.tag===13&&n.memoizedState!==null&&n.memoizedState.dehydrated===null?(n.lanes|=a,o=n.alternate,o!==null&&(o.lanes|=a),Rs(n.return,a,e),o=n.child,o=o!==null?o.sibling:null):o=n.child;if(o!==null)o.return=n;else for(o=n;o!==null;){if(o===e){o=null;break}if(n=o.sibling,n!==null){n.return=o.return,o=n;break}o=o.return}n=o}}function Ql(e,t,a,l){e=null;for(var n=t,s=!1;n!==null;){if(!s){if((n.flags&524288)!==0)s=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var o=n.alternate;if(o===null)throw Error(u(387));if(o=o.memoizedProps,o!==null){var f=n.type;oa(n.pendingProps.value,o.value)||(e!==null?e.push(f):e=[f])}}else if(n===xt.current){if(o=n.alternate,o===null)throw Error(u(387));o.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(e!==null?e.push(Wn):e=[Wn])}n=n.return}return e!==null&&Oo(t,e,a,l),t.flags|=262144,e!==null}function Ms(e){for(e=e.firstContext;e!==null;){if(!oa(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Jl(e){Kl=e,tl=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Bt(e){return df(Kl,e)}function Ls(e,t){return Kl===null&&Jl(e),df(e,t)}function df(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},tl===null){if(e===null)throw Error(u(308));tl=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else tl=tl.next=t;return a}var F0=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,l){e.push(l)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},z0=r.unstable_scheduleCallback,B0=r.unstable_NormalPriority,At={$$typeof:Ee,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ro(){return{controller:new F0,data:new Map,refCount:0}}function Si(e){e.refCount--,e.refCount===0&&z0(B0,function(){e.controller.abort()})}function ff(e,t){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<t.length;e++){var l=t[e];a.indexOf(l)===-1&&a.push(l)}}}var Ei=null;function G0(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ni=null,Mo=0,Wl=0,Cn=null;function I0(e,t){if(Ni===null){var a=Ni=[];Mo=0,Wl=Kc(),Cn={status:"pending",value:void 0,then:function(l){a.push(l)}}}return Mo++,t.then(mf,mf),t}function mf(){if(--Mo===0&&(Ei=null,Ni!==null)){Cn!==null&&(Cn.status="fulfilled");var e=Ni;Ni=null,Wl=0,Cn=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function V0(e,t){var a=[],l={status:"pending",value:null,reason:null,then:function(n){a.push(n)}};return e.then(function(){l.status="fulfilled",l.value=t;for(var n=0;n<a.length;n++)(0,a[n])(t)},function(n){for(l.status="rejected",l.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),l}var pf=se.S;se.S=function(e,t){if(sp=Et(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&I0(e,t),Ei!==null)for(var a=Yn;a!==null;)ff(a,Ei),a=a.next;if(a=e.types,a!==null){for(var l=Yn;l!==null;)ff(l,a),l=l.next;if(Wl!==0){l=Ei,l===null&&(l=Ei=[]);for(var n=0;n<a.length;n++){var s=a[n];l.indexOf(s)===-1&&l.push(s)}}}pf!==null&&pf(e,t)};var en=gt(null);function Lo(){var e=en.current;return e!==null?e:dt.pooledCache}function Us(e,t){t===null?H(en,en.current):H(en,t.pool)}function _f(){var e=Lo();return e===null?null:{parent:At._currentValue,pool:e}}var Dn=Error(u(460)),Uo=Error(u(474)),Fs=Error(u(542)),zs={then:function(){}};function hf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function gf(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(Ua,Ua),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,bf(e),e===void 0&&!("reason"in t)?Error(u(600)):e;default:if(typeof t.status=="string")t.then(Ua,Ua);else{if(e=dt,e!==null&&100<e.shellSuspendCounter)throw Error(u(482));e=t,e.status="pending",e.then(function(l){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=l}},function(l){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=l}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,bf(e),e}throw an=t,Dn}}function tn(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(an=a,Dn):a}}var an=null;function xf(){if(an===null)throw Error(u(459));var e=an;return an=null,e}function bf(e){if(e===Dn||e===Fs)throw Error(u(483))}var kn=null,Ai=0;function Bs(e){var t=Ai;return Ai+=1,kn===null&&(kn=[]),gf(kn,e,t)}function bl(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Gs(e,t){throw t.$$typeof===ue?Error(u(525)):(e=Object.prototype.toString.call(t),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function yf(e){function t(A,v){if(e){var D=A.deletions;D===null?(A.deletions=[v],A.flags|=16):D.push(v)}}function a(A,v){if(!e)return null;for(;v!==null;)t(A,v),v=v.sibling;return null}function l(A){for(var v=new Map;A!==null;)A.key===null?v.set(A.index,A):v.set(A.key,A),A=A.sibling;return v}function n(A,v){return A=Wa(A,v),A.index=0,A.sibling=null,A}function s(A,v,D){return A.index=D,e?(D=A.alternate,D!==null?(D=D.index,D<v?(A.flags|=2,v):D):(A.flags|=134217730,v)):(A.flags|=1048576,v)}function o(A){return e&&A.alternate===null&&(A.flags|=134217730),A}function f(A,v,D,z){return v===null||v.tag!==6?(v=Ao(D,A.mode,z),v.return=A,v):(v=n(v,D),v.return=A,v)}function _(A,v,D,z){var me=D.type;return me===Re?(A=L(A,v,D.props.children,z,D.key),bl(A,D),A):v!==null&&(v.elementType===me||typeof me=="object"&&me!==null&&me.$$typeof===Q&&tn(me)===v.type)?(v=n(v,D.props),bl(v,D),v.return=A,v):(v=Cs(D.type,D.key,D.props,null,A.mode,z),bl(v,D),v.return=A,v)}function j(A,v,D,z){return v===null||v.tag!==4||v.stateNode.containerInfo!==D.containerInfo||v.stateNode.implementation!==D.implementation?(v=To(D,A.mode,z),v.return=A,v):(v=n(v,D.children||[]),v.return=A,v)}function L(A,v,D,z,me){return v===null||v.tag!==7?(v=Xl(D,A.mode,z,me),v.return=A,v):(v=n(v,D),v.return=A,v)}function B(A,v,D){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return v=Ao(""+v,A.mode,D),v.return=A,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Ae:return D=Cs(v.type,v.key,v.props,null,A.mode,D),bl(D,v),D.return=A,D;case we:return v=To(v,A.mode,D),v.return=A,v;case Q:return v=tn(v),B(A,v,D)}if(ye(v)||J(v))return v=Xl(v,A.mode,D,null),v.return=A,v;if(typeof v.then=="function")return B(A,Bs(v),D);if(v.$$typeof===Ee)return B(A,Ls(A,v),D);Gs(A,v)}return null}function N(A,v,D,z){var me=v!==null?v.key:null;if(typeof D=="string"&&D!==""||typeof D=="number"||typeof D=="bigint")return me!==null?null:f(A,v,""+D,z);if(typeof D=="object"&&D!==null){switch(D.$$typeof){case Ae:return D.key===me?_(A,v,D,z):null;case we:return D.key===me?j(A,v,D,z):null;case Q:return D=tn(D),N(A,v,D,z)}if(ye(D)||J(D))return me!==null?null:L(A,v,D,z,null);if(typeof D.then=="function")return N(A,v,Bs(D),z);if(D.$$typeof===Ee)return N(A,v,Ls(A,D),z);Gs(A,D)}return null}function R(A,v,D,z,me){if(typeof z=="string"&&z!==""||typeof z=="number"||typeof z=="bigint")return A=A.get(D)||null,f(v,A,""+z,me);if(typeof z=="object"&&z!==null){switch(z.$$typeof){case Ae:return A=A.get(z.key===null?D:z.key)||null,_(v,A,z,me);case we:return A=A.get(z.key===null?D:z.key)||null,j(v,A,z,me);case Q:return z=tn(z),R(A,v,D,z,me)}if(ye(z)||J(z))return A=A.get(D)||null,L(v,A,z,me,null);if(typeof z.then=="function")return R(A,v,D,Bs(z),me);if(z.$$typeof===Ee)return R(A,v,D,Ls(v,z),me);Gs(v,z)}return null}function ae(A,v,D,z){for(var me=null,qe=null,ve=v,Ne=v=0,Ct=null;ve!==null&&Ne<D.length;Ne++){ve.index>Ne?(Ct=ve,ve=null):Ct=ve.sibling;var $e=N(A,ve,D[Ne],z);if($e===null){ve===null&&(ve=Ct);break}e&&ve&&$e.alternate===null&&t(A,ve),v=s($e,v,Ne),qe===null?me=$e:qe.sibling=$e,qe=$e,ve=Ct}if(Ne===D.length)return a(A,ve),Fe&&el(A,Ne),me;if(ve===null){for(;Ne<D.length;Ne++)ve=B(A,D[Ne],z),ve!==null&&(v=s(ve,v,Ne),qe===null?me=ve:qe.sibling=ve,qe=ve);return Fe&&el(A,Ne),me}for(ve=l(ve);Ne<D.length;Ne++)Ct=R(ve,A,Ne,D[Ne],z),Ct!==null&&(e&&($e=Ct.alternate,$e!==null&&ve.delete($e.key===null?Ne:$e.key)),v=s(Ct,v,Ne),qe===null?me=Ct:qe.sibling=Ct,qe=Ct);return e&&ve.forEach(function(zl){return t(A,zl)}),Fe&&el(A,Ne),me}function _e(A,v,D,z){if(D==null)throw Error(u(151));for(var me=null,qe=null,ve=v,Ne=v=0,Ct=null,$e=D.next();ve!==null&&!$e.done;Ne++,$e=D.next()){ve.index>Ne?(Ct=ve,ve=null):Ct=ve.sibling;var zl=N(A,ve,$e.value,z);if(zl===null){ve===null&&(ve=Ct);break}e&&ve&&zl.alternate===null&&t(A,ve),v=s(zl,v,Ne),qe===null?me=zl:qe.sibling=zl,qe=zl,ve=Ct}if($e.done)return a(A,ve),Fe&&el(A,Ne),me;if(ve===null){for(;!$e.done;Ne++,$e=D.next())$e=B(A,$e.value,z),$e!==null&&(v=s($e,v,Ne),qe===null?me=$e:qe.sibling=$e,qe=$e);return Fe&&el(A,Ne),me}for(ve=l(ve);!$e.done;Ne++,$e=D.next())$e=R(ve,A,Ne,$e.value,z),$e!==null&&(e&&(Ct=$e.alternate,Ct!==null&&ve.delete(Ct.key===null?Ne:Ct.key)),v=s($e,v,Ne),qe===null?me=$e:qe.sibling=$e,qe=$e);return e&&ve.forEach(function(wx){return t(A,wx)}),Fe&&el(A,Ne),me}function Ue(A,v,D,z){if(typeof D=="object"&&D!==null&&D.type===Re&&D.key===null&&D.props.ref===void 0&&(D=D.props.children),typeof D=="object"&&D!==null){switch(D.$$typeof){case Ae:e:{for(var me=D.key;v!==null;){if(v.key===me){if(me=D.type,me===Re){if(v.tag===7){a(A,v.sibling),z=n(v,D.props.children),bl(z,D),z.return=A,A=z;break e}}else if(v.elementType===me||typeof me=="object"&&me!==null&&me.$$typeof===Q&&tn(me)===v.type){a(A,v.sibling),z=n(v,D.props),bl(z,D),z.return=A,A=z;break e}a(A,v);break}else t(A,v);v=v.sibling}D.type===Re?(z=Xl(D.props.children,A.mode,z,D.key),bl(z,D),z.return=A,A=z):(z=Cs(D.type,D.key,D.props,null,A.mode,z),bl(z,D),z.return=A,A=z)}return o(A);case we:e:{for(me=D.key;v!==null;){if(v.key===me)if(v.tag===4&&v.stateNode.containerInfo===D.containerInfo&&v.stateNode.implementation===D.implementation){a(A,v.sibling),z=n(v,D.children||[]),z.return=A,A=z;break e}else{a(A,v);break}else t(A,v);v=v.sibling}z=To(D,A.mode,z),z.return=A,A=z}return o(A);case Q:return D=tn(D),Ue(A,v,D,z)}if(ye(D))return ae(A,v,D,z);if(J(D)){if(me=J(D),typeof me!="function")throw Error(u(150));return D=me.call(D),_e(A,v,D,z)}if(typeof D.then=="function")return Ue(A,v,Bs(D),z);if(D.$$typeof===Ee)return Ue(A,v,Ls(A,D),z);Gs(A,D)}return typeof D=="string"&&D!==""||typeof D=="number"||typeof D=="bigint"?(D=""+D,v!==null&&v.tag===6?(a(A,v.sibling),z=n(v,D),z.return=A,A=z):(a(A,v),z=Ao(D,A.mode,z),z.return=A,A=z),o(A)):a(A,v)}return function(A,v,D,z){try{Ai=0;var me=Ue(A,v,D,z);return kn=null,me}catch(ve){if(ve===Dn||ve===Fs)throw ve;var qe=ea(29,ve,null,A.mode);return qe.lanes=z,qe.return=A,qe}finally{}}}var ln=yf(!0),vf=yf(!1),yl=!1;function Fo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function zo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function vl(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function wl(e,t,a){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(Je&2)!==0){var n=l.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),l.pending=t,t=js(e),lf(e,null,a),t}return Ts(e,l,t,a),js(e)}function Ti(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,rd(e,a)}}function Bo(e,t){var a=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var n=null,s=null;if(a=a.firstBaseUpdate,a!==null){do{var o={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};s===null?n=s=o:s=s.next=o,a=a.next}while(a!==null);s===null?n=s=t:s=s.next=t}else n=s=t;a={baseState:l.baseState,firstBaseUpdate:n,lastBaseUpdate:s,shared:l.shared,callbacks:l.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var Go=!1;function ji(){if(Go){var e=Cn;if(e!==null)throw e}}function Ci(e,t,a,l){Go=!1;var n=e.updateQueue;yl=!1;var s=n.firstBaseUpdate,o=n.lastBaseUpdate,f=n.shared.pending;if(f!==null){n.shared.pending=null;var _=f,j=_.next;_.next=null,o===null?s=j:o.next=j,o=_;var L=e.alternate;L!==null&&(L=L.updateQueue,f=L.lastBaseUpdate,f!==o&&(f===null?L.firstBaseUpdate=j:f.next=j,L.lastBaseUpdate=_))}if(s!==null){var B=n.baseState;o=0,L=j=_=null,f=s;do{var N=f.lane&-536870913,R=N!==f.lane;if(R?(Ve&N)===N:(l&N)===N){N!==0&&N===Wl&&(Go=!0),L!==null&&(L=L.next={lane:0,tag:f.tag,payload:f.payload,callback:null,next:null});e:{var ae=e,_e=f;N=t;var Ue=a;switch(_e.tag){case 1:if(ae=_e.payload,typeof ae=="function"){B=ae.call(Ue,B,N);break e}B=ae;break e;case 3:ae.flags=ae.flags&-65537|128;case 0:if(ae=_e.payload,N=typeof ae=="function"?ae.call(Ue,B,N):ae,N==null)break e;B=re({},B,N);break e;case 2:yl=!0}}N=f.callback,N!==null&&(e.flags|=64,R&&(e.flags|=8192),R=n.callbacks,R===null?n.callbacks=[N]:R.push(N))}else R={lane:N,tag:f.tag,payload:f.payload,callback:f.callback,next:null},L===null?(j=L=R,_=B):L=L.next=R,o|=N;if(f=f.next,f===null){if(f=n.shared.pending,f===null)break;R=f,f=R.next,R.next=null,n.lastBaseUpdate=R,n.shared.pending=null}}while(!0);L===null&&(_=B),n.baseState=_,n.firstBaseUpdate=j,n.lastBaseUpdate=L,s===null&&(n.shared.lanes=0),Cl|=o,e.lanes=o,e.memoizedState=B}}function wf(e,t){if(typeof e!="function")throw Error(u(191,e));e.call(t)}function Sf(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)wf(a[e],t)}var Sl=gt(null),Is=gt(0);function Ef(e,t){e=rl,H(Is,e),H(Sl,t),rl=e|t.baseLanes}function Io(){H(Is,rl),H(Sl,Sl.current)}function Vo(){rl=Is.current,y(Sl),y(Is)}var Gt=gt(null),$t=null;function El(e){var t=e.alternate;H(It,It.current&1),H(Gt,e),$t===null&&(t===null||Sl.current!==null||t.memoizedState!==null)&&($t=e)}function qo(e){H(It,It.current),H(Gt,e),$t===null&&($t=e)}function Nf(e){e.tag===22?(H(It,It.current),H(Gt,e),$t===null&&($t=e)):Nl()}function Nl(){H(It,It.current),H(Gt,Gt.current)}function ca(e){y(Gt),$t===e&&($t=null),y(It)}var It=gt(0);function Di(e,t){H(Gt,Gt.current),H(It,t)}function Ho(e){y(It),y(Gt),$t===e&&($t=null)}function Vs(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||fu(a)||mu(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ll=0,Le=null,ot=null,Tt=null,qs=!1,On=!1,nn=!1,Hs=0,ki=0,Rn=null,q0=0;function vt(){throw Error(u(321))}function Po(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!oa(e[a],t[a]))return!1;return!0}function $o(e,t,a,l,n,s){return ll=s,Le=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,se.H=e===null||e.memoizedState===null?om:cm,nn=!1,s=a(l,n),nn=!1,On&&(s=Tf(t,a,l,n)),Af(e),s}function Af(e){se.H=Qs;var t=ot!==null&&ot.next!==null;if(ll=0,Tt=ot=Le=null,qs=!1,ki=0,Rn=null,t)throw Error(u(300));e===null||jt||(e=e.dependencies,e!==null&&Ms(e)&&(jt=!0))}function Tf(e,t,a,l){Le=e;var n=0;do{if(On&&(Rn=null),ki=0,On=!1,25<=n)throw Error(u(301));if(n+=1,Tt=ot=null,e.updateQueue!=null){var s=e.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}se.H=Q0,s=t(a,l)}while(On);return s}function H0(){var e=se.H,t=e.useState()[0];return t=typeof t.then=="function"?Oi(t):t,e=e.useState()[0],(ot!==null?ot.memoizedState:null)!==e&&(Le.flags|=1024),t}function Yo(){var e=Hs!==0;return Hs=0,e}function Xo(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function Zo(e){if(qs){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}qs=!1}ll=0,Tt=ot=Le=null,On=!1,ki=Hs=0,Rn=null}function Xt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Tt===null?Le.memoizedState=Tt=e:Tt=Tt.next=e,Tt}function St(){if(ot===null){var e=Le.alternate;e=e!==null?e.memoizedState:null}else e=ot.next;var t=Tt===null?Le.memoizedState:Tt.next;if(t!==null)Tt=t,ot=e;else{if(e===null)throw Le.alternate===null?Error(u(467)):Error(u(310));ot=e,e={memoizedState:ot.memoizedState,baseState:ot.baseState,baseQueue:ot.baseQueue,queue:ot.queue,next:null},Tt===null?Le.memoizedState=Tt=e:Tt=Tt.next=e}return Tt}function Ps(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Oi(e){var t=ki;return ki+=1,Rn===null&&(Rn=[]),e=gf(Rn,e,t),t=Le,(Tt===null?t.memoizedState:Tt.next)===null&&(t=t.alternate,se.H=t===null||t.memoizedState===null?om:cm),e}function $s(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Oi(e);if(e.$$typeof===I)return;if(e.$$typeof===Ee)return Bt(e)}throw Error(u(438,String(e)))}function Ko(e){var t=null,a=Le.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var l=Le.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(t={data:l.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Ps(),Le.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),l=0;l<e;l++)a[l]=Ze;return t.index++,a}function nl(e,t){return typeof t=="function"?t(e):t}function Ys(e){var t=St();return Qo(t,ot,e)}function Qo(e,t,a){var l=e.queue;if(l===null)throw Error(u(311));l.lastRenderedReducer=a;var n=e.baseQueue,s=l.pending;if(s!==null){if(n!==null){var o=n.next;n.next=s.next,s.next=o}t.baseQueue=n=s,l.pending=null}if(s=e.baseState,n===null)e.memoizedState=s;else{t=n.next;var f=o=null,_=null,j=t,L=!1;do{var B=j.lane&-536870913;if(B!==j.lane?(Ve&B)===B:(ll&B)===B){var N=j.revertLane;if(N===0)_!==null&&(_=_.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),B===Wl&&(L=!0);else if((ll&N)===N){j=j.next,N===Wl&&(L=!0);continue}else B={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},_===null?(f=_=B,o=s):_=_.next=B,Le.lanes|=N,Cl|=N;B=j.action,nn&&a(s,B),s=j.hasEagerState?j.eagerState:a(s,B)}else N={lane:B,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},_===null?(f=_=N,o=s):_=_.next=N,Le.lanes|=B,Cl|=B;j=j.next}while(j!==null&&j!==t);if(_===null?o=s:_.next=f,!oa(s,e.memoizedState)&&(jt=!0,L&&(a=Cn,a!==null)))throw a;e.memoizedState=s,e.baseState=o,e.baseQueue=_,l.lastRenderedState=s}return n===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Jo(e){var t=St(),a=t.queue;if(a===null)throw Error(u(311));a.lastRenderedReducer=e;var l=a.dispatch,n=a.pending,s=t.memoizedState;if(n!==null){a.pending=null;var o=n=n.next;do s=e(s,o.action),o=o.next;while(o!==n);oa(s,t.memoizedState)||(jt=!0),t.memoizedState=s,t.baseQueue===null&&(t.baseState=s),a.lastRenderedState=s}return[s,l]}function jf(e,t,a){var l=Le,n=St(),s=Fe;if(s){if(a===void 0)throw Error(u(407));a=a()}else a=t();var o=!oa((ot||n).memoizedState,a);if(o&&(n.memoizedState=a,jt=!0),n=n.queue,tc(kf.bind(null,l,n,e),[e]),e=n.getSnapshot!==t||o||Tt!==null&&(Tt.memoizedState.tag&1)!==0,Mn(e?9:8,{destroy:void 0},Df.bind(null,l,n,a,t),null),e){if(l.flags|=2048,dt===null)throw Error(u(349));s||(ll&127)!==0||Cf(l,t,a)}return a}function Cf(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=Le.updateQueue,t===null?(t=Ps(),Le.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Df(e,t,a,l){t.value=a,t.getSnapshot=l,Of(t)&&Rf(e)}function kf(e,t,a){return a(function(){Of(t)&&Rf(e)})}function Of(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!oa(e,a)}catch{return!0}}function Rf(e){var t=Yl(e,2);t!==null&&na(t,e,2)}function Wo(e){var t=Xt();if(typeof e=="function"){var a=e;if(e=a(),nn){La(!0);try{a()}finally{La(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:nl,lastRenderedState:e},t}function Mf(e,t,a,l){return e.baseState=a,Qo(e,ot,typeof l=="function"?l:nl)}function P0(e,t,a,l,n){if(Ks(e))throw Error(u(485));if(e=t.action,e!==null){var s={payload:n,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){s.listeners.push(o)}};se.T!==null?a(!0):s.isTransition=!1,l(s),a=t.pending,a===null?(s.next=t.pending=s,Lf(t,s)):(s.next=a.next,t.pending=a.next=s)}}function Lf(e,t){var a=t.action,l=t.payload,n=e.state;if(t.isTransition){var s=se.T,o={};o.types=s!==null?s.types:null,se.T=o;try{var f=a(n,l),_=se.S;_!==null&&_(o,f),Uf(e,t,f)}catch(j){ec(e,t,j)}finally{s!==null&&o.types!==null&&(s.types=o.types),se.T=s}}else try{s=a(n,l),Uf(e,t,s)}catch(j){ec(e,t,j)}}function Uf(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(l){Ff(e,t,l)},function(l){return ec(e,t,l)}):Ff(e,t,a)}function Ff(e,t,a){t.status="fulfilled",t.value=a,zf(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,Lf(e,a)))}function ec(e,t,a){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do t.status="rejected",t.reason=a,zf(t),t=t.next;while(t!==l)}e.action=null}function zf(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Bf(e,t){return t}function Gf(e,t){if(Fe){var a=dt.formState;if(a!==null){e:{var l=Le;if(Fe){if(mt){t:{for(var n=mt,s=ya;n.nodeType!==8;){if(!s){n=null;break t}if(n=wa(n.nextSibling),n===null){n=null;break t}}s=n.data,n=s==="F!"||s==="F"?n:null}if(n){mt=wa(n.nextSibling),l=n.data==="F!";break e}}gl(l)}l=!1}l&&(t=a[0])}}return a=Xt(),a.memoizedState=a.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Bf,lastRenderedState:t},a.queue=l,a=im.bind(null,Le,l),l.dispatch=a,l=Wo(!1),s=sc.bind(null,Le,!1,l.queue),l=Xt(),n={state:t,dispatch:null,action:e,pending:null},l.queue=n,a=P0.bind(null,Le,n,s,a),n.dispatch=a,l.memoizedState=e,[t,a,!1]}function If(e){var t=St();return Vf(t,ot,e)}function Vf(e,t,a){if(t=Qo(e,t,Bf)[0],e=Ys(nl)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var l=Oi(t)}catch(o){throw o===Dn?Fs:o}else l=t;t=St();var n=t.queue,s=n.dispatch;return a!==t.memoizedState&&(Le.flags|=2048,Mn(9,{destroy:void 0},$0.bind(null,n,a),null)),[l,s,e]}function $0(e,t){e.action=t}function qf(e){var t=St(),a=ot;if(a!==null)return Vf(t,a,e);St(),t=t.memoizedState,a=St();var l=a.queue.dispatch;return a.memoizedState=e,[t,l,!1]}function Mn(e,t,a,l){return e={tag:e,create:a,deps:l,inst:t,next:null},t=Le.updateQueue,t===null&&(t=Ps(),Le.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(l=a.next,a.next=e,e.next=l,t.lastEffect=e),e}function Hf(){return St().memoizedState}function Xs(e,t,a,l){var n=Xt();Le.flags|=e,n.memoizedState=Mn(1|t,{destroy:void 0},a,l===void 0?null:l)}function Zs(e,t,a,l){var n=St();l=l===void 0?null:l;var s=n.memoizedState.inst;ot!==null&&l!==null&&Po(l,ot.memoizedState.deps)?n.memoizedState=Mn(t,s,a,l):(Le.flags|=e,n.memoizedState=Mn(1|t,s,a,l))}function Pf(e,t){Xs(8390656,8,e,t)}function tc(e,t){Zs(2048,8,e,t)}function Y0(e){Le.flags|=4;var t=Le.updateQueue;if(t===null)t=Ps(),Le.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function $f(e){var t=St().memoizedState;return Y0({ref:t,nextImpl:e}),function(){if((Je&2)!==0)throw Error(u(440));return t.impl.apply(void 0,arguments)}}function Yf(e,t){return Zs(4,2,e,t)}function Xf(e,t){return Zs(4,4,e,t)}function Zf(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Kf(e,t,a){a=a!=null?a.concat([e]):null,Zs(4,4,Zf.bind(null,t,e),a)}function ac(){}function Qf(e,t){var a=St();t=t===void 0?null:t;var l=a.memoizedState;return t!==null&&Po(t,l[1])?l[0]:(a.memoizedState=[e,t],e)}function Jf(e,t){var a=St();t=t===void 0?null:t;var l=a.memoizedState;if(t!==null&&Po(t,l[1]))return l[0];if(l=e(),nn){La(!0);try{e()}finally{La(!1)}}return a.memoizedState=[l,t],l}function lc(e,t,a){return a===void 0||(ll&1073741824)!==0&&(Ve&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=op(),Le.lanes|=e,Cl|=e,a)}function Wf(e,t,a,l){return oa(a,t)?a:Sl.current!==null?(e=lc(e,a,l),oa(e,t)||(jt=!0),e):(ll&106)===0||(ll&1073741824)!==0&&(Ve&261930)===0?(jt=!0,e.memoizedState=a):(e=op(),Le.lanes|=e,Cl|=e,t)}function em(e,t,a,l,n){var s=xe.p;xe.p=s!==0&&8>s?s:8;var o=se.T,f={};f.types=o!==null?o.types:null,se.T=f,sc(e,!1,t,a);try{var _=n(),j=se.S;if(j!==null&&j(f,_),_!==null&&typeof _=="object"&&typeof _.then=="function"){var L=V0(_,l);Ri(e,t,L,ma(e))}else Ri(e,t,l,ma(e))}catch(B){Ri(e,t,{then:function(){},status:"rejected",reason:B},ma())}finally{xe.p=s,o!==null&&f.types!==null&&(o.types=f.types),se.T=o}}function X0(){}function nc(e,t,a,l){if(e.tag!==5)throw Error(u(476));var n=tm(e).queue;em(e,n,t,tt,a===null?X0:function(){return am(e),a(l)})}function tm(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:tt,baseState:tt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:nl,lastRenderedState:tt},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:nl,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function am(e){var t=tm(e);t.next===null&&(t=e.alternate.memoizedState),Ri(e,t.next.queue,{},ma())}function ic(){return Bt(Wn)}function lm(){return St().memoizedState}function nm(){return St().memoizedState}function Z0(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=ma();e=vl(a);var l=wl(t,e,a);l!==null&&(na(l,t,a),Ti(l,t,a)),t={cache:Ro()},e.payload=t;return}t=t.return}}function K0(e,t,a){var l=ma();a={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ks(e)?sm(t,a):(a=Eo(e,t,a,l),a!==null&&(na(a,e,l),rm(a,t,l)))}function im(e,t,a){var l=ma();Ri(e,t,a,l)}function Ri(e,t,a,l){var n={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ks(e))sm(t,n);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=t.lastRenderedReducer,s!==null))try{var o=t.lastRenderedState,f=s(o,a);if(n.hasEagerState=!0,n.eagerState=f,oa(f,o))return Ts(e,t,n,0),dt===null&&As(),!1}catch{}finally{}if(a=Eo(e,t,n,l),a!==null)return na(a,e,l),rm(a,t,l),!0}return!1}function sc(e,t,a,l){if(l={lane:2,revertLane:Kc(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Ks(e)){if(t)throw Error(u(479))}else t=Eo(e,a,l,2),t!==null&&na(t,e,2)}function Ks(e){var t=e.alternate;return e===Le||t!==null&&t===Le}function sm(e,t){On=qs=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function rm(e,t,a){if((a&4194048)!==0){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,rd(e,a)}}var Qs={readContext:Bt,use:$s,useCallback:vt,useContext:vt,useEffect:vt,useImperativeHandle:vt,useLayoutEffect:vt,useInsertionEffect:vt,useMemo:vt,useReducer:vt,useRef:vt,useState:vt,useDebugValue:vt,useDeferredValue:vt,useTransition:vt,useSyncExternalStore:vt,useId:vt,useHostTransitionStatus:vt,useFormState:vt,useActionState:vt,useOptimistic:vt,useMemoCache:vt,useCacheRefresh:vt,useEffectEvent:vt},om={readContext:Bt,use:$s,useCallback:function(e,t){return Xt().memoizedState=[e,t===void 0?null:t],e},useContext:Bt,useEffect:Pf,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,Xs(4194308,4,Zf.bind(null,t,e),a)},useLayoutEffect:function(e,t){return Xs(4194308,4,e,t)},useInsertionEffect:function(e,t){Xs(4,2,e,t)},useMemo:function(e,t){var a=Xt();t=t===void 0?null:t;var l=e();if(nn){La(!0);try{e()}finally{La(!1)}}return a.memoizedState=[l,t],l},useReducer:function(e,t,a){var l=Xt();if(a!==void 0){var n=a(t);if(nn){La(!0);try{a(t)}finally{La(!1)}}}else n=t;return l.memoizedState=l.baseState=n,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},l.queue=e,e=e.dispatch=K0.bind(null,Le,e),[l.memoizedState,e]},useRef:function(e){var t=Xt();return e={current:e},t.memoizedState=e},useState:function(e){e=Wo(e);var t=e.queue,a=im.bind(null,Le,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:ac,useDeferredValue:function(e,t){var a=Xt();return lc(a,e,t)},useTransition:function(){var e=Wo(!1);return e=em.bind(null,Le,e.queue,!0,!1),Xt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var l=Le,n=Xt();if(Fe){if(a===void 0)throw Error(u(407));a=a()}else{if(a=t(),dt===null)throw Error(u(349));(Ve&127)!==0||Cf(l,t,a)}n.memoizedState=a;var s={value:a,getSnapshot:t};return n.queue=s,Pf(kf.bind(null,l,s,e),[e]),l.flags|=2048,Mn(9,{destroy:void 0},Df.bind(null,l,s,a,t),null),a},useId:function(){var e=Xt(),t=dt.identifierPrefix;if(Fe){var a=za,l=Fa;a=(l&~(1<<32-sa(l)-1)).toString(32)+a,t="_"+t+"R_"+a,a=Hs++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=q0++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:ic,useFormState:Gf,useActionState:Gf,useOptimistic:function(e){var t=Xt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=sc.bind(null,Le,!0,a),a.dispatch=t,[e,t]},useMemoCache:Ko,useCacheRefresh:function(){return Xt().memoizedState=Z0.bind(null,Le)},useEffectEvent:function(e){var t=Xt(),a={impl:e};return t.memoizedState=a,function(){if((Je&2)!==0)throw Error(u(440));return a.impl.apply(void 0,arguments)}}},cm={readContext:Bt,use:$s,useCallback:Qf,useContext:Bt,useEffect:tc,useImperativeHandle:Kf,useInsertionEffect:Yf,useLayoutEffect:Xf,useMemo:Jf,useReducer:Ys,useRef:Hf,useState:function(){return Ys(nl)},useDebugValue:ac,useDeferredValue:function(e,t){var a=St();return Wf(a,ot.memoizedState,e,t)},useTransition:function(){var e=Ys(nl)[0],t=St().memoizedState;return[typeof e=="boolean"?e:Oi(e),t]},useSyncExternalStore:jf,useId:lm,useHostTransitionStatus:ic,useFormState:If,useActionState:If,useOptimistic:function(e,t){var a=St();return Mf(a,ot,e,t)},useMemoCache:Ko,useCacheRefresh:nm,useEffectEvent:$f},Q0={readContext:Bt,use:$s,useCallback:Qf,useContext:Bt,useEffect:tc,useImperativeHandle:Kf,useInsertionEffect:Yf,useLayoutEffect:Xf,useMemo:Jf,useReducer:Jo,useRef:Hf,useState:function(){return Jo(nl)},useDebugValue:ac,useDeferredValue:function(e,t){var a=St();return ot===null?lc(a,e,t):Wf(a,ot.memoizedState,e,t)},useTransition:function(){var e=Jo(nl)[0],t=St().memoizedState;return[typeof e=="boolean"?e:Oi(e),t]},useSyncExternalStore:jf,useId:lm,useHostTransitionStatus:ic,useFormState:qf,useActionState:qf,useOptimistic:function(e,t){var a=St();return ot!==null?Mf(a,ot,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Ko,useCacheRefresh:nm,useEffectEvent:$f};function rc(e,t,a,l){t=e.memoizedState,a=a(l,t),a=a==null?t:re({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var oc={enqueueSetState:function(e,t,a){e=e._reactInternals;var l=ma(),n=vl(l);n.payload=t,a!=null&&(n.callback=a),t=wl(e,n,l),t!==null&&(na(t,e,l),Ti(t,e,l))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var l=ma(),n=vl(l);n.tag=1,n.payload=t,a!=null&&(n.callback=a),t=wl(e,n,l),t!==null&&(na(t,e,l),Ti(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=ma(),l=vl(a);l.tag=2,t!=null&&(l.callback=t),t=wl(e,l,a),t!==null&&(na(t,e,a),Ti(t,e,a))}};function um(e,t,a,l,n,s,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,s,o):t.prototype&&t.prototype.isPureReactComponent?!bi(a,l)||!bi(n,s):!0}function dm(e,t,a,l){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,l),t.state!==e&&oc.enqueueReplaceState(t,t.state,null)}function sn(e,t){var a=t;if("ref"in t){a={};for(var l in t)l!=="ref"&&(a[l]=t[l])}if(e=e.defaultProps){a===t&&(a=re({},a));for(var n in e)a[n]===void 0&&(a[n]=e[n])}return a}function fm(e){Ns(e)}function mm(e){console.error(e)}function pm(e){Ns(e)}function Js(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(l){setTimeout(function(){throw l})}}function _m(e,t,a){try{var l=e.onCaughtError;l(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function cc(e,t,a){return a=vl(a),a.tag=3,a.payload={element:null},a.callback=function(){Js(e,t)},a}function hm(e){return e=vl(e),e.tag=3,e}function gm(e,t,a,l){var n=a.type.getDerivedStateFromError;if(typeof n=="function"){var s=l.value;e.payload=function(){return n(s)},e.callback=function(){_m(t,a,l)}}var o=a.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(e.callback=function(){_m(t,a,l),typeof n!="function"&&(Dl===null?Dl=new Set([this]):Dl.add(this));var f=l.stack;this.componentDidCatch(l.value,{componentStack:f!==null?f:""})})}function J0(e,t,a,l,n){if(a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(t=a.alternate,t!==null&&Ql(t,a,n,!0),a=Gt.current,a!==null){switch(a.tag){case 31:case 13:case 19:return $t===null?br():a.alternate===null&&wt===0&&(wt=3),a.flags&=-257,a.flags|=65536,a.lanes=n,l===zs?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([l]):t.add(l),Yc(e,l,n)),!1;case 22:return a.flags|=65536,l===zs?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([l])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([l]):a.add(l)),Yc(e,l,n)),!1}throw Error(u(435,a.tag))}return Yc(e,l,n),br(),!1}if(Fe)return t=Gt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=n,l!==Co&&(e=Error(u(422),{cause:l}),wi(ga(e,a)))):(l!==Co&&(t=Error(u(423),{cause:l}),wi(ga(t,a))),e=e.current.alternate,e.flags|=65536,n&=-n,e.lanes|=n,l=ga(l,a),n=cc(e.stateNode,l,n),Bo(e,n),wt!==4&&(wt=2)),!1;var s=Error(u(520),{cause:l});if(s=ga(s,a),Ii===null?Ii=[s]:Ii.push(s),wt!==4&&(wt=2),t===null)return!0;l=ga(l,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=n&-n,a.lanes|=e,e=cc(a.stateNode,l,e),Bo(a,e),!1;case 1:if(t=a.type,s=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(Dl===null||!Dl.has(s))))return a.flags|=65536,n&=-n,a.lanes|=n,n=hm(n),gm(n,e,a,l),Bo(a,n),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var uc=Error(u(461)),jt=!1;function Rt(e,t,a,l){t.child=e===null?vf(t,null,a,l):ln(t,e.child,a,l)}function xm(e,t,a,l,n){a=a.render;var s=t.ref;if("ref"in l){var o={};for(var f in l)f!=="ref"&&(o[f]=l[f])}else o=l;return Jl(t),l=$o(e,t,a,o,s,n),f=Yo(),e!==null&&!jt?(Xo(e,t,n),il(e,t,n)):(Fe&&f&&ks(t),t.flags|=1,Rt(e,t,l,n),t.child)}function bm(e,t,a,l,n){if(e===null){var s=a.type;return typeof s=="function"&&!No(s)&&s.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=s,ym(e,t,s,l,n)):(e=Cs(a.type,null,l,t,t.mode,n),e.ref=t.ref,e.return=t,t.child=e)}if(s=e.child,!xc(e,n)){var o=s.memoizedProps;if(a=a.compare,a=a!==null?a:bi,a(o,l)&&e.ref===t.ref)return il(e,t,n)}return t.flags|=1,e=Wa(s,l),e.ref=t.ref,e.return=t,t.child=e}function ym(e,t,a,l,n){if(e!==null){var s=e.memoizedProps;if(bi(s,l)&&e.ref===t.ref)if(jt=!1,t.pendingProps=l=s,xc(e,n))(e.flags&131072)!==0&&(jt=!0);else return t.lanes=e.lanes,il(e,t,n)}return dc(e,t,a,l,n)}function vm(e,t,a,l){var n=l.children,s=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((t.flags&128)!==0){if(s=s!==null?s.baseLanes|a:a,e!==null){for(l=t.child=e.child,n=0;l!==null;)n=n|l.lanes|l.childLanes,l=l.sibling;l=n&~s}else l=0,t.child=null;return wm(e,t,s,a,l)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Us(t,s!==null?s.cachePool:null),s!==null?Ef(t,s):Io(),Nf(t);else return l=t.lanes=536870912,wm(e,t,s!==null?s.baseLanes|a:a,a,l)}else s!==null?(Us(t,s.cachePool),Ef(t,s),Nl(),t.memoizedState=null):(e!==null&&Us(t,null),Io(),Nl());return Rt(e,t,n,a),t.child}function Mi(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function wm(e,t,a,l,n){var s=Lo();return s=s===null?null:{parent:At._currentValue,pool:s},t.memoizedState={baseLanes:a,cachePool:s},e!==null&&Us(t,null),Io(),Nf(t),e!==null&&Ql(e,t,l,!0),t.childLanes=n,null}function Ws(e,t){return t=er({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Sm(e,t,a){return ln(t,e.child,null,a),e=Ws(t,t.pendingProps),e.flags|=2,ca(t),t.memoizedState=null,e}function W0(e,t,a){var l=t.pendingProps,n=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Fe){if(l.mode==="hidden")return e=Ws(t,l),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Mi(null,e);if(qo(t),(e=mt)?(e=Zp(e,ya),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:_l!==null?{id:Fa,overflow:za}:null,retryLane:536870912,hydrationErrors:null},a=sf(e),a.return=t,t.child=a,Lt=t,mt=null)):e=null,e===null)throw gl(t);return t.lanes=536870912,null}return Ws(t,l)}var s=e.memoizedState;if(s!==null){var o=s.dehydrated;if(qo(t),n)if(t.flags&256)t.flags&=-257,t=Sm(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(u(558));else if(jt||Ql(e,t,a,!1),n=(a&e.childLanes)!==0,jt||n){if(Sl.current===null){if(l=dt,l!==null&&(o=od(l,a),o!==0&&o!==s.retryLane))throw s.retryLane=o,Yl(e,o),na(l,e,o),uc;br()}t=Sm(e,t,a)}else e=s.treeContext,mt=wa(o.nextSibling),Lt=t,Fe=!0,hl=null,ya=!1,e!==null&&cf(t,e),t=Ws(t,l),t.flags|=134221824;return t}return e=Wa(e.child,{mode:l.mode,children:l.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Ln(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(u(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function dc(e,t,a,l,n){return Jl(t),a=$o(e,t,a,l,void 0,n),l=Yo(),e!==null&&!jt?(Xo(e,t,n),il(e,t,n)):(Fe&&l&&ks(t),t.flags|=1,Rt(e,t,a,n),t.child)}function Em(e,t,a,l,n,s){return Jl(t),t.updateQueue=null,a=Tf(t,l,a,n),Af(e),l=Yo(),e!==null&&!jt?(Xo(e,t,s),il(e,t,s)):(Fe&&l&&ks(t),t.flags|=1,Rt(e,t,a,s),t.child)}function Nm(e,t,a,l,n){if(Jl(t),t.stateNode===null){var s=Nn,o=a.contextType;typeof o=="object"&&o!==null&&(s=Bt(o)),s=new a(l,s),t.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=oc,t.stateNode=s,s._reactInternals=t,s=t.stateNode,s.props=l,s.state=t.memoizedState,s.refs={},Fo(t),o=a.contextType,s.context=typeof o=="object"&&o!==null?Bt(o):Nn,s.state=t.memoizedState,o=a.getDerivedStateFromProps,typeof o=="function"&&(rc(t,a,o,l),s.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(o=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),o!==s.state&&oc.enqueueReplaceState(s,s.state,null),Ci(t,l,s,n),ji(),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308),l=!0}else if(e===null){s=t.stateNode;var f=t.memoizedProps,_=sn(a,f);s.props=_;var j=s.context,L=a.contextType;o=Nn,typeof L=="object"&&L!==null&&(o=Bt(L));var B=a.getDerivedStateFromProps;L=typeof B=="function"||typeof s.getSnapshotBeforeUpdate=="function",f=t.pendingProps!==f,L||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(f||j!==o)&&dm(t,s,l,o),yl=!1;var N=t.memoizedState;s.state=N,Ci(t,l,s,n),ji(),j=t.memoizedState,f||N!==j||yl?(typeof B=="function"&&(rc(t,a,B,l),j=t.memoizedState),(_=yl||um(t,a,_,l,N,j,o))?(L||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=j),s.props=l,s.state=j,s.context=o,l=_):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{s=t.stateNode,zo(e,t),o=t.memoizedProps,L=sn(a,o),s.props=L,B=t.pendingProps,N=s.context,j=a.contextType,_=Nn,typeof j=="object"&&j!==null&&(_=Bt(j)),f=a.getDerivedStateFromProps,(j=typeof f=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o!==B||N!==_)&&dm(t,s,l,_),yl=!1,N=t.memoizedState,s.state=N,Ci(t,l,s,n),ji();var R=t.memoizedState;o!==B||N!==R||yl||e!==null&&e.dependencies!==null&&Ms(e.dependencies)?(typeof f=="function"&&(rc(t,a,f,l),R=t.memoizedState),(L=yl||um(t,a,L,l,N,R,_)||e!==null&&e.dependencies!==null&&Ms(e.dependencies))?(j||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(l,R,_),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(l,R,_)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||o===e.memoizedProps&&N===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&N===e.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=R),s.props=l,s.state=R,s.context=_,l=L):(typeof s.componentDidUpdate!="function"||o===e.memoizedProps&&N===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&N===e.memoizedState||(t.flags|=1024),l=!1)}return s=l,Ln(e,t),l=(t.flags&128)!==0,s||l?(s=t.stateNode,a=l&&typeof a.getDerivedStateFromError!="function"?null:s.render(),t.flags|=1,e!==null&&l?(t.child=ln(t,e.child,null,n),t.child=ln(t,null,a,n)):Rt(e,t,a,n),t.memoizedState=s.state,e=t.child):e=il(e,t,n),e}function Am(e,t,a,l){return Zl(),t.flags|=256,Rt(e,t,a,l),t.child}var fc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function mc(e){return{baseLanes:e,cachePool:_f()}}function pc(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=fa),e}function Tm(e,t,a){var l=t.pendingProps,n=!1,s=(t.flags&128)!==0,o;if((o=s)||(o=e!==null&&e.memoizedState===null?!1:(It.current&2)!==0),o&&(n=!0,t.flags&=-129),o=(t.flags&32)!==0,t.flags&=-33,e===null){if(Fe){if(n?El(t):Nl(),(e=mt)?(e=Zp(e,ya),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:_l!==null?{id:Fa,overflow:za}:null,retryLane:536870912,hydrationErrors:null},a=sf(e),a.return=t,t.child=a,Lt=t,mt=null)):e=null,e===null)throw gl(t);return mu(e)?t.lanes=32:t.lanes=536870912,null}return s=l.children,l=l.fallback,n?(Nl(),n=t.mode,s=er({mode:"hidden",children:s},n),l=Xl(l,n,a,null),s.return=t,l.return=t,s.sibling=l,t.child=s,l=t.child,l.memoizedState=mc(a),l.childLanes=pc(e,o,a),t.memoizedState=fc,Mi(null,l)):(El(t),_c(t,s))}var f=e.memoizedState;if(f!==null){var _=f.dehydrated;if(_!==null)return eg(e,t,s,o,l,_,f,a)}return n?(Nl(),n=l.fallback,s=t.mode,f=e.child,_=f.sibling,l=Wa(f,{mode:"hidden",children:l.children}),l.subtreeFlags=f.subtreeFlags&1206910976,_!==null?n=Wa(_,n):(n=Xl(n,s,a,null),n.flags|=2),n.return=t,l.return=t,l.sibling=n,t.child=l,Mi(null,l),l=t.child,n=e.child.memoizedState,n===null?n=mc(a):(s=n.cachePool,s!==null?(f=At._currentValue,s=s.parent!==f?{parent:f,pool:f}:s):s=_f(),n={baseLanes:n.baseLanes|a,cachePool:s}),l.memoizedState=n,l.childLanes=pc(e,o,a),t.memoizedState=fc,Mi(e.child,l)):(El(t),a=e.child,e=a.sibling,a=Wa(a,{mode:"visible",children:l.children}),a.return=t,a.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=a,t.memoizedState=null,a)}function _c(e,t){return t=er({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function er(e,t){return e=ea(22,e,null,t),e.lanes=0,e}function tr(e,t,a){return ln(t,e.child,null,a),e=_c(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function eg(e,t,a,l,n,s,o,f){if(a)return t.flags&256?(El(t),t.flags&=-257,tr(e,t,f)):t.memoizedState!==null?(Nl(),t.child=e.child,t.flags|=128,null):(Nl(),s=n.fallback,o=t.mode,n=er({mode:"visible",children:n.children},o),s=Xl(s,o,f,null),s.flags|=2,n.return=t,s.return=t,n.sibling=s,t.child=n,ln(t,e.child,null,f),n=t.child,n.memoizedState=mc(f),n.childLanes=pc(e,l,f),t.memoizedState=fc,Mi(null,n));if(El(t),mu(s)){if(l=s.nextSibling&&s.nextSibling.dataset,l)var _=l.dgst;return l=_,l!==""&&(n=Error(u(419)),n.stack="",n.digest=l,wi({value:n,source:null,stack:null})),tr(e,t,f)}if(jt||Ql(e,t,f,!1),l=(f&e.childLanes)!==0,jt||l){if(Sl.current!==null)return tr(e,t,f);if(l=dt,l!==null&&(n=od(l,f),n!==0&&n!==o.retryLane))throw o.retryLane=n,Yl(e,n),na(l,e,n),uc;return fu(s)||br(),tr(e,t,f)}return fu(s)?(t.flags|=192,t.child=e.child,null):(e=o.treeContext,mt=wa(s.nextSibling),Lt=t,Fe=!0,hl=null,ya=!1,e!==null&&cf(t,e),t=_c(t,n.children),t.flags|=134221824,t)}function jm(e,t,a){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t),Rs(e.return,t,a)}function Cm(e){for(var t=null;e!==null;){var a=e.alternate;a!==null&&Vs(a)===null&&(t=e),e=e.sibling}return t}function ar(e,t,a,l,n,s){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:n,treeForkCount:s}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=l,o.tail=a,o.tailMode=n,o.treeForkCount=s)}function hc(e){var t=e.child;for(e.child=null;t!==null;){var a=t.sibling;t.sibling=e.child,e.child=t,t=a}}function gc(e,t,a){var l=t.pendingProps,n=l.revealOrder,s=l.tail;l=l.children;var o=It.current;if(t.flags&128)return Di(t,o),null;var f=(o&2)!==0;if(f?(o=o&1|2,t.flags|=128):o&=1,Di(t,o),n==="backwards"&&e!==null?(hc(e),Rt(e,t,l,a),hc(e)):Rt(e,t,l,a),l=Fe?vi:0,!f&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&jm(e,a,t);else if(e.tag===19)jm(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(n){case"backwards":a=Cm(t.child),a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null,hc(t)),ar(t,!0,n,null,s,l);break;case"unstable_legacy-backwards":for(a=null,n=t.child,t.child=null;n!==null;){if(e=n.alternate,e!==null&&Vs(e)===null){t.child=n;break}e=n.sibling,n.sibling=a,a=n,n=e}ar(t,!0,a,null,s,l);break;case"together":ar(t,!1,null,null,void 0,l);break;case"independent":t.memoizedState=null;break;default:a=Cm(t.child),a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null),ar(t,!1,n,a,s,l)}return t.child}function Dm(e,t,a){var l=t.pendingProps;return xl(t,t.type,l.value),Rt(e,t,l.children,a),t.child}function il(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),Cl|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(Ql(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(u(153));if(t.child!==null){for(e=t.child,a=Wa(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Wa(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function xc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Ms(e)))}function tg(e,t,a){switch(t.tag){case 3:rt(t,t.stateNode.containerInfo),xl(t,At,e.memoizedState.cache),Zl();break;case 27:case 5:G(t);break;case 4:rt(t,t.stateNode.containerInfo);break;case 10:xl(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,qo(t),null;break;case 13:var l=t.memoizedState;if(l!==null){if(l.dehydrated!==null)return El(t),t.flags|=128,null;l=Ql(e,t,a,!1);var n=t.child.childLanes;return l||(a&n)!==0?Tm(e,t,a):(El(t),e=il(e,t,a),e!==null?e.sibling:null)}El(t);break;case 19:if(t.flags&128)return gc(e,t,a);if(n=(e.flags&128)!==0,l=(a&t.childLanes)!==0,l||(Ql(e,t,a,!1),l=(a&t.childLanes)!==0),n){if(l)return gc(e,t,a);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),Di(t,It.current),l)break;return null;case 22:return t.lanes=0,vm(e,t,a,t.pendingProps);case 24:xl(t,At,e.memoizedState.cache)}return il(e,t,a)}function km(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)jt=!0;else{if(!xc(e,a)&&(t.flags&128)===0)return jt=!1,tg(e,t,a);jt=(e.flags&131072)!==0}else jt=!1,Fe&&(t.flags&1048576)!==0&&of(t,vi,t.index);switch(t.lanes=0,t.tag){case 16:e:{var l=t.pendingProps;if(e=tn(t.elementType),t.type=e,typeof e=="function")No(e)?(l=sn(e,l),t.tag=1,t=Nm(null,t,e,l,a)):(t.tag=0,t=dc(null,t,e,l,a));else{if(e!=null){var n=e.$$typeof;if(n===Y){t.tag=11,t=xm(null,t,e,l,a);break e}else if(n===Oe){t.tag=14,t=bm(null,t,e,l,a);break e}else if(n===Ee){t.tag=10,t.type=e,t=Dm(null,t,a);break e}}throw t=te(e)||e,Error(u(306,t,""))}}return t;case 0:return dc(e,t,t.type,t.pendingProps,a);case 1:return l=t.type,n=sn(l,t.pendingProps),Nm(e,t,l,n,a);case 3:e:{if(rt(t,t.stateNode.containerInfo),e===null)throw Error(u(387));l=t.pendingProps;var s=t.memoizedState;n=s.element,zo(e,t),Ci(t,l,null,a);var o=t.memoizedState;if(l=o.cache,xl(t,At,l),l!==s.cache&&Oo(t,[At],a,!0),ji(),l=o.element,s.isDehydrated)if(s={element:l,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=s,t.memoizedState=s,t.flags&256){t=Am(e,t,l,a);break e}else if(l!==n){n=ga(Error(u(424)),t),wi(n),t=Am(e,t,l,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(mt=wa(e.firstChild),Lt=t,Fe=!0,hl=null,ya=!0,a=vf(t,null,l,a),t.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Zl(),l===n){t=il(e,t,a);break e}Rt(e,t,l,a)}t=t.child}return t;case 26:return Ln(e,t),e===null?(a=a_(t.type,null,t.pendingProps,null))?t.memoizedState=a:Fe||(t.stateNode=Lp(t.type,t.pendingProps,st.current,t)):t.memoizedState=a_(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return G(t),e===null&&Fe&&(l=t.stateNode=Jp(t.type,t.pendingProps,st.current),Lt=t,ya=!0,n=mt,Rl(t.type)?(pu=n,mt=wa(l.firstChild)):mt=n),Rt(e,t,t.pendingProps.children,a),Ln(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Fe&&((n=l=mt)&&(l=Zg(l,t.type,t.pendingProps,ya),l!==null?(t.stateNode=l,Lt=t,mt=wa(l.firstChild),ya=!1,n=!0):n=!1),n||gl(t)),G(t),n=t.type,s=t.pendingProps,o=e!==null?e.memoizedProps:null,l=s.children,iu(n,s)?l=null:o!==null&&iu(n,o)&&(t.flags|=32),t.memoizedState!==null&&(n=$o(e,t,H0,null,null,a),Wn._currentValue=n),Ln(e,t),Rt(e,t,l,a),t.child;case 6:return e===null&&Fe&&((e=a=mt)&&(a=Kg(a,t.pendingProps,ya),a!==null?(t.stateNode=a,Lt=t,mt=null,e=!0):e=!1),e||gl(t)),null;case 13:return Tm(e,t,a);case 4:return rt(t,t.stateNode.containerInfo),l=t.pendingProps,e===null?t.child=ln(t,null,l,a):Rt(e,t,l,a),t.child;case 11:return xm(e,t,t.type,t.pendingProps,a);case 7:return l=t.pendingProps,Ln(e,t),Rt(e,t,l,a),t.child;case 8:return Rt(e,t,t.pendingProps.children,a),t.child;case 12:return Rt(e,t,t.pendingProps.children,a),t.child;case 10:return Dm(e,t,a);case 9:return n=t.type._context,l=t.pendingProps.children,Jl(t),n=Bt(n),l=l(n),t.flags|=1,Rt(e,t,l,a),t.child;case 14:return bm(e,t,t.type,t.pendingProps,a);case 15:return ym(e,t,t.type,t.pendingProps,a);case 19:return gc(e,t,a);case 31:return W0(e,t,a);case 22:return vm(e,t,a,t.pendingProps);case 24:return Jl(t),l=Bt(At),e===null?(n=Lo(),n===null&&(n=dt,s=Ro(),n.pooledCache=s,s.refCount++,s!==null&&(n.pooledCacheLanes|=a),n=s),t.memoizedState={parent:l,cache:n},Fo(t),xl(t,At,n)):((e.lanes&a)!==0&&(zo(e,t),Ci(t,null,null,a),ji()),n=e.memoizedState,s=t.memoizedState,n.parent!==l?(n={parent:l,cache:l},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),xl(t,At,l)):(l=s.cache,xl(t,At,l),l!==n.cache&&Oo(t,[At],a,!0))),Rt(e,t,t.pendingProps.children,a),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=t.pendingProps,l.name!=null&&l.name!=="auto"?t.flags|=e===null?18882560:18874368:Fe&&ks(t),e!==null&&e.memoizedProps.name!==l.name?t.flags|=4194816:Ln(e,t),Rt(e,t,l.children,a),t.child;case 29:throw t.pendingProps}throw Error(u(156,t.tag))}function sl(e){e.flags|=4}function bc(e,t,a,l,n){var s;if((s=(e.mode&32)!==0)&&(s=a===null?s_(t,l):s_(t,l)&&(l.src!==a.src||l.srcSet!==a.srcSet)),s){if(e.flags|=16777216,(n&335544128)===n)if(e.stateNode.complete)e.flags|=8192;else if(fp())e.flags|=8192;else throw an=zs,Uo}else e.flags&=-16777217}function Om(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!r_(t))if(fp())e.flags|=8192;else throw an=zs,Uo}function lr(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?id():536870912,e.lanes|=t,Gn|=t)}function Li(e,t){if(!Fe)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null}}function pt(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,l=0;if(t)for(var n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags&1206910976,l|=n.flags&1206910976,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags,l|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=l,e.childLanes=a,t}function ag(e,t,a){var l=t.pendingProps;switch(jo(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return pt(t),null;case 1:return pt(t),null;case 3:return a=t.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),al(At),E(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(jn(t)?sl(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Do())),pt(t),null;case 26:var n=t.type,s=t.memoizedState;return e===null?(sl(t),s!==null?(pt(t),Om(t,s)):(pt(t),bc(t,n,null,l,a))):s?s!==e.memoizedState?(sl(t),pt(t),Om(t,s)):(pt(t),t.flags&=-16777217):(e=e.memoizedProps,e!==l&&sl(t),pt(t),bc(t,n,e,l,a)),null;case 27:if(Se(t),a=st.current,n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&sl(t);else{if(!l){if(t.stateNode===null)throw Error(u(166));return pt(t),t.subtreeFlags&=-33554433,null}e=oe.current,jn(t)?uf(t):(e=Jp(n,l,a),t.stateNode=e,sl(t))}return pt(t),t.subtreeFlags&=-33554433,null;case 5:if(Se(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&sl(t);else{if(!l){if(t.stateNode===null)throw Error(u(166));return pt(t),t.subtreeFlags&=-33554433,null}if(s=oe.current,jn(t))uf(t);else{var o=$i(st.current);switch(s){case 1:s=o.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:s=o.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":s=o.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":s=o.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":s=o.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof l.is=="string"?o.createElement("select",{is:l.is}):o.createElement("select"),l.multiple?s.multiple=!0:l.size&&(s.size=l.size);break;default:s=typeof l.is=="string"?o.createElement(n,{is:l.is}):o.createElement(n)}}s[zt]=t,s[Wt]=l;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)s.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break e;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}t.stateNode=s;e:switch(qt(s,n,l),n){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&sl(t)}}return pt(t),t.subtreeFlags&=-33554433,bc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==l&&sl(t);else{if(typeof l!="string"&&t.stateNode===null)throw Error(u(166));if(e=st.current,jn(t)){if(e=t.stateNode,a=t.memoizedProps,l=null,n=Lt,n!==null)switch(n.tag){case 27:case 5:l=n.memoizedProps}e[zt]=t,e=!!(e.nodeValue===a||l!==null&&l.suppressHydrationWarning===!0||kp(e.nodeValue,a)),e||gl(t,!0)}else e=$i(e).createTextNode(l),e[zt]=t,t.stateNode=e}return pt(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(l=jn(t),a!==null){if(e===null){if(!l)throw Error(u(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(557));e[zt]=t}else Zl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;pt(t),e=!1}else a=Do(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(ca(t),t):(ca(t),null);if((t.flags&128)!==0)throw Error(u(558))}return pt(t),null;case 13:if(l=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(n=jn(t),l!==null&&l.dehydrated!==null){if(e===null){if(!n)throw Error(u(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(u(317));n[zt]=t}else Zl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;pt(t),n=!1}else n=Do(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(ca(t),t):(ca(t),null)}return ca(t),(t.flags&128)!==0?(t.lanes=a,t):(a=l!==null,e=e!==null&&e.memoizedState!==null,a&&(l=t.child,n=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(n=l.alternate.memoizedState.cachePool.pool),s=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(s=l.memoizedState.cachePool.pool),s!==n&&(l.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),lr(t,t.updateQueue),pt(t),null);case 4:return E(),e===null&&eu(t.stateNode.containerInfo),t.flags|=67108864,pt(t),null;case 10:return al(t.type),pt(t),null;case 19:if(Ho(t),l=t.memoizedState,l===null)return pt(t),null;if(n=(t.flags&128)!==0,s=l.rendering,s===null)if(n)Li(l,!1);else{if(wt!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(s=Vs(e),s!==null){for(t.flags|=128,Li(l,!1),e=s.updateQueue,t.updateQueue=e,lr(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)nf(a,e),a=a.sibling;return Di(t,It.current&1|2),Fe&&el(t,l.treeForkCount),t.child}e=e.sibling}l.tail!==null&&Et()>_r&&(t.flags|=128,n=!0,Li(l,!1),t.lanes=4194304)}else{if(!n)if(e=Vs(s),e!==null){if(t.flags|=128,n=!0,e=e.updateQueue,t.updateQueue=e,lr(t,e),Li(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!s.alternate&&!Fe)return pt(t),null}else 2*Et()-l.renderingStartTime>_r&&a!==536870912&&(t.flags|=128,n=!0,Li(l,!1),t.lanes=4194304);l.isBackwards?(s.sibling=t.child,t.child=s):(e=l.last,e!==null?e.sibling=s:t.child=s,l.last=s)}if(l.tail!==null){e=l.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=Et(),e.sibling=null,s=It.current,s=n?s&1|2:s&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!a||Fe?Di(t,s):(a=s,H(Gt,t),H(It,a),$t===null&&($t=t)),Fe&&el(t,l.treeForkCount),e}return pt(t),null;case 22:case 23:return ca(t),Vo(),l=t.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(t.flags|=8192):l&&(t.flags|=8192),l?(a&536870912)!==0&&(t.flags&128)===0&&(pt(t),t.subtreeFlags&6&&(t.flags|=8192)):pt(t),a=t.updateQueue,a!==null&&lr(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==a&&(t.flags|=2048),e!==null&&y(en),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),al(At),pt(t),null;case 25:return null;case 30:return t.flags|=33554432,pt(t),null}throw Error(u(156,t.tag))}function lg(e,t){switch(jo(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return al(At),E(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Se(t),null;case 31:if(t.memoizedState!==null){if(ca(t),t.alternate===null)throw Error(u(340));Zl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ca(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(u(340));Zl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ho(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return E(),null;case 10:return al(t.type),null;case 22:case 23:return ca(t),Vo(),e!==null&&y(en),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return al(At),null;case 25:return null;default:return null}}function Rm(e,t){switch(jo(t),t.tag){case 3:al(At),E();break;case 26:case 27:case 5:Se(t);break;case 4:E();break;case 31:t.memoizedState!==null&&ca(t);break;case 13:ca(t);break;case 19:Ho(t);break;case 10:al(t.type);break;case 22:case 23:ca(t),Vo(),e!==null&&y(en);break;case 24:al(At)}}function Ui(e,t){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var n=l.next;a=n;do{if((a.tag&e)===e){l=void 0;var s=a.create,o=a.inst;l=s(),o.destroy=l}a=a.next}while(a!==n)}}catch(f){nt(t,t.return,f)}}function Al(e,t,a){try{var l=t.updateQueue,n=l!==null?l.lastEffect:null;if(n!==null){var s=n.next;l=s;do{if((l.tag&e)===e){var o=l.inst,f=o.destroy;if(f!==void 0){o.destroy=void 0,n=t;var _=a,j=f;try{j()}catch(L){nt(n,_,L)}}}l=l.next}while(l!==s)}}catch(L){nt(t,t.return,L)}}function Mm(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{Sf(t,a)}catch(l){nt(e,e.return,l)}}}function Lm(e,t,a){a.props=sn(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(l){nt(e,t,l)}}function Ba(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var n=e.stateNode,s=Qa(e.memoizedProps,n);(n.ref===null||n.ref.name!==s)&&(n.ref=Vp(s)),l=n.ref;break;case 7:if(e.stateNode===null){var o=new pa(e);g(e.child,!1,Yg,o,void 0,void 0),e.stateNode=o}l=e.stateNode;break;default:l=e.stateNode}typeof a=="function"?e.refCleanup=a(l):a.current=l}}catch(f){nt(e,t,f)}}function Vt(e,t){var a=e.ref,l=e.refCleanup;if(a!==null)if(typeof l=="function")try{l()}catch(n){nt(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(n){nt(e,t,n)}else a.current=null}function nr(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var a=0;a<t.length;a++)Xp(e.stateNode,t[a])}function Um(e){for(var t=e.return;t!==null&&(vc(t)&&Xp(e.stateNode,t.stateNode),!yc(t));)t=t.return}function Fi(e){for(var t=e.return;t!==null&&(vc(t)&&Xg(e.stateNode,t.stateNode),!yc(t));)t=t.return}function yc(e){return e.tag===5||e.tag===3||e.tag===27}function vc(e){return e&&e.tag===7&&e.stateNode!==null}function wc(e){var t=e.type,a=e.memoizedProps,l=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&l.focus();break e;case"img":a.src?l.src=a.src:a.srcSet&&(l.srcset=a.srcSet)}}catch(n){nt(e,e.return,n)}}function Sc(e,t,a){try{var l=e.stateNode;Cg(l,e.type,a,t),l[Wt]=t}catch(n){nt(e,e.return,n)}}function Fm(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Rl(e.type)||e.tag===4}function Ec(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Fm(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Rl(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Nc(e,t,a,l){var n=e.tag;if(n===5||n===6)n=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(n,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(n),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Ua)),nr(e,l),Xe=!0;else if(n!==4&&(n===27&&(nr(e,l),l=null,Rl(e.type)&&(a=e.stateNode,t=null)),e=e.child,e!==null))for(Nc(e,t,a,l),e=e.sibling;e!==null;)Nc(e,t,a,l),e=e.sibling}function ir(e,t,a,l){var n=e.tag;if(n===5||n===6)n=e.stateNode,t?a.insertBefore(n,t):a.appendChild(n),nr(e,l),Xe=!0;else if(n!==4&&(n===27&&(nr(e,l),l=null,Rl(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(ir(e,t,a,l),e=e.sibling;e!==null;)ir(e,t,a,l),e=e.sibling}function zm(e){var t=e.stateNode,a=e.memoizedProps;try{for(var l=e.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);qt(t,l,a),t[zt]=e,t[Wt]=a}catch(s){nt(e,e.return,s)}}var sr=!1,ua=null;function Bm(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(sr=!0)}var Ga=null;function Gm(){var e=Ga;return Ga=null,e}var ta=0;function Un(e,t,a,l,n){return ta=0,Im(e.child,t,a,l,n)}function Im(e,t,a,l,n){for(var s=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(l!==null){var f=ou(o);l.push(f),f.view&&(s=!0)}else s||ou(o).view&&(s=!0);sr=!0,Gp(o,ta===0?t:t+"_"+ta,a),ta++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Im(e.child,t,a,l,n)&&(s=!0));e=e.sibling}return s}function Ia(e,t){for(;e!==null;)e.tag===5?Ip(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Ia(e.child,t)),e=e.sibling}function rr(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(rr(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(u(544));var a=t.name;t=Ja(t.default,t.share),t!=="none"&&(Un(e,a,t,null,!1)||Ia(e.child,!1))}e=e.sibling}}function Ac(e,t){if(e.tag===30){var a=e.stateNode,l=e.memoizedProps,n=Qa(l,a),s=Ja(l.default,a.paired?l.share:l.enter);s!=="none"?Un(e,n,s,null,!1)?(rr(e),a.paired||t||Hn(e,l.onEnter)):Ia(e.child,!1):rr(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ac(e,t),e=e.sibling;else rr(e)}function Tc(e){if(ua!==null&&ua.size!==0){var t=ua;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,l=a.name;if(l!=null&&l!=="auto"){var n=t.get(l);if(n!==void 0){var s=Ja(a.default,a.share);if(s!=="none"&&(Un(e,l,s,null,!1)?(s=e.stateNode,n.paired=s,s.paired=n,Hn(e,a.onShare)):Ia(e.child,!1)),t.delete(l),t.size===0)break}}}Tc(e)}e=e.sibling}}}function jc(e){if(e.tag===30){var t=e.memoizedProps,a=Qa(t,e.stateNode),l=ua!==null?ua.get(a):void 0,n=Ja(t.default,l!==void 0?t.share:t.exit);n!=="none"&&(Un(e,a,n,null,!1)?l!==void 0?(n=e.stateNode,l.paired=n,n.paired=l,ua.delete(a),Hn(e,t.onShare)):Hn(e,t.onExit):Ia(e.child,!1)),ua!==null&&Tc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)jc(e),e=e.sibling;else ua!==null&&Tc(e)}function Vm(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=Qa(t,e.stateNode);t=Ja(t.default,t.update),e.flags&=-5,t!=="none"&&Un(e,a,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Vm(e);e=e.sibling}}function Cc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Ia(e.child,!1))}Cc(e)}e=e.sibling}}function or(e){if(e.tag===30)e.stateNode.paired=null,Ia(e.child,!1),Cc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)or(e),e=e.sibling;else Cc(e)}function qm(e){for(e=e.child;e!==null;)e.tag===30?Ia(e.child,!1):(e.subtreeFlags&33554432)!==0&&qm(e),e=e.sibling}function Dc(e,t,a,l,n,s,o){for(var f=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(s!==null&&ta<s.length){var j=s[ta],L=ou(_);(j.view||L.view)&&(f=!0);var B;if(B=(e.flags&4)===0)if(L.clip)B=!0;else{B=j.rect;var N=L.rect;B=B.y!==N.y||B.x!==N.x||B.height!==N.height||B.width!==N.width}B&&(e.flags|=4),L.abs?L=!j.abs:(j=j.rect,L=L.rect,L=j.height!==L.height||j.width!==L.width),L&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Gp(_,ta===0?a:a+"_"+ta,n),f&&(e.flags&4)!==0||(Ga===null&&(Ga=[]),Ga.push(_,ta===0?l:l+"_"+ta,t.memoizedProps)),ta++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:Dc(e,t.child,a,l,n,s,o)&&(f=!0));t=t.sibling}return f}function Hm(e,t){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,l=e.stateNode,n=Qa(a,l),s=Ja(a.default,a.update),o;o=e.memoizedState,e.memoizedState=null,l=e;var f=e.child;ta=0,n=Dc(l,f,n,n,s,o,!1),(e.flags&4)!==0&&n&&Hn(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Hm(e);e=e.sibling}}var Ut=!1,et=!1,Va=!1,kc=!1,Pm=typeof WeakSet=="function"?WeakSet:Set,Ft=null,qa=!1,zi=!1,cr=!1,Oc=!1;function ng(e,t,a){if(e=e.containerInfo,lu=ei,e=Xd(e),xo(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var n=l.getSelection&&l.getSelection();if(n&&n.rangeCount!==0){l=n.anchorNode;var s=n.anchorOffset,o=n.focusNode;n=n.focusOffset;try{l.nodeType,o.nodeType}catch{l=null;break e}var f=0,_=-1,j=-1,L=0,B=0,N=e,R=null;t:for(;;){for(var ae;N!==l||s!==0&&N.nodeType!==3||(_=f+s),N!==o||n!==0&&N.nodeType!==3||(j=f+n),N.nodeType===3&&(f+=N.nodeValue.length),(ae=N.firstChild)!==null;)R=N,N=ae;for(;;){if(N===e)break t;if(R===l&&++L===s&&(_=f),R===o&&++B===n&&(j=f),(ae=N.nextSibling)!==null)break;N=R,R=N.parentNode}N=ae}l=_===-1||j===-1?null:{start:_,end:j}}else l=null}l=l||{start:0,end:0}}else l=null;for(nu={focusedElem:e,selectionRange:l},ei=!1,a=(a&335544064)===a,Ft=t,t=a?9270:1024;Ft!==null;){if(e=Ft,a&&(l=e.deletions,l!==null))for(s=0;s<l.length;s++)a&&jc(l[s]);if(e.alternate===null&&(e.flags&2)!==0)a&&Bm(e),ur(a);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&a&&jc(l),ur(a);continue}else if(l!==null&&l.memoizedState!==null){a&&Bm(e),ur(a);continue}}l=e.child,(e.subtreeFlags&t)!==0&&l!==null?(l.return=e,Ft=l):(a&&Vm(e),ur(a))}}ua=null}function ur(e){for(;Ft!==null;){var t=Ft,a=e,l=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((n&1024)!==0&&l!==null){a=void 0,n=l.memoizedProps,l=l.memoizedState;var s=t.stateNode;try{var o=sn(t.type,n);a=s.getSnapshotBeforeUpdate(o,l),s.__reactInternalSnapshotBeforeUpdate=a}catch(f){nt(t,t.return,f)}}break;case 3:if((n&1024)!==0){if(l=t.stateNode.containerInfo,a=l.nodeType,a===9)du(l);else if(a===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":du(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&l!==null&&(a=Qa(l.memoizedProps,l.stateNode),n=t.memoizedProps,n=Ja(n.default,n.update),n!=="none"&&Un(l,a,n,l.memoizedState=[],!0));break;default:if((n&1024)!==0)throw Error(u(163))}if(l=t.sibling,l!==null){l.return=t.return,Ft=l;break}Ft=t.return}}function $m(e,t,a){var l=a.flags;switch(a.tag){case 0:case 11:case 15:Ha(e,a),l&4&&Ui(5,a);break;case 1:if(Ha(e,a),l&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(o){nt(a,a.return,o)}else{var n=sn(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(n,t,e.__reactInternalSnapshotBeforeUpdate)}catch(o){nt(a,a.return,o)}}l&64&&Mm(a),l&512&&Ba(a,a.return);break;case 3:if(Ha(e,a),l&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{Sf(e,t)}catch(o){nt(a,a.return,o)}}break;case 27:t===null&&l&4&&zm(a);case 26:case 5:Ha(e,a),t===null&&l&4&&wc(a),l&512&&Ba(a,a.return);break;case 12:Ha(e,a);break;case 31:Ha(e,a),l&4&&Km(e,a);break;case 13:Ha(e,a),l&4&&Qm(e,a),l&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=hg.bind(null,a),Qg(e,a))));break;case 22:if(l=a.memoizedState!==null||Ut,!l){var s=t!==null&&t.memoizedState!==null||et;t=Ut,n=et,Ut=l,(et=s)&&!n?(l=2,(a.subtreeFlags&8772)!==0&&(l|=1),Ca(e,a,l)):Ha(e,a),Ut=t,et=n}break;case 30:Ha(e,a),l&512&&Ba(a,a.return);break;case 7:l&512&&Ba(a,a.return);default:Ha(e,a)}}function Rc(e,t){for(e=e.child;e!==null;)Ym(e,t),e=e.sibling}function Ym(e,t){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(t){var l=a.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var n=e.stateNode,s=e.memoizedProps.style,o=s!=null&&s.hasOwnProperty("display")?s.display:null;n.style.display=o==null||typeof o=="boolean"?"":(""+o).trim()}}catch(_){nt(e,e.return,_)}Mc(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,Xe=!0}catch(_){nt(e,e.return,_)}break;case 18:try{var f=e.stateNode;t?Bp(f,!0):Bp(e.stateNode,!1)}catch(_){nt(e,e.return,_)}break;case 22:case 23:e.memoizedState===null&&Rc(e,t);break;default:Rc(e,t)}}function Mc(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,l=t;switch(a.tag){case 4:Ym(a,l);break e;case 22:a.memoizedState===null&&Mc(a,l);break e;default:Mc(a,l)}}e=e.sibling}}function Xm(e){var t=e.alternate;t!==null&&(e.alternate=null,Xm(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&_s(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var bt=null,aa=!1;function Ta(e,t,a){for(a=a.child;a!==null;)Zm(e,t,a),a=a.sibling}function Zm(e,t,a){if(Nt&&typeof Nt.onCommitFiberUnmount=="function")try{Nt.onCommitFiberUnmount(Ot,a)}catch{}switch(a.tag){case 26:et||Vt(a,t),Ta(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!et&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:et||Vt(a,t),Fi(a);var l=bt,n=aa;Rl(a.type)&&(bt=a.stateNode,aa=!1),Ta(e,t,a),Wp(a.stateNode,a.type,a.memoizedProps),bt=l,aa=n;break;case 5:et||Vt(a,t),Fi(a);case 6:if(a.tag===6&&Fi(a),l=bt,n=aa,bt=null,Ta(e,t,a),bt=l,aa=n,bt!==null)if(aa)try{(bt.nodeType===9?bt.body:bt.nodeName==="HTML"?bt.ownerDocument.body:bt).removeChild(a.stateNode),Xe=!0}catch(s){nt(a,t,s)}else try{bt.removeChild(a.stateNode),Xe=!0}catch(s){nt(a,t,s)}break;case 18:bt!==null&&(aa?(e=bt,zp(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),ti(e)):zp(bt,a.stateNode));break;case 4:l=bt,n=aa,bt=a.stateNode.containerInfo,aa=!0,Ta(e,t,a),bt=l,aa=n;break;case 0:case 11:case 14:case 15:Al(2,a,t),et||Al(4,a,t),Ta(e,t,a);break;case 1:et||(Vt(a,t),l=a.stateNode,typeof l.componentWillUnmount=="function"&&Lm(a,t,l)),Ta(e,t,a);break;case 21:Ta(e,t,a);break;case 22:et=(l=et)||a.memoizedState!==null,Ta(e,t,a),et=l;break;case 30:Vt(a,t),Ta(e,t,a);break;case 7:et||Vt(a,t),Ta(e,t,a);break;default:Ta(e,t,a)}}function Km(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ti(e)}catch(a){nt(t,t.return,a)}}}function Qm(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ti(e)}catch(a){nt(t,t.return,a)}}function ig(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Pm),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Pm),t;default:throw Error(u(435,e.tag))}}function dr(e,t){var a=ig(e);t.forEach(function(l){if(!a.has(l)){a.add(l);var n=gg.bind(null,e,l);l.then(n,n)}})}function Zt(e,t,a){var l=t.deletions;if(l!==null)for(var n=0;n<l.length;n++){var s=l[n],o=e,f=t,_=f;e:for(;_!==null;){switch(_.tag){case 27:if(Rl(_.type)){bt=_.stateNode,aa=!1;break e}break;case 5:bt=_.stateNode,aa=!1;break e;case 3:case 4:bt=_.stateNode.containerInfo,aa=!0;break e}_=_.return}if(bt===null)throw Error(u(160));Zm(o,f,s),bt=null,aa=!1,o=s.alternate,o!==null&&(o.return=null),s.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Jm(t,e,a),t=t.sibling}var ja=null;function Jm(e,t,a){var l=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(n&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var s=0;s<l.length;s++){var o=l[s];o.ref.impl=o.nextImpl}Zt(t,e,a),Kt(e),n&4&&(Al(3,e,e.return),Ui(3,e),Al(5,e,e.return));break;case 1:Zt(t,e,a),Kt(e),n&512&&(et||l===null||Vt(l,l.return)),n&64&&Ut&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?t:a.concat(t))));break;case 26:if(s=ja,Zt(t,e,a),Kt(e),n&512&&(et||l===null||Vt(l,l.return)),n&4)if(n=l!==null?l.memoizedState:null,a=e.memoizedState,l===null)if(a===null)if(e.stateNode===null)if(Ut)e.stateNode=Lp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,a=e.memoizedProps,n=s.ownerDocument||s;t:switch(t){case"title":l=n.getElementsByTagName("title")[0],(!l||l[ui]||l[zt]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=n.createElement(t),n.head.insertBefore(l,n.querySelector("head > title"))),qt(l,t,a),l[zt]=e,Mt(l),t=l;break e;case"link":if(s=i_("link","href",n).get(t+(a.href||""))){for(o=0;o<s.length;o++)if(l=s[o],l.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&l.getAttribute("rel")===(a.rel==null?null:a.rel)&&l.getAttribute("title")===(a.title==null?null:a.title)&&l.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){s.splice(o,1);break t}}l=n.createElement(t),qt(l,t,a),n.head.appendChild(l);break;case"meta":if(s=i_("meta","content",n).get(t+(a.content||""))){for(o=0;o<s.length;o++)if(l=s[o],l.getAttribute("content")===(a.content==null?null:""+a.content)&&l.getAttribute("name")===(a.name==null?null:a.name)&&l.getAttribute("property")===(a.property==null?null:a.property)&&l.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&l.getAttribute("charset")===(a.charSet==null?null:a.charSet)){s.splice(o,1);break t}}l=n.createElement(t),qt(l,t,a),n.head.appendChild(l);break;default:throw Error(u(468,t))}l[zt]=e,Mt(l),t=l}e.stateNode=t}else Ut||xu(s,e.type,e.stateNode);else e.stateNode=n_(s,a,e.memoizedProps);else n!==a?(n===null?(t=l.stateNode,t===null||et||t.parentNode.removeChild(t)):n.count--,a===null?Ut||xu(s,e.type,e.stateNode):n_(s,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Sc(e,e.memoizedProps,l.memoizedProps);break;case 27:Zt(t,e,a),Kt(e),n&512&&(et||l===null||Vt(l,l.return)),l!==null&&n&4&&Sc(e,e.memoizedProps,l.memoizedProps);break;case 5:if(s=Va,Va=!1,Zt(t,e,a),Va=s,Kt(e),n&512&&(et||l===null||Vt(l,l.return)),e.flags&32){t=e.stateNode;try{xn(t,""),Xe=!0}catch(L){nt(e,e.return,L)}}n&4&&e.stateNode!=null&&(t=e.memoizedProps,Sc(e,t,l!==null?l.memoizedProps:t)),n&1024&&(kc=!0);break;case 6:if(Zt(t,e,a),Kt(e),n&4){if(e.stateNode===null)throw Error(u(162));t=e.memoizedProps,a=e.stateNode;try{a.nodeValue=t,Xe=!0}catch(L){nt(e,e.return,L)}}break;case 3:if(Xe=!1,Ar=null,s=ja,ja=Yi(t.containerInfo),Zt(t,e,a),ja=s,Kt(e),n&4&&l!==null&&l.memoizedState.isDehydrated)try{ti(t.containerInfo)}catch(L){nt(e,e.return,L)}kc&&(kc=!1,Wm(e)),Xe=!1;break;case 4:n=Va,Va=Ut,l=xd(),s=ja,ja=Yi(e.stateNode.containerInfo),Zt(t,e,a),Kt(e),ja=s,Xe&&zi&&(cr=!0),Xe=l,Va=n;break;case 12:Zt(t,e,a),Kt(e);break;case 31:Zt(t,e,a),Kt(e),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,dr(e,t)));break;case 13:Zt(t,e,a),Kt(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(pr=Et()),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,dr(e,t)));break;case 22:s=e.memoizedState!==null,o=l!==null&&l.memoizedState!==null;var f=Ut,_=et,j=Va;Ut=f||s,Va=j||s,et=_||o,Zt(t,e,a),et=_,Va=j,Ut=f,Kt(e),n&8192&&(t=e.stateNode,t._visibility=s?t._visibility&-2:t._visibility|1,!s||l===null||o||Ut||et||(t=o||et,a=Ut,l=et,Ut=s||Ut,et=t,Tl(e,2),Ut=a,et=l),!s&&Va||Rc(e,s)),n&4&&(t=e.updateQueue,t!==null&&(a=t.retryQueue,a!==null&&(t.retryQueue=null,dr(e,a))));break;case 19:Zt(t,e,a),Kt(e),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,dr(e,t)));break;case 30:n&512&&(et||l===null||Vt(l,l.return)),n=xd(),s=zi,o=(a&335544064)===a,f=e.memoizedProps,zi=o&&Ja(f.default,f.update)!=="none",Zt(t,e,a),Kt(e),o&&l!==null&&Xe&&(e.flags|=4),zi=s,Xe=n;break;case 21:break;case 7:n&512&&(et||l===null||Vt(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:Zt(t,e,a),Kt(e)}}function Kt(e){var t=e.flags;if(t&2){try{for(var a,l=e.return;l!==null;){if(Fm(l)){a=l;break}l=l.return}l=null;for(var n=e.return;n!==null;){if(vc(n)){var s=n.stateNode;l===null?l=[s]:l.push(s)}if(yc(n))break;n=n.return}var o=l;if(a==null)throw Error(u(160));switch(a.tag){case 27:var f=a.stateNode,_=Ec(e);ir(e,_,f,o);break;case 5:var j=a.stateNode;a.flags&32&&(xn(j,""),a.flags&=-33);var L=Ec(e);ir(e,L,j,o);break;case 3:case 4:var B=a.stateNode.containerInfo,N=Ec(e);Nc(e,N,B,o);break;default:throw Error(u(161))}}catch(R){nt(e,e.return,R)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Wm(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Wm(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,ei=!0,t.reset(),ei=!1),e=e.sibling}}function Fn(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)ep(t,e),t=t.sibling;else Hm(t)}function ep(e,t){var a=e.alternate;if(a===null)Ac(e,!1);else switch(e.tag){case 3:if(Oc=qa=!1,Gm(),Fn(t,e),!qa&&!cr){if(e=Ga,e!==null)for(var l=0;l<e.length;l+=3){a=e[l];var n=e[l+1];Ip(a,e[l+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+n+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Oc=!0}Ga=null;break;case 5:Fn(t,e);break;case 4:l=qa,qa=!1,Fn(t,e),qa&&(cr=!0),qa=l;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?Ac(e,!1):Fn(t,e));break;case 30:l=qa,n=Gm(),qa=!1,Fn(t,e),qa&&(e.flags|=4);var s=e.memoizedProps,o=e.stateNode;t=Qa(s,o),o=Qa(a.memoizedProps,o);var f=Ja(s.default,s.update);f==="none"?t=!1:(s=a.memoizedState,a.memoizedState=null,a=e.child,ta=0,t=Dc(e,a,t,o,f,s,!0),ta!==(s===null?0:s.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Hn(e,e.memoizedProps.onUpdate),Ga=n):n!==null&&(n.push.apply(n,Ga),Ga=n),qa=(e.flags&32)!==0?!0:l;break;default:Fn(t,e)}}function Ha(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)$m(e,t.alternate,t),t=t.sibling}function Tl(e,t){for(e=e.child;e!==null;){var a=e,l=t;switch(a.tag){case 0:case 11:case 14:case 15:Al(4,a,a.return),Tl(a,l);break;case 1:Vt(a,a.return);var n=a.stateNode;typeof n.componentWillUnmount=="function"&&Lm(a,a.return,n),Tl(a,l);break;case 27:(l&2)!==0&&Wp(a.stateNode,a.type,a.memoizedProps);case 5:Vt(a,a.return),a.tag!==5&&a.tag!==27||Fi(a),Tl(a,l);break;case 6:Fi(a);break;case 26:Vt(a,a.return),n=a.stateNode,a.memoizedState!==null||n===null||et||n.parentNode.removeChild(n),Tl(a,l);break;case 22:a.memoizedState===null&&Tl(a,l);break;case 30:Vt(a,a.return),Tl(a,l);break;case 7:Vt(a,a.return);default:Tl(a,l)}e=e.sibling}}function Ca(e,t,a){for(a=(t.subtreeFlags&8772)!==0?a:a&-2,t=t.child;t!==null;){var l=t.alternate,n=e,s=t,o=s.flags,f=(a&1)!==0;switch(s.tag){case 0:case 11:case 15:Ca(n,s,a),Ui(4,s);break;case 1:if(Ca(n,s,a),l=s,n=l.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(L){nt(l,l.return,L)}if(l=s,n=l.updateQueue,n!==null){var _=l.stateNode;try{var j=n.shared.hiddenCallbacks;if(j!==null)for(n.shared.hiddenCallbacks=null,n=0;n<j.length;n++)wf(j[n],_)}catch(L){nt(l,l.return,L)}}f&&o&64&&Mm(s),Ba(s,s.return);break;case 27:(a&2)!==0&&zm(s);case 5:s.tag!==5&&s.tag!==27||Um(s),Ca(n,s,a),f&&l===null&&o&4&&wc(s),Ba(s,s.return);break;case 6:Um(s);break;case 26:_=s.stateNode,s.memoizedState!==null||_===null||Ut||xu(Yi(_.ownerDocument),s.type,_),Ca(n,s,a),f&&l===null&&o&4&&wc(s),Ba(s,s.return);break;case 12:Ca(n,s,a);break;case 31:Ca(n,s,a),f&&o&4&&Km(n,s);break;case 13:Ca(n,s,a),f&&o&4&&Qm(n,s);break;case 22:s.memoizedState===null&&Ca(n,s,a),Ba(s,s.return);break;case 30:Ca(n,s,a),Ba(s,s.return);break;case 7:Ba(s,s.return);default:Ca(n,s,a)}t=t.sibling}}function Lc(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Si(a))}function Uc(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Si(e))}function va(e,t,a,l){var n=(a&335544064)===a;if(t.subtreeFlags&(n?10262:10256))for(t=t.child;t!==null;)tp(e,t,a,l),t=t.sibling;else n&&qm(t)}function tp(e,t,a,l){var n=(a&335544064)===a;n&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&or(t);var s=t.flags;switch(t.tag){case 0:case 11:case 15:va(e,t,a,l),s&2048&&Ui(9,t);break;case 1:va(e,t,a,l);break;case 3:va(e,t,a,l),n&&Oc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),s&2048&&(s=null,t.alternate!==null&&(s=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==s&&(t.refCount++,s!=null&&Si(s)));break;case 12:if(s&2048){va(e,t,a,l),s=t.stateNode;try{var o=t.memoizedProps,f=o.id,_=o.onPostCommit;typeof _=="function"&&_(f,t.alternate===null?"mount":"update",s.passiveEffectDuration,-0)}catch(j){nt(t,t.return,j)}}else va(e,t,a,l);break;case 31:va(e,t,a,l);break;case 13:va(e,t,a,l);break;case 23:break;case 22:o=t.stateNode,f=t.alternate,t.memoizedState!==null?(n&&f!==null&&f.memoizedState===null&&or(f),o._visibility&2?va(e,t,a,l):Bi(e,t)):(n&&f!==null&&f.memoizedState!==null&&or(t),o._visibility&2?va(e,t,a,l):(o._visibility|=2,zn(e,t,a,l,(t.subtreeFlags&10256)!==0||!1))),s&2048&&Lc(f,t);break;case 24:va(e,t,a,l),s&2048&&Uc(t.alternate,t);break;case 30:n&&(s=t.alternate,s!==null&&(Ia(s.child,!0),Ia(t.child,!0))),va(e,t,a,l);break;default:va(e,t,a,l)}}function zn(e,t,a,l,n){for(n=n&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var s=e,o=t,f=a,_=l,j=o.flags;switch(o.tag){case 0:case 11:case 15:zn(s,o,f,_,n),Ui(8,o);break;case 23:break;case 22:var L=o.stateNode;o.memoizedState!==null?L._visibility&2?zn(s,o,f,_,n):Bi(s,o):(L._visibility|=2,zn(s,o,f,_,n)),n&&j&2048&&Lc(o.alternate,o);break;case 24:zn(s,o,f,_,n),n&&j&2048&&Uc(o.alternate,o);break;default:zn(s,o,f,_,n)}t=t.sibling}}function Bi(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,l=t,n=l.flags;switch(l.tag){case 22:Bi(a,l),n&2048&&Lc(l.alternate,l);break;case 24:Bi(a,l),n&2048&&Uc(l.alternate,l);break;default:Bi(a,l)}t=t.sibling}}var rn=8192;function on(e,t,a){if(e.subtreeFlags&rn)for(e=e.child;e!==null;)ap(e,t,a),e=e.sibling}function ap(e,t,a){switch(e.tag){case 26:on(e,t,a),e.flags&rn&&(e.memoizedState!==null?dx(a,ja,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&c_(a,e)));break;case 5:on(e,t,a),e.flags&rn&&(e=e.stateNode,(t&335544128)===t&&c_(a,e));break;case 3:case 4:var l=ja;ja=Yi(e.stateNode.containerInfo),on(e,t,a),ja=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=rn,rn=16777216,on(e,t,a),rn=l):on(e,t,a));break;case 30:if((e.flags&rn)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var n=e.stateNode;n.paired=null,ua===null&&(ua=new Map),ua.set(l,n)}on(e,t,a);break;default:on(e,t,a)}}function lp(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Gi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];Ft=l,ip(l,e)}lp(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)np(e),e=e.sibling}function np(e){switch(e.tag){case 0:case 11:case 15:Gi(e),e.flags&2048&&Al(9,e,e.return);break;case 3:Gi(e);break;case 12:Gi(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,fr(e)):Gi(e);break;default:Gi(e)}}function fr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];Ft=l,ip(l,e)}lp(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Al(8,t,t.return),fr(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,fr(t));break;default:fr(t)}e=e.sibling}}function ip(e,t){for(;Ft!==null;){var a=Ft;switch(a.tag){case 0:case 11:case 15:Al(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var l=a.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Si(a.memoizedState.cache)}if(l=a.child,l!==null)l.return=a,Ft=l;else e:for(a=e;Ft!==null;){l=Ft;var n=l.sibling,s=l.return;if(Xm(l),l===a){Ft=null;break e}if(n!==null){n.return=s,Ft=n;break e}Ft=s}}}var sg={getCacheForType:function(e){var t=Bt(At),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return Bt(At).controller.signal}},rg=typeof WeakMap=="function"?WeakMap:Map,Je=0,dt=null,Be=null,Ve=0,lt=0,da=null,jl=!1,Bn=!1,Fc=!1,rl=0,wt=0,Cl=0,cn=0,mr=0,fa=0,Gn=0,Ii=null,la=null,zc=!1,pr=0,sp=0,_r=1/0,hr=null,Dl=null,yt=0,Da=null,un=null,Pa=0,Bc=0,Gc=null,rp=null,In=null,Vn=null,qn=null,Vi=0,gr=null;function ma(){return(Je&2)!==0&&Ve!==0?Ve&-Ve:se.T!==null?Kc():cd()}function op(){if(fa===0)if((Ve&536870912)===0||Fe){var e=ds;ds<<=1,(ds&3932160)===0&&(ds=262144),fa=e}else fa=536870912;return e=Gt.current,e!==null&&(e.flags|=32),fa}function Hn(e,t){if(t!=null){var a=e.stateNode,l=a.ref;l===null&&(l=a.ref=Vp(Qa(e.memoizedProps,a))),Vn===null&&(Vn=[]),Vn.push(t.bind(null,l))}}function na(e,t,a){(e===dt&&(lt===2||lt===9)||e.cancelPendingCommit!==null)&&(Pn(e,0),kl(e,Ve,fa,!1)),ci(e,a),((Je&2)===0||e!==dt)&&(e===dt&&((Je&2)===0&&(cn|=a),wt===4&&kl(e,Ve,fa,!1)),$a(e))}function cp(e,t,a){if((Je&6)!==0)throw Error(u(327));var l=!a&&(t&127)===0&&(t&e.expiredLanes)===0||oi(e,t),n=l?ug(e,t):Vc(e,t,!0),s=l;do{if(n===0){Bn&&!l&&kl(e,t,0,!1);break}else{if(a=e.current.alternate,s&&!og(a)){n=Vc(e,t,!1),s=!1;continue}if(n===2){if(s=t,e.errorRecoveryDisabledLanes&s)var o=0;else o=e.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){t=o;e:{var f=e;n=Ii;var _=f.current.memoizedState.isDehydrated;if(_&&(Pn(f,o).flags|=256),o=Vc(f,o,!1),o!==2&&o!==6){if(Fc&&!_){f.errorRecoveryDisabledLanes|=s,cn|=s,n=4;break e}s=la,la=n,s!==null&&(la===null?la=s:la.push.apply(la,s))}n=o}if(s=!1,n!==2)continue}}if(n===1){Pn(e,0),kl(e,t,0,!0);break}e:{switch(l=e,s=n,s){case 0:case 1:throw Error(u(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:kl(l,t,fa,!jl);break e;case 2:la=null;break;case 3:case 5:break;default:throw Error(u(329))}if((t&62914560)===t&&(n=pr+300-Et(),10<n)){if(kl(l,t,fa,!jl),ms(l,0,!0)!==0)break e;Pa=t,l.timeoutHandle=ru(up.bind(null,l,a,la,hr,zc,t,fa,cn,Gn,jl,s,"Throttled",-0,0),n);break e}up(l,a,la,hr,zc,t,fa,cn,Gn,jl,s,null,-0,0)}}break}while(!0);$a(e)}function up(e,t,a,l,n,s,o,f,_,j,L,B,N,R){e.timeoutHandle=-1;var ae=t.subtreeFlags,_e=(s&335544064)===s;if(B=null,(_e||ae&8192||(ae&16785408)===16785408)&&(B={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ua},ua=null,ap(t,s,B),_e&&(ae=B,_e=e.containerInfo,_e=(_e.nodeType===9?_e:_e.ownerDocument).__reactViewTransition,_e!=null&&(ae.count++,ae.waitingForViewTransition=!0,ae=Ki.bind(ae),_e.finished.then(ae,ae))),ae=(s&62914560)===s?pr-Et():(s&4194048)===s?sp-Et():0,ae=fx(B,ae),ae!==null)){Pa=s,e.cancelPendingCommit=ae(xp.bind(null,e,t,s,a,l,n,o,f,_,j,L,B,null,N,R)),kl(e,s,o,!j);return}xp(e,t,s,a,l,n,o,f,_,j,L,B)}function og(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var l=0;l<a.length;l++){var n=a[l],s=n.getSnapshot;n=n.value;try{if(!oa(s(),n))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function kl(e,t,a,l){t=nd(e,t),t&=~mr,t&=~cn,e.suspendedLanes|=t,e.pingedLanes&=~t,l&&(e.warmLanes|=t),l=e.expirationTimes;for(var n=t;0<n;){var s=31-sa(n),o=1<<s;l[s]=-1,n&=~o}a!==0&&sd(e,a,t)}function xr(){return(Je&6)===0?(qi(0),!1):!0}function Ic(){if(Be!==null){if(lt===0)var e=Be.return;else e=Be,tl=Kl=null,Zo(e),kn=null,Ai=0,e=Be;for(;e!==null;)Rm(e.alternate,e),e=e.return;Be=null}}function Pn(e,t){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,Og(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Pa=0,Ic(),dt=e,Be=a=Wa(e.current,null),Ve=t,lt=0,da=null,jl=!1,Bn=oi(e,t),Fc=!1,Gn=fa=mr=cn=Cl=wt=0,la=Ii=null,zc=!1,rl=nd(e,t),As(),a}function dp(e,t){Le=null,se.H=Qs,t===Dn||t===Fs?(t=xf(),lt=3):t===Uo?(t=xf(),lt=4):lt=t===uc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,da=t,Be===null&&(wt=1,Js(e,ga(t,e.current)))}function fp(){var e=Gt.current;return e===null?!0:(Ve&4194048)===Ve?$t===null:(Ve&62914560)===Ve||(Ve&536870912)!==0?e===$t:!1}function mp(){var e=se.H;return se.H=Qs,e===null?Qs:e}function pp(){var e=se.A;return se.A=sg,e}function br(){wt=4,jl||(Ve&4194048)!==Ve&&Gt.current!==null||(Bn=!0),(Cl&134217727)===0&&(cn&134217727)===0||dt===null||kl(dt,Ve,fa,!1)}function Vc(e,t,a){var l=Je;Je|=2;var n=mp(),s=pp();(dt!==e||Ve!==t)&&(hr=null,Pn(e,t)),t=!1;var o=wt;e:do try{if(lt!==0&&Be!==null){var f=Be,_=da;switch(lt){case 8:Ic(),o=6;break e;case 3:case 2:case 9:case 6:Gt.current===null&&(t=!0);var j=lt;if(lt=0,da=null,$n(e,f,_,j),a&&Bn){o=0;break e}break;default:j=lt,lt=0,da=null,$n(e,f,_,j)}}cg(),o=wt;break}catch(L){dp(e,L)}while(!0);return t&&e.shellSuspendCounter++,tl=Kl=null,Je=l,se.H=n,se.A=s,Be===null&&(dt=null,Ve=0,As()),o}function cg(){for(;Be!==null;)_p(Be)}function ug(e,t){var a=Je;Je|=2;var l=mp(),n=pp();dt!==e||Ve!==t?(hr=null,_r=Et()+500,Pn(e,t)):Bn=oi(e,t);e:do try{if(lt!==0&&Be!==null){t=Be;var s=da;t:switch(lt){case 1:lt=0,da=null,$n(e,t,s,1);break;case 2:case 9:if(hf(s)){lt=0,da=null,hp(t);break}t=function(){lt!==2&&lt!==9||dt!==e||(lt=7),$a(e)},s.then(t,t);break e;case 3:lt=7;break e;case 4:lt=5;break e;case 7:hf(s)?(lt=0,da=null,hp(t)):(lt=0,da=null,$n(e,t,s,7));break;case 5:var o=null;switch(Be.tag){case 26:o=Be.memoizedState;case 5:case 27:var f=Be;if(o?r_(o):f.stateNode.complete){lt=0,da=null;var _=f.sibling;if(_!==null)Be=_;else{var j=f.return;j!==null?(Be=j,yr(j)):Be=null}break t}}lt=0,da=null,$n(e,t,s,5);break;case 6:lt=0,da=null,$n(e,t,s,6);break;case 8:Ic(),wt=6;break e;default:throw Error(u(462))}}dg();break}catch(L){dp(e,L)}while(!0);return tl=Kl=null,se.H=l,se.A=n,Je=a,Be!==null?0:(dt=null,Ve=0,As(),wt)}function dg(){for(;Be!==null&&!Jt();)_p(Be)}function _p(e){var t=km(e.alternate,e,rl);e.memoizedProps=e.pendingProps,t===null?yr(e):Be=t}function hp(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=Em(a,t,t.pendingProps,t.type,void 0,Ve);break;case 11:t=Em(a,t,t.pendingProps,t.type.render,t.ref,Ve);break;case 5:Zo(t);var l=t;l===Lt&&(Fe?(Os(l),l.tag===5&&l.stateNode!=null&&(mt=l.stateNode)):(Os(l),Fe=!0));default:Rm(a,t),t=Be=nf(t,rl),t=km(a,t,rl)}e.memoizedProps=e.pendingProps,t===null?yr(e):Be=t}function $n(e,t,a,l){tl=Kl=null,Zo(t),kn=null,Ai=0;var n=t.return;try{if(J0(e,n,t,a,Ve)){wt=1,Js(e,ga(a,e.current)),Be=null;return}}catch(s){if(n!==null)throw Be=n,s;wt=1,Js(e,ga(a,e.current)),Be=null;return}t.flags&32768?(Fe||l===1?e=!0:Bn||(Ve&536870912)!==0?e=!1:(jl=e=!0,(l===2||l===9||l===3||l===6)&&(l=Gt.current,l!==null&&l.tag===13&&(l.flags|=16384))),gp(t,e)):yr(t)}function yr(e){var t=e;do{if((t.flags&32768)!==0){gp(t,jl);return}e=t.return;var a=ag(t.alternate,t,rl);if(a!==null){Be=a;return}if(t=t.sibling,t!==null){Be=t;return}Be=t=e}while(t!==null);wt===0&&(wt=5)}function gp(e,t){do{var a=lg(e.alternate,e);if(a!==null){a.flags&=32767,Be=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){Be=e;return}Be=e=a}while(e!==null);wt=6,Be=null}function xp(e,t,a,l,n,s,o,f,_,j,L,B){e.cancelPendingCommit=null;do vr();while(yt!==0);if((Je&6)!==0)throw Error(u(327));if(t!==null){if(t===e.current)throw Error(u(177));e===dt&&(Be=dt=null,Ve=0),un=t,Da=e,Pa=a,Gc=n,rp=l,fg(e,t,a,o,f,_,B)}}function fg(e,t,a,l,n,s,o){var f=t.lanes|t.childLanes;if(Bc=f,f|=So,zh(e,a,f,l,n,s),Vn=null,(a&335544064)===a?(qn=G0(e),l=10262):(qn=null,l=10256),(t.subtreeFlags&l)!==0||(t.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,xg(b,function(){return $c(),null})):(e.callbackNode=null,e.callbackPriority=0),sr=!1,l=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||l){l=se.T,se.T=null,n=xe.p,xe.p=2,s=Je,Je|=4;try{ng(e,t,a)}finally{Je=s,xe.p=n,se.T=l}}yt=1,sr?In=zg(o,e.containerInfo,qn,qc,Hc,pg,Pc,$c,mg):(qc(),Hc(),Pc())}function mg(e){if(yt!==0){var t=Da.onRecoverableError;t(e,{componentStack:null})}}function pg(){yt===3&&(yt=0,ep(un,Da),yt=4)}function qc(){if(yt===1){yt=0;var e=Da,t=un,a=Pa,l=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||l){l=se.T,se.T=null;var n=xe.p;xe.p=2;var s=Je;Je|=4;try{zi=cr=!1,Jm(t,e,a),a=nu;var o=Xd(e.containerInfo),f=a.focusedElem,_=a.selectionRange;if(o!==f&&f&&f.ownerDocument&&Yd(f.ownerDocument.documentElement,f)){if(_!==null&&xo(f)){var j=_.start,L=_.end;if(L===void 0&&(L=j),"selectionStart"in f)f.selectionStart=j,f.selectionEnd=Math.min(L,f.value.length);else{var B=f.ownerDocument||document,N=B&&B.defaultView||window;if(N.getSelection){var R=N.getSelection(),ae=f.textContent.length,_e=Math.min(_.start,ae),Ue=_.end===void 0?_e:Math.min(_.end,ae);!R.extend&&_e>Ue&&(o=Ue,Ue=_e,_e=o);var A=$d(f,_e),v=$d(f,Ue);if(A&&v&&(R.rangeCount!==1||R.anchorNode!==A.node||R.anchorOffset!==A.offset||R.focusNode!==v.node||R.focusOffset!==v.offset)){var D=B.createRange();D.setStart(A.node,A.offset),R.removeAllRanges(),_e>Ue?(R.addRange(D),R.extend(v.node,v.offset)):(D.setEnd(v.node,v.offset),R.addRange(D))}}}}for(B=[],R=f;R=R.parentNode;)R.nodeType===1&&B.push({element:R,left:R.scrollLeft,top:R.scrollTop});for(typeof f.focus=="function"&&f.focus(),f=0;f<B.length;f++){var z=B[f];z.element.scrollLeft=z.left,z.element.scrollTop=z.top}}ei=!!lu,nu=lu=null}finally{Je=s,xe.p=n,se.T=l}}e.current=t,yt=2}}function Hc(){if(yt===2){yt=0;var e=Da,t=un,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=se.T,se.T=null;var l=xe.p;xe.p=2;var n=Je;Je|=4;try{$m(e,t.alternate,t)}finally{Je=n,xe.p=l,se.T=a}}yt=3}}function Pc(){if(yt===4||yt===3){yt=0;var e=In;In=null,We();var t=Da,a=un,l=Pa,n=rp,s=(l&335544064)===l?10262:10256;if((a.subtreeFlags&s)!==0||(a.flags&s)!==0?yt=5:(yt=0,un=Da=null,bp(t,t.pendingLanes)),s=t.pendingLanes,s===0&&(Dl=null),Wr(l),a=a.stateNode,Nt&&typeof Nt.onCommitFiberRoot=="function")try{Nt.onCommitFiberRoot(Ot,a,void 0,(a.current.flags&128)===128)}catch{}if(n!==null){a=se.T,s=xe.p,xe.p=2,se.T=null;try{for(var o=t.onRecoverableError,f=0;f<n.length;f++){var _=n[f];o(_.value,{componentStack:_.stack})}}finally{se.T=a,xe.p=s}}if(n=Vn,o=qn,qn=null,n!==null&&(Vn=null,o===null&&(o=[]),e!==null))for(_=0;_<n.length;_++)a=(0,n[_])(o),a!==void 0&&e.finished.finally(a);(Pa&3)!==0&&vr(),$a(t),s=t.pendingLanes,(l&261930)!==0&&(s&42)!==0?t===gr?Vi++:(Vi=0,gr=t):(Vi=0,gr=null),qi(0)}}function bp(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Si(t)))}function vr(){return In!==null&&(In.skipTransition(),In=null),qc(),Hc(),Pc(),$c()}function $c(){if(yt!==5)return!1;var e=Da,t=Bc;Bc=0;var a=Wr(Pa),l=se.T,n=xe.p;try{xe.p=32>a?32:a,se.T=null,a=Gc,Gc=null;var s=Da,o=Pa;if(yt=0,un=Da=null,Pa=0,(Je&6)!==0)throw Error(u(331));var f=Je;if(Je|=4,np(s.current),tp(s,s.current,o,a),Je=f,qi(0,!1),Nt&&typeof Nt.onPostCommitFiberRoot=="function")try{Nt.onPostCommitFiberRoot(Ot,s)}catch{}return!0}finally{xe.p=n,se.T=l,bp(e,t)}}function yp(e,t,a){t=ga(a,t),t=cc(e.stateNode,t,2),e=wl(e,t,2),e!==null&&(ci(e,2),$a(e))}function nt(e,t,a){if(e.tag===3)yp(e,e,a);else for(;t!==null;){if(t.tag===3){yp(t,e,a);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Dl===null||!Dl.has(l))){e=ga(a,e),a=hm(2),l=wl(t,a,2),l!==null&&(gm(a,l,t,e),ci(l,2),$a(l));break}}t=t.return}}function Yc(e,t,a){var l=e.pingCache;if(l===null){l=e.pingCache=new rg;var n=new Set;l.set(t,n)}else n=l.get(t),n===void 0&&(n=new Set,l.set(t,n));n.has(a)||(Fc=!0,n.add(a),e=_g.bind(null,e,t,a),t.then(e,e))}function _g(e,t,a){var l=e.pingCache;l!==null&&l.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,dt===e&&(Ve&a)===a&&((wt===4||wt===3&&(Ve&62914560)===Ve&&300>Et()-pr)&&(Je&2)===0?Pn(e,0):mr|=a,Gn===Ve&&(Gn=0)),$a(e)}function vp(e,t){t===0&&(t=id()),e=Yl(e,t),e!==null&&(ci(e,t),$a(e))}function hg(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),vp(e,a)}function gg(e,t){var a=0;switch(e.tag){case 31:case 13:var l=e.stateNode,n=e.memoizedState;n!==null&&(a=n.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(u(314))}l!==null&&l.delete(t),vp(e,a)}function xg(e,t){return ze(e,t)}var Yn=null,Xn=null,Xc=!1,wr=!1,Zc=!1,Ol=0;function $a(e){e!==Xn&&e.next===null&&(Xn===null?Yn=Xn=e:Xn=Xn.next=e),wr=!0,Xc||(Xc=!0,yg())}function qi(e,t){if(!Zc&&wr){Zc=!0;do for(var a=!1,l=Yn;l!==null;){if(e!==0){var n=l.pendingLanes;if(n===0)var s=0;else{var o=l.suspendedLanes,f=l.pingedLanes;s=(1<<31-sa(42|e)+1)-1,s&=n&~(o&~f),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(a=!0,Np(l,s))}else s=Ve,s=ms(l,l===dt?s:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(s&3)===0||oi(l,s)||(a=!0,Np(l,s));l=l.next}while(a);Zc=!1}}function bg(){wp()}function wp(){wr=Xc=!1;var e=0;Ol!==0&&kg()&&(e=Ol);for(var t=Et(),a=null,l=Yn;l!==null;){var n=l.next,s=Sp(l,t);s===0?(l.next=null,a===null?Yn=n:a.next=n,n===null&&(Xn=a)):(a=l,(e!==0||(s&3)!==0)&&(wr=!0)),l=n}yt!==0&&yt!==5||qi(e),Ol!==0&&(Ol=0)}function Sp(e,t){for(var a=e.suspendedLanes,l=e.pingedLanes,n=e.expirationTimes,s=e.pendingLanes&-62914561;0<s;){var o=31-sa(s),f=1<<o,_=n[o];_===-1?((f&a)===0||(f&l)!==0)&&(n[o]=Fh(f,t)):_<=t&&(e.expiredLanes|=f),s&=~f}if(t=dt,a=Ve,a=ms(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,a===0||e===t&&(lt===2||lt===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Ke(l),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||oi(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(l!==null&&Ke(l),Wr(a)){case 2:case 8:a=C;break;case 32:a=b;break;case 268435456:a=pe;break;default:a=b}return l=Ep.bind(null,e),a=ze(a,l),e.callbackPriority=t,e.callbackNode=a,t}return l!==null&&l!==null&&Ke(l),e.callbackPriority=2,e.callbackNode=null,2}function Ep(e,t){if(yt!==0&&yt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(vr()&&e.callbackNode!==a)return null;var l=Ve;return l=ms(e,e===dt?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(cp(e,l,t),Sp(e,Et()),e.callbackNode!=null&&e.callbackNode===a?Ep.bind(null,e):null)}function Np(e,t){if(vr())return null;cp(e,t,!0)}function yg(){Rg(function(){(Je&6)!==0?ze(Na,bg):wp()})}function Kc(){if(Ol===0){var e=Wl;e===0&&(e=us,us<<=1,(us&261888)===0&&(us=256)),Ol=e}return Ol}function Ap(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:xs(e)}function vg(e,t,a,l,n){if(t==="submit"&&a&&a.stateNode===n){var s=Ap((n[Wt]||null).action),o=l.submitter;o&&(t=(t=o[Wt]||null)?Ap(t.formAction):o.getAttribute("formAction"),t!==null&&(s=t,o=null));var f=new ws("action","action",null,l,n);e.push({event:f,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Ol!==0){var _=new FormData(n,o);nc(a,{pending:!0,data:_,method:n.method,action:s},null,_)}}else typeof s=="function"&&(f.preventDefault(),_=new FormData(n,o),nc(a,{pending:!0,data:_,method:n.method,action:s},s,_))},currentTarget:n}]})}}for(var Qc=0;Qc<wo.length;Qc++){var Jc=wo[Qc],wg=Jc.toLowerCase(),Sg=Jc[0].toUpperCase()+Jc.slice(1);Aa(wg,"on"+Sg)}Aa(Qd,"onAnimationEnd"),Aa(Jd,"onAnimationIteration"),Aa(Wd,"onAnimationStart"),Aa("dblclick","onDoubleClick"),Aa("focusin","onFocus"),Aa("focusout","onBlur"),Aa(O0,"onTransitionRun"),Aa(R0,"onTransitionStart"),Aa(M0,"onTransitionCancel"),Aa(ef,"onTransitionEnd"),hn("onMouseEnter",["mouseout","mouseover"]),hn("onMouseLeave",["mouseout","mouseover"]),hn("onPointerEnter",["pointerout","pointerover"]),hn("onPointerLeave",["pointerout","pointerover"]),Hl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Hl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Hl("onBeforeInput",["compositionend","keypress","textInput","paste"]),Hl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Hl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Hl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Hi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Eg=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Hi));function Tp(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var l=e[a],n=l.event;l=l.listeners;e:{var s=void 0;if(t)for(var o=l.length-1;0<=o;o--){var f=l[o],_=f.instance,j=f.currentTarget;if(f=f.listener,_!==s&&n.isPropagationStopped())break e;s=f,n.currentTarget=j;try{s(n)}catch(L){Ns(L)}n.currentTarget=null,s=_}else for(o=0;o<l.length;o++){if(f=l[o],_=f.instance,j=f.currentTarget,f=f.listener,_!==s&&n.isPropagationStopped())break e;s=f,n.currentTarget=j;try{s(n)}catch(L){Ns(L)}n.currentTarget=null,s=_}}}}function Ge(e,t){var a=t[dd];a===void 0&&(a=t[dd]=new Set);var l=e+"__bubble";a.has(l)||(jp(t,e,2,!1),a.add(l))}function Wc(e,t,a){var l=0;t&&(l|=4),jp(a,e,l,t)}var Sr="_reactListening"+Math.random().toString(36).slice(2);function eu(e){if(!e[Sr]){e[Sr]=!0,pd.forEach(function(a){a!=="selectionchange"&&(Eg.has(a)||Wc(a,!1,e),Wc(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Sr]||(t[Sr]=!0,Wc("selectionchange",!1,t))}}function jp(e,t,a,l){switch(g_(t)){case 2:var n=hx;break;case 8:n=gx;break;default:n=yu}a=n.bind(null,t,a,e),n=void 0,!ro||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),l?n!==void 0?e.addEventListener(t,a,{capture:!0,passive:n}):e.addEventListener(t,a,!0):n!==void 0?e.addEventListener(t,a,{passive:n}):e.addEventListener(t,a,!1)}function tu(e,t,a,l,n){var s=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var o=l.tag;if(o===3||o===4){var f=l.stateNode.containerInfo;if(f===n)break;if(o===4)for(o=l.return;o!==null;){var _=o.tag;if((_===3||_===4)&&o.stateNode.containerInfo===n)return;o=o.return}for(;f!==null;){if(o=ql(f),o===null)return;if(_=o.tag,_===5||_===6||_===26||_===27){l=s=o;continue e}f=f.parentNode}}l=l.return}Td(function(){var j=s,L=io(a),B=[];e:{var N=tf.get(e);if(N!==void 0){var R=ws,ae=e;switch(e){case"keypress":if(ys(a)===0)break e;case"keydown":case"keyup":R=o0;break;case"focusin":ae="focus",R=fo;break;case"focusout":ae="blur",R=fo;break;case"beforeblur":case"afterblur":R=fo;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":R=Dd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":R=Kh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":R=m0;break;case Qd:case Jd:case Wd:R=Wh;break;case ef:R=_0;break;case"scroll":case"scrollend":R=Xh;break;case"wheel":R=g0;break;case"copy":case"cut":case"paste":R=t0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":R=Od;break;case"submit":R=d0;break;case"toggle":case"beforetoggle":R=b0}var _e=(t&4)!==0,Ue=!_e&&(e==="scroll"||e==="scrollend"),A=_e?N!==null?N+"Capture":null:N;_e=[];for(var v=j,D;v!==null;){var z=v;if(D=z.stateNode,z=z.tag,z!==5&&z!==26&&z!==27||D===null||A===null||(z=fi(v,A),z!=null&&_e.push(Pi(v,z,D))),Ue)break;v=v.return}0<_e.length&&(N=new R(N,ae,null,a,L),B.push({event:N,listeners:_e}))}}if((t&7)===0){e:{if(R=e==="mouseover"||e==="pointerover",N=e==="mouseout"||e==="pointerout",R&&a!==no&&(ae=a.relatedTarget||a.fromElement)&&(ql(ae)||ae[mn]))break e;(N||R)&&(ae=L.window===L?L:(R=L.ownerDocument)?R.defaultView||R.parentWindow:window,N?(R=a.relatedTarget||a.toElement,N=j,R=R?ql(R):null,R!==null&&(Ue=p(R),_e=R.tag,R!==Ue||_e!==5&&_e!==27&&_e!==6)&&(R=null)):(N=null,R=j),N!==R&&(_e=Dd,z="onMouseLeave",A="onMouseEnter",v="mouse",(e==="pointerout"||e==="pointerover")&&(_e=Od,z="onPointerLeave",A="onPointerEnter",v="pointer"),Ue=N==null?ae:di(N),D=R==null?ae:di(R),ae=new _e(z,v+"leave",N,a,L),ae.target=Ue,ae.relatedTarget=D,z=null,ql(L)===j&&(_e=new _e(A,v+"enter",R,a,L),_e.target=D,_e.relatedTarget=Ue,z=_e),Ue=z,_e=N&&R?ge(N,R,Ng):null,N!==null&&Cp(B,ae,N,_e,!1),R!==null&&Ue!==null&&Cp(B,Ue,R,_e,!0)))}e:{if(N=j?di(j):window,R=N.nodeName&&N.nodeName.toLowerCase(),R==="select"||R==="input"&&N.type==="file")var me=Gd;else if(zd(N))if(Id)me=C0;else{me=T0;var qe=A0}else R=N.nodeName,!R||R.toLowerCase()!=="input"||N.type!=="checkbox"&&N.type!=="radio"?j&&lo(j.elementType)&&(me=Gd):me=j0;if(me&&(me=me(e,j))){Bd(B,me,a,L);break e}qe&&qe(e,N,j)}switch(qe=j?di(j):window,e){case"focusin":(zd(qe)||qe.contentEditable==="true")&&(wn=qe,bo=j,yi=null);break;case"focusout":yi=bo=wn=null;break;case"mousedown":yo=!0;break;case"contextmenu":case"mouseup":case"dragend":yo=!1,Zd(B,a,L);break;case"selectionchange":if(k0)break;case"keydown":case"keyup":Zd(B,a,L)}var ve;if(po)e:{switch(e){case"compositionstart":var Ne="onCompositionStart";break e;case"compositionend":Ne="onCompositionEnd";break e;case"compositionupdate":Ne="onCompositionUpdate";break e}Ne=void 0}else vn?Ud(e,a)&&(Ne="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(Ne="onCompositionStart");Ne&&(Rd&&a.locale!=="ko"&&(vn||Ne!=="onCompositionStart"?Ne==="onCompositionEnd"&&vn&&(ve=jd()):(ml=L,oo="value"in ml?ml.value:ml.textContent,vn=!0)),qe=Er(j,Ne),0<qe.length&&(Ne=new kd(Ne,e,null,a,L),B.push({event:Ne,listeners:qe}),ve?Ne.data=ve:(ve=Fd(a),ve!==null&&(Ne.data=ve)))),(ve=v0?w0(e,a):S0(e,a))&&(Ne=Er(j,"onBeforeInput"),0<Ne.length&&(qe=new kd("onBeforeInput","beforeinput",null,a,L),B.push({event:qe,listeners:Ne}),qe.data=ve)),vg(B,e,j,a,L)}Tp(B,t)})}function Pi(e,t,a){return{instance:e,listener:t,currentTarget:a}}function Er(e,t){for(var a=t+"Capture",l=[];e!==null;){var n=e,s=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||s===null||(n=fi(e,a),n!=null&&l.unshift(Pi(e,n,s)),n=fi(e,t),n!=null&&l.push(Pi(e,n,s))),e.tag===3)return l;e=e.return}return[]}function Ng(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Cp(e,t,a,l,n){for(var s=t._reactName,o=[];a!==null&&a!==l;){var f=a,_=f.alternate,j=f.stateNode;if(f=f.tag,_!==null&&_===l)break;f!==5&&f!==26&&f!==27||j===null||(_=j,n?(j=fi(a,s),j!=null&&o.unshift(Pi(a,j,_))):n||(j=fi(a,s),j!=null&&o.push(Pi(a,j,_)))),a=a.return}o.length!==0&&e.push({event:t,listeners:o})}var Ag=/\r\n?/g,Tg=/\u0000|\uFFFD/g;function Dp(e){return(typeof e=="string"?e:""+e).replace(Ag,`
`).replace(Tg,"")}function kp(e,t){return t=Dp(t),Dp(e)===t}function it(e,t,a,l,n,s){switch(a){case"children":if(typeof l=="string")t==="body"||t==="textarea"&&l===""||xn(e,l);else if(typeof l=="number"||typeof l=="bigint")t!=="body"&&xn(e,""+l);else return;break;case"className":gs(e,"class",l);break;case"tabIndex":gs(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":gs(e,a,l);break;case"style":Nd(e,l,s);return;case"data":if(t!=="object"){gs(e,"data",l);break}case"src":case"href":if(l===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=xs(l),e.setAttribute(a,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(a==="formAction"?(t!=="input"&&it(e,t,"name",n.name,n,null),it(e,t,"formEncType",n.formEncType,n,null),it(e,t,"formMethod",n.formMethod,n,null),it(e,t,"formTarget",n.formTarget,n,null)):(it(e,t,"encType",n.encType,n,null),it(e,t,"method",n.method,n,null),it(e,t,"target",n.target,n,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=xs(l),e.setAttribute(a,l);break;case"onClick":l!=null&&(e.onclick=Ua);return;case"onScroll":l!=null&&Ge("scroll",e);return;case"onScrollEnd":l!=null&&Ge("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(u(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(u(60));(s!=null?s.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}a=xs(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,l):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":l===!0?e.setAttribute(a,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,l):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(a,l):e.removeAttribute(a);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(a):e.setAttribute(a,l);break;case"popover":Ge("beforetoggle",e),Ge("toggle",e),hs(e,"popover",l);break;case"xlinkActuate":Za(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Za(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Za(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Za(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Za(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Za(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Za(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Za(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Za(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":hs(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=$h.get(a)||a,hs(e,a,l);else return}Xe=!0}function au(e,t,a,l,n,s){switch(a){case"style":Nd(e,l,s);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(u(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(u(60));(s!=null?s.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof l=="string")xn(e,l);else if(typeof l=="number"||typeof l=="bigint")xn(e,""+l);else return;break;case"onScroll":l!=null&&Ge("scroll",e);return;case"onScrollEnd":l!=null&&Ge("scrollend",e);return;case"onClick":l!=null&&(e.onclick=Ua);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!_d.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(n=a.endsWith("Capture"),s=a.slice(2,n?a.length-7:void 0),t=e[Wt]||null,t=t!=null?t[a]:null,typeof t=="function"&&e.removeEventListener(s,t,n),typeof l=="function")){typeof t!="function"&&t!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(s,l,n);break e}Xe=!0,a in e?e[a]=l:l===!0?e.setAttribute(a,""):hs(e,a,l)}return}Xe=!0}function qt(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ge("error",e),Ge("load",e);var l=!1,n=!1,s;for(s in a)if(a.hasOwnProperty(s)){var o=a[s];if(o!=null)switch(s){case"src":l=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:it(e,t,s,o,a,null)}}n&&it(e,t,"srcSet",a.srcSet,a,null),l&&it(e,t,"src",a.src,a,null);return;case"input":Ge("invalid",e);var f=s=o=n=null,_=null,j=null;for(l in a)if(a.hasOwnProperty(l)){var L=a[l];if(L!=null)switch(l){case"name":n=L;break;case"type":o=L;break;case"checked":_=L;break;case"defaultChecked":j=L;break;case"value":s=L;break;case"defaultValue":f=L;break;case"children":case"dangerouslySetInnerHTML":if(L!=null)throw Error(u(137,t));break;default:it(e,t,l,L,a,null)}}vd(e,s,f,_,j,o,n,!1);return;case"select":Ge("invalid",e),l=o=s=null;for(n in a)if(a.hasOwnProperty(n)&&(f=a[n],f!=null))switch(n){case"value":s=f;break;case"defaultValue":o=f;break;case"multiple":l=f;default:it(e,t,n,f,a,null)}t=s,a=o,e.multiple=!!l,t!=null?gn(e,!!l,t,!1):a!=null&&gn(e,!!l,a,!0);return;case"textarea":Ge("invalid",e),s=n=l=null;for(o in a)if(a.hasOwnProperty(o)&&(f=a[o],f!=null))switch(o){case"value":l=f;break;case"defaultValue":n=f;break;case"children":s=f;break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(u(91));break;default:it(e,t,o,f,a,null)}Sd(e,l,n,s);return;case"option":for(_ in a)if(a.hasOwnProperty(_)&&(l=a[_],l!=null))switch(_){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:it(e,t,_,l,a,null)}return;case"dialog":Ge("beforetoggle",e),Ge("toggle",e),Ge("cancel",e),Ge("close",e);break;case"iframe":case"object":Ge("load",e);break;case"video":case"audio":for(l=0;l<Hi.length;l++)Ge(Hi[l],e);break;case"image":Ge("error",e),Ge("load",e);break;case"details":Ge("toggle",e);break;case"embed":case"source":case"link":Ge("error",e),Ge("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in a)if(a.hasOwnProperty(j)&&(l=a[j],l!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:it(e,t,j,l,a,null)}return;default:if(lo(t)){for(L in a)a.hasOwnProperty(L)&&(l=a[L],l!==void 0&&au(e,t,L,l,a,void 0));return}}for(f in a)a.hasOwnProperty(f)&&(l=a[f],l!=null&&it(e,t,f,l,a,null))}var jg={};function Cg(e,t,a,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,s=null,o=null,f=null,_=null,j=null,L=null;for(R in a){var B=a[R];if(a.hasOwnProperty(R)&&B!=null)switch(R){case"checked":break;case"value":break;case"defaultValue":_=B;default:l.hasOwnProperty(R)||it(e,t,R,null,l,B)}}for(var N in l){var R=l[N];if(B=a[N],l.hasOwnProperty(N)&&(R!=null||B!=null))switch(N){case"type":R!==B&&(Xe=!0),s=R;break;case"name":R!==B&&(Xe=!0),n=R;break;case"checked":R!==B&&(Xe=!0),j=R;break;case"defaultChecked":R!==B&&(Xe=!0),L=R;break;case"value":R!==B&&(Xe=!0),o=R;break;case"defaultValue":R!==B&&(Xe=!0),f=R;break;case"children":case"dangerouslySetInnerHTML":if(R!=null)throw Error(u(137,t));break;default:R!==B&&it(e,t,N,R,l,B)}}to(e,o,f,_,j,L,s,n);return;case"select":R=o=f=N=null;for(s in a)if(_=a[s],a.hasOwnProperty(s)&&_!=null)switch(s){case"value":break;case"multiple":R=_;default:l.hasOwnProperty(s)||it(e,t,s,null,l,_)}for(n in l)if(s=l[n],_=a[n],l.hasOwnProperty(n)&&(s!=null||_!=null))switch(n){case"value":s!==_&&(Xe=!0),N=s;break;case"defaultValue":s!==_&&(Xe=!0),f=s;break;case"multiple":s!==_&&(Xe=!0),o=s;default:s!==_&&it(e,t,n,s,l,_)}t=f,a=o,l=R,N!=null?gn(e,!!a,N,!1):!!l!=!!a&&(t!=null?gn(e,!!a,t,!0):gn(e,!!a,a?[]:"",!1));return;case"textarea":R=N=null;for(f in a)if(n=a[f],a.hasOwnProperty(f)&&n!=null&&!l.hasOwnProperty(f))switch(f){case"value":break;case"children":break;default:it(e,t,f,null,l,n)}for(o in l)if(n=l[o],s=a[o],l.hasOwnProperty(o)&&(n!=null||s!=null))switch(o){case"value":n!==s&&(Xe=!0),N=n;break;case"defaultValue":n!==s&&(Xe=!0),R=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(u(91));break;default:n!==s&&it(e,t,o,n,l,s)}wd(e,N,R);return;case"option":for(var ae in a)if(N=a[ae],a.hasOwnProperty(ae)&&N!=null&&!l.hasOwnProperty(ae))switch(ae){case"selected":e.selected=!1;break;default:it(e,t,ae,null,l,N)}for(_ in l)if(N=l[_],R=a[_],l.hasOwnProperty(_)&&N!==R&&(N!=null||R!=null))switch(_){case"selected":N!==R&&(Xe=!0),e.selected=N&&typeof N!="function"&&typeof N!="symbol";break;default:it(e,t,_,N,l,R)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var _e in a)N=a[_e],a.hasOwnProperty(_e)&&N!=null&&!l.hasOwnProperty(_e)&&it(e,t,_e,null,l,N);for(j in l)if(N=l[j],R=a[j],l.hasOwnProperty(j)&&N!==R&&(N!=null||R!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(N!=null)throw Error(u(137,t));break;default:it(e,t,j,N,l,R)}return;default:if(lo(t)){for(var Ue in a)N=a[Ue],a.hasOwnProperty(Ue)&&N!==void 0&&!l.hasOwnProperty(Ue)&&au(e,t,Ue,void 0,l,N);for(L in l)N=l[L],R=a[L],!l.hasOwnProperty(L)||N===R||N===void 0&&R===void 0||au(e,t,L,N,l,R);return}}for(var A in a)N=a[A],a.hasOwnProperty(A)&&N!=null&&!l.hasOwnProperty(A)&&it(e,t,A,null,l,N);for(B in l)N=l[B],R=a[B],!l.hasOwnProperty(B)||N===R||N==null&&R==null||it(e,t,B,N,l,R)}function Op(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Dg(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),l=0;l<a.length;l++){var n=a[l],s=n.transferSize,o=n.initiatorType,f=n.duration;if(s&&f&&Op(o)){for(o=0,f=n.responseEnd,l+=1;l<a.length;l++){var _=a[l],j=_.startTime;if(j>f)break;var L=_.transferSize,B=_.initiatorType;L&&Op(B)&&(_=_.responseEnd,o+=L*(_<f?1:(f-j)/(_-j)))}if(--l,t+=8*(s+o)/(n.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var lu=null,nu=null;function $i(e){return e.nodeType===9?e:e.ownerDocument}function Rp(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Mp(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Lp(e,t,a,l){return a=$i(a).createElement(e),a[zt]=l,a[Wt]=t,qt(a,e,t),Mt(a),a}function iu(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var su=null;function kg(){var e=window.event;return e&&e.type==="popstate"?e===su?!1:(su=e,!0):(su=null,!1)}var ru=typeof setTimeout=="function"?setTimeout:void 0,Og=typeof clearTimeout=="function"?clearTimeout:void 0,Up=typeof Promise=="function"?Promise:void 0,Fp=typeof requestAnimationFrame=="function"?requestAnimationFrame:ru,Rg=typeof queueMicrotask=="function"?queueMicrotask:typeof Up<"u"?function(e){return Up.resolve(null).then(e).catch(Mg)}:ru;function Mg(e){setTimeout(function(){throw e})}function Rl(e){return e==="head"}function zp(e,t){var a=t,l=0;do{var n=a.nextSibling;if(e.removeChild(a),n&&n.nodeType===8)if(a=n.data,a==="/$"||a==="/&"){if(l===0){e.removeChild(n),ti(t);return}l--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")l++;else if(a==="html")_u(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,_u(a);for(var s=a.firstChild;s;){var o=s.nextSibling,f=s.nodeName;s[ui]||f==="SCRIPT"||f==="STYLE"||f==="LINK"&&s.rel.toLowerCase()==="stylesheet"||a.removeChild(s),s=o}}else a==="body"&&_u(e.ownerDocument.body);a=n}while(a);ti(t)}function Bp(e,t){var a=e;e=0;do{var l=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),l&&l.nodeType===8)if(a=l.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=l}while(a)}function Gp(e,t,a){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(t=e.getClientRects(),t.length===1)var l=1;else for(var n=l=0;n<t.length;n++){var s=t[n];0<s.width&&0<s.height&&l++}l===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function Ip(e,t){e=e.style,t=t.style;var a=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(a=t.display,e.display=a==null||typeof a=="boolean"?"":a,a=t.margin,a!=null?e.margin=a:(a=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Lg(e,t,a){return a=a.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function ou(e){var t=e.getBoundingClientRect(),a=getComputedStyle(e);return Lg(t,a,e)}function Ug(e){return e.documentElement.clientHeight}function Fg(e){this.addEventListener("load",e),this.addEventListener("error",e)}function zg(e,t,a,l,n,s,o,f,_){var j=t.nodeType===9?t:t.ownerDocument;try{var L=j.startViewTransition({update:function(){var N=j.defaultView,R=N.navigation&&N.navigation.transition,ae=j.fonts.status;l();var _e=[];if(ae==="loaded"&&(Ug(j),j.fonts.status==="loading"&&_e.push(j.fonts.ready)),ae=_e.length,e!==null)for(var Ue=e.suspenseyImages,A=0,v=0;v<Ue.length;v++){var D=Ue[v];if(!D.complete){var z=D.getBoundingClientRect();if(0<z.bottom&&0<z.right&&z.top<N.innerHeight&&z.left<N.innerWidth){if(A+=o_(D),A>Tr){_e.length=ae;break}D=new Promise(Fg.bind(D)),_e.push(D)}}}if(0<_e.length)return N=Promise.race([Promise.all(_e),new Promise(function(me){return setTimeout(me,500)})]).then(n,n),(R?Promise.allSettled([R.finished,N]):N).then(s,s);if(n(),R)return R.finished.then(s,s);s()},types:a});j.__reactViewTransition=L;var B=[];return L.ready.then(function(){for(var N=j.documentElement.getAnimations({subtree:!0}),R=0;R<N.length;R++){var ae=N[R],_e=ae.effect,Ue=_e.pseudoElement;if(Ue!=null&&Ue.startsWith("::view-transition")){B.push(ae),ae=_e.getKeyframes();for(var A=Ue=void 0,v=!0,D=0;D<ae.length;D++){var z=ae[D],me=z.width;if(Ue===void 0)Ue=me;else if(Ue!==me){v=!1;break}if(me=z.height,A===void 0)A=me;else if(A!==me){v=!1;break}delete z.width,delete z.height,z.transform==="none"&&delete z.transform}v&&Ue!==void 0&&A!==void 0&&(_e.setKeyframes(ae),v=getComputedStyle(_e.target,_e.pseudoElement),v.width!==Ue||v.height!==A)&&(v=ae[0],v.width=Ue,v.height=A,v=ae[ae.length-1],v.width=Ue,v.height=A,_e.setKeyframes(ae))}}o()},function(N){j.__reactViewTransition===L&&(j.__reactViewTransition=null);try{if(typeof N=="object"&&N!==null)switch(N.name){case"InvalidStateError":(N.message==="View transition was skipped because document visibility state is hidden."||N.message==="Skipping view transition because document visibility state has become hidden."||N.message==="Skipping view transition because viewport size changed."||N.message==="Transition was aborted because of invalid state")&&(N=null)}N!==null&&_(N)}finally{l(),n(),o()}}),L.finished.finally(function(){for(var N=0;N<B.length;N++)B[N].cancel();j.__reactViewTransition===L&&(j.__reactViewTransition=null),f()}),L}catch{return l(),n(),o(),null}}function dn(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}dn.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:re({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},dn.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,a=e.getAnimations({subtree:!0}),l=[],n=0;n<a.length;n++){var s=a[n].effect;s!==null&&s.target===e&&s.pseudoElement===t&&l.push(a[n])}return l},dn.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Vp(e){return{name:e,group:new dn("group",e),imagePair:new dn("image-pair",e),old:new dn("old",e),new:new dn("new",e)}}function pa(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}pa.prototype.addEventListener=function(e,t,a){var l=null,n=null;if(!(a!=null&&typeof a!="boolean"&&(l=a.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var s=this._eventListeners;if(Hp(s,e,t,a)===-1){var o=this,f=t;a!=null&&typeof a!="boolean"&&a.once===!0&&(f=function(_){o.removeEventListener(e,t,a),typeof t=="function"?t.call(this,_):t.handleEvent(_)}),l!==null&&(n=o.removeEventListener.bind(o,e,t,a),l.addEventListener("abort",n,{once:!0}),n=l.removeEventListener.bind(l,"abort",n)),l=Zn(a),s.push({type:e,listener:t,optionsOrUseCapture:a,attachedListener:f,cleanup:n}),g(this._fragmentFiber.child,!1,Bg,e,f,l)}this._eventListeners=s}};function Bg(e,t,a,l){return $(e).addEventListener(t,a,l),!1}pa.prototype.removeEventListener=function(e,t,a){var l=this._eventListeners;if(l!==null&&(t=Hp(l,e,t,a),t!==-1)){var n=l[t];a=n.attachedListener;var s=n.cleanup;n=Zn(n.optionsOrUseCapture),g(this._fragmentFiber.child,!1,Gg,e,a,n),l.splice(t,1),s!==null&&s()}};function Gg(e,t,a,l){return $(e).removeEventListener(t,a,l),!1}function Zn(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function qp(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Hp(e,t,a,l){if(e.length===0)return-1;l=qp(l);for(var n=0;n<e.length;n++){var s=e[n];if(s.type===t&&s.listener===a&&qp(s.optionsOrUseCapture)===l)return n}return-1}pa.prototype.dispatchEvent=function(e){var t=k(this._fragmentFiber);if(t===null)return!0;t=$(t);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var l=t.nodeType===9?t.createComment(""):document.createTextNode("");if(a)for(var n=0;n<a.length;n++){var s=a[n];l.addEventListener(s.type,s.attachedListener,Zn(s.optionsOrUseCapture))}if(t.appendChild(l),e=l.dispatchEvent(e),a)for(n=0;n<a.length;n++)s=a[n],l.removeEventListener(s.type,s.attachedListener,Zn(s.optionsOrUseCapture));return t.removeChild(l),e}return t.dispatchEvent(e)},pa.prototype.focus=function(e){g(this._fragmentFiber.child,!0,Pp,e,void 0,void 0)};function Pp(e,t){return e.tag===6?!1:(e=$(e),Jg(e,t))}pa.prototype.focusLast=function(e){var t=[];g(this._fragmentFiber.child,!0,cu,t,void 0,void 0);for(var a=t.length-1;0<=a&&!Pp(t[a],e);a--);};function cu(e,t){return t.push(e),!1}pa.prototype.blur=function(){var e=k(this._fragmentFiber);e!==null&&(e=$(e),e=$i(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,Ig,e,void 0,void 0))};function Ig(e,t){return e.tag===6?!1:(e=$(e),e===t||e.contains(t)?(t.blur(),!0):!1)}pa.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,Vg,e,void 0,void 0)};function Vg(e,t){return e.tag===6||(e=$(e),t.observe(e)),!1}pa.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),g(this._fragmentFiber.child,!1,qg,e,void 0,void 0);for(var a=t=0;a<ka.length;a++){var l=ka[a];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):ka[t++]=l}ka.length=t}};function qg(e,t){return e.tag===6||(e=$(e),t.unobserve(e)),!1}var ka=[],uu=!1;function Hg(e,t,a){ka.push({fragmentInstance:e,observer:t,instance:a}),uu||(uu=!0,Wg(function(){uu=!1;var l=ka;ka=[];for(var n=0;n<l.length;n++){var s=l[n];s.observer.unobserve(s.instance)}}))}pa.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,Pg,e,void 0,void 0),e};function Pg(e,t){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),t.push.apply(t,a.getClientRects())}else e=$(e),t.push.apply(t,e.getClientRects());return!1}pa.prototype.getRootNode=function(e){var t=k(this._fragmentFiber);return t===null?this:$(t).getRootNode(e)},pa.prototype.compareDocumentPosition=function(e){var t=k(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,cu,a,void 0,void 0);var l=$(t);if(a.length===0){if(a=l,X(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(a=t)}t=this._fragmentFiber;var n=l=a.compareDocumentPosition(e);return a===e?n=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=P(t)[1],a===null?n=Node.DOCUMENT_POSITION_PRECEDING:(e=$(a).compareDocumentPosition(e),n=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),n|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=$(a[0]),n=$(a[a.length-1]);var s=X(this._fragmentFiber)?t.parentElement:l;if(s==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=s.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,s=s.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),f=n.compareDocumentPosition(e),_=o&Node.DOCUMENT_POSITION_CONTAINED_BY||f&Node.DOCUMENT_POSITION_CONTAINED_BY;return f=l&&s&&o&Node.DOCUMENT_POSITION_FOLLOWING&&f&Node.DOCUMENT_POSITION_PRECEDING,t=l&&t===e||s&&n===e||_||f?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&t===e||!s&&n===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||$g(t,this._fragmentFiber,a[0],a[a.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function $g(e,t,a,l,n){var s=ql(n);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!s)e:{for(;s!==null;){if(s.tag===7&&(s===t||s.alternate===t)){a=!0;break e}s=s.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(s===null)return s=n.ownerDocument,n===s||n===s.documentElement||n===s.body;e:{for(s=t,t=k(t);s!==null;){if(!(s.tag!==5&&s.tag!==3&&s.tag!==27||s!==t&&s.alternate!==t)){s=!0;break e}s=s.return}s=!1}return s}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!s)&&!(t=s===a)&&(t=ge(a,s,ee),t===null?t=!1:(g(t,!0,W,s,a),s=O,O=null,t=s!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!s)&&!(t=s===l)&&(t=ge(l,s,ee),t===null?t=!1:(g(t,!0,ie,s,l),s=O,q=O=null,t=s!==null)),t):!1}function $p(e,t){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}pa.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(u(566));var t=[];g(this._fragmentFiber.child,!1,cu,t,void 0,void 0);var a=e!==!1;if(t.length===0){var l=P(this._fragmentFiber);if(l=a?l[1]||l[0]||k(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=$(l),$p(e,a);return}if(l=$(l),l.nodeType!==9){if(l.nodeType===11){a="host"in l?l.host:null,a!==null&&a.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=a?t.length-1:0;l!==(a?-1:t.length);){var n=t[l];n.tag===6?(n=$(n),$p(n,a)):$(n).scrollIntoView(e),l+=a?-1:1}};function Yg(e,t){return e=$(e),Yp(e,t),!1}function Yp(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Xp(e,t){var a=t._eventListeners;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l];e.addEventListener(n.type,n.attachedListener,Zn(n.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(s){for(var o=0,f=0;f<ka.length;f++){var _=ka[f];(_.fragmentInstance!==t||_.observer!==s||_.instance!==e)&&(ka[o++]=_)}ka.length=o,s.observe(e)}),Yp(e,t))}function Xg(e,t){var a=t._eventListeners;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l];e.removeEventListener(n.type,n.attachedListener,Zn(n.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(s){typeof s.rootMargin=="string"?Hg(t,s,e):s.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function du(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":du(a),_s(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Zg(e,t,a,l){for(;e.nodeType===1;){var n=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[ui])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(s=e.getAttribute("rel"),s==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(s!==n.rel||e.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||e.getAttribute("title")!==(n.title==null?null:n.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(s=e.getAttribute("src"),(s!==(n.src==null?null:n.src)||e.getAttribute("type")!==(n.type==null?null:n.type)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&s&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var s=n.name==null?null:""+n.name;if(n.type==="hidden"&&e.getAttribute("name")===s)return e}else return e;if(e=wa(e.nextSibling),e===null)break}return null}function Kg(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=wa(e.nextSibling),e===null))return null;return e}function Zp(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=wa(e.nextSibling),e===null))return null;return e}function fu(e){return e.data==="$?"||e.data==="$~"}function mu(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Qg(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var l=function(){t(),a.removeEventListener("DOMContentLoaded",l)};a.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function wa(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var pu=null;function Kp(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return wa(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function Qp(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function Jg(e,t){function a(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return l}function Wg(e){Fp(function(){Fp(function(t){return e(t)})})}function Jp(e,t,a){switch(t=$i(a),e){case"html":if(e=t.documentElement,!e)throw Error(u(452));return e;case"head":if(e=t.head,!e)throw Error(u(453));return e;case"body":if(e=t.body,!e)throw Error(u(454));return e;default:throw Error(u(451))}}function Wp(e,t,a){for(var l in a){var n=a[l];a.hasOwnProperty(l)&&n!=null&&it(e,t,l,null,jg,n)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ua&&(e.onclick=null),_s(e)}function _u(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);_s(e)}var Sa=new Map,e_=new Set;function Yi(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var ol=xe.d;xe.d={f:ex,r:tx,D:ax,C:lx,L:nx,m:ix,X:rx,S:sx,M:ox};function ex(){var e=ol.f(),t=xr();return e||t}function tx(e){var t=pn(e);t!==null&&t.tag===5&&t.type==="form"?am(t):ol.r(e)}var Kn=typeof document>"u"?null:document;function t_(e,t,a){var l=Kn;if(l&&typeof t=="string"&&t){var n=_a(t);n='link[rel="'+e+'"][href="'+n+'"]',typeof a=="string"&&(n+='[crossorigin="'+a+'"]'),e_.has(n)||(e_.add(n),e={rel:e,crossOrigin:a,href:t},l.querySelector(n)===null&&(t=l.createElement("link"),qt(t,"link",e),Mt(t),l.head.appendChild(t)))}}function ax(e){ol.D(e),t_("dns-prefetch",e,null)}function lx(e,t){ol.C(e,t),t_("preconnect",e,t)}function nx(e,t,a){ol.L(e,t,a);var l=Kn;if(l&&e&&t){var n='link[rel="preload"][as="'+_a(t)+'"]';t==="image"&&a&&a.imageSrcSet?(n+='[imagesrcset="'+_a(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(n+='[imagesizes="'+_a(a.imageSizes)+'"]')):n+='[href="'+_a(e)+'"]';var s=n;switch(t){case"style":s=Qn(e);break;case"script":s=Jn(e)}if(!(Sa.has(s)||(e=re({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Sa.set(s,e),l.querySelector(n)!==null||t==="style"&&l.querySelector(Xi(s))||t==="script"&&l.querySelector(Zi(s))))){var o=l.createElement("link");qt(o,"link",e),t==="style"&&(o[ps]=!0,o.onload=o.onerror=function(){md(o)}),Mt(o),l.head.appendChild(o)}}}function ix(e,t){ol.m(e,t);var a=Kn;if(a&&e){var l=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+_a(l)+'"][href="'+_a(e)+'"]',s=n;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=Jn(e)}if(!Sa.has(s)&&(e=re({rel:"modulepreload",href:e},t),Sa.set(s,e),a.querySelector(n)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Zi(s)))return}l=a.createElement("link"),qt(l,"link",e),Mt(l),a.head.appendChild(l)}}}function sx(e,t,a){ol.S(e,t,a);var l=Kn;if(l&&e){var n=_n(l).hoistableStyles,s=Qn(e);t=t||"default";var o=n.get(s);if(!o){var f={loading:0,preload:null};if(o=l.querySelector(Xi(s)))f.loading=5;else{e=re({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Sa.get(s))&&hu(e,a);var _=o=l.createElement("link");Mt(_),qt(_,"link",e),_._p=new Promise(function(j,L){_.onload=j,_.onerror=L}),_.addEventListener("load",function(){f.loading|=1}),_.addEventListener("error",function(){f.loading|=2}),f.loading|=4,Nr(o,t,l)}o={type:"stylesheet",instance:o,count:1,state:f},n.set(s,o)}}}function rx(e,t){ol.X(e,t);var a=Kn;if(a&&e){var l=_n(a).hoistableScripts,n=Jn(e),s=l.get(n);s||(s=a.querySelector(Zi(n)),s||(e=re({src:e,async:!0},t),(t=Sa.get(n))&&gu(e,t),s=a.createElement("script"),Mt(s),qt(s,"link",e),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},l.set(n,s))}}function ox(e,t){ol.M(e,t);var a=Kn;if(a&&e){var l=_n(a).hoistableScripts,n=Jn(e),s=l.get(n);s||(s=a.querySelector(Zi(n)),s||(e=re({src:e,async:!0,type:"module"},t),(t=Sa.get(n))&&gu(e,t),s=a.createElement("script"),Mt(s),qt(s,"link",e),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},l.set(n,s))}}function a_(e,t,a,l){var n=(n=st.current)?Yi(n):null;if(!n)throw Error(u(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Qn(a.href),t=_n(n).hoistableStyles,l=t.get(a),l||(l={type:"style",instance:null,count:0,state:null},t.set(a,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Qn(a.href);var s=_n(n).hoistableStyles,o=s.get(e);if(o||(n=n.ownerDocument||n,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(e,o),(s=n.querySelector(Xi(e)))?s._p||(o.instance=s,o.state.loading=5):(s=Sa.get(e),s||(s={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Sa.set(e,s)),cx(n,e,s,o.state))),t&&l===null)throw Error(u(528,""));return o}if(t&&l!==null)throw Error(u(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(a=Jn(a),t=_n(n).hoistableScripts,l=t.get(a),l||(l={type:"script",instance:null,count:0,state:null},t.set(a,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(u(444,e))}}function Qn(e){return'href="'+_a(e)+'"'}function Xi(e){return'link[rel="stylesheet"]['+e+"]"}function l_(e){return re({},e,{"data-precedence":e.precedence,precedence:null})}function cx(e,t,a,l){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[ps]!==!0){l.loading=1;return}}else t=e.createElement("link"),t[ps]=!0,t.onload=t.onerror=md.bind(null,t),qt(t,"link",a),Mt(t),e.head.appendChild(t);l.preload=t,t.addEventListener("load",function(){return l.loading|=1}),t.addEventListener("error",function(){return l.loading|=2})}function Jn(e){return'[src="'+_a(e)+'"]'}function Zi(e){return"script[async]"+e}function n_(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var l=e.querySelector('style[data-href~="'+_a(a.href)+'"]');if(l)return t.instance=l,Mt(l),l;var n=re({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),Mt(l),qt(l,"style",n),Nr(l,a.precedence,e),t.instance=l;case"stylesheet":n=Qn(a.href);var s=e.querySelector(Xi(n));if(s)return t.state.loading|=4,t.instance=s,Mt(s),s;l=l_(a),(n=Sa.get(n))&&hu(l,n),s=(e.ownerDocument||e).createElement("link"),Mt(s);var o=s;return o._p=new Promise(function(f,_){o.onload=f,o.onerror=_}),qt(s,"link",l),t.state.loading|=4,Nr(s,a.precedence,e),t.instance=s;case"script":return s=Jn(a.src),(n=e.querySelector(Zi(s)))?(t.instance=n,Mt(n),n):(l=a,(n=Sa.get(s))&&(l=re({},a),gu(l,n)),e=e.ownerDocument||e,n=e.createElement("script"),Mt(n),qt(n,"link",l),e.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(u(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(l=t.instance,t.state.loading|=4,Nr(l,a.precedence,e));return t.instance}function Nr(e,t,a){for(var l=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=l.length?l[l.length-1]:null,s=n,o=0;o<l.length;o++){var f=l[o];if(f.dataset.precedence===t)s=f;else if(s!==n)break}s?s.parentNode.insertBefore(e,s.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function hu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function gu(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Ar=null;function i_(e,t,a){if(Ar===null){var l=new Map,n=Ar=new Map;n.set(a,l)}else n=Ar,l=n.get(a),l||(l=new Map,n.set(a,l));if(l.has(e))return l;for(l.set(e,null),a=a.getElementsByTagName(e),n=0;n<a.length;n++){var s=a[n];if(!(s[ui]||s[zt]||e==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var o=s.getAttribute(t)||"";o=e+o;var f=l.get(o);f?f.push(s):l.set(o,[s])}}return l}function xu(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function ux(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function s_(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function r_(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function o_(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function c_(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=o_(t),e.suspenseyImages.push(t)),e=mx.bind(e),t.decode().then(e,e))}function dx(e,t,a,l){if(a.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var n=Qn(l.href),s=t.querySelector(Xi(n));if(s){t=s._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Ki.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=s,Mt(s);return}s=t.ownerDocument||t,l=l_(l),(n=Sa.get(n))&&hu(l,n),s=s.createElement("link"),Mt(s);var o=s;o._p=new Promise(function(f,_){o.onload=f,o.onerror=_}),qt(s,"link",l),a.instance=s}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Ki.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var Tr=0;function fx(e,t){return e.stylesheets&&e.count===0&&Cr(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var l=setTimeout(function(){if(e.stylesheets&&Cr(e,e.stylesheets),e.unsuspend){var s=e.unsuspend;e.unsuspend=null,s()}},6e4+t);0<e.imgBytes&&Tr===0&&(Tr=62500*Dg());var n=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Cr(e,e.stylesheets),e.unsuspend)){var s=e.unsuspend;e.unsuspend=null,s()}},(e.imgBytes>Tr?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(n)}}:null}function u_(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Cr(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Ki(){this.count--,u_(this)}function mx(){this.imgCount--,u_(this)}var jr=null;function Cr(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,jr=new Map,t.forEach(px,e),jr=null,Ki.call(e))}function px(e,t){if(!(t.state.loading&4)){var a=jr.get(e);if(a)var l=a.get(null);else{a=new Map,jr.set(e,a);for(var n=e.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<n.length;s++){var o=n[s];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(a.set(o.dataset.precedence,o),l=o)}l&&a.set(null,l)}n=t.instance,o=n.getAttribute("data-precedence"),s=a.get(o)||l,s===l&&a.set(null,n),a.set(o,n),this.count++,l=Ki.bind(this),n.addEventListener("load",l),n.addEventListener("error",l),s?s.parentNode.insertBefore(n,s.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(n,e.firstChild)),t.state.loading|=4}}var Wn={$$typeof:Ee,Provider:null,Consumer:null,_currentValue:tt,_currentValue2:tt,_threadCount:0};function _x(e,t,a,l,n,s,o,f,_){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Qr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Qr(0),this.hiddenUpdates=Qr(null),this.identifierPrefix=l,this.onUncaughtError=n,this.onCaughtError=s,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=_,this.transitionTypes=null,this.incompleteTransitions=new Map}function d_(e,t,a,l,n,s,o,f,_,j,L,B){return e=new _x(e,t,a,o,_,j,L,B,f),t=1,s===!0&&(t|=24),s=ea(3,null,null,t),e.current=s,s.stateNode=e,t=Ro(),t.refCount++,e.pooledCache=t,t.refCount++,s.memoizedState={element:l,isDehydrated:a,cache:t},Fo(s),e}function f_(e){return e?(e=Nn,e):Nn}function m_(e,t,a,l,n,s){n=f_(n),l.context===null?l.context=n:l.pendingContext=n,l=vl(t),l.payload={element:a},s=s===void 0?null:s,s!==null&&(l.callback=s),a=wl(e,l,t),a!==null&&(na(a,e,t),Ti(a,e,t))}function p_(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function bu(e,t){p_(e,t),(e=e.alternate)&&p_(e,t)}function __(e){if(e.tag===13||e.tag===31){var t=Yl(e,67108864);t!==null&&na(t,e,67108864),bu(e,67108864)}}function h_(e){if(e.tag===13||e.tag===31){var t=ma();t=Jr(t);var a=Yl(e,t);a!==null&&na(a,e,t),bu(e,t)}}var ei=!0;function hx(e,t,a,l){var n=se.T;se.T=null;var s=xe.p;try{xe.p=2,yu(e,t,a,l)}finally{xe.p=s,se.T=n}}function gx(e,t,a,l){var n=se.T;se.T=null;var s=xe.p;try{xe.p=8,yu(e,t,a,l)}finally{xe.p=s,se.T=n}}function yu(e,t,a,l){if(ei){var n=vu(l);if(n===null)tu(e,t,l,Dr,a),x_(e,l);else if(bx(n,e,t,a,l))l.stopPropagation();else if(x_(e,l),t&4&&-1<xx.indexOf(e)){for(;n!==null;){var s=pn(n);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var o=Vl(s.pendingLanes);if(o!==0){var f=s;for(f.pendingLanes|=2,f.entangledLanes|=2;o;){var _=1<<31-sa(o);f.entanglements[1]|=_,o&=~_}$a(s),(Je&6)===0&&(_r=Et()+500,qi(0))}}break;case 31:case 13:f=Yl(s,2),f!==null&&na(f,s,2),xr(),bu(s,2)}if(s=vu(l),s===null&&tu(e,t,l,Dr,a),s===n)break;n=s}n!==null&&l.stopPropagation()}else tu(e,t,l,null,a)}}function vu(e){return e=io(e),wu(e)}var Dr=null;function wu(e){if(Dr=null,e=ql(e),e!==null){var t=p(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=S(t),e!==null)return e;e=null}else if(a===31){if(e=T(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Dr=e,null}function g_(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(fl()){case Na:return 2;case C:return 8;case b:case F:return 32;case pe:return 268435456;default:return 32}default:return 32}}var Su=!1,Ml=null,Ll=null,Ul=null,Qi=new Map,Ji=new Map,Fl=[],xx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function x_(e,t){switch(e){case"focusin":case"focusout":Ml=null;break;case"dragenter":case"dragleave":Ll=null;break;case"mouseover":case"mouseout":Ul=null;break;case"pointerover":case"pointerout":Qi.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ji.delete(t.pointerId)}}function Wi(e,t,a,l,n,s){return e===null||e.nativeEvent!==s?(e={blockedOn:t,domEventName:a,eventSystemFlags:l,nativeEvent:s,targetContainers:[n]},t!==null&&(t=pn(t),t!==null&&__(t)),e):(e.eventSystemFlags|=l,t=e.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),e)}function bx(e,t,a,l,n){switch(t){case"focusin":return Ml=Wi(Ml,e,t,a,l,n),!0;case"dragenter":return Ll=Wi(Ll,e,t,a,l,n),!0;case"mouseover":return Ul=Wi(Ul,e,t,a,l,n),!0;case"pointerover":var s=n.pointerId;return Qi.set(s,Wi(Qi.get(s)||null,e,t,a,l,n)),!0;case"gotpointercapture":return s=n.pointerId,Ji.set(s,Wi(Ji.get(s)||null,e,t,a,l,n)),!0}return!1}function b_(e){var t=ql(e.target);if(t!==null){var a=p(t);if(a!==null){if(t=a.tag,t===13){if(t=S(a),t!==null){e.blockedOn=t,ud(e.priority,function(){h_(a)});return}}else if(t===31){if(t=T(a),t!==null){e.blockedOn=t,ud(e.priority,function(){h_(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function kr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=vu(e.nativeEvent);if(a===null){a=e.nativeEvent;var l=new a.constructor(a.type,a);no=l,a.target.dispatchEvent(l),no=null}else return t=pn(a),t!==null&&__(t),e.blockedOn=a,!1;t.shift()}return!0}function y_(e,t,a){kr(e)&&a.delete(t)}function yx(){Su=!1,Ml!==null&&kr(Ml)&&(Ml=null),Ll!==null&&kr(Ll)&&(Ll=null),Ul!==null&&kr(Ul)&&(Ul=null),Qi.forEach(y_),Ji.forEach(y_)}function Or(e,t){e.blockedOn===t&&(e.blockedOn=null,Su||(Su=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,yx)))}var Rr=null;function v_(e){Rr!==e&&(Rr=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Rr===e&&(Rr=null);for(var t=0;t<e.length;t+=3){var a=e[t],l=e[t+1],n=e[t+2];if(typeof l!="function"){if(wu(l||a)===null)continue;break}var s=pn(a);s!==null&&(e.splice(t,3),t-=3,nc(s,{pending:!0,data:n,method:a.method,action:l},l,n))}}))}function ti(e){function t(_){return Or(_,e)}Ml!==null&&Or(Ml,e),Ll!==null&&Or(Ll,e),Ul!==null&&Or(Ul,e),Qi.forEach(t),Ji.forEach(t);for(var a=0;a<Fl.length;a++){var l=Fl[a];l.blockedOn===e&&(l.blockedOn=null)}for(;0<Fl.length&&(a=Fl[0],a.blockedOn===null);)b_(a),a.blockedOn===null&&Fl.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(l=0;l<a.length;l+=3){var n=a[l],s=a[l+1],o=n[Wt]||null;if(typeof s=="function")o||v_(a);else if(o){var f=null;if(s&&s.hasAttribute("formAction")){if(n=s,o=s[Wt]||null)f=o.formAction;else if(wu(n)!==null)continue}else f=o.action;typeof f=="function"?a[l+1]=f:(a.splice(l,3),l-=3),v_(a)}}}function w_(){function e(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(o){return n=o})},focusReset:"manual",scroll:"manual"})}function t(){n!==null&&(n(),n=null),l||setTimeout(a,20)}function a(){if(!l&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,n=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),n!==null&&(n(),n=null)}}}function Eu(e){this._internalRoot=e}Mr.prototype.render=Eu.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(u(409));var a=t.current,l=ma();m_(a,l,e,t,null,null)},Mr.prototype.unmount=Eu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;m_(e.current,2,null,e,null,null),xr(),t[mn]=null}};function Mr(e){this._internalRoot=e}Mr.prototype.unstable_scheduleHydration=function(e){if(e){var t=cd();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Fl.length&&t!==0&&t<Fl[a].priority;a++);Fl.splice(a,0,e),a===0&&b_(e)}};var S_=c.version;if(S_!=="19.3.1")throw Error(u(527,S_,"19.3.1"));xe.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=w(t),e=e!==null?h(e):null,e=e===null?null:e.stateNode,e};var vx={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:se,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Lr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Lr.isDisabled&&Lr.supportsFiber)try{Ot=Lr.inject(vx),Nt=Lr}catch{}}return ts.createRoot=function(e,t){if(!m(e))throw Error(u(299));var a=!1,l="",n=fm,s=mm,o=pm;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=d_(e,1,!1,null,null,a,l,null,n,s,o,w_),e[mn]=t.current,eu(e),new Eu(t)},ts.hydrateRoot=function(e,t,a){if(!m(e))throw Error(u(299));var l=!1,n="",s=fm,o=mm,f=pm,_=null;return a!=null&&(a.unstable_strictMode===!0&&(l=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(s=a.onUncaughtError),a.onCaughtError!==void 0&&(o=a.onCaughtError),a.onRecoverableError!==void 0&&(f=a.onRecoverableError),a.formState!==void 0&&(_=a.formState)),t=d_(e,1,!0,t,a??null,l,n,_,s,o,f,w_),t.context=f_(null),a=t.current,l=ma(),l=Jr(l),n=vl(l),n.callback=null,wl(a,n,l),a=l,t.current.lanes=a,ci(t,a),$a(t),e[mn]=t.current,eu(e),new Mr(t)},ts.version="19.3.1",ts}var M_;function Rx(){if(M_)return Tu.exports;M_=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(c){console.error(c)}}return r(),Tu.exports=Ox(),Tu.exports}var Mx=Rx();const Lx=lh(Mx);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ux=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),ih=(...r)=>r.filter((c,d,u)=>!!c&&c.trim()!==""&&u.indexOf(c)===d).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Fx={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zx=U.forwardRef(({color:r="currentColor",size:c=24,strokeWidth:d=2,absoluteStrokeWidth:u,className:m="",children:p,iconNode:S,...T},M)=>U.createElement("svg",{ref:M,...Fx,width:c,height:c,stroke:r,strokeWidth:u?Number(d)*24/Number(c):d,className:ih("lucide",m),...T},[...S.map(([w,h])=>U.createElement(w,h)),...Array.isArray(p)?p:[p]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const je=(r,c)=>{const d=U.forwardRef(({className:u,...m},p)=>U.createElement(zx,{ref:p,iconNode:c,className:ih(`lucide-${Ux(r)}`,u),...m}));return d.displayName=`${r}`,d};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bx=je("ArrowDown",[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gx=je("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ix=je("ArrowUp",[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vx=je("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oa=je("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ra=je("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qx=je("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gl=je("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hx=je("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L_=je("Clapperboard",[["path",{d:"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z",key:"1tn4o7"}],["path",{d:"m6.2 5.3 3.1 3.9",key:"iuk76l"}],["path",{d:"m12.4 3.4 3.1 4",key:"6hsd6n"}],["path",{d:"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",key:"ltgou9"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Px=je("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sh=je("CloudUpload",[["path",{d:"M12 13v8",key:"1l5pq0"}],["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",key:"1pljnt"}],["path",{d:"m8 17 4-4 4 4",key:"1quai1"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $x=je("Cloud",[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z",key:"p7xjir"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qu=je("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rs=je("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yx=je("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dl=je("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xx=je("EllipsisVertical",[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"12",cy:"5",r:"1",key:"gxeob9"}],["circle",{cx:"12",cy:"19",r:"1",key:"lyex9k"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rh=je("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zx=je("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kx=je("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U_=je("FastForward",[["polygon",{points:"13 19 22 12 13 5 13 19",key:"587y9g"}],["polygon",{points:"2 19 11 12 2 5 2 19",key:"3pweh0"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iu=je("FileJson",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1",key:"1oajmo"}],["path",{d:"M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1",key:"mpwhp6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ju=je("Film",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M3 7.5h4",key:"zfgn84"}],["path",{d:"M3 12h18",key:"1i2n21"}],["path",{d:"M3 16.5h4",key:"1230mu"}],["path",{d:"M17 3v18",key:"in4fa5"}],["path",{d:"M17 7.5h4",key:"myr1c1"}],["path",{d:"M17 16.5h4",key:"go4c1d"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ns=je("FolderOpen",[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ai=je("ImagePlus",[["path",{d:"M16 5h6",key:"1vod17"}],["path",{d:"M19 2v6",key:"4bpg5p"}],["path",{d:"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5",key:"1ue2ih"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vu=je("Link2",[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ia=je("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qx=je("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jx=je("Music",[["path",{d:"M9 18V5l12-2v13",key:"1jmyc2"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oh=je("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F_=je("PlugZap",[["path",{d:"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z",key:"goz73y"}],["path",{d:"m2 22 3-3",key:"19mgm9"}],["path",{d:"M7.5 13.5 10 11",key:"7xgeeb"}],["path",{d:"M10.5 16.5 13 14",key:"10btkg"}],["path",{d:"m18 3-4 4h6l-4 4",key:"16psg9"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wu=je("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Il=je("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wx=je("Rocket",[["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",key:"m3kijz"}],["path",{d:"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",key:"1fmvmk"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",key:"1f8sc4"}],["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eb=je("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z_=je("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ch=je("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tb=je("Smartphone",[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fn=je("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ab=je("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const li=je("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vr=je("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const is=je("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=je("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nb=je("VolumeX",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ul=je("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=je("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]);async function De(r,c={}){const d=await fetch(r,{...c,headers:{"Content-Type":"application/json",...c.headers||{}}}),u=await d.json().catch(()=>({}));if(!d.ok)throw new Error((u==null?void 0:u.error)||`HTTP ${d.status}`);return u}function ku(r){if(!r)return{};const c={};return r.apiKey.trim()&&(c["x-provider-api-key"]=r.apiKey.trim()),r.accessKey.trim()&&(c["x-kling-access-key"]=r.accessKey.trim()),r.secretKey.trim()&&(c["x-kling-secret-key"]=r.secretKey.trim()),c}const qr={bootstrap:()=>De("/api/studio/bootstrap"),resetDemo:()=>De("/api/studio/reset-demo",{method:"POST"}),createProject:r=>De("/api/projects",{method:"POST",body:JSON.stringify(r)}),updateProject:(r,c)=>De(`/api/projects/${r}?_method=PATCH`,{method:"POST",body:JSON.stringify(c)}),deleteProject:r=>De(`/api/projects/${r}?_method=DELETE`,{method:"POST"}),createEpisode:r=>De("/api/episodes",{method:"POST",body:JSON.stringify(r)}),updateEpisode:(r,c)=>De(`/api/episodes/${r}?_method=PATCH`,{method:"POST",body:JSON.stringify(c)}),deleteEpisode:r=>De(`/api/episodes/${r}?_method=DELETE`,{method:"POST"}),scaffoldEpisodeSequences:r=>De(`/api/episodes/${r}/scaffold-sequences`,{method:"POST"}),createStyle:r=>De("/api/styles",{method:"POST",body:JSON.stringify(r)}),updateStyle:(r,c)=>De(`/api/styles/${r}?_method=PATCH`,{method:"POST",body:JSON.stringify(c)}),deleteStyle:r=>De(`/api/styles/${r}?_method=DELETE`,{method:"POST"}),createAsset:r=>De("/api/assets",{method:"POST",body:JSON.stringify(r)}),updateAsset:(r,c)=>De(`/api/assets/${r}?_method=PATCH`,{method:"POST",body:JSON.stringify(c)}),deleteAsset:r=>De(`/api/assets/${r}?_method=DELETE`,{method:"POST"}),createSequence:r=>De("/api/sequences",{method:"POST",body:JSON.stringify(r)}),updateSequence:(r,c)=>De(`/api/sequences/${r}?_method=PATCH`,{method:"POST",body:JSON.stringify(c)}),deleteSequence:r=>De(`/api/sequences/${r}?_method=DELETE`,{method:"POST"}),updateProviderConfig:r=>De("/api/provider-config?_method=PATCH",{method:"POST",body:JSON.stringify(r)}),createKlingAccount:r=>De("/api/kling-accounts",{method:"POST",body:JSON.stringify(r)}),updateKlingAccount:(r,c)=>De(`/api/kling-accounts/${r}?_method=PATCH`,{method:"POST",body:JSON.stringify(c)}),deleteKlingAccount:r=>De(`/api/kling-accounts/${r}?_method=DELETE`,{method:"POST"}),activateKlingAccount:r=>De(`/api/kling-accounts/${r}/activate`,{method:"POST"}),dispatchKling:(r,c)=>De("/api/kling/dispatch",{method:"POST",headers:ku(c),body:JSON.stringify(r)}),promoteDraftTo1080p:(r,c)=>De("/api/kling/draft-to-video",{method:"POST",headers:ku(c),body:JSON.stringify(r)}),pollJob:(r,c,d)=>De(`/api/kling/poll/${r}`,{method:"POST",headers:ku(c),body:JSON.stringify(d?{accountId:d}:{})}),addNote:(r,c)=>De(`/api/render-jobs/${r}/notes`,{method:"POST",body:JSON.stringify(c)}),updateNote:(r,c,d)=>De(`/api/render-jobs/${r}/notes/${c}?_method=PATCH`,{method:"POST",body:JSON.stringify(d)}),deleteNote:(r,c)=>De(`/api/render-jobs/${r}/notes/${c}?_method=DELETE`,{method:"POST"}),getUpscaleOverview:(r=!0)=>De(`/api/upscale/overview?live=${r?"1":"0"}`),updateUpscaleConfig:r=>De("/api/upscale/config?_method=PATCH",{method:"POST",body:JSON.stringify(r)}),uploadVideoForUpscale:async(r,c)=>{const d=new URLSearchParams;c.filename&&d.set("filename",c.filename),c.projectId&&d.set("projectId",c.projectId),c.sequenceId&&d.set("sequenceId",c.sequenceId),c.sourceRenderJobId&&d.set("sourceRenderJobId",c.sourceRenderJobId),c.modelName&&d.set("modelName",c.modelName),c.targetShortSide&&d.set("targetShortSide",String(c.targetShortSide));const u=await fetch(`/api/upscale/upload-video?${d.toString()}`,{method:"POST",headers:{"Content-Type":"application/octet-stream"},body:r}),m=await u.json().catch(()=>({}));if(!u.ok)throw new Error((m==null?void 0:m.error)||`HTTP ${u.status}`);return m},upscaleFromRenderJob:r=>De("/api/upscale/from-render-job",{method:"POST",body:JSON.stringify(r)}),installWorkerNotebook:()=>De("/api/upscale/install-worker-notebook",{method:"POST"}),deleteUpscaleJob:r=>De(`/api/upscale/jobs/${r}?_method=DELETE`,{method:"POST"}),updateCloudGpuConfig:r=>De("/api/cloud-gpu/config?_method=PATCH",{method:"POST",body:JSON.stringify(r)}),dispatchCloudGpu:(r,c)=>De("/api/cloud-gpu/dispatch",{method:"POST",headers:c!=null&&c.trim()?{"x-cloud-gpu-api-key":c.trim()}:void 0,body:JSON.stringify(r)}),updateCloudGpuJob:(r,c)=>De(`/api/cloud-gpu/jobs/${r}?_method=PATCH`,{method:"POST",body:JSON.stringify(c)}),getNeonBridgeStatus:()=>De("/api/neon/bridge/status"),sendNeonBridgeTask:r=>De("/api/neon/bridge/send",{method:"POST",body:JSON.stringify(r)}),getNeonGeminiStatus:()=>De("/api/neon/gemini/status"),listNeonGeminiModels:r=>De("/api/neon/models",{method:"GET",headers:r!=null&&r.trim()?{"x-gemini-api-key":r.trim()}:void 0}),chatWithGeminiNeon:(r,c)=>De("/api/neon/chat",{method:"POST",headers:c!=null&&c.trim()?{"x-gemini-api-key":c.trim()}:void 0,body:JSON.stringify(r)}),getDriveSyncStatus:()=>De("/api/drive/sync-status"),updateDriveSyncConfig:r=>De("/api/drive/sync-config?_method=PATCH",{method:"POST",body:JSON.stringify(r)}),syncEpisodesFromDrive:r=>De("/api/drive/sync-episodes",{method:"POST",body:JSON.stringify(r||{})}),importEpisodeJson:(r,c)=>De("/api/drive/import-json",{method:"POST",body:JSON.stringify({payload:r,fileName:c||"manual_import.json"})}),syncStageToNeonBridge:r=>De("/api/neon/bridge/sync-stage",{method:"POST",body:JSON.stringify(r)})},Ea="4.5.0",Ou="20261225-201453",sb=["#thaianimation","#catstory","#animation","#cats","#catlover","#emotionalstory","#shortfilm","#anime"],B_={comfyui_cinema_ensemble:{id:"comfyui_cinema_ensemble",name:"ComfyUI Cinema Ensemble (5-Stage Film Stack)",shortName:"ComfyUI Cinema",tagline:"แบ่งงาน 5 ขั้น: Lineart Lock + MiniMax H3/LTX-2.5/AniSora + V2V Polish + 4-Stem Audio + QC Retake (96% vs Kling 4.5)",maxClipSec:20,nativeAudio:!0,supportsRetake:!0,maxRefImages:9,maxRefAudio:3,recommendedGpu:"l40s_48gb",avgRenderSecPer15s:125,licenseNote:"Open-Weights Stack (จ่ายเฉพาะค่าเช่า GPU รายวินาที)"},ltx_2_5:{id:"ltx_2_5",name:"LTX-2.5 (Lightricks 22B)",shortName:"LTX-2.5",tagline:"สูงสุด 20 วิ/ท่อน + Retake แก้เฉพาะช่วง + เสียงพร้อมภาพ",maxClipSec:20,nativeAudio:!0,supportsRetake:!0,maxRefImages:4,maxRefAudio:1,recommendedGpu:"l40s_48gb",avgRenderSecPer15s:90,licenseNote:"Commercial free < $10M/yr"},minimax_h3:{id:"minimax_h3",name:"MiniMax H3 (33.1B Omni)",shortName:"MiniMax H3",tagline:"ใกล้เคียง Seedance 2.6 ที่สุด • Omni-Ref 9 รูป + เสียง 32kHz",maxClipSec:15,nativeAudio:!0,supportsRetake:!1,maxRefImages:9,maxRefAudio:3,recommendedGpu:"h100_80gb",avgRenderSecPer15s:155,licenseNote:"Community License (TH OK)"},wan_2_2_anisora:{id:"wan_2_2_anisora",name:"Wan 2.2 MoE + AniSora v3.2 + Lightx2v V2",shortName:"Wan 2.2 AniSora",tagline:"ลายเส้นอนิเมะ 2D แท้ • เร็วขึ้น 4× (8–12 steps) • Apache 2.0",maxClipSec:10,nativeAudio:!1,supportsRetake:!1,maxRefImages:2,maxRefAudio:0,recommendedGpu:"a5000_24gb",avgRenderSecPer15s:78,licenseNote:"Apache 2.0 100% Free"}};function uh(r,c,d){const u=d.engineId||"comfyui_cinema_ensemble",m=(r==null?void 0:r.targetDurationSec)||(c==null?void 0:c.durationSec)||90,p=u==="wan_2_2_anisora"?10:u==="minimax_h3"?15:20,S=Math.min(p,d.clipLengthSec||p),T=`${(r==null?void 0:r.code)||"EP"} Guardian Cats 9:16 24fps anime masterpiece`;if(u==="comfyui_cinema_ensemble"){const h={_meta:{generator:"AniDirector OS v3 — ComfyUI Cinema Ensemble (5-Stage Theatrical Film DAG)",engine:"comfyui_cinema_ensemble",targetParityVsKling45:"96%",targetParityVsSeedance26:"94%",episode:(r==null?void 0:r.code)||(c==null?void 0:c.episodeCode)||"EP",totalDurationSec:m,clipLengthSec:S,aspectRatio:"9:16",fps:24,nodesCount:12},"1_StyleBibleKeyframeForge":{class_type:d.enableComfyLineartPass!==!1?"ControlNetAnimeLineartIPAdapter":"LoadImage",inputs:{primary_anchor:"SB_01_first_frame_9x16.png",controlnet_model:"controlnet-anime-lineart-v2",ip_adapter_model:"ip-adapter-plus-face-anime",style_strength:.88,safe_zone_bottom20_darken:!0}},"2_OmniRefCharacterLock":{class_type:"MiniMaxH3OmniRefLoader",inputs:{max_images:9,max_audio_clips:3,character_turnaround:"guardian_cat_dna_turnaround.png",location_ref:"cozy_twilight_room_ref.png",style_ref:"shinkai_ufotable_ghibli_4pillar.png"}},"3_SmartBeatRouter":{class_type:"AniDirectorSmartBeatRouter",inputs:{hero_emotional_engine:"minimax-h3-33.1b-omni",camera_sweep_engine:"ltx-2.5-22b-av",sakuga_combat_engine:"wan2.2-moe-anisora-v3.2-lightx2v-v2",duration_sec:S,fps:24,prompt:T,keyframe:["1_StyleBibleKeyframeForge",0],omni_refs:["2_OmniRefCharacterLock",0]}},"4_LineartV2VStylizer":{class_type:d.enableComfyLineartPass!==!1?"ComfyV2VLineartPolishNode":"BypassNode",inputs:{denoise:.24,controlnet_lineart_weight:.72,lora_stack:"shinkai_lighting_0.45+ufotable_vfx_0.35",source_video:["3_SmartBeatRouter",0]}},"5_LTX2RetakeGate":{class_type:d.enableAutoQcRetake!==!1?"LTX2RetakeSegmentNode":"BypassNode",inputs:{auto_trigger_on_qc_fail:!0,window_start_sec:15,window_end_sec:20,revision_prompt:"Override from Step 5 ClipPreviewEditor or Auto QC Gate",source_video:["4_LineartV2VStylizer",0]}},"6_DualAnchorRifeColorMaster":{class_type:"DualAnchorRifeLABColorMaster",inputs:{auto_chain_enabled:d.enableAutoChaining!==!1,anchor_weight_sb01:.35,anchor_weight_prev_last_frame:.65,overlap_crossfade_frames:4,rife_model:d.enableRife24fpsLock!==!1?"rife-4.25-lite":"bypass",target_fps:24,lab_histogram_match:!0,shinkai_halation_bloom:.18,source_video:["5_LTX2RetakeGate",0]}},"7_AudioFoley":{class_type:d.enableFoleyAudio!==!1?"HunyuanVideoFoleyNode":"BypassNode",inputs:{model:"hunyuanvideo-foley-v1",sample_rate:44100,strategic_silence_start_sec:d.enableStrategicSilence!==!1?2:-1,strategic_silence_dur_sec:d.enableStrategicSilence!==!1?1.4:0,ducking_db:-48,video_ref:["6_DualAnchorRifeColorMaster",0]}},"8_UpscaleAndMaster":{class_type:d.enableRealEsrgan1080p!==!1?"RealESRGANAnimeVideoV3":"BypassNode",inputs:{target_width:1080,target_height:1908,fps:24,video_codec:"h264_high",video_bitrate_mbps:11.4,audio_codec:"aac_stereo_44100hz",tile:0,half_precision:!0,source_video:["6_DualAnchorRifeColorMaster",0]}},"9_MusicBgm":{class_type:d.enableAceStepBgm!==!1?"ACEStep15OrchestralNode":"BypassNode",inputs:{model:"ace-step-1.5-xl",prompt:(r==null?void 0:r.musicPlan)||"Evan Call style emotional orchestral anime score with solo piano ending",duration_sec:m,target_lufs:-14,beat_sync_to_shots:!0}},"10_Audio4ActMasterBus":{class_type:"FourStemDynamicAudioMasterBus",inputs:{stems:["native_bed","hunyuan_foley","ace_step_15_bgm","ambient_purr"],act1_lufs:-22,silence_dip_window:"2.0-3.4s",silence_dip_db:-48,climax_boost_db:18,dynamic_range_target_db:34,foley:["7_AudioFoley",0],bgm:["9_MusicBgm",0]}},"11_SafeZonePoetryScrim":{class_type:"Bottom20GradientPoetryScrim",inputs:{region_bottom_pct:20,max_luma_target:96,softness:.65,video:["8_UpscaleAndMaster",0],audio:["10_Audio4ActMasterBus",0]}},"12_AutoQCGate":{class_type:d.enableAutoQcRetake!==!1?"PyAVCinemaQCGateNode":"BypassNode",inputs:{require_width:1080,require_height:1908,require_fps:24,max_bottom20_luma:110,max_seam_delta_e:6,min_audio_dynamic_range_db:28,max_early_dip_rms:.012,source_master:["11_SafeZonePoetryScrim",0]}}};return JSON.stringify(h,null,2)}const M={"6_AudioFoley":{class_type:d.enableFoleyAudio!==!1?"HunyuanVideoFoleyNode":"BypassNode",inputs:{model:"hunyuanvideo-foley-v1",sample_rate:44100,strategic_silence_start_sec:d.enableStrategicSilence!==!1?2:-1,strategic_silence_dur_sec:d.enableStrategicSilence!==!1?1.4:0,ducking_db:-48}},"7_MusicBgm":{class_type:d.enableAceStepBgm!==!1?"ACEStep15OrchestralNode":"BypassNode",inputs:{model:"ace-step-1.5-xl",prompt:(r==null?void 0:r.musicPlan)||"Evan Call style emotional orchestral anime score with solo piano ending",duration_sec:m,target_lufs:-14}},"8_UpscaleAndMaster":{class_type:d.enableRealEsrgan1080p!==!1?"RealESRGANAnimeVideoV3":"BypassNode",inputs:{target_width:1080,target_height:1908,fps:24,video_codec:"h264_high",video_bitrate_mbps:11,audio_codec:"aac_stereo_44100hz",tile:0,half_precision:!0}}};let w;return u==="minimax_h3"?w={_meta:{generator:"AniDirector OS v3 — Living Nexus (MiniMax H3 Omni)",engine:"minimax_h3",episode:(r==null?void 0:r.code)||(c==null?void 0:c.episodeCode)||"EP",totalDurationSec:m,clipLengthSec:S,aspectRatio:"9:16",fps:24,referenceMode:"omni_ref_9img_3audio"},"1_OmniRefLoader":{class_type:"MiniMaxH3OmniRefLoader",inputs:{max_images:9,max_audio_clips:3,primary_anchor:"SB_01_first_frame_9x16.png",character_sheet:"guardian_cat_dna_turnaround.png",style_ref:"shinkai_ghibli_4pillar_ref.png"}},"2_PromptEncoder":{class_type:"Qwen3VLTextEncode",inputs:{text:T}},"3_VideoEngine":{class_type:"MiniMaxH3FL2VASampler",inputs:{model:"minimax-h3-33.1b-omni",duration_sec:S,native_short_side:768,aspect_ratio:"9:16",fps:24,audio_sample_rate:32e3,seed:42026,omni_refs:["1_OmniRefLoader",0],prompt:["2_PromptEncoder",0]}},"4_ContinuityChain":{class_type:"DualAnchorLABColorMatcher",inputs:{enabled:d.enableAutoChaining!==!1,overlap_crossfade_frames:4,anchor_weight_sb01:.35,anchor_weight_prev_last_frame:.65}},...M}:u==="wan_2_2_anisora"?w={_meta:{generator:"AniDirector OS v3 — Living Nexus (Wan 2.2 MoE + AniSora v3.2 + Lightx2v V2)",engine:"wan_2_2_anisora",episode:(r==null?void 0:r.code)||(c==null?void 0:c.episodeCode)||"EP",totalDurationSec:m,clipLengthSec:S,aspectRatio:"9:16",fps:24,acceleration:"lightx2v_v2_4x_distill"},"1_LoadFirstFrame":{class_type:"VACEFirstFrameLock",inputs:{image:"SB_01_first_frame_9x16.png",strength:.92}},"2_PromptEncoder":{class_type:"UMT5XXLTextEncode",inputs:{text:T}},"3_Lightx2vLoRA":{class_type:"Lightx2vV2DistillLoRA",inputs:{lora_name:"wan22_lightx2v_v2_distill.safetensors",strength:1}},"4_HighNoiseKSampler":{class_type:"Wan22HighNoiseKSampler",inputs:{model:"wan2.2-moe-27b-high-noise",steps:12,start_at_step:0,end_at_step:6,cfg:2.2,sampler_name:"lcm",scheduler:"simple",duration_sec:S,fps:24,first_frame:["1_LoadFirstFrame",0],lora:["3_Lightx2vLoRA",0],prompt:["2_PromptEncoder",0]}},"5_LowNoiseKSampler":{class_type:"Wan22LowNoiseKSampler",inputs:{model:"wan2.2-moe-27b-low-noise",adapter:"AniSoraV32MotionAdapter",steps:12,start_at_step:6,end_at_step:12,cfg:2,sampler_name:"lcm",scheduler:"simple",latent_in:["4_HighNoiseKSampler",0]}},...M}:w={_meta:{generator:"AniDirector OS v3 — Living Nexus (LTX-2.5 20s + Surgical Retake)",engine:"ltx_2_5",episode:(r==null?void 0:r.code)||(c==null?void 0:c.episodeCode)||"EP",totalDurationSec:m,clipLengthSec:S,aspectRatio:"9:16",fps:24,supportsRetake:!0},"1_LoadFirstFrame":{class_type:"LoadImage",inputs:{image:"SB_01_first_frame_9x16.png"}},"2_PromptEncoder":{class_type:"CLIPTextEncode",inputs:{text:T}},"3_VideoEngine":{class_type:"LTX25MultiShotSampler",inputs:{model:"ltx-2.5-22b-av",duration_sec:S,aspect_ratio:"9:16",fps:24,native_audio:!0,seed:42026,first_frame:["1_LoadFirstFrame",0],prompt:["2_PromptEncoder",0]}},"4_RetakeNode":{class_type:"LTX2RetakeSegmentNode",inputs:{enabled:!1,window_start_sec:15,window_end_sec:20,revision_prompt:"Override from Step 5 ClipPreviewEditor revision box",source_video:["3_VideoEngine",0]}},"5_ContinuityChain":{class_type:"DualAnchorLABColorMatcher",inputs:{enabled:d.enableAutoChaining!==!1,overlap_crossfade_frames:4,anchor_weight_sb01:.35,anchor_weight_prev_last_frame:.65}},...M},JSON.stringify(w,null,2)}function qu(r,c,d="application/json"){const u=new Blob([c],{type:d}),m=URL.createObjectURL(u),p=document.createElement("a");p.href=m,p.download=r,document.body.appendChild(p),p.click(),p.remove(),window.setTimeout(()=>URL.revokeObjectURL(m),1500)}const dh="anidirector_sound_enabled";let Ur=null;function fh(){if(typeof window>"u")return null;if(Ur)return Ur;const r=window.AudioContext||window.webkitAudioContext;if(!r)return null;try{return Ur=new r,Ur}catch{return null}}function mh(){try{if(window.localStorage.getItem(dh)==="0")return!1}catch{}return!0}function rb(r){try{window.localStorage.setItem(dh,r?"1":"0")}catch{}}function ss(){const r=fh();r&&r.state==="suspended"&&r.resume().catch(()=>{})}function ft(r,c){const d=r.currentTime+(c.startOffset||0),u=r.createOscillator(),m=r.createGain();u.type=c.type||"sine",u.frequency.setValueAtTime(c.freq,d),c.endFreq&&c.endFreq!==c.freq&&u.frequency.exponentialRampToValueAtTime(Math.max(20,c.endFreq),d+c.duration);const p=c.attack??.015;m.gain.setValueAtTime(1e-4,d),m.gain.linearRampToValueAtTime(c.gainPeak,d+p),m.gain.exponentialRampToValueAtTime(1e-4,d+c.duration),u.connect(m),m.connect(r.destination),u.start(d),u.stop(d+c.duration+.02)}function ph(r,c){const d=r.sampleRate,u=Math.max(1,Math.floor(d*c.duration)),m=r.createBuffer(1,u,d),p=m.getChannelData(0);let S=0;for(let g=0;g<u;g++){const k=Math.random()*2-1;S=(S+.08*k)/1.08,p[g]=S*2.2}const T=r.createBufferSource();T.buffer=m;const M=r.createBiquadFilter();M.type="bandpass",M.Q.setValueAtTime(c.q??2.2,r.currentTime);const w=r.currentTime+(c.startOffset||0);M.frequency.setValueAtTime(Math.max(80,c.startFreq),w),M.frequency.exponentialRampToValueAtTime(Math.max(80,c.endFreq),w+c.duration);const h=r.createGain();h.gain.setValueAtTime(1e-4,w),h.gain.linearRampToValueAtTime(c.gainPeak,w+c.duration*.25),h.gain.exponentialRampToValueAtTime(1e-4,w+c.duration),T.connect(M),M.connect(h),h.connect(r.destination),T.start(w),T.stop(w+c.duration+.02)}function si(){if(!mh())return null;const r=fh();return r?(r.state==="suspended"&&r.resume().catch(()=>{}),r):null}function ob(){const r=si();if(r)try{[523.25,659.25,783.99,987.77,1174.66].forEach((d,u)=>{const m=u*.068;ft(r,{freq:d,type:"sine",startOffset:m,duration:.42-u*.025,gainPeak:.068-u*.006,attack:.012}),ft(r,{freq:d*2,type:"triangle",startOffset:m+.01,duration:.24,gainPeak:.016,attack:.01})}),ph(r,{duration:.52,startFreq:420,endFreq:2400,q:1.8,gainPeak:.032})}catch{}}function cb(){const r=si();if(r)try{[987.77,783.99,523.25].forEach((d,u)=>{ft(r,{freq:d,type:"sine",startOffset:u*.055,duration:.22,gainPeak:.045-u*.008,attack:.01})})}catch{}}function ub(r,c){const d=si();if(d)try{if(c===0){ft(d,{freq:523.25,endFreq:392,type:"sine",duration:.28,gainPeak:.045}),ft(d,{freq:261.63,type:"triangle",startOffset:.04,duration:.34,gainPeak:.03});return}if(c<r){ft(d,{freq:587.33,type:"sine",duration:.14,gainPeak:.042}),ft(d,{freq:440,type:"sine",startOffset:.055,duration:.18,gainPeak:.034});return}switch(c){case 1:ft(d,{freq:523.25,type:"sine",duration:.26,gainPeak:.055}),ft(d,{freq:659.25,type:"triangle",startOffset:.05,duration:.22,gainPeak:.025});break;case 2:ft(d,{freq:587.33,type:"sine",duration:.26,gainPeak:.055}),ft(d,{freq:880,type:"triangle",startOffset:.05,duration:.22,gainPeak:.024});break;case 3:ft(d,{freq:659.25,type:"sine",duration:.25,gainPeak:.055}),ft(d,{freq:987.77,type:"sine",startOffset:.045,duration:.22,gainPeak:.03});break;case 4:ft(d,{freq:196,endFreq:392,type:"triangle",duration:.34,gainPeak:.045}),ft(d,{freq:783.99,type:"sine",startOffset:.08,duration:.28,gainPeak:.055});break;case 5:ft(d,{freq:880,type:"sine",duration:.38,gainPeak:.05}),ft(d,{freq:1318.5,type:"triangle",startOffset:.02,duration:.26,gainPeak:.022});break;case 6:ft(d,{freq:493.88,endFreq:987.77,type:"sine",duration:.32,gainPeak:.048}),ft(d,{freq:987.77,type:"triangle",startOffset:.09,duration:.28,gainPeak:.026});break;case 7:default:[1046.5,1318.51,1567.98].forEach((u,m)=>{ft(d,{freq:u,type:m===0?"sine":"triangle",startOffset:m*.055,duration:.62,gainPeak:.046-m*.008,attack:.016})}),ft(d,{freq:523.25,type:"sine",startOffset:.02,duration:.68,gainPeak:.04});break}ph(d,{duration:.22,startFreq:500+c*110,endFreq:1600+c*180,q:2.6,gainPeak:.022})}catch{}}function Hr(){const r=si();if(r)try{ft(r,{freq:1240,endFreq:920,type:"sine",duration:.038,gainPeak:.028,attack:.004})}catch{}}function _h(){const r=si();if(r)try{ft(r,{freq:587.33,type:"sine",duration:.22,gainPeak:.052}),ft(r,{freq:880,type:"sine",startOffset:.075,duration:.36,gainPeak:.058}),ft(r,{freq:1174.66,type:"triangle",startOffset:.14,duration:.32,gainPeak:.022})}catch{}}function db(){const r=si();if(r)try{ft(r,{freq:220,type:"triangle",duration:.12,gainPeak:.048,attack:.008}),ft(r,{freq:185,type:"triangle",startOffset:.11,duration:.16,gainPeak:.042,attack:.008})}catch{}}const hh="Modern Japanese theatrical 2D anime film masterpiece using the locked 4-pillar visual formula—Makoto Shinkai / CoMix Wave crisp fine dark ink linework with delicate fur-tuft detail, backlit white whiskers, glassy reflective eyes, intense dual rim-lighting, rich deep shadows, glossy wet/icy specular reflections, and cinematic depth-of-field bokeh, blended with Studio Ghibli cozy lived-in warmth, Frieren refined celestial magic, and ufotable-grade grand wide-scale environmental VFX and dynamic 3D camera cinematography, vertical 9:16 composition, zero dialogue, no subtitles, no on-screen text.";function fb(r,c,d){var ee,ge;const u=c.toLowerCase(),m=[],p=r.sequenceRole==="teaser"?r.aspectRatio==="9:16":r.aspectRatio==="adaptive"||r.aspectRatio==="9:16";m.push({id:"ratio",label:"สัดส่วนแนวตั้ง 9:16 / Adaptive",status:p?"pass":"fail",detail:r.sequenceRole==="teaser"?r.aspectRatio==="9:16"?"Teaser ล็อก 9:16 ถูกต้อง":"Teaser ต้องตั้งเป็น 9:16":p?`ตั้งค่า ${r.aspectRatio} เหมาะกับ First Frame 9:16`:`ปัจจุบันเป็น ${r.aspectRatio} ควรเปลี่ยนเป็น adaptive หรือ 9:16`});let S="pass",T="";r.sequenceRole==="teaser"?r.lastFrameUrl?(S="fail",T="ห้ามล็อก Last Frame ใน Teaser (ให้ใช้เฉพาะ First Frame หรือ T2V)"):r.firstFrameUrl?T="First Frame ล็อก SB_01 พร้อมรัน Cloud GPU (I2V Trailer)":T="Text-to-Video ล้วน ไม่มีภาพอ้างอิง (ถูกต้อง)":r.lastFrameUrl?(S="fail",T="ห้ามล็อก Last Frame บน Kling 4.5 Preview (ลบ Last Frame ออก)"):r.firstFrameUrl?T="First Frame ONLY (ไม่ล็อก Last Frame) — ถูกต้องตามกฎเหล็ก":(S="warn",T=r.sequenceRole==="full_part1"?"ยังไม่ได้อัปโหลด SB_01 เป็น First Frame (ใช้ได้ในโหมดทดสอบ แต่ต้องใส่ก่อนยิงจริง)":"ยังไม่ได้อัปโหลดเฟรมสุดท้ายของ Part 1 เป็น First Frame"),m.push({id:"frames",label:r.sequenceRole==="teaser"?"Teaser: First Frame / T2V (ห้ามล็อก Last Frame)":"First Frame ONLY (ห้ามล็อก Last Frame)",status:S,detail:T});const M=r.dialogues.length>0,w=u.includes("zero dialogue")&&u.includes("no subtitles")&&u.includes("no on-screen text");m.push({id:"silent",label:"ไร้บทพูด & ไม่มีข้อความ 100%",status:!M&&w?"pass":"fail",detail:M?`พบบทพูด ${r.dialogues.length} บรรทัด — Guardian Cats ต้องไร้บทพูด 100%`:w?"Pure Visual Storytelling ครบถ้วน":"ขาดคำสั่ง zero dialogue / no subtitles / no on-screen text"});const h=u.replace(/no armor/g,"").replace(/no cartoon clothes/g,"").replace(/no clothes/g,"").replace(/no santa hat/g,"").replace(/no hat/g,"").replace(/no bipedal human stance/g,"").replace(/never obscuring[^.\n]*/g,""),g=/\b(wearing armor|santa hat|wears a hat|wearing clothes|shirt|costume|stands on two legs|bipedal warrior)\b/.exec(h);m.push({id:"realism",label:"100% Natural Cat Realism",status:g?"fail":"pass",detail:g?`พบคำเสี่ยงทำลายสรีระแมวจริง: "${g[0]}"`:"ไม่พบคำสั่งใส่ชุด/เกราะ/หมวกหรือยืนสองขาแบบมนุษย์"});const k=!!((ee=d==null?void 0:d.signatureAura)!=null&&ee.trim()&&((ge=d==null?void 0:d.microGimmick)!=null&&ge.trim()));m.push({id:"aura",label:"1 Signature Aura + 1 Micro-Gimmick",status:k?"pass":"warn",detail:k?"Aura & Micro-Gimmick ระบุครบแล้ว":"แนะนำระบุ Signature Aura และ Micro-Gimmick ให้ครบใน Episode Registry"});const X=r.shots.length>0&&r.shots.every(re=>{var ue;return!!((ue=re.audioCue)!=null&&ue.trim())}),P=r.sequenceRole==="full_part1"?u.includes("silence")&&u.includes("0:02"):r.sequenceRole==="full_part2"?u.includes("bottom fifth")&&u.includes("purr"):!0;m.push({id:"audio",label:"แท็ก Audio: ทุกช่วง + เงียบ 0:02 / พื้นที่ 1/5 ท้ายคลิป",status:X&&P?"pass":"warn",detail:X&&P?"ครบทุก Timecode Block และจังหวะเสียงเฉพาะ":X?r.sequenceRole==="full_part1"?"แนะนำระบุ Strategic Silence ช่วง 0:02":"แนะนำระบุพื้นที่เงา 1/5 ด้านล่าง + เสียง happy cat purring ในช่วง 0:40–0:45":"ยังมีบางช็อตที่ไม่ได้ระบุช่อง Audio:"});const Z=r.shots.reduce((re,ue)=>Math.max(re,ue.endSec),0);m.push({id:"timecode",label:"Timecode ตรงกับความยาว Kling เป๊ะ",status:Z===r.durationSec?"pass":"warn",detail:Z===r.durationSec?`จบที่ ${Z}s ตรงกับตั้งค่า ${r.durationSec}s`:`ช็อตสุดท้ายจบที่ ${Z}s แต่ตั้งค่าความยาวไว้ ${r.durationSec}s`});const $=/(entire|city|skyline|horizon|valley|rooftop|clouds|wide-scale|มหานคร|ทั้งเมือง|สุดขอบฟ้า)/.test(u);m.push({id:"vfx",label:"Wide-Scale Environmental VFX (ระดับเมือง/ฟ้า)",status:$?"pass":"warn",detail:$?"ระบุสเกลเอฟเฟกต์วงกว้างชัดเจน":"ควรเพิ่มคำบรรยายแรงกระแทกที่สะเทือนทั้งห้อง/เมือง/ท้องฟ้า"});const O=/\b(shatter(?:s|ed|ing)?|disintegrat(?:e|es|ed|ing)|destroy(?:s|ed|ing)?)\b/i,q=[...r.shots].sort((re,ue)=>re.order-ue.order);let W=q;if(r.sequenceRole!=="full_part1"&&q.length>0){let re=q.findIndex(ue=>/(climax|finisher|supernova|ultimate|ไคลแมกซ์)/i.test(`${ue.camera} ${ue.action}`));if(re===-1){const ue=q[q.length-1],Ae=/(morning|dawn|sunrise|payoff|epilogue|เช้า)/i.test(`${ue.camera} ${ue.action}`);re=q.length>=3&&Ae?q.length-2:q.length-1}W=q.slice(0,Math.max(0,re))}let ie=null;for(const re of W){const ue=`${re.camera||""} ${re.action||""}`,Ae=O.exec(ue);if(Ae){ie={order:re.order,word:Ae[0]};break}}return m.push({id:"mid_boss_survival",label:"กฎข้อที่ 9: ห้ามบอสสลายกลางเรื่อง (shatter / disintegrate / destroy)",status:ie?"fail":"pass",detail:ie?`พบคำต้องห้าม "${ie.word}" ใน Shot #${ie.order} (ช็อตกลางเรื่อง) — ห้ามใช้ shatter/disintegrate/destroy ก่อนถึงฉากไคลแมกซ์ กันบอสสลายซ้ำ!`:"ไม่พบคำ shatter / disintegrate / destroy ในช็อตกลางเรื่อง (บอสไม่สลายซ้ำ ✓)"}),m}const mb=new Set(["บ้าน","คืน","ฤดู","แมว","ของ","และ","ที่","ใน","กับ","แบบ","ออร่า","พลัง","แสง","สี","รอบ","ขน","ไม่","รู้","เรื่อง","ตื่น","มา"]);function G_(r){const c=r.toLowerCase().replace(/[^\u0E00-\u0E7Fa-z0-9\s]/g," ").split(/\s+/).filter(d=>d.length>=3&&!mb.has(d));return Array.from(new Set(c))}function pb(r,c){const d=c.filter(p=>p.id!==r.id),u=[{key:"settingAndWeather",label:"1. สถานที่ / ฤดูกาล / อากาศ"},{key:"humanAndTrauma",label:"2. เจ้าของและปมทางใจ"},{key:"catBreedAndPersonality",label:"3. สายพันธุ์และบุคลิกแมว"},{key:"signatureAura",label:"4. ระบบพลัง / ออร่า"},{key:"threatAndSymbolism",label:"5. ปีศาจ / ภัยคุกคาม"},{key:"combatStyle",label:"6. สไตล์การต่อสู้"},{key:"endingResolution",label:"7. วิธีคลี่คลายฉากจบ"},{key:"epilogueFont",label:"ฟอนต์บทกวีปิดท้าย (ห้ามซ้ำ)"}],m=[];for(const p of u){const S=String(r[p.key]||"").trim();if(!S)continue;if(p.key==="epilogueFont"){for(const M of d)M.epilogueFont&&M.epilogueFont.toLowerCase()===S.toLowerCase()&&m.push({dimension:p.label,existingCode:M.code,overlap:M.epilogueFont});continue}const T=G_(S);if(T.length!==0)for(const M of d){const w=new Set(G_(String(M[p.key]||""))),h=T.filter(g=>w.has(g));h.length>=2&&m.push({dimension:p.label,existingCode:M.code,overlap:h.slice(0,4).join(", ")})}}return m}function _b(r,c=38,d){const u=r.code.toLowerCase().replace(/[^a-z0-9]+/g,"_"),m=Math.max(8,Math.min(15,Math.round((d==null?void 0:d.endCardDurationSec)??r.endCardDurationSec??10))),p=Math.max(10,Math.round((d==null?void 0:d.mainDurationSec)??r.targetDurationSec??90)),S=Math.max(.5,Number((p-.6).toFixed(2))),T=(d==null?void 0:d.endCardBgName)||(r.endCardBgFileId?`${r.endCardBgFileId}.jpg`:`${u}_endcard_bg.jpg`),M=(d==null?void 0:d.endingMusicName)||r.endingMusicFilename||`${u}_ending_music.mp3`;return{extractLastFrame:`# 1. ดึงเฟรมสุดท้ายจริงของ Part 1 เพื่อใช้เป็น First Frame ของ Part 2 (Auto-Chain First Frame ONLY)
ffmpeg -sseof -0.1 -i ${u}_part1_480p.mp4 -frames:v 1 -q:v 2 ${u}_part1_last_frame.jpg`,stitchAndCrossfade:`# 2. ต่อคลิป Part 1 + Part 2 (ตัดเฟรมซ้ำ ~0.04s + Audio Crossfade + Loudnorm ให้เสียงเท่ากันทุกช่วง)
ffmpeg -i ${u}_part1_1080p.mp4 -i ${u}_part2_1080p.mp4 -filter_complex \\
"[0:v]trim=0:44.96,setpts=PTS-STARTPTS[v0]; \\
 [1:v]setpts=PTS-STARTPTS[v1]; \\
 [v0][v1]concat=n=2:v=1:a=0[vout]; \\
 [0:a]atrim=0:45.00,asetpts=PTS-STARTPTS,loudnorm=I=-14:TP=-1.5:LRA=11[a0]; \\
 [1:a]asetpts=PTS-STARTPTS,loudnorm=I=-14:TP=-1.5:LRA=11[a1]; \\
 [a0][a1]acrossfade=d=0.6:c1=tri:c2=tri[aout]" \\
-map "[vout]" -map "[aout]" -c:v libx264 -crf 18 -preset slow -c:a aac -b:a 192k ${u}_master_90s.mp4`,dedicatedEndCardAndAudioMix:`# 3. โหมด Dedicated End Card (${m}s แยกต่างหาก) + acrossfade + loudnorm + เพลงปิดท้าย
ffmpeg -i ${u}_main_1080p.mp4 -loop 1 -t ${m} -i ${T} -i ${M} \\
-filter_complex \\
"[1:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,zoompan=z='min(1.06,1.0+0.00025*on)':d=${m*24}:s=1080x1920:fps=24,fade=t=in:st=0:d=0.6,fade=t=out:st=${Math.max(1,m-1)}:d=1.0,format=yuv420p[vc]; \\
 [0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=24,format=yuv420p[vm]; \\
 [vm][vc]xfade=transition=fade:duration=0.6:offset=${S}[vout]; \\
 [0:a]loudnorm=I=-14:TP=-1.5:LRA=11[am]; \\
 [2:a]atrim=0:${m+1.2},afade=t=out:st=${Math.max(1,m-1.2)}:d=2.2,loudnorm=I=-14:TP=-1.5:LRA=11[ac]; \\
 [am][ac]acrossfade=d=1.2:c1=tri:c2=tri[aout]" \\
-map "[vout]" -map "[aout]" -c:v libx264 -crf 18 -preset slow -c:a aac -ar 48000 -b:a 192k ${u}_full_with_endcard_${m}s.mp4`,shortCreditExtend:`# 4. ทางเลือกกรณีเครดิต Part 2 ไม่เต็ม 45s (เช่น ได้ ${c}s):
# ดึงเฟรมสุดท้ายของ Part 2 แล้วทำ Slow Pullback 5.5s สำหรับวางบทกวีปิดท้าย
ffmpeg -sseof -0.1 -i ${u}_part2.mp4 -frames:v 1 -q:v 2 ${u}_end_hold.jpg
ffmpeg -loop 1 -i ${u}_end_hold.jpg -t 5.5 -vf "zoompan=z='min(1.06,1.06-0.0005*on)':d=165:s=1080x1920:fps=30,format=yuv420p" \\
-c:v libx264 -crf 18 ${u}_outro_5s5.mp4`,autoStopGpuSnippet:`# 5. Auto-Stop Cloud GPU หลังอัปโหลดไฟล์ลง Google Drive เสร็จ (ประหยัดค่าเช่า GPU)
curl -X POST "https://api.runpod.io/graphql" \\
  -H "Authorization: Bearer $RUNPOD_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"query":"mutation { podStop(input: { podId: \\"$RUNPOD_POD_ID\\" }) { id desiredStatus } }"}'`,colabChecklist:["รับแพ็กเกจงานอัตโนมัติจาก Gemini Neon (AniDirector_Neon_Bridge)","ส่งไฟล์ที่อนุมัติแล้วขึ้น Google Drive: Upscale480p to 1080p/480p/ และรัน Real-ESRGAN (1080p)","รวมคลิป + Dedicated End Card (8–15s) ด้วย FFmpeg acrossfade + loudnorm (-14 LUFS)","Auto-Stop Cloud GPU ทันทีหลังอัปโหลดไฟล์ 1080p เสร็จ & ซิงก์ File ID กลับลง antigravity_to_neon.json"]}}const gh="1AB2XHaBawzFakeVhjIpskLkWfH7EmuRU",Hu="1z4BL7e9702VzFFGNphTNsUOieaMV15b8",hb="https://drive.google.com/drive/folders/1z4BL7e9702VzFFGNphTNsUOieaMV15b8",Pu=`/**
 * AniDirector OS Studio v4.3.0 — Google Drive Bridge & Output Vault (Apps Script Web App)
 * บัญชี: pirapongart042@gmail.com
 * 1) เปิด https://script.google.com แล้ววางโค้ดนี้แทนของเดิมทั้งหมด
 * 2) กด Deploy > Manage deployments > Edit > Version: New version > Deploy (Execute as: Me, Anyone)
 * 3) คัดลอก URL (/exec) มาวางในแอปแท็บ 1 หรือกล่อง "คลังคลิปใน Google Drive" แท็บ 3
 */
const BRIDGE_FOLDER_ID = '${gh}';
const OUTPUTS_FOLDER_ID = '${Hu}';
const CONTROL_FILES = {
  'antigravity_to_neon.json': true,
  'neon_to_antigravity.json': true,
  'drive_sync_manifest.json': true,
};

function _jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function _parseMetaFromDesc(desc) {
  const out = {};
  String(desc || '').split(';').forEach(function (part) {
    const idx = part.indexOf('=');
    if (idx > 0) out[part.slice(0, idx).trim()] = part.slice(idx + 1).trim();
  });
  return out;
}

function _fileEntry(f) {
  const id = f.getId();
  const meta = _parseMetaFromDesc(f.getDescription());
  return {
    id: id,
    name: f.getName(),
    sizeBytes: f.getSize(),
    mimeType: f.getMimeType(),
    createdAt: f.getDateCreated().toISOString(),
    updatedAt: f.getLastUpdated().toISOString(),
    viewUrl: 'https://drive.google.com/file/d/' + encodeURIComponent(id) + '/view',
    downloadUrl: 'https://drive.google.com/uc?export=download&id=' + encodeURIComponent(id),
    resolution: meta.resolution || '1080x1920',
    durationSec: meta.duration ? Number(meta.duration) : 0,
    episodeCode: meta.ep || '',
  };
}

function doGet(e) {
  try {
    const action = String((e && e.parameter && e.parameter.action) || 'sync').trim();
    if (action === 'list_outputs') {
      const folder = DriveApp.getFolderById((e && e.parameter && e.parameter.outputsFolderId) || OUTPUTS_FOLDER_ID);
      const files = folder.getFiles();
      const outputs = [];
      while (files.hasNext()) {
        const f = files.next();
        const name = f.getName().toLowerCase();
        const mime = String(f.getMimeType() || '').toLowerCase();
        if (!mime.startsWith('video/') && !/\\.(mp4|mov|webm)$/i.test(name)) continue;
        outputs.push(_fileEntry(f));
      }
      outputs.sort(function (a, b) {
        return String(b.updatedAt || '').localeCompare(String(a.updatedAt || ''));
      });
      return _jsonOut({
        ok: true,
        source: 'apps_script_vault_v43',
        outputsFolderId: folder.getId(),
        outputsFolderName: folder.getName(),
        syncedAt: new Date().toISOString(),
        outputs: outputs,
      });
    }

    const folderId = (e && e.parameter && e.parameter.folderId) || BRIDGE_FOLDER_ID;
    const includeImages = (e && e.parameter && e.parameter.images) !== '0';
    const folder = DriveApp.getFolderById(folderId);
    const files = folder.getFiles();
    const bridgeFiles = [];
    const jobs = [];
    const images = {};

    while (files.hasNext()) {
      const f = files.next();
      const name = f.getName();
      if (!name.toLowerCase().endsWith('.json')) continue;
      const entry = {
        id: f.getId(),
        name: name,
        modifiedTime: f.getLastUpdated().toISOString(),
        size: f.getSize(),
      };
      bridgeFiles.push(entry);
      if (CONTROL_FILES[name]) continue;
      try {
        const raw = JSON.parse(f.getBlob().getDataAsString('UTF-8'));
        jobs.push({ fileId: entry.id, fileName: name, modifiedTime: entry.modifiedTime, data: raw });
        if (includeImages && raw && raw.episode && raw.episode.firstFrameFileId) {
          const imgId = String(raw.episode.firstFrameFileId).trim();
          if (imgId && !images[imgId]) {
            images[imgId] = 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(imgId) + '&sz=w1080';
          }
        }
      } catch (_err) {
        // skip invalid JSON
      }
    }

    return _jsonOut({
      ok: true,
      source: 'apps_script_bridge_v43',
      syncedAt: new Date().toISOString(),
      bridgeFolderId: folderId,
      outputsFolderId: OUTPUTS_FOLDER_ID,
      bridgeFiles: bridgeFiles,
      jobs: jobs,
      images: images,
    });
  } catch (err) {
    return _jsonOut({ ok: false, error: String((err && err.message) || err) });
  }
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const action = String(body.action || 'stage_update').trim();

    if (action === 'upload_output') {
      const rawB64 = String(body.base64 || '').replace(/^data:[^;]+;base64,/, '').trim();
      if (!rawB64) return _jsonOut({ ok: false, error: 'Missing base64 video payload' });
      const mimeType = String(body.mimeType || 'video/mp4').trim();
      const safeName = String(body.fileName || ('AniDirector_' + Date.now() + '.mp4'))
        .replace(/[^a-zA-Z0-9._-]+/g, '_');
      const blob = Utilities.newBlob(Utilities.base64Decode(rawB64), mimeType, safeName);
      const folder = DriveApp.getFolderById(body.outputsFolderId || OUTPUTS_FOLDER_ID);
      const created = folder.createFile(blob);
      const descParts = [];
      if (body.resolution) descParts.push('resolution=' + String(body.resolution).trim());
      if (body.durationSec) descParts.push('duration=' + String(body.durationSec).trim());
      if (body.episodeCode) descParts.push('ep=' + String(body.episodeCode).trim());
      if (descParts.length > 0) created.setDescription(descParts.join(';'));
      return _jsonOut({ ok: true, source: 'apps_script_vault_v43', outputsFolderId: folder.getId(), file: _fileEntry(created) });
    }

    const folderId = body.bridgeFolderId || BRIDGE_FOLDER_ID;
    const folder = DriveApp.getFolderById(folderId);
    const files = folder.getFilesByName('antigravity_to_neon.json');
    let current = {
      bridge: 'AniDirector_Neon_Bridge',
      ownerEmail: 'pirapongart042@gmail.com',
      messages: [],
      latestStageUpdates: {},
    };
    let targetFile = null;
    if (files.hasNext()) {
      targetFile = files.next();
      try { current = JSON.parse(targetFile.getBlob().getDataAsString('UTF-8')); } catch (_err) {}
    }
    if (!current.latestStageUpdates) current.latestStageUpdates = {};
    if (!Array.isArray(current.messages)) current.messages = [];
    const now = new Date().toISOString();
    if (body.episodeId && body.stageId) {
      if (!current.latestStageUpdates[body.episodeId]) current.latestStageUpdates[body.episodeId] = {};
      current.latestStageUpdates[body.episodeId][body.stageId] = {
        approved: body.approved !== false,
        approvedAt: now,
        driveFileId: body.driveFileId || '',
        note: body.note || '',
      };
      current.messages.unshift({
        id: 'msg_stage_' + Date.now(),
        from: 'antigravity',
        createdAt: now,
        status: 'approved',
        episodeId: body.episodeId,
        stageId: body.stageId,
        driveFileId: body.driveFileId || '',
        title: (body.episodeCode || body.episodeId) + ' • อนุมัติขั้น ' + (body.stageLabel || body.stageId) + ' ✓',
        message: body.note || 'ผู้กำกับกดอนุมัติเรียบร้อยแล้ว พร้อมให้ Gemini Neon ตรวจต่อครับ',
      });
      current.messages = current.messages.slice(0, 40);
    }
    current.updatedAt = now;
    const text = JSON.stringify(current, null, 2);
    if (targetFile) targetFile.setContent(text);
    else folder.createFile('antigravity_to_neon.json', text, MimeType.PLAIN_TEXT);
    return _jsonOut({ ok: true, updatedAt: now });
  } catch (err) {
    return _jsonOut({ ok: false, error: String((err && err.message) || err) });
  }
}
`;function Ya(r){const c=String(r||"").trim();return c?`https://drive.google.com/thumbnail?id=${encodeURIComponent(c)}&sz=w1080`:""}function gb(r){const d=String(r||"").trim().match(/(\d{1,2}):(\d{2})\s*[-–—]\s*(\d{1,2}):(\d{2})/);if(!d)return null;const u=Number(d[1])*60+Number(d[2]),m=Number(d[3])*60+Number(d[4]);return!Number.isFinite(u)||!Number.isFinite(m)?null:{startSec:u,endSec:Math.max(u+1,m)}}function xb(r){const c={},d=String(r||""),u=/\[(\d{1,2}:\d{2}\s*[-–—]\s*\d{1,2}:\d{2})\]\s*([^\n[]+(?:\n(?!\[|Audio:)[^\n]*)*)/g;let m;for(;(m=u.exec(d))!==null;){const p=m[1].replace(/\s+/g,"").replace(/[–—]/g,"-");c[p]=m[2].trim()}return c}function bb(r){const c={},u=String(r||"").match(/Audio:\s*([^\n]+)/i);if(!u)return c;const m=u[1].split(/->|→/);for(const p of m){const S=p.match(/(\d{1,2}:\d{2}\s*[-–—]\s*\d{1,2}:\d{2})/);if(S){const T=S[1].replace(/\s+/g,"").replace(/[–—]/g,"-");c[T]=p.replace(/\(?\d{1,2}:\d{2}\s*[-–—]\s*\d{1,2}:\d{2}\)?/g,"").trim()}}return c}function yb(r,c,d,u={}){var Y,de,ne,Oe;const m=new Date().toISOString(),p=r.episode&&typeof r.episode=="object"?r.episode:r,S=String(p.id||p.code||u.fileName||`job_${Date.now()}`).trim().replace(/[^a-zA-Z0-9_-]/g,"_"),T=String(r.jobType||p.jobType||""),M=Math.max(10,Math.min(300,Math.round(Number(p.durationSeconds||p.targetDurationSec||r.durationSeconds||15)))),w=String(r.masterPrompt15s||r.masterPrompt||p.masterPrompt||"").trim(),h=T==="episode_trailer_15s"||/trailer/i.test(S)||M<=20;let g=String(p.code||"").trim();if(!g){const Q=S.match(/EP\.?_?(\d+)/i);Q&&h?g=`EP.${Q[1].padStart(2,"0")} • TEASER (${M}s)`:Q?g=`EP.${Q[1].padStart(2,"0")}`:g=S.slice(0,22)}const k=String(p.firstFrameFileId||"").trim(),X=String(p.firstFrameFilename||"").trim(),P=String(p.endCardBgFileId||r.endCardBgFileId||"").trim(),Z=String(p.endingMusicFileId||r.endingMusicFileId||"").trim(),$=String(p.endingMusicFilename||r.endingMusicFilename||"").trim(),O=k?Ya(k):"",q=Array.isArray(p.storyboardFileIds||r.storyboardFileIds)?(p.storyboardFileIds||r.storyboardFileIds).map(Q=>String(Q||"").trim()).filter(Boolean):[],W=p.storyboardFileIds&&!Array.isArray(p.storyboardFileIds)?p.storyboardFileIds:{},ie=q[1]?Ya(q[1]):W.sb02?Ya(String(W.sb02)):"",ee=q[2]?Ya(q[2]):W.sb03?Ya(String(W.sb03)):"",ge=q[3]?Ya(q[3]):W.sb04?Ya(String(W.sb04)):"",re=W.cover?Ya(String(W.cover)):"",ue=P?Ya(P):ge,Ae=xb(w),we=bb(w),Re=Array.isArray(r.shots)?r.shots:Array.isArray(p.shots)?p.shots:[],Te=Re.map((Q,fe)=>{const He=String(Q.time||"").replace(/\s+/g,"").replace(/[–—]/g,"-"),Ze=gb(String(Q.time||""))||{startSec:Math.round(Number(Q.startSec??fe*Math.max(1,M/Math.max(1,Re.length)))),endSec:Math.round(Number(Q.endSec??(fe+1)*Math.max(1,M/Math.max(1,Re.length))))},x=String(Q.beat||Q.camera||`Shot ${fe+1}`);return{id:`shot_drv_${S}_${fe+1}`,order:fe+1,startSec:Ze.startSec,endSec:Ze.endSec,camera:x,action:String(Q.action||Ae[He]||x),audioCue:String(Q.audioCue||we[He]||"")}}),ce=`ep_drive_${S}`,Ye={id:ce,projectId:c,code:g,titleEn:String(p.titleEn||"Imported Drive Episode"),titleTh:String(p.titleTh||p.titleEn||"ตอนนำเข้าจาก Google Drive"),statusLabel:String(r.status||p.statusLabel||"พร้อมตรวจอนุมัติ (จาก Neon)"),statusStage:"ready",settingAndWeather:String(p.settingAndWeather||""),humanAndTrauma:String(p.humanAndTrauma||""),catBreedAndPersonality:String(p.catBreedAndPersonality||""),signatureAura:String(p.signatureAura||""),microGimmick:String(p.microGimmick||""),threatAndSymbolism:String(p.threatAndSymbolism||""),combatStyle:String(p.combatStyle||""),endingResolution:String(p.endingResolution||""),toneNotes:String(p.toneNotes||"Bittersweet & Uplifting"),hooks:{beat1:((Y=Te[0])==null?void 0:Y.camera)||"",beat2:((de=Te[1])==null?void 0:de.camera)||"",beat3:((ne=Te[2])==null?void 0:ne.camera)||"",beat4:((Oe=Te[3])==null?void 0:Oe.camera)||""},musicPlan:String(p.musicPlan||""),epilogueVerseEn:String(p.epilogueVerseEn||r.epilogueVerseEn||""),epilogueFont:String(p.epilogueFont||""),epilogueColor:String(p.epilogueColor||"#FFE29A"),epilogueGlow:String(p.epilogueGlow||"#F59E0B"),epilogueAnimation:String(p.epilogueAnimation||"float-center"),isSpecial:!!p.isSpecial,specialGreeting:String(p.specialGreeting||""),storyboards:{sb01:O,sb02:ie,sb03:ee,sb04:ge,cover:re},fbCaptionEn:String(p.fbCaptionEn||r.fbCaptionEn||""),fbCaptionTh:String(p.fbCaptionTh||r.fbCaptionTh||""),pinnedComment:`Follow Ordinary Days Studio for the next Guardian Cats tale.
กดติดตามเพจ Ordinary Days Studio เพื่อรอชมตอนต่อไปนะครับ`,hashtags:["#thaianimation","#catstory","#animation","#cats","#catlover","#emotionalstory","#shortfilm","#anime"],targetDurationSec:M,customDetails:[],clipRevisions:[],masterPrompt:w,driveSourceId:u.fileId||S,driveSourceKey:S,driveSourceFileName:u.fileName||"",driveFolderId:String(p.driveFolderId||""),productionDocId:String(p.productionDocId||""),firstFrameFileId:k,firstFrameFilename:X,driveModifiedTime:String(u.modifiedTime||r.updatedAt||m),syncedFromDrive:!0,jobType:T,endCardEnabled:p.endCardEnabled!==!1,endCardDurationSec:Math.max(8,Math.min(15,Math.round(Number(p.endCardDurationSec||r.endCardDurationSec||10)))),endCardBgFileId:P,endCardBgUrl:ue,endingMusicFileId:Z,endingMusicFilename:$,endingMusicUrl:"",storyboardFileIds:q,approvalState:{},createdAt:m,updatedAt:m},Ee={id:`seq_drive_${S}`,projectId:c,episodeId:ce,episodeCode:g,sceneCode:h?`TEASER (${M}s)`:"DRIVE SYNC",sequenceRole:"custom",sequenceOrder:90,title:h?`${g} — Official Trailer (First Frame Locked)`:`${g} — ${Ye.titleTh}`,status:O?"keyframes_ready":"scripted",styleProfileId:d,castIds:[],locationId:"",propIds:[],targetModel:"kling-4.5-preview",promptMode:"precision",durationSec:M,aspectRatio:"9:16",firstFrameUrl:O,lastFrameUrl:"",shots:Te,audioStrategy:"native_first",dialogues:[],bgmCue:Ye.musicPlan||"Evan Call style cinematic orchestral",sfxCues:[],compiledPrompt:w,createdAt:m,updatedAt:m};return{episode:Ye,sequence:Ee}}const vb="Photorealistic cinematic live-action short drama, vertical 9:16 composition, consistent actor identity and wardrobe across every shot, natural skin texture, 35mm anamorphic lens, motivated practical lighting, shallow depth of field, subtle film grain, 24fps cinematic motion, no subtitles, no on-screen text, no watermark.",os={guardian_cats_2d:{id:"guardian_cats_2d",label:"Guardian Cats • 2D Anime",short:"Guardian Cats",header:hh,defaultNegative:"armor, clothes, costume, hat, bipedal human stance, text, subtitles, watermark, logo, extra limbs, deformed paws, 3D CGI plastic look, flat old Ghibli copy, blurry, low quality",canonRules:!0,nonRepetition:!0,hashtags:sb,note:"เปิดกฎ Canon 9 ข้อ + สูตรภาพ 4 เสาหลัก + กันซ้ำ 7 มิติ"},ai_short_drama_real:{id:"ai_short_drama_real",label:"AI Short Drama • Realistic",short:"AI Drama",header:vb,defaultNegative:"cartoon, anime, illustration, plastic skin, face morphing, identity drift, extra fingers, text, subtitles, watermark, logo, blurry, low quality",canonRules:!1,nonRepetition:!1,hashtags:["#shortdrama","#aidrama","#ละครสั้น","#shortfilm","#drama","#cinematic","#reels","#thaidrama"],note:"ปลดล็อกกฎแมว/อนิเมะ แต่ยังใช้ช็อต, Chaining, Cloud GPU และ Colab Upscale เดิมได้ครบ"}};function Qt(r){return typeof r=="string"?r.trim():r==null?"":String(r).trim()}function I_(r,c){const d=Number(r);return Number.isFinite(d)&&d>0?d:c}function xh(r){return`${r}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}function Ru(r){const c=Qt(r);return c?/^(data:|https?:|blob:|\.\/|\/)/i.test(c)?c:/^[A-Za-z0-9_-]{20,}$/.test(c)?Ya(c):c:""}function V_(r){return Array.isArray(r)?r.map(c=>{if(typeof c=="string")return c.trim();if(c&&typeof c=="object"){const d=c,u=Qt(d.time||d.at||d.timestamp),m=Qt(d.hook||d.text||d.description||d.beat);return u?`${u} — ${m}`:m}return""}).filter(Boolean):typeof r=="string"&&r.trim()?[r.trim()]:[]}function Pr(r){return r.shots.reduce((c,d)=>c+d.durationSec,0)}function bh(r,c){return r.shots.slice(0,c).reduce((d,u)=>d+u.durationSec,0)}function $r(r,c="job.json"){if(!r||typeof r!="object")throw new Error("ไฟล์ไม่ใช่ JSON object");const d=r,u=d.episode&&typeof d.episode=="object"?d.episode:{},m=Array.isArray(d.shots)?d.shots:Array.isArray(u.shots)?u.shots:[],p=m.some(w=>w&&(w.prompt||w.description||w.text)),S=new Date().toISOString();if(p||d.prompt&&m.length===0){const w=m.length>0?m:[{prompt:d.prompt,duration:d.duration}],h=Math.max(2,Math.round(I_(d.duration,15)/Math.max(1,w.length))),g=w.map((Z,$)=>({id:Qt(Z.id)||`shot_${$+1}`,order:$+1,prompt:Qt(Z.prompt||Z.description||Z.text||Z.action),negativePrompt:Qt(Z.negative_prompt||Z.negativePrompt),durationSec:Math.max(1,Math.min(20,Math.round(I_(Z.duration??Z.durationSec??Z.duration_sec,h)))),imageRef:Ru(Z.image_ref||Z.imageRef||Z.first_frame||Z.firstFrame),lastFrameRef:Ru(Z.last_frame_ref||Z.lastFrameRef||Z.last_frame||Z.lastFrame),audioCue:Qt(Z.audio_cue||Z.audioCue||Z.audio),camera:Qt(Z.camera||Z.beat||Z.title)||`Shot ${$+1}`})),k=g.reduce((Z,$)=>Z+$.durationSec,0),X=Qt(d.mode||d.render_mode||d.jobType).toLowerCase(),P=X.includes("full")||X.includes("90")?"full_90s":X.includes("teaser")||X.includes("trailer")||k<=20?"teaser_15s":"full_90s";return{id:xh("job"),title:Qt(d.title||u.titleEn||d.name)||c.replace(/\.json$/i,""),episodeCode:Qt(d.episode_code||d.episodeCode||u.code||d.code)||"EP.??",mode:P,globalPrompt:Qt(d.prompt||d.global_prompt||d.style_prompt),negativePrompt:Qt(d.negative_prompt||d.negativePrompt),characterAnchorLock:Qt(d.character_anchor_lock||d.characterAnchorLock||u.characterAnchorLock),characterAnchorImage:Ru(d.character_anchor_image||d.characterAnchorImage||u.characterAnchorImage),retentionHooks:V_(d.retention_hooks||d.retentionHooks||d.hooks),shots:g,sourceName:c,importedAt:S,episodeMeta:Object.keys(u).length?u:void 0}}const{episode:T,sequence:M}=yb(d,"proj_guardian_cats","style_gc_4pillar",{fileName:c});if(!M.shots.length)throw new Error("ไม่พบ shots[] ในไฟล์ (ต้องมีอย่างน้อย 1 ช็อต)");return ed(T,M,c,V_(d.retention_hooks||d.retentionHooks))}function ed(r,c,d,u=[]){var T;const m=[...c.shots].sort((M,w)=>M.order-w.order),p=m.map((M,w)=>{var h;return{id:M.id||`shot_${w+1}`,order:w+1,prompt:M.action,negativePrompt:"",durationSec:Math.max(1,Math.round(M.endSec-M.startSec)||5),imageRef:w===0&&(c.firstFrameUrl||((h=r==null?void 0:r.storyboards)==null?void 0:h.sb01))||"",lastFrameRef:"",audioCue:M.audioCue||"",camera:M.camera}}),S=p.reduce((M,w)=>M+w.durationSec,0);return{id:xh("job"),title:c.title||(r==null?void 0:r.titleEn)||d,episodeCode:(r==null?void 0:r.code)||c.episodeCode,mode:S<=20?"teaser_15s":"full_90s",globalPrompt:"",negativePrompt:"",characterAnchorLock:(r==null?void 0:r.catBreedAndPersonality)||"",characterAnchorImage:((T=r==null?void 0:r.storyboards)==null?void 0:T.sb01)||"",retentionHooks:u.length?u:m.map(M=>`${M.startSec}s — ${M.camera}`),shots:p,sourceName:d,importedAt:new Date().toISOString(),episodeMeta:r}}function q_(r){const c=Math.floor(r/60),d=Math.round(r%60);return`${c}:${String(d).padStart(2,"0")}`}function yh(r,c,d){var h;const u=os[d],m=r.shots[c],S=c===r.shots.length-1&&r.mode==="full_90s"&&!!m.lastFrameRef,T=bh(r,c),M=T+m.durationSec,w=[u.header];return(h=r.characterAnchorLock)!=null&&h.trim()&&w.push(`Character Anchor Lock (Multi-Part Identity): ${r.characterAnchorLock.trim()}`),r.globalPrompt&&w.push(r.globalPrompt),r.mode==="teaser_15s"?w.push("Mode: Text-to-Video vertical 9:16 teaser (no reference image locked, dynamic free-flowing camera)."):S?w.push("Continuity: First Frame = previous last frame (chaining) + Final-Shot Last Frame LOCKED to closing character anchor (Multi-Part Character Lock)."):c===0?w.push("Continuity: First Frame ONLY anchored to the opening keyframe. Do NOT lock the Last Frame."):w.push("Continuity: First Frame ONLY = actual last frame of the previous shot (auto last-frame chaining). Do NOT lock the Last Frame."),w.push(`[${q_(T)}-${q_(M)}] (${m.camera}) ${m.prompt}`),w.push(`Audio: ${m.audioCue||"cinematic score matching visual intensity with crisp SFX."}`),u.canonRules&&w.push("Strict Cat Realism & Pure Visual Storytelling: zero dialogue, no subtitles, no on-screen text, no clothes, no armor, no hat. Wide-scale environmental VFX across the entire skyline."),w.push("Keep the bottom 20% of the 9:16 frame clean (safe zone for captions/epilogue)."),w.join(`

`)}const vh="collar, pet collar, neckband, leash, bell collar, clothes on cat, armor on cat, disappearing objects, morphing mug, vanishing coffee cup, extra limbs, extra paws, deformed jump, rubber body, static image, frozen, slideshow, flat vector art, children book illustration, thick outlines, 3D render, CGI, text, watermark, black bars, garbled text, gibberish letters, logo, overexposed, blown-out highlights, blinding white bloom, deformed anatomy, unnatural balance, blurry face, low quality";function $u(r,c,d="",u=""){const m=`${u} ${d}`.toLowerCase(),p=/\b(leap|jump|combat|climax|explosion|burst|eruption|orbit|flash|zoom|lightning|sakuga|strike|attack|boss|colossus|supernova|portal)\b/.test(m);return c<=1?p?{beatRole:"action_climax",physicsProfile:"action",flowShift:8}:{beatRole:"calm_hook",physicsProfile:"calm",flowShift:5}:r===0?{beatRole:"calm_hook",physicsProfile:"calm",flowShift:5}:r===c-1?{beatRole:"warm_payoff",physicsProfile:"calm",flowShift:5}:r===c-2||c>=4&&r===2?{beatRole:"action_climax",physicsProfile:"action",flowShift:8.5}:{beatRole:"escalation",physicsProfile:"action",flowShift:7.8}}function Zr(r){return String(r||"").replace(/data:(video|audio|image)\/[^;\s"']+;base64,[A-Za-z0-9+/=]{120,}/gi,(c,d)=>`data:${String(d).toLowerCase()}/...;base64,[BASE64_OMITTED:${c.length}chars]`).replace(/"video_url"\s*:\s*"data:[^"]{120,}"/gi,'"video_url":"[VIDEO_DATA_URL_OMITTED]"')}function wh(r,c,d){var p;const u=[(p=r.shots[c])==null?void 0:p.negativePrompt,r.negativePrompt,os[d].defaultNegative,vh].filter(Boolean).join(", "),m=new Set;return u.split(",").map(S=>S.trim()).filter(S=>{const T=S.toLowerCase();return!T||m.has(T)?!1:(m.add(T),!0)}).join(", ")}function wb(r,c){var S;const d=r.shots[r.shots.length-1],u=r.mode==="full_90s"&&!!(d!=null&&d.lastFrameRef),m=[`=== Kling 4.5 Fallback Pack • ${r.episodeCode} (${r.title}) ===`,`Mode: ${r.mode==="teaser_15s"?"Teaser 15s (Text-to-Video)":"Full Episode (Multi-Part Auto-Chaining)"}`,`Character Anchor Lock: ${((S=r.characterAnchorLock)==null?void 0:S.trim())||"(not specified)"}`,`Character Anchor Image: ${r.characterAnchorImage?"Attached (use as Omni/Ref face anchor)":"None"}`,`Frame Policy: Early/Mid shots = First Frame ONLY (NO Last Frame) | Final shot = ${u?"Last Frame Anchor LOCKED":"No Last Frame attached"}`],p=r.shots.map((T,M)=>{const w=M===r.shots.length-1,h=r.mode==="teaser_15s"?"[T2V — No Frames]":w&&T.lastFrameRef?"[FINAL LAST FRAME LOCKED]":"[First Frame ONLY — NO Last Frame]";return`===== Shot ${M+1}/${r.shots.length} (${T.durationSec}s) ${h} =====
${yh(r,M,c)}

Negative: ${wh(r,M,c)}`}).join(`

`);return`${m.join(`
`)}

${p}`}function cs(r,c){const d=r.episodeCode.toUpperCase(),u=d.match(/EP\.?\s*0?(\d+)/);return c.find(m=>m.code.toUpperCase()===d)||(u?c.find(m=>m.code.toUpperCase()===`EP.${u[1].padStart(2,"0")}`):void 0)||(d.includes("XMAS")?c.find(m=>m.code.toUpperCase().includes("XMAS")):void 0)}function Sb(r){var m;let c=0;const d=r.shots.map((p,S)=>{const T=c;return c+=p.durationSec,{id:p.id,order:S+1,startSec:T,endSec:c,camera:p.camera,action:p.prompt,audioCue:p.audioCue}}),u=new Date().toISOString();return{id:`seq_v4_${r.id}`,projectId:"proj_guardian_cats",episodeCode:r.episodeCode,sceneCode:r.mode==="teaser_15s"?"TEASER":"FULL",sequenceRole:r.mode==="teaser_15s"?"teaser":"custom",sequenceOrder:0,title:r.title,status:"scripted",styleProfileId:"style_gc_4pillar",castIds:[],locationId:"",propIds:[],targetModel:"comfyui_cinema_ensemble",promptMode:"precision",durationSec:c,aspectRatio:"9:16",firstFrameUrl:r.mode==="teaser_15s"?"":((m=r.shots[0])==null?void 0:m.imageRef)||"",lastFrameUrl:"",shots:d,audioStrategy:"native_first",dialogues:[],bgmCue:"",sfxCues:[],compiledPrompt:"",createdAt:u,updatedAt:u}}function Eb(r,c){const d=Sb(r),u=[hh,r.globalPrompt,...r.shots.map(p=>`(${p.camera}) ${p.prompt}
Audio: ${p.audioCue}`)].filter(Boolean).join(`

`),m={...cs(r,c)||{},...r.episodeMeta||{}};return fb(d,u,m)}function Nb(r,c){const u={...cs(r,c)||{},...r.episodeMeta||{}},m=(u.code||r.episodeCode).toUpperCase().replace(/\s*•.*$/,""),p=c.filter(T=>T.id!==u.id&&T.code.toUpperCase().replace(/\s*•.*$/,"")!==m);u.code||(u.code=r.episodeCode),u.id||(u.id=`cand_${r.id}`);const S=["settingAndWeather","humanAndTrauma","catBreedAndPersonality","signatureAura","threatAndSymbolism","combatStyle","endingResolution"].some(T=>Qt(u[T]));return{conflicts:S?pb(u,p):[],candidate:S?u:void 0,historyCodes:p.map(T=>T.code)}}const ni="https://pirapongart042--anidirector-comfyui-cinema-web.us-east.modal.run";function Kr(r){return r.trim().replace(/\/+$/,"").replace(/\/(health|generate|render-cut)(\/.*)?$/i,"")}const Bl={modal_http:"Modal HTTP Endpoint",runpod_serverless:"RunPod Serverless API",custom_comfyui:"Custom ComfyUI URL"},Ab={modal_http:ni,runpod_serverless:"Endpoint ID หรือ https://api.runpod.ai/v2/<id>",custom_comfyui:"https://<your-comfyui-host>:8188"};class ct extends Error{constructor(d,u){super(d);E_(this,"raw");this.raw=u}}async function Pt(r,c={},d=3e4){const u=new AbortController,m=window.setTimeout(()=>u.abort(),d);try{const p=await fetch(r,{...c,signal:u.signal,cache:"no-store"}),S=await p.text();let T=null;try{T=S?JSON.parse(S):null}catch{T=null}return{ok:p.ok,status:p.status,json:T,text:S}}catch(p){const S=p instanceof Error?p.name:"",T=p instanceof Error?p.message:String(p);throw S==="AbortError"?new ct(`หมดเวลารอ (${Math.round(d/1e3)} วินาที)`,`${r}
AbortError timeout ${d}ms`):new ct("เชื่อมต่อไม่ได้ (เครือข่าย/CORS/URL ผิด) — ถ้าเป็น Modal ให้ใช้ modal_worker.py จากแอปนี้ซึ่งเปิด CORS ไว้แล้ว",`${r}
${S}: ${T}`)}finally{window.clearTimeout(m)}}function td(r){return r.trim().replace(/\/+$/,"")}function ad(r){const c=r.match(/v2\/([A-Za-z0-9_-]+)/);return(c?c[1]:r.trim()).replace(/\/.*$/,"")}function Ma(r){const c={"Content-Type":"application/json"};return r.trim()&&(c.Authorization=`Bearer ${r.trim()}`),c}function Dt(r,c){return`${r} → HTTP ${c.status}
${Zr(c.text).slice(0,1500)}`}function Yu(r,c){return r.endpoint.trim()?r.mode!=="runpod_serverless"&&!/^https?:\/\//i.test(r.endpoint.trim())?"Endpoint ต้องขึ้นต้นด้วย https://":r.mode==="runpod_serverless"&&!c.trim()?"RunPod ต้องใช้ API Key":null:"กรุณากรอก Endpoint URL ก่อน"}async function Tb(r,c){var S,T,M;const d=Yu(r,c);if(d)throw new ct(d,d);if(r.mode==="modal_http"){const w=Kr(r.endpoint);let h=await Pt(`${w}/health`,{method:"GET",headers:c.trim()?{Authorization:`Bearer ${c.trim()}`}:{}},45e3),g="GET /health";if((h.status===404||h.status===405)&&(h=await Pt(w,{method:"POST",headers:Ma(c),body:JSON.stringify({action:"health"})},45e3),g="POST health"),!h.ok||!((S=h.json)!=null&&S.ok))throw new ct(h.status===401?"API Key ไม่ถูกต้อง (401)":`Modal ตอบกลับผิดปกติ (HTTP ${h.status})`,Dt(g,h));const k=h.json.ffmpeg_ready===!0?" • FFmpeg พร้อม":"";return{detail:`Modal${h.json.version?` v${String(h.json.version)}`:""} พร้อม • GPU ${String(h.json.gpu||"?")} • scale-to-zero ${String(h.json.scaledown_window_sec??"?")}s${k}`,raw:Dt(g,h)}}if(r.mode==="runpod_serverless"){const h=`https://api.runpod.ai/v2/${ad(r.endpoint)}/health`,g=await Pt(h,{headers:Ma(c)},3e4);if(!g.ok)throw new ct(g.status===401?"RunPod API Key ไม่ถูกต้อง (401)":`RunPod ตอบกลับ HTTP ${g.status}`,Dt("GET health",g));const k=((T=g.json)==null?void 0:T.workers)||{};return{detail:`RunPod พร้อม • workers idle ${String(k.idle??0)} / running ${String(k.running??0)}`,raw:Dt("GET health",g)}}const u=`${td(r.endpoint)}/system_stats`,m=await Pt(u,{headers:c?Ma(c):{}},2e4);if(!m.ok||!m.json)throw new ct(`ComfyUI ตอบกลับ HTTP ${m.status}`,Dt("GET /system_stats",m));const p=m.json.devices||[];return{detail:`ComfyUI พร้อม • ${String(((M=p[0])==null?void 0:M.name)||"GPU")}`,raw:Dt("GET /system_stats",m)}}function Mu(r){if(!r)return"";if(/^(data:|https?:)/i.test(r))return r;try{return new URL(r,window.location.href).toString()}catch{return r}}function Sh(r,c,d,u,m,p="ultra_cinema_95",S){const T=r.shots[c],M=(S==null?void 0:S.autoChainLastFrame)??!0,w=d==="ai_short_drama_real",h=(S==null?void 0:S.enableAnimeLora)??!w,g=(S==null?void 0:S.autoKeyframe)??!w,k=(S==null?void 0:S.foleyEngine)??"mmaudio_v2",X=p==="ultra_cinema_95",P=p==="cinema_pro",Z=X?.65:.7,$=typeof(S==null?void 0:S.animeLoraStrength)=="number"&&Number.isFinite(S.animeLoraStrength)?Math.max(0,Math.min(1,S.animeLoraStrength)):Z,O=$u(c,r.shots.length,T.prompt,T.camera),q=M&&c>0&&!!m,W=q?m:T.imageRef&&Mu(T.imageRef)||null,ie=T.lastFrameRef&&Mu(T.lastFrameRef)||null,ee=!!ie;return{action:"render_shot",job_id:r.id,episode_code:r.episodeCode,style_profile:d,engine:u,quality_tier:p,mode:r.mode,shot_index:c,shot_count:r.shots.length,beat_role:O.beatRole,physics_profile:O.physicsProfile,auto_keyframe:g,prompt:yh(r,c,d),negative_prompt:wh(r,c,d),duration_sec:T.durationSec,fps:24,aspect_ratio:"9:16",enable_anime_lora:h,anime_lora_strength:$,use_lightx2v:P,lightx2v_strength:P?.8:0,sampling_steps:X?24:8,high_cfg:X?4.5:2,low_cfg:X?4:1.5,flow_shift:O.flowShift,enable_sage_attention:!0,enable_rife:!0,first_frame:W,last_frame:ie,lock_last_frame:ee,character_anchor_lock:(r.characterAnchorLock||"").trim(),character_anchor_image:r.characterAnchorImage&&Mu(r.characterAnchorImage)||null,chain:{enabled:q,previous_last_frame_url:q?m:null},audio:{cue:T.audioCue,foley_engine:k,hunyuan_foley:k==="hunyuan_foley_xl",ace_step_music:!0,strategic_silence:null},pipeline:{wan22_anisora_lightx2v:!0,ltx25_retake_gate:!0,minimax_h3_omni_ref:!0,rife_24fps_cadence:!0,safe_zone_bottom_pct:20}}}async function jb(r,c,d,u){var w;const m=Kr(r.endpoint);if(!m||!/^https?:\/\//i.test(m))throw new ct("กรุณาตั้งค่า Modal Endpoint URL (ขึ้นต้นด้วย https://) ก่อน","Empty endpoint");u==null||u("กำลังส่งคิว 15s Multi-Shot Master ไปยัง Modal L40S...");const p=await Pt(`${m}/render-multishot`,{method:"POST",headers:Ma(c),body:JSON.stringify(d)},9e4),S=String(((w=p.json)==null?void 0:w.call_id)||"");if(!p.ok||!S)throw new ct(`Modal ไม่รับคิว Multi-Shot (HTTP ${p.status})`,Dt("POST /render-multishot",p));const T=Date.now(),M=T+2700*1e3;for(;Date.now()<M;){await new Promise(X=>window.setTimeout(X,5e3));const h=Math.round((Date.now()-T)/1e3);u==null||u(`กำลังสร้าง Keyframes + เรนเดอร์ 4 ช็อต + MMAudio V2 + ACE-Step + 1080p... (${h}s)`);const g=await Pt(`${m}/render-multishot/${encodeURIComponent(S)}`,{method:"GET",headers:c.trim()?{Authorization:`Bearer ${c.trim()}`}:{}},45e3);if(!g.ok)continue;const k=g.json||{};if(k.status==="done"&&(k.stream_url||k.output_filename)){const X=k.output_filename?String(k.output_filename):void 0,P=String(k.stream_url||k.output_url||(X?`${m}/outputs/${encodeURIComponent(X)}`:"")),Z=String(k.download_url||(P?`${P}?download=1`:""));return{outputFilename:X,streamUrl:P,downloadUrl:Z,durationSec:Number(k.duration_sec||0),sizeBytes:Number(k.size_bytes||0),resolution:String(k.resolution||"1080x1920"),multishotCount:Number(k.multishot_count||0),appliedFx:Array.isArray(k.applied_fx)?k.applied_fx:[],raw:Zr(JSON.stringify(k,null,2))}}if(k.status==="error"||k.ok===!1)throw new ct(String(k.error||"Multi-Shot render failed"),Dt("GET /render-multishot/{call_id}",g))}throw new ct("หมดเวลารอผลลัพธ์ 15s Multi-Shot Master จาก Modal",`Timeout call_id=${S}`)}function Lu(r,c){const d=JSON.parse(r);delete d._meta;for(const u of Object.values(d)){const m=(u==null?void 0:u.inputs)||{};typeof m.prompt=="string"&&(m.prompt=c.prompt),typeof m.text=="string"&&(m.text=c.prompt),typeof m.duration_sec=="number"&&(m.duration_sec=c.duration_sec)}return d}async function Cb(r,c,d,u){var S,T,M;if(r.mode==="modal_http"){const w=Kr(r.endpoint),h=JSON.stringify({action:"submit",input:d,workflow:Lu(u,d)});let g=await Pt(`${w}/generate`,{method:"POST",headers:Ma(c),body:h},6e4),k="POST /generate";(g.status===404||g.status===405)&&(g=await Pt(w,{method:"POST",headers:Ma(c),body:h},6e4),k="POST submit");const X=String(((S=g.json)==null?void 0:S.call_id)||"");if(!g.ok||!X)throw new ct(`Modal ไม่รับงาน (HTTP ${g.status})`,Dt(k,g));return{remoteId:X,raw:Dt(k,g)}}if(r.mode==="runpod_serverless"){const w=ad(r.endpoint),h=await Pt(`https://api.runpod.ai/v2/${w}/run`,{method:"POST",headers:Ma(c),body:JSON.stringify({input:{...d,workflow:Lu(u,d)}})},6e4),g=String(((T=h.json)==null?void 0:T.id)||"");if(!h.ok||!g)throw new ct(`RunPod ไม่รับงาน (HTTP ${h.status})`,Dt("POST /run",h));return{remoteId:g,raw:Dt("POST /run",h)}}const m=await Pt(`${td(r.endpoint)}/prompt`,{method:"POST",headers:c?Ma(c):{"Content-Type":"application/json"},body:JSON.stringify({prompt:Lu(u,d),client_id:`anidirector_${d.job_id}`})},6e4),p=String(((M=m.json)==null?void 0:M.prompt_id)||"");if(!m.ok||!p)throw new ct(`ComfyUI ไม่รับ workflow (HTTP ${m.status}) — ตรวจว่าติดตั้ง custom nodes ครบ`,Dt("POST /prompt",m));return{remoteId:p,raw:Dt("POST /prompt",m)}}function H_(r,c="video/mp4"){const d=r.replace(/^data:[^;]+;base64,/,""),u=atob(d),m=new Uint8Array(u.length);for(let p=0;p<u.length;p++)m[p]=u.charCodeAt(p);return URL.createObjectURL(new Blob([m],{type:c}))}async function Db(r,c,d){var w,h,g,k,X,P,Z,$;if(r.mode==="modal_http"){const O=Kr(r.endpoint);let q=await Pt(`${O}/generate/${encodeURIComponent(d)}`,{method:"GET",headers:c.trim()?{Authorization:`Bearer ${c.trim()}`}:{}},45e3),W="GET /generate/{call_id}";(q.status===404||q.status===405)&&(q=await Pt(O,{method:"POST",headers:Ma(c),body:JSON.stringify({action:"status",call_id:d})},45e3),W="POST status");const ie=Dt(W,q),ee=String(((w=q.json)==null?void 0:w.status)||"");return q.ok?ee==="done"&&((h=q.json)!=null&&h.video_url)?{state:"done",videoUrl:String(q.json.video_url),lastFrameUrl:String(q.json.last_frame_url||""),raw:ie}:ee==="error"?{state:"error",error:String(((g=q.json)==null?void 0:g.error)||"worker error"),raw:ie}:{state:"running",raw:ie}:{state:"error",error:`HTTP ${q.status}`,raw:ie}}if(r.mode==="runpod_serverless"){const O=ad(r.endpoint),q=await Pt(`https://api.runpod.ai/v2/${O}/status/${d}`,{headers:Ma(c)},3e4),W=Dt("GET /status",q),ie=String(((k=q.json)==null?void 0:k.status)||"");if(!q.ok)return{state:"error",error:`HTTP ${q.status}`,raw:W};if(ie==="COMPLETED"){const ee=((X=q.json)==null?void 0:X.output)||{},ge=ee.images||[],re=ee.video_url?String(ee.video_url):ee.video_base64?H_(String(ee.video_base64)):(P=ge[0])!=null&&P.data?H_(String(ge[0].data),String(ge[0].filename||"").endsWith(".mp4")?"video/mp4":"video/webm"):"";return re?{state:"done",videoUrl:re,lastFrameUrl:String(ee.last_frame_url||""),raw:W}:{state:"error",error:"COMPLETED แต่ไม่พบไฟล์วิดีโอใน output",raw:W}}return ie==="FAILED"||ie==="CANCELLED"||ie==="TIMED_OUT"?{state:"error",error:`${ie}: ${String(((Z=q.json)==null?void 0:Z.error)||"")}`,raw:W}:{state:"running",raw:W}}const u=td(r.endpoint),m=await Pt(`${u}/history/${d}`,{headers:c?Ma(c):{}},3e4),p=Dt("GET /history",m);if(!m.ok)return{state:"error",error:`HTTP ${m.status}`,raw:p};const S=(($=m.json)==null?void 0:$[d])||null;if(!S)return{state:"running",raw:p};const T=S.status||{};if(T.status_str==="error")return{state:"error",error:"ComfyUI execution error",raw:p};const M=S.outputs||{};for(const O of Object.values(M)){const W=[].concat(O.gifs||[],O.videos||[]).find(ie=>/\.(mp4|webm|mov)$/i.test(String(ie.filename||"")));if(W){const ie=new URLSearchParams({filename:String(W.filename),subfolder:String(W.subfolder||""),type:String(W.type||"output")});return{state:"done",videoUrl:`${u}/view?${ie.toString()}`,raw:p}}}return T.completed?{state:"error",error:"เสร็จแต่ไม่พบไฟล์วิดีโอ (ต้องมี node บันทึก .mp4)",raw:p}:{state:"running",raw:p}}async function kb(r){const c=r.trim();if(!c)throw new ct("กรุณาใส่ Apps Script Webhook URL ก่อน","Empty webhookUrl");if(!/^https:\/\//i.test(c))throw new ct("Apps Script URL ต้องขึ้นต้นด้วย https://",c);const d=c.includes("?")?"&":"?",u=await Pt(`${c}${d}images=1&_t=${Date.now()}`,{method:"GET"},3e4),m=Dt("GET Apps Script Bridge",u);if(!u.ok||!u.json)throw new ct(`Apps Script ตอบกลับ HTTP ${u.status}`,m);if(u.json.ok===!1)throw new ct(String(u.json.error||"Apps Script error"),m);const p=[];if(Array.isArray(u.json.jobs)&&u.json.jobs.length>0){const T=[...u.json.jobs].sort((M,w)=>String(w.modifiedTime||"").localeCompare(String(M.modifiedTime||"")));for(const M of T){const w=M.data&&typeof M.data=="object"?M.data:M;try{p.push($r(w,String(M.fileName||"bridge_job.json")))}catch{}}}else(Array.isArray(u.json.shots)||u.json.episode)&&p.push($r(u.json,"apps_script_job.json"));const S=Array.isArray(u.json.bridgeFiles)?u.json.bridgeFiles.length:p.length;if(p.length===0)throw new ct("เชื่อม Apps Script สำเร็จ แต่ไม่พบไฟล์ Job .json ในโฟลเดอร์",m);return{jobs:p,bridgeFilesCount:S,raw:m}}async function Ob(r){if(r.startsWith("data:")){const p=r.match(/^data:([^;]+);base64,(.*)$/s);if(!p)throw new Error("รูปแบบ data URL ของวิดีโอไม่ถูกต้อง");return{mimeType:p[1]||"video/mp4",base64:p[2]}}const c=await fetch(r);if(!c.ok)throw new Error(`อ่านไฟล์วิดีโอไม่สำเร็จ (HTTP ${c.status})`);const d=await c.blob(),m=(await new Promise((p,S)=>{const T=new FileReader;T.onload=()=>p(String(T.result||"")),T.onerror=()=>S(new Error("แปลงไฟล์วิดีโอเป็น Base64 ไม่สำเร็จ")),T.readAsDataURL(d)})).match(/^data:([^;]+);base64,(.*)$/s);if(!m)throw new Error("ไม่สามารถถอดรหัส Base64 ได้");return{mimeType:d.type||m[1]||"video/mp4",base64:m[2]}}async function Rb(r,c){const d=r.trim();if(!d)throw new ct("ยังไม่ตั้งค่า Apps Script Webhook URL","Empty webhookUrl");if(!/^https:\/\//i.test(d))throw new ct("Apps Script URL ต้องขึ้นต้นด้วย https://",d);const u=d.includes("?")?"&":"?",m=new URLSearchParams({action:"list_outputs",_t:String(Date.now())});m.set("outputsFolderId",c);const p=await Pt(`${d}${u}${m.toString()}`,{method:"GET"},3e4),S=Dt("GET Apps Script list_outputs",p);if(!p.ok||!p.json)throw new ct(`Apps Script ตอบกลับ HTTP ${p.status}`,S);if(p.json.ok===!1)throw new ct(String(p.json.error||"Apps Script error"),S);if(!Array.isArray(p.json.outputs))throw new ct("Apps Script เวอร์ชันเดิมยังไม่รองรับ action=list_outputs — กรุณาอัปเดตโค้ดเป็น v4.3.0 แล้ว Deploy New version",S);return{outputs:p.json.outputs,outputsFolderName:p.json.outputsFolderName?String(p.json.outputsFolderName):void 0,raw:S}}async function Eh(r,c){const d=r.trim();if(!d)throw new ct("ยังไม่ตั้งค่า Apps Script Webhook URL — กรุณาวาง URL (/exec) ก่อนจึงจะอัปโหลดเข้า Google Drive ได้จริง","Empty webhookUrl");if(!/^https:\/\//i.test(d))throw new ct("Apps Script URL ต้องขึ้นต้นด้วย https://",d);const{base64:u,mimeType:m}=await Ob(c.videoUrl),p=u.length*.75/(1024*1024);if(p>25)throw new ct(`ไฟล์ใหญ่ ${p.toFixed(1)} MB เกินขีดจำกัด Apps Script Web App (~25 MB) — กรุณาดาวน์โหลดแล้วอัปโหลดลง AniDirector_Outputs โดยตรง`,`size=${p.toFixed(1)}MB`);const S=JSON.stringify({action:"upload_output",outputsFolderId:c.outputsFolderId||void 0,fileName:c.fileName,mimeType:m,base64:u,resolution:c.resolution||"1080x1920",durationSec:c.durationSec||0,episodeCode:c.episodeCode||""}),T=await Pt(d,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:S},12e4),M=Dt("POST Apps Script upload_output",T);if(!T.ok||!T.json)throw new ct(`อัปโหลดเข้า Apps Script ไม่สำเร็จ (HTTP ${T.status})`,M);if(T.json.ok===!1||!T.json.file)throw new ct(String(T.json.error||"Apps Script ยังไม่รองรับ upload_output — กรุณาอัปเดตเป็น v4.3.0 แล้ว Deploy New version"),M);return{file:T.json.file,raw:M}}const Nh=JSON.stringify({title:"EP.04 • Clockwork Deadline (Teaser 15s)",episode_code:"EP.04",mode:"teaser_15s",prompt:"Vertical 9:16 theatrical anime teaser, rainy Tokyo 1K apartment transforming into floating clockwork cathedral above amber cloud sea.",negative_prompt:"armor, clothes, hat, bipedal human stance, text, subtitles, watermark",retention_hooks:["0:00 — กาแฟกระเพื่อมรุนแรง + แมวส้มกะพริบตาเบื่อโลก","0:03 — อุ้งเท้าเดียวหยุดแผ่นหินนาฬิกายักษ์กลางอากาศ","0:07 — 3 AM Zoomies พุ่งชนพอร์ทัลสุริยะทั่วท้องฟ้า","0:12 — จบเช้าอบอุ่น เผื่อพื้นที่เงาล่าง 20%"],shots:[{camera:"Macro Close-Up -> Deadpan Reveal",prompt:"Rainy night Japanese apartment desk, exhausted woman sleeping beside cluttered papers. Heavy invisible pressure ripples dark coffee. Chubby orange tabby cat (100% natural feline, no outfits) opens glowing molten-gold eyes with an unimpressed deadpan blink.",negative_prompt:"dialogue, speech bubble, clothes",duration:3,image_ref:"",audio_cue:"Rain ambience + strategic silence 0:02-0:03.4 + sub-bass gravity thud"},{camera:"Low-Angle Clash",prompt:"Bronze Roman-numeral rift opens overhead. Towering Clockwork Stone Colossus drops a blazing basalt slab. The orange cat hops onto the desk and halts the falling slab mid-air with one plump paw, erupting in golden astrolabe shockwaves across the room.",negative_prompt:"shatter, disintegrate, destroy",duration:4,image_ref:"",audio_cue:"Cathedral clock ticks + heavy brass hit + cheeky golden chime"},{camera:"3D Sakuga Tracking Orbit",prompt:"Cut to crumbling clockwork cathedral floating above a burning amber cloud sea. The chubby orange cat ricochets through dozens of golden Solar Gravity portals at blinding speed around the staggering Colossus, shaking the entire skyline before a radiant horizon finisher.",negative_prompt:"blurry, low fps",duration:5,image_ref:"",audio_cue:"Heroic orchestral ostinato crescendo + roaring solar wind"},{camera:"Gentle Morning Hold",prompt:"Warm sunrise fills the quiet apartment. Woman wakes peacefully smiling as the orange cat curls beside her laptop, purring softly. Clean warm shadowed space along the bottom 20% of the 9:16 frame.",negative_prompt:"text, logo",duration:3,image_ref:"",audio_cue:"Soft solo piano + gentle happy cat purring"}]},null,2),Mb=JSON.stringify({title:"AI Short Drama • Rainy Rooftop Secret (EP.01)",episode_code:"DRAMA-01",mode:"full_90s",prompt:"Photorealistic vertical 9:16 Thai-inspired cinematic short drama, wet Bangkok rooftop neon reflections at midnight, consistent actress identity in charcoal trench coat.",negative_prompt:"anime, cartoon, plastic skin, face morphing, watermark, subtitles",retention_hooks:["0:00 — เสียงวางซองเอกสารกลางฝน + สายตาตกใจ","0:05 — พระเอกหันกลับมาพร้อมประโยคหักมุมทางสายตา","0:10 — ลิฟต์เปิดออกพบพยานคนที่สาม"],shots:[{camera:"Tight Close-Up Push-In",prompt:"Midnight rainy Bangkok rooftop overlooking bokeh city lights. A young woman in a charcoal trench coat stares down at a soaked white envelope trembling in her hands. Neon cyan and amber reflections glint on wet concrete.",negative_prompt:"extra fingers, distorted face",duration:5,image_ref:"",audio_cue:"Heavy midnight rain + distant traffic hum + low cello drone"},{camera:"Over-the-Shoulder Reverse",prompt:"She turns sharply as footsteps stop behind her. A man in a dark suit stands under a clear umbrella, expression calm and conflicted as rain streams down the edges.",negative_prompt:"identity drift, blurry face",duration:5,image_ref:"",audio_cue:"Footsteps on puddle + sudden music pause + heartbeat thump"},{camera:"Slow Pull-Back Cliffhanger",prompt:"The rooftop steel door swings open revealing glowing amber hallway light and a silhouette holding a phone recording the moment. Clean darker bottom 20% safe zone.",negative_prompt:"watermark, text overlay",duration:5,image_ref:"",audio_cue:"Creaking metal door + dramatic piano hit + fading rain"}]},null,2);var ld=nh();const Ah=({mode:r,variant:c="hybrid",className:d="",interactive:u=!1,intensity:m=1,onAwakenTap:p})=>{const S=U.useRef(null),T=U.useRef({x:.5,y:.5,energy:0});U.useEffect(()=>{const w=S.current;if(!w)return;const h=w.getContext("2d");if(!h)return;const g=typeof window<"u"&&window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;let k=300,X=300,P=1;const Z=()=>{const Ae=w.getBoundingClientRect();k=Math.max(120,Math.round(Ae.width)),X=Math.max(120,Math.round(Ae.height)),P=Math.min(2,window.devicePixelRatio||1),w.width=Math.round(k*P),w.height=Math.round(X*P),h.setTransform(P,0,0,P,0,0)};Z();const $=typeof ResizeObserver<"u"?new ResizeObserver(Z):null;$==null||$.observe(w);const O=r==="ambient"?95:r==="orb"?140:r==="bloom"?220:210,q=Array.from({length:O},(Ae,we)=>({theta:we/O*Math.PI*2*5+Math.random()*.4,phi:Math.acos(2*Math.random()-1),radius:.55+Math.random()*.65,speedTheta:(.002+Math.random()*.0045)*(we%2===0?1:-1),speedPhi:.001+Math.random()*.0025,size:r==="ambient"?.9+Math.random()*1.4:.7+Math.random()*1.7,tone:we%2===0?"ice":"gold",alpha:r==="ambient"?.25+Math.random()*.45:.3+Math.random()*.65}));if(r==="orb"&&c==="hybrid"){const we=Math.PI*(3-Math.sqrt(5));for(let Re=0;Re<260;Re++){const Te=1-Re/259*2,ce=Math.acos(Math.max(-1,Math.min(1,Te))),Ye=we*Re,Ee=.86+.14*Math.sin(ce*5+Ye*2);q.push({theta:Ye,phi:ce,radius:Ee,speedTheta:.0038,speedPhi:0,size:Re%11===0?1.55:.92,tone:Re%5===0?"gold":"ice",alpha:Re%11===0?.88:.52,isLattice:!0})}}const W=r==="ambient"?4:r==="orb"?11:r==="bloom"?16:13;let ie=0,ee=Math.random()*12;const ge=Ae=>{g||(ee+=Ae*(r==="assembling"?1.55:r==="bloom"?.95:.72));const we=T.current;we.energy=Math.max(0,we.energy-Ae*1.35);const Re=1+we.energy*.85;h.clearRect(0,0,k,X);const Te=k*.5,ce=X*.5,Ye=Math.min(k,X),Ee=r==="ambient"?Math.max(k,X)*.44:r==="bloom"?Ye*.42:r==="assembling"?Ye*.36:Ye*.33;h.save(),h.globalCompositeOperation="lighter";const Y=(.95+Math.sin(ee*1.7)*.08+we.energy*.28)*m,de=h.createRadialGradient(Te-Ee*.14,ce+Ee*.05,2,Te,ce,Ee*1.15*Y);de.addColorStop(0,`rgba(138, 216, 232, ${r==="ambient"?.06:.28})`),de.addColorStop(.45,`rgba(138, 216, 232, ${r==="ambient"?.025:.09})`),de.addColorStop(1,"rgba(3, 6, 12, 0)"),h.fillStyle=de,h.beginPath(),h.arc(Te,ce,Ee*1.15*Y,0,Math.PI*2),h.fill();const ne=h.createRadialGradient(Te+Ee*.18,ce-Ee*.12,2,Te,ce,Ee*.98*Y);ne.addColorStop(0,`rgba(228, 192, 142, ${r==="ambient"?.055:.24})`),ne.addColorStop(.5,`rgba(228, 192, 142, ${r==="ambient"?.02:.07})`),ne.addColorStop(1,"rgba(3, 6, 12, 0)"),h.fillStyle=ne,h.beginPath(),h.arc(Te,ce,Ee*.98*Y,0,Math.PI*2),h.fill();const Oe=r==="ambient"?56:74;for(let Q=0;Q<W;Q++){const fe=Q%2===0,He=Q/W*Math.PI*2,Ze=2+Q%3,x=3+(Q+1)%2,I=r==="assembling"?.42:r==="bloom"?.34:.26,le=r==="ambient"?.075:r==="bloom"?.16:.22;h.beginPath();for(let J=0;J<=Oe;J++){const he=J/Oe*Math.PI*2,te=ee*(.55+Q%4*.11)+He,ye=1+I*Math.sin(he*x-te)+we.energy*.22*Math.cos(he*3+ee*4),se=Math.cos(he+te*.35)*ye,xe=Math.sin(he*Ze*.5+He*.7+ee*.28)*(.72+I*.55*Math.cos(he-te)),tt=Math.sin(he+te*.35)*ye,_t=.42+Math.sin(ee*.24+Q)*.18,ht=xe*Math.cos(_t)-tt*Math.sin(_t),y=2.8/(2.8+(xe*Math.sin(_t)+tt*Math.cos(_t))*.75),H=Te+se*Ee*Re*y,oe=ce+ht*Ee*Re*y;J===0?h.moveTo(H,oe):h.lineTo(H,oe)}h.strokeStyle=fe?`rgba(228, 192, 142, ${Math.min(.65,le*(1+we.energy*.6))})`:`rgba(138, 216, 232, ${Math.min(.68,le*(1.05+we.energy*.6))})`,h.lineWidth=r==="ambient"?.85:.75+Q%3*.25,h.stroke()}for(let Q=0;Q<q.length;Q++){const fe=q[Q];g||(fe.theta+=fe.speedTheta*(r==="assembling"?1.85:1),fe.isLattice||(fe.phi+=Math.sin(ee+Q)*fe.speedPhi*.25));const He=Ee*fe.radius*(fe.isLattice?.96+Math.sin(ee*1.1+fe.phi*4)*.055:r==="ambient"?1.25:1.02+Math.sin(ee*1.4+Q)*.08)*(1+we.energy*.34),Ze=He*Math.sin(fe.phi)*Math.cos(fe.theta),x=He*Math.cos(fe.phi)*(r==="ambient"?.85:.92),le=3/(3+He*Math.sin(fe.phi)*Math.sin(fe.theta)/Math.max(Ee,1)),J=Te+Ze*le,he=ce+x*le,te=fe.alpha*Math.max(.18,Math.min(1,le*(fe.isLattice?.88:.78)));h.fillStyle=fe.tone==="gold"?`rgba(244, 215, 173, ${te})`:`rgba(176, 232, 245, ${te})`,h.beginPath(),h.arc(J,he,fe.size*le,0,Math.PI*2),h.fill()}if(we.energy>.02){const Q=1-we.energy,fe=Ee*(.45+Q*1.15);h.strokeStyle=`rgba(228, 192, 142, ${we.energy*.6})`,h.lineWidth=1.5,h.beginPath(),h.arc(Te,ce,fe,0,Math.PI*2),h.stroke(),h.strokeStyle=`rgba(138, 216, 232, ${we.energy*.5})`,h.lineWidth=1.1,h.beginPath(),h.arc(Te,ce,fe*.8,0,Math.PI*2),h.stroke()}h.restore()};let re=performance.now();const ue=Ae=>{const we=Math.min(.05,Math.max(.001,(Ae-re)/1e3));re=Ae,ge(we),g||(ie=window.requestAnimationFrame(ue))};return ge(.016),g||(ie=window.requestAnimationFrame(ue)),()=>{ie&&window.cancelAnimationFrame(ie),$==null||$.disconnect()}},[r,c,m]);const M=(w,h=!1)=>{if(!u)return;const g=w.currentTarget.getBoundingClientRect();T.current={x:(w.clientX-g.left)/Math.max(g.width,1),y:(w.clientY-g.top)/Math.max(g.height,1),energy:1},h&&p&&p()};return i.jsx("canvas",{ref:S,onPointerDown:w=>M(w,!0),onPointerMove:w=>{u&&w.buttons>0&&M(w,!1)},className:`${u?"cursor-pointer touch-none":"pointer-events-none"} block h-full w-full ${d}`,"aria-hidden":"true"})},Th=({size:r="md",active:c=!0,pulse:d=!0,className:u=""})=>{const m={xs:"h-7 w-7",sm:"h-10 w-10",md:"h-16 w-16",lg:"h-24 w-24",xl:"h-32 w-32"},p={xs:"h-2.5 w-2.5",sm:"h-4 w-4",md:"h-6 w-6",lg:"h-9 w-9",xl:"h-12 w-12"};return i.jsxs("div",{className:`relative inline-flex shrink-0 items-center justify-center ${m[r]} ${u}`,"aria-hidden":"true",children:[i.jsx("span",{className:"absolute inset-0 rounded-full blur-md",style:{background:"radial-gradient(circle, rgba(138,216,232,0.52) 0%, rgba(228,192,142,0.34) 48%, rgba(3,6,12,0) 78%)",animation:c&&d?"orbPulse 2.8s ease-in-out infinite":void 0}}),i.jsxs("svg",{viewBox:"0 0 100 100",className:"absolute inset-0 h-full w-full",style:{animation:c?"orbSpinCW 10s linear infinite":void 0},children:[i.jsx("defs",{children:i.jsxs("linearGradient",{id:"nexusRingGradA",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[i.jsx("stop",{offset:"0%",stopColor:"#8AD8E8",stopOpacity:"0.95"}),i.jsx("stop",{offset:"52%",stopColor:"#E4C08E",stopOpacity:"0.88"}),i.jsx("stop",{offset:"100%",stopColor:"#8AD8E8",stopOpacity:"0.9"})]})}),i.jsx("circle",{cx:"50",cy:"50",r:"46",fill:"none",stroke:"url(#nexusRingGradA)",strokeWidth:"1.9",strokeDasharray:"38 12 10 14",strokeLinecap:"round"}),i.jsx("ellipse",{cx:"50",cy:"50",rx:"42",ry:"28",fill:"none",stroke:"#E4C08E",strokeOpacity:"0.45",strokeWidth:"0.9",transform:"rotate(-24 50 50)"}),i.jsx("circle",{cx:"50",cy:"4",r:"2.6",fill:"#8AD8E8"}),i.jsx("circle",{cx:"96",cy:"50",r:"2.1",fill:"#E4C08E"})]}),i.jsxs("svg",{viewBox:"0 0 100 100",className:"absolute inset-[13%] h-[74%] w-[74%]",style:{animation:c?"orbSpinCCW 6.2s linear infinite":void 0},children:[i.jsx("circle",{cx:"50",cy:"50",r:"42",fill:"none",stroke:"#E4C08E",strokeOpacity:"0.82",strokeWidth:"1.6",strokeDasharray:"24 10 6 12",strokeLinecap:"round"}),i.jsx("circle",{cx:"50",cy:"50",r:"30",fill:"none",stroke:"#8AD8E8",strokeOpacity:"0.55",strokeWidth:"1.2",strokeDasharray:"8 8"}),i.jsx("circle",{cx:"50",cy:"8",r:"2.4",fill:"#F4D7AD"})]}),i.jsx("span",{className:`relative rounded-full bg-gradient-to-br from-[#DDF6FB] via-[#8AD8E8] to-[#E4C08E] shadow-[0_0_18px_rgba(138,216,232,0.85)] ${p[r]}`,style:{animation:c?"orbPulse 2.4s ease-in-out infinite":void 0},children:i.jsx("span",{className:"absolute inset-[22%] rounded-full bg-white/90"})})]})},ri=({className:r="",colorClass:c="text-[#8AD8E8]/55"})=>i.jsxs("div",{className:`pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] ${r}`,"aria-hidden":"true",children:[i.jsxs("svg",{className:`absolute left-1.5 top-1.5 h-5 w-5 ${c}`,viewBox:"0 0 24 24",fill:"none",children:[i.jsx("path",{d:"M1 12V3a2 2 0 0 1 2-2h9",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round"}),i.jsx("circle",{cx:"4.5",cy:"4.5",r:"1.1",fill:"#E4C08E",opacity:"0.88"})]}),i.jsxs("svg",{className:`absolute right-1.5 top-1.5 h-5 w-5 -scale-x-100 ${c}`,viewBox:"0 0 24 24",fill:"none",children:[i.jsx("path",{d:"M1 12V3a2 2 0 0 1 2-2h9",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round"}),i.jsx("circle",{cx:"4.5",cy:"4.5",r:"1.1",fill:"#8AD8E8",opacity:"0.88"})]}),i.jsx("svg",{className:"absolute bottom-1.5 left-1.5 h-5 w-5 -scale-y-100 text-[#E4C08E]/45",viewBox:"0 0 24 24",fill:"none",children:i.jsx("path",{d:"M1 12V3a2 2 0 0 1 2-2h9",stroke:"currentColor",strokeWidth:"1.3",strokeLinecap:"round"})}),i.jsx("svg",{className:"absolute bottom-1.5 right-1.5 h-5 w-5 scale-[-1] text-[#8AD8E8]/45",viewBox:"0 0 24 24",fill:"none",children:i.jsx("path",{d:"M1 12V3a2 2 0 0 1 2-2h9",stroke:"currentColor",strokeWidth:"1.3",strokeLinecap:"round"})})]}),Lb=({effectsEnabled:r})=>i.jsxs("div",{className:"pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#03060C]","aria-hidden":"true",children:[i.jsx("div",{className:`absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full blur-[130px] ${r?"nexus-aurora-drift-a":""}`,style:{background:"var(--studio-glow-a)"}}),i.jsx("div",{className:`absolute -right-28 top-16 h-[440px] w-[440px] rounded-full blur-[140px] ${r?"nexus-aurora-drift-b":""}`,style:{background:"var(--studio-glow-b)"}}),i.jsx("div",{className:`absolute bottom-[-120px] left-1/2 h-[320px] w-[480px] -translate-x-1/2 rounded-full blur-[140px] opacity-75 ${r?"nexus-aurora-drift-a":""}`,style:{background:"var(--studio-glow-c)"}}),r&&i.jsx("div",{className:"nexus-fx-only absolute inset-0 opacity-70",children:i.jsx(Ah,{mode:"ambient"})}),i.jsxs("svg",{viewBox:"0 0 360 360",fill:"none",className:`absolute -right-24 -top-20 h-[340px] w-[340px] text-[#8AD8E8] opacity-[0.08] sm:h-[460px] sm:w-[460px] ${r?"animate-[orbSpinCW_88s_linear_infinite]":""}`,children:[i.jsx("circle",{cx:"180",cy:"180",r:"168",stroke:"currentColor",strokeWidth:"0.9",strokeDasharray:"16 10 4 10"}),i.jsx("circle",{cx:"180",cy:"180",r:"134",stroke:"#E4C08E",strokeWidth:"0.8",strokeDasharray:"4 8"}),i.jsx("circle",{cx:"180",cy:"180",r:"98",stroke:"#8AD8E8",strokeWidth:"0.7"}),i.jsx("path",{d:"M180 12v32M180 316v32M12 180h32M316 180h32",stroke:"currentColor",strokeWidth:"1"})]}),i.jsx("div",{className:`cyber-grid-floor ${r?"":"!animate-none opacity-15"}`}),r&&i.jsx("div",{className:"nexus-fx-only absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8AD8E8]/40 to-transparent",style:{animation:"holoScan 9s ease-in-out infinite"}})]}),jh=({active:r=!0,bars:c=8,className:d=""})=>i.jsx("div",{className:`inline-flex items-end gap-[3px] h-4 ${d}`,"aria-hidden":"true",children:Array.from({length:c},(u,m)=>i.jsx("span",{className:"w-[2.5px] origin-bottom rounded-full bg-gradient-to-t from-[#8AD8E8] to-[#E4C08E]",style:{height:`${45+m*19%55}%`,animation:r?`waveBar ${.85+m%4*.2}s ease-in-out ${(m*.1).toFixed(2)}s infinite`:void 0}},m))}),P_=[{label:"Guardian Cats Canon",detail:"Natural Cat Realism Lock"},{label:"9:16 Vertical Lock",detail:"Safe Zone bottom 20%"},{label:"ComfyUI Cinema Ensemble",detail:"5-Stage • 96% vs Kling 4.5"},{label:"24.00fps RIFE Cadence",detail:"1080×1920 • 11.4 Mbps"},{label:"MiniMax H3 Omni-Ref",detail:"33.1B • 9 Img / 3 Audio Ref"},{label:"LTX-2.5 + Retake Gate",detail:"20s + Surgical Window"},{label:"Wan 2.2 AniSora v3.2",detail:"MoE + Lightx2v V2 (4×)"},{label:"HunyuanVideo-Foley",detail:"Frame-synced 44.1kHz SFX"},{label:"ACE-Step 1.5 Music",detail:"Evan Call 4-Stem Bus"},{label:"Strategic Silence 0:02",detail:"-48 dB 4-Act RMS Curve"},{label:"Real-ESRGAN + Auto QC",detail:"realesr-animevideov3"},{label:"Multi-Part Character Lock",detail:"First + Final Last Frame"},{label:"Cloud GPU & Drive Bridge",detail:"Modal / RunPod + Apps Script"}],Ub=({className:r=""})=>i.jsxs("div",{className:`nexus-card space-y-2.5 p-3.5 ${r}`,children:[i.jsxs("div",{className:"flex items-center justify-between gap-2 border-b border-[#8AD8E8]/15 pb-2",children:[i.jsxs("div",{children:[i.jsx("div",{className:"font-mono text-[10px] font-bold tracking-[0.16em] text-[#8AD8E8]",children:"SYSTEM CHECK"}),i.jsx("div",{className:"text-[11px] font-bold text-[#E4C08E]",children:"13 OF 13 PASSED"})]}),i.jsx(jh,{bars:6})]}),i.jsx("div",{className:"grid grid-cols-1 gap-1.5 sm:grid-cols-2",children:P_.map((c,d)=>i.jsxs("div",{className:`flex items-start gap-2 rounded-xl border border-[#8AD8E8]/12 bg-[#040812]/85 px-2.5 py-2 text-left ${d===P_.length-1?"sm:col-span-2":""}`,style:{animation:`checkFadeIn 0.28s ease ${(d*.03).toFixed(2)}s both`},children:[i.jsx(Gl,{className:"mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8AD8E8]"}),i.jsxs("div",{className:"flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5",children:[i.jsx("span",{className:"whitespace-normal break-words text-[11px] font-semibold leading-snug text-slate-100",children:c.label}),i.jsx("span",{className:"whitespace-normal break-words font-mono text-[9.5px] leading-snug text-[#E4C08E]/90",children:c.detail})]})]},c.label))})]}),$_={import:0,render:1,review:2},Fb={import:"TAB 01 • IMPORT JOB & CANON",render:"TAB 02 • CLOUD GPU • COMFYUI CINEMA",review:"TAB 03 • REVIEW, UPSCALE & EXPORT"},zb=({transition:r,effectsEnabled:c})=>{if(!r||!c)return null;const d=$_[r.to]<$_[r.from];return i.jsxs("div",{className:"pointer-events-none fixed inset-0 overflow-hidden",style:{zIndex:90},"aria-hidden":"true",children:[i.jsx("div",{className:"absolute inset-y-0 left-0 w-[44%]",style:{background:d?"linear-gradient(90deg, transparent 0%, rgba(228,192,142,0.16) 45%, rgba(138,216,232,0.22) 58%, transparent 100%)":"linear-gradient(90deg, transparent 0%, rgba(138,216,232,0.22) 45%, rgba(228,192,142,0.18) 58%, transparent 100%)",animation:"stepWarpSweep 0.44s cubic-bezier(0.22, 1, 0.36, 1) both"}}),i.jsx("div",{className:"absolute left-1/2 top-1/2 h-40 w-40 rounded-full border border-[#8AD8E8]/55",style:{boxShadow:"0 0 28px rgba(138,216,232,0.35), inset 0 0 20px rgba(228,192,142,0.22)",animation:"orbShockwave 0.46s cubic-bezier(0.22, 1, 0.36, 1) both"}}),i.jsx("div",{className:"flex justify-center pt-[108px] px-3",children:i.jsxs("div",{className:"inline-flex items-center gap-2 rounded-full border border-[#8AD8E8]/35 bg-[#040914]/92 px-3.5 py-1 font-mono text-[9.5px] font-bold tracking-[0.14em] text-[#DDF6FB] shadow-[0_8px_24px_-8px_rgba(138,216,232,0.55)] backdrop-blur-md",style:{animation:"hudWhisperFade 0.5s ease both"},children:[i.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-[#E4C08E] shadow-[0_0_8px_#E4C08E]"}),i.jsx("span",{children:Fb[r.to]})]})})]},r.id)},Bb=15e3,Gb=18e4,Uu="anidirector_auto_updated_ver",Y_="anidirector_auto_reload_target",Ib=({soundEnabled:r=!0,manualCheckSeq:c=0,onCheckFeedback:d})=>{const[u,m]=U.useState(null),[p,S]=U.useState(null),[T,M]=U.useState(!1),w=U.useRef(0),h=U.useRef(c),g=U.useRef(null),k=U.useRef(!1),X=U.useCallback(async($,O,q=!1)=>{if(k.current)return!1;try{if(!q&&window.sessionStorage.getItem(Y_)===$)return!1;window.sessionStorage.setItem(Y_,$),window.sessionStorage.setItem(Uu,O)}catch{if(!q)return!1}k.current=!0,M(!0);try{if("caches"in window){const ie=await window.caches.keys();await Promise.all(ie.map(ee=>window.caches.delete(ee).catch(()=>!1)))}if("serviceWorker"in navigator)try{g.current&&g.current.postMessage({type:"SKIP_WAITING"});const ie=await navigator.serviceWorker.getRegistrations();for(const ee of ie)ee.waiting&&ee.waiting.postMessage({type:"SKIP_WAITING"}),await ee.update().catch(()=>{})}catch{}const W=new URL(window.location.href);return W.searchParams.delete("testUpdate"),W.searchParams.set("u",String(Date.now())),window.location.replace(W.toString()),!0}catch{return window.location.reload(),!0}},[]);U.useEffect(()=>{try{window.sessionStorage.getItem(Uu)&&(window.sessionStorage.removeItem(Uu),window.setTimeout(()=>{d==null||d(`อัปเดตระบบอัตโนมัติเรียบร้อย (v${Ea})`,!1)},450));const O=new URL(window.location.href);O.searchParams.has("u")&&(O.searchParams.delete("u"),window.history.replaceState({},"",O.toString()))}catch{}},[d]);const P=U.useCallback(async($=!1)=>{if(typeof window>"u")return;if(window.location.protocol==="file:"){$&&d&&d(`โหมดไฟล์ออฟไลน์ (v${Ea})`,!1);return}const O=Date.now();if(!(!$&&O-w.current<Bb)){w.current=O,"serviceWorker"in navigator&&navigator.serviceWorker.getRegistration().then(q=>{q&&(q.waiting&&(g.current=q.waiting,q.waiting.postMessage({type:"SKIP_WAITING"})),q.addEventListener("updatefound",()=>{const W=q.installing;W&&W.addEventListener("statechange",()=>{W.state==="installed"&&navigator.serviceWorker.controller&&(g.current=W,W.postMessage({type:"SKIP_WAITING"}))})}),q.update().catch(()=>{}))}).catch(()=>{});try{const q=await fetch(`./version.json?_t=${O}`,{cache:"no-store"});if(!q.ok){$&&d&&d(`ใช้เวอร์ชันล่าสุดแล้ว (v${Ea})`,!1);return}const W=await q.json();if(W&&W.buildId&&W.buildId!==Ou){if(!$&&await X(W.buildId,W.version||Ea,!1))return;m(W),$&&(S(null),d&&d(`พบเวอร์ชันใหม่ v${W.version} พร้อมอัปเดต!`,!0)),r&&_h();return}$&&d&&d(`แอพเป็นเวอร์ชันล่าสุดแล้ว (v${Ea} • ${Ou})`,!1)}catch{$&&d&&d("ตรวจสอบอัปเดตไม่สำเร็จชั่วคราว (เช็กอินเทอร์เน็ต)",!1)}}},[d,X,r]);U.useEffect(()=>{try{if(new URLSearchParams(window.location.search).get("testUpdate")==="1"){m({version:"4.2.0-preview",buildId:"preview-update-demo",releasedAt:new Date().toISOString(),highlights:["ComfyUI + Wan 2.2 TI2V 5B รันจริงบน Modal L40S","ปุ่มติดตั้งแอป (PWA) มุมขวาบน รองรับ Android Chrome","อัปเดตอัตโนมัติทุกครั้งที่เปิดหรือสลับกลับมาหน้าแอป"]});return}}catch{}const $=!!("serviceWorker"in navigator&&navigator.serviceWorker.controller),O=()=>{$&&X(`sw-${Ou}`,Ea,!1)};"serviceWorker"in navigator&&navigator.serviceWorker.addEventListener("controllerchange",O);const q=window.setTimeout(()=>{P(!1)},900),W=window.setInterval(()=>{P(!1)},Gb),ie=()=>{document.visibilityState==="visible"&&P(!1)},ee=()=>P(!1);return document.addEventListener("visibilitychange",ie),window.addEventListener("focus",ee),()=>{window.clearTimeout(q),window.clearInterval(W),document.removeEventListener("visibilitychange",ie),window.removeEventListener("focus",ee),"serviceWorker"in navigator&&navigator.serviceWorker.removeEventListener("controllerchange",O)}},[P,X]),U.useEffect(()=>{c!==h.current&&(h.current=c,P(!0))},[c,P]);async function Z(){r&&Hr(),await X((u==null?void 0:u.buildId)||`manual-${Date.now()}`,(u==null?void 0:u.version)||Ea,!0)}return!u||u.buildId===p?null:ld.createPortal(i.jsxs("div",{className:"flex items-center justify-center p-3",style:{position:"fixed",inset:0,zIndex:9997},children:[i.jsx("div",{className:"absolute inset-0 bg-[#020409]/82 backdrop-blur-md",onClick:()=>!T&&S(u.buildId)}),i.jsxs("div",{role:"dialog","aria-modal":"true","aria-label":"แจ้งเตือนอัปเดต AniDirector เวอร์ชันใหม่",className:"nexus-popover holo-scan relative z-10 w-full max-w-sm space-y-3.5 rounded-3xl p-4 sm:p-5",style:{animation:"holoStepIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) both"},children:[i.jsx(ri,{}),i.jsxs("div",{className:"flex items-start justify-between gap-2",children:[i.jsxs("div",{className:"flex items-center gap-2.5",children:[i.jsx(Th,{size:"sm"}),i.jsxs("div",{className:"leading-tight",children:[i.jsxs("div",{className:"inline-flex items-center gap-1 rounded-full border border-[#8AD8E8]/40 bg-[#8AD8E8]/12 px-2 py-0.5 font-mono text-[8.5px] font-bold tracking-[0.14em] text-[#8AD8E8]",children:[i.jsx(fn,{className:"h-2.5 w-2.5 text-[#E4C08E]"}),i.jsx("span",{children:"SYSTEM UPDATE AVAILABLE"})]}),i.jsx("h3",{className:"mt-1 text-sm font-extrabold text-white",children:"มีอัปเดต AniDirector เวอร์ชันใหม่!"})]})]}),i.jsx("button",{type:"button",disabled:T,"aria-label":"ปิดการแจ้งเตือนชั่วคราว",onClick:()=>S(u.buildId),className:"flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-700/80 bg-[#07101E] text-slate-300",children:i.jsx(ul,{className:"h-4 w-4"})})]}),i.jsxs("div",{className:"flex items-center justify-between gap-2 rounded-2xl border border-[#E4C08E]/25 bg-[#050A14]/90 px-3 py-2 text-[11px]",children:[i.jsxs("span",{className:"font-mono text-slate-400",children:["v",Ea]}),i.jsx("span",{className:"font-mono text-[#8AD8E8]",children:"━━▶"}),i.jsxs("span",{className:"rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono font-bold text-emerald-200 ring-1 ring-emerald-400/40",children:["v",u.version]})]}),Array.isArray(u.highlights)&&u.highlights.length>0&&i.jsxs("div",{className:"space-y-1.5 rounded-2xl border border-slate-700/60 bg-[#040812]/90 p-3",children:[i.jsx("div",{className:"text-[10px] font-bold text-[#F4D7AD]",children:"สิ่งใหม่ในอัปเดตนี้:"}),i.jsx("ul",{className:"space-y-1.5 text-[11px] leading-relaxed text-slate-200",children:u.highlights.slice(0,4).map(($,O)=>i.jsxs("li",{className:"flex items-start gap-2",children:[i.jsx("span",{className:"mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8AD8E8]"}),i.jsx("span",{children:$})]},O))})]}),i.jsxs("div",{className:"space-y-2 pt-0.5",children:[i.jsxs("button",{type:"button",disabled:T,onClick:Z,className:"btn-nexus-ice flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-xs font-extrabold disabled:opacity-70",children:[T?i.jsx(ia,{className:"h-4 w-4 animate-spin"}):i.jsx(ib,{className:"h-4 w-4"}),i.jsx("span",{children:T?"กำลังล้างแคช & อัปเดตระบบ...":"⚡ อัปเดตเป็นเวอร์ชันล่าสุดทันที"})]}),i.jsxs("button",{type:"button",disabled:T,onClick:()=>S(u.buildId),className:"flex w-full items-center justify-center gap-1.5 rounded-2xl border border-slate-700/70 bg-[#060C18] px-4 py-2.5 text-[11px] font-semibold text-slate-300 transition hover:text-white",children:[i.jsx(Il,{className:"h-3 w-3"}),i.jsx("span",{children:"ไว้ทีหลัง"})]})]})]})]}),document.body)};function X_(){var d,u;if(typeof window>"u")return!1;const r=(u=(d=window.matchMedia)==null?void 0:d.call(window,"(display-mode: standalone)"))==null?void 0:u.matches,c=!!window.navigator.standalone;return!!(r||c)}const Ch=({onNotify:r,className:c=""})=>{const[d,u]=U.useState(()=>X_()),[m,p]=U.useState(()=>typeof window<"u"&&window.__DEFERRED_PWA_PROMPT__||null),[S,T]=U.useState(!1);if(U.useEffect(()=>{var P,Z;const w=()=>u(X_()),h=(P=window.matchMedia)==null?void 0:P.call(window,"(display-mode: standalone)");(Z=h==null?void 0:h.addEventListener)==null||Z.call(h,"change",w);const g=$=>{$.preventDefault();const O=$;window.__DEFERRED_PWA_PROMPT__=O,p(O)},k=()=>{window.__DEFERRED_PWA_PROMPT__&&p(window.__DEFERRED_PWA_PROMPT__)},X=()=>{window.__DEFERRED_PWA_PROMPT__=null,p(null),u(!0),T(!1),r==null||r("ok","ติดตั้ง AniDirector OS ลงหน้าจอโฮมแล้ว!")};return window.addEventListener("beforeinstallprompt",g),window.addEventListener("anidirector:pwa-prompt-ready",k),window.addEventListener("appinstalled",X),k(),()=>{var $;($=h==null?void 0:h.removeEventListener)==null||$.call(h,"change",w),window.removeEventListener("beforeinstallprompt",g),window.removeEventListener("anidirector:pwa-prompt-ready",k),window.removeEventListener("appinstalled",X)}},[r]),d)return null;async function M(){const w=m||window.__DEFERRED_PWA_PROMPT__||null;if(w)try{await w.prompt();const h=await w.userChoice;window.__DEFERRED_PWA_PROMPT__=null,p(null),h.outcome==="accepted"?r==null||r("ok","กำลังติดตั้งแอปลงหน้าจอโฮม..."):r==null||r("ok","ยกเลิกการติดตั้งชั่วคราว (กดได้ทุกเมื่อ)");return}catch{}T(!0)}return i.jsxs(i.Fragment,{children:[i.jsxs("button",{type:"button",onClick:M,"aria-label":"ติดตั้งแอป",title:"ติดตั้งเว็บแอปลงหน้าจอโฮมมือถือ",className:`nexus-btn-fx inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-[#8AD8E8]/55 bg-[#8AD8E8]/15 px-2 text-[10px] font-bold text-[#DDF6FB] shadow-[0_0_16px_-8px_rgba(138,216,232,0.8)] transition hover:border-[#E4C08E]/60 sm:h-8 sm:px-2.5 ${c}`,children:[i.jsx(dl,{className:"h-3 w-3 shrink-0 text-[#8AD8E8] sm:h-3.5 sm:w-3.5"}),i.jsx("span",{children:"ติดตั้งแอป"})]}),S&&ld.createPortal(i.jsxs("div",{className:"flex items-center justify-center p-4",style:{position:"fixed",inset:0,zIndex:9998},children:[i.jsx("div",{className:"absolute inset-0 bg-[#020409]/82 backdrop-blur-md",onClick:()=>T(!1)}),i.jsxs("div",{role:"dialog","aria-modal":"true","aria-label":"วิธีติดตั้งแอป AniDirector OS",className:"nexus-popover relative z-10 w-full max-w-xs space-y-3.5 rounded-3xl p-4",children:[i.jsx(ri,{}),i.jsxs("div",{className:"flex items-start justify-between gap-2",children:[i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx(tb,{className:"h-4 w-4 shrink-0 text-[#8AD8E8]"}),i.jsx("h3",{className:"text-sm font-extrabold text-white",children:"ติดตั้งแอปลงหน้าจอโฮม"})]}),i.jsx("button",{type:"button","aria-label":"ปิดคำแนะนำ",onClick:()=>T(!1),className:"flex h-7 w-7 items-center justify-center rounded-full border border-slate-700 bg-black/50 text-slate-300",children:i.jsx(ul,{className:"h-3.5 w-3.5"})})]}),i.jsxs("ol",{className:"space-y-2.5 text-xs leading-relaxed text-slate-200",children:[i.jsxs("li",{className:"flex items-start gap-2 rounded-xl border border-[#8AD8E8]/20 bg-[#050A14]/90 p-2.5",children:[i.jsx("span",{className:"flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#8AD8E8]/20 font-mono text-[10px] font-bold text-[#8AD8E8]",children:"1"}),i.jsxs("span",{children:["แตะเมนู ",i.jsx(Xx,{className:"mx-0.5 inline h-3.5 w-3.5 text-[#E4C08E]"})," ",i.jsx("strong",{children:"(3 จุดมุมขวาบน)"})," บน Chrome (หรือปุ่มแชร์บน Safari iOS)"]})]}),i.jsxs("li",{className:"flex items-start gap-2 rounded-xl border border-[#E4C08E]/25 bg-[#050A14]/90 p-2.5",children:[i.jsx("span",{className:"flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E4C08E]/20 font-mono text-[10px] font-bold text-[#E4C08E]",children:"2"}),i.jsxs("span",{children:["เลือก ",i.jsx("strong",{children:"“ติดตั้งแอป (Install app)”"})," หรือ"," ",i.jsx("strong",{children:"“เพิ่มลงในหน้าจอหลัก”"})," — ระบบจะอัปเดตอัตโนมัติในอนาคตไม่ต้องลงใหม่"]})]})]}),i.jsx("button",{type:"button",onClick:()=>T(!1),className:"btn-nexus-ice flex min-h-[42px] w-full items-center justify-center rounded-xl text-xs",children:"เข้าใจแล้ว"})]})]}),document.body)]})},Vb=({effectsEnabled:r,soundEnabled:c,onAwaken:d,onNotify:u})=>{const[m,p]=U.useState(!1),[S,T]=U.useState(!1);function M(){m||(p(!0),c&&(ss(),ob()),window.setTimeout(()=>{d()},r?360:80))}return i.jsxs("div",{className:"relative z-20 flex min-h-screen flex-col items-center justify-center px-4 py-8 text-center",children:[i.jsx("div",{className:"absolute right-3 top-3 z-30",children:i.jsx(Ch,{onNotify:u})}),i.jsxs("div",{className:"flex w-full max-w-[440px] flex-col items-center gap-4",children:[i.jsxs("div",{className:"inline-flex items-center gap-2 rounded-full border border-[#8AD8E8]/35 bg-[#050A16]/85 px-3.5 py-1 font-mono text-[10px] font-bold tracking-[0.16em] text-[#DDF6FB] shadow-[0_0_24px_-8px_rgba(138,216,232,0.65)] backdrop-blur-md",style:{animation:r?"nexusReveal 0.6s ease both":void 0},children:[i.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-[#E4C08E] shadow-[0_0_8px_#E4C08E]"}),i.jsxs("span",{children:["ANIDIRECTOR OS • v",Ea]})]}),i.jsxs("div",{className:`relative flex h-[236px] w-[236px] items-center justify-center transition-all duration-300 ${m?"scale-125 opacity-0 blur-[2px]":"scale-100 opacity-100"}`,children:[r&&i.jsx("div",{className:"nexus-dormant-halo"}),r&&i.jsxs("svg",{viewBox:"0 0 240 240",fill:"none",className:"pointer-events-none absolute inset-0 h-full w-full animate-[orbSpinCW_26s_linear_infinite] opacity-65","aria-hidden":"true",children:[i.jsx("circle",{cx:"120",cy:"120",r:"114",stroke:"#8AD8E8",strokeWidth:"1.2",strokeDasharray:"48 16 12 18",strokeLinecap:"round"}),i.jsx("circle",{cx:"120",cy:"6",r:"3",fill:"#8AD8E8"}),i.jsx("circle",{cx:"234",cy:"120",r:"2.6",fill:"#E4C08E"})]}),r&&i.jsx("svg",{viewBox:"0 0 240 240",fill:"none",className:"pointer-events-none absolute inset-4 h-[calc(100%-32px)] w-[calc(100%-32px)] animate-[orbSpinCCW_18s_linear_infinite] opacity-55","aria-hidden":"true",children:i.jsx("circle",{cx:"120",cy:"120",r:"98",stroke:"#E4C08E",strokeWidth:"1.1",strokeDasharray:"24 14 8 14",strokeLinecap:"round"})}),m&&r&&i.jsx("span",{className:"pointer-events-none absolute left-1/2 top-1/2 h-44 w-44 rounded-full border border-[#8AD8E8]",style:{boxShadow:"0 0 42px rgba(138,216,232,0.65), inset 0 0 24px rgba(228,192,142,0.45)",animation:"orbShockwave 0.42s ease-out both"}}),i.jsx("div",{className:"relative h-full w-full overflow-hidden rounded-full",children:i.jsx(Ah,{mode:m?"bloom":"orb",variant:"hybrid",interactive:!0,intensity:r?1.05:.72,onAwakenTap:M})}),i.jsx("button",{type:"button",onClick:M,"aria-label":"แตะลูกแก้วเพื่อปลุกระบบ",className:"nexus-btn-fx absolute inset-6 rounded-full focus:outline-none focus:ring-2 focus:ring-[#8AD8E8]/60"})]}),i.jsxs("div",{className:"space-y-1",children:[i.jsx("h1",{className:"bg-gradient-to-r from-[#DDF6FB] via-white to-[#F4D7AD] bg-clip-text text-2xl font-extrabold tracking-[0.06em] text-transparent",style:{animation:r?"nexusReveal 0.7s ease both":void 0},children:"LIVING NEXUS"}),i.jsx("p",{className:"text-xs leading-relaxed text-slate-300",children:"แตะลูกแก้ว 1 ครั้งเพื่อปลุกระบบเข้าสู่สตูดิโอ 3 แท็บ"})]}),i.jsxs("button",{type:"button",onClick:M,className:"btn-nexus-ice nexus-btn-fx flex min-h-[48px] w-full max-w-[280px] items-center justify-center gap-2 rounded-full px-5 text-sm shadow-[0_0_28px_-6px_rgba(138,216,232,0.75)]",children:[i.jsx(fn,{className:"h-4 w-4 shrink-0"}),i.jsx("span",{children:m?"กำลังปลุกระบบ...":"แตะปลุกระบบเข้าสตูดิโอ"})]}),i.jsxs("button",{type:"button",onClick:()=>{c&&(ss(),Hr()),T(w=>!w)},className:"nexus-btn-fx inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#8AD8E8]/30 bg-[#070E1C]/88 px-4 text-xs font-semibold text-[#DDF6FB] backdrop-blur-md transition hover:border-[#E4C08E]/50",children:[i.jsx(ch,{className:"h-4 w-4 shrink-0 text-[#8AD8E8]"}),i.jsx("span",{children:"System Check 13/13"}),i.jsx(jh,{active:r,bars:4,className:"h-3"}),S?i.jsx(Ra,{className:"h-3.5 w-3.5"}):i.jsx(Oa,{className:"h-3.5 w-3.5"})]}),S&&i.jsx("div",{className:"w-full text-left",style:{animation:r?"menuUnfoldStagger 0.28s ease both":void 0},children:i.jsx(Ub,{})})]})]})},qb={"21:9":21/9,"16:9":16/9,"4:3":4/3,"1:1":1,"3:4":3/4,"9:16":9/16};async function Ir(r,c){if(!r.type.startsWith("image/"))throw new Error("กรุณาอัปโหลดไฟล์รูปภาพ (JPG / PNG / WebP)");const d=await new Promise((O,q)=>{const W=new FileReader;W.onload=()=>O(String(W.result)),W.onerror=()=>q(new Error("อ่านไฟล์รูปภาพไม่สำเร็จ")),W.readAsDataURL(r)}),u=await new Promise((O,q)=>{const W=new Image;W.onload=()=>O(W),W.onerror=()=>q(new Error("ไม่สามารถประมวลผลรูปภาพนี้ได้")),W.src=d});if(u.naturalWidth<300||u.naturalHeight<300)throw new Error("รูปภาพต้องมีขนาดอย่างน้อย 300 × 300 px ตามเงื่อนไข Kling 4.5 Preview");const m=u.naturalWidth/u.naturalHeight,p=qb[c];let S=u.naturalWidth,T=u.naturalHeight,M=0,w=0;m>p?(S=Math.round(u.naturalHeight*p),M=Math.round((u.naturalWidth-S)/2)):m<p&&(T=Math.round(u.naturalWidth/p),w=Math.round((u.naturalHeight-T)/2));const h=1280;let g=S,k=T;if(Math.max(g,k)>h){const O=h/Math.max(g,k);g=Math.max(300,Math.round(g*O)),k=Math.max(300,Math.round(k*O))}const X=document.createElement("canvas");X.width=g,X.height=k;const P=X.getContext("2d");if(!P)throw new Error("เบราว์เซอร์ไม่รองรับ Canvas สำหรับปรับขนาดภาพ");P.imageSmoothingEnabled=!0,P.imageSmoothingQuality="high",P.drawImage(u,M,w,S,T,0,0,g,k);const Z=X.toDataURL("image/jpeg",.88),$=Math.round(Z.length*3/4/1024);return{dataUrl:Z,width:g,height:k,sizeKb:$,ratioLabel:c==="adaptive"?`${g}:${k}`:c}}function Hb(r={}){const c=(r.episodeCode||"EP").replace(/["'\\]/g,""),d=r.engineId||"comfyui_cinema_ensemble",u=r.mode||"full_90s",m=(r.gpuType||"L40S").replace(/["'\\]/g,""),p=(r.characterAnchorLock||"").replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\r?\n/g," ").trim();return`"""
AniDirector Studio v4.5.0 — Master 95% Kling 4.5 Parity Engine (15s Multi-Shot + Stage 1 Keyframes + AniSora V3.2 + LTX-2.5 22B + MMAudio V2)
- Stage 1 Keyframes: Animagine XL 4.0 Opt + IP-Adapter Plus SDXL Character Lock (ZERO T2V fallback)
- Video Primary:     Ultra Cinema 95% (Wan 2.2 A14B / AniSora V3.2 FP8, Full 24 Steps, NO LightX2V, Dual Physics Calm/Action)
- Video Alt Native:  LTX-2.5 22B INT8-ConvRot (Gemma 4 12B + Native Synced Audio-Video)
- Video Fast Modes:  Fast 8-Step LightX2V (0.80) & Fast Draft Wan 2.2 TI2V 5B (FP16)
- Per-Shot Foley:    MMAudio V2 (large_44k_v2) default / HunyuanVideo-Foley-XL selectable (zero sine fallback)
- Score BGM:         ACE-Step 1.5 Base (>= 32 steps Japanese anime piano->strings->piano, anti-folk negative)
- Dynamic Audio:     3-Stage Dynamic Envelope (16–25 dB DR) + 2-Pass Linear -14 LUFS / -1.0 dBTP mastering
- Highlight & Color: Filmic highlight roll-off + selective bloom + unified cross-shot BT.709 color lock
- AI Upscale:        GPU Real-ESRGAN (realesr-animevideov3 / realesr-general-x4v3 cover-scale crop -> 1080x1920 @ 24fps, 0px black bars)
- Ending Mode:       Gold-Standard Poetic Closing Overlay (white serif italic + dark outline + clear negative space + line-by-line fade-in)
- Storage:           Persistent Modal Volume 'anidirector-models' (/models) & 'anidirector-outputs' (/outputs)
- Cost Guard:        scaledown_window=60, min_containers=0 (stops automatically after idle)

Deploy & Pre-cache:
  modal profile activate pirapongart042
  ANIDIRECTOR_GPU=L40S modal deploy modal_worker.py
  ANIDIRECTOR_GPU=L40S modal run modal_worker.py::download_models
  ANIDIRECTOR_GPU=L40S modal run modal_worker.py::download_mmaudio_models
  ANIDIRECTOR_GPU=L40S modal run modal_worker.py::download_foley_models
"""
import base64
from datetime import datetime, timezone
import json
import math
import os
import re
import shutil
import subprocess
import sys
import tempfile
import textwrap
import time
import traceback
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

import modal

APP_NAME = "anidirector-comfyui-cinema"
WORKER_VERSION = "4.5.0"
GPU_TYPE = os.environ.get("ANIDIRECTOR_GPU", "${m}")
GPU_SPEC = None if str(GPU_TYPE).strip().lower() in ("", "none", "cpu") else str(GPU_TYPE).strip()
SCALEDOWN_WINDOW_SEC = 60
MIN_CONTAINERS = 0
COMFY_DIR = os.environ.get("COMFY_DIR", "/opt/ComfyUI")
FOLEY_DIR = os.environ.get("FOLEY_DIR", "/opt/HunyuanVideo-Foley")
MMAUDIO_DIR = os.environ.get("MMAUDIO_DIR", "/opt/MMAudio")
FONT_DIR = os.environ.get("ANIDIRECTOR_FONT_DIR", "/usr/share/fonts/anidirector")
COMFY_API_BASE = os.environ.get("COMFY_API_BASE", "http://127.0.0.1:8188").rstrip("/")
OUTPUT_BASE_URL = os.environ.get("OUTPUT_BASE_URL", "").rstrip("/")
DEFAULT_ENGINE = "${d}"
DEFAULT_MODE = "${u}"
DEFAULT_EPISODE = "${c}"
DEFAULT_CHARACTER_ANCHOR_LOCK = "${p}"

MODEL_VOLUME_NAME = "anidirector-models"
OUTPUT_VOLUME_NAME = "anidirector-outputs"
OUTPUTS_DIR = "/outputs"
ULTRA_CINEMA_MODEL_LABEL = "Wan 2.2 A14B MoE Ultra Cinema 95% (24 Steps, No LightX2V, SageAttention + RIFE 24fps)"
ANISORA_MODEL_LABEL = "Wan 2.2 AniSora V3.2 14B FP8 (24 Steps 2D Anime Action/VFX + RIFE 24fps)"
LTX25_MODEL_LABEL = "LTX-2.5 22B INT8-ConvRot (Gemma 4 12B + Native Synced AV)"
CINEMA_PRO_MODEL_LABEL = "Wan 2.2 A14B MoE (FP8 + 8-Step LightX2V + 2D Anime LoRA + SageAttention + RIFE 24fps)" 
FAST_DRAFT_MODEL_LABEL = "Wan 2.2 TI2V 5B (wan2.2_ti2v_5B_fp16.safetensors)"
STANDARD_NEGATIVE_PROMPT = (
    "collar, pet collar, neckband, leash, bell collar, clothes on cat, armor on cat, disappearing objects, "
    "morphing mug, vanishing coffee cup, extra limbs, extra paws, deformed jump, rubber body, "
    "static image, frozen, slideshow, flat vector art, children book illustration, thick outlines, "
    "3D render, CGI, text, watermark, black bars, garbled text, gibberish letters, logo, overexposed, "
    "blown-out highlights, blinding white bloom, deformed anatomy, unnatural balance, blurry face, low quality"
)
ACE_BGM_DEFAULT_TAGS = (
    "Japanese theatrical anime film soundtrack, Makoto Shinkai and Joe Hisaishi style, "
    "delicate solo acoustic grand piano opening transitioning to lush sweeping cinematic orchestra strings "
    "and warm cello swell, resolving back to gentle solo acoustic grand piano chords, "
    "concert hall acoustics, deeply emotional, instrumental, no vocals"
)
ACE_BGM_NEGATIVE_TAGS = (
    "accordion, european folk violin, fiddle, polka, waltz, celtic, irish, country, bluegrass, "
    "chiptune, 8-bit synth, retro arcade, EDM, dubstep, trap, vocals, singing, choir, rap, harsh distortion"
)

HF_COMFY_MODELS = [
    # Fast Draft (Wan 2.2 TI2V 5B + shared text encoder)
    ("Comfy-Org/Wan_2.2_ComfyUI_Repackaged", "split_files/diffusion_models/wan2.2_ti2v_5B_fp16.safetensors", "/models/diffusion_models/wan2.2_ti2v_5B_fp16.safetensors"),
    ("Comfy-Org/Wan_2.1_ComfyUI_repackaged", "split_files/text_encoders/umt5_xxl_fp8_e4m3fn_scaled.safetensors", "/models/text_encoders/umt5_xxl_fp8_e4m3fn_scaled.safetensors"),
    ("Comfy-Org/Wan_2.2_ComfyUI_Repackaged", "split_files/vae/wan2.2_vae.safetensors", "/models/vae/wan2.2_vae.safetensors"),
    # Cinema Pro I2V / FLF2V (Wan 2.2 A14B MoE FP8 Scaled + LightX2V + Wan 2.1 VAE)
    ("Comfy-Org/Wan_2.2_ComfyUI_Repackaged", "split_files/diffusion_models/wan2.2_i2v_high_noise_14B_fp8_scaled.safetensors", "/models/diffusion_models/wan2.2_i2v_high_noise_14B_fp8_scaled.safetensors"),
    ("Comfy-Org/Wan_2.2_ComfyUI_Repackaged", "split_files/diffusion_models/wan2.2_i2v_low_noise_14B_fp8_scaled.safetensors", "/models/diffusion_models/wan2.2_i2v_low_noise_14B_fp8_scaled.safetensors"),
    ("Comfy-Org/Wan_2.2_ComfyUI_Repackaged", "split_files/loras/wan2.2_i2v_lightx2v_4steps_lora_v1_high_noise.safetensors", "/models/loras/wan2.2_i2v_lightx2v_4steps_lora_v1_high_noise.safetensors"),
    ("Comfy-Org/Wan_2.2_ComfyUI_Repackaged", "split_files/loras/wan2.2_i2v_lightx2v_4steps_lora_v1_low_noise.safetensors", "/models/loras/wan2.2_i2v_lightx2v_4steps_lora_v1_low_noise.safetensors"),
    # Cinema Pro T2V (Wan 2.2 A14B MoE FP8 Scaled + LightX2V v1.1)
    ("Comfy-Org/Wan_2.2_ComfyUI_Repackaged", "split_files/diffusion_models/wan2.2_t2v_high_noise_14B_fp8_scaled.safetensors", "/models/diffusion_models/wan2.2_t2v_high_noise_14B_fp8_scaled.safetensors"),
    ("Comfy-Org/Wan_2.2_ComfyUI_Repackaged", "split_files/diffusion_models/wan2.2_t2v_low_noise_14B_fp8_scaled.safetensors", "/models/diffusion_models/wan2.2_t2v_low_noise_14B_fp8_scaled.safetensors"),
    ("Comfy-Org/Wan_2.2_ComfyUI_Repackaged", "split_files/loras/wan2.2_t2v_lightx2v_4steps_lora_v1.1_high_noise.safetensors", "/models/loras/wan2.2_t2v_lightx2v_4steps_lora_v1.1_high_noise.safetensors"),
    ("Comfy-Org/Wan_2.2_ComfyUI_Repackaged", "split_files/loras/wan2.2_t2v_lightx2v_4steps_lora_v1.1_low_noise.safetensors", "/models/loras/wan2.2_t2v_lightx2v_4steps_lora_v1.1_low_noise.safetensors"),
    ("Comfy-Org/Wan_2.1_ComfyUI_repackaged", "split_files/vae/wan_2.1_vae.safetensors", "/models/vae/wan_2.1_vae.safetensors"),
    # Wan 2.2 2D Anime Style LoRAs (Low-Noise experts, trigger: AnimeStyle)
    ("Alex995647/loras-wan-2.2", "anime-style-wan-2-2-i2v/wan2.2_i2v_animestyle_v2_low.safetensors", "/models/loras/wan2.2_i2v_animestyle_v2_low.safetensors"),
    ("Alex995647/loras-wan-2.2", "anime-style-wan-2-2-t2v/wan2.2_t2v_animestyle_v2_low.safetensors", "/models/loras/wan2.2_t2v_animestyle_v2_low.safetensors"),
    # ACE-Step 1.5 Turbo AIO (kept cached for compatibility) + Base Split (>= 28 steps orchestral BGM)
    ("Comfy-Org/ACE-Step-1.5", "checkpoints/ace_step_1.5_turbo_aio.safetensors", "/models/checkpoints/ace_step_1.5_turbo_aio.safetensors"),
    ("Comfy-Org/ACE-Step-1.5", "split_files/diffusion_models/acestep_v1.5_base.safetensors", "/models/diffusion_models/acestep_v1.5_base.safetensors"),
    ("Comfy-Org/ACE-Step-1.5", "split_files/text_encoders/qwen_0.6b_ace15.safetensors", "/models/text_encoders/qwen_0.6b_ace15.safetensors"),
    ("Comfy-Org/ACE-Step-1.5", "split_files/text_encoders/qwen_1.7b_ace15.safetensors", "/models/text_encoders/qwen_1.7b_ace15.safetensors"),
    ("Comfy-Org/ACE-Step-1.5", "split_files/vae/ace_1.5_vae.safetensors", "/models/vae/ace_1.5_vae.safetensors"),
    # Stage 1 2D Anime Auto-Keyframe + IP-Adapter Plus SDXL Character Lock (ungated)
    ("cagliostrolab/animagine-xl-4.0", "animagine-xl-4.0-opt.safetensors", "/models/checkpoints/animagine-xl-4.0-opt.safetensors"),
    ("h94/IP-Adapter", "sdxl_models/ip-adapter-plus_sdxl_vit-h.safetensors", "/models/ipadapter/ip-adapter-plus_sdxl_vit-h.safetensors"),
    ("h94/IP-Adapter", "models/image_encoder/model.safetensors", "/models/clip_vision/CLIP-ViT-H-14-laion2B-s32B-b79K.safetensors"),
    # Wan 2.2 AniSora V3.2 14B FP8 Scaled (2D Anime Action & VFX Specialist, ungated)
    ("Kijai/WanVideo_comfy_fp8_scaled", "I2V/AniSora/Wan2_2-I2V_AniSoraV3_2_HIGH_14B_fp8_e4m3fn_scaled_KJ.safetensors", "/models/diffusion_models/Wan2_2-I2V_AniSoraV3_2_HIGH_14B_fp8_e4m3fn_scaled_KJ.safetensors"),
    ("Kijai/WanVideo_comfy_fp8_scaled", "I2V/AniSora/Wan2_2-I2V_AniSoraV3_2_LOW_14B_fp8_e4m3fn_scaled_KJ.safetensors", "/models/diffusion_models/Wan2_2-I2V_AniSoraV3_2_LOW_14B_fp8_e4m3fn_scaled_KJ.safetensors"),
    # LTX-2.5 22B ComfyUI INT8-ConvRot + Gemma 4 12B + Video/Audio VAEs (ungated mirror)
    ("comfyicu/LTX-2.5", "diffusion_models/ltx-2.5-22b-distilled-transformer-comfy-int8-convrot.safetensors", "/models/diffusion_models/ltx-2.5-22b-distilled-transformer-comfy-int8-convrot.safetensors"),
    ("comfyicu/LTX-2.5", "text_encoders/gemma4-12b-with-proj-ltx-2.5-comfy-int8-convrot.safetensors", "/models/text_encoders/gemma4-12b-with-proj-ltx-2.5-comfy-int8-convrot.safetensors"),
    ("comfyicu/LTX-2.5", "vae/ltx-2.5-video-vae-conv-bf16.safetensors", "/models/vae/ltx-2.5-video-vae-conv-bf16.safetensors"),
    ("comfyicu/LTX-2.5", "vae/ltx-2.5-audio-vae-bf16.safetensors", "/models/vae/ltx-2.5-audio-vae-bf16.safetensors"),
]

MMAUDIO_HF_FILES = [
    ("hkchengrex/MMAudio", "weights/mmaudio_large_44k_v2.pth", "/models/mmaudio/mmaudio_large_44k_v2.pth"),
    ("hkchengrex/MMAudio", "ext_weights/v1-44.pth", "/models/mmaudio/v1-44.pth"),
    ("hkchengrex/MMAudio", "ext_weights/synchformer_state_dict.pth", "/models/mmaudio/synchformer_state_dict.pth"),
]

DIRECT_UPSCALE_MODELS = [
    ("https://github.com/xinntao/Real-ESRGAN/releases/download/v0.2.5.0/realesr-animevideov3.pth", "/models/upscale_models/realesr-animevideov3.pth"),
    ("https://github.com/xinntao/Real-ESRGAN/releases/download/v0.2.5.0/realesr-general-x4v3.pth", "/models/upscale_models/realesr-general-x4v3.pth"),
    ("https://huggingface.co/marduk191/rife/resolve/main/rife49.pth", "/models/rife/rife49.pth"),
]

FOLEY_HF_FILES = [
    ("tencent/HunyuanVideo-Foley", "hunyuanvideo_foley_xl.pth", "/models/hunyuanvideo_foley/hunyuanvideo_foley_xl.pth"),
    ("tencent/HunyuanVideo-Foley", "synchformer_state_dict.pth", "/models/hunyuanvideo_foley/synchformer_state_dict.pth"),
    ("tencent/HunyuanVideo-Foley", "vae_128d_48k.pth", "/models/hunyuanvideo_foley/vae_128d_48k.pth"),
    ("tencent/HunyuanVideo-Foley", "config_xl.yaml", "/models/hunyuanvideo_foley/config_xl.yaml"),
]

CINEMA_5STAGE_PIPELINE = {
    "stage_1_keyframe_omni_ref": "animagine_xl_4.0_opt + ip_adapter_plus_sdxl (character lock) + minimax_h3_omni_ref",
    "stage_2_video_router": {
        "ultra_cinema_95_24steps_no_lightx2v": True,
        "wan22_a14b_moe_fp8_lightx2v": True,
        "wan22_2d_anime_style_lora": True,
        "sage_attention_kj": True,
        "wan22_ti2v_5b_fast_draft": True,
        "wan22_anisora_v32_moe_lightx2v_v2": True,
        "wan22_anisora_v32_fp8_active": True,
        "ltx25_22b_av_retake_gate": True,
        "ltx25_22b_int8_active": True,
        "dual_physics_calm_action": True,
        "minimax_h3_omni_ref": True,
    },
    "stage_3_audio_score": {
        "mmaudio_v2_per_shot_foley": True,
        "hunyuanvideo_foley_xl": True,
        "ace_step_15_base_32steps": True,
        "ace_step_negative_folk_guard": True,
        "dynamic_audio_envelope_3stage": True,
        "linear_2pass_lufs_mastering": True,
        "strategic_silence_default": False,
        "no_sine_fallback": True,
    },
    "stage_4_motion_cadence": {
        "rife_v49_16_to_24fps": True,
        "rife_24fps_cadence": True,
        "fps": 24.0,
    },
    "stage_5_vertical_master": {
        "aspect_ratio": "9:16",
        "width": 1080,
        "height": 1920,
        "black_bars_px": 0,
        "highlight_roll_off_bt709_lock": True,
        "real_esrgan_gpu_upscale": True,
        "safe_zone_bottom_pct": 20,
        "ending_mode_default": "poetic_overlay",
        "poetic_overlay_style": "white_serif_italic_dark_outline_line_by_line",
        "lock_last_frame": False,
    },
}

COLOR_GRADE_FILTERS = {
    "shinkai_golden": "eq=contrast=1.06:saturation=1.22:brightness=0.01,colorbalance=rs=0.05:gs=0.02:bs=-0.04:rh=0.07:gh=0.03:bh=-0.05",
    "apocalyptic_midnight": "eq=contrast=1.16:saturation=0.88:brightness=-0.03,colorbalance=rs=-0.06:gs=-0.02:bs=0.08:rm=-0.04:bm=0.06",
    "ghibli_warm": "eq=contrast=1.02:saturation=1.10:brightness=0.02,colorbalance=rs=0.04:gs=0.03:bs=-0.03:rh=0.05:gh=0.03:bh=-0.02",
    "ufotable_high_contrast": "eq=contrast=1.20:saturation=1.18:brightness=-0.02,colorbalance=rs=0.02:gs=0.0:bs=0.04:rh=0.05:gh=0.02:bh=0.04",
}

# Image 1: Lightweight CPU image for fast FastAPI Web API
image = (
    modal.Image.debian_slim(python_version="3.11")
    .apt_install("ffmpeg", "git", "curl", "libgl1", "libglib2.0-0")
    .pip_install("fastapi[standard]>=0.115.0", "requests>=2.32.0", "pillow>=10.0.0")
    .env({"ANIDIRECTOR_GPU": str(GPU_SPEC or "none")})
)

# Image 2: ComfyUI + KJNodes (SageAttention) + Frame-Interpolation (RIFE v4.9) + Wan 2.2 + ACE-Step 1.5 + Real-ESRGAN + Real Fonts
gpu_image = (
    modal.Image.debian_slim(python_version="3.11")
    .apt_install(
        "ffmpeg",
        "fonts-dejavu-core",
        "fonts-thai-tlwg",
        "git",
        "curl",
        "libgl1",
        "libglib2.0-0",
        "libsm6",
        "libxext6",
        "libxrender1",
    )
    .run_commands(
        "git clone --depth 1 https://github.com/comfyanonymous/ComfyUI.git /opt/ComfyUI",
        "git clone --depth 1 https://github.com/kijai/ComfyUI-KJNodes.git /opt/ComfyUI/custom_nodes/ComfyUI-KJNodes",
        "git clone --depth 1 https://github.com/Fannovel16/ComfyUI-Frame-Interpolation.git /opt/ComfyUI/custom_nodes/ComfyUI-Frame-Interpolation",
        "git clone --depth 1 https://github.com/cubiq/ComfyUI_IPAdapter_plus.git /opt/ComfyUI/custom_nodes/ComfyUI_IPAdapter_plus",
        "pip install --no-cache-dir -r /opt/ComfyUI/requirements.txt sageattention einops kornia opencv-python-headless color-matcher matplotlib mss huggingface_hub hf_transfer requests pillow scipy soundfile",
        "mkdir -p /usr/share/fonts/anidirector",
        "curl -fsSL 'https://github.com/google/fonts/raw/main/ofl/playfairdisplay/PlayfairDisplay-Italic%5Bwght%5D.ttf' -o /usr/share/fonts/anidirector/PlayfairDisplay-Italic.ttf",
        "curl -fsSL 'https://github.com/google/fonts/raw/main/ofl/cormorantgaramond/CormorantGaramond-Italic%5Bwght%5D.ttf' -o /usr/share/fonts/anidirector/CormorantGaramond-Italic.ttf",
        "curl -fsSL 'https://github.com/google/fonts/raw/main/ofl/cinzel/Cinzel%5Bwght%5D.ttf' -o /usr/share/fonts/anidirector/Cinzel-Regular.ttf",
        "curl -fsSL 'https://github.com/google/fonts/raw/main/ofl/greatvibes/GreatVibes-Regular.ttf' -o /usr/share/fonts/anidirector/GreatVibes-Regular.ttf",
        "curl -fsSL 'https://github.com/google/fonts/raw/main/ofl/notosansthai/NotoSansThai%5Bwdth%2Cwght%5D.ttf' -o /usr/share/fonts/anidirector/NotoSansThai-Bold.ttf",
    )
    .env({
        "ANIDIRECTOR_GPU": str(GPU_SPEC or "none"),
        "HF_XET_HIGH_PERFORMANCE": "1",
        "COMFY_DIR": "/opt/ComfyUI",
        "ANIDIRECTOR_FONT_DIR": "/usr/share/fonts/anidirector",
    })
)

# Image 3: Isolated HunyuanVideo-Foley-XL image (avoids transformers/numpy conflicts with ComfyUI)
foley_gpu_image = (
    modal.Image.debian_slim(python_version="3.11")
    .apt_install("ffmpeg", "git", "curl", "libsndfile1", "libgl1", "libglib2.0-0")
    .run_commands(
        "git clone --depth 1 https://github.com/Tencent-Hunyuan/HunyuanVideo-Foley.git /opt/HunyuanVideo-Foley",
        "pip install --no-cache-dir 'torch==2.5.1' 'torchvision==0.20.1' 'torchaudio==2.5.1' numpy==1.26.4 scipy diffusers timm accelerate sentencepiece pillow av einops pyyaml omegaconf easydict loguru tqdm soundfile huggingface_hub hf_transfer 'git+https://github.com/huggingface/transformers@v4.49.0-SigLIP-2' 'git+https://github.com/descriptinc/audiotools'",
    )
    .env({
        "ANIDIRECTOR_GPU": str(GPU_SPEC or "none"),
        "HF_HOME": "/models/hf_cache",
        "HF_XET_HIGH_PERFORMANCE": "1",
        "FOLEY_DIR": "/opt/HunyuanVideo-Foley",
    })
)

# Image 4: Isolated MMAudio V2 (large_44k_v2) image for razor-sharp per-shot synced video-to-audio Foley
mmaudio_gpu_image = (
    modal.Image.debian_slim(python_version="3.11")
    .apt_install("ffmpeg", "git", "curl", "libsndfile1", "libgl1", "libglib2.0-0")
    .run_commands(
        "git clone --depth 1 https://github.com/hkchengrex/MMAudio.git /opt/MMAudio",
        "pip install --no-cache-dir 'torch==2.5.1' 'torchvision==0.20.1' 'torchaudio==2.5.1' 'numpy==1.26.4' open_clip_torch timm einops av soundfile scipy torchdiffeq tensordict nitrous-ema colorlog hydra-core hydra_colorlog librosa pillow huggingface_hub hf_transfer",
        "pip install --no-cache-dir --no-deps -e /opt/MMAudio",
    )
    .env({
        "ANIDIRECTOR_GPU": str(GPU_SPEC or "none"),
        "HF_HOME": "/models/hf_cache",
        "HF_XET_HIGH_PERFORMANCE": "1",
        "MMAUDIO_DIR": "/opt/MMAudio",
    })
)

app = modal.App(APP_NAME)
model_volume = modal.Volume.from_name(MODEL_VOLUME_NAME, create_if_missing=True)
output_volume = modal.Volume.from_name(OUTPUT_VOLUME_NAME, create_if_missing=True)
_COMFY_PROC = None


def _download_or_decode_ref(ref: str, dst: Path) -> bool:
    if not ref:
        return False
    ref = str(ref).strip()
    if ref.startswith("data:"):
        _, b64 = ref.split(",", 1)
        dst.write_bytes(base64.b64decode(b64))
        return True
    if ref.startswith("http://") or ref.startswith("https://"):
        req = urllib.request.Request(ref, headers={"User-Agent": "AniDirector-Modal-Worker/4.3"})
        with urllib.request.urlopen(req, timeout=60) as resp:
            dst.write_bytes(resp.read())
        return True
    if len(ref) > 128 and " " not in ref and "/" not in ref[:8]:
        try:
            dst.write_bytes(base64.b64decode(ref))
            return True
        except Exception:
            return False
    return False


def _run_cmd(cmd: list[str], label: str, log_list: list[str] | None = None) -> subprocess.CompletedProcess:
    if log_list is not None:
        compact = " ".join(c if len(c) < 120 else c[:117] + "..." for c in cmd)
        log_list.append(compact)
    proc = subprocess.run(cmd, capture_output=True, text=True)
    if proc.returncode != 0:
        raise RuntimeError(f"{label} failed (rc={proc.returncode}): {proc.stderr[-900:]}")
    return proc


def _probe_media(path: str) -> tuple[float, bool, int, int]:
    """Return (duration_sec, has_audio_stream, width, height) via ffprobe."""
    cmd = [
        "ffprobe",
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-show_entries",
        "stream=codec_type,width,height",
        "-of",
        "json",
        path,
    ]
    proc = subprocess.run(cmd, capture_output=True, text=True)
    if proc.returncode != 0:
        return 3.0, False, 720, 1280
    try:
        info = json.loads(proc.stdout or "{}")
    except Exception:
        return 3.0, False, 720, 1280
    dur = 3.0
    try:
        dur = float((info.get("format") or {}).get("duration") or 3.0)
    except Exception:
        dur = 3.0
    streams = info.get("streams") or []
    has_audio = any(str(s.get("codec_type")) == "audio" for s in streams)
    vid = next((s for s in streams if str(s.get("codec_type")) == "video"), {})
    w = int(vid.get("width") or 720)
    h = int(vid.get("height") or 1280)
    return max(0.2, dur), has_audio, w, h


def _audio_mean_volume_db(audio_path: str) -> float:
    """Measure mean_volume (dB) via ffmpeg volumedetect; returns -99.0 if silent/unreadable."""
    cmd = ["ffmpeg", "-v", "info", "-i", audio_path, "-af", "volumedetect", "-f", "null", "-"]
    proc = subprocess.run(cmd, capture_output=True, text=True)
    text = (proc.stderr or "") + "\\n" + (proc.stdout or "")
    m = re.search(r"mean_volume:\\s*(-?[0-9]+(?:\\.[0-9]+)?)\\s*dB", text)
    if m:
        try:
            return float(m.group(1))
        except Exception:
            return -99.0
    return -99.0


def _supported_xfade_transitions() -> set[str]:
    proc = subprocess.run(["ffmpeg", "-h", "filter=xfade"], capture_output=True, text=True)
    text = (proc.stdout or "") + "\\n" + (proc.stderr or "")
    known = {"fade", "fadeblack", "fadewhite", "zoomin", "smoothleft", "smoothright", "slideleft", "dissolve"}
    return {t for t in known if t in text}


def _hex_to_rgb(value: str, fallback: tuple[int, int, int]) -> tuple[int, int, int]:
    raw = str(value or "").strip().lstrip("#")
    if len(raw) == 6:
        try:
            return (int(raw[0:2], 16), int(raw[2:4], 16), int(raw[4:6], 16))
        except Exception:
            return fallback
    return fallback


def _resolve_end_card_font_path(font_label: str, text_val: str) -> tuple[str, str]:
    """Select real installed Google Font TTF matching user selection (auto Noto Sans Thai for Thai script)."""
    has_thai = any("\\u0e00" <= ch <= "\\u0e7f" for ch in text_val)
    lbl = str(font_label or "").lower()
    if has_thai or "thai" in lbl or "noto" in lbl:
        candidates = [
            (f"{FONT_DIR}/NotoSansThai-Bold.ttf", "Noto Sans Thai Bold"),
            ("/usr/share/fonts/truetype/tlwg/Garuda-Bold.ttf", "Garuda Bold (Thai Fallback)"),
        ]
    elif "cormorant" in lbl:
        candidates = [(f"{FONT_DIR}/CormorantGaramond-Italic.ttf", "Cormorant Garamond Italic")]
    elif "cinzel" in lbl:
        candidates = [(f"{FONT_DIR}/Cinzel-Regular.ttf", "Cinzel Regular")]
    elif "great vibes" in lbl or "vibes" in lbl:
        candidates = [(f"{FONT_DIR}/GreatVibes-Regular.ttf", "Great Vibes Script")]
    else:
        candidates = [(f"{FONT_DIR}/PlayfairDisplay-Italic.ttf", "Playfair Display Italic")]
    candidates += [
        (f"{FONT_DIR}/PlayfairDisplay-Italic.ttf", "Playfair Display Italic"),
        ("/usr/share/fonts/truetype/dejavu/DejaVuSerif-BoldItalic.ttf", "DejaVu Serif Bold Italic"),
    ]
    for fp, name in candidates:
        if os.path.exists(fp) and os.path.getsize(fp) > 10000:
            return fp, name
    return "", "PIL Default"


def _render_end_card_png(
    out_png: Path,
    width: int,
    height: int,
    verse: str,
    font_label: str,
    text_color: str,
    glow_color: str,
    bg_path: Path | None = None,
) -> str:
    """Create 9:16 theatrical End Card PNG with real Google Font placed ABOVE bottom 20% Safe Zone (62%-72%)."""
    from PIL import Image, ImageDraw, ImageFilter, ImageFont

    base = Image.new("RGBA", (width, height), (5, 8, 17, 255))
    if bg_path and bg_path.exists():
        try:
            bg = Image.open(bg_path).convert("RGBA")
            scale = max(width / max(1, bg.width), height / max(1, bg.height))
            nw, nh = int(bg.width * scale), int(bg.height * scale)
            bg = bg.resize((nw, nh), Image.Resampling.LANCZOS)
            left = max(0, (nw - width) // 2)
            top = max(0, (nh - height) // 2)
            bg = bg.crop((left, top, left + width, top + height))
            base = Image.alpha_composite(base, bg)
        except Exception:
            pass

    glow_rgb = _hex_to_rgb(glow_color, (245, 158, 11))
    txt_rgb = _hex_to_rgb(text_color, (255, 226, 154))

    overlay = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    odraw = ImageDraw.Draw(overlay)
    for step in range(height):
        ratio = step / max(1, height - 1)
        alpha = int(max(40, min(230, 50 + (ratio ** 1.6) * 180)))
        odraw.line([(0, step), (width, step)], fill=(3, 6, 12, alpha))

    glow_layer = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(glow_layer)
    cx, cy = width // 2, int(height * 0.36)
    r = int(width * 0.42)
    gdraw.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(glow_rgb[0], glow_rgb[1], glow_rgb[2], 64))
    glow_layer = glow_layer.filter(ImageFilter.GaussianBlur(radius=int(width * 0.12)))

    base = Image.alpha_composite(base, glow_layer)
    base = Image.alpha_composite(base, overlay)

    text_val = (verse or "Even in the longest night,\\nsmall paws guard the dawn.").strip()
    font_path, used_font_name = _resolve_end_card_font_path(font_label, text_val)
    font_size = max(32, int(width * 0.052))
    if font_path:
        try:
            font = ImageFont.truetype(font_path, font_size)
            try:
                # Set SemiBold/Bold axis gracefully on variable fonts
                font.set_variation_by_axes([600] if "wght" in font.get_variation_names() else [])
            except Exception:
                pass
        except Exception:
            font = ImageFont.load_default()
    else:
        font = ImageFont.load_default()

    wrapped_lines: list[str] = []
    for raw_line in text_val.splitlines():
        raw_line = raw_line.strip()
        if not raw_line:
            continue
        wrapped_lines.extend(textwrap.wrap(raw_line, width=28) or [raw_line])
    if not wrapped_lines:
        wrapped_lines = ["Small paws guard the dawn."]

    line_gap = int(font_size * 1.42)
    block_h = len(wrapped_lines) * line_gap
    # Raised cleanly above bottom 20% Safe Zone (62%-72% vertical band!)
    desired_y = int(height * 0.66) - block_h // 2
    min_y = int(height * 0.60)
    max_y = max(min_y, int(height * 0.74) - block_h)
    y_start = max(min_y, min(max_y, desired_y))

    txt_glow = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    tg_draw = ImageDraw.Draw(txt_glow)
    txt_main = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    tm_draw = ImageDraw.Draw(txt_main)

    for idx, line in enumerate(wrapped_lines):
        y = y_start + idx * line_gap
        bbox = tm_draw.textbbox((0, 0), line, font=font)
        tw = bbox[2] - bbox[0]
        x = (width - tw) // 2
        tg_draw.text((x, y), line, font=font, fill=(glow_rgb[0], glow_rgb[1], glow_rgb[2], 185))
        tm_draw.text((x, y), line, font=font, fill=(txt_rgb[0], txt_rgb[1], txt_rgb[2], 255))

    txt_glow = txt_glow.filter(ImageFilter.GaussianBlur(radius=6))
    base = Image.alpha_composite(base, txt_glow)
    base = Image.alpha_composite(base, txt_main)
    base.convert("RGB").save(str(out_png), "PNG")
    return used_font_name


def _render_poetic_overlay_rgba(
    out_png: Path,
    width: int,
    height: int,
    verse: str,
    font_label: str,
    text_color: str,
    glow_color: str,
) -> str:
    """Create transparent RGBA Poetic Overlay PNG (subtle bottom scrim 54%-100%, verse in 62%-72% above Safe Zone 20%)."""
    from PIL import Image, ImageDraw, ImageFilter, ImageFont

    base = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    scrim = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    sdraw = ImageDraw.Draw(scrim)
    scrim_start = int(height * 0.54)
    scrim_span = max(1, height - scrim_start)
    for y in range(scrim_start, height):
        ratio = (y - scrim_start) / scrim_span
        alpha = int(max(0, min(165, (ratio ** 1.45) * 165)))
        sdraw.line([(0, y), (width, y)], fill=(3, 6, 14, alpha))
    base = Image.alpha_composite(base, scrim)

    glow_rgb = _hex_to_rgb(glow_color, (245, 158, 11))
    txt_rgb = _hex_to_rgb(text_color, (255, 226, 154))
    text_val = (verse or "Even in the longest night,\\nsmall paws guard the dawn.").strip()
    font_path, used_font_name = _resolve_end_card_font_path(font_label, text_val)
    font_size = max(32, int(width * 0.050))
    if font_path:
        try:
            font = ImageFont.truetype(font_path, font_size)
            try:
                font.set_variation_by_axes([600] if "wght" in font.get_variation_names() else [])
            except Exception:
                pass
        except Exception:
            font = ImageFont.load_default()
    else:
        font = ImageFont.load_default()

    wrapped_lines: list[str] = []
    for raw_line in text_val.splitlines():
        raw_line = raw_line.strip()
        if not raw_line:
            continue
        wrapped_lines.extend(textwrap.wrap(raw_line, width=28) or [raw_line])
    if not wrapped_lines:
        wrapped_lines = ["Small paws guard the dawn."]

    line_gap = int(font_size * 1.40)
    block_h = len(wrapped_lines) * line_gap
    desired_y = int(height * 0.67) - block_h // 2
    min_y = int(height * 0.60)
    max_y = max(min_y, int(height * 0.75) - block_h)
    y_start = max(min_y, min(max_y, desired_y))

    txt_shadow = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    ts_draw = ImageDraw.Draw(txt_shadow)
    txt_glow = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    tg_draw = ImageDraw.Draw(txt_glow)
    txt_main = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    tm_draw = ImageDraw.Draw(txt_main)

    for idx, line in enumerate(wrapped_lines):
        y = y_start + idx * line_gap
        bbox = tm_draw.textbbox((0, 0), line, font=font)
        tw = bbox[2] - bbox[0]
        x = (width - tw) // 2
        ts_draw.text((x + 2, y + 3), line, font=font, fill=(0, 0, 0, 210))
        tg_draw.text((x, y), line, font=font, fill=(glow_rgb[0], glow_rgb[1], glow_rgb[2], 195))
        tm_draw.text((x, y), line, font=font, fill=(txt_rgb[0], txt_rgb[1], txt_rgb[2], 255))

    txt_shadow = txt_shadow.filter(ImageFilter.GaussianBlur(radius=4))
    txt_glow = txt_glow.filter(ImageFilter.GaussianBlur(radius=7))
    base = Image.alpha_composite(base, txt_shadow)
    base = Image.alpha_composite(base, txt_glow)
    base = Image.alpha_composite(base, txt_main)
    base.save(str(out_png), "PNG")
    return used_font_name


def _choose_clear_overlay_band(sample_mp4: str, requested_pos: str = "auto") -> str:
    """Inspect a frame from the final 1.5s and choose upper_third vs lower_safe with lowest edge clutter + brightness."""
    pos = str(requested_pos or "auto").strip().lower()
    if pos in ("upper_third", "lower_safe"):
        return pos
    try:
        from PIL import Image, ImageFilter
        dur, _, _, _ = _probe_media(sample_mp4)
        sample_ts = max(0.0, dur - 1.2)
        with tempfile.NamedTemporaryFile(suffix=".png", delete=False) as tf:
            tmp_png = tf.name
        proc = subprocess.run(
            ["ffmpeg", "-y", "-v", "error", "-ss", f"{sample_ts:.3f}", "-i", sample_mp4, "-frames:v", "1", tmp_png],
            capture_output=True,
        )
        if proc.returncode != 0:
            return "upper_third"
        im = Image.open(tmp_png).convert("L").resize((270, 480))
        edges = im.filter(ImageFilter.FIND_EDGES)
        px_l = list(im.getdata())
        px_e = list(edges.getdata())
        Path(tmp_png).unlink(missing_ok=True)

        def band_score(y0_pct: float, y1_pct: float) -> float:
            y0, y1 = int(480 * y0_pct), int(480 * y1_pct)
            sl_l = px_l[y0 * 270 : y1 * 270]
            sl_e = px_e[y0 * 270 : y1 * 270]
            mean_l = sum(sl_l) / max(1, len(sl_l))
            mean_e = sum(sl_e) / max(1, len(sl_e))
            return mean_e * 2.2 + mean_l * 0.6

        upper_sc = band_score(0.11, 0.27)
        lower_sc = band_score(0.62, 0.76)
        return "upper_third" if upper_sc <= lower_sc * 1.05 else "lower_safe"
    except Exception:
        return "upper_third"


def _render_poetic_overlay_layers(
    out_dir: Path,
    width: int,
    height: int,
    verse: str,
    font_label: str,
    band: str = "upper_third",
    text_color: str = "#FFFFFF",
    outline_color: tuple[int, int, int] = (8, 12, 22),
) -> tuple[Path, list[Path], str, str]:
    """Render Gold-Standard Poetic Overlay: localized soft scrim + per-line white serif italic RGBA PNGs with sharp dark outline."""
    from PIL import Image, ImageDraw, ImageFilter, ImageFont

    out_dir.mkdir(parents=True, exist_ok=True)
    safe_band = "upper_third" if str(band).lower() == "upper_third" else "lower_safe"

    # Localized soft gradient scrim ONLY around the chosen clear band
    scrim = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    sdraw = ImageDraw.Draw(scrim)
    if safe_band == "upper_third":
        y_center = int(height * 0.19)
        span = int(height * 0.15)
        for y in range(max(0, y_center - span), min(height, y_center + span)):
            dist = abs(y - y_center) / max(1, span)
            alpha = int(max(0, min(132, ((1.0 - dist) ** 1.35) * 132)))
            sdraw.line([(0, y), (width, y)], fill=(4, 7, 15, alpha))
    else:
        scrim_start = int(height * 0.56)
        scrim_span = max(1, height - scrim_start)
        for y in range(scrim_start, height):
            ratio = (y - scrim_start) / scrim_span
            alpha = int(max(0, min(145, (ratio ** 1.35) * 145)))
            sdraw.line([(0, y), (width, y)], fill=(4, 7, 15, alpha))
    scrim_path = out_dir / "poetic_scrim.png"
    scrim.save(str(scrim_path), "PNG")

    txt_rgb = _hex_to_rgb(text_color or "#FFFFFF", (255, 255, 255))
    text_val = (verse or "The heaviest hours lose their weight,\\nwhere warm paws guard the quiet dawn.").strip()
    font_path, used_font_name = _resolve_end_card_font_path(font_label or "Playfair Display SemiBold Italic", text_val)
    font_size = max(34, int(width * 0.050))
    if font_path:
        try:
            font = ImageFont.truetype(font_path, font_size)
            try:
                if "wght" in font.get_variation_names():
                    font.set_variation_by_axes([600])
            except Exception:
                pass
        except Exception:
            font = ImageFont.load_default()
    else:
        font = ImageFont.load_default()

    wrapped_lines: list[str] = []
    for raw_line in text_val.splitlines():
        raw_line = raw_line.strip()
        if not raw_line:
            continue
        wrapped_lines.extend(textwrap.wrap(raw_line, width=28) or [raw_line])
    if not wrapped_lines:
        wrapped_lines = ["Warm paws guard the quiet dawn."]

    line_gap = int(font_size * 1.44)
    block_h = len(wrapped_lines) * line_gap
    if safe_band == "upper_third":
        y_start = max(int(height * 0.11), int(height * 0.19) - block_h // 2)
    else:
        desired_y = int(height * 0.67) - block_h // 2
        min_y = int(height * 0.60)
        max_y = max(min_y, int(height * 0.75) - block_h)
        y_start = max(min_y, min(max_y, desired_y))

    line_paths: list[Path] = []
    stroke_w = max(2, int(round(width / 360)))
    for idx, line in enumerate(wrapped_lines):
        y = y_start + idx * line_gap
        shadow_layer = Image.new("RGBA", (width, height), (0, 0, 0, 0))
        sh_draw = ImageDraw.Draw(shadow_layer)
        main_layer = Image.new("RGBA", (width, height), (0, 0, 0, 0))
        mn_draw = ImageDraw.Draw(main_layer)

        bbox = mn_draw.textbbox((0, 0), line, font=font, stroke_width=stroke_w)
        tw = bbox[2] - bbox[0]
        x = (width - tw) // 2

        sh_draw.text((x + 3, y + 5), line, font=font, fill=(0, 0, 0, 225), stroke_width=stroke_w + 1, stroke_fill=(0, 0, 0, 210))
        shadow_layer = shadow_layer.filter(ImageFilter.GaussianBlur(radius=6))
        mn_draw.text(
            (x, y),
            line,
            font=font,
            fill=(txt_rgb[0], txt_rgb[1], txt_rgb[2], 255),
            stroke_width=stroke_w,
            stroke_fill=(outline_color[0], outline_color[1], outline_color[2], 245),
        )
        composed = Image.alpha_composite(shadow_layer, main_layer)
        lp = out_dir / f"poetic_line_{idx:02d}.png"
        composed.save(str(lp), "PNG")
        line_paths.append(lp)

    return scrim_path, line_paths, used_font_name, safe_band


def _measure_ebur128_lufs(audio_path: str) -> float:
    proc = subprocess.run(
        ["ffmpeg", "-i", audio_path, "-af", "ebur128=peak=true", "-f", "null", "-"],
        capture_output=True,
        text=True,
    )
    matches = re.findall(r"I:\\s*(-?[0-9.]+)\\s*LUFS", proc.stderr or "")
    if matches:
        return float(matches[-1])
    return -20.0


def extract_last_frame_jpeg(mp4_path: str, out_jpg: str) -> str:
    """Auto Last-Frame Chaining helper: extract actual final frame for next shot First Frame ONLY."""
    cmd = ["ffmpeg", "-y", "-sseof", "-0.1", "-i", mp4_path, "-frames:v", "1", "-q:v", "2", out_jpg]
    _run_cmd(cmd, "ffmpeg last-frame extraction")
    if not os.path.exists(out_jpg):
        raise RuntimeError("ffmpeg last-frame extraction did not produce output jpeg")
    return out_jpg


def _http_json(url: str, payload: dict | None = None, timeout: int = 30) -> dict:
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    headers = {"Content-Type": "application/json"} if payload is not None else {}
    req = urllib.request.Request(url, data=data, headers=headers, method="POST" if data else "GET")
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        body = ""
        try:
            body = exc.read().decode("utf-8", errors="replace")[:2000]
        except Exception:
            pass
        raise RuntimeError(f"HTTP {exc.code} from {url}: {body or exc.reason}")


def _ensure_comfy_models(include_cinema_pro: bool = True, include_upscale: bool = True) -> dict:
    """Download ungated Comfy-Org Wan 2.2 (5B + A14B MoE + LightX2V), ACE-Step 1.5, and Real-ESRGAN to /models."""
    from huggingface_hub import hf_hub_download

    try:
        model_volume.reload()
    except Exception:
        pass

    results = []
    downloaded_any = False

    hf_list = HF_COMFY_MODELS if include_cinema_pro else HF_COMFY_MODELS[:3]
    for repo_id, hf_filename, dst_str in hf_list:
        dst = Path(dst_str)
        dst.parent.mkdir(parents=True, exist_ok=True)
        if dst.exists() and dst.stat().st_size > 1_000_000:
            results.append({"file": dst.name, "bytes": dst.stat().st_size, "status": "cached"})
            continue

        tmp_dir = Path("/tmp/hf_dl")
        tmp_dir.mkdir(parents=True, exist_ok=True)
        t0 = time.time()
        local_path = hf_hub_download(repo_id=repo_id, filename=hf_filename, local_dir=str(tmp_dir))
        tmp_target = dst.with_suffix(dst.suffix + ".part")
        shutil.copy2(local_path, tmp_target)
        tmp_target.replace(dst)
        try:
            Path(local_path).unlink(missing_ok=True)
        except Exception:
            pass
        downloaded_any = True
        results.append({"file": dst.name, "bytes": dst.stat().st_size, "status": "downloaded", "elapsed_sec": round(time.time() - t0, 1)})

    if include_upscale:
        for url, dst_str in DIRECT_UPSCALE_MODELS:
            dst = Path(dst_str)
            dst.parent.mkdir(parents=True, exist_ok=True)
            if dst.exists() and dst.stat().st_size > 500_000:
                results.append({"file": dst.name, "bytes": dst.stat().st_size, "status": "cached"})
                continue
            t0 = time.time()
            req = urllib.request.Request(url, headers={"User-Agent": "AniDirector-Modal-Worker/4.3"})
            tmp_target = dst.with_suffix(dst.suffix + ".part")
            with urllib.request.urlopen(req, timeout=180) as resp, open(tmp_target, "wb") as fp:
                shutil.copyfileobj(resp, fp)
            tmp_target.replace(dst)
            downloaded_any = True
            results.append({"file": dst.name, "bytes": dst.stat().st_size, "status": "downloaded", "elapsed_sec": round(time.time() - t0, 1)})

    if downloaded_any:
        model_volume.commit()
    return {"ok": True, "volume": MODEL_VOLUME_NAME, "files": results}


def _ensure_foley_models() -> dict:
    """Download HunyuanVideo-Foley-XL + SigLIP2 + CLAP into persistent /models."""
    from huggingface_hub import hf_hub_download
    from transformers import AutoModel, AutoTokenizer, ClapTextModelWithProjection

    try:
        model_volume.reload()
    except Exception:
        pass

    os.environ["HF_HOME"] = "/models/hf_cache"
    results = []
    downloaded_any = False

    for repo_id, hf_filename, dst_str in FOLEY_HF_FILES:
        dst = Path(dst_str)
        dst.parent.mkdir(parents=True, exist_ok=True)
        if dst.exists() and dst.stat().st_size > 500:
            results.append({"file": dst.name, "bytes": dst.stat().st_size, "status": "cached"})
            continue
        t0 = time.time()
        tmp_dir = Path("/tmp/hf_foley")
        tmp_dir.mkdir(parents=True, exist_ok=True)
        local_path = hf_hub_download(repo_id=repo_id, filename=hf_filename, local_dir=str(tmp_dir))
        shutil.copy2(local_path, dst)
        try:
            Path(local_path).unlink(missing_ok=True)
        except Exception:
            pass
        downloaded_any = True
        results.append({"file": dst.name, "bytes": dst.stat().st_size, "status": "downloaded", "elapsed_sec": round(time.time() - t0, 1)})

    # Pre-cache Hugging Face encoders onto /models/hf_cache
    Path("/models/hf_cache").mkdir(parents=True, exist_ok=True)
    if not (Path("/models/hf_cache") / ".anidirector_encoders_ready").exists():
        AutoModel.from_pretrained("google/siglip2-base-patch16-512")
        AutoTokenizer.from_pretrained("laion/larger_clap_general")
        ClapTextModelWithProjection.from_pretrained("laion/larger_clap_general")
        (Path("/models/hf_cache") / ".anidirector_encoders_ready").write_text("ok", encoding="utf-8")
        downloaded_any = True
        results.append({"file": "siglip2+clap_encoders", "status": "downloaded"})
    else:
        results.append({"file": "siglip2+clap_encoders", "status": "cached"})

    if downloaded_any:
        model_volume.commit()
    return {"ok": True, "volume": MODEL_VOLUME_NAME, "files": results}


def _ensure_mmaudio_models() -> dict:
    """Download MMAudio V2 (large_44k_v2 + v1-44 VAE + Synchformer) into persistent /models/mmaudio."""
    from huggingface_hub import hf_hub_download

    try:
        model_volume.reload()
    except Exception:
        pass

    os.environ["HF_HOME"] = "/models/hf_cache"
    results = []
    downloaded_any = False

    for repo_id, hf_filename, dst_str in MMAUDIO_HF_FILES:
        dst = Path(dst_str)
        dst.parent.mkdir(parents=True, exist_ok=True)
        if dst.exists() and dst.stat().st_size > 1_000_000:
            results.append({"file": dst.name, "bytes": dst.stat().st_size, "status": "cached"})
            continue
        t0 = time.time()
        tmp_dir = Path("/tmp/hf_mmaudio")
        tmp_dir.mkdir(parents=True, exist_ok=True)
        local_path = hf_hub_download(repo_id=repo_id, filename=hf_filename, local_dir=str(tmp_dir))
        tmp_target = dst.with_suffix(dst.suffix + ".part")
        shutil.copy2(local_path, tmp_target)
        tmp_target.replace(dst)
        try:
            Path(local_path).unlink(missing_ok=True)
        except Exception:
            pass
        downloaded_any = True
        results.append({"file": dst.name, "bytes": dst.stat().st_size, "status": "downloaded", "elapsed_sec": round(time.time() - t0, 1)})

    if downloaded_any:
        model_volume.commit()
    return {"ok": True, "volume": MODEL_VOLUME_NAME, "files": results}


def _free_comfy_vram() -> None:
    """Unload active ComfyUI models cleanly between SDXL / Wan / AniSora / LTX-2.5 / ACE-Step on 46GB L40S."""
    try:
        _http_json(f"{COMFY_API_BASE}/free", {"unload_models": True, "free_memory": True}, timeout=20)
        time.sleep(0.6)
    except Exception:
        pass


def _comfy_health_ok() -> bool:
    try:
        req = urllib.request.Request(f"{COMFY_API_BASE}/system_stats", method="GET")
        with urllib.request.urlopen(req, timeout=2.5) as resp:
            return resp.status == 200
    except Exception:
        return False


def _ensure_comfyui_running(timeout_sec: int = 120) -> None:
    """Write extra_model_paths.yaml, start ComfyUI on 127.0.0.1:8188 if needed, wait until 200 OK."""
    global _COMFY_PROC
    extra_yaml = Path(COMFY_DIR) / "extra_model_paths.yaml"
    extra_yaml.write_text(
        "anidirector:\\n"
        "  base_path: /models\\n"
        "  diffusion_models: diffusion_models\\n"
        "  unet: diffusion_models\\n"
        "  text_encoders: text_encoders\\n"
        "  clip: text_encoders\\n"
        "  vae: vae\\n"
        "  loras: loras\\n"
        "  checkpoints: checkpoints\\n"
        "  upscale_models: upscale_models\\n"
        "  clip_vision: clip_vision\\n"
        "  ipadapter: ipadapter\\n",
        encoding="utf-8",
    )

    # Symlink persistent RIFE v4.9 weights so ComfyUI-Frame-Interpolation runs offline from /models
    rife_ckpt_dir = Path(COMFY_DIR) / "custom_nodes" / "ComfyUI-Frame-Interpolation" / "ckpts" / "rife"
    rife_src = Path("/models/rife/rife49.pth")
    if rife_src.exists() and rife_src.stat().st_size > 1_000_000:
        rife_ckpt_dir.mkdir(parents=True, exist_ok=True)
        rife_dst = rife_ckpt_dir / "rife49.pth"
        if not rife_dst.exists():
            try:
                rife_dst.symlink_to(rife_src)
            except Exception:
                shutil.copy2(rife_src, rife_dst)

    if _comfy_health_ok():
        return

    log_path = Path("/tmp/comfyui.log")
    if _COMFY_PROC is None or _COMFY_PROC.poll() is not None:
        log_fp = open(log_path, "ab")
        _COMFY_PROC = subprocess.Popen(
            ["python3", f"{COMFY_DIR}/main.py", "--listen", "127.0.0.1", "--port", "8188", "--disable-auto-launch"],
            cwd=COMFY_DIR,
            stdout=log_fp,
            stderr=subprocess.STDOUT,
        )

    deadline = time.time() + timeout_sec
    while time.time() < deadline:
        if _comfy_health_ok():
            return
        if _COMFY_PROC is not None and _COMFY_PROC.poll() is not None:
            tail = ""
            try:
                tail = log_path.read_text(encoding="utf-8", errors="replace")[-1600:]
            except Exception:
                pass
            raise RuntimeError(f"ComfyUI exited early (rc={_COMFY_PROC.returncode}):\\n{tail}")
        time.sleep(1.0)

    raise RuntimeError(f"ComfyUI failed to answer /system_stats within {timeout_sec}s")


def _save_video_node_inputs(object_info: dict, filename_prefix: str) -> dict:
    save_video_info = (object_info.get("SaveVideo") or {}).get("input") or {}
    save_req = save_video_info.get("required") or {}
    save_opt = save_video_info.get("optional") or {}
    save_inputs: dict = {"video": ["11", 0], "filename_prefix": filename_prefix, "format": "mp4"}
    if "codec" in save_req:
        save_inputs["codec"] = "auto"
    elif "codec" in save_opt and "COMBO" in str(save_opt["codec"]):
        save_inputs["codec"] = "auto"
    return save_inputs


def _build_sdxl_keyframe_workflow(
    prompt_text: str,
    negative_text: str,
    width: int,
    height: int,
    seed: int,
    shot_idx: int,
    character_ref_name: str | None,
    object_info: dict,
    ipadapter_weight: float = 0.58,
) -> dict:
    """Stage 1 Animagine XL 4.0 Opt + IP-Adapter Plus SDXL Character Lock (native 9:16 768x1344)."""
    wf: dict = {
        "1": {"class_type": "CheckpointLoaderSimple", "inputs": {"ckpt_name": "animagine-xl-4.0-opt.safetensors"}},
        "2": {"class_type": "CLIPTextEncode", "inputs": {"clip": ["1", 1], "text": prompt_text}},
        "3": {"class_type": "CLIPTextEncode", "inputs": {"clip": ["1", 1], "text": negative_text}},
        "4": {"class_type": "EmptyLatentImage", "inputs": {"width": width, "height": height, "batch_size": 1}},
    }
    model_ref = ["1", 0]
    has_ip = (
        bool(character_ref_name)
        and "IPAdapterModelLoader" in object_info
        and "CLIPVisionLoader" in object_info
        and "IPAdapterAdvanced" in object_info
        and Path("/models/ipadapter/ip-adapter-plus_sdxl_vit-h.safetensors").exists()
        and Path("/models/clip_vision/CLIP-ViT-H-14-laion2B-s32B-b79K.safetensors").exists()
    )
    if has_ip:
        wf["10"] = {"class_type": "CLIPVisionLoader", "inputs": {"clip_name": "CLIP-ViT-H-14-laion2B-s32B-b79K.safetensors"}}
        wf["11"] = {"class_type": "IPAdapterModelLoader", "inputs": {"ipadapter_file": "ip-adapter-plus_sdxl_vit-h.safetensors"}}
        wf["12"] = {"class_type": "LoadImage", "inputs": {"image": character_ref_name}}
        wf["13"] = {
            "class_type": "IPAdapterAdvanced",
            "inputs": {
                "model": ["1", 0],
                "ipadapter": ["11", 0],
                "image": ["12", 0],
                "weight": float(ipadapter_weight),
                "weight_type": "linear",
                "combine_embeds": "concat",
                "start_at": 0.0,
                "end_at": 0.85,
                "embeds_scaling": "V only",
                "clip_vision": ["10", 0],
            },
        }
        model_ref = ["13", 0]
    wf["5"] = {
        "class_type": "KSampler",
        "inputs": {
            "model": model_ref,
            "seed": seed,
            "steps": 28,
            "cfg": 5.5,
            "sampler_name": "euler_ancestral",
            "scheduler": "normal",
            "positive": ["2", 0],
            "negative": ["3", 0],
            "latent_image": ["4", 0],
            "denoise": 1.0,
        },
    }
    wf["6"] = {"class_type": "VAEDecode", "inputs": {"samples": ["5", 0], "vae": ["1", 2]}}
    wf["7"] = {"class_type": "SaveImage", "inputs": {"images": ["6", 0], "filename_prefix": f"keyframe/anidirector_kf_{shot_idx}"}}
    return wf


def _generate_keyframe_image(
    prompt_text: str,
    negative_text: str,
    out_jpg: Path,
    seed: int,
    shot_idx: int = 0,
    character_ref_path: Path | None = None,
    ipadapter_weight: float = 0.58,
    width: int = 768,
    height: int = 1344,
) -> dict:
    """Run Stage 1 Animagine XL 4.0 Opt (+ optional IP-Adapter Character Lock) and save sharp 9:16 JPEG."""
    from PIL import Image
    _ensure_comfyui_running(timeout_sec=120)
    object_info = _http_json(f"{COMFY_API_BASE}/object_info", timeout=30)
    comfy_input_dir = Path(COMFY_DIR) / "input"
    comfy_input_dir.mkdir(parents=True, exist_ok=True)
    ref_name = None
    if character_ref_path and character_ref_path.exists():
        ref_name = f"anidirector_ipref_{shot_idx}_{int(time.time() * 1000)}.jpg"
        shutil.copy2(character_ref_path, comfy_input_dir / ref_name)

    kf_pos = (
        f"masterpiece, best quality, amazing quality, Makoto Shinkai, CoMix Wave Films, Studio Ghibli warmth, "
        f"theatrical 2D Japanese anime film still, vertical 9:16 full-bleed frame, crisp fine ink linework, "
        f"volumetric lighting, shallow bokeh, no text, no watermark, {prompt_text}"
    )
    kf_neg = (
        f"worst quality, low quality, bad anatomy, 3d, cgi, photorealistic, thick black outlines, chibi, "
        f"flat vector, text, watermark, signature, logo, letterbox, black bars, collar, pet collar, {negative_text}"
    )
    t0 = time.time()
    wf = _build_sdxl_keyframe_workflow(
        kf_pos, kf_neg, width, height, seed, shot_idx, ref_name,
        object_info if isinstance(object_info, dict) else {},
        ipadapter_weight=ipadapter_weight,
    )
    try:
        png_bytes = _run_comfy_prompt_for_file(wf, f"anidirector_kf_{shot_idx}", (".png", ".jpg", ".jpeg", ".webp"), timeout_sec=300)
    finally:
        if ref_name:
            try:
                (comfy_input_dir / ref_name).unlink(missing_ok=True)
            except Exception:
                pass
    tmp_png = out_jpg.with_suffix(".kf.png")
    tmp_png.write_bytes(png_bytes)
    im = Image.open(tmp_png).convert("RGB")
    im.save(str(out_jpg), "JPEG", quality=94)
    tmp_png.unlink(missing_ok=True)
    return {
        "model": "animagine-xl-4.0-opt.safetensors",
        "ip_adapter_locked": bool(ref_name and "IPAdapterAdvanced" in (object_info or {})),
        "width": im.width,
        "height": im.height,
        "seed": seed,
        "elapsed_sec": round(time.time() - t0, 2),
    }


def _build_ltx25_22b_workflow(
    prompt_text: str,
    negative_text: str,
    width: int,
    height: int,
    length: int,
    seed: int,
    shot_idx: int,
    first_frame_name: str | None,
    last_frame_name: str | None,
    object_info: dict,
) -> tuple[dict, str, dict]:
    """LTX-2.5 22B INT8-ConvRot + Gemma 4 12B + Native Synced Video/Audio VAEs (verified Comfy-Org blueprint)."""
    required_nodes = [
        "UNETLoader", "CLIPLoader", "VAELoader", "CLIPTextEncode", "LTXVConditioning",
        "EmptyLTXVLatentVideo", "LTXVEmptyLatentAudio", "LTXVConcatAVLatent", "LTXVSeparateAVLatent",
        "LTXVDualCFGGuider", "KSamplerSelect", "ManualSigmas", "RandomNoise", "SamplerCustomAdvanced",
        "VAEDecodeTiled", "LTXVAudioVAEDecode", "CreateVideo", "SaveVideo",
    ]
    missing = [n for n in required_nodes if n not in object_info]
    if missing:
        raise RuntimeError(f"LTX-2.5 22B ComfyUI nodes missing: {missing}")

    # Align dimensions to multiples of 32 and frame count to 8*n + 1
    w = max(320, (int(width) // 32) * 32)
    h = max(576, (int(height) // 32) * 32)
    ln = max(25, ((int(length) - 1 + 7) // 8) * 8 + 1)
    has_ff = bool(first_frame_name)
    has_lf = bool(first_frame_name and last_frame_name)
    mode_tag = "FLF2V" if has_lf else ("I2V" if has_ff else "T2V")

    wf: dict = {
        "1": {"class_type": "UNETLoader", "inputs": {"unet_name": "ltx-2.5-22b-distilled-transformer-comfy-int8-convrot.safetensors", "weight_dtype": "default"}},
        "2": {"class_type": "CLIPLoader", "inputs": {"clip_name": "gemma4-12b-with-proj-ltx-2.5-comfy-int8-convrot.safetensors", "type": "ltxv", "device": "default"}},
        "3": {"class_type": "VAELoader", "inputs": {"vae_name": "ltx-2.5-video-vae-conv-bf16.safetensors"}},
        "4": {"class_type": "VAELoader", "inputs": {"vae_name": "ltx-2.5-audio-vae-bf16.safetensors"}},
        "5": {"class_type": "CLIPTextEncode", "inputs": {"clip": ["2", 0], "text": prompt_text}},
        "6": {"class_type": "CLIPTextEncode", "inputs": {"clip": ["2", 0], "text": negative_text}},
        "7": {"class_type": "LTXVConditioning", "inputs": {"positive": ["5", 0], "negative": ["6", 0], "frame_rate": 24.0}},
        "8": {"class_type": "EmptyLTXVLatentVideo", "inputs": {"width": w, "height": h, "length": ln, "batch_size": 1}},
        "9": {"class_type": "LTXVEmptyLatentAudio", "inputs": {"frames_number": ln, "frame_rate": 24, "batch_size": 1, "audio_vae": ["4", 0]}},
    }

    pos_ref, neg_ref, vlat_ref = ["7", 0], ["7", 1], ["8", 0]
    used_guides = False
    if has_lf:
        wf["20"] = {"class_type": "LoadImage", "inputs": {"image": first_frame_name}}
        wf["21"] = {"class_type": "LTXVPreprocess", "inputs": {"image": ["20", 0], "img_compression": 18}}
        wf["22"] = {"class_type": "LoadImage", "inputs": {"image": last_frame_name}}
        wf["23"] = {"class_type": "LTXVPreprocess", "inputs": {"image": ["22", 0], "img_compression": 18}}
        wf["24"] = {"class_type": "LTXVAddGuide", "inputs": {"positive": ["7", 0], "negative": ["7", 1], "vae": ["3", 0], "latent": ["8", 0], "image": ["21", 0], "frame_idx": 0, "strength": 0.75}}
        wf["25"] = {"class_type": "LTXVAddGuide", "inputs": {"positive": ["24", 0], "negative": ["24", 1], "vae": ["3", 0], "latent": ["24", 2], "image": ["23", 0], "frame_idx": -1, "strength": 0.70}}
        pos_ref, neg_ref, vlat_ref = ["25", 0], ["25", 1], ["25", 2]
        used_guides = True
    elif has_ff:
        wf["20"] = {"class_type": "LoadImage", "inputs": {"image": first_frame_name}}
        wf["21"] = {"class_type": "LTXVPreprocess", "inputs": {"image": ["20", 0], "img_compression": 18}}
        wf["22"] = {"class_type": "LTXVImgToVideoInplace", "inputs": {"vae": ["3", 0], "image": ["21", 0], "latent": ["8", 0], "strength": 0.75, "bypass": False}}
        vlat_ref = ["22", 0]

    wf["10"] = {"class_type": "LTXVConcatAVLatent", "inputs": {"video_latent": vlat_ref, "audio_latent": ["9", 0]}}
    wf["12"] = {"class_type": "KSamplerSelect", "inputs": {"sampler_name": "euler_ancestral"}}
    wf["13"] = {"class_type": "RandomNoise", "inputs": {"noise_seed": seed}}
    wf["14"] = {"class_type": "ManualSigmas", "inputs": {"sigmas": "1.0, 0.99375, 0.9875, 0.98125, 0.975, 0.909375, 0.725, 0.421875, 0.0"}}
    wf["15"] = {"class_type": "LTXVDualCFGGuider", "inputs": {"model": ["1", 0], "positive": pos_ref, "negative": neg_ref, "video_cfg": 1.0, "audio_cfg": 1.0}}
    wf["16"] = {"class_type": "SamplerCustomAdvanced", "inputs": {"noise": ["13", 0], "guider": ["15", 0], "sampler": ["12", 0], "sigmas": ["14", 0], "latent_image": ["10", 0]}}
    wf["17"] = {"class_type": "LTXVSeparateAVLatent", "inputs": {"av_latent": ["16", 0]}}

    dec_lat_ref = ["17", 0]
    if used_guides:
        wf["17c"] = {"class_type": "LTXVCropGuides", "inputs": {"positive": pos_ref, "negative": neg_ref, "latent": ["17", 0]}}
        dec_lat_ref = ["17c", 2]

    wf["18"] = {"class_type": "VAEDecodeTiled", "inputs": {"samples": dec_lat_ref, "vae": ["3", 0], "tile_size": 512, "overlap": 64, "temporal_size": 64, "temporal_overlap": 16}}
    wf["19"] = {"class_type": "LTXVAudioVAEDecode", "inputs": {"samples": ["17", 1], "audio_vae": ["4", 0]}}
    wf["11"] = {"class_type": "CreateVideo", "inputs": {"images": ["18", 0], "audio": ["19", 0], "fps": 24.0}}
    wf["30"] = {"class_type": "SaveVideo", "inputs": _save_video_node_inputs(object_info, f"video/anidirector_ltx25_{shot_idx}")}
    wf_meta = {
        "mode_tag": mode_tag,
        "engine_family": "ltx_2_5_22b",
        "sampling_steps": 8,
        "use_lightx2v": False,
        "lightx2v_strength": 0.0,
        "anime_lora": None,
        "anime_lora_strength": 0.0,
        "sage_attention": False,
        "rife_interpolated": False,
        "native_audio_embedded": True,
        "latent_w": w,
        "latent_h": h,
        "length_frames": ln,
    }
    return wf, f"{LTX25_MODEL_LABEL} [{mode_tag}]", wf_meta


def _build_wan22_a14b_moe_workflow(
    prompt_text: str,
    negative_text: str,
    width: int,
    height: int,
    length: int,
    seed: int,
    shot_idx: int,
    first_frame_name: str | None,
    last_frame_name: str | None,
    object_info: dict,
    enable_anime_lora: bool = True,
    anime_lora_strength: float = 0.65,
    lightx2v_strength: float = 0.0,
    flow_shift: float = 5.0,
    sampling_steps: int = 24,
    high_cfg: float = 4.5,
    low_cfg: float = 4.0,
    enable_sage_attention: bool = True,
    enable_rife: bool = True,
    use_anisora: bool = False,
    use_lightx2v: bool = False,
) -> tuple[dict, str, dict]:
    """Wan 2.2 A14B MoE / AniSora V3.2 (Ultra Cinema 95% 24-step NO LightX2V OR Fast 8-step LightX2V) + SageAttention + RIFE 16->48->24fps."""
    has_ff = bool(first_frame_name)
    has_lf = bool(first_frame_name and last_frame_name)

    anime_lora_strength = max(0.0, min(1.0, float(anime_lora_strength)))
    use_lightx2v = bool(use_lightx2v and float(lightx2v_strength) > 0.0)
    eff_lightx2v = max(0.4, min(1.0, float(lightx2v_strength))) if use_lightx2v else 0.0
    flow_shift = max(4.0, min(9.5, float(flow_shift)))
    sampling_steps = max(6, min(32, int(sampling_steps)))
    split_step = sampling_steps // 2

    if has_ff:
        if use_anisora and Path("/models/diffusion_models/Wan2_2-I2V_AniSoraV3_2_HIGH_14B_fp8_e4m3fn_scaled_KJ.safetensors").exists():
            high_unet = "Wan2_2-I2V_AniSoraV3_2_HIGH_14B_fp8_e4m3fn_scaled_KJ.safetensors"
            low_unet = "Wan2_2-I2V_AniSoraV3_2_LOW_14B_fp8_e4m3fn_scaled_KJ.safetensors"
            engine_family = "anisora_v32"
        else:
            use_anisora = False
            high_unet = "wan2.2_i2v_high_noise_14B_fp8_scaled.safetensors"
            low_unet = "wan2.2_i2v_low_noise_14B_fp8_scaled.safetensors"
            engine_family = "wan22_a14b_i2v"
        high_lora = "wan2.2_i2v_lightx2v_4steps_lora_v1_high_noise.safetensors"
        low_lora = "wan2.2_i2v_lightx2v_4steps_lora_v1_low_noise.safetensors"
        anime_lora = "wan2.2_i2v_animestyle_v2_low.safetensors"
        mode_tag = "FLF2V" if has_lf else "I2V"
    else:
        use_anisora = False
        high_unet = "wan2.2_t2v_high_noise_14B_fp8_scaled.safetensors"
        low_unet = "wan2.2_t2v_low_noise_14B_fp8_scaled.safetensors"
        high_lora = "wan2.2_t2v_lightx2v_4steps_lora_v1.1_high_noise.safetensors"
        low_lora = "wan2.2_t2v_lightx2v_4steps_lora_v1.1_low_noise.safetensors"
        anime_lora = "wan2.2_t2v_animestyle_v2_low.safetensors"
        engine_family = "wan22_a14b_t2v"
        mode_tag = "T2V"

    # Note: KJNodes registers this class as "PathchSageAttentionKJ" (upstream typo)
    sage_node = (
        "PathchSageAttentionKJ"
        if "PathchSageAttentionKJ" in object_info
        else ("PatchSageAttentionKJ" if "PatchSageAttentionKJ" in object_info else "")
    )
    use_sage = bool(enable_sage_attention and sage_node)
    eff_anime_strength = min(anime_lora_strength, 0.30) if use_anisora else anime_lora_strength
    use_anime_lora = bool(enable_anime_lora and eff_anime_strength > 0)
    if use_anime_lora:
        lora_file = Path("/models/loras") / anime_lora
        if not lora_file.exists() or lora_file.stat().st_size < 1_000_000:
            raise RuntimeError(f"Wan 2.2 2D Anime Style LoRA missing on volume: {lora_file}")
        if not use_anisora and "animestyle" not in prompt_text.lower():
            prompt_text = f"AnimeStyle, {prompt_text}"

    wf: dict = {
        "1": {"class_type": "UNETLoader", "inputs": {"unet_name": high_unet, "weight_dtype": "default"}},
        "4": {"class_type": "UNETLoader", "inputs": {"unet_name": low_unet, "weight_dtype": "default"}},
        "7": {"class_type": "CLIPLoader", "inputs": {"clip_name": "umt5_xxl_fp8_e4m3fn_scaled.safetensors", "type": "wan", "device": "default"}},
        "8": {"class_type": "VAELoader", "inputs": {"vae_name": "wan_2.1_vae.safetensors"}},
        "9": {"class_type": "CLIPTextEncode", "inputs": {"clip": ["7", 0], "text": prompt_text}},
        "10": {"class_type": "CLIPTextEncode", "inputs": {"clip": ["7", 0], "text": negative_text}},
    }

    prev_high = "1"
    if use_lightx2v:
        wf["2"] = {"class_type": "LoraLoaderModelOnly", "inputs": {"model": [prev_high, 0], "lora_name": high_lora, "strength_model": eff_lightx2v}}
        prev_high = "2"
    if use_sage:
        wf["2s"] = {"class_type": sage_node, "inputs": {"model": [prev_high, 0], "sage_attention": "auto", "allow_compile": False}}
        prev_high = "2s"
    wf["3"] = {"class_type": "ModelSamplingSD3", "inputs": {"model": [prev_high, 0], "shift": flow_shift}}

    prev_low = "4"
    if use_lightx2v:
        wf["5"] = {"class_type": "LoraLoaderModelOnly", "inputs": {"model": [prev_low, 0], "lora_name": low_lora, "strength_model": eff_lightx2v}}
        prev_low = "5"
    if use_anime_lora:
        wf["5a"] = {"class_type": "LoraLoaderModelOnly", "inputs": {"model": [prev_low, 0], "lora_name": anime_lora, "strength_model": eff_anime_strength}}
        prev_low = "5a"
    if use_sage:
        wf["5s"] = {"class_type": sage_node, "inputs": {"model": [prev_low, 0], "sage_attention": "auto", "allow_compile": False}}
        prev_low = "5s"
    wf["6"] = {"class_type": "ModelSamplingSD3", "inputs": {"model": [prev_low, 0], "shift": flow_shift}}

    if has_lf:
        wf["20"] = {"class_type": "LoadImage", "inputs": {"image": first_frame_name}}
        wf["21"] = {"class_type": "LoadImage", "inputs": {"image": last_frame_name}}
        wf["22"] = {
            "class_type": "WanFirstLastFrameToVideo",
            "inputs": {
                "positive": ["9", 0],
                "negative": ["10", 0],
                "vae": ["8", 0],
                "width": width,
                "height": height,
                "length": length,
                "batch_size": 1,
                "start_image": ["20", 0],
                "end_image": ["21", 0],
            },
        }
        pos_ref, neg_ref, lat_ref = ["22", 0], ["22", 1], ["22", 2]
    elif has_ff:
        wf["20"] = {"class_type": "LoadImage", "inputs": {"image": first_frame_name}}
        wf["22"] = {
            "class_type": "WanImageToVideo",
            "inputs": {
                "positive": ["9", 0],
                "negative": ["10", 0],
                "vae": ["8", 0],
                "width": width,
                "height": height,
                "length": length,
                "batch_size": 1,
                "start_image": ["20", 0],
            },
        }
        pos_ref, neg_ref, lat_ref = ["22", 0], ["22", 1], ["22", 2]
    else:
        wf["22"] = {
            "class_type": "EmptyHunyuanLatentVideo",
            "inputs": {"width": width, "height": height, "length": length, "batch_size": 1},
        }
        pos_ref, neg_ref, lat_ref = ["9", 0], ["10", 0], ["22", 0]

    wf["23"] = {
        "class_type": "KSamplerAdvanced",
        "inputs": {
            "model": ["3", 0],
            "add_noise": "enable",
            "noise_seed": seed,
            "steps": sampling_steps,
            "cfg": float(high_cfg),
            "sampler_name": "euler",
            "scheduler": "simple",
            "positive": pos_ref,
            "negative": neg_ref,
            "latent_image": lat_ref,
            "start_at_step": 0,
            "end_at_step": split_step,
            "return_with_leftover_noise": "enable",
        },
    }
    wf["24"] = {
        "class_type": "KSamplerAdvanced",
        "inputs": {
            "model": ["6", 0],
            "add_noise": "disable",
            "noise_seed": 0,
            "steps": sampling_steps,
            "cfg": float(low_cfg),
            "sampler_name": "euler",
            "scheduler": "simple",
            "positive": pos_ref,
            "negative": neg_ref,
            "latent_image": ["23", 0],
            "start_at_step": split_step,
            "end_at_step": sampling_steps,
            "return_with_leftover_noise": "disable",
        },
    }
    wf["25"] = {"class_type": "VAEDecode", "inputs": {"samples": ["24", 0], "vae": ["8", 0]}}

    use_rife = bool(enable_rife and "RIFE VFI" in object_info)
    if use_rife:
        wf["26"] = {
            "class_type": "RIFE VFI",
            "inputs": {
                "ckpt_name": "rife49.pth",
                "frames": ["25", 0],
                "clear_cache_after_n_frames": 20,
                "multiplier": 3,
                "fast_mode": True,
                "ensemble": True,
                "scale_factor": 1.0,
                "dtype": "bfloat16",
                "torch_compile": False,
                "batch_size": 8,
            },
        }
        wf["11"] = {"class_type": "CreateVideo", "inputs": {"images": ["26", 0], "fps": 48.0}}
    else:
        wf["11"] = {"class_type": "CreateVideo", "inputs": {"images": ["25", 0], "fps": 16.0}}

    wf["12"] = {"class_type": "SaveVideo", "inputs": _save_video_node_inputs(object_info, f"video/anidirector_pro_{shot_idx}")}
    wf_meta = {
        "mode_tag": mode_tag,
        "engine_family": engine_family,
        "high_unet": high_unet,
        "low_unet": low_unet,
        "use_anisora": use_anisora,
        "use_lightx2v": use_lightx2v,
        "sampling_steps": sampling_steps,
        "split_step": split_step,
        "high_cfg": float(high_cfg),
        "low_cfg": float(low_cfg),
        "flow_shift": flow_shift,
        "lightx2v_strength": eff_lightx2v,
        "anime_lora": anime_lora if use_anime_lora else None,
        "anime_lora_strength": eff_anime_strength if use_anime_lora else 0.0,
        "sage_attention": use_sage,
        "sage_node": sage_node if use_sage else None,
        "rife_interpolated": use_rife,
        "rife_ckpt": "rife49.pth" if use_rife else None,
    }
    if use_anisora:
        lbl = f"{ANISORA_MODEL_LABEL} [{mode_tag}]"
    elif not use_lightx2v:
        lbl = f"{ULTRA_CINEMA_MODEL_LABEL} [{mode_tag}]"
    else:
        lbl = f"{CINEMA_PRO_MODEL_LABEL} [{mode_tag}]"
    return wf, lbl, wf_meta


def _build_wan22_5b_workflow(
    prompt_text: str,
    negative_text: str,
    width: int,
    height: int,
    length: int,
    steps: int,
    cfg: float,
    seed: int,
    shot_idx: int,
    first_frame_name: str | None,
    object_info: dict,
) -> dict:
    latent_inputs: dict = {"vae": ["4", 0], "width": width, "height": height, "length": length, "batch_size": 1}
    wf: dict = {
        "1": {"class_type": "UNETLoader", "inputs": {"unet_name": "wan2.2_ti2v_5B_fp16.safetensors", "weight_dtype": "default"}},
        "2": {"class_type": "ModelSamplingSD3", "inputs": {"model": ["1", 0], "shift": 8.0}},
        "3": {"class_type": "CLIPLoader", "inputs": {"clip_name": "umt5_xxl_fp8_e4m3fn_scaled.safetensors", "type": "wan", "device": "default"}},
        "4": {"class_type": "VAELoader", "inputs": {"vae_name": "wan2.2_vae.safetensors"}},
        "5": {"class_type": "CLIPTextEncode", "inputs": {"clip": ["3", 0], "text": prompt_text}},
        "6": {"class_type": "CLIPTextEncode", "inputs": {"clip": ["3", 0], "text": negative_text}},
        "8": {"class_type": "Wan22ImageToVideoLatent", "inputs": latent_inputs},
        "9": {
            "class_type": "KSampler",
            "inputs": {
                "model": ["2", 0],
                "positive": ["5", 0],
                "negative": ["6", 0],
                "latent_image": ["8", 0],
                "seed": seed,
                "steps": steps,
                "cfg": cfg,
                "sampler_name": "uni_pc",
                "scheduler": "simple",
                "denoise": 1.0,
            },
        },
        "10": {"class_type": "VAEDecode", "inputs": {"samples": ["9", 0], "vae": ["4", 0]}},
        "11": {"class_type": "CreateVideo", "inputs": {"images": ["10", 0], "fps": 24.0}},
        "12": {"class_type": "SaveVideo", "inputs": _save_video_node_inputs(object_info, f"video/anidirector_draft_{shot_idx}")},
    }
    if first_frame_name:
        wf["7"] = {"class_type": "LoadImage", "inputs": {"image": first_frame_name}}
        latent_inputs["start_image"] = ["7", 0]
    return wf


def _run_comfy_prompt_for_file(wf: dict, client_id: str, exts: tuple[str, ...], timeout_sec: int = 1200) -> bytes:
    submit_res = _http_json(f"{COMFY_API_BASE}/prompt", {"prompt": wf, "client_id": client_id}, timeout=60)
    prompt_id = submit_res.get("prompt_id")
    if not prompt_id:
        raise RuntimeError(f"ComfyUI /prompt did not return prompt_id: {submit_res}")

    deadline = time.time() + timeout_sec
    while time.time() < deadline:
        hist = _http_json(f"{COMFY_API_BASE}/history/{prompt_id}", timeout=30)
        entry = hist.get(prompt_id)
        if entry:
            status_info = entry.get("status") or {}
            if status_info.get("status_str") == "error":
                raise RuntimeError(f"ComfyUI execution error: {json.dumps(status_info)[:1800]}")
            outputs = entry.get("outputs") or {}
            for node_out in outputs.values():
                items = (
                    list(node_out.get("videos") or [])
                    + list(node_out.get("gifs") or [])
                    + list(node_out.get("images") or [])
                    + list(node_out.get("audio") or [])
                )
                hit = next((f for f in items if str(f.get("filename", "")).lower().endswith(exts)), None)
                if hit:
                    subfolder = str(hit.get("subfolder", "") or "")
                    filename = str(hit["filename"])
                    disk_path = Path(COMFY_DIR) / "output" / subfolder / filename
                    if disk_path.exists() and disk_path.stat().st_size > 0:
                        return disk_path.read_bytes()
                    qs = urllib.parse.urlencode({"filename": filename, "subfolder": subfolder, "type": hit.get("type", "output")})
                    with urllib.request.urlopen(f"{COMFY_API_BASE}/view?{qs}", timeout=60) as vresp:
                        return vresp.read()
        time.sleep(2.0)
    raise RuntimeError(f"Timed out waiting for ComfyUI output {exts} for prompt_id={prompt_id}")


def _generate_ace_step_bgm(duration_sec: float, tags: str, out_audio: Path, seed: int, steps: int = 32) -> dict:
    """Generate real neural instrumental anime BGM using ACE-Step 1.5 Base (>= 28 steps) inside managed ComfyUI."""
    _ensure_comfyui_running(timeout_sec=120)
    object_info = _http_json(f"{COMFY_API_BASE}/object_info", timeout=30)
    installed = set(object_info.keys()) if isinstance(object_info, dict) else set()
    save_node = "SaveAudio" if "SaveAudio" in installed else ("SaveAudioAdvanced" if "SaveAudioAdvanced" in installed else "")
    required_nodes = ["UNETLoader", "DualCLIPLoader", "VAELoader", "ModelSamplingAuraFlow", "TextEncodeAceStepAudio1.5", "ConditioningZeroOut", "EmptyAceStep1.5LatentAudio", "KSampler", "VAEDecodeAudio"]
    missing_nodes = [n for n in required_nodes if n not in installed]
    if not save_node or missing_nodes:
        raise RuntimeError(f"ACE-Step 1.5 Base ComfyUI nodes unavailable (save_node={save_node}, missing={missing_nodes})")

    required_files = [
        Path("/models/diffusion_models/acestep_v1.5_base.safetensors"),
        Path("/models/text_encoders/qwen_0.6b_ace15.safetensors"),
        Path("/models/text_encoders/qwen_1.7b_ace15.safetensors"),
        Path("/models/vae/ace_1.5_vae.safetensors"),
    ]
    missing_files = [str(p) for p in required_files if not p.exists() or p.stat().st_size < 1_000_000]
    if missing_files:
        raise RuntimeError(f"ACE-Step 1.5 Base model files missing on /models: {missing_files}")

    safe_steps = max(28, min(60, int(steps or 32)))
    gen_dur = max(6.0, float(duration_sec) + 1.2)
    safe_tags = (tags or ACE_BGM_DEFAULT_TAGS).strip()
    if "no vocals" not in safe_tags.lower():
        safe_tags = f"{safe_tags}, instrumental, no vocals"
    save_inputs = {"audio": ["7", 0], "filename_prefix": "audio/anidirector_bgm_base"}
    if save_node == "SaveAudioAdvanced":
        save_inputs["format"] = "flac"

    wf = {
        "1": {"class_type": "UNETLoader", "inputs": {"unet_name": "acestep_v1.5_base.safetensors", "weight_dtype": "default"}},
        "1c": {"class_type": "DualCLIPLoader", "inputs": {"clip_name1": "qwen_0.6b_ace15.safetensors", "clip_name2": "qwen_1.7b_ace15.safetensors", "type": "ace", "device": "default"}},
        "1v": {"class_type": "VAELoader", "inputs": {"vae_name": "ace_1.5_vae.safetensors"}},
        "2": {"class_type": "ModelSamplingAuraFlow", "inputs": {"model": ["1", 0], "shift": 3.0}},
        "3": {
            "class_type": "TextEncodeAceStepAudio1.5",
            "inputs": {
                "clip": ["1c", 0],
                "tags": safe_tags,
                "lyrics": "[Instrumental]",
                "seed": seed,
                "bpm": 88,
                "duration": gen_dur,
                "timesignature": "4",
                "language": "ja",
                "keyscale": "E minor",
                "generate_audio_codes": True,
                "cfg_scale": 2.0,
                "temperature": 0.85,
                "top_p": 0.9,
                "top_k": 0,
                "min_p": 0.0,
            },
        },
        "4": {
            "class_type": "TextEncodeAceStepAudio1.5",
            "inputs": {
                "clip": ["1c", 0],
                "tags": ACE_BGM_NEGATIVE_TAGS,
                "lyrics": "",
                "seed": seed,
                "bpm": 88,
                "duration": gen_dur,
                "timesignature": "4",
                "language": "en",
                "keyscale": "E minor",
                "generate_audio_codes": False,
                "cfg_scale": 2.0,
                "temperature": 0.85,
                "top_p": 0.9,
                "top_k": 0,
                "min_p": 0.0,
            },
        },
        "5": {"class_type": "EmptyAceStep1.5LatentAudio", "inputs": {"seconds": gen_dur, "batch_size": 1}},
        "6": {
            "class_type": "KSampler",
            "inputs": {
                "model": ["2", 0],
                "positive": ["3", 0],
                "negative": ["4", 0],
                "latent_image": ["5", 0],
                "seed": seed,
                "steps": safe_steps,
                "cfg": 5.0,
                "sampler_name": "euler",
                "scheduler": "simple",
                "denoise": 1.0,
            },
        },
        "7": {"class_type": "VAEDecodeAudio", "inputs": {"samples": ["6", 0], "vae": ["1v", 0]}},
        "8": {"class_type": save_node, "inputs": save_inputs},
    }
    t0 = time.time()
    audio_bytes = _run_comfy_prompt_for_file(wf, "anidirector_ace_bgm_base", (".flac", ".wav", ".mp3"), timeout_sec=420)
    out_audio.write_bytes(audio_bytes)
    if not out_audio.exists() or out_audio.stat().st_size <= 4000:
        raise RuntimeError(f"ACE-Step 1.5 Base produced invalid/empty audio ({out_audio.stat().st_size if out_audio.exists() else 0} bytes)")
    audio_dur, _, _, _ = _probe_media(str(out_audio))
    mean_db = _audio_mean_volume_db(str(out_audio))
    if mean_db <= -45.0:
        raise RuntimeError(f"ACE-Step 1.5 Base produced silent audio (mean_volume={mean_db:.1f} dB)")
    if audio_dur < float(duration_sec) * 0.80:
        raise RuntimeError(f"ACE-Step 1.5 Base audio too short ({audio_dur:.2f}s < expected {float(duration_sec) * 0.80:.2f}s)")
    return {
        "engine": f"acestep_v1.5_base ({safe_steps} steps)",
        "steps": safe_steps,
        "mean_db": round(mean_db, 1),
        "duration_sec": round(audio_dur, 2),
        "requested_sec": round(gen_dur, 2),
        "elapsed_sec": round(time.time() - t0, 2),
    }


def _upscale_video_realesrgan_gpu(src_mp4: str, dst_mp4: str, model_name: str, target_w: int = 1080, target_h: int = 1920) -> str:
    """GPU Real-ESRGAN super-resolution using spandrel + PyTorch CUDA FP16 streaming pipe."""
    import numpy as np
    import torch
    import torch.nn.functional as F
    from spandrel import ModelLoader

    safe_name = "realesr-general-x4v3.pth" if "general" in str(model_name).lower() else "realesr-animevideov3.pth"
    weight_path = Path("/models/upscale_models") / safe_name
    if not weight_path.exists():
        raise RuntimeError(f"Real-ESRGAN weight missing: {weight_path}")

    dur, has_audio, src_w, src_h = _probe_media(src_mp4)
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    use_fp16 = device.type == "cuda"

    model_desc = ModelLoader().load_from_file(str(weight_path))
    model = model_desc.model.to(device).eval()
    if use_fp16:
        model = model.half()

    frame_bytes = src_w * src_h * 3
    dec = subprocess.Popen(
        ["ffmpeg", "-v", "error", "-i", src_mp4, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
        stdout=subprocess.PIPE,
    )
    enc_cmd = [
        "ffmpeg",
        "-y",
        "-v",
        "error",
        "-f",
        "rawvideo",
        "-vcodec",
        "rawvideo",
        "-s",
        f"{target_w}x{target_h}",
        "-pix_fmt",
        "rgb24",
        "-r",
        "24",
        "-i",
        "-",
    ]
    if has_audio:
        enc_cmd += ["-i", src_mp4, "-map", "0:v:0", "-map", "1:a:0", "-c:a", "aac", "-ar", "44100", "-b:a", "192k", "-shortest"]
    else:
        enc_cmd += ["-f", "lavfi", "-t", f"{dur:.3f}", "-i", "anullsrc=channel_layout=stereo:sample_rate=44100", "-map", "0:v:0", "-map", "1:a:0", "-c:a", "aac", "-ar", "44100", "-b:a", "192k", "-shortest"]
    enc_cmd += ["-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "fast", "-crf", "18", "-movflags", "+faststart", dst_mp4]
    enc = subprocess.Popen(enc_cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)

    batch_size = 4 if src_w <= 640 else 2
    buf = []

    def _flush(frames_list):
        if not frames_list:
            return
        arr = np.stack(frames_list, axis=0)
        t = torch.from_numpy(arr).to(device=device, dtype=torch.float16 if use_fp16 else torch.float32)
        t = t.permute(0, 3, 1, 2).contiguous() / 255.0
        with torch.no_grad():
            out = model(t)
            out = out.clamp_(0.0, 1.0)
            if out.shape[-2] != target_h or out.shape[-1] != target_w:
                _, _, oh, ow = out.shape
                scale = max(target_w / max(1, ow), target_h / max(1, oh))
                sh = max(target_h, int(round(oh * scale)))
                sw = max(target_w, int(round(ow * scale)))
                out = F.interpolate(out, size=(sh, sw), mode="bilinear", align_corners=False, antialias=True)
                top = max(0, (sh - target_h) // 2)
                left = max(0, (sw - target_w) // 2)
                out = out[:, :, top:top + target_h, left:left + target_w]
            out_np = (out.permute(0, 2, 3, 1).contiguous() * 255.0).round().to(torch.uint8).cpu().numpy()
        enc.stdin.write(out_np.tobytes())

    try:
        while True:
            raw = dec.stdout.read(frame_bytes)
            if len(raw) < frame_bytes:
                break
            buf.append(np.frombuffer(raw, dtype=np.uint8).reshape((src_h, src_w, 3)).copy())
            if len(buf) >= batch_size:
                _flush(buf)
                buf.clear()
        if buf:
            _flush(buf)
            buf.clear()
    finally:
        if enc.stdin and not enc.stdin.closed:
            enc.stdin.close()
        if dec.stdout and not dec.stdout.closed:
            dec.stdout.close()
        dec.wait()
        enc_err = enc.stderr.read() if enc.stderr else b""
        enc.wait()

    del model
    if torch.cuda.is_available():
        torch.cuda.empty_cache()

    if enc.returncode != 0 or not os.path.exists(dst_mp4):
        raise RuntimeError(f"Real-ESRGAN encode failed: {enc_err.decode('utf-8', errors='replace')[-600:]}")
    return safe_name.replace(".pth", "")


def _apply_vertical_master(
    raw_mp4: str,
    out_mp4: str,
    target_duration_sec: float,
    apply_silence_dip: bool = False,
    target_w: int = 1080,
    target_h: int = 1920,
) -> None:
    """Lock 24.00fps cadence, full-bleed cover-crop 9:16 (0px black bars), and EXACT target duration."""
    dur, has_audio, _, _ = _probe_media(raw_mp4)
    pad_needed = max(0.0, target_duration_sec - dur)
    vf = f"scale={target_w}:{target_h}:force_original_aspect_ratio=increase,crop={target_w}:{target_h},fps=24"
    if pad_needed > 0.02:
        vf += f",tpad=stop_mode=clone:stop_duration={pad_needed + 0.25:.3f}"

    cmd = ["ffmpeg", "-y", "-i", raw_mp4]
    if has_audio:
        af = "aresample=44100,aformat=sample_fmts=fltp:channel_layouts=stereo"
        if pad_needed > 0.02:
            af += f",apad=pad_dur={pad_needed + 0.25:.3f}"
        if apply_silence_dip and target_duration_sec > 3.6:
            af += ",volume=enable='between(t,2.0,3.4)':volume=0.004"
        cmd += ["-vf", vf, "-af", af]
    else:
        cmd += [
            "-f",
            "lavfi",
            "-t",
            f"{target_duration_sec + 0.2:.3f}",
            "-i",
            "anullsrc=channel_layout=stereo:sample_rate=44100",
            "-map",
            "0:v:0",
            "-map",
            "1:a:0",
            "-vf",
            vf,
        ]
    cmd += [
        "-t",
        f"{target_duration_sec:.2f}",
        "-r",
        "24",
        "-c:v",
        "libx264",
        "-pix_fmt",
        "yuv420p",
        "-preset",
        "fast",
        "-crf",
        "19",
        "-c:a",
        "aac",
        "-ar",
        "44100",
        "-b:a",
        "192k",
        "-movflags",
        "+faststart",
        out_mp4,
    ]
    _run_cmd(cmd, f"ffmpeg vertical {target_w}x{target_h} exact-duration encode")


@app.function(image=gpu_image, timeout=3600, volumes={"/models": model_volume})
def download_models() -> dict:
    """Pre-download Wan 2.2 (5B + A14B MoE + LightX2V), ACE-Step 1.5, and Real-ESRGAN weights to Modal Volume."""
    return _ensure_comfy_models(include_cinema_pro=True, include_upscale=True)


@app.function(image=mmaudio_gpu_image, timeout=2400, volumes={"/models": model_volume})
def download_mmaudio_models() -> dict:
    """Pre-download MMAudio V2 (large_44k_v2 + v1-44 VAE + Synchformer) into persistent Modal Volume."""
    return _ensure_mmaudio_models()


@app.function(
    image=mmaudio_gpu_image,
    gpu=GPU_SPEC,
    timeout=900,
    scaledown_window=SCALEDOWN_WINDOW_SEC,
    min_containers=MIN_CONTAINERS,
    volumes={"/models": model_volume},
)
def generate_mmaudio_foley_batch(items: list[dict]) -> list[dict]:
    """Generate video-synced 44.1kHz Foley SFX separately per shot via MMAudio V2 (one container boot)."""
    import soundfile as sf
    import torch

    if MMAUDIO_DIR not in sys.path:
        sys.path.insert(0, MMAUDIO_DIR)
    _ensure_mmaudio_models()

    from mmaudio.eval_utils import ModelConfig, generate, load_video
    from mmaudio.model.flow_matching import FlowMatching
    from mmaudio.model.networks import get_my_mmaudio
    from mmaudio.model.sequence_config import SequenceConfig
    from mmaudio.model.utils.features_utils import FeaturesUtils

    device = "cuda" if torch.cuda.is_available() else "cpu"
    dtype = torch.bfloat16 if device == "cuda" else torch.float32

    cfg = ModelConfig(
        model_name="large_44k_v2",
        model_path=Path("/models/mmaudio/mmaudio_large_44k_v2.pth"),
        vae_path=Path("/models/mmaudio/v1-44.pth"),
        bigvgan_16k_path=None,
        mode="44k",
        synchformer_ckpt=Path("/models/mmaudio/synchformer_state_dict.pth"),
    )
    net = get_my_mmaudio(cfg.model_name).to(device, dtype).eval()
    net.load_weights(torch.load(cfg.model_path, map_location=device, weights_only=True))
    fm = FlowMatching(min_sigma=0, inference_mode="euler", num_steps=25)
    feature_utils = FeaturesUtils(
        tod_vae_ckpt=cfg.vae_path,
        synchformer_ckpt=cfg.synchformer_ckpt,
        enable_conditions=True,
        mode=cfg.mode,
        bigvgan_vocoder_ckpt=cfg.bigvgan_16k_path,
        need_vae_encoder=False,
    ).to(device, dtype).eval()

    neg_text = "music, singing, speech, dialogue, vocals, accordion, violin, chiptune, harsh distortion"
    outputs = []
    with tempfile.TemporaryDirectory(prefix="anidirector_mmaudio_") as tmp_dir:
        for idx, item in enumerate(items):
            t0 = time.time()
            vbytes = item.get("video_bytes") or b""
            prompt = str(item.get("prompt") or "natural cinematic room ambience, crisp environmental foley").strip()
            dur_req = max(1.0, min(15.0, float(item.get("duration_sec", 4.0))))
            seed = int(item.get("seed", 42 + idx * 17))
            vid_path = Path(tmp_dir) / f"shot_{idx:02d}.mp4"
            wav_path = Path(tmp_dir) / f"shot_{idx:02d}.wav"
            vid_path.write_bytes(vbytes)

            with torch.inference_mode():
                video_info = load_video(vid_path, dur_req)
                clip_frames = video_info.clip_frames.unsqueeze(0)
                sync_frames = video_info.sync_frames.unsqueeze(0)
                actual_dur = float(video_info.duration_sec)
                seq_cfg = SequenceConfig(duration=actual_dur, sampling_rate=44100, spectrogram_frame_rate=512)
                net.update_seq_lengths(seq_cfg.latent_seq_len, seq_cfg.clip_seq_len, seq_cfg.sync_seq_len)
                rng = torch.Generator(device=device)
                rng.manual_seed(seed)
                audios = generate(
                    clip_frames,
                    sync_frames,
                    [prompt],
                    negative_text=[neg_text],
                    feature_utils=feature_utils,
                    net=net,
                    fm=fm,
                    rng=rng,
                    cfg_strength=4.5,
                )
            wav_t = audios.float().cpu()[0]
            wav_np = wav_t.numpy()
            if wav_np.ndim == 2 and wav_np.shape[0] <= 8 and wav_np.shape[1] > wav_np.shape[0]:
                wav_np = wav_np.T
            sf.write(str(wav_path), wav_np, 44100)
            wav_bytes = wav_path.read_bytes()
            outputs.append({
                "ok": True,
                "shot_index": idx,
                "engine": "mmaudio_large_44k_v2",
                "wav_b64": base64.b64encode(wav_bytes).decode("ascii"),
                "sample_rate": 44100,
                "duration_sec": round(actual_dur, 2),
                "bytes": len(wav_bytes),
                "elapsed_sec": round(time.time() - t0, 2),
            })
    return outputs


@app.function(image=foley_gpu_image, timeout=2400, volumes={"/models": model_volume})
def download_foley_models() -> dict:
    """Pre-download HunyuanVideo-Foley-XL + SigLIP2 + CLAP into persistent Modal Volume."""
    return _ensure_foley_models()


@app.function(
    image=foley_gpu_image,
    gpu=GPU_SPEC,
    timeout=600,
    scaledown_window=SCALEDOWN_WINDOW_SEC,
    min_containers=MIN_CONTAINERS,
    volumes={"/models": model_volume},
)
def generate_foley_sfx(video_bytes: bytes, prompt: str) -> dict:
    """Generate video-synced 48kHz Foley SFX using HunyuanVideo-Foley-XL in isolated CUDA container."""
    started = time.time()
    import soundfile as sf
    import torch

    if FOLEY_DIR not in sys.path:
        sys.path.insert(0, FOLEY_DIR)

    _ensure_foley_models()
    from hunyuanvideo_foley.utils.feature_utils import feature_process
    from hunyuanvideo_foley.utils.model_utils import denoise_process, load_model

    model_dir = "/models/hunyuanvideo_foley"
    cfg_path = os.path.join(model_dir, "config_xl.yaml")
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

    with tempfile.TemporaryDirectory(prefix="anidirector_foley_") as tmp_dir:
        vid_path = os.path.join(tmp_dir, "input.mp4")
        wav_path = os.path.join(tmp_dir, "foley.wav")
        Path(vid_path).write_bytes(video_bytes)

        model_dict, cfg = load_model(model_dir, cfg_path, device, enable_offload=True, model_size="xl")
        safe_prompt = (prompt or "subtle cinematic atmosphere, gentle wind, natural environmental foley").strip()
        visual_feats, text_feats, audio_len_in_s = feature_process(
            vid_path,
            safe_prompt,
            model_dict,
            cfg,
            neg_prompt="speech, dialogue, music, harsh noise, distortion, static",
        )
        audio, sample_rate = denoise_process(
            visual_feats,
            text_feats,
            audio_len_in_s,
            model_dict,
            cfg,
            guidance_scale=4.5,
            num_inference_steps=25,
        )
        tensor_audio = audio[0] if getattr(audio, "ndim", 2) == 3 else audio
        wav_np = tensor_audio.detach().float().cpu().numpy()
        if wav_np.ndim == 2 and wav_np.shape[0] <= 8 and wav_np.shape[1] > wav_np.shape[0]:
            wav_np = wav_np.T
        sf.write(wav_path, wav_np, int(sample_rate))
        wav_bytes = Path(wav_path).read_bytes()
        return {
            "ok": True,
            "wav_b64": base64.b64encode(wav_bytes).decode("ascii"),
            "sample_rate": int(sample_rate),
            "bytes": len(wav_bytes),
            "elapsed_sec": round(time.time() - started, 2),
        }


@app.function(
    image=gpu_image,
    gpu=GPU_SPEC,
    timeout=1800,
    scaledown_window=SCALEDOWN_WINDOW_SEC,
    min_containers=MIN_CONTAINERS,
    volumes={"/models": model_volume},
)
def render_shot_gpu(job_input: dict) -> dict:
    """Execute one 9:16 shot (Cinema Pro Wan 2.2 A14B MoE or Fast Draft Wan 2.2 5B) on NVIDIA L40S."""
    started = time.time()
    if str(job_input.get("action") or "").strip().lower() == "gpu_probe" or bool(job_input.get("probe_gpu", False)):
        gpu_detected, gpu_name, vram_total, vram_free, driver_ver, compute_cap, cuda_ver, query_line, probe_err = (
            False, "", "", "", "", "", "", "", ""
        )
        smi_bin = shutil.which("nvidia-smi")
        if smi_bin:
            try:
                qproc = subprocess.run(
                    [smi_bin, "--query-gpu=name,memory.total,memory.free,driver_version,compute_cap", "--format=csv,noheader"],
                    capture_output=True, text=True, timeout=15,
                )
                if qproc.returncode == 0 and qproc.stdout.strip():
                    query_line = qproc.stdout.strip().splitlines()[0].strip()
                    parts = [p.strip() for p in query_line.split(",")]
                    if len(parts) >= 5:
                        gpu_name, vram_total, vram_free, driver_ver, compute_cap = parts[:5]
                    gpu_detected = True
                fproc = subprocess.run([smi_bin], capture_output=True, text=True, timeout=15)
                if fproc.returncode == 0:
                    m = re.search(r"CUDA[^0-9]*([0-9]+\\.[0-9]+)", fproc.stdout or "")
                    if m:
                        cuda_ver = m.group(1)
            except Exception as exc:
                probe_err = str(exc)[:400]
        return {
            "ok": True, "probe": True, "gpu_detected": gpu_detected, "gpu_name": gpu_name,
            "vram_total": vram_total, "vram_free": vram_free, "driver_version": driver_ver,
            "cuda_version": cuda_ver, "compute_cap": compute_cap, "configured_gpu_spec": GPU_SPEC,
            "model": CINEMA_PRO_MODEL_LABEL, "nvidia_smi_line": query_line,
            "error": probe_err or None, "elapsed_sec": round(time.time() - started, 2),
        }

    shot_idx = int(job_input.get("shot_index", 0))
    shot_count = max(1, int(job_input.get("shot_count", 1)))
    is_final_shot = shot_idx >= (shot_count - 1)
    raw_last_frame_ref = job_input.get("last_frame") or ""
    lock_last_frame = bool(job_input.get("lock_last_frame", False)) and bool(str(raw_last_frame_ref).strip())
    engine_req = str(job_input.get("engine") or DEFAULT_ENGINE).strip().lower()
    quality_tier = str(job_input.get("quality_tier") or "ultra_cinema_95").strip().lower()
    if quality_tier not in ("ultra_cinema_95", "cinema_pro", "fast_draft"):
        quality_tier = "ultra_cinema_95"

    physics_profile = str(job_input.get("physics_profile") or "").strip().lower()
    beat_role = str(job_input.get("beat_role") or "").strip().lower()
    if physics_profile not in ("calm", "action"):
        if beat_role in ("action_climax", "escalation") or (shot_count >= 3 and 0 < shot_idx < shot_count - 1):
            physics_profile = "action"
        else:
            physics_profile = "calm"

    style_profile = str(job_input.get("style_profile") or "guardian_cats_2d").strip().lower()
    is_realistic_style = ("drama" in style_profile or "real" in style_profile)
    upscale_model = str(job_input.get("upscale_model") or ("realesr-general-x4v3" if is_realistic_style else "realesr-animevideov3"))
    auto_keyframe = bool(job_input.get("auto_keyframe", not is_realistic_style))

    duration_sec = max(1.0, min(8.0, float(job_input.get("duration_sec", 5.0))))
    steps = max(8, min(30, int(job_input.get("steps", 18))))
    cfg = float(job_input.get("cfg", 5.0))
    seed = int(job_input.get("seed") or (int(time.time() * 1000) % 2147483647))
    quality = str(job_input.get("quality") or "standard").lower()
    is_ltx_engine = ("ltx" in engine_req)
    # Native full-bleed 9:16 latent resolutions (zero padding / 0px black bars)
    if is_ltx_engine:
        width, height = (576, 1024)
    else:
        width, height = (576, 1024) if quality == "high" else (480, 832)

    enable_anime_lora = bool(job_input.get("enable_anime_lora", not is_realistic_style))
    default_lora_str = 0.65 if quality_tier == "ultra_cinema_95" else 0.70
    anime_lora_strength = float(job_input.get("anime_lora_strength", default_lora_str))
    use_lightx2v = bool(job_input.get("use_lightx2v", quality_tier == "cinema_pro"))
    lightx2v_strength = float(job_input.get("lightx2v_strength", 0.80 if use_lightx2v else 0.0))
    default_shift = 8.0 if physics_profile == "action" else 5.0
    flow_shift = float(job_input.get("flow_shift", default_shift))
    if quality_tier == "ultra_cinema_95" and not use_lightx2v:
        sampling_steps = max(20, min(30, int(job_input.get("sampling_steps", 24))))
        high_cfg = float(job_input.get("high_cfg", 4.5))
        low_cfg = float(job_input.get("low_cfg", 4.0))
    else:
        sampling_steps = int(job_input.get("sampling_steps", 8))
        high_cfg = float(job_input.get("high_cfg", 2.0))
        low_cfg = float(job_input.get("low_cfg", 1.5))
    enable_sage_attention = bool(job_input.get("enable_sage_attention", True))
    enable_rife = bool(job_input.get("enable_rife", True))
    use_anisora = ("anisora" in engine_req) or (engine_req == "comfyui_cinema_ensemble" and physics_profile == "action")

    if is_ltx_engine:
        native_fps = 24
        num_frames = max(25, min(193, ((math.ceil(duration_sec * 24) - 1 + 7) // 8) * 8 + 1))
    elif quality_tier in ("ultra_cinema_95", "cinema_pro"):
        native_fps = 16
        num_frames = max(17, min(121, ((math.ceil(duration_sec * native_fps) - 1 + 3) // 4) * 4 + 1))
    else:
        native_fps = 24
        num_frames = max(25, min(121, ((math.ceil(duration_sec * native_fps) - 1 + 3) // 4) * 4 + 1))

    first_frame_ref = job_input.get("first_frame") or (job_input.get("chain") or {}).get("previous_last_frame_url") or ""
    last_frame_ref = raw_last_frame_ref if lock_last_frame else ""
    anchor_lock_text = str(job_input.get("character_anchor_lock") or DEFAULT_CHARACTER_ANCHOR_LOCK).strip()
    anchor_image_ref = str(job_input.get("character_anchor_image") or "").strip()
    silence_cfg = (job_input.get("audio") or {}).get("strategic_silence")

    model_status = _ensure_comfy_models(include_cinema_pro=True, include_upscale=True)
    _ensure_comfyui_running(timeout_sec=120)
    object_info = _http_json(f"{COMFY_API_BASE}/object_info", timeout=30)

    with tempfile.TemporaryDirectory(prefix="anidirector_shot_") as tmp_dir:
        tmp = Path(tmp_dir)
        comfy_input_dir = Path(COMFY_DIR) / "input"
        comfy_input_dir.mkdir(parents=True, exist_ok=True)

        prompt_text = str(job_input.get("prompt") or "Makoto Shinkai cinematic 2D anime, smooth fluid motion, golden twilight sky").strip()
        if anchor_lock_text and anchor_lock_text not in prompt_text:
            prompt_text = f"Character Anchor Lock (Multi-Part Identity): {anchor_lock_text}\\n\\n{prompt_text}"

        caller_neg = str(job_input.get("negative_prompt") or "").strip()
        negative_text = ", ".join(p for p in [caller_neg, STANDARD_NEGATIVE_PROMPT] if p)

        first_frame_path = tmp / "first_frame.jpg"
        has_first_frame = _download_or_decode_ref(str(first_frame_ref), first_frame_path)
        stage1_kf_meta = None
        if not has_first_frame and auto_keyframe and quality_tier in ("ultra_cinema_95", "cinema_pro"):
            anchor_img_path = tmp / "ip_anchor.jpg"
            has_anchor_img = _download_or_decode_ref(anchor_image_ref, anchor_img_path)
            stage1_kf_meta = _generate_keyframe_image(
                prompt_text=str(job_input.get("keyframe_prompt") or prompt_text),
                negative_text=negative_text,
                out_jpg=first_frame_path,
                seed=seed,
                shot_idx=shot_idx,
                character_ref_path=anchor_img_path if has_anchor_img else None,
            )
            _free_comfy_vram()
            has_first_frame = first_frame_path.exists() and first_frame_path.stat().st_size > 1000

        ff_name = None
        if has_first_frame:
            ff_name = f"anidirector_ff_{shot_idx}_{int(time.time() * 1000)}.jpg"
            shutil.copy2(first_frame_path, comfy_input_dir / ff_name)

        last_frame_path = tmp / "last_frame_anchor.jpg"
        has_last_frame = lock_last_frame and _download_or_decode_ref(str(last_frame_ref or ""), last_frame_path)
        lf_name = None
        if has_last_frame:
            lf_name = f"anidirector_lf_{shot_idx}_{int(time.time() * 1000)}.jpg"
            shutil.copy2(last_frame_path, comfy_input_dir / lf_name)

        wf_meta: dict = {}
        if is_ltx_engine:
            _free_comfy_vram()
            wf_to_run, active_model, wf_meta = _build_ltx25_22b_workflow(
                prompt_text=prompt_text,
                negative_text=negative_text,
                width=width,
                height=height,
                length=num_frames,
                seed=seed,
                shot_idx=shot_idx,
                first_frame_name=ff_name,
                last_frame_name=lf_name,
                object_info=object_info if isinstance(object_info, dict) else {},
            )
        elif quality_tier in ("ultra_cinema_95", "cinema_pro"):
            wf_to_run, active_model, wf_meta = _build_wan22_a14b_moe_workflow(
                prompt_text=prompt_text,
                negative_text=negative_text,
                width=width,
                height=height,
                length=num_frames,
                seed=seed,
                shot_idx=shot_idx,
                first_frame_name=ff_name,
                last_frame_name=lf_name,
                object_info=object_info if isinstance(object_info, dict) else {},
                enable_anime_lora=enable_anime_lora,
                anime_lora_strength=anime_lora_strength,
                lightx2v_strength=lightx2v_strength,
                flow_shift=flow_shift,
                sampling_steps=sampling_steps,
                high_cfg=high_cfg,
                low_cfg=low_cfg,
                enable_sage_attention=enable_sage_attention,
                enable_rife=enable_rife,
                use_anisora=use_anisora,
                use_lightx2v=use_lightx2v,
            )
        else:
            wf_to_run = _build_wan22_5b_workflow(
                prompt_text=prompt_text,
                negative_text=negative_text,
                width=width,
                height=height,
                length=num_frames,
                steps=steps,
                cfg=cfg,
                seed=seed,
                shot_idx=shot_idx,
                first_frame_name=ff_name,
                object_info=object_info if isinstance(object_info, dict) else {},
            )
            active_model = FAST_DRAFT_MODEL_LABEL
            wf_meta = {
                "mode_tag": "I2V" if ff_name else "T2V",
                "sampling_steps": steps,
                "anime_lora": None,
                "anime_lora_strength": 0.0,
                "sage_attention": False,
                "rife_interpolated": False,
            }

        raw_video_bytes = _run_comfy_prompt_for_file(wf_to_run, f"anidirector_shot_{shot_idx}", (".mp4", ".webm", ".mov"), timeout_sec=1500)

        raw_mp4 = tmp / "raw.mp4"
        raw_mp4.write_bytes(raw_video_bytes)
        cadence_mp4 = tmp / f"shot_{shot_idx + 1:02d}_cadence_24fps.mp4"
        _apply_vertical_master(
            str(raw_mp4),
            str(cadence_mp4),
            target_duration_sec=duration_sec,
            apply_silence_dip=bool(silence_cfg),
            target_w=width,
            target_h=height,
        )
        master_mp4 = tmp / f"shot_{shot_idx + 1:02d}_9x16_1080p_24fps.mp4"
        used_esr = _upscale_video_realesrgan_gpu(str(cadence_mp4), str(master_mp4), upscale_model, target_w=1080, target_h=1920)

        last_jpg = tmp / "last_frame.jpg"
        extract_last_frame_jpeg(str(master_mp4), str(last_jpg))

        master_bytes = master_mp4.read_bytes()
        final_dur, _, final_w, final_h = _probe_media(str(master_mp4))
        for nm in (ff_name, lf_name):
            if nm:
                try:
                    (comfy_input_dir / nm).unlink(missing_ok=True)
                except Exception:
                    pass

        return {
            "ok": True,
            "video_url": f"data:video/mp4;base64,{base64.b64encode(master_bytes).decode('ascii')}",
            "last_frame_url": f"data:image/jpeg;base64,{base64.b64encode(last_jpg.read_bytes()).decode('ascii')}",
            "meta": {
                "episode_code": job_input.get("episode_code", DEFAULT_EPISODE),
                "engine": job_input.get("engine", DEFAULT_ENGINE),
                "quality_tier": quality_tier,
                "model": active_model,
                "mode": job_input.get("mode", DEFAULT_MODE),
                "shot_index": shot_idx,
                "shot_count": shot_count,
                "is_final_shot": is_final_shot,
                "requested_duration_sec": duration_sec,
                "duration_sec": round(final_dur, 2),
                "size_bytes": len(master_bytes),
                "resolution": f"{final_w}x{final_h}",
                "latent_size": f"{width}x{height}",
                "frames": num_frames,
                "native_fps": native_fps,
                "fps": 24,
                "seed": seed,
                "gpu": GPU_SPEC,
                "volume": MODEL_VOLUME_NAME,
                "upscale_engine": f"real_esrgan:{used_esr}",
                "models_ready": model_status.get("files", []),
                "lock_last_frame": lock_last_frame,
                "has_first_frame": has_first_frame,
                "has_last_frame_anchor": has_last_frame,
                "has_anchor_image": bool(anchor_image_ref),
                "character_anchor_lock": anchor_lock_text,
                "negative_prompt_applied": True,
                "elapsed_sec": round(time.time() - started, 2),
                "physics_profile": physics_profile,
                "beat_role": beat_role or ("action" if physics_profile == "action" else "calm"),
                "stage1_auto_keyframe": stage1_kf_meta,
                "pipeline": CINEMA_5STAGE_PIPELINE,
                **wf_meta,
            },
        }


@app.function(
    image=gpu_image,
    gpu=GPU_SPEC,
    timeout=600,
    scaledown_window=SCALEDOWN_WINDOW_SEC,
    min_containers=MIN_CONTAINERS,
    volumes={"/models": model_volume},
)
def generate_keyframe_gpu(payload: dict) -> dict:
    """Stage 1 standalone 2D anime Keyframe generator (Animagine XL 4.0 Opt + IP-Adapter Plus SDXL)."""
    _ensure_comfy_models(include_cinema_pro=True, include_upscale=False)
    prompt = str(payload.get("prompt") or "Chubby orange ginger tabby cat in rainy Tokyo apartment").strip()
    negative = str(payload.get("negative_prompt") or STANDARD_NEGATIVE_PROMPT).strip()
    seed = int(payload.get("seed") or (int(time.time() * 1000) % 2147483647))
    shot_idx = int(payload.get("shot_index") or 0)
    ref_b64 = str(payload.get("character_anchor_image") or "").strip()
    ip_w = float(payload.get("ipadapter_weight") or 0.58)
    with tempfile.TemporaryDirectory(prefix="anidirector_kf_only_") as td:
        out_jpg = Path(td) / "keyframe.jpg"
        ref_path = Path(td) / "ref.jpg"
        has_ref = bool(ref_b64) and _download_or_decode_ref(ref_b64, ref_path)
        meta = _generate_keyframe_image(prompt, negative, out_jpg, seed, shot_idx, ref_path if has_ref else None, ip_w)
        img_url = "data:image/jpeg;base64," + base64.b64encode(out_jpg.read_bytes()).decode("ascii")
        return {"ok": True, "image_url": img_url, "meta": meta}


def _default_foley_cue_for_beat(beat_role: str, idx: int, total: int) -> str:
    br = str(beat_role or "").lower()
    if br == "calm_hook" or idx == 0:
        return "gentle night rain tapping against apartment balcony glass, quiet soft room tone, faint sleeping sigh, soft clock tick"
    if br == "escalation":
        return "low rumble tremor, sharp glass rattle, sudden rising wind whoosh, mysterious crystalline magic hum"
    if br == "action_climax" or (total >= 3 and idx == total - 2):
        return "dramatic wind sweep, energetic cat leap onto wood desk, blazing golden magical energy burst, shimmering harmonic chime impact"
    return "warm sunlit morning room ambience, soft breeze through window curtains, gentle cat purr, faint birdsong outside"


def _run_directors_cut_pipeline(payload: dict) -> dict:
    """Shared Pro Director's Cut v4.5.0 pipeline: Highlight Roll-Off + Cross-Shot Color Lock + Per-Shot MMAudio V2/Foley-XL + ACE-Step Piano/Strings + 3-Stage 20dB Dynamic Audio + Gold-Standard Poetic Overlay."""
    started = time.time()
    cfg = payload.get("config") or {}
    end_card_cfg = payload.get("end_card") or {}
    raw_clips = payload.get("clips") or []
    bgm_ref = payload.get("bgm_audio") or ""
    episode_code = str(payload.get("episode_code") or cfg.get("episode_code") or DEFAULT_EPISODE).strip() or "EP"
    public_base = str(payload.get("_public_base_url") or OUTPUT_BASE_URL or "").rstrip("/")

    ai_upscale_1080p = bool(cfg.get("ai_upscale_1080p", True))
    preset_id = str(cfg.get("preset") or "theatrical_anime").lower()
    upscale_model = str(cfg.get("upscale_model") or ("realesr-general-x4v3" if preset_id == "ai_short_drama" else "realesr-animevideov3"))
    res_key = str(cfg.get("resolution") or "1080p").lower()
    width, height = (1080, 1920) if (ai_upscale_1080p or res_key == "1080p") else (720, 1280)
    fps = 24

    enable_foley_sfx = bool(cfg.get("enable_foley_sfx", True))
    foley_engine = str(cfg.get("foley_engine") or "mmaudio_v2").strip().lower()
    per_shot_foley = bool(cfg.get("per_shot_foley", True))
    foley_prompt = str(cfg.get("foley_prompt") or "").strip()
    enable_ace_bgm = bool(cfg.get("enable_ace_bgm", True))
    bgm_prompt = str(cfg.get("bgm_prompt") or "").strip()
    ace_steps = max(28, min(60, int(cfg.get("ace_steps", 32))))
    dynamic_audio_curve = bool(cfg.get("dynamic_audio_curve", True))
    highlight_roll_off = bool(cfg.get("highlight_roll_off", True))

    j_l_cut = bool(cfg.get("j_l_cut", True))
    j_l_cut_sec = max(0.5, min(1.5, float(cfg.get("j_l_cut_sec", 0.6))))
    transition_id = str(cfg.get("transition") or "cross_dissolve").lower()
    raw_trans_sec = max(0.15, min(1.0, float(cfg.get("transition_sec", 0.35))))
    speed_ramp_freeze = bool(cfg.get("speed_ramp_freeze", False))
    color_grade = str(cfg.get("color_grade") or "shinkai_golden").lower()
    soft_bloom = bool(cfg.get("soft_bloom", True))
    fine_film_grain = bool(cfg.get("fine_film_grain", True))
    anamorphic_vignette = bool(cfg.get("anamorphic_vignette", True))
    strategic_silence_drop = bool(cfg.get("strategic_silence_drop", False))
    strategic_silence_sec = max(1.0, min(2.0, float(cfg.get("strategic_silence_sec", 1.2))))
    auto_ducking = bool(cfg.get("auto_ducking", True))
    loudnorm_14_lufs = bool(cfg.get("loudnorm_14_lufs", True))
    cinematic_letterbox = bool(cfg.get("cinematic_letterbox", False))

    raw_end_mode = str(end_card_cfg.get("mode") or "").strip().lower()
    if raw_end_mode in ("poetic_overlay", "dedicated_end_card", "none"):
        ending_mode = raw_end_mode
    else:
        ending_mode = "dedicated_end_card" if bool(end_card_cfg.get("enabled", False)) else "poetic_overlay"

    applied_fx: list[str] = []
    cmd_log: list[str] = []
    audio_engines: dict = {"foley": "disabled", "bgm": "disabled"}
    upscale_engine = "ffmpeg_scale"
    end_card_font_used = ""

    _ensure_comfy_models(include_cinema_pro=enable_ace_bgm, include_upscale=ai_upscale_1080p)

    with tempfile.TemporaryDirectory(prefix="anidirector_cut_") as tmp_dir:
        tmp = Path(tmp_dir)
        input_paths: list[Path] = []
        input_dims: list[tuple[int, int]] = []
        for idx, clip in enumerate(raw_clips):
            if not isinstance(clip, dict):
                continue
            lp = str(clip.get("local_path") or "").strip()
            ref = clip.get("data_url") or clip.get("url") or clip.get("base64") or ""
            dst = tmp / f"raw_clip_{idx:02d}.mp4"
            loaded_ok = False
            if lp and Path(lp).exists() and Path(lp).stat().st_size > 0:
                shutil.copy2(lp, dst)
                loaded_ok = True
            elif _download_or_decode_ref(str(ref), dst) and dst.stat().st_size > 0:
                loaded_ok = True
            if loaded_ok:
                input_paths.append(dst)
                _, _, cw, ch = _probe_media(str(dst))
                input_dims.append((cw, ch))

        if not input_paths:
            raise ValueError("ต้องมีอย่างน้อย 1 คลิป .mp4 จริงสำหรับตัดต่อ (ปิดโหมดสร้างคลิปตัวอย่าง/เสียง sine แล้ว)")

        all_native_1080p = bool(input_dims) and all(cw >= 1080 and ch >= 1920 for cw, ch in input_dims)

        # 1. Normalize clips (preserve full 1080x1920 if already upscaled; otherwise cover-crop to working size before GPU Real-ESRGAN)
        if all_native_1080p and ai_upscale_1080p:
            work_w, work_h = (1080, 1920)
        elif ai_upscale_1080p:
            max_cw = max(cw for cw, _ in input_dims)
            work_w, work_h = (576, 1024) if max_cw >= 544 else (480, 832)
        else:
            work_w, work_h = (width, height)

        norm_paths: list[Path] = []
        norm_durs: list[float] = []
        for idx, src in enumerate(input_paths):
            dur, has_audio, _, _ = _probe_media(str(src))
            dst = tmp / f"norm_{idx:02d}.mp4"
            is_last_action = speed_ramp_freeze and (idx == len(input_paths) - 1)
            vf_parts = [f"scale={work_w}:{work_h}:force_original_aspect_ratio=increase,crop={work_w}:{work_h}", f"fps={fps}"]
            if is_last_action:
                vf_parts += ["setpts=0.94*PTS", "tpad=stop_mode=clone:stop_duration=0.35"]
                applied_fx.append("speed_ramp_impact_freeze")
            vf_parts.append("format=yuv420p")
            if has_audio:
                af_str = "aresample=44100,aformat=sample_fmts=fltp:channel_layouts=stereo"
                if is_last_action:
                    af_str += ",atempo=1.06,apad=pad_dur=0.35"
                _run_cmd(["ffmpeg", "-y", "-i", str(src), "-vf", ",".join(vf_parts), "-af", af_str, "-c:v", "libx264", "-preset", "fast", "-crf", "18", "-c:a", "aac", "-b:a", "192k", "-shortest", str(dst)], f"norm {idx}", cmd_log)
            else:
                target_dur = dur * (0.94 if is_last_action else 1.0) + (0.35 if is_last_action else 0.0)
                _run_cmd(["ffmpeg", "-y", "-i", str(src), "-f", "lavfi", "-t", f"{target_dur:.3f}", "-i", "anullsrc=channel_layout=stereo:sample_rate=44100", "-map", "0:v:0", "-map", "1:a:0", "-vf", ",".join(vf_parts), "-c:v", "libx264", "-preset", "fast", "-crf", "18", "-c:a", "aac", "-b:a", "192k", "-shortest", str(dst)], f"norm silent {idx}", cmd_log)
            ndur, _, _, _ = _probe_media(str(dst))
            norm_paths.append(dst)
            norm_durs.append(ndur)

        # 2. Stitch clips with xfade + J-Cut/L-Cut acrossfade
        stitched = norm_paths[0]
        cur_dur = norm_durs[0]
        if len(norm_paths) > 1:
            supported = _supported_xfade_transitions()
            trans_map = {"hard_cut": None, "cross_dissolve": "fade", "dip_to_black": "fadeblack", "white_flash": "fadewhite", "whip_zoom": "zoomin" if "zoomin" in supported else "smoothleft"}
            xfade_name = trans_map.get(transition_id, "fade")
            for idx in range(1, len(norm_paths)):
                nxt, nxt_dur = norm_paths[idx], norm_durs[idx]
                step_out = tmp / f"stitch_{idx:02d}.mp4"
                if xfade_name is None:
                    list_file = tmp / f"concat_{idx:02d}.txt"
                    list_file.write_text(f"file '{stitched}'\\nfile '{nxt}'\\n", encoding="utf-8")
                    _run_cmd(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(list_file), "-c:v", "libx264", "-preset", "fast", "-crf", "18", "-c:a", "aac", "-b:a", "192k", str(step_out)], f"concat {idx}", cmd_log)
                else:
                    min_d = min(cur_dur, nxt_dur)
                    t_dur = max(0.15, min(raw_trans_sec, min_d * 0.30))
                    a_dur = max(t_dur, min(j_l_cut_sec if j_l_cut else t_dur, min_d * 0.38))
                    offset = max(0.05, cur_dur - t_dur)
                    fc = f"[0:v][1:v]xfade=transition={xfade_name}:duration={t_dur:.3f}:offset={offset:.3f}[vout];[0:a][1:a]acrossfade=d={a_dur:.3f}:c1=tri:c2=tri[aout]"
                    _run_cmd(["ffmpeg", "-y", "-i", str(stitched), "-i", str(nxt), "-filter_complex", fc, "-map", "[vout]", "-map", "[aout]", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "fast", "-crf", "18", "-c:a", "aac", "-ar", "44100", "-b:a", "192k", str(step_out)], f"xfade {idx}", cmd_log)
                    if idx == 1:
                        applied_fx.append(f"transition:{transition_id}({xfade_name})")
                        if j_l_cut:
                            applied_fx.append(f"j_l_cut:{a_dur:.2f}s")
                stitched = step_out
                cur_dur, _, _, _ = _probe_media(str(stitched))

        # 3. GPU Real-ESRGAN AI Upscale -> true full-bleed 1080x1920 @ 24fps (0px black bars)
        upscaled = stitched
        if ai_upscale_1080p:
            if all_native_1080p:
                upscale_engine = f"real_esrgan:{upscale_model} (native 1080x1920 preserved)"
                applied_fx.append(f"real_esrgan:{upscale_model}:1080x1920_native")
            else:
                esrgan_out = tmp / "esrgan_1080p.mp4"
                used_esr = _upscale_video_realesrgan_gpu(str(stitched), str(esrgan_out), upscale_model, 1080, 1920)
                upscaled = esrgan_out
                upscale_engine = f"real_esrgan:{used_esr}"
                applied_fx.append(f"real_esrgan:{used_esr}:1080x1920")

        # 4. STRICT Real Neural Per-Shot Synced Foley (MMAudio V2 default / HunyuanVideo-Foley-XL selectable)
        foley_wav = tmp / "foley_sfx.wav"
        has_foley = False
        if enable_foley_sfx:
            clip_cues = [
                str((c.get("foley_prompt") if isinstance(c, dict) else "") or foley_prompt or _default_foley_cue_for_beat(str((c.get("beat_role") if isinstance(c, dict) else "") or ""), idx, len(norm_paths))).strip()
                for idx, c in enumerate(raw_clips[: len(norm_paths)])
            ]
            while len(clip_cues) < len(norm_paths):
                clip_cues.append(foley_prompt or _default_foley_cue_for_beat("", len(clip_cues), len(norm_paths)))

            if per_shot_foley and len(norm_paths) > 1:
                if foley_engine == "hunyuan_foley_xl":
                    shot_wavs = []
                    total_elapsed = 0.0
                    for idx, (np_clip, cue, ndur) in enumerate(zip(norm_paths, clip_cues, norm_durs)):
                        fres = generate_foley_sfx.remote(np_clip.read_bytes(), cue)
                        if not fres or not fres.get("ok") or not fres.get("wav_b64"):
                            raise RuntimeError(f"HunyuanVideo-Foley-XL failed on shot {idx + 1}: {str(fres)[:240]}")
                        sw = tmp / f"foley_shot_{idx:02d}.wav"
                        sw.write_bytes(base64.b64decode(fres["wav_b64"]))
                        shot_wavs.append((sw, ndur))
                        total_elapsed += float(fres.get("elapsed_sec") or 0.0)
                    f_engine_label = "hunyuanvideo_foley_xl_per_shot"
                else:
                    batch_items = [
                        {"video_bytes": np_clip.read_bytes(), "prompt": cue, "duration_sec": ndur, "seed": 100 + idx * 31}
                        for idx, (np_clip, cue, ndur) in enumerate(zip(norm_paths, clip_cues, norm_durs))
                    ]
                    fres_list = generate_mmaudio_foley_batch.remote(batch_items)
                    if not fres_list or len(fres_list) != len(norm_paths):
                        raise RuntimeError(f"MMAudio V2 batch returned {len(fres_list or [])}/{len(norm_paths)} tracks")
                    shot_wavs = []
                    total_elapsed = 0.0
                    for idx, (fres, ndur) in enumerate(zip(fres_list, norm_durs)):
                        if not fres or not fres.get("ok") or not fres.get("wav_b64"):
                            raise RuntimeError(f"MMAudio V2 failed on shot {idx + 1}: {str(fres)[:240]}")
                        sw = tmp / f"foley_shot_{idx:02d}.wav"
                        sw.write_bytes(base64.b64decode(fres["wav_b64"]))
                        shot_wavs.append((sw, ndur))
                        total_elapsed += float(fres.get("elapsed_sec") or 0.0)
                    f_engine_label = "mmaudio_large_44k_v2_per_shot"

                # Align & concatenate per-shot Foley tracks to exact stitched video length
                f_inputs = []
                f_norm_parts = []
                for idx, (sw, ndur) in enumerate(shot_wavs):
                    f_inputs += ["-i", str(sw)]
                    f_norm_parts.append(f"[{idx}:a]aresample=44100,aformat=sample_fmts=fltp:channel_layouts=stereo,apad=pad_dur=1.0,atrim=0:{ndur:.3f},asetpts=PTS-STARTPTS[fs{idx}]")
                cur_lbl = "fs0"
                if transition_id == "hard_cut":
                    concat_in = "".join(f"[fs{i}]" for i in range(len(shot_wavs)))
                    f_norm_parts.append(f"{concat_in}concat=n={len(shot_wavs)}:v=0:a=1[f_joined]")
                else:
                    for idx in range(1, len(shot_wavs)):
                        min_d = min(norm_durs[idx - 1], norm_durs[idx])
                        t_dur = max(0.15, min(raw_trans_sec, min_d * 0.30))
                        nxt_lbl = "f_joined" if idx == len(shot_wavs) - 1 else f"fx{idx}"
                        f_norm_parts.append(f"[{cur_lbl}][fs{idx}]acrossfade=d={t_dur:.3f}:c1=tri:c2=tri[{nxt_lbl}]")
                        cur_lbl = nxt_lbl
                _run_cmd(["ffmpeg", "-y", *f_inputs, "-filter_complex", ";".join(f_norm_parts), "-map", "[f_joined]", "-t", f"{cur_dur:.3f}", "-ar", "44100", str(foley_wav)], "concat per-shot foley", cmd_log)
            else:
                if foley_engine == "hunyuan_foley_xl":
                    fres = generate_foley_sfx.remote(stitched.read_bytes(), clip_cues[0])
                    f_engine_label = "hunyuanvideo_foley_xl"
                else:
                    fres_list = generate_mmaudio_foley_batch.remote([{"video_bytes": stitched.read_bytes(), "prompt": clip_cues[0], "duration_sec": cur_dur, "seed": 100}])
                    fres = fres_list[0] if fres_list else None
                    f_engine_label = "mmaudio_large_44k_v2"
                if not fres or not fres.get("ok") or not fres.get("wav_b64"):
                    raise RuntimeError(f"{f_engine_label} returned empty response: {str(fres)[:300]}")
                foley_wav.write_bytes(base64.b64decode(fres["wav_b64"]))
                total_elapsed = float(fres.get("elapsed_sec") or 0.0)

            if not foley_wav.exists() or foley_wav.stat().st_size <= 4000:
                raise RuntimeError(f"{f_engine_label} produced empty/corrupt WAV file")
            foley_db = _audio_mean_volume_db(str(foley_wav))
            if foley_db <= -55.0:
                raise RuntimeError(f"{f_engine_label} produced silent audio (mean_volume={foley_db:.1f} dB)")
            has_foley = True
            audio_engines["foley"] = f"{f_engine_label} ({total_elapsed:.1f}s, mean={foley_db:.1f}dB, shots={len(norm_paths)})"
            applied_fx.append(f_engine_label)

        bgm_path = tmp / "bgm_track.audio"
        has_bgm = bool(bgm_ref) and _download_or_decode_ref(str(bgm_ref), bgm_path)
        if has_bgm:
            bgm_db = _audio_mean_volume_db(str(bgm_path))
            audio_engines["bgm"] = f"user_uploaded_bgm (mean={bgm_db:.1f}dB)"
        elif enable_ace_bgm:
            ace_dur = cur_dur + (float(end_card_cfg.get("duration_sec", 4.0)) if ending_mode == "dedicated_end_card" else 0.0)
            try:
                ace_meta = _generate_ace_step_bgm(ace_dur, bgm_prompt, bgm_path, seed=int(time.time()) % 999999, steps=ace_steps)
            except Exception as exc:
                raise RuntimeError(f"ACE-Step 1.5 Base real neural BGM failed: {exc}")
            has_bgm = True
            audio_engines["bgm"] = f"{ace_meta['engine']} ({ace_meta['elapsed_sec']}s, mean={ace_meta['mean_db']}dB)"
            applied_fx.append(f"ace_step_1.5_base_{ace_meta['steps']}steps")

        # 5. Film Finishing + Optional Poetic Overlay (Default) + Real Neural Audio Mix (-14 LUFS / -1.0 dBTP)
        graded = tmp / "graded.mp4"
        grade_chain = COLOR_GRADE_FILTERS.get(color_grade, COLOR_GRADE_FILTERS["shinkai_golden"])
        applied_fx.append(f"grade:{color_grade}")

        rolloff_chain = ",curves=all='0/0 0.25/0.24 0.55/0.55 0.80/0.78 0.92/0.87 1.0/0.93'" if highlight_roll_off else ""
        if highlight_roll_off:
            applied_fx.append("highlight_roll_off_bt709")
        v_parts = [f"[0:v]scale={width}:{height}:force_original_aspect_ratio=increase,crop={width}:{height},{grade_chain}{rolloff_chain}"]
        cur_v = "v_base"
        if soft_bloom:
            v_parts[0] += "[v_g]"
            v_parts.append("[v_g]split=2[vb1][vb2];[vb2]lutyuv=y='if(gt(val,205),min(242,(val-205)*2),0)',gblur=sigma=6[vblur];[vb1][vblur]blend=all_mode=screen:all_opacity=0.07[v_bloom]")
            cur_v = "v_bloom"
            applied_fx.append("selective_highlight_bloom:0.07")
        else:
            v_parts[0] += f"[{cur_v}]"

        post_filters = []
        if fine_film_grain:
            post_filters.append("noise=alls=5:allf=t+u")
            applied_fx.append("fine_film_grain")
        if anamorphic_vignette:
            post_filters.append("vignette=PI/4.8")
            applied_fx.append("anamorphic_vignette")
        if cinematic_letterbox:
            bar_h = int(height * 0.085)
            post_filters.append(f"drawbox=x=0:y=0:w=iw:h={bar_h}:color=black:t=fill")
            post_filters.append(f"drawbox=x=0:y=ih-{bar_h}:w=iw:h={bar_h}:color=black:t=fill")
            applied_fx.append("cinematic_letterbox")

        cmd_grade = ["ffmpeg", "-y", "-i", str(upscaled)]
        next_idx = 1
        sfx_idx = None
        bgm_idx = None
        ov_idx = None
        if has_foley:
            cmd_grade += ["-i", str(foley_wav)]
            sfx_idx = next_idx
            next_idx += 1
        if has_bgm:
            cmd_grade += ["-stream_loop", "-1", "-i", str(bgm_path)]
            bgm_idx = next_idx
            next_idx += 1

        ov_dur = max(2.5, min(3.2, float(end_card_cfg.get("overlay_duration_sec", 3.0))))
        ov_start = max(0.0, cur_dur - ov_dur)
        overlay_band_used = ""
        if ending_mode == "poetic_overlay":
            req_pos = str(end_card_cfg.get("position") or "auto")
            chosen_band = _choose_clear_overlay_band(str(upscaled), req_pos)
            scrim_png, line_pngs, end_card_font_used, overlay_band_used = _render_poetic_overlay_layers(
                tmp / "poetic_layers",
                width,
                height,
                str(end_card_cfg.get("verse") or ""),
                str(end_card_cfg.get("font_label") or "Playfair Display SemiBold Italic"),
                band=chosen_band,
                text_color=str(end_card_cfg.get("text_color") or "#FFFFFF"),
            )
            v_parts.append(f"[{cur_v}]{','.join(post_filters) if post_filters else 'null'}[v_ov_0]")
            cmd_grade += ["-loop", "1", "-t", f"{cur_dur:.3f}", "-i", str(scrim_png)]
            sc_idx = next_idx
            next_idx += 1
            v_parts.append(f"[{sc_idx}:v]format=rgba,fade=t=in:st=0:d=0.5:alpha=1,setpts=PTS+{ov_start:.3f}/TB[ov_scrim]")
            v_parts.append(f"[v_ov_0][ov_scrim]overlay=0:0:enable='gte(t,{ov_start:.3f})':shortest=1[v_ov_1]")
            prev_ov = "v_ov_1"
            for li, lpng in enumerate(line_pngs):
                cmd_grade += ["-loop", "1", "-t", f"{cur_dur:.3f}", "-i", str(lpng)]
                l_idx = next_idx
                next_idx += 1
                l_start = min(cur_dur - 0.6, ov_start + 0.12 + li * 0.65)
                v_parts.append(f"[{l_idx}:v]format=rgba,fade=t=in:st=0:d=0.55:alpha=1,setpts=PTS+{l_start:.3f}/TB[ovl{li}]")
                nxt_ov = "vfinal" if li == len(line_pngs) - 1 else f"v_ov_{li + 2}"
                tail_fmt = ",format=yuv420p" if nxt_ov == "vfinal" else ""
                v_parts.append(f"[{prev_ov}][ovl{li}]overlay=0:0:enable='gte(t,{l_start:.3f})':shortest=1{tail_fmt}[{nxt_ov}]")
                prev_ov = nxt_ov
            if prev_ov != "vfinal":
                v_parts.append(f"[{prev_ov}]format=yuv420p[vfinal]")
            applied_fx.append(f"poetic_overlay_gold:{overlay_band_used}:{ov_dur:.1f}s({end_card_font_used})")
        else:
            post_filters.append("format=yuv420p")
            v_parts.append(f"[{cur_v}]{','.join(post_filters)}[vfinal]")

        # 5b. Dynamic 3-Stage Audio Envelope (target 16–25 dB DR) + Foley clearly audible (-6 dB rel BGM peak)
        a_parts = []
        if dynamic_audio_curve and cur_dur >= 5.0:
            t1 = cur_dur * 0.28
            t2 = cur_dur * 0.44
            t3 = cur_dur * 0.74
            t4 = cur_dur * 0.83
            bgm_env = (
                f"if(lt(t,{t1:.2f}),0.16,"
                f"if(lt(t,{t2:.2f}),0.16+0.84*(t-{t1:.2f})/{max(0.1, t2-t1):.2f},"
                f"if(lt(t,{t3:.2f}),1.0,"
                f"if(lt(t,{t4:.2f}),1.0-0.76*(t-{t3:.2f})/{max(0.1, t4-t3):.2f},0.24))))"
            )
            foley_env = (
                f"if(lt(t,{t1:.2f}),0.38,"
                f"if(lt(t,{t2:.2f}),0.38+0.62*(t-{t1:.2f})/{max(0.1, t2-t1):.2f},"
                f"if(lt(t,{t3:.2f}),1.0,"
                f"if(lt(t,{t4:.2f}),1.0-0.72*(t-{t3:.2f})/{max(0.1, t4-t3):.2f},0.28))))"
            )
            applied_fx.append("dynamic_audio_envelope_3stage")
        else:
            bgm_env = "1.0"
            foley_env = "1.0"

        if sfx_idx is not None:
            # Mix Foley clearly at ~ -6 dB relative to peak BGM (never buried!)
            a_parts.append(
                f"[0:a]aresample=44100,aformat=sample_fmts=fltp:channel_layouts=stereo,volume=0.35[orig_a];"
                f"[{sfx_idx}:a]aresample=44100,aformat=sample_fmts=fltp:channel_layouts=stereo,volume='{foley_env}':eval=frame,volume=0.95[foley_a];"
                f"[orig_a][foley_a]amix=inputs=2:duration=first:dropout_transition=0:normalize=0[sfx_bus]"
            )
        else:
            a_parts.append("[0:a]aresample=44100,aformat=sample_fmts=fltp:channel_layouts=stereo[sfx_bus]")

        if bgm_idx is not None:
            bgm_chain = f"[{bgm_idx}:a]aresample=44100,aformat=sample_fmts=fltp:channel_layouts=stereo,volume='{bgm_env}':eval=frame,volume=0.80[bgm_raw]"
            if auto_ducking:
                a_parts.append(f"{bgm_chain};[sfx_bus]asplit=2[sc_key][sfx_main];[bgm_raw][sc_key]sidechaincompress=threshold=0.05:ratio=3.0:attack=25:release=320[bgm_duck];[sfx_main][bgm_duck]amix=inputs=2:duration=first:dropout_transition=0:normalize=0[amix]")
                applied_fx.append("auto_ducking_gentle")
            else:
                a_parts.append(f"{bgm_chain};[sfx_bus][bgm_raw]amix=inputs=2:duration=first:dropout_transition=0:normalize=0[amix]")
        else:
            a_parts.append("[sfx_bus]anull[amix]")

        a_tail = []
        if strategic_silence_drop and cur_dur > 2.2:
            sil_dur = min(strategic_silence_sec, max(0.5, cur_dur - 1.0))
            sil_start = min(max(0.4, cur_dur * 0.35), max(0.2, cur_dur - sil_dur - 0.3))
            a_tail.append(f"volume=enable='between(t,{sil_start:.2f},{sil_start + sil_dur:.2f})':volume=0.008")
            applied_fx.append(f"strategic_silence_drop:{sil_dur:.1f}s")
        fade_out_dur = min(1.2, max(0.4, cur_dur * 0.24))
        fade_out_start = max(0.2, cur_dur - fade_out_dur)
        a_tail.append(f"afade=t=out:st={fade_out_start:.2f}:d={fade_out_dur:.2f}")
        a_parts.append(f"[amix]{','.join(a_tail)}[afinal]")

        # Render video + pre-normalized audio mix first
        graded_pre = tmp / "graded_pre.mp4"
        cmd_grade += [
            "-filter_complex", ";".join(v_parts + a_parts),
            "-map", "[vfinal]", "-map", "[afinal]", "-t", f"{cur_dur:.3f}",
            "-c:v", "libx264", "-preset", "medium", "-crf", "18",
            "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
            "-c:a", "pcm_s16le", "-ar", "44100", "-movflags", "+faststart", str(graded_pre.with_suffix(".mkv")),
        ]
        _run_cmd(cmd_grade, "grade, gold poetic overlay and 3-stage dynamic audio mix", cmd_log)

        # 2-Pass Linear Loudness Mastering (-14 LUFS / -1.0 dBTP without squashing 16-25 dB dynamic range!)
        pre_mkv = graded_pre.with_suffix(".mkv")
        if loudnorm_14_lufs:
            measured_lufs = _measure_ebur128_lufs(str(pre_mkv))
            gain_db = max(-12.0, min(14.0, -14.0 - measured_lufs))
            master_af = f"volume={gain_db:.2f}dB,alimiter=limit=0.891:attack=5:release=50:level=disabled"
            applied_fx.append(f"linear_lufs_master:{measured_lufs:.1f}->{gain_db:+.1f}dB")
        else:
            master_af = "anull"
        _run_cmd([
            "ffmpeg", "-y", "-i", str(pre_mkv),
            "-map", "0:v:0", "-map", "0:a:0",
            "-c:v", "copy", "-af", master_af,
            "-c:a", "aac", "-ar", "44100", "-b:a", "192k", "-movflags", "+faststart", str(graded),
        ], "2-pass linear -14 LUFS mastering", cmd_log)

        # 6. Optional Standalone Dedicated End Card (ONLY when ending_mode == 'dedicated_end_card')
        final_mp4 = graded
        if ending_mode == "dedicated_end_card":
            ec_dur = max(2.0, min(15.0, float(end_card_cfg.get("duration_sec", 4.0))))
            ec_bg_path = tmp / "end_card_bg.img"
            has_ec_bg = _download_or_decode_ref(str(end_card_cfg.get("bg_image") or ""), ec_bg_path)
            ec_png = tmp / "end_card.png"
            end_card_font_used = _render_end_card_png(
                ec_png, width, height,
                str(end_card_cfg.get("verse") or ""),
                str(end_card_cfg.get("font_label") or "Playfair Display SemiBold Italic"),
                str(end_card_cfg.get("text_color") or "#FFE29A"),
                str(end_card_cfg.get("glow_color") or "#F59E0B"),
                ec_bg_path if has_ec_bg else None,
            )
            ec_mp4 = tmp / "end_card.mp4"
            ec_fade_dur = min(1.2, max(0.4, ec_dur * 0.25))
            ec_fade_out = max(0.3, ec_dur - ec_fade_dur)
            ec_cmd = ["ffmpeg", "-y", "-loop", "1", "-t", f"{ec_dur:.2f}", "-i", str(ec_png)]
            if has_bgm:
                ec_cmd += ["-ss", f"{cur_dur:.2f}", "-stream_loop", "-1", "-t", f"{ec_dur:.2f}", "-i", str(bgm_path),
                           "-af", f"aresample=44100,aformat=sample_fmts=fltp:channel_layouts=stereo,volume=0.65,afade=t=out:st={ec_fade_out:.2f}:d={ec_fade_dur:.2f},loudnorm=I=-14:TP=-1.0:LRA=11"]
            else:
                ec_cmd += ["-f", "lavfi", "-t", f"{ec_dur:.2f}", "-i", "anullsrc=channel_layout=stereo:sample_rate=44100"]
            ec_cmd += [
                "-vf", f"scale={width}:{height},fps={fps},fade=t=in:st=0:d=0.6,fade=t=out:st={ec_fade_out:.2f}:d={ec_fade_dur:.2f},format=yuv420p",
                "-c:v", "libx264", "-preset", "fast", "-crf", "18",
                "-c:a", "aac", "-ar", "44100", "-b:a", "192k", "-shortest", str(ec_mp4),
            ]
            _run_cmd(ec_cmd, "encode real-font raised end card", cmd_log)

            merged_mp4 = tmp / "master_with_endcard.mp4"
            concat_txt = tmp / "master_concat.txt"
            concat_txt.write_text(f"file '{graded}'\\nfile '{ec_mp4}'\\n", encoding="utf-8")
            _run_cmd([
                "ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(concat_txt),
                "-c:v", "libx264", "-pix_fmt", "yuv420p", "-preset", "fast", "-crf", "18",
                "-c:a", "aac", "-ar", "44100", "-b:a", "192k", "-movflags", "+faststart", str(merged_mp4),
            ], "concat master with end card", cmd_log)
            final_mp4 = merged_mp4
            applied_fx.append(f"end_card:{ec_dur:.0f}s({end_card_font_used})")

        out_bytes = final_mp4.read_bytes()
        final_dur, _, final_w, final_h = _probe_media(str(final_mp4))
        saved_meta_base = {
            "episode_code": episode_code,
            "preset": preset_id,
            "resolution": f"{final_w}x{final_h}",
            "fps": fps,
            "duration_sec": round(final_dur, 2),
            "size_bytes": len(out_bytes),
            "upscale_engine": upscale_engine,
            "audio_engines": audio_engines,
            "ending_mode": ending_mode,
            "end_card_font_used": end_card_font_used,
            "applied_fx": applied_fx,
        }
        saved_filename, saved_meta = _save_output_to_vault(final_mp4, saved_meta_base)
        rel_stream = f"/outputs/{urllib.parse.quote(saved_filename)}"
        stream_url = f"{public_base}{rel_stream}" if public_base else rel_stream
        download_url = f"{stream_url}?download=1"
        saved_meta["stream_url"] = stream_url
        saved_meta["download_url"] = download_url

        return {
            "ok": True,
            "status": "done",
            "video_url": stream_url,
            "output_filename": saved_filename,
            "output_url": stream_url,
            "stream_url": stream_url,
            "download_url": download_url,
            "output_meta": saved_meta,
            "output_volume": OUTPUT_VOLUME_NAME,
            "mime_type": "video/mp4",
            "duration_sec": round(final_dur, 2),
            "size_bytes": len(out_bytes),
            "resolution": f"{final_w}x{final_h}",
            "fps": fps,
            "preset": preset_id,
            "ending_mode": ending_mode,
            "upscale_engine": upscale_engine,
            "audio_engines": audio_engines,
            "end_card_font_used": end_card_font_used,
            "applied_fx": applied_fx,
            "ffmpeg_cmd": " && \\n".join(cmd_log),
            "elapsed_sec": round(time.time() - started, 2),
        }


@app.function(
    image=gpu_image,
    gpu=GPU_SPEC,
    timeout=1800,
    scaledown_window=SCALEDOWN_WINDOW_SEC,
    min_containers=MIN_CONTAINERS,
    volumes={"/models": model_volume, "/outputs": output_volume},
)
def render_directors_cut(payload: dict) -> dict:
    return _run_directors_cut_pipeline(payload)


def _default_ep04_15s_shots() -> list[dict]:
    return [
        {
            "beat_role": "calm_hook",
            "physics_profile": "calm",
            "duration_sec": 3.5,
            "flow_shift": 5.0,
            "camera": "Medium wide, slow push-in",
            "prompt": "Inside the rainy night Tokyo 1K apartment, the young woman sleeps peacefully face-down on her cluttered wooden desk beside her steaming dark coffee mug and laptop. The chubby orange ginger tabby cat (100% natural feline form, NO collar) blinks softly, ears twitching gently at the rain, breath rising calmly as raindrops trickle slowly down the glass window outside. Subtle micro-expressions, crisp desk props preserved, slow gentle cinematic push-in.",
            "foley_prompt": "gentle night rain pattering on glass window, quiet cozy apartment room tone, soft slow sleeping breath, faint wall clock tick",
        },
        {
            "beat_role": "escalation",
            "physics_profile": "action",
            "duration_sec": 3.5,
            "flow_shift": 7.8,
            "camera": "Dramatic close-up, rapid tilt-zoom",
            "prompt": "Dramatic anime close-up of the chubby orange ginger tabby cat (100% natural feline form, NO collar) snapping its wide golden eyes open as molten-gold supernatural energy flares brilliantly inside its pupils. Ripples shock across the dark coffee mug on the desk, loose paperwork begins fluttering upward, lightning flashes behind the rainy window balcony, rapid dynamic camera zoom-in.",
            "foley_prompt": "deep sudden rumble impact, sharp rippling glass vibration, rising wind rush, crisp crystalline magical energy awakening chime",
        },
        {
            "beat_role": "action_climax",
            "physics_profile": "action",
            "duration_sec": 4.5,
            "flow_shift": 8.5,
            "camera": "Low-angle dynamic orbit tracking",
            "prompt": "Breathtaking ufotable-grade 2D anime sakuga action climax: low-angle dynamic camera orbiting swiftly around the chubby orange ginger tabby cat (100% natural feline form, NO collar) leaping powerfully in mid-air above the wooden desk as razor-sharp golden Solar Gravity astrolabe circles, crackling spark ribbons, and glowing translucent rune arcs erupt explosively around its paws while papers swirl violently through the rainy night room. Crisp linework, fluid kinetic physics, vivid balanced lighting.",
            "foley_prompt": "explosive magical energy burst, rushing wind whoosh, wood desk thud, crackling electric golden sparks, resonant dramatic impact chime",
        },
        {
            "beat_role": "warm_payoff",
            "physics_profile": "calm",
            "duration_sec": 3.5,
            "flow_shift": 5.0,
            "camera": "Warm close-up, gentle pull-back",
            "prompt": "Warm golden sunrise beams stream through the cleared balcony window of the Tokyo 1K apartment. The young woman lifts her head smiling softly with pure relief, gently resting her cheek beside the chubby orange ginger tabby cat (100% natural feline form, NO collar) curled happily asleep across the sunlit wooden desk next to the coffee mug. Gentle peaceful pull-back camera, soft dust motes floating in warm morning light, clear airy negative space in the upper third of the frame.",
            "foley_prompt": "warm quiet morning room ambience, soft breeze rustling curtains, gentle steady cat purring, faint distant morning birds",
        },
    ]


@app.function(
    image=gpu_image,
    gpu=GPU_SPEC,
    timeout=3600,
    scaledown_window=SCALEDOWN_WINDOW_SEC,
    min_containers=MIN_CONTAINERS,
    volumes={"/models": model_volume, "/outputs": output_volume},
)
def render_multishot_master(payload: dict) -> dict:
    """Full 15s Multi-Shot Beat Director v4.5.0: Stage 1 Auto-Keyframe + IP-Adapter -> Stage 2 Ultra Cinema 95% / AniSora V3.2 / LTX-2.5 -> Stage 3 Per-Shot MMAudio V2 + ACE-Step + 20dB Dynamic Audio + Gold Overlay -> /outputs."""
    started = time.time()
    episode_code = str(payload.get("episode_code") or DEFAULT_EPISODE).strip() or "EP.04"
    engine_req = str(payload.get("engine") or DEFAULT_ENGINE).strip().lower()
    quality_tier = str(payload.get("quality_tier") or "ultra_cinema_95").strip().lower()
    if quality_tier not in ("ultra_cinema_95", "cinema_pro", "fast_draft"):
        quality_tier = "ultra_cinema_95"
    style_profile = str(payload.get("style_profile") or "guardian_cats_2d").strip().lower()
    is_realistic_style = ("drama" in style_profile or "real" in style_profile)
    auto_keyframe = bool(payload.get("auto_keyframe", not is_realistic_style))
    auto_chain = bool(payload.get("auto_chain_last_frame", False))
    enable_anime_lora = bool(payload.get("enable_anime_lora", not is_realistic_style))
    anime_lora_strength = float(payload.get("anime_lora_strength", 0.65))
    anchor_lock_text = str(payload.get("character_anchor_lock") or DEFAULT_CHARACTER_ANCHOR_LOCK).strip()
    anchor_image_ref = str(payload.get("character_anchor_image") or "").strip()
    public_base = str(payload.get("_public_base_url") or OUTPUT_BASE_URL or "").rstrip("/")

    shots = payload.get("shots")
    if not isinstance(shots, list) or len(shots) == 0:
        shots = _default_ep04_15s_shots()

    cut_cfg = dict(payload.get("config") or payload.get("cut_config") or {})
    cut_cfg.setdefault("preset", "theatrical_anime")
    cut_cfg.setdefault("resolution", "1080p")
    cut_cfg.setdefault("ai_upscale_1080p", True)
    cut_cfg.setdefault("upscale_model", "realesr-general-x4v3" if is_realistic_style else "realesr-animevideov3")
    cut_cfg.setdefault("cinematic_letterbox", False)
    cut_cfg.setdefault("strategic_silence_drop", False)
    cut_cfg.setdefault("enable_foley_sfx", True)
    cut_cfg.setdefault("foley_engine", "mmaudio_v2")
    cut_cfg.setdefault("per_shot_foley", True)
    cut_cfg.setdefault("enable_ace_bgm", True)
    cut_cfg.setdefault("ace_steps", 32)
    cut_cfg.setdefault("dynamic_audio_curve", True)
    cut_cfg.setdefault("highlight_roll_off", True)
    cut_cfg.setdefault("transition", "hard_cut")
    cut_cfg.setdefault("j_l_cut", False)
    cut_cfg.setdefault("color_grade", "shinkai_golden")
    cut_cfg.setdefault("loudnorm_14_lufs", True)

    end_card = dict(payload.get("end_card") or {})
    end_card.setdefault("enabled", False)
    end_card.setdefault("mode", "poetic_overlay")
    end_card.setdefault("position", "auto")
    end_card.setdefault("overlay_duration_sec", 3.0)
    end_card.setdefault("text_color", "#FFFFFF")
    end_card.setdefault("font_label", "Playfair Display SemiBold Italic")
    end_card.setdefault("verse", "The heaviest hours lose their weight,\\nwhere warm paws guard the quiet dawn.")

    _ensure_comfy_models(include_cinema_pro=True, include_upscale=True)
    _ensure_comfyui_running(timeout_sec=120)
    object_info = _http_json(f"{COMFY_API_BASE}/object_info", timeout=30)
    comfy_input_dir = Path(COMFY_DIR) / "input"
    comfy_input_dir.mkdir(parents=True, exist_ok=True)
    upscale_model = str(cut_cfg.get("upscale_model") or "realesr-animevideov3")

    with tempfile.TemporaryDirectory(prefix="anidirector_ms_") as tmp_dir:
        tmp = Path(tmp_dir)
        anchor_path = tmp / "character_anchor.jpg"
        has_anchor = bool(anchor_image_ref) and _download_or_decode_ref(anchor_image_ref, anchor_path)

        # ---- STAGE 1: Resolve/Generate 9:16 Keyframes with IP-Adapter Character Lock ----
        kf_paths: list[Path | None] = []
        kf_metas: list[dict | None] = []
        for idx, sh in enumerate(shots):
            kp = tmp / f"kf_{idx:02d}.jpg"
            ff_ref = str(sh.get("first_frame") or sh.get("image_ref") or "").strip()
            if ff_ref and _download_or_decode_ref(ff_ref, kp) and kp.stat().st_size > 1000:
                kf_paths.append(kp)
                kf_metas.append({"source": "user_upload", "ip_adapter_locked": False})
                if not has_anchor:
                    shutil.copy2(kp, anchor_path)
                    has_anchor = True
            else:
                kf_paths.append(None)
                kf_metas.append(None)

        generated_any_kf = False
        for idx, sh in enumerate(shots):
            if kf_paths[idx] is not None or not auto_keyframe or (auto_chain and idx > 0):
                continue
            kp = tmp / f"kf_{idx:02d}.jpg"
            raw_prompt = str(sh.get("keyframe_prompt") or sh.get("prompt") or "").strip()
            neg_text = ", ".join(p for p in [str(sh.get("negative_prompt") or "").strip(), STANDARD_NEGATIVE_PROMPT] if p)
            kseed = int(sh.get("seed") or (20260400 + idx * 97))
            kmeta = _generate_keyframe_image(
                prompt_text=raw_prompt,
                negative_text=neg_text,
                out_jpg=kp,
                seed=kseed,
                shot_idx=idx,
                character_ref_path=anchor_path if has_anchor else None,
                ipadapter_weight=0.58,
            )
            generated_any_kf = True
            kf_paths[idx] = kp
            kf_metas[idx] = {"source": "stage1_animagine_xl_4.0_opt", **kmeta}
            if not has_anchor:
                shutil.copy2(kp, anchor_path)
                has_anchor = True
        if generated_any_kf:
            _free_comfy_vram()

        # ---- STAGE 2: Render all shots (grouped by engine family when not chaining) ----
        shot_plans = []
        for idx, sh in enumerate(shots):
            br = str(sh.get("beat_role") or "").strip().lower()
            pp = str(sh.get("physics_profile") or "").strip().lower()
            if pp not in ("calm", "action"):
                pp = "action" if (br in ("action_climax", "escalation") or (len(shots) >= 3 and 0 < idx < len(shots) - 1)) else "calm"
            s_eng = str(sh.get("engine") or engine_req).strip().lower()
            is_ltx = "ltx" in s_eng
            use_ani = (not is_ltx) and (("anisora" in s_eng) or (s_eng == "comfyui_cinema_ensemble" and pp == "action"))
            fam = "ltx25" if is_ltx else ("anisora_v32" if use_ani else "wan22_base")
            shot_plans.append({"idx": idx, "sh": sh, "beat_role": br or ("action" if pp == "action" else "calm"), "physics_profile": pp, "is_ltx": is_ltx, "use_anisora": use_ani, "family": fam})

        order = [p["idx"] for p in shot_plans] if auto_chain else [p["idx"] for p in sorted(shot_plans, key=lambda x: (0 if x["family"] == "wan22_base" else (1 if x["family"] == "anisora_v32" else 2), x["idx"]))]

        rendered_paths: list[Path | None] = [None] * len(shots)
        rendered_metas: list[dict] = [{} for _ in range(len(shots))]
        prev_family = None
        last_frame_chain: Path | None = None

        for idx in order:
            plan = shot_plans[idx]
            sh = plan["sh"]
            if prev_family is not None and plan["family"] != prev_family:
                _free_comfy_vram()
            prev_family = plan["family"]

            dur_s = max(2.0, min(6.5, float(sh.get("duration_sec", 3.5))))
            use_ltx2v = bool(quality_tier == "cinema_pro")
            if plan["is_ltx"]:
                lw, lh = (576, 1024)
                n_frames = max(25, min(193, ((math.ceil(dur_s * 24) - 1 + 7) // 8) * 8 + 1))
            elif quality_tier in ("ultra_cinema_95", "cinema_pro"):
                lw, lh = (480, 832)
                n_frames = max(17, min(121, ((math.ceil(dur_s * 16) - 1 + 3) // 4) * 4 + 1))
            else:
                lw, lh = (480, 832)
                n_frames = max(25, min(121, ((math.ceil(dur_s * 24) - 1 + 3) // 4) * 4 + 1))

            ff_src = last_frame_chain if (auto_chain and idx > 0 and last_frame_chain is not None) else kf_paths[idx]
            ff_name = None
            if ff_src and ff_src.exists():
                ff_name = f"anidirector_ms_ff_{idx}_{int(time.time() * 1000)}.jpg"
                shutil.copy2(ff_src, comfy_input_dir / ff_name)

            lf_ref = str(sh.get("last_frame") or sh.get("last_frame_ref") or "").strip()
            lf_name = None
            if lf_ref:
                lf_tmp = tmp / f"lf_{idx:02d}.jpg"
                if _download_or_decode_ref(lf_ref, lf_tmp):
                    lf_name = f"anidirector_ms_lf_{idx}_{int(time.time() * 1000)}.jpg"
                    shutil.copy2(lf_tmp, comfy_input_dir / lf_name)

            p_text = str(sh.get("prompt") or "").strip()
            if anchor_lock_text and anchor_lock_text not in p_text:
                p_text = f"Character Anchor Lock: {anchor_lock_text}\\n\\n{p_text}"
            neg_text = ", ".join(p for p in [str(sh.get("negative_prompt") or "").strip(), STANDARD_NEGATIVE_PROMPT] if p)
            s_seed = int(sh.get("seed") or (20260450 + idx * 131))
            s_shift = float(sh.get("flow_shift") or (8.0 if plan["physics_profile"] == "action" else 5.0))
            s_steps = int(sh.get("sampling_steps") or (24 if (quality_tier == "ultra_cinema_95" and not use_ltx2v) else 8))
            h_cfg = 4.5 if (quality_tier == "ultra_cinema_95" and not use_ltx2v) else 2.0
            l_cfg = 4.0 if (quality_tier == "ultra_cinema_95" and not use_ltx2v) else 1.5

            t_s = time.time()
            if plan["is_ltx"]:
                wf, act_model, wf_meta = _build_ltx25_22b_workflow(p_text, neg_text, lw, lh, n_frames, s_seed, idx, ff_name, lf_name, object_info if isinstance(object_info, dict) else {})
            elif quality_tier in ("ultra_cinema_95", "cinema_pro"):
                wf, act_model, wf_meta = _build_wan22_a14b_moe_workflow(
                    p_text, neg_text, lw, lh, n_frames, s_seed, idx, ff_name, lf_name,
                    object_info if isinstance(object_info, dict) else {},
                    enable_anime_lora=enable_anime_lora,
                    anime_lora_strength=anime_lora_strength,
                    lightx2v_strength=0.80 if use_ltx2v else 0.0,
                    flow_shift=s_shift,
                    sampling_steps=s_steps,
                    high_cfg=h_cfg,
                    low_cfg=l_cfg,
                    enable_sage_attention=True,
                    enable_rife=True,
                    use_anisora=plan["use_anisora"],
                    use_lightx2v=use_ltx2v,
                )
            else:
                wf = _build_wan22_5b_workflow(p_text, neg_text, lw, lh, n_frames, 18, 5.0, s_seed, idx, ff_name, object_info if isinstance(object_info, dict) else {})
                act_model = FAST_DRAFT_MODEL_LABEL
                wf_meta = {"mode_tag": "I2V" if ff_name else "T2V", "engine_family": "wan22_5b", "sampling_steps": 18, "use_lightx2v": False, "rife_interpolated": False}

            try:
                vbytes = _run_comfy_prompt_for_file(wf, f"anidirector_ms_{idx}", (".mp4", ".webm", ".mov"), timeout_sec=1800)
            finally:
                for nm in (ff_name, lf_name):
                    if nm:
                        try:
                            (comfy_input_dir / nm).unlink(missing_ok=True)
                        except Exception:
                            pass

            raw_p = tmp / f"ms_raw_{idx:02d}.mp4"
            raw_p.write_bytes(vbytes)
            cad_p = tmp / f"ms_cad_{idx:02d}.mp4"
            _apply_vertical_master(str(raw_p), str(cad_p), target_duration_sec=dur_s, apply_silence_dip=False, target_w=lw, target_h=lh)
            up_p = tmp / f"ms_1080p_{idx:02d}.mp4"
            used_esr = _upscale_video_realesrgan_gpu(str(cad_p), str(up_p), upscale_model, 1080, 1920)
            if auto_chain:
                chain_jpg = tmp / f"chain_{idx:02d}.jpg"
                extract_last_frame_jpeg(str(up_p), str(chain_jpg))
                last_frame_chain = chain_jpg

            rendered_paths[idx] = up_p
            rendered_metas[idx] = {
                "shot_index": idx,
                "beat_role": plan["beat_role"],
                "physics_profile": plan["physics_profile"],
                "duration_sec": dur_s,
                "model": act_model,
                "keyframe": kf_metas[idx],
                "upscale": used_esr,
                "elapsed_sec": round(time.time() - t_s, 2),
                **wf_meta,
            }

        _free_comfy_vram()

        # ---- STAGE 3: Stitch + Per-Shot MMAudio V2 + ACE-Step Piano/Strings + 3-Stage 20dB Audio + Gold Overlay -> Vault ----
        clips_payload = []
        for idx, (rp, sh) in enumerate(zip(rendered_paths, shots)):
            assert rp is not None and rp.exists(), f"Shot {idx + 1} missing rendered clip"
            clips_payload.append({
                "local_path": str(rp),
                "beat_role": shot_plans[idx]["beat_role"],
                "foley_prompt": str(sh.get("foley_prompt") or sh.get("audio_cue") or "").strip(),
            })

        cut_payload = {
            "episode_code": episode_code,
            "clips": clips_payload,
            "bgm_audio": payload.get("bgm_audio") or "",
            "config": cut_cfg,
            "end_card": end_card,
            "_public_base_url": public_base,
        }
        cut_res = _run_directors_cut_pipeline(cut_payload)
        cut_res["multishot_count"] = len(shots)
        cut_res["shot_metas"] = rendered_metas
        cut_res["total_wall_sec"] = round(time.time() - started, 2)
        return cut_res


def _safe_output_filename(name: str) -> str:
    clean = str(name or "").strip()
    if not clean or "/" in clean or "\\\\" in clean or ".." in clean:
        return ""
    if not re.fullmatch(r"[A-Za-z0-9._-]+\\.mp4", clean):
        return ""
    return clean


def _public_base_url(request) -> str:
    if OUTPUT_BASE_URL:
        return OUTPUT_BASE_URL
    fwd_host = str(request.headers.get("x-forwarded-host") or "").split(",")[0].strip()
    host = fwd_host or str(request.headers.get("host") or "").strip()
    if not host:
        return str(request.base_url).rstrip("/")
    fwd_proto = str(request.headers.get("x-forwarded-proto") or "").split(",")[0].strip().lower()
    scheme = "https" if (".modal.run" in host or fwd_proto == "https") else (fwd_proto or "https")
    return f"{scheme}://{host}".rstrip("/")


def _slug_part(val: str, fallback: str, max_len: int = 24) -> str:
    slug = re.sub(r"[^A-Za-z0-9]+", "_", str(val or "")).strip("_")
    return (slug[:max_len] or fallback)


def _save_output_to_vault(mp4_path: Path, meta: dict) -> tuple[str, dict]:
    out_dir = Path(OUTPUTS_DIR)
    out_dir.mkdir(parents=True, exist_ok=True)
    now = datetime.now(timezone.utc)
    stamp = now.strftime("%Y%m%d_%H%M%S")
    ep_slug = _slug_part(meta.get("episode_code", "EP"), "EP", 16)
    preset_slug = _slug_part(meta.get("preset", "cut"), "cut", 20)
    res_tag = "1080p" if "1080" in str(meta.get("resolution", "")) else "720p"
    base_stem = f"{ep_slug}_{preset_slug}_{res_tag}_{stamp}"
    filename = f"{base_stem}.mp4"
    counter = 1
    while (out_dir / filename).exists():
        filename = f"{base_stem}_{counter}.mp4"
        counter += 1
    dst_mp4 = out_dir / filename
    shutil.copy2(mp4_path, dst_mp4)
    full_meta = {
        **meta,
        "filename": filename,
        "created_at": now.isoformat(),
        "size_bytes": int(dst_mp4.stat().st_size),
    }
    meta_path = dst_mp4.with_suffix(".meta.json")
    meta_path.write_text(json.dumps(full_meta, ensure_ascii=False, indent=2), encoding="utf-8")
    output_volume.commit()
    return filename, full_meta


def _list_vault_outputs(public_base: str) -> list[dict]:
    output_volume.reload()
    out_dir = Path(OUTPUTS_DIR)
    if not out_dir.exists():
        return []
    items: list[tuple[str, dict]] = []
    for p in out_dir.glob("*.mp4"):
        fname = _safe_output_filename(p.name)
        if not fname:
            continue
        stat = p.stat()
        meta: dict = {}
        meta_path = p.with_suffix(".meta.json")
        if meta_path.exists():
            try:
                loaded = json.loads(meta_path.read_text(encoding="utf-8"))
                if isinstance(loaded, dict):
                    meta = loaded
            except Exception:
                meta = {}
        created_at = str(meta.get("created_at") or datetime.fromtimestamp(stat.st_mtime, tz=timezone.utc).isoformat())
        rel = f"/outputs/{urllib.parse.quote(fname)}"
        stream_url = f"{public_base}{rel}" if public_base else rel
        download_url = f"{stream_url}?download=1"
        entry = {
            "filename": fname,
            "episode_code": str(meta.get("episode_code") or ""),
            "preset": str(meta.get("preset") or ""),
            "resolution": str(meta.get("resolution") or "1080x1920"),
            "fps": int(meta.get("fps") or 24),
            "duration_sec": float(meta.get("duration_sec") or 0.0),
            "size_bytes": int(stat.st_size),
            "created_at": created_at,
            "upscale_engine": str(meta.get("upscale_engine") or ""),
            "audio_engines": meta.get("audio_engines") or {},
            "end_card_font_used": str(meta.get("end_card_font_used") or ""),
            "applied_fx": meta.get("applied_fx") if isinstance(meta.get("applied_fx"), list) else [],
            "stream_url": stream_url,
            "download_url": download_url,
        }
        items.append((created_at, entry))
    items.sort(key=lambda pair: (pair[0], pair[1]["filename"]), reverse=True)
    return [pair[1] for pair in items]


def _authorized(request) -> bool:
    expected = os.environ.get("ANIDIRECTOR_API_KEY", "").strip()
    if not expected:
        return True
    auth = request.headers.get("authorization", "").strip()
    if auth == f"Bearer {expected}":
        return True
    token_q = str(request.query_params.get("token") or "").strip()
    return token_q == expected


@app.function(
    image=image,
    cpu=2.0,
    memory=2048,
    timeout=600,
    scaledown_window=SCALEDOWN_WINDOW_SEC,
    min_containers=MIN_CONTAINERS,
    volumes={"/outputs": output_volume},
)
@modal.asgi_app()
def web():
    from fastapi import FastAPI, Request
    from fastapi.middleware.cors import CORSMiddleware
    from fastapi.responses import JSONResponse, Response, StreamingResponse

    fastapi_app = FastAPI(title="AniDirector Cinema Pro Endpoint", version=WORKER_VERSION)
    fastapi_app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_methods=["*"],
        allow_headers=["*"],
        expose_headers=["Content-Range", "Accept-Ranges", "Content-Length", "Content-Disposition"],
    )

    def _health_payload() -> dict:
        ffmpeg_ready = bool(shutil.which("ffmpeg"))
        return {
            "ok": True,
            "version": WORKER_VERSION,
            "service": APP_NAME,
            "gpu": GPU_SPEC or "CPU",
            "gpu_requested": GPU_TYPE,
            "models": [
                "Animagine XL 4.0 Opt + IP-Adapter Plus SDXL (Stage 1 Auto-Keyframe)",
                "Wan 2.2 A14B MoE Ultra Cinema 95% (24 Steps, No LightX2V)",
                "Wan 2.2 AniSora V3.2 14B FP8 (2D Anime Action & VFX)",
                "LTX-2.5 22B INT8-ConvRot (Gemma 4 12B + Native Synced AV)",
                "PatchSageAttentionKJ + RIFE v4.9 (16fps->24fps)",
                "Wan 2.2 TI2V 5B (Fast Draft)",
                "MMAudio V2 (large_44k_v2 per-shot Foley) + HunyuanVideo-Foley-XL",
                "ACE-Step 1.5 Base (>=32 steps Japanese piano->strings->piano)",
                "Real-ESRGAN (animevideov3/general-x4v3 cover-crop 1080x1920)",
            ],
            "volume": MODEL_VOLUME_NAME,
            "output_volume": OUTPUT_VOLUME_NAME,
            "cloud_output_vault": True,
            "comfyui_managed": True,
            "scaledown_window_sec": SCALEDOWN_WINDOW_SEC,
            "min_containers": MIN_CONTAINERS,
            "ffmpeg_ready": ffmpeg_ready,
            "pro_directors_cut": True,
            "endpoints": [
                "GET /health",
                "POST /generate",
                "GET /generate/{call_id}",
                "POST /generate-keyframe",
                "POST /render-multishot",
                "GET /render-multishot/{call_id}",
                "POST /render-cut",
                "GET /render-cut/{call_id}",
                "GET /outputs",
                "GET /outputs/{filename}",
                "DELETE /outputs/{filename}",
            ],
            "pipeline": "comfyui_cinema_ensemble_5stage",
            "stages": CINEMA_5STAGE_PIPELINE,
        }

    def _prefix_vault_urls(result: dict, public_base: str) -> dict:
        if not public_base or not isinstance(result, dict):
            return result
        if result.get("output_filename"):
            for k in ("video_url", "output_url", "stream_url", "download_url"):
                val = result.get(k)
                if isinstance(val, str) and val.startswith("/outputs/"):
                    result[k] = f"{public_base}{val}"
            meta = result.get("output_meta")
            if isinstance(meta, dict):
                for k in ("stream_url", "download_url"):
                    val = meta.get(k)
                    if isinstance(val, str) and val.startswith("/outputs/"):
                        meta[k] = f"{public_base}{val}"
        return result

    def _poll_call(call_id: str, public_base: str = "") -> dict:
        call = modal.FunctionCall.from_id(call_id)
        try:
            result = call.get(timeout=0)
            if isinstance(result, dict):
                result = _prefix_vault_urls(dict(result), public_base)
                return {"ok": True, "status": "done", **result}
            return {"ok": True, "status": "done", "result": result}
        except TimeoutError:
            return {"ok": True, "status": "running", "call_id": call_id}
        except Exception as exc:
            return {"ok": False, "status": "error", "error": str(exc), "trace": traceback.format_exc()[-1000:]}

    def _iter_file_range(file_path: Path, start: int, length: int, chunk_size: int = 262144):
        with open(file_path, "rb") as fh:
            fh.seek(start)
            remaining = length
            while remaining > 0:
                chunk = fh.read(min(chunk_size, remaining))
                if not chunk:
                    break
                remaining -= len(chunk)
                yield chunk

    @fastapi_app.get("/")
    async def root_get():
        return _health_payload()

    @fastapi_app.get("/health")
    async def health_get():
        return _health_payload()

    @fastapi_app.get("/outputs")
    async def outputs_list(request: Request):
        if not _authorized(request):
            return JSONResponse({"ok": False, "error": "Unauthorized"}, status_code=401)
        items = _list_vault_outputs(_public_base_url(request))
        return {
            "ok": True,
            "source": "modal_cloud_vault",
            "volume": OUTPUT_VOLUME_NAME,
            "count": len(items),
            "outputs": items,
        }

    @fastapi_app.api_route("/outputs/{filename}", methods=["GET", "HEAD"])
    async def outputs_serve(filename: str, request: Request):
        if not _authorized(request):
            return JSONResponse({"ok": False, "error": "Unauthorized"}, status_code=401)
        safe = _safe_output_filename(filename)
        if not safe:
            return JSONResponse({"ok": False, "error": "Invalid output filename"}, status_code=400)
        output_volume.reload()
        target = Path(OUTPUTS_DIR) / safe
        if not target.exists() or not target.is_file():
            return JSONResponse({"ok": False, "error": "Output file not found"}, status_code=404)

        file_size = target.stat().st_size
        is_download = str(request.query_params.get("download") or "").lower() in ("1", "true")
        common_headers = {
            "Accept-Ranges": "bytes",
            "Cache-Control": "public, max-age=3600",
            "Access-Control-Expose-Headers": "Content-Range, Accept-Ranges, Content-Length, Content-Disposition",
        }
        if is_download:
            common_headers["Content-Disposition"] = f'attachment; filename="{safe}"'

        range_header = str(request.headers.get("range") or "").strip()
        start = 0
        end = max(0, file_size - 1)
        status_code = 200

        if range_header:
            m = re.fullmatch(r"bytes=(\\d*)-(\\d*)", range_header)
            if not m:
                return Response(status_code=416, headers={"Content-Range": f"bytes */{file_size}", "Accept-Ranges": "bytes"})
            raw_start, raw_end = m.group(1), m.group(2)
            if raw_start == "" and raw_end == "":
                return Response(status_code=416, headers={"Content-Range": f"bytes */{file_size}", "Accept-Ranges": "bytes"})
            if raw_start == "":
                suffix = int(raw_end)
                if suffix <= 0:
                    return Response(status_code=416, headers={"Content-Range": f"bytes */{file_size}", "Accept-Ranges": "bytes"})
                start = max(0, file_size - suffix)
                end = file_size - 1
            else:
                start = int(raw_start)
                end = int(raw_end) if raw_end != "" else (file_size - 1)
            if start >= file_size or end < start:
                return Response(status_code=416, headers={"Content-Range": f"bytes */{file_size}", "Accept-Ranges": "bytes"})
            end = min(end, file_size - 1)
            status_code = 206
            common_headers["Content-Range"] = f"bytes {start}-{end}/{file_size}"

        chunk_len = max(0, end - start + 1) if file_size > 0 else 0
        common_headers["Content-Length"] = str(chunk_len)

        if request.method == "HEAD":
            common_headers["Content-Type"] = "video/mp4"
            return Response(status_code=status_code, headers=common_headers)

        return StreamingResponse(
            _iter_file_range(target, start, chunk_len),
            status_code=status_code,
            media_type="video/mp4",
            headers=common_headers,
        )

    @fastapi_app.delete("/outputs/{filename}")
    async def outputs_delete(filename: str, request: Request):
        if not _authorized(request):
            return JSONResponse({"ok": False, "error": "Unauthorized"}, status_code=401)
        safe = _safe_output_filename(filename)
        if not safe:
            return JSONResponse({"ok": False, "error": "Invalid output filename"}, status_code=400)
        output_volume.reload()
        target = Path(OUTPUTS_DIR) / safe
        if not target.exists():
            return JSONResponse({"ok": False, "error": "Output file not found"}, status_code=404)
        target.unlink()
        meta_path = target.with_suffix(".meta.json")
        if meta_path.exists():
            meta_path.unlink()
        output_volume.commit()
        return {"ok": True, "deleted": safe}

    @fastapi_app.post("/generate")
    async def generate_post(request: Request):
        if not _authorized(request):
            return JSONResponse({"ok": False, "error": "Unauthorized"}, status_code=401)
        payload = await request.json()
        action = str(payload.get("action") or "submit").strip()
        if action == "status":
            return _poll_call(str(payload.get("call_id") or "").strip(), _public_base_url(request))
        job_input = payload.get("input") if isinstance(payload.get("input"), dict) else payload
        call = render_shot_gpu.spawn(job_input)
        return {"ok": True, "call_id": call.object_id, "status": "queued"}

    @fastapi_app.get("/generate/{call_id}")
    async def generate_status(call_id: str, request: Request):
        if not _authorized(request):
            return JSONResponse({"ok": False, "error": "Unauthorized"}, status_code=401)
        return _poll_call(call_id.strip(), _public_base_url(request))

    @fastapi_app.post("/render-cut")
    async def render_cut_post(request: Request):
        if not _authorized(request):
            return JSONResponse({"ok": False, "error": "Unauthorized"}, status_code=401)
        payload = await request.json()
        pub_base = _public_base_url(request)
        if isinstance(payload, dict):
            payload["_public_base_url"] = pub_base
        if bool(payload.get("async_mode", False)):
            call = render_directors_cut.spawn(payload)
            return {"ok": True, "call_id": call.object_id, "status": "queued"}
        try:
            res = render_directors_cut.remote(payload)
            return _prefix_vault_urls(res, pub_base) if isinstance(res, dict) else res
        except ValueError as exc:
            return JSONResponse({"ok": False, "error": str(exc)}, status_code=400)
        except Exception as exc:
            return JSONResponse({"ok": False, "status": "error", "error": str(exc), "trace": traceback.format_exc()[-1000:]}, status_code=500)

    @fastapi_app.post("/generate-keyframe")
    async def generate_keyframe_post(request: Request):
        if not _authorized(request):
            return JSONResponse({"ok": False, "error": "Unauthorized"}, status_code=401)
        payload = await request.json()
        try:
            return generate_keyframe_gpu.remote(payload)
        except Exception as exc:
            return JSONResponse({"ok": False, "error": str(exc), "trace": traceback.format_exc()[-1000:]}, status_code=500)

    @fastapi_app.post("/render-multishot")
    async def render_multishot_post(request: Request):
        if not _authorized(request):
            return JSONResponse({"ok": False, "error": "Unauthorized"}, status_code=401)
        payload = await request.json()
        pub_base = _public_base_url(request)
        if isinstance(payload, dict):
            payload["_public_base_url"] = pub_base
        call = render_multishot_master.spawn(payload)
        return {"ok": True, "call_id": call.object_id, "status": "queued"}

    @fastapi_app.get("/render-multishot/{call_id}")
    async def render_multishot_status(call_id: str, request: Request):
        if not _authorized(request):
            return JSONResponse({"ok": False, "error": "Unauthorized"}, status_code=401)
        return _poll_call(call_id.strip(), _public_base_url(request))

    @fastapi_app.get("/render-cut/{call_id}")
    async def render_cut_status(call_id: str, request: Request):
        if not _authorized(request):
            return JSONResponse({"ok": False, "error": "Unauthorized"}, status_code=401)
        return _poll_call(call_id.strip(), _public_base_url(request))

    @fastapi_app.post("/")
    async def root_post(request: Request):
        if not _authorized(request):
            return JSONResponse({"ok": False, "error": "Unauthorized"}, status_code=401)
        payload = await request.json()
        pub_base = _public_base_url(request)
        action = str(payload.get("action") or "health").strip()
        if action == "health":
            return _health_payload()
        if action == "submit":
            call = render_shot_gpu.spawn(payload.get("input") or {})
            return {"ok": True, "call_id": call.object_id, "status": "queued"}
        if action == "status":
            return _poll_call(str(payload.get("call_id") or "").strip(), pub_base)
        if action == "render_cut":
            payload["_public_base_url"] = pub_base
            if bool(payload.get("async_mode", False)):
                call = render_directors_cut.spawn(payload)
                return {"ok": True, "call_id": call.object_id, "status": "queued"}
            res = render_directors_cut.remote(payload)
            return _prefix_vault_urls(res, pub_base) if isinstance(res, dict) else res
        return JSONResponse({"ok": False, "error": f"Unknown action: {action}"}, status_code=400)

    return fastapi_app
`}const Pb=["Stage 1: Animagine XL 4.0 + IP-Adapter","Ultra Cinema 95% (24 Steps • No LightX2V)","Wan 2.2 AniSora V3.2 (Action/VFX)","LTX-2.5 22B INT8 (Native Synced AV)","Wan 2.2 2D Anime Style LoRA","PatchSageAttentionKJ","Wan 2.2 TI2V 5B (Fast Draft)","MMAudio V2 Per-Shot Foley","ACE-Step 1.5 Base (Piano→Strings 32 Steps)","3-Stage Dynamic Audio (16–25 dB DR)","Real-ESRGAN GPU 1080p","RIFE v4.9 (16→24fps)","True 9:16 (0px Black Bars)"],$b=["modal_http","runpod_serverless","custom_comfyui"];function Fr(r,c){let d=Zr(r).replace(/Bearer\s+[A-Za-z0-9._-]+/gi,"Bearer [REDACTED]");const u=c.trim();return u.length>=6&&(d=d.split(u).join("[REDACTED]")),d}const Yb=({styleProfileId:r,job:c,episodes:d,conn:u,connStatus:m,apiKey:p,shotStates:S,isRenderingAll:T,rawLogs:M,devMode:w,onChangeConn:h,onChangeConnStatus:g,onChangeJob:k,onChangeApiKey:X,onSwitchKeyStorage:P,onAppendLog:Z,onClearLogs:$,onRenderAll:O,onStopRender:q,onRenderSingleShot:W,onOpenReviewShot:ie,onNotify:ee})=>{const[ge,re]=U.useState(!1),[ue,Ae]=U.useState(!1),[we,Re]=U.useState(!1),[Te,ce]=U.useState(!1),[Ye,Ee]=U.useState(!1),[Y,de]=U.useState(""),[ne,Oe]=U.useState(null),Q=Pr(c),fe=U.useMemo(()=>cs(c,d),[c,d]);async function He(){if(u.mode!=="modal_http"){ee("err","โหมด 15s Multi-Shot Master รองรับเฉพาะ Modal HTTP Endpoint");return}Ee(!0),de("กำลังเตรียม 4 ช็อตและภาพ Keyframe..."),Oe(null);try{const y=c.shots.slice(0,5).map((oe,Ie,st)=>{const xt=$u(Ie,st.length,oe.prompt,oe.camera);return{beat_role:xt.beatRole,physics_profile:xt.physicsProfile,flow_shift:xt.flowShift,duration_sec:Math.max(2.5,Math.min(5,oe.durationSec||3.5)),camera:oe.camera,prompt:oe.prompt,negative_prompt:oe.negativePrompt||"",first_frame:oe.imageRef||"",last_frame:oe.lastFrameRef||"",foley_prompt:oe.audioCue||""}}),H=await jb(u,p,{episode_code:c.episodeCode,style_profile:r,engine:u.engineId,quality_tier:u.qualityTier,auto_keyframe:u.autoKeyframe,auto_chain_last_frame:!1,enable_anime_lora:u.enableAnimeLora,anime_lora_strength:u.animeLoraStrength,character_anchor_lock:c.characterAnchorLock||"",character_anchor_image:c.characterAnchorImage||"",shots:y.length>=2?y:void 0,config:{foley_engine:u.foleyEngine,per_shot_foley:!0,dynamic_audio_curve:!0,highlight_roll_off:!0,cinematic_letterbox:!1,strategic_silence_drop:!1,ace_steps:32},end_card:{enabled:!1,mode:"poetic_overlay",position:"auto",overlay_duration_sec:3,text_color:"#FFFFFF",font_label:"Playfair Display SemiBold Italic"}},oe=>de(oe));Z("15s MULTISHOT OK",H.raw),H.outputFilename&&Oe({filename:H.outputFilename,streamUrl:H.streamUrl,downloadUrl:H.downloadUrl,meta:`${H.resolution} • ${H.durationSec}s • ${H.multishotCount} ช็อต`}),ee("ok",`เรนเดอร์ 15s Multi-Shot เสร็จแล้ว! บันทึกเข้า Cloud Vault (${H.outputFilename||H.resolution})`)}catch(y){const H=y instanceof Error?y.message:String(y);Z("15s MULTISHOT ERROR",(y==null?void 0:y.raw)||H),Re(!0),ee("err",`เรนเดอร์ Multi-Shot ไม่สำเร็จ: ${H}`)}finally{Ee(!1)}}const Ze=U.useMemo(()=>{var H;const y=fe||{code:c.episodeCode,targetDurationSec:Q};return uh(y,void 0,{engineId:u.engineId,clipLengthSec:Math.min(20,((H=c.shots[0])==null?void 0:H.durationSec)||15),enableFoleyAudio:!0,enableAceStepBgm:!0,enableStrategicSilence:!1,enableAutoChaining:u.autoChainLastFrame,enableRealEsrgan1080p:!0,enableComfyLineartPass:!0,enableRife24fpsLock:!0,enableAutoQcRetake:!0})},[fe,c,Q,u.engineId,u.autoChainLastFrame]),x=U.useMemo(()=>{const y=fe||{id:c.id,code:c.episodeCode,targetDurationSec:Q,endCardDurationSec:10};return _b(y,38,{mainDurationSec:Q})},[fe,c,Q]),I=U.useMemo(()=>JSON.stringify(Sh(c,0,r,u.engineId,null,u.qualityTier,{autoChainLastFrame:u.autoChainLastFrame,enableAnimeLora:u.enableAnimeLora,animeLoraStrength:u.animeLoraStrength,autoKeyframe:u.autoKeyframe,foleyEngine:u.foleyEngine}),null,2),[c,r,u.engineId,u.qualityTier,u.autoChainLastFrame,u.enableAnimeLora,u.animeLoraStrength,u.autoKeyframe,u.foleyEngine]);async function le(y,H,oe){if(oe)try{const Ie=await Ir(oe,"9:16"),st=c.shots.map((xt,rt)=>rt===y?H==="first"?{...xt,imageRef:Ie.dataUrl}:{...xt,lastFrameRef:Ie.dataUrl}:xt);k({...c,shots:st}),ee("ok",H==="first"?`แนบ First Frame (I2V) Shot ${y+1} แล้ว (${Ie.width}×${Ie.height})`:`แนบ Last Frame (FLF2V) Shot ${y+1} แล้ว (${Ie.width}×${Ie.height})`)}catch(Ie){ee("err",Ie instanceof Error?Ie.message:"อัปโหลดภาพ Keyframe ไม่สำเร็จ")}}function J(y,H){const oe=c.shots.map((Ie,st)=>st===y?H==="first"?{...Ie,imageRef:""}:{...Ie,lastFrameRef:""}:Ie);k({...c,shots:oe}),ee("ok",`ล้างภาพ ${H==="first"?"First Frame":"Last Frame"} ของ Shot ${y+1} แล้ว`)}async function he(){Ae(!0),g({state:"idle",detail:"กำลังทดสอบการเชื่อมต่อ..."});try{const y=await Tb(u,p);g({state:"ok",detail:y.detail}),Z(`TEST OK (${Bl[u.mode]})`,Fr(y.raw,p)),ee("ok",`เชื่อมต่อสำเร็จ: ${y.detail}`)}catch(y){const H=y instanceof Error?y.message:String(y),oe=(y==null?void 0:y.raw)||H;g({state:"err",detail:H}),Z(`TEST FAIL (${Bl[u.mode]})`,Fr(oe,p)),Re(!0),ee("err",`เชื่อมต่อไม่ได้: ${H}`)}finally{Ae(!1)}}function te(){const y=(c.episodeCode||"episode").replace(/[^a-zA-Z0-9_-]+/g,"_");qu(`${y}_ComfyUI_Cinema_5Stage.json`,Ze,"application/json"),ee("ok",`ดาวน์โหลด ComfyUI .json (${u.engineId}) แล้ว`)}function ye(){const y=Hb({episodeCode:c.episodeCode,engineId:u.engineId,mode:c.mode,gpuType:u.engineId==="minimax_h3"?"H100":"L40S",characterAnchorLock:c.characterAnchorLock});qu("modal_worker.py",y,"text/x-python"),ee("ok","ดาวน์โหลด modal_worker.py v4.5.0 (Ultra Cinema 95% + AniSora V3.2 + LTX-2.5 22B + MMAudio V2) แล้ว")}async function se(){try{const y=wb(c,r);await navigator.clipboard.writeText(y),ee("ok",`คัดลอกพรอมต์สำรองสำหรับ Kling 4.5 (${c.shots.length} ช็อต + Multi-Part Lock) แล้ว`)}catch{ee("err","คัดลอกพรอมต์ไม่สำเร็จ")}}async function xe(){const y=[`AniDirector Studio v${Ea} — Error Report`,`Mode: ${Bl[u.mode]}`,`Engine: ${u.engineId} | Quality: ${u.qualityTier}`,`Endpoint: ${u.endpoint||"(empty)"}`,`Job: ${c.title} (${c.shots.length} shots, ${Q}s, ${c.mode})`,"---"].join(`
`),H=M.length>0?M.map(oe=>`[${oe.at}] ${oe.label}
${Fr(oe.text,p)}`).join(`

`):"ไม่มี Error Log ล่าสุด";try{await navigator.clipboard.writeText(`${y}
${H}`),ee("ok","คัดลอก Raw Error Log (ซ่อน API Key & ตัด Base64 แล้ว) พร้อมส่งให้ Gemini")}catch{ee("err","คัดลอก Error Log ไม่สำเร็จ")}}const tt=c.shots.filter(y=>{var H;return!!((H=S[y.id])!=null&&H.videoUrl)}).length,_t=c.shots.filter(y=>{var H;return((H=S[y.id])==null?void 0:H.status)==="error"}).length,ht=c.shots[c.shots.length-1],gt=c.mode==="full_90s"&&!!(ht!=null&&ht.lastFrameRef);return i.jsxs("div",{className:"space-y-4",children:[i.jsxs("section",{className:"nexus-card relative overflow-hidden p-4",children:[i.jsx(ri,{}),i.jsxs("div",{className:"relative z-10 space-y-3",children:[i.jsxs("div",{children:[i.jsx("div",{className:"text-[11px] font-semibold text-[#8AD8E8]",children:"แท็บ 2 • เรนเดอร์ (Cloud GPU • ComfyUI Cinema)"}),i.jsx("h2",{className:"mt-0.5 text-base font-bold text-slate-50",children:"ComfyUI Cinema Ensemble (5-Stage)"}),i.jsx("p",{className:"mt-0.5 text-[11px] text-slate-400",children:"จัดการเครดิตและการชำระเงินโดยตรงที่แดชบอร์ด Modal / RunPod ของคุณ"})]}),i.jsx("div",{className:"grid grid-cols-2 gap-1.5 sm:grid-cols-4",children:Object.keys(B_).map(y=>{const H=B_[y],oe=u.engineId===y;return i.jsxs("button",{type:"button",onClick:()=>{h({...u,engineId:y}),ee("ok",`เลือกเอนจิ้น: ${H.shortName}`)},className:`nexus-btn-fx min-h-[42px] rounded-xl border px-2 py-1.5 text-left transition ${oe?"border-[#8AD8E8] bg-[#8AD8E8]/15 text-[#DDF6FB]":"border-slate-700/70 bg-black/35 text-slate-300 hover:border-slate-500"}`,children:[i.jsx("div",{className:"truncate text-[11px] font-bold",children:H.shortName}),i.jsxs("div",{className:"text-[9px] text-slate-400",children:["สูงสุด ",H.maxClipSec,"s/ช็อต"]})]},y)})}),i.jsxs("div",{className:"flex flex-wrap gap-1.5",children:[Pb.map(y=>i.jsx("span",{className:"rounded-md border border-[#8AD8E8]/20 bg-[#081322]/90 px-2 py-0.5 text-[10px] font-medium text-[#CFEAF2]",children:y},y)),i.jsx("span",{className:"rounded-md border border-[#E4C08E]/35 bg-[#E4C08E]/10 px-2 py-0.5 text-[10px] font-semibold text-[#F4D7AD]",children:c.mode==="teaser_15s"?"Teaser 15s • Text-to-Video ล้วน":"Auto Last-Frame Chaining • First Frame ONLY"})]}),i.jsxs("div",{className:"space-y-2 rounded-xl border border-[#E4C08E]/25 bg-[#0A0E1A]/90 p-2.5",children:[i.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-1",children:[i.jsx("span",{className:"text-[11px] font-bold text-[#F4D7AD]",children:"ระดับคุณภาพวิดีโอ (v4.5.0 • 95% Master)"}),i.jsx("span",{className:"font-mono text-[9px] text-slate-400",children:"24 Steps • No LightX2V • AniSora V3.2 / LTX-2.5"})]}),i.jsx("div",{className:"grid grid-cols-1 gap-1.5 sm:grid-cols-3",children:[{id:"ultra_cinema_95",title:"Ultra Cinema 95%",desc:"ค่าเริ่มต้น • 24 Steps • CFG 4.5/4.0 • ไม่มี LightX2V กันตัวเบี้ยว/ปลอกคอหลอน",badge:"95% Master"},{id:"cinema_pro",title:"Fast 8-Step (LightX2V)",desc:"เร็วกว่า • 8 Steps (4H+4L) • Balanced LightX2V 0.80 + RIFE 24fps",badge:"Draft ไว"},{id:"fast_draft",title:"Fast Draft (Wan 2.2 5B)",desc:"~1 นาที/ช็อต • สำหรับเช็กมุมกล้องและจังหวะเบื้องต้น",badge:"ประหยัด"}].map(y=>{const H=u.qualityTier===y.id;return i.jsxs("button",{type:"button",onClick:()=>{h({...u,qualityTier:y.id}),ee("ok",`เลือกโหมดคุณภาพ: ${y.title}`)},className:`nexus-btn-fx flex min-h-[54px] flex-col items-start justify-center rounded-xl border px-3 py-2 text-left transition ${H?y.id==="ultra_cinema_95"?"border-[#E4C08E] bg-[#E4C08E]/20 text-[#F4D7AD]":"border-[#8AD8E8] bg-[#8AD8E8]/18 text-[#DDF6FB]":"border-slate-700/80 bg-black/40 text-slate-300"}`,children:[i.jsxs("div",{className:"flex w-full items-center justify-between gap-1.5",children:[i.jsx("span",{className:"whitespace-normal break-words text-[10.5px] font-bold leading-snug",children:y.title}),i.jsx("span",{className:"shrink-0 rounded-full border border-current/35 px-1.5 py-0.5 text-[8px] font-bold",children:y.badge})]}),i.jsx("span",{className:"mt-0.5 whitespace-normal text-[9px] leading-snug opacity-80",children:y.desc})]},y.id)})}),i.jsxs("button",{type:"button",role:"switch","aria-checked":u.autoKeyframe,onClick:()=>h({...u,autoKeyframe:!u.autoKeyframe}),className:`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition ${u.autoKeyframe?"border-[#E4C08E]/50 bg-[#E4C08E]/10 text-[#F4D7AD]":"border-slate-700 bg-black/40 text-slate-300"}`,children:[i.jsxs("div",{className:"min-w-0 flex-1",children:[i.jsx("div",{className:"text-[11px] font-bold",children:"Stage 1 Auto-Keyframe (Animagine XL 4.0 + IP-Adapter Lock)"}),i.jsx("div",{className:"text-[9.5px] leading-snug opacity-80",children:"ถ้าช็อตไหนไม่แนบภาพ First Frame จะสร้างภาพ 2D Anime 9:16 และล็อกหน้าแมว/คนข้ามช็อตอัตโนมัติ (ไม่มี T2V Fallback)"})]}),i.jsx("span",{className:`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition ${u.autoKeyframe?"bg-[#E4C08E]":"bg-slate-700"}`,children:i.jsx("span",{className:`inline-block h-3.5 w-3.5 rounded-full bg-[#03060C] shadow transition-transform ${u.autoKeyframe?"translate-x-[18px]":"translate-x-[3px]"}`})})]}),i.jsxs("div",{className:"space-y-1.5 rounded-lg border border-[#8AD8E8]/20 bg-black/40 p-2",children:[i.jsxs("div",{className:"flex items-center justify-between gap-2",children:[i.jsxs("div",{className:"min-w-0 flex-1",children:[i.jsx("div",{className:"text-[11px] font-bold text-[#DDF6FB]",children:"Wan 2.2 2D Anime Style LoRA"}),i.jsx("div",{className:"text-[9.5px] leading-snug text-slate-400",children:"กันลายเส้นไหลไปทาง 3D CGI หรือเวกเตอร์แบน (เปิดอัตโนมัติใน Cinema Master)"})]}),i.jsx("button",{type:"button",role:"switch","aria-checked":u.enableAnimeLora,"aria-label":"เปิด/ปิด Wan 2.2 2D Anime Style LoRA",onClick:()=>h({...u,enableAnimeLora:!u.enableAnimeLora}),className:`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition ${u.enableAnimeLora?"bg-[#8AD8E8]":"bg-slate-700"}`,children:i.jsx("span",{className:`inline-block h-3.5 w-3.5 rounded-full bg-[#03060C] shadow transition-transform ${u.enableAnimeLora?"translate-x-[18px]":"translate-x-[3px]"}`})})]}),u.enableAnimeLora&&i.jsxs("div",{className:"flex flex-wrap items-center gap-1.5 pt-0.5",children:[i.jsx("span",{className:"text-[9.5px] text-slate-400",children:"ความแรง LoRA:"}),[.65,.7,.75].map(y=>i.jsx("button",{type:"button",onClick:()=>h({...u,animeLoraStrength:y}),className:`min-h-[28px] rounded-lg border px-2 font-mono text-[10px] font-bold ${Math.abs(u.animeLoraStrength-y)<.01?"border-[#8AD8E8] bg-[#8AD8E8]/20 text-[#DDF6FB]":"border-slate-700 bg-black/40 text-slate-300"}`,children:y.toFixed(2)},y))]})]}),i.jsxs("button",{type:"button",role:"switch","aria-checked":u.autoChainLastFrame,onClick:()=>h({...u,autoChainLastFrame:!u.autoChainLastFrame}),className:`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition ${u.autoChainLastFrame?"border-emerald-400/45 bg-emerald-500/10 text-emerald-100":"border-slate-700 bg-black/40 text-slate-300"}`,children:[i.jsxs("div",{className:"min-w-0 flex-1",children:[i.jsxs("div",{className:"flex items-center gap-1 text-[11px] font-bold",children:[i.jsx(Vu,{className:"h-3.5 w-3.5 shrink-0"}),i.jsx("span",{children:"Auto-Chain Last Frame → Next Shot"})]}),i.jsx("div",{className:"text-[9.5px] leading-snug opacity-80",children:"ดึงเฟรมสุดท้ายของ Shot N ไปเป็น First Frame ของ Shot N+1 อัตโนมัติ"})]}),i.jsx("span",{className:`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition ${u.autoChainLastFrame?"bg-emerald-400":"bg-slate-700"}`,children:i.jsx("span",{className:`inline-block h-3.5 w-3.5 rounded-full bg-[#03060C] shadow transition-transform ${u.autoChainLastFrame?"translate-x-[18px]":"translate-x-[3px]"}`})})]}),i.jsxs("div",{className:"whitespace-normal break-words rounded-lg bg-black/40 px-2 py-1 text-[9.5px] leading-snug text-slate-400",children:[i.jsx("span",{className:"font-semibold text-slate-300",children:"Standard Negative Guard:"})," ",vh]})]})]})]}),i.jsxs("section",{className:"nexus-card space-y-2 p-3.5",children:[i.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[i.jsx("h3",{className:"text-xs font-bold text-[#F4D7AD]",children:"Multi-Part Character Anchor Lock"}),i.jsxs("div",{className:"flex flex-wrap gap-1 text-[9.5px]",children:[i.jsx("span",{className:"rounded-full border border-[#8AD8E8]/35 bg-[#8AD8E8]/10 px-2 py-0.5 font-semibold text-[#DDF6FB]",children:"ท่อนต้น-กลาง: First Frame ONLY"}),i.jsx("span",{className:`rounded-full border px-2 py-0.5 font-semibold ${gt?"border-emerald-400/40 bg-emerald-500/15 text-emerald-200":"border-slate-700 bg-black/40 text-slate-400"}`,children:gt?"ช็อตสุดท้าย: Last Frame ล็อกแล้ว":"ยังไม่แนบ Last Frame เสริม"})]})]}),i.jsx("textarea",{rows:2,value:c.characterAnchorLock||"",onChange:y=>k({...c,characterAnchorLock:y.target.value}),placeholder:"Character Anchor Lock (จะแนบไปกับ modal_worker.py และพรอมต์ Kling 4.5 Fallback อัตโนมัติ)",className:"atelier-input text-xs leading-snug"})]}),i.jsxs("section",{className:"nexus-card space-y-3 p-4",children:[i.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[i.jsx("h3",{className:"text-sm font-bold text-slate-100",children:"เชื่อมต่อเครื่อง Cloud GPU"}),i.jsxs("span",{className:`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${m.state==="ok"?"border-emerald-400/40 bg-emerald-500/15 text-emerald-200":m.state==="err"?"border-rose-400/40 bg-rose-500/15 text-rose-200":"border-slate-600/60 bg-slate-800/70 text-slate-300"}`,children:[m.state==="ok"?i.jsx(Gl,{className:"h-3 w-3"}):m.state==="err"?i.jsx(Hx,{className:"h-3 w-3"}):i.jsx(F_,{className:"h-3 w-3 text-[#8AD8E8]"}),i.jsx("span",{children:m.state==="ok"?"เชื่อมต่อสำเร็จ":m.state==="err"?"เชื่อมต่อไม่ได้":"ยังไม่ทดสอบ"})]})]}),i.jsx("div",{className:"grid grid-cols-3 gap-1.5",children:$b.map(y=>i.jsx("button",{type:"button",onClick:()=>{h({...u,mode:y}),g({state:"idle",detail:"ยังไม่ทดสอบการเชื่อมต่อโหมดนี้"})},className:`min-h-[44px] rounded-xl border px-2 text-center text-[11px] font-bold transition ${u.mode===y?"border-[#E4C08E] bg-[#E4C08E]/15 text-[#F4D7AD]":"border-slate-700/70 bg-black/40 text-slate-300"}`,children:y==="modal_http"?"Modal HTTP":y==="runpod_serverless"?"RunPod API":"Custom ComfyUI"},y))}),i.jsxs("div",{children:[i.jsxs("label",{className:"mb-1 block text-[11px] font-medium text-slate-300",children:["Endpoint URL (",Bl[u.mode],")"]}),i.jsx("input",{type:"url",value:u.endpoint,onChange:y=>h({...u,endpoint:y.target.value}),placeholder:Ab[u.mode],className:"atelier-input min-h-[42px] font-mono text-[11px]"}),u.mode==="modal_http"&&u.endpoint.trim()!==ni&&i.jsx("button",{type:"button",onClick:()=>{h({...u,endpoint:ni}),ee("ok","คืนค่า Modal Endpoint ที่ Deploy ไว้แล้ว")},className:"mt-1.5 inline-flex items-center gap-1 rounded-lg border border-[#E4C08E]/35 bg-[#E4C08E]/10 px-2.5 py-1 text-[10px] font-semibold text-[#F4D7AD]",children:i.jsx("span",{children:"ใช้ Modal Endpoint ที่ Deploy ไว้"})})]}),i.jsxs("div",{children:[i.jsxs("label",{className:"mb-1 block text-[11px] font-medium text-slate-300",children:["API Key ",u.mode==="custom_comfyui"?"(ถ้ามี)":""]}),i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx("input",{type:ge?"text":"password",value:p,onChange:y=>X(y.target.value),placeholder:"วาง API Key หรือ Bearer Token...",autoComplete:"off",className:"atelier-input min-h-[42px] flex-1 font-mono text-[11px]"}),i.jsx("button",{type:"button","aria-label":ge?"ซ่อน API Key":"แสดง API Key",onClick:()=>re(y=>!y),className:"flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-black/50 text-slate-300",children:ge?i.jsx(Zx,{className:"h-4 w-4"}):i.jsx(Kx,{className:"h-4 w-4"})})]})]}),i.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-[10px]",children:[i.jsx("span",{className:"text-slate-400",children:"ที่เก็บ API Key:"}),i.jsx("button",{type:"button",onClick:()=>P("local"),className:`min-h-[32px] rounded-lg border px-2.5 font-semibold ${u.keyStorage==="local"?"border-[#8AD8E8] bg-[#8AD8E8]/15 text-[#DDF6FB]":"border-slate-700 text-slate-400"}`,children:"localStorage (บันทึกในเครื่อง)"}),i.jsx("button",{type:"button",onClick:()=>P("session"),className:`min-h-[32px] rounded-lg border px-2.5 font-semibold ${u.keyStorage==="session"?"border-[#E4C08E] bg-[#E4C08E]/15 text-[#F4D7AD]":"border-slate-700 text-slate-400"}`,children:"sessionStorage (ลบเมื่อปิดแท็บ)"})]}),i.jsxs("button",{type:"button",onClick:he,disabled:ue,className:"flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#8AD8E8]/45 bg-[#8AD8E8]/12 px-4 text-xs font-bold text-[#DDF6FB] transition hover:bg-[#8AD8E8]/20 disabled:opacity-50",children:[ue?i.jsx(ia,{className:"h-4 w-4 animate-spin"}):i.jsx(F_,{className:"h-4 w-4"}),i.jsx("span",{children:"ทดสอบการเชื่อมต่อ (Test Connection)"})]}),m.detail&&i.jsx("p",{className:`rounded-lg px-2.5 py-1.5 text-[11px] ${m.state==="ok"?"bg-emerald-500/10 text-emerald-200":m.state==="err"?"bg-rose-500/10 text-rose-200":"bg-black/35 text-slate-400"}`,children:m.detail})]}),i.jsxs("section",{className:"nexus-card space-y-2.5 p-3.5",children:[i.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[i.jsxs("button",{type:"button",onClick:te,className:"flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#8AD8E8]/35 bg-[#081322] px-3 text-xs font-bold text-[#DDF6FB]",children:[i.jsx(dl,{className:"h-4 w-4 shrink-0 text-[#8AD8E8]"}),i.jsx("span",{children:"ComfyUI .json"})]}),i.jsxs("button",{type:"button",onClick:ye,className:"flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#E4C08E]/35 bg-[#120E08] px-3 text-xs font-bold text-[#F4D7AD]",children:[i.jsx(dl,{className:"h-4 w-4 shrink-0 text-[#E4C08E]"}),i.jsx("span",{children:"modal_worker.py"})]})]}),i.jsxs("button",{type:"button",onClick:se,className:"flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-700/70 bg-black/35 px-3 text-[11px] font-medium text-slate-300 hover:border-slate-500",children:[i.jsx(rs,{className:"h-3.5 w-3.5"}),i.jsx("span",{children:"คัดลอกพรอมต์สำหรับ Kling 4.5 (สำรอง)"})]})]}),i.jsxs("section",{className:"nexus-card space-y-3 p-4",children:[i.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[i.jsxs("div",{children:[i.jsx("h3",{className:"text-sm font-bold text-slate-100",children:"สั่งเรนเดอร์ทุกช็อต"}),i.jsxs("p",{className:"text-[10px] text-slate-400",children:["เสร็จแล้ว ",tt,"/",c.shots.length," ช็อต",_t>0?` • ผิดพลาด ${_t}`:""," • รวม ",Q,"s"]})]}),T?i.jsxs("button",{type:"button",onClick:q,className:"flex min-h-[40px] items-center gap-1.5 rounded-xl border border-rose-400/50 bg-rose-500/20 px-3 text-xs font-bold text-rose-100",children:[i.jsx(ab,{className:"h-3.5 w-3.5"}),i.jsx("span",{children:"หยุดคิว"})]}):null]}),i.jsxs("button",{type:"button",onClick:()=>void He(),disabled:Ye||T,className:"btn-magic-gold nexus-btn-fx flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl px-4 text-sm disabled:opacity-50",children:[Ye?i.jsx(ia,{className:"h-4 w-4 animate-spin"}):i.jsx(Wx,{className:"h-4 w-4"}),i.jsx("span",{className:"whitespace-normal text-center leading-tight",children:Ye?Y||"กำลังรัน 15s Multi-Shot Master...":"เรนเดอร์ 15s Multi-Shot Master (4 ช็อต + ตัดต่อ + เสียง)"})]}),ne&&i.jsxs("div",{className:"space-y-1.5 rounded-xl border border-emerald-400/40 bg-emerald-950/25 p-2.5 text-[10.5px] text-emerald-100",children:[i.jsx("div",{className:"font-bold",children:"บันทึก Master 15s เข้า Cloud Output Vault แล้ว!"}),i.jsx("div",{className:"break-all font-mono text-[10px] text-[#8AD8E8]",children:ne.filename}),i.jsxs("div",{className:"flex flex-wrap gap-2 pt-0.5",children:[i.jsx("a",{href:ne.streamUrl,target:"_blank",rel:"noopener noreferrer",className:"rounded-lg border border-emerald-400/40 bg-emerald-500/20 px-2.5 py-1 font-bold text-emerald-100",children:"เปิดดู .mp4"}),i.jsx("a",{href:ne.downloadUrl,className:"rounded-lg border border-[#8AD8E8]/40 bg-[#8AD8E8]/15 px-2.5 py-1 font-bold text-[#DDF6FB]",children:"ดาวน์โหลด"})]})]}),i.jsxs("button",{type:"button",onClick:O,disabled:T||Ye,className:"btn-nexus-ice flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl px-4 text-xs disabled:opacity-50",children:[T?i.jsx(ia,{className:"h-4 w-4 animate-spin"}):i.jsx(Il,{className:"h-4 w-4"}),i.jsx("span",{children:T?"กำลังเรนเดอร์คิวช็อต...":`เรนเดอร์ทีละช็อตลงคิว (${c.shots.length} ช็อต • ${Q}s)`})]}),i.jsx("div",{className:"space-y-2",children:c.shots.map((y,H)=>{const oe=S[y.id]||{status:"idle"},Ie=$u(H,c.shots.length,y.prompt,y.camera);return i.jsxs("div",{className:"flex flex-col gap-2 rounded-xl border border-slate-800 bg-black/40 p-3",children:[i.jsxs("div",{className:"flex items-start justify-between gap-2",children:[i.jsxs("div",{className:"min-w-0",children:[i.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[i.jsxs("span",{className:"font-mono text-xs font-bold text-[#8AD8E8]",children:["Shot ",H+1]}),i.jsx("span",{className:`shrink-0 rounded-full border px-1.5 py-0.5 text-[8.5px] font-bold ${Ie.physicsProfile==="action"?"border-amber-400/50 bg-amber-500/15 text-amber-200":"border-sky-400/45 bg-sky-500/15 text-sky-200"}`,children:Ie.physicsProfile==="action"?`Action • shift ${Ie.flowShift.toFixed(1)}`:`Calm • shift ${Ie.flowShift.toFixed(1)}`}),i.jsx("span",{className:"truncate text-[11px] font-semibold text-slate-200",children:y.camera}),i.jsxs("span",{className:"shrink-0 font-mono text-[10px] text-slate-400",children:[y.durationSec,"s"]})]}),oe.remoteId&&i.jsxs("div",{className:"mt-0.5 truncate font-mono text-[9px] text-slate-500",children:["ID: ",oe.remoteId]}),oe.error&&i.jsx("div",{className:"mt-1 rounded bg-rose-500/15 px-2 py-1 text-[10px] text-rose-200",children:oe.error})]}),i.jsx("span",{className:`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${oe.status==="done"?"bg-emerald-500/20 text-emerald-200":oe.status==="error"?"bg-rose-500/20 text-rose-200":oe.status==="running"||oe.status==="submitting"?"bg-sky-500/20 text-sky-200":"bg-slate-800 text-slate-400"}`,children:oe.status==="done"?"เสร็จ (.mp4)":oe.status==="error"?"ผิดพลาด":oe.status==="submitting"?"กำลังส่ง...":oe.status==="running"?`กำลังเรนเดอร์ ${oe.elapsedSec??0}s`:"รอคิว"})]}),(()=>{var G;const st=H>0?c.shots[H-1]:null,xt=u.autoChainLastFrame&&st&&((G=S[st.id])==null?void 0:G.lastFrameUrl)||"",rt=y.imageRef||xt,E=!y.imageRef&&!!xt;return i.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[i.jsxs("div",{className:"flex flex-col gap-1.5 rounded-lg border border-[#8AD8E8]/25 bg-[#060E1B]/80 p-2",children:[i.jsxs("div",{className:"flex items-center justify-between gap-1",children:[i.jsx("span",{className:"truncate text-[10px] font-bold text-[#9BE2F0]",children:"First Frame (I2V)"}),E&&i.jsxs("span",{className:"inline-flex shrink-0 items-center gap-0.5 rounded bg-emerald-500/20 px-1 py-0.5 text-[8.5px] font-bold text-emerald-200",children:[i.jsx(Vu,{className:"h-2.5 w-2.5"}),"Chain"]})]}),i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx("div",{className:"relative h-14 w-9 shrink-0 overflow-hidden rounded border border-slate-700/80 bg-slate-950/90",children:rt?i.jsx("img",{src:rt,alt:`First Frame Shot ${H+1}`,className:"h-full w-full object-cover"}):i.jsx("div",{className:"flex h-full w-full items-center justify-center text-[8px] text-slate-500",children:"9:16"})}),i.jsxs("div",{className:"flex min-w-0 flex-1 flex-col gap-1",children:[i.jsxs("label",{className:"inline-flex min-h-[30px] cursor-pointer items-center justify-center gap-1 rounded-md border border-[#8AD8E8]/40 bg-[#8AD8E8]/10 px-1.5 text-[10px] font-semibold text-[#DDF6FB] active:scale-[0.98]",children:[i.jsx(ai,{className:"h-3 w-3 shrink-0"}),i.jsx("span",{className:"truncate",children:y.imageRef?"เปลี่ยนภาพ":"อัปโหลด"}),i.jsx("input",{type:"file",accept:"image/*","data-keyframe-slot":`first-${H}`,className:"hidden",onChange:Se=>{var ut;const Ce=((ut=Se.target.files)==null?void 0:ut[0])||null;le(H,"first",Ce),Se.target.value=""}})]}),y.imageRef?i.jsxs("button",{type:"button",onClick:()=>J(H,"first"),className:"inline-flex items-center justify-center gap-0.5 rounded-md border border-slate-700/80 bg-black/40 px-1.5 py-0.5 text-[9.5px] text-slate-300",children:[i.jsx(ul,{className:"h-2.5 w-2.5"}),i.jsx("span",{children:"ล้าง"})]}):E?i.jsxs("span",{className:"truncate text-[9px] text-emerald-300/90",children:["Auto-Chain จาก Shot ",H]}):i.jsx("span",{className:"truncate text-[9px] text-slate-500",children:"แนะนำสำหรับ Cinema"})]})]})]}),i.jsxs("div",{className:"flex flex-col gap-1.5 rounded-lg border border-[#E4C08E]/25 bg-[#0A0F1A]/80 p-2",children:[i.jsxs("div",{className:"flex items-center justify-between gap-1",children:[i.jsx("span",{className:"truncate text-[10px] font-bold text-[#F4D7AD]",children:"Last Frame (เสริม)"}),i.jsx("span",{className:"shrink-0 rounded bg-[#E4C08E]/15 px-1 py-0.5 text-[8.5px] font-bold text-[#F4D7AD]",children:"FLF2V"})]}),i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx("div",{className:"relative h-14 w-9 shrink-0 overflow-hidden rounded border border-slate-700/80 bg-slate-950/90",children:y.lastFrameRef?i.jsx("img",{src:y.lastFrameRef,alt:`Last Frame Shot ${H+1}`,className:"h-full w-full object-cover"}):i.jsx("div",{className:"flex h-full w-full items-center justify-center text-[8px] text-slate-500",children:"9:16"})}),i.jsxs("div",{className:"flex min-w-0 flex-1 flex-col gap-1",children:[i.jsxs("label",{className:"inline-flex min-h-[30px] cursor-pointer items-center justify-center gap-1 rounded-md border border-[#E4C08E]/40 bg-[#E4C08E]/10 px-1.5 text-[10px] font-semibold text-[#F4D7AD] active:scale-[0.98]",children:[i.jsx(ai,{className:"h-3 w-3 shrink-0"}),i.jsx("span",{className:"truncate",children:y.lastFrameRef?"เปลี่ยนภาพ":"อัปโหลด"}),i.jsx("input",{type:"file",accept:"image/*","data-keyframe-slot":`last-${H}`,className:"hidden",onChange:Se=>{var ut;const Ce=((ut=Se.target.files)==null?void 0:ut[0])||null;le(H,"last",Ce),Se.target.value=""}})]}),y.lastFrameRef?i.jsxs("button",{type:"button",onClick:()=>J(H,"last"),className:"inline-flex items-center justify-center gap-0.5 rounded-md border border-slate-700/80 bg-black/40 px-1.5 py-0.5 text-[9.5px] text-slate-300",children:[i.jsx(ul,{className:"h-2.5 w-2.5"}),i.jsx("span",{children:"ล้าง"})]}):i.jsx("span",{className:"truncate text-[9px] text-slate-500",children:"ล็อกเฟรมจบ/หน้าตัวละคร"})]})]})]})]})})(),i.jsxs("div",{className:"flex flex-wrap gap-2",children:[i.jsxs("button",{type:"button",disabled:T||oe.status==="running"||oe.status==="submitting",onClick:()=>W(H),className:"inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-700 bg-slate-900/70 px-2.5 text-[11px] font-semibold text-slate-200 disabled:opacity-40",children:[i.jsx(Il,{className:"h-3 w-3"}),i.jsx("span",{children:oe.videoUrl?"รีเจนช็อตนี้":"เรนเดอร์ช็อตนี้"})]}),oe.videoUrl&&i.jsxs("button",{type:"button",onClick:()=>ie(H),className:"inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-2.5 text-[11px] font-semibold text-emerald-200",children:[i.jsx(oh,{className:"h-3 w-3"}),i.jsx("span",{children:"ดูในแท็บ 3"})]})]})]},y.id)})})]}),i.jsxs("section",{className:"nexus-card overflow-hidden p-3.5",children:[i.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[i.jsxs("button",{type:"button",onClick:()=>Re(y=>!y),className:"flex items-center gap-1.5 text-xs font-bold text-slate-100",children:[i.jsx(Vr,{className:`h-4 w-4 ${M.length>0?"text-amber-300":"text-slate-500"}`}),i.jsxs("span",{children:["Raw Error Log (",M.length,")"]}),we?i.jsx(Ra,{className:"h-4 w-4"}):i.jsx(Oa,{className:"h-4 w-4"})]}),i.jsxs("div",{className:"flex items-center gap-1.5",children:[i.jsxs("button",{type:"button",onClick:xe,className:"inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#E4C08E]/40 bg-[#E4C08E]/10 px-2.5 text-[10px] font-bold text-[#F4D7AD]",children:[i.jsx(rs,{className:"h-3 w-3"}),i.jsx("span",{children:"คัดลอก Error ส่งให้ Gemini"})]}),M.length>0&&i.jsx("button",{type:"button","aria-label":"ล้าง Log",onClick:$,className:"rounded-lg border border-slate-700 p-1.5 text-slate-400",children:i.jsx(li,{className:"h-3.5 w-3.5"})})]})]}),(we||M.length>0)&&i.jsx("div",{className:"mt-2.5 max-h-56 space-y-2 overflow-auto rounded-xl border border-slate-800 bg-black/75 p-2.5 font-mono text-[10px] leading-relaxed text-slate-300",children:M.length===0?i.jsx("div",{className:"text-slate-500",children:"ยังไม่มี Log — เมื่อทดสอบการเชื่อมต่อหรือเรนเดอร์ ผลลัพธ์ดิบจะแสดงที่นี่"}):M.map(y=>i.jsxs("div",{className:"border-b border-slate-800/80 pb-2 last:border-b-0 last:pb-0",children:[i.jsxs("div",{className:"font-bold text-[#8AD8E8]",children:["[",y.at,"] ",y.label]}),i.jsx("pre",{className:"mt-0.5 whitespace-pre-wrap break-all text-slate-300",children:Fr(y.text,p)})]},y.id))})]}),w&&i.jsxs("section",{className:"nexus-card border-[#8AD8E8]/30 p-3.5",children:[i.jsxs("button",{type:"button",onClick:()=>ce(y=>!y),className:"flex w-full items-center justify-between text-xs font-bold text-[#8AD8E8]",children:[i.jsxs("span",{className:"flex items-center gap-1.5",children:[i.jsx(Qu,{className:"h-4 w-4"}),i.jsx("span",{children:"โหมดนักพัฒนา: คำสั่ง FFmpeg ดิบ & Request Payload"})]}),Te?i.jsx(Ra,{className:"h-4 w-4"}):i.jsx(Oa,{className:"h-4 w-4"})]}),Te&&i.jsx("div",{className:"mt-3 space-y-3 border-t border-slate-800 pt-3",children:[{label:"1. Extract Last Frame (Chaining)",cmd:x.extractLastFrame},{label:"2. Stitch + acrossfade + loudnorm",cmd:x.stitchAndCrossfade},{label:"3. Dedicated End Card Mix",cmd:x.dedicatedEndCardAndAudioMix},{label:"Shot 1 Request JSON",cmd:I}].map(y=>i.jsxs("div",{className:"space-y-1",children:[i.jsxs("div",{className:"flex items-center justify-between",children:[i.jsx("span",{className:"text-[10px] font-semibold text-slate-300",children:y.label}),i.jsx("button",{type:"button",onClick:async()=>{await navigator.clipboard.writeText(y.cmd),ee("ok",`คัดลอก ${y.label} แล้ว`)},className:"text-[10px] text-[#E4C08E] underline",children:"คัดลอก"})]}),i.jsx("pre",{className:"max-h-36 overflow-auto rounded-lg border border-slate-800 bg-black/75 p-2 font-mono text-[10px] text-slate-300",children:y.cmd})]},y.label))})]})]})};function Z_(r){const c=Math.floor(r/60),d=Math.round(r%60);return`${c}:${String(d).padStart(2,"0")}`}const Xb=[{key:"settingAndWeather",label:"1. สถานที่ / ฤดูกาล / อากาศ",placeholder:"เช่น อพาร์ตเมนต์ญี่ปุ่น 1K คืนฝนตก"},{key:"humanAndTrauma",label:"2. เจ้าของและปมทางใจ",placeholder:"เช่น พนักงานสาวหมดไฟกับกองเอกสาร"},{key:"catBreedAndPersonality",label:"3. สายพันธุ์และบุคลิกแมว",placeholder:"เช่น แมวส้มอ้วนนิ่งหน้านิ่ง"},{key:"signatureAura",label:"4. ระบบพลัง / ออร่า (1 อย่าง)",placeholder:"เช่น Solar Gravity วงแหวนทอง"},{key:"microGimmick",label:"5. Micro-Gimmick (1 อย่าง ไม่บังตา)",placeholder:"เช่น สะเก็ดนาฬิกาที่ปลายหนวด"},{key:"threatAndSymbolism",label:"6. ปีศาจ / ภัยคุกคามเชิงสัญลักษณ์",placeholder:"เช่น ยักษ์หินนาฬิกา (เดดไลน์)"},{key:"combatStyle",label:"7. สไตล์การต่อสู้",placeholder:"เช่น 3 AM Zoomies ทะลุพอร์ทัลสุริยะ"},{key:"endingResolution",label:"วิธีคลี่คลายฉากจบ",placeholder:"เช่น ตื่นรับแสงเช้าอย่างสงบ"}],Zb=({styleProfileId:r,job:c,episodes:d,sequences:u,webhookUrl:m,bridgeStatus:p,bridgeDetail:S,onChangeJob:T,onChangeWebhookUrl:M,onChangeBridgeStatus:w,onNotify:h,onNextTab:g})=>{const k=os[r],X=U.useRef(null),[P,Z]=U.useState(""),[$,O]=U.useState(!1),[q,W]=U.useState(!1),[ie,ee]=U.useState(!1),[ge,re]=U.useState(!1),[ue,Ae]=U.useState(m),[we,Re]=U.useState(!1),[Te,ce]=U.useState([]),[Ye,Ee]=U.useState({}),[Y,de]=U.useState(!1),[ne,Oe]=U.useState(!1),[Q,fe]=U.useState(!1),He=Pr(c),Ze=U.useMemo(()=>k.canonRules?Eb(c,d):[],[k.canonRules,c,d]),x=Ze.filter(E=>E.status==="pass").length,I=Ze.filter(E=>E.status==="fail").length,le=Ze.find(E=>E.id==="mid_boss_survival"),J=Ze.find(E=>E.id==="realism"),he=Ze.find(E=>E.id==="aura"),te=U.useMemo(()=>k.nonRepetition?Nb(c,d):{conflicts:[],historyCodes:[]},[k.nonRepetition,c,d]);function ye(E,G){try{const Se=JSON.parse(E),Ce=$r(Se,G);T(Ce),O(!1),Z(""),h("ok",`นำเข้า "${Ce.title}" (${Ce.shots.length} ช็อต • ${Pr(Ce)}s) สำเร็จ`)}catch(Se){h("err",`อ่านไฟล์ Job JSON ไม่สำเร็จ: ${Se instanceof Error?Se.message:"รูปแบบไม่ถูกต้อง"}`)}}async function se(E){if(E)try{const G=await E.text();ye(G,E.name)}catch(G){h("err",`เปิดไฟล์ไม่สำเร็จ: ${G instanceof Error?G.message:String(G)}`)}finally{X.current&&(X.current.value="")}}function xe(){const E=r==="guardian_cats_2d"?Nh:Mb;Z(E),ye(E,r==="guardian_cats_2d"?"sample_guardian_cats.json":"sample_ai_drama.json")}function tt(E){var ut;const G=d.find(Me=>Me.id===E);if(!G)return;const Se=u.find(Me=>Me.episodeId===G.id)||u.find(Me=>Me.episodeCode===G.code);if(Se){const Me=ed(G,Se,`${G.code}.json`);T(Me),h("ok",`โหลดตอน ${G.code} (${Me.shots.length} ช็อต) เข้าตัวแก้ไขแล้ว`);return}const Ce={id:`job_ep_${G.id}`,title:`${G.code} — ${G.titleEn}`,episodeCode:G.code,mode:(G.targetDurationSec||90)<=20?"teaser_15s":"full_90s",globalPrompt:G.masterPrompt||"",negativePrompt:"",retentionHooks:[G.hooks.beat1,G.hooks.beat2,G.hooks.beat3,G.hooks.beat4].filter(Boolean),shots:[{id:`shot_${G.id}_1`,order:1,camera:"Opening Mystery Hook",prompt:G.hooks.beat1||G.settingAndWeather||G.titleEn,negativePrompt:"",durationSec:5,imageRef:((ut=G.storyboards)==null?void 0:ut.sb01)||"",audioCue:G.musicPlan||""}],sourceName:`${G.code}.json`,importedAt:new Date().toISOString(),episodeMeta:G};T(Ce),h("ok",`โหลดข้อมูลตอน ${G.code} เข้าตัวแก้ไขแล้ว`)}function _t(){const E=ue.trim();if(M(E),!E){w("manual","นำเข้าไฟล์ด้วยตนเอง"),h("ok","ล้าง Apps Script URL แล้ว — กลับสู่โหมดนำเข้าไฟล์ด้วยตนเอง");return}if(!/^https:\/\//i.test(E)){w("error","URL ต้องขึ้นต้นด้วย https://"),h("err","Apps Script Webhook URL ต้องขึ้นต้นด้วย https://");return}w("manual",'บันทึก URL แล้ว — กด "ดึงงานจาก Bridge" เพื่อทดสอบจริง'),h("ok",'บันทึก Apps Script URL แล้ว (กด "ดึงงานจาก Bridge" เพื่อเช็กจริง)')}async function ht(){const E=ue.trim()||m.trim();if(!E){ee(!0),h("err","กรุณาใส่ Apps Script Webhook URL ก่อน หรือใช้โหมดนำเข้าไฟล์ด้วยตนเอง");return}Re(!0);try{const G=await kb(E);M(E),ce(G.jobs),T(G.jobs[0]),w("ok",`ดึงจริงสำเร็จ (${G.jobs.length} ไฟล์งาน จาก ${G.bridgeFilesCount} ไฟล์)`),h("ok",`ดึงงานจาก Apps Script สำเร็จ: "${G.jobs[0].title}"`)}catch(G){const Se=G instanceof Error?G.message:String(G);w("error",Se),h("err",`ดึงงานจาก Apps Script ไม่สำเร็จ: ${Se}`)}finally{Re(!1)}}async function gt(E,G){try{await navigator.clipboard.writeText(G),h("ok",`คัดลอก${E}แล้ว`)}catch{h("err",`คัดลอก${E}ไม่สำเร็จ`)}}function y(E){T({...c,mode:E}),h("ok",E==="teaser_15s"?"สลับเป็น Teaser 15s (Text-to-Video ล้วน ไม่ล็อกภาพ)":"สลับเป็น Full Episode 90s (Auto Last-Frame Chaining • First Frame ONLY)")}function H(E,G){const Se=c.shots.map((Ce,ut)=>ut===E?{...Ce,...G}:Ce);T({...c,shots:Se})}function oe(){const E=c.shots.length+1,G={id:`shot_${Date.now().toString(36)}_${E}`,order:E,camera:`Shot ${E}`,prompt:"",negativePrompt:"",durationSec:5,imageRef:"",audioCue:""};T({...c,shots:[...c.shots,G]}),Ee(Se=>({...Se,[G.id]:!0})),h("ok",`เพิ่ม Shot ${E} แล้ว`)}function Ie(E){if(c.shots.length<=1){h("err","ต้องมีอย่างน้อย 1 ช็อต");return}const G=c.shots.filter((Se,Ce)=>Ce!==E).map((Se,Ce)=>({...Se,order:Ce+1}));T({...c,shots:G}),h("ok",`ลบ Shot ${E+1} แล้ว`)}function st(E,G){const Se=E+G;if(Se<0||Se>=c.shots.length)return;const Ce=[...c.shots],ut=Ce[E];Ce[E]=Ce[Se],Ce[Se]=ut,T({...c,shots:Ce.map((Me,kt)=>({...Me,order:kt+1}))})}async function xt(E,G){if(G)try{const Se=await Ir(G,"9:16");H(E,{imageRef:Se.dataUrl}),h("ok",`แนบภาพเปิด Shot ${E+1} แล้ว (${Se.width}×${Se.height})`)}catch(Se){h("err",Se instanceof Error?Se.message:"แนบภาพไม่สำเร็จ")}}function rt(E,G){T({...c,episodeMeta:{...c.episodeMeta||{},[E]:G}})}return i.jsxs("div",{className:"space-y-4",children:[i.jsxs("section",{className:"nexus-card relative overflow-hidden p-4",children:[i.jsx(ri,{}),i.jsxs("div",{className:"relative z-10 space-y-3",children:[i.jsxs("div",{className:"flex flex-wrap items-start justify-between gap-2",children:[i.jsxs("div",{className:"min-w-0",children:[i.jsxs("div",{className:"flex items-center gap-1.5 text-[11px] font-semibold text-[#8AD8E8]",children:[i.jsx(Iu,{className:"h-3.5 w-3.5 shrink-0"}),i.jsx("span",{children:"แท็บ 1 • รับงาน (Import Job & Canon)"})]}),i.jsx("h2",{className:"mt-0.5 truncate text-base font-bold text-slate-50",children:c.title}),i.jsxs("p",{className:"text-[11px] text-slate-400",children:["แหล่งข้อมูล: ",i.jsx("span",{className:"font-mono text-slate-300",children:c.sourceName})," • ",c.shots.length," ช็อต • รวม ",He,"s"]})]}),p==="ok"?i.jsxs("span",{className:"inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold text-emerald-200",children:[i.jsx(Gl,{className:"h-3 w-3 shrink-0"}),i.jsx("span",{children:"เชื่อม Apps Script แล้ว"})]}):p==="error"?i.jsxs("span",{className:"inline-flex shrink-0 items-center gap-1 rounded-full border border-rose-400/40 bg-rose-500/15 px-2.5 py-1 text-[10px] font-semibold text-rose-200",children:[i.jsx(Vr,{className:"h-3 w-3 shrink-0"}),i.jsx("span",{children:"ดึงจาก Bridge ไม่สำเร็จ"})]}):i.jsxs("span",{className:"inline-flex shrink-0 items-center gap-1 rounded-full border border-slate-600/60 bg-slate-800/70 px-2.5 py-1 text-[10px] font-medium text-slate-200",children:[i.jsx(is,{className:"h-3 w-3 shrink-0 text-[#E4C08E]"}),i.jsx("span",{children:"นำเข้าไฟล์ด้วยตนเอง"})]})]}),i.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[i.jsx("input",{ref:X,type:"file",accept:".json,application/json",className:"hidden",onChange:E=>{var G;return se(((G=E.target.files)==null?void 0:G[0])||null)}}),i.jsxs("button",{type:"button",onClick:()=>{var E;return(E=X.current)==null?void 0:E.click()},className:"btn-nexus-ice flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs",children:[i.jsx(is,{className:"h-4 w-4 shrink-0"}),i.jsx("span",{children:"อัปโหลด .json"})]}),i.jsxs("button",{type:"button",onClick:()=>O(E=>!E),className:"flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#8AD8E8]/35 bg-[#0A1324]/90 px-3 text-xs font-semibold text-[#DDF6FB] transition hover:border-[#8AD8E8]/70",children:[i.jsx(Iu,{className:"h-4 w-4 shrink-0 text-[#8AD8E8]"}),i.jsx("span",{children:$?"ซ่อนกล่องวาง JSON":"วาง Job JSON"})]})]}),i.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[i.jsxs("select",{"aria-label":"โหลดตอนเดิมในสตูดิโอ",className:"atelier-input min-h-[40px] flex-1",value:"",onChange:E=>{E.target.value&&tt(E.target.value)},children:[i.jsxs("option",{value:"",children:["โหลดตอนเดิม (",d.length," ตอน)..."]}),d.map(E=>i.jsxs("option",{value:E.id,children:[E.code," — ",E.titleTh||E.titleEn]},E.id))]}),i.jsxs("button",{type:"button",onClick:xe,className:"flex min-h-[40px] shrink-0 items-center gap-1 rounded-xl border border-[#E4C08E]/40 bg-[#E4C08E]/10 px-3 text-[11px] font-semibold text-[#F4D7AD] transition hover:bg-[#E4C08E]/20",children:[i.jsx(fn,{className:"h-3.5 w-3.5 shrink-0"}),i.jsx("span",{children:"ตัวอย่าง JSON"})]})]}),$&&i.jsxs("div",{className:"space-y-2 rounded-xl border border-[#8AD8E8]/25 bg-[#040810]/90 p-3",children:[i.jsx("textarea",{rows:6,value:P,onChange:E=>Z(E.target.value),placeholder:"วางไฟล์ JSON จาก Gemini (รองรับ shots[], prompt, negative_prompt, duration, image_ref, audio_cue, retention_hooks หรือไฟล์ Drive Bridge)",className:"atelier-input font-mono text-[11px]"}),i.jsxs("div",{className:"flex gap-2",children:[i.jsxs("button",{type:"button",onClick:()=>ye(P,"pasted_job.json"),disabled:!P.trim(),className:"btn-magic-gold flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl px-3 text-xs disabled:opacity-40",children:[i.jsx(Vx,{className:"h-4 w-4"}),i.jsx("span",{children:"นำเข้า Job JSON"})]}),i.jsx("button",{type:"button",onClick:()=>{Z(""),O(!1)},className:"flex min-h-[42px] items-center justify-center rounded-xl border border-slate-700 bg-slate-900/70 px-3 text-xs text-slate-300",children:i.jsx(ul,{className:"h-4 w-4"})})]})]}),i.jsxs("div",{className:"space-y-1.5 pt-1",children:[i.jsx("div",{className:"text-[11px] font-semibold text-slate-300",children:"โหมดการเรนเดอร์ (Core Lock)"}),i.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[i.jsxs("button",{type:"button",onClick:()=>y("teaser_15s"),className:`min-h-[48px] rounded-xl border px-2.5 py-2 text-left transition ${c.mode==="teaser_15s"?"border-[#8AD8E8] bg-[#8AD8E8]/15 text-[#DDF6FB] shadow-[0_0_16px_-6px_rgba(138,216,232,0.65)]":"border-slate-700/70 bg-slate-950/60 text-slate-300 hover:border-slate-500"}`,children:[i.jsx("div",{className:"text-xs font-bold",children:"Teaser 15s"}),i.jsx("div",{className:"text-[10px] leading-tight text-slate-400",children:"Text-to-Video ล้วน"})]}),i.jsxs("button",{type:"button",onClick:()=>y("full_90s"),className:`min-h-[48px] rounded-xl border px-2.5 py-2 text-left transition ${c.mode==="full_90s"?"border-[#E4C08E] bg-[#E4C08E]/15 text-[#F4D7AD] shadow-[0_0_16px_-6px_rgba(228,192,142,0.65)]":"border-slate-700/70 bg-slate-950/60 text-slate-300 hover:border-slate-500"}`,children:[i.jsx("div",{className:"text-xs font-bold",children:"Full Episode 90s"}),i.jsx("div",{className:"text-[10px] leading-tight text-slate-400",children:"Chaining • First Frame ONLY"})]})]})]}),i.jsxs("div",{className:"rounded-xl border border-slate-700/60 bg-[#050A14]/80",children:[i.jsxs("button",{type:"button",onClick:()=>ee(E=>!E),className:"flex min-h-[44px] w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-semibold text-slate-200",children:[i.jsxs("span",{className:"flex min-w-0 items-center gap-1.5",children:[i.jsx(Vu,{className:"h-3.5 w-3.5 shrink-0 text-[#8AD8E8]"}),i.jsx("span",{className:"truncate",children:"Apps Script Bridge (AniDirector_Neon_Bridge • เสริม)"})]}),ie?i.jsx(Ra,{className:"h-4 w-4 shrink-0"}):i.jsx(Oa,{className:"h-4 w-4 shrink-0"})]}),ie&&i.jsxs("div",{className:"space-y-2.5 border-t border-slate-800 px-3 pb-3 pt-2.5",children:[i.jsxs("p",{className:"text-[11px] leading-relaxed text-slate-400",children:["สถานะจริง: ",i.jsx("span",{className:"text-slate-200",children:S}),i.jsx("br",{}),"โฟลเดอร์ Drive: ",i.jsx("span",{className:"font-mono text-[#8AD8E8]",children:gh})]}),i.jsx("input",{type:"url",value:ue,onChange:E=>Ae(E.target.value),placeholder:"https://script.google.com/macros/s/.../exec",className:"atelier-input font-mono text-[11px]"}),i.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[i.jsx("button",{type:"button",onClick:_t,className:"flex min-h-[40px] items-center justify-center rounded-xl border border-slate-600/70 bg-slate-900/80 px-3 text-xs font-semibold text-slate-200",children:"บันทึก URL"}),i.jsxs("button",{type:"button",onClick:ht,disabled:we,className:"btn-nexus-ice flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs disabled:opacity-50",children:[we?i.jsx(ia,{className:"h-3.5 w-3.5 animate-spin"}):i.jsx(Il,{className:"h-3.5 w-3.5"}),i.jsx("span",{children:"ดึงงานจาก Bridge"})]})]}),Te.length>1&&i.jsxs("div",{className:"space-y-1",children:[i.jsx("div",{className:"text-[10px] font-semibold text-slate-400",children:"งานล่าสุดที่ดึงจาก Bridge:"}),i.jsx("div",{className:"flex flex-wrap gap-1.5",children:Te.map(E=>i.jsx("button",{type:"button",onClick:()=>{T(E),h("ok",`เลือกงาน "${E.title}"`)},className:"rounded-lg border border-[#8AD8E8]/30 bg-[#8AD8E8]/10 px-2 py-1 text-[10px] text-[#DDF6FB]",children:E.sourceName},E.id))})]}),i.jsxs("div",{className:"flex flex-wrap items-center gap-2 pt-1",children:[i.jsxs("button",{type:"button",onClick:()=>gt("โค้ด Apps Script",Pu),className:"inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#E4C08E]/35 bg-[#E4C08E]/10 px-2.5 text-[11px] font-semibold text-[#F4D7AD]",children:[i.jsx(rs,{className:"h-3 w-3"}),i.jsx("span",{children:"คัดลอกโค้ด Apps Script"})]}),i.jsx("button",{type:"button",onClick:()=>re(E=>!E),className:"text-[11px] text-slate-400 underline",children:ge?"ซ่อนโค้ด":"ดูโค้ด"})]}),ge&&i.jsx("pre",{className:"max-h-40 overflow-auto rounded-lg border border-slate-800 bg-black/70 p-2 font-mono text-[10px] leading-relaxed text-slate-300",children:Pu})]})]}),c.retentionHooks.length>0&&i.jsxs("div",{className:"space-y-1.5",children:[i.jsxs("div",{className:"text-[11px] font-semibold text-[#E4C08E]",children:["Retention Hooks (",c.retentionHooks.length,")"]}),i.jsx("div",{className:"flex flex-wrap gap-1.5",children:c.retentionHooks.map((E,G)=>i.jsx("span",{className:"rounded-lg border border-[#E4C08E]/25 bg-[#E4C08E]/10 px-2 py-1 text-[10px] text-[#F4D7AD]",children:E},`${G}_${E.slice(0,12)}`))})]}),i.jsxs("div",{className:"rounded-xl border border-slate-800 bg-[#050A14]/60",children:[i.jsxs("button",{type:"button",onClick:()=>W(E=>!E),className:"flex min-h-[40px] w-full items-center justify-between px-3 text-[11px] font-semibold text-slate-300",children:[i.jsx("span",{children:"ตั้งค่า Title / Global Prompt / Negative Prompt"}),q?i.jsx(Ra,{className:"h-4 w-4"}):i.jsx(Oa,{className:"h-4 w-4"})]}),q&&i.jsxs("div",{className:"space-y-2 border-t border-slate-800 px-3 pb-3 pt-2",children:[i.jsxs("div",{className:"grid grid-cols-3 gap-2",children:[i.jsxs("div",{className:"col-span-2",children:[i.jsx("label",{className:"mb-1 block text-[10px] text-slate-400",children:"ชื่องาน"}),i.jsx("input",{value:c.title,onChange:E=>T({...c,title:E.target.value}),className:"atelier-input"})]}),i.jsxs("div",{children:[i.jsx("label",{className:"mb-1 block text-[10px] text-slate-400",children:"รหัสตอน"}),i.jsx("input",{value:c.episodeCode,onChange:E=>T({...c,episodeCode:E.target.value}),className:"atelier-input font-mono"})]})]}),i.jsxs("div",{children:[i.jsx("label",{className:"mb-1 block text-[10px] text-slate-400",children:"Global Prompt (ต่อท้าย Style Header)"}),i.jsx("textarea",{rows:3,value:c.globalPrompt,onChange:E=>T({...c,globalPrompt:E.target.value}),placeholder:"รายละเอียดฉากรวมหรือคาแรกเตอร์ที่ต้องการล็อกทั้งตอน",className:"atelier-input"})]}),i.jsxs("div",{children:[i.jsx("label",{className:"mb-1 block text-[10px] text-slate-400",children:"Global Negative Prompt"}),i.jsx("input",{value:c.negativePrompt,onChange:E=>T({...c,negativePrompt:E.target.value}),placeholder:"เช่น blurry, watermark, extra limbs",className:"atelier-input"})]})]})]})]})]}),k.canonRules?i.jsxs("section",{className:"nexus-card overflow-hidden p-3.5",children:[i.jsxs("button",{type:"button",onClick:()=>de(E=>!E),className:"flex w-full items-center justify-between gap-2 text-left",children:[i.jsxs("div",{className:"min-w-0",children:[i.jsxs("div",{className:"flex items-center gap-1.5 text-xs font-bold text-slate-100",children:[I>0?i.jsx(z_,{className:"h-4 w-4 shrink-0 text-rose-400"}):i.jsx(ch,{className:"h-4 w-4 shrink-0 text-emerald-400"}),i.jsx("span",{children:"ตรวจกฎ Guardian Cats Canon 9 ข้อ"}),i.jsxs("span",{className:`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${I>0?"bg-rose-500/20 text-rose-200":x===9?"bg-emerald-500/20 text-emerald-200":"bg-amber-500/20 text-amber-200"}`,children:[x,"/9"]})]}),i.jsxs("div",{className:"mt-1.5 flex flex-wrap gap-1",children:[i.jsxs("span",{className:`rounded-md px-1.5 py-0.5 text-[10px] ${(le==null?void 0:le.status)==="fail"?"bg-rose-500/20 text-rose-200":"bg-emerald-500/15 text-emerald-200"}`,children:["#9 บอสไม่สลายซ้ำ: ",(le==null?void 0:le.status)==="fail"?"เตือน!":"ผ่าน"]}),i.jsxs("span",{className:`rounded-md px-1.5 py-0.5 text-[10px] ${(J==null?void 0:J.status)==="fail"?"bg-rose-500/20 text-rose-200":"bg-emerald-500/15 text-emerald-200"}`,children:["Cat Realism: ",(J==null?void 0:J.status)==="fail"?"เตือน!":"ผ่าน"]}),i.jsxs("span",{className:`rounded-md px-1.5 py-0.5 text-[10px] ${(he==null?void 0:he.status)==="pass"?"bg-emerald-500/15 text-emerald-200":"bg-amber-500/15 text-amber-200"}`,children:["Aura+Gimmick: ",(he==null?void 0:he.status)==="pass"?"ครบ":"แนะนำเพิ่ม"]})]})]}),Y?i.jsx(Ra,{className:"h-4 w-4 shrink-0 text-slate-400"}):i.jsx(Oa,{className:"h-4 w-4 shrink-0 text-slate-400"})]}),Y&&i.jsx("div",{className:"mt-3 space-y-1.5 border-t border-slate-800 pt-3",children:Ze.map((E,G)=>i.jsxs("div",{className:`rounded-xl border px-3 py-2 text-[11px] ${E.status==="pass"?"border-emerald-500/25 bg-emerald-500/10 text-emerald-100":E.status==="fail"?"border-rose-500/40 bg-rose-500/15 text-rose-100":"border-amber-500/30 bg-amber-500/10 text-amber-100"}`,children:[i.jsxs("div",{className:"flex items-center gap-1.5 font-semibold",children:[E.status==="pass"?i.jsx(Gl,{className:"h-3.5 w-3.5 shrink-0 text-emerald-300"}):E.status==="fail"?i.jsx(z_,{className:"h-3.5 w-3.5 shrink-0 text-rose-300"}):i.jsx(Vr,{className:"h-3.5 w-3.5 shrink-0 text-amber-300"}),i.jsxs("span",{children:[G+1,". ",E.label]})]}),i.jsx("p",{className:"mt-0.5 pl-5 text-[10px] opacity-90",children:E.detail})]},E.id))})]}):i.jsxs("section",{className:"nexus-card border-[#8AD8E8]/25 bg-[#081322]/85 p-3.5 text-[11px] text-[#DDF6FB]",children:[i.jsxs("div",{className:"flex items-center gap-2 font-semibold text-[#8AD8E8]",children:[i.jsx(fn,{className:"h-4 w-4 shrink-0"}),i.jsx("span",{children:"โหมด AI Short Drama • Realistic"})]}),i.jsx("p",{className:"mt-1 text-slate-300",children:"ปลดล็อกกฎแมว/อนิเมะ 9 ข้อ และตัวกันซ้ำ 7 มิติแล้ว — ยังคงใช้โครงสร้างช็อต, Auto Last-Frame Chaining, Cloud GPU และ Colab Upscale ได้ครบทั้งหมด"})]}),k.nonRepetition&&i.jsxs("section",{className:"nexus-card overflow-hidden p-3.5",children:[i.jsxs("button",{type:"button",onClick:()=>Oe(E=>!E),className:"flex w-full items-center justify-between gap-2 text-left",children:[i.jsxs("div",{className:"min-w-0",children:[i.jsxs("div",{className:"flex flex-wrap items-center gap-1.5 text-xs font-bold text-slate-100",children:[i.jsx("span",{children:"กันซ้ำ 7 มิติ"}),i.jsx("span",{className:`rounded-full px-2 py-0.5 text-[10px] font-semibold ${te.conflicts.length>0?"bg-amber-500/20 text-amber-200":"bg-emerald-500/20 text-emerald-200"}`,children:te.conflicts.length>0?`พบจุดคล้าย ${te.conflicts.length} จุด`:"ไม่ซ้ำทั้ง 7 มิติ"})]}),i.jsxs("p",{className:"mt-0.5 truncate text-[10px] text-slate-400",children:["เทียบประวัติ: ",te.historyCodes.length>0?te.historyCodes.join(", "):"EP.01–EP.06, XMAS"]})]}),ne?i.jsx(Ra,{className:"h-4 w-4 shrink-0 text-slate-400"}):i.jsx(Oa,{className:"h-4 w-4 shrink-0 text-slate-400"})]}),ne&&i.jsxs("div",{className:"mt-3 space-y-3 border-t border-slate-800 pt-3",children:[te.conflicts.length>0&&i.jsx("div",{className:"space-y-1.5",children:te.conflicts.map((E,G)=>i.jsxs("div",{className:"rounded-lg border border-amber-400/30 bg-amber-500/10 px-2.5 py-1.5 text-[11px] text-amber-100",children:[i.jsx("span",{className:"font-semibold",children:E.dimension})," ซ้ำกับ"," ",i.jsx("span",{className:"font-mono text-amber-300",children:E.existingCode}),": ",E.overlap]},`${E.dimension}_${E.existingCode}_${G}`))}),i.jsx("div",{className:"grid gap-2 sm:grid-cols-2",children:Xb.map(E=>{const G=String((c.episodeMeta||{})[E.key]||"");return i.jsxs("div",{children:[i.jsx("label",{className:"mb-1 block text-[10px] font-medium text-slate-400",children:E.label}),i.jsx("input",{value:G,onChange:Se=>rt(E.key,Se.target.value),placeholder:E.placeholder,className:"atelier-input text-[11px]"})]},String(E.key))})}),i.jsx("button",{type:"button",onClick:()=>fe(E=>!E),className:"text-[11px] font-semibold text-[#8AD8E8] underline",children:Q?"ซ่อนประวัติตอนเดิม":`ดูประวัติตอนเดิม (${d.length} ตอน)`}),Q&&i.jsx("div",{className:"space-y-1.5",children:d.map(E=>i.jsxs("div",{className:"rounded-lg border border-slate-800 bg-black/40 p-2 text-[10px] text-slate-300",children:[i.jsxs("div",{className:"font-bold text-[#E4C08E]",children:[E.code," • ",E.titleTh||E.titleEn]}),i.jsxs("div",{className:"mt-0.5 text-slate-400",children:["ฉาก: ",E.settingAndWeather||"-"," | ออร่า: ",E.signatureAura||"-"," | บอส:"," ",E.threatAndSymbolism||"-"]})]},E.id))})]})]}),i.jsxs("section",{className:"nexus-card space-y-2.5 p-3.5",children:[i.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[i.jsxs("div",{children:[i.jsx("div",{className:"text-xs font-bold text-[#F4D7AD]",children:"Multi-Part Character Anchor Lock"}),i.jsx("p",{className:"text-[10px] text-slate-400",children:"ท่อนต้น-กลางคง First Frame ONLY • ท่อนสุดท้ายแนบ Last Frame เสริมได้เพื่อล็อกหน้าตัวละคร"})]}),c.characterAnchorImage&&i.jsx("span",{className:"rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-200",children:"แนบภาพอ้างอิงแล้ว"})]}),i.jsx("textarea",{rows:2,value:c.characterAnchorLock||"",onChange:E=>T({...c,characterAnchorLock:E.target.value}),placeholder:"ระบุรายละเอียดหน้าตา/สีขน/เสื้อผ้าตัวละครที่ต้องล็อกตรงกันทุกท่อน (เช่น แมวส้มลายสลิดอ้วน ตาสีอำพัน ไม่มีเสื้อผ้า)",className:"atelier-input text-xs leading-snug"}),i.jsxs("div",{className:"flex items-center gap-2.5",children:[c.characterAnchorImage?i.jsx("img",{src:c.characterAnchorImage,alt:"Character Anchor",className:"h-14 w-10 shrink-0 rounded-lg border border-[#E4C08E]/40 object-cover"}):i.jsx("div",{className:"flex h-14 w-10 shrink-0 items-center justify-center rounded-lg border border-dashed border-slate-600 bg-black/40 text-[9px] text-slate-500",children:"REF"}),i.jsxs("div",{className:"flex flex-wrap gap-1.5",children:[i.jsxs("label",{className:"nexus-btn-fx inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-xl border border-[#E4C08E]/40 bg-[#E4C08E]/10 px-3 text-[11px] font-semibold text-[#F4D7AD]",children:[i.jsx(ai,{className:"h-3.5 w-3.5"}),i.jsx("span",{children:c.characterAnchorImage?"เปลี่ยนภาพหน้าตัวละคร":"แนบภาพหน้าตัวละคร (Ref)"}),i.jsx("input",{type:"file",accept:"image/*",className:"hidden",onChange:async E=>{var Se;const G=(Se=E.target.files)==null?void 0:Se[0];if(G)try{const Ce=await Ir(G,"9:16");T({...c,characterAnchorImage:Ce.dataUrl}),h("ok",`แนบภาพ Character Anchor Lock แล้ว (${Ce.width}×${Ce.height})`)}catch(Ce){h("err",Ce instanceof Error?Ce.message:"แนบภาพไม่สำเร็จ")}}})]}),c.characterAnchorImage&&i.jsxs("button",{type:"button",onClick:()=>{T({...c,characterAnchorImage:""}),h("ok","ล้างภาพ Character Anchor แล้ว")},className:"inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-slate-700 px-2.5 text-[10px] text-slate-300",children:[i.jsx(ul,{className:"h-3 w-3"}),i.jsx("span",{children:"ล้างภาพ"})]})]})]})]}),i.jsxs("section",{className:"space-y-2.5",children:[i.jsxs("div",{className:"flex items-center justify-between px-0.5",children:[i.jsxs("div",{children:[i.jsxs("h3",{className:"text-sm font-bold text-slate-100",children:["รายการช็อต (",c.shots.length," ช็อต)"]}),i.jsxs("p",{className:"text-[10px] text-slate-400",children:["ความยาวรวม ",He,"s •"," ",c.mode==="teaser_15s"?"Teaser 15s (Text-to-Video ล้วน)":"ต้น-กลาง: First Frame ONLY • ช็อตสุดท้ายล็อก Last Frame ได้"]})]}),i.jsxs("button",{type:"button",onClick:oe,className:"nexus-btn-fx flex min-h-[38px] items-center gap-1 rounded-xl border border-[#8AD8E8]/40 bg-[#8AD8E8]/10 px-3 text-xs font-semibold text-[#DDF6FB]",children:[i.jsx(Wu,{className:"h-3.5 w-3.5"}),i.jsx("span",{children:"เพิ่มช็อต"})]})]}),c.shots.map((E,G)=>{const Se=bh(c,G),Ce=Se+E.durationSec,ut=!!Ye[E.id],Me=c.mode==="teaser_15s",kt=G===c.shots.length-1;return i.jsxs("div",{className:"nexus-card space-y-2.5 p-3.5",children:[i.jsxs("div",{className:"flex items-center justify-between gap-2",children:[i.jsxs("div",{className:"flex items-center gap-2",children:[i.jsx("span",{className:"inline-flex h-6 min-w-[24px] shrink-0 items-center justify-center rounded-full bg-[#8AD8E8]/20 px-1.5 font-mono text-[11px] font-bold text-[#8AD8E8]",children:G+1}),i.jsxs("span",{className:"shrink-0 font-mono text-[11px] text-[#E4C08E]",children:[Z_(Se),"–",Z_(Ce)]}),kt&&!Me&&i.jsx("span",{className:"rounded-md bg-[#E4C08E]/15 px-1.5 py-0.5 text-[9px] font-bold text-[#F4D7AD]",children:"ท่อนสุดท้าย"})]}),i.jsxs("div",{className:"flex shrink-0 items-center gap-1",children:[i.jsx("button",{type:"button","aria-label":"เลื่อนช็อตขึ้น",onClick:()=>st(G,-1),disabled:G===0,className:"rounded-lg border border-slate-700/70 p-1.5 text-slate-300 disabled:opacity-30",children:i.jsx(Ix,{className:"h-3 w-3"})}),i.jsx("button",{type:"button","aria-label":"เลื่อนช็อตลง",onClick:()=>st(G,1),disabled:kt,className:"rounded-lg border border-slate-700/70 p-1.5 text-slate-300 disabled:opacity-30",children:i.jsx(Bx,{className:"h-3 w-3"})}),i.jsx("button",{type:"button","aria-label":"ลบช็อต",onClick:()=>Ie(G),className:"rounded-lg border border-rose-500/30 bg-rose-500/10 p-1.5 text-rose-300",children:i.jsx(li,{className:"h-3 w-3"})})]})]}),i.jsxs("div",{children:[i.jsx("label",{className:"mb-1 block text-[10px] font-medium text-slate-400",children:"ชื่อช็อต / มุมกล้อง"}),i.jsx("textarea",{rows:2,value:E.camera,onChange:at=>H(G,{camera:at.target.value}),placeholder:"ชื่อช็อต / มุมกล้อง (พับบรรทัดอัตโนมัติไม่ตัดขอบ)",className:"atelier-input w-full resize-y break-words text-xs font-semibold leading-snug text-slate-100"})]}),i.jsx("textarea",{rows:3,value:E.prompt,onChange:at=>H(G,{prompt:at.target.value}),placeholder:`บรรยายภาพและการเคลื่อนไหวของ Shot ${G+1}...`,className:"atelier-input text-xs leading-relaxed"}),i.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[i.jsxs("label",{className:"inline-flex items-center gap-1.5 rounded-lg border border-slate-700/70 bg-black/40 px-2.5 py-1 text-[11px] text-slate-300",children:[i.jsx("span",{children:"ความยาว"}),i.jsx("input",{type:"number",min:1,max:20,value:E.durationSec,onChange:at=>H(G,{durationSec:Math.max(1,Math.min(20,Math.round(Number(at.target.value)||5)))}),className:"w-10 bg-transparent text-center font-mono text-xs font-bold text-[#8AD8E8] outline-none"}),i.jsx("span",{children:"วิ"})]}),i.jsxs("button",{type:"button",onClick:()=>Ee(at=>({...at,[E.id]:!at[E.id]})),className:"inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-slate-200",children:[i.jsx("span",{children:ut?"ซ่อนเสียง/Negative":"เสียง & Negative Prompt"}),ut?i.jsx(Ra,{className:"h-3.5 w-3.5"}):i.jsx(Oa,{className:"h-3.5 w-3.5"})]})]}),Me?i.jsx("div",{className:"rounded-lg border border-slate-800 bg-black/35 px-2.5 py-1.5 text-[10px] text-slate-400",children:"โหมด Teaser 15s ใช้ Text-to-Video ล้วน (ไม่ล็อกภาพเปิด)"}):G===0?i.jsxs("div",{className:"flex items-center gap-2.5 rounded-xl border border-[#E4C08E]/25 bg-[#E4C08E]/5 p-2",children:[E.imageRef?i.jsx("img",{src:E.imageRef,alt:`Shot ${G+1} First Frame`,className:"h-16 w-11 shrink-0 rounded-lg border border-[#E4C08E]/40 object-cover"}):i.jsx("div",{className:"flex h-16 w-11 shrink-0 items-center justify-center rounded-lg border border-dashed border-slate-600 bg-black/40 text-[9px] text-slate-500",children:"9:16"}),i.jsxs("div",{className:"min-w-0 flex-1 space-y-1",children:[i.jsx("div",{className:"text-[10px] font-semibold text-[#F4D7AD]",children:"First Frame ONLY • ไม่ล็อก Last Frame"}),i.jsxs("div",{className:"flex flex-wrap gap-1.5",children:[i.jsxs("label",{className:"nexus-btn-fx inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-[#8AD8E8]/40 bg-[#8AD8E8]/10 px-2.5 text-[11px] font-semibold text-[#DDF6FB]",children:[i.jsx(ai,{className:"h-3.5 w-3.5"}),i.jsx("span",{children:E.imageRef?"เปลี่ยนภาพเปิด":"แนบภาพเปิด 9:16"}),i.jsx("input",{type:"file",accept:"image/*",className:"hidden",onChange:at=>{var V;return xt(G,((V=at.target.files)==null?void 0:V[0])||null)}})]}),E.imageRef&&i.jsxs("button",{type:"button",onClick:()=>H(G,{imageRef:""}),className:"inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-700 px-2 text-[10px] text-slate-300",children:[i.jsx(ul,{className:"h-3 w-3"}),i.jsx("span",{children:"ล้างภาพ"})]})]})]})]}):i.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#8AD8E8]/25 bg-[#8AD8E8]/5 px-2.5 py-1.5 text-[10px] text-[#DDF6FB]",children:[i.jsxs("span",{children:["Auto Last-Frame Chaining จากเฟรมท้ายของ Shot ",G,kt?"":" • ไม่ล็อก Last Frame"]}),i.jsxs("label",{className:"cursor-pointer font-semibold text-[#8AD8E8] underline",children:[E.imageRef?"เปลี่ยนภาพทับ":"แนบภาพทับ",i.jsx("input",{type:"file",accept:"image/*",className:"hidden",onChange:at=>{var V;return xt(G,((V=at.target.files)==null?void 0:V[0])||null)}})]})]}),!Me&&kt&&i.jsxs("div",{className:"flex items-center gap-2.5 rounded-xl border border-[#8AD8E8]/35 bg-[#071625]/70 p-2.5",children:[E.lastFrameRef?i.jsx("img",{src:E.lastFrameRef,alt:"Final Last Frame Anchor",className:"h-16 w-11 shrink-0 rounded-lg border border-[#8AD8E8]/50 object-cover"}):i.jsx("div",{className:"flex h-16 w-11 shrink-0 items-center justify-center rounded-lg border border-dashed border-[#8AD8E8]/40 bg-black/40 text-[8px] text-slate-400",children:"LAST"}),i.jsxs("div",{className:"min-w-0 flex-1 space-y-1",children:[i.jsx("div",{className:"text-[10px] font-bold text-[#DDF6FB]",children:"แนบ Last Frame (ล็อกหน้าตัวละครท่อนสุดท้าย • เสริม)"}),i.jsx("div",{className:"text-[9.5px] text-slate-400",children:"ใช้เฉพาะช็อตสุดท้ายเพื่อส่งเข้า modal_worker.py และ Kling 4.5 Fallback"}),i.jsxs("div",{className:"flex flex-wrap gap-1.5",children:[i.jsxs("label",{className:"nexus-btn-fx inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-[#E4C08E]/40 bg-[#E4C08E]/12 px-2.5 text-[10.5px] font-semibold text-[#F4D7AD]",children:[i.jsx(ai,{className:"h-3.5 w-3.5"}),i.jsx("span",{children:E.lastFrameRef?"เปลี่ยน Last Frame":"แนบ Last Frame"}),i.jsx("input",{type:"file",accept:"image/*",className:"hidden",onChange:async at=>{var be;const V=(be=at.target.files)==null?void 0:be[0];if(V)try{const K=await Ir(V,"9:16");H(G,{lastFrameRef:K.dataUrl}),h("ok",`แนบ Last Frame ท่อนสุดท้ายแล้ว (${K.width}×${K.height})`)}catch(K){h("err",K instanceof Error?K.message:"แนบภาพไม่สำเร็จ")}}})]}),E.lastFrameRef&&i.jsxs("button",{type:"button",onClick:()=>{H(G,{lastFrameRef:""}),h("ok","ล้าง Last Frame ท่อนสุดท้ายแล้ว")},className:"inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-700 px-2 text-[10px] text-slate-300",children:[i.jsx(ul,{className:"h-3 w-3"}),i.jsx("span",{children:"ล้างภาพ"})]})]})]})]}),ut&&i.jsxs("div",{className:"space-y-2 border-t border-slate-800 pt-2",children:[i.jsxs("div",{children:[i.jsx("label",{className:"mb-1 block text-[10px] text-slate-400",children:"Audio Cue (Foley / BGM / Strategic Silence)"}),i.jsx("input",{value:E.audioCue,onChange:at=>H(G,{audioCue:at.target.value}),placeholder:"เช่น Rain ambience + silence 0:02 + heavy brass hit",className:"atelier-input text-[11px]"})]}),i.jsxs("div",{children:[i.jsx("label",{className:"mb-1 block text-[10px] text-slate-400",children:"Negative Prompt (เฉพาะช็อตนี้)"}),i.jsx("input",{value:E.negativePrompt,onChange:at=>H(G,{negativePrompt:at.target.value}),placeholder:"เช่น shatter, disintegrate, destroy, text",className:"atelier-input text-[11px]"})]})]})]},E.id)})]}),i.jsxs("button",{type:"button",onClick:g,className:"btn-nexus-ice flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl px-4 text-sm",children:[i.jsx("span",{children:"ไปแท็บ 2: เรนเดอร์บน Cloud GPU"}),i.jsx(Gx,{className:"h-4 w-4"})]})]})},zr={rootFolderId:"17p0iACgMRK9PRLgBTbGZBdIGZUrNFRbk",inputFolderId:"1_IGCRS6n8so_-oK3muxnDIWoE5No9AGi",outputFolderId:"1agVOKi9TAYvs7GxnGFpTawOihczRdKeJ",colabV2FileId:"1b6BV-g1FHoiBzRp1Tr5dUubWZldNb0yA"},Br={rootFolderUrl:`https://drive.google.com/drive/folders/${zr.rootFolderId}`,input480pUrl:`https://drive.google.com/drive/folders/${zr.inputFolderId}`,output1080pUrl:`https://drive.google.com/drive/folders/${zr.outputFolderId}`,colabV2Url:`https://colab.research.google.com/drive/${zr.colabV2FileId}`},Kb=250*1024*1024;function Qb(r="realesr-animevideov3",c=1080){const d=r==="realesr-general-x4v3"?"realesr-general-x4v3":"realesr-animevideov3",u=Math.max(720,Math.min(2160,Math.round(Number(c)||1080))),m="Upscale480p to 1080p",p={nbformat:4,nbformat_minor:0,metadata:{colab:{provenance:[],gpuType:"T4"},kernelspec:{name:"python3",display_name:"Python 3"},language_info:{name:"python"},accelerator:"GPU"},cells:[{cell_type:"markdown",metadata:{},source:[`# Real-ESRGAN Auto-Worker สำหรับ AniDirector Studio (480p → 1080p)
`,`
`,`1. กด **รันไทม์ → เปลี่ยนประเภทรันไทม์ → T4 GPU**
`,`2. กด **เรียกใช้ทุกเซลล์** แล้วอนุญาตสิทธิ์ Google Drive
`,`3. โน้ตบุ๊กจะเฝ้าโฟลเดอร์ **${m}/480p/** อัตโนมัติ และบันทึกคลิป 1080p ลง **${m}/1080p/**
`]},{cell_type:"code",execution_count:null,metadata:{},outputs:[],source:[`import os
`,`import urllib.request
`,`import torch
`,`from google.colab import drive
`,`
`,`if not torch.cuda.is_available():
`,`    raise RuntimeError("กรุณาเปิด T4 GPU ก่อน: รันไทม์ -> เปลี่ยนประเภทรันไทม์ -> T4 GPU")
`,`print("GPU:", torch.cuda.get_device_name(0))
`,`
`,`drive.mount('/content/drive')
`,`os.makedirs('/content/weights', exist_ok=True)
`,`MODELS = {
`,`    'realesr-animevideov3': (
`,`        'https://github.com/xinntao/Real-ESRGAN/releases/download/v0.2.5.0/realesr-animevideov3.pth',
`,`        '/content/weights/realesr-animevideov3.pth',
`,`    ),
`,`    'realesr-general-x4v3': (
`,`        'https://github.com/xinntao/Real-ESRGAN/releases/download/v0.2.5.0/realesr-general-x4v3.pth',
`,`        '/content/weights/realesr-general-x4v3.pth',
`,`    ),
`,`}
`,`for name, (url, dst) in MODELS.items():
`,`    if not os.path.exists(dst):
`,`        print(f"Downloading {name}...")
`,`        urllib.request.urlretrieve(url, dst)
`,`print("Weights ready.")
`]},{cell_type:"code",execution_count:null,metadata:{},outputs:[],source:[`import datetime
`,`import json
`,`import shutil
`,`import subprocess
`,`import time
`,`from pathlib import Path
`,`
`,`import cv2
`,`import torch
`,`from torch import nn
`,`from torch.nn import functional as F
`,`from tqdm.auto import tqdm
`,`
`,`BASE_DIR = Path('/content/drive/MyDrive/${m}')
`,`INPUT_DIR = BASE_DIR / '480p'
`,`OUTPUT_DIR = BASE_DIR / '1080p'
`,`STATUS_FILE = BASE_DIR / '.anidirector_status.json'
`,`DEFAULT_MODEL = '${d}'  # @param ["realesr-animevideov3", "realesr-general-x4v3"]
`,`DEFAULT_TARGET_SHORT_SIDE = ${u}  # @param {type:"integer"}
`,`SKIP_EXISTING = True  # @param {type:"boolean"}
`,`WATCH_MODE = True  # @param {type:"boolean"}
`,`POLL_INTERVAL_SEC = 15  # @param {type:"integer"}
`,`
`,`OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
`,`INPUT_DIR.mkdir(parents=True, exist_ok=True)
`,`
`,`class SRVGGNetCompact(nn.Module):
`,`    def __init__(self, num_in_ch=3, num_out_ch=3, num_feat=64, num_conv=16, upscale=4):
`,`        super().__init__()
`,`        self.upscale = upscale
`,`        self.body = nn.ModuleList()
`,`        self.body.append(nn.Conv2d(num_in_ch, num_feat, 3, 1, 1))
`,`        self.body.append(nn.PReLU(num_parameters=num_feat))
`,`        for _ in range(num_conv):
`,`            self.body.append(nn.Conv2d(num_feat, num_feat, 3, 1, 1))
`,`            self.body.append(nn.PReLU(num_parameters=num_feat))
`,`        self.body.append(nn.Conv2d(num_feat, num_out_ch * upscale * upscale, 3, 1, 1))
`,`        self.upsampler = nn.PixelShuffle(upscale)
`,`
`,`    def forward(self, x):
`,`        out = x
`,`        for layer in self.body:
`,`            out = layer(out)
`,`        out = self.upsampler(out)
`,`        base = F.interpolate(x, scale_factor=self.upscale, mode='nearest')
`,`        return out + base
`,`
`,`device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
`,`loaded_models = {}
`,`
`,`def get_model(model_name):
`,`    if model_name not in ('realesr-animevideov3', 'realesr-general-x4v3'):
`,`        model_name = DEFAULT_MODEL
`,`    if model_name not in loaded_models:
`,`        num_conv = 16 if model_name == 'realesr-animevideov3' else 32
`,`        weight_path = f'/content/weights/{model_name}.pth'
`,`        m = SRVGGNetCompact(3, 3, 64, num_conv, 4).to(device)
`,`        ckpt = torch.load(weight_path, map_location=device, weights_only=False)
`,`        state_dict = ckpt.get('params_ema', ckpt.get('params', ckpt))
`,`        m.load_state_dict(state_dict, strict=True)
`,`        m.eval()
`,`        loaded_models[model_name] = m
`,`    return loaded_models[model_name], model_name
`,`
`,`def write_status(state, current_file="", percent=0, message=""):
`,`    payload = {
`,`        "state": state,
`,`        "currentFile": current_file,
`,`        "percent": percent,
`,`        "message": message,
`,`        "updatedAt": datetime.datetime.now(datetime.timezone.utc).isoformat(),
`,`    }
`,`    try:
`,`        tmp = BASE_DIR / '.anidirector_status.json.tmp'
`,`        tmp.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding='utf-8')
`,`        tmp.replace(STATUS_FILE)
`,`    except Exception:
`,`        pass
`,`
`,`def probe_video(path: Path):
`,`    cmd = ['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height,r_frame_rate', '-of', 'json', str(path)]
`,`    res = subprocess.run(cmd, capture_output=True, text=True)
`,`    if res.returncode != 0:
`,`        return None
`,`    streams = json.loads(res.stdout).get("streams", [])
`,`    if not streams:
`,`        return None
`,`    s = streams[0]
`,`    num, den = s.get('r_frame_rate', '24/1').split('/')
`,`    fps = float(num) / float(den) if float(den) != 0 else 24.0
`,`    return int(s['width']), int(s['height']), fps
`,`
`,`def upscale_video(src_path: Path):
`,`    info = probe_video(src_path)
`,`    if info is None:
`,`        return False
`,`    w, h, fps = info
`,`    out_path = OUTPUT_DIR / f"{src_path.stem}_1080p.mp4"
`,`    if SKIP_EXISTING and out_path.exists():
`,`        return False
`,`    model, active_model = get_model(DEFAULT_MODEL)
`,`    if w <= h:
`,`        out_w = DEFAULT_TARGET_SHORT_SIDE
`,`        out_h = int(round(h * (out_w / w) / 2)) * 2
`,`    else:
`,`        out_h = DEFAULT_TARGET_SHORT_SIDE
`,`        out_w = int(round(w * (out_h / h) / 2)) * 2
`,`    work_dir = Path("/content/work_tmp")
`,`    shutil.rmtree(work_dir, ignore_errors=True)
`,`    work_dir.mkdir(parents=True, exist_ok=True)
`,`    local_in = work_dir / "input.mp4"
`,`    local_out = work_dir / "output_1080p.mp4"
`,`    shutil.copy2(src_path, local_in)
`,`    cap = cv2.VideoCapture(str(local_in))
`,`    total_frames = max(0, int(cap.get(cv2.CAP_PROP_FRAME_COUNT)))
`,`    cmd = [
`,`        'ffmpeg', '-y', '-loglevel', 'error',
`,`        '-f', 'rawvideo', '-vcodec', 'rawvideo', '-pix_fmt', 'rgb24',
`,`        '-s', f'{out_w}x{out_h}', '-r', f'{fps:.6f}', '-i', '-',
`,`        '-i', str(local_in), '-map', '0:v:0', '-map', '1:a?',
`,`        '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p',
`,`        '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', str(local_out),
`,`    ]
`,`    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
`,`    idx = 0
`,`    write_status("processing", src_path.name, 0, active_model)
`,`    try:
`,`        pbar = tqdm(total=total_frames or None, desc=src_path.stem)
`,`        with torch.inference_mode(), torch.amp.autocast('cuda', enabled=(device.type == 'cuda')):
`,`            while True:
`,`                ret, bgr = cap.read()
`,`                if not ret:
`,`                    break
`,`                rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
`,`                inp = torch.from_numpy(rgb).to(device, non_blocking=True).permute(2, 0, 1).unsqueeze(0).float() / 255.0
`,`                sr = model(inp)
`,`                if sr.shape[-2] != out_h or sr.shape[-1] != out_w:
`,`                    sr = F.interpolate(sr, size=(out_h, out_w), mode='bicubic', align_corners=False)
`,`                arr = sr.squeeze(0).clamp_(0.0, 1.0).mul_(255.0).round_().byte().permute(1, 2, 0).cpu().numpy()
`,`                proc.stdin.write(arr.tobytes())
`,`                idx += 1
`,`                pbar.update(1)
`,`        pbar.close()
`,`    finally:
`,`        cap.release()
`,`        if proc.stdin:
`,`            proc.stdin.close()
`,`        rc = proc.wait()
`,`        if rc != 0:
`,`            raise RuntimeError(f"FFmpeg failed with code {rc}")
`,`    shutil.copy2(local_out, out_path)
`,`    shutil.rmtree(work_dir, ignore_errors=True)
`,`    write_status("idle", out_path.name, 100, "done")
`,`    print("Saved:", out_path)
`,`    return True
`,`
`,`valid_exts = {'.mp4', '.mov', '.mkv', '.avi', '.webm'}
`,`while True:
`,`    for item in sorted(p for p in INPUT_DIR.iterdir() if p.is_file() and p.suffix.lower() in valid_exts):
`,`        upscale_video(item)
`,`    if not WATCH_MODE:
`,`        break
`,`    time.sleep(POLL_INTERVAL_SEC)
`]}]};return JSON.stringify(p,null,2)}const Fu=[{id:"theatrical_anime",label:"Theatrical Anime",subtitle:"แสงทองโรงหนัง • เต็มจอ 9:16 ไร้ขอบดำ",config:{preset:"theatrical_anime",jLCut:!0,jLCutSec:.8,transition:"hard_cut",transitionSec:.3,speedRampFreeze:!1,colorGrade:"shinkai_golden",highlightRollOff:!0,softBloom:!0,fineFilmGrain:!0,anamorphicVignette:!0,strategicSilenceDrop:!1,strategicSilenceSec:1.5,enableFoleySfx:!0,foleyEngine:"mmaudio_v2",perShotFoley:!0,foleyPrompt:"",enableAceBgm:!0,bgmPrompt:"",dynamicAudioCurve:!0,autoDucking:!0,loudnorm14Lufs:!0,cinematicLetterbox:!1,endingMode:"poetic_overlay",overlayDurationSec:3,overlayPosition:"auto",overlayLineByLine:!0,includeEndCard:!1,endCardDurationSec:5,aiUpscale1080p:!0,upscaleModel:"realesr-animevideov3",autoSaveToDrive:!1,resolution:"1080p"}},{id:"high_impact_action",label:"High-Impact Action",subtitle:"แฟลชตัดไว • ฟรีซจุดปะทะ",config:{preset:"high_impact_action",jLCut:!0,jLCutSec:.5,transition:"white_flash",transitionSec:.25,speedRampFreeze:!0,colorGrade:"ufotable_high_contrast",highlightRollOff:!0,softBloom:!0,fineFilmGrain:!0,anamorphicVignette:!0,strategicSilenceDrop:!1,strategicSilenceSec:1,enableFoleySfx:!0,foleyEngine:"mmaudio_v2",perShotFoley:!0,foleyPrompt:"",enableAceBgm:!0,bgmPrompt:"",dynamicAudioCurve:!0,autoDucking:!0,loudnorm14Lufs:!0,cinematicLetterbox:!1,endingMode:"poetic_overlay",overlayDurationSec:3,overlayPosition:"auto",overlayLineByLine:!0,includeEndCard:!1,endCardDurationSec:4,aiUpscale1080p:!0,upscaleModel:"realesr-animevideov3",autoSaveToDrive:!1,resolution:"1080p"}},{id:"emotional_slow_burn",label:"Emotional Slow-Burn",subtitle:"ละมุนอารมณ์ • เฟดบทประพันธ์ซึ้ง",config:{preset:"emotional_slow_burn",jLCut:!0,jLCutSec:1.3,transition:"dip_to_black",transitionSec:.5,speedRampFreeze:!1,colorGrade:"ghibli_warm",highlightRollOff:!0,softBloom:!0,fineFilmGrain:!0,anamorphicVignette:!0,strategicSilenceDrop:!1,strategicSilenceSec:2,enableFoleySfx:!0,foleyEngine:"mmaudio_v2",perShotFoley:!0,foleyPrompt:"",enableAceBgm:!0,bgmPrompt:"",dynamicAudioCurve:!0,autoDucking:!0,loudnorm14Lufs:!0,cinematicLetterbox:!1,endingMode:"poetic_overlay",overlayDurationSec:3,overlayPosition:"auto",overlayLineByLine:!0,includeEndCard:!1,endCardDurationSec:6,aiUpscale1080p:!0,upscaleModel:"realesr-animevideov3",autoSaveToDrive:!1,resolution:"1080p"}},{id:"ai_short_drama",label:"AI Short Drama",subtitle:"ตัดคมเล่าเรื่อง • คอนทราสต์เข้ม",config:{preset:"ai_short_drama",jLCut:!0,jLCutSec:.9,transition:"hard_cut",transitionSec:.2,speedRampFreeze:!1,colorGrade:"apocalyptic_midnight",highlightRollOff:!0,softBloom:!1,fineFilmGrain:!0,anamorphicVignette:!0,strategicSilenceDrop:!1,strategicSilenceSec:1.2,enableFoleySfx:!0,foleyEngine:"mmaudio_v2",perShotFoley:!0,foleyPrompt:"",enableAceBgm:!0,bgmPrompt:"",dynamicAudioCurve:!0,autoDucking:!0,loudnorm14Lufs:!0,cinematicLetterbox:!1,endingMode:"poetic_overlay",overlayDurationSec:3,overlayPosition:"auto",overlayLineByLine:!0,includeEndCard:!1,endCardDurationSec:5,aiUpscale1080p:!0,upscaleModel:"realesr-general-x4v3",autoSaveToDrive:!1,resolution:"1080p"}}],Xu=[{id:"hard_cut",label:"Hard Cut",xfade:"concat"},{id:"white_flash",label:"White Flash",xfade:"fadewhite"},{id:"dip_to_black",label:"Dip to Black",xfade:"fadeblack"},{id:"cross_dissolve",label:"Cross Dissolve",xfade:"fade"},{id:"whip_zoom",label:"Whip Zoom",xfade:"zoomin"}],Zu=[{id:"shinkai_golden",label:"Shinkai Golden",desc:"ฟ้าคราม + แสงอาทิตย์ทอง",swatch:"linear-gradient(135deg, #2563EB 0%, #F59E0B 60%, #FDE68A 100%)",ffmpeg:"eq=contrast=1.08:saturation=1.28:brightness=0.02,colorbalance=rs=0.06:gs=0.02:bs=-0.05:rh=0.09:gh=0.03:bh=-0.06"},{id:"apocalyptic_midnight",label:"Apocalyptic Midnight",desc:"ราตรีน้ำเงินเข้มดราม่า",swatch:"linear-gradient(135deg, #090D1F 0%, #1E3A8A 55%, #38BDF8 100%)",ffmpeg:"eq=contrast=1.18:saturation=0.88:brightness=-0.04,colorbalance=rs=-0.07:gs=-0.02:bs=0.09:rm=-0.04:bm=0.07"},{id:"ghibli_warm",label:"Ghibli Warm",desc:"อุ่นนุ่มสบายตาแนวฟิล์ม",swatch:"linear-gradient(135deg, #78350F 0%, #D97706 55%, #FEF3C7 100%)",ffmpeg:"eq=contrast=1.02:saturation=1.12:brightness=0.03,colorbalance=rs=0.04:gs=0.03:bs=-0.03:rh=0.05:gh=0.03:bh=-0.02"},{id:"ufotable_high_contrast",label:"Ufotable High-Contrast",desc:"คอนทราสต์คม แสงเอฟเฟกต์จัด",swatch:"linear-gradient(135deg, #18181B 0%, #7C3AED 50%, #F43F5E 100%)",ffmpeg:"eq=contrast=1.24:saturation=1.22:brightness=-0.02,colorbalance=rs=0.02:gs=0.0:bs=0.04:rh=0.06:gh=0.02:bh=0.05"}];function ii(r){return r.trim().replace(/\/+$/,"").replace(/\/(health|generate|render-cut)(\/.*)?$/i,"")}function Jb(r,c,d){const u=Math.max(1,c),m=r.resolution==="1080p"?1080:720,p=r.resolution==="1080p"?1920:1280,S=Xu.find($=>$.id===r.transition)||Xu[0],T=Zu.find($=>$.id===r.colorGrade)||Zu[0],M=Array.from({length:u},($,O)=>`-i shot_${String(O+1).padStart(2,"0")}.mp4`).join(" "),w=[],h=[];if(r.speedRampFreeze&&w.push("setpts=0.94*PTS,tpad=stop_mode=clone:stop_duration=0.35"),w.push(T.ffmpeg),r.softBloom&&w.push("split[vb1][vb2];[vb2]gblur=sigma=8[vblur];[vb1][vblur]blend=all_mode=screen:all_opacity=0.10"),r.fineFilmGrain&&w.push("noise=alls=5:allf=t+u"),r.anamorphicVignette&&w.push("vignette=PI/4.8"),r.cinematicLetterbox){const $=Math.round(p*.085);w.push(`drawbox=x=0:y=0:w=iw:h=${$}:color=black:t=fill,drawbox=x=0:y=ih-${$}:w=iw:h=${$}:color=black:t=fill`)}const g=u>1?S.id==="hard_cut"?`[0:v][1:v]concat=n=${u}:v=1:a=1[vst][ast]`:`[0:v][1:v]xfade=transition=${S.xfade}:duration=${r.transitionSec.toFixed(2)}:offset=AUTO[vst];[0:a][1:a]acrossfade=d=${(r.jLCut?r.jLCutSec:r.transitionSec).toFixed(2)}:c1=tri:c2=tri[ast]`:`[0:v]scale=${m}:${p}:force_original_aspect_ratio=increase,crop=${m}:${p},fps=24[vst]`;r.autoDucking&&h.push("[bgm][vo_sc]sidechaincompress=threshold=0.06:ratio=3.5:attack=30:release=350"),r.strategicSilenceDrop&&h.push(`volume=enable='between(t,PEAK_START,PEAK_START+${r.strategicSilenceSec.toFixed(1)})':volume=0.008`),r.loudnorm14Lufs&&h.push("loudnorm=I=-14:TP=-1.0:LRA=11,afade=t=out:st=END-1.2:d=1.2");const k=r.aiUpscale1080p?` \\
  # + GPU Real-ESRGAN (${r.upscaleModel}) cover-crop -> 1080x1920 @ 24fps (0px black bars)`:"",X=r.enableFoleySfx||r.enableAceBgm?` \\
  # + Real Neural Audio: ${[r.enableFoleySfx?"HunyuanVideo-Foley-XL":"",r.enableAceBgm?"ACE-Step 1.5 Base (>=28 steps)":""].filter(Boolean).join(" + ")}`:"",P=(d==null?void 0:d.mode)||r.endingMode||(r.includeEndCard?"dedicated_end_card":"poetic_overlay"),Z=P==="poetic_overlay"?` \\
  # + Poetic Overlay (${((d==null?void 0:d.overlay_duration_sec)||r.overlayDurationSec||2.8).toFixed(1)}s over final moving frames, above Safe Zone 20%)`:P==="dedicated_end_card"?` \\
  # + Dedicated End Card 9:16 (${r.endCardDurationSec}s, real font raised 62%-72%, "${((d==null?void 0:d.verse)||"").replace(/\n/g," ").slice(0,40)}") concat`:"";return[`ffmpeg -y ${M}${r.autoDucking||r.enableAceBgm?" -stream_loop -1 -i bgm.flac":""} \\`,`  -filter_complex "${g}; \\`,`    [vst]${w.join(",")},format=yuv420p[vfinal]; \\`,`    [ast]${h.length?h.join(","):"anull"}[afinal]" \\`,`  -map "[vfinal]" -map "[afinal]" -r 24 -s ${m}x${p} \\`,"  -c:v libx264 -preset medium -crf 18 -c:a aac -ar 44100 -b:a 192k \\",`  -movflags +faststart master_directors_cut_${r.resolution}.mp4${k}${X}${Z}`].join(`
`)}async function zu(r){if(!r)return"";if(/^(data:|https?:)/i.test(r))return r;const c=await fetch(r);if(!c.ok)throw new Error(`อ่านไฟล์ไม่สำเร็จ (${c.status})`);const d=await c.blob();return new Promise((u,m)=>{const p=new FileReader;p.onload=()=>u(String(p.result||"")),p.onerror=()=>m(new Error("แปลงไฟล์เป็น Base64 ไม่สำเร็จ")),p.readAsDataURL(d)})}function Yr(r,c,d=!1,u=""){const m=ii(r),p=encodeURIComponent(c),S=new URLSearchParams;d&&S.set("download","1"),u.trim()&&S.set("token",u.trim());const T=S.toString();return`${m}/outputs/${p}${T?`?${T}`:""}`}function Xr(r,c,d=""){const u=String(c||"").trim();if(!u)return"";if(u.startsWith("data:"))return u;const m=/^https?:\/\//i.test(u)?u:`${r}${u.startsWith("/")?"":"/"}${u}`;if(d.trim()&&!/[?&]token=/.test(m)){const p=m.includes("?")?"&":"?";return`${m}${p}token=${encodeURIComponent(d.trim())}`}return m}async function Wb(r,c=""){const d=ii(r);if(!d||!/^https?:\/\//i.test(d))throw new Error("ยังไม่ได้ตั้งค่า Modal Endpoint URL");const u={};c.trim()&&(u.Authorization=`Bearer ${c.trim()}`);const m=await fetch(`${d}/outputs?_t=${Date.now()}`,{method:"GET",headers:u,cache:"no-store"}),p=await m.text();let S={};try{S=JSON.parse(p)}catch{throw new Error(`Modal /outputs ตอบกลับไม่ใช่ JSON (HTTP ${m.status}): ${p.slice(0,200)}`)}if(!m.ok||S.ok===!1)throw new Error(String(S.error||`Modal /outputs HTTP ${m.status}`));return{outputs:(Array.isArray(S.outputs)?S.outputs:[]).filter(w=>w&&typeof w.filename=="string"&&w.filename.trim()).map(w=>{const h=String(w.filename);return{filename:h,episodeCode:String(w.episode_code||w.episodeCode||""),preset:String(w.preset||""),resolution:String(w.resolution||"1080x1920"),fps:Number(w.fps||24),durationSec:Number(w.duration_sec||w.durationSec||0),sizeBytes:Number(w.size_bytes||w.sizeBytes||0),createdAt:String(w.created_at||w.createdAt||""),upscaleEngine:w.upscale_engine?String(w.upscale_engine):void 0,endCardFontUsed:w.end_card_font_used?String(w.end_card_font_used):void 0,appliedFx:Array.isArray(w.applied_fx)?w.applied_fx:void 0,streamUrl:w.stream_url?Xr(d,String(w.stream_url),c):Yr(d,h,!1,c),downloadUrl:w.download_url?Xr(d,String(w.download_url),c):Yr(d,h,!0,c)}}),volume:String(S.volume||"anidirector-outputs"),syncedAt:new Date().toISOString()}}async function e1(r,c,d){const u=ii(r);if(!u||!/^https?:\/\//i.test(u))throw new Error("ยังไม่ได้ตั้งค่า Modal Endpoint URL");const m={};c.trim()&&(m.Authorization=`Bearer ${c.trim()}`);const p=await fetch(`${u}/outputs/${encodeURIComponent(d)}`,{method:"DELETE",headers:m,cache:"no-store"}),S=await p.text();let T={};try{T=JSON.parse(S)}catch{throw new Error(`ลบไฟล์ไม่สำเร็จ (HTTP ${p.status}): ${S.slice(0,200)}`)}if(!p.ok||T.ok===!1)throw new Error(String(T.error||`DELETE /outputs HTTP ${p.status}`));return{ok:!0,deleted:String(T.deleted||d)}}async function t1(r,c,d,u){const m=ii(r);if(!m||!/^https?:\/\//i.test(m))throw new Error("กรุณาตั้งค่า Modal Endpoint URL (ขึ้นต้นด้วย https://) ก่อน");const p={"Content-Type":"application/json"};c.trim()&&(p.Authorization=`Bearer ${c.trim()}`),u==null||u("กำลังส่งคำสั่งและคลิปไปยัง Modal /render-cut...");const S=await fetch(`${m}/render-cut`,{method:"POST",headers:p,body:JSON.stringify({...d,async_mode:!0}),cache:"no-store"}),T=await S.text();let M={};try{M=JSON.parse(T)}catch{throw new Error(`Modal ตอบกลับไม่ใช่ JSON (HTTP ${S.status}): ${T.slice(0,300)}`)}if(!S.ok||M.ok===!1)throw new Error(String(M.error||`Modal /render-cut HTTP ${S.status}`));let w=M;if(M.status!=="done"&&M.call_id){const P=String(M.call_id),Z=Date.now(),$=Z+720*1e3;for(;Date.now()<$;){await new Promise(ee=>window.setTimeout(ee,2500));const O=Math.round((Date.now()-Z)/1e3);u==null||u(`กำลังตัดต่อ + Foley/BGM + AI Upscale 1080p + บันทึกลง Cloud Vault... (${O}s)`);const q=await fetch(`${m}/render-cut/${encodeURIComponent(P)}`,{method:"GET",headers:c.trim()?{Authorization:`Bearer ${c.trim()}`}:{},cache:"no-store"}),W=await q.text();let ie={};try{ie=JSON.parse(W)}catch{continue}if(!q.ok)throw new Error(`Modal poll HTTP ${q.status}: ${W.slice(0,300)}`);if(ie.status==="done"&&(ie.stream_url||ie.output_url||ie.video_url||ie.output_filename)){w=ie;break}if(ie.status==="error"||ie.ok===!1)throw new Error(String(ie.error||"Pro Director's Cut render error"))}}const h=w.output_filename?String(w.output_filename):void 0,g=w.stream_url||w.output_url||w.video_url||"",k=g?Xr(m,String(g),c):h?Yr(m,h,!1,c):"",X=w.download_url?Xr(m,String(w.download_url),c):h?Yr(m,h,!0,c):k;if(!k)throw new Error("หมดเวลารอผลลัพธ์ Master .mp4 จาก Modal");return{videoUrl:k,outputFilename:h,streamUrl:k,downloadUrl:X,durationSec:Number(w.duration_sec||0),sizeBytes:Number(w.size_bytes||0),resolution:String(w.resolution||"1080x1920"),appliedFx:Array.isArray(w.applied_fx)?w.applied_fx:[],appliedUpscaler:w.upscale_engine?String(w.upscale_engine):w.upscaler?String(w.upscaler):void 0,audioEngines:Array.isArray(w.audio_engines)?w.audio_engines:w.audio_engines&&typeof w.audio_engines=="object"?Object.entries(w.audio_engines).map(([P,Z])=>`${P}: ${String(Z)}`):void 0,ffmpegCmd:String(w.ffmpeg_cmd||""),raw:JSON.stringify({...w,video_url:k.startsWith("data:")?"[VIDEO_DATA_URL_OMITTED]":k},null,2)}}function as(r){return r?r<1024*1024?`${(r/1024).toFixed(0)} KB`:`${(r/(1024*1024)).toFixed(2)} MB`:"0 KB"}function Gr(r){if(!r)return"-";try{return new Date(r).toLocaleString("th-TH",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"})}catch{return r.slice(0,16)}}const a1=({sectionRef:r,styleProfileId:c,job:d,shotStates:u,conn:m,apiKey:p,webhookUrl:S,devMode:T,defaultModalEndpoint:M,endCardMeta:w,onApplyDefaultEndpoint:h,onChangeWebhookUrl:g,onGoToRenderTab:k,onAppendLog:X,onNotify:P})=>{const Z=U.useRef(null),$=U.useRef(null),[O,q]=U.useState(()=>({...Fu[0].config,upscaleModel:c==="ai_short_drama_real"?"realesr-general-x4v3":"realesr-animevideov3"})),[W,ie]=U.useState([]),[ee,ge]=U.useState(null),[re,ue]=U.useState(!1),[Ae,we]=U.useState(""),[Re,Te]=U.useState(""),[ce,Ye]=U.useState(null),[Ee,Y]=U.useState(T),[de,ne]=U.useState([]),[Oe,Q]=U.useState("anidirector-outputs"),[fe,He]=U.useState(!1),[Ze,x]=U.useState(""),[I,le]=U.useState(""),[J,he]=U.useState(null),[te,ye]=U.useState(null),[se,xe]=U.useState("");U.useEffect(()=>{if(!te)return;xe("");const b=document.body.style.overflow;document.body.style.overflow="hidden";const F=pe=>{pe.key==="Escape"&&ye(null)};return window.addEventListener("keydown",F),()=>{document.body.style.overflow=b,window.removeEventListener("keydown",F)}},[te]);const[tt,_t]=U.useState(!1),[ht,gt]=U.useState(!1),[y,H]=U.useState(null),[oe,Ie]=U.useState(!1),[st,xt]=U.useState([]),[rt,E]=U.useState(""),[G,Se]=U.useState(""),[Ce,ut]=U.useState(!1),Me=U.useMemo(()=>m.mode==="modal_http"&&m.endpoint.trim()?ii(m.endpoint):M?ii(M):"",[m.mode,m.endpoint,M]);U.useEffect(()=>{T&&Y(!0)},[T]);const kt=U.useCallback(async(b=!1)=>{if(!Me){ne([]),x("");return}He(!0),x("");try{const F=await Wb(Me,p);ne(F.outputs),Q(F.volume),le(F.syncedAt),b||P("ok",`โหลด Modal Cloud Vault สำเร็จ (${F.outputs.length} คลิป)`)}catch(F){const pe=F instanceof Error?F.message:String(F);x(pe),b||P("err",`โหลด Modal Cloud Vault ไม่สำเร็จ: ${pe}`)}finally{He(!1)}},[Me,p,P]);U.useEffect(()=>{Me&&kt(!0)},[Me,kt]);const at=U.useCallback(async b=>{if(Me){he(b);try{await e1(Me,p,b),ne(F=>F.filter(pe=>pe.filename!==b)),(te==null?void 0:te.filename)===b&&ye(null),P("ok",`ลบคลิป "${b}" ออกจาก Modal Cloud Vault แล้ว`)}catch(F){const pe=F instanceof Error?F.message:String(F);P("err",`ลบคลิปไม่สำเร็จ: ${pe}`)}finally{he(null)}}},[Me,p,te,P]),V=U.useCallback(async(b=!1)=>{if(!S.trim()){xt([]),E("");return}Ie(!0),E("");try{const F=await Rb(S,Hu);xt(F.outputs),Se(new Date().toISOString()),b||P("ok",`โหลดคลัง AniDirector_Outputs สำเร็จ (${F.outputs.length} คลิป)`)}catch(F){const pe=F instanceof Error?F.message:String(F);E(pe),b||P("err",`โหลดคลัง Drive ไม่สำเร็จ: ${pe}`)}finally{Ie(!1)}},[S,P]);U.useEffect(()=>{S.trim()&&tt&&V(!0)},[S,tt,V]);const be=U.useMemo(()=>d.shots.map((b,F)=>{var pe;return{id:b.id,name:`Shot ${F+1}: ${b.camera.slice(0,28)}`,url:((pe=u[b.id])==null?void 0:pe.videoUrl)||""}}).filter(b=>!!b.url),[d.shots,u]),K=U.useMemo(()=>[...be,...W],[be,W]),ze=U.useMemo(()=>({...w,mode:O.endingMode,enabled:O.endingMode==="dedicated_end_card",overlay_duration_sec:O.overlayDurationSec,duration_sec:O.endCardDurationSec}),[w,O.endingMode,O.overlayDurationSec,O.endCardDurationSec]),Ke=U.useMemo(()=>(ce==null?void 0:ce.ffmpegCmd)||Jb(O,K.length||1,ze),[ce==null?void 0:ce.ffmpegCmd,O,K.length,ze]);function Jt(b){const F=Fu.find(pe=>pe.id===b);F&&(q({...F.config}),P("ok",`ใช้พรีเซ็ต ${F.label} แล้ว`))}function We(b){q(F=>({...F,[b]:!F[b]}))}async function Et(){try{await navigator.clipboard.writeText(Ke),P("ok","คัดลอกคำสั่ง FFmpeg (Pro Director's Cut) แล้ว")}catch{P("err","คัดลอกคำสั่ง FFmpeg ไม่สำเร็จ")}}async function fl(){if(!Me){P("err","กรุณาตั้งค่า Modal Endpoint URL ในแท็บ 2 ก่อน");return}if(K.length===0){P("err","ยังไม่มีคลิป .mp4 จริง — แนบคลิปจากเครื่องหรือเรนเดอร์ในแท็บ 2 ก่อน");return}ue(!0),Te(""),we("กำลังเตรียมไฟล์คลิปและเสียงจริง...");try{const b=[];for(let Ot=0;Ot<K.length;Ot++){const Nt=K[Ot];if(we(`กำลังเข้ารหัสคลิป ${Ot+1}/${K.length}: ${Nt.name}`),/^https?:\/\//i.test(Nt.url))b.push({name:Nt.name,url:Nt.url});else{const La=await zu(Nt.url);b.push({name:Nt.name,data_url:La})}}let F="";ee!=null&&ee.url&&(we("กำลังแนบไฟล์เสียง BGM..."),F=await zu(ee.url));let pe="";if(O.endingMode==="dedicated_end_card"&&ze.bg_image)if(/^https?:\/\//i.test(ze.bg_image))pe=ze.bg_image;else try{pe=await zu(ze.bg_image)}catch{pe=""}const Pe={episode_code:d.episodeCode,clips:b,bgm_audio:F||void 0,config:{preset:O.preset,j_l_cut:O.jLCut,j_l_cut_sec:O.jLCutSec,transition:O.transition,transition_sec:O.transitionSec,speed_ramp_freeze:O.speedRampFreeze,color_grade:O.colorGrade,highlight_roll_off:O.highlightRollOff,soft_bloom:O.softBloom,fine_film_grain:O.fineFilmGrain,anamorphic_vignette:O.anamorphicVignette,strategic_silence_drop:O.strategicSilenceDrop,strategic_silence_sec:O.strategicSilenceSec,enable_foley_sfx:O.enableFoleySfx,foley_engine:O.foleyEngine,per_shot_foley:O.perShotFoley,foley_prompt:O.foleyPrompt.trim()||void 0,enable_ace_bgm:O.enableAceBgm,bgm_prompt:O.bgmPrompt.trim()||void 0,ace_steps:32,dynamic_audio_curve:O.dynamicAudioCurve,auto_ducking:O.autoDucking,loudnorm_14_lufs:O.loudnorm14Lufs,cinematic_letterbox:O.cinematicLetterbox,ai_upscale_1080p:O.aiUpscale1080p,upscale_model:O.upscaleModel,resolution:O.aiUpscale1080p?"1080p":O.resolution},end_card:{...ze,mode:O.endingMode,position:O.overlayPosition,enabled:O.endingMode==="dedicated_end_card",overlay_duration_sec:O.overlayDurationSec,text_color:O.endingMode==="poetic_overlay"?"#FFFFFF":ze.text_color,bg_image:pe||""}},Qe=await t1(Me,p,Pe,Ot=>we(Ot));Ye(Qe),H(null),X("PRO CUT OK (/render-cut)",Qe.raw),kt(!0),P("ok",Qe.outputFilename?`เรนเดอร์ & บันทึกเข้า Modal Cloud Vault แล้ว (${Qe.resolution} • ${Qe.durationSec}s)`:`เรนเดอร์ Master .mp4 สำเร็จ (${Qe.resolution} • ${Qe.durationSec}s • ${as(Qe.sizeBytes)})`),O.autoSaveToDrive&&Qe.videoUrl&&S.trim()&&(we("กำลังอัปโหลดสำเนาขึ้น Google Drive (AniDirector_Outputs)..."),await Na(Qe))}catch(b){const F=b instanceof Error?b.message:String(b);Te(F),X("PRO CUT ERROR (/render-cut)",F),P("err",`รวมคลิปไม่สำเร็จ: ${F}`)}finally{ue(!1),we("")}}async function Na(b){const F=b||ce;if(F!=null&&F.videoUrl){gt(!0);try{const pe=(d.episodeCode||"episode").replace(/[^a-zA-Z0-9_-]+/g,"_"),Pe=new Date().toISOString().replace(/[:-]|T/g,"").slice(0,12),Qe=`${pe}_Master_${F.resolution||O.resolution}_${Pe}.mp4`,Ot=await Eh(S,{fileName:Qe,videoUrl:F.videoUrl,episodeCode:d.episodeCode,resolution:F.resolution||(O.aiUpscale1080p?"1080x1920":O.resolution),durationSec:F.durationSec,outputsFolderId:Hu});H({ok:!0,msg:`บันทึกขึ้น AniDirector_Outputs สำเร็จ: ${Ot.file.name}`,viewUrl:Ot.file.viewUrl}),X("DRIVE UPLOAD OK (Master)",Ot.raw),P("ok",`อัปโหลด Master 1080p ขึ้น Google Drive แล้ว: ${Ot.file.name}`),V(!0)}catch(pe){const Pe=pe instanceof Error?pe.message:String(pe);H({ok:!1,msg:Pe}),X("DRIVE UPLOAD FAIL (Master)",Pe),P("err",`อัปโหลด Google Drive ไม่สำเร็จ: ${Pe}`)}finally{gt(!1)}}}const C=({label:b,desc:F,checked:pe,onToggle:Pe})=>i.jsxs("button",{type:"button",role:"switch","aria-checked":pe,onClick:Pe,className:`nexus-btn-fx flex min-h-[46px] w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition ${pe?"border-[#8AD8E8]/55 bg-[#8AD8E8]/12 text-[#DDF6FB]":"border-slate-800 bg-black/40 text-slate-300"}`,children:[i.jsxs("div",{className:"min-w-0 flex-1",children:[i.jsx("div",{className:"whitespace-normal break-words text-[11.5px] font-bold leading-snug",children:b}),i.jsx("div",{className:"whitespace-normal break-words text-[9.5px] leading-snug text-slate-400",children:F})]}),i.jsx("span",{className:`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition ${pe?"bg-[#8AD8E8]":"bg-slate-700"}`,children:i.jsx("span",{className:`inline-block h-3.5 w-3.5 rounded-full bg-[#03060C] shadow transition-transform ${pe?"translate-x-[18px]":"translate-x-[3px]"}`})})]});return i.jsxs("section",{ref:r,className:"nexus-card relative overflow-hidden p-4",children:[i.jsx(ri,{}),i.jsxs("div",{className:"relative z-10 space-y-4",children:[i.jsxs("div",{className:"flex flex-wrap items-start justify-between gap-2",children:[i.jsxs("div",{children:[i.jsxs("h3",{className:"flex items-center gap-1.5 text-base font-bold text-slate-50",children:[i.jsx(L_,{className:"h-4 w-4 shrink-0 text-[#E4C08E]"}),i.jsx("span",{children:"4. Pro Director's Cut"})]}),i.jsx("p",{className:"text-[11px] text-slate-400",children:"ตัดต่อและรวมคลิปมืออาชีพ • เกรดสี มิกซ์เสียง -14 LUFS & ต่อ End Card บน Modal (/render-cut)"})]}),i.jsxs("span",{className:"inline-flex items-center gap-1 rounded-full border border-[#E4C08E]/40 bg-[#E4C08E]/10 px-2.5 py-0.5 font-mono text-[9.5px] font-bold text-[#F4D7AD]",children:[K.length," คลิปพร้อมตัดต่อ"]})]}),i.jsxs("div",{className:"space-y-1.5",children:[i.jsx("div",{className:"text-[11px] font-bold text-[#8AD8E8]",children:"เลือกพรีเซ็ตระดับมืออาชีพ"}),i.jsx("div",{className:"grid grid-cols-2 gap-2",children:Fu.map(b=>{const F=O.preset===b.id;return i.jsxs("button",{type:"button",onClick:()=>Jt(b.id),className:`nexus-btn-fx flex min-h-[54px] flex-col items-start justify-center rounded-xl border px-3 py-2 text-left transition ${F?"border-[#E4C08E] bg-[#E4C08E]/18 text-[#F4D7AD] shadow-[0_0_20px_-8px_rgba(228,192,142,0.7)]":"border-slate-700/80 bg-black/45 text-slate-200 hover:border-slate-500"}`,children:[i.jsxs("span",{className:"flex items-center gap-1 text-[11.5px] font-bold leading-tight",children:[i.jsx(fn,{className:"h-3 w-3 shrink-0"}),i.jsx("span",{children:b.label})]}),i.jsx("span",{className:"mt-0.5 whitespace-normal text-[9.5px] leading-snug text-slate-400",children:b.subtitle})]},b.id)})})]}),i.jsxs("div",{className:"space-y-2 rounded-xl border border-slate-800/90 bg-[#040914]/75 p-3",children:[i.jsx("div",{className:"text-xs font-bold text-[#DDF6FB]",children:"จังหวะและทรานซิชัน"}),i.jsx(C,{label:"J-Cut / L-Cut (เหลื่อมเสียงข้ามช็อต)",desc:"ให้เสียงช็อตถัดไปเข้าก่อนภาพ หรือเสียงช็อตเดิมคลอต่อ",checked:O.jLCut,onToggle:()=>We("jLCut")}),O.jLCut&&i.jsxs("div",{className:"flex items-center gap-2 px-1",children:[i.jsx("span",{className:"shrink-0 text-[10px] text-slate-400",children:"เหลื่อมเสียง"}),i.jsx("input",{type:"range",min:.5,max:1.5,step:.1,value:O.jLCutSec,onChange:b=>q(F=>({...F,jLCutSec:Number(b.target.value)})),className:"flex-1 accent-[#8AD8E8]","aria-label":"ระยะเวลาเหลื่อมเสียง J-Cut L-Cut"}),i.jsxs("span",{className:"w-10 shrink-0 text-right font-mono text-[11px] font-bold text-[#8AD8E8]",children:[O.jLCutSec.toFixed(1),"s"]})]}),i.jsxs("div",{className:"space-y-1",children:[i.jsx("div",{className:"text-[10px] font-semibold text-slate-400",children:"ทรานซิชันระหว่างช็อต"}),i.jsx("div",{className:"flex flex-wrap gap-1.5",children:Xu.map(b=>i.jsx("button",{type:"button",onClick:()=>q(F=>({...F,transition:b.id})),className:`nexus-btn-fx min-h-[34px] rounded-lg border px-2.5 text-[10.5px] font-bold transition ${O.transition===b.id?"border-[#8AD8E8] bg-[#8AD8E8]/20 text-[#DDF6FB]":"border-slate-700 bg-black/40 text-slate-300"}`,children:b.label},b.id))})]}),i.jsx(C,{label:"Speed Ramp / Impact Freeze Frame",desc:"เร่งจังหวะและค้างเฟรมกระแทกอารมณ์ 0.35s ช่วงพีคท้าย",checked:O.speedRampFreeze,onToggle:()=>We("speedRampFreeze")})]}),i.jsxs("div",{className:"space-y-2 rounded-xl border border-slate-800/90 bg-[#040914]/75 p-3",children:[i.jsx("div",{className:"text-xs font-bold text-[#F4D7AD]",children:"เกรดสีและฟิล์มฟินิชชิ่ง"}),i.jsx("div",{className:"grid grid-cols-2 gap-1.5",children:Zu.map(b=>{const F=O.colorGrade===b.id;return i.jsxs("button",{type:"button",onClick:()=>q(pe=>({...pe,colorGrade:b.id})),className:`nexus-btn-fx flex items-center gap-2 rounded-xl border p-2 text-left transition ${F?"border-[#E4C08E] bg-[#E4C08E]/15 text-[#F4D7AD]":"border-slate-800 bg-black/45 text-slate-300"}`,children:[i.jsx("span",{className:"h-7 w-7 shrink-0 rounded-lg border border-white/20",style:{background:b.swatch}}),i.jsxs("div",{className:"min-w-0 flex-1",children:[i.jsx("div",{className:"whitespace-normal text-[10.5px] font-bold leading-tight",children:b.label}),i.jsx("div",{className:"whitespace-normal text-[9px] leading-tight text-slate-400",children:b.desc})]})]},b.id)})}),i.jsxs("div",{className:"grid grid-cols-1 gap-1.5 sm:grid-cols-2",children:[i.jsx(C,{label:"Highlight Roll-Off & Cross-Shot Color Lock",desc:"คุมแสงไฮไลต์ทองไม่ให้เบิร์นหน้าตัวละคร + ล็อกโทน BT.709 ข้ามทุกช็อต",checked:O.highlightRollOff,onToggle:()=>We("highlightRollOff")}),i.jsx(C,{label:"Selective Highlight Bloom",desc:"ฟุ้งแสงนุ่มเฉพาะจุดสว่างจัด (opacity 0.07)",checked:O.softBloom,onToggle:()=>We("softBloom")}),i.jsx(C,{label:"Fine Film Grain",desc:"เกรนฟิล์มละเอียดธรรมชาติ",checked:O.fineFilmGrain,onToggle:()=>We("fineFilmGrain")}),i.jsx(C,{label:"Anamorphic Vignette",desc:"ขอบมืดนุ่มดึงสายตาเข้ากลาง",checked:O.anamorphicVignette,onToggle:()=>We("anamorphicVignette")})]})]}),i.jsxs("div",{className:"space-y-2 rounded-xl border border-slate-800/90 bg-[#040914]/75 p-3",children:[i.jsx("div",{className:"text-xs font-bold text-emerald-200",children:"มิกซ์เสียงระดับโรงภาพยนตร์ (16–25 dB DR)"}),i.jsx(C,{label:"Per-Shot Synced Foley (เสียง SFX แยกช็อต)",desc:"สร้างเสียงฝน/ลม/แรงปะทะตรงภาพแยกทีละช็อต มิกซ์เด่น -6 dB เทียบ BGM",checked:O.enableFoleySfx,onToggle:()=>We("enableFoleySfx")}),O.enableFoleySfx&&i.jsxs("div",{className:"space-y-1.5",children:[i.jsx("div",{className:"grid grid-cols-2 gap-1.5",children:[{id:"mmaudio_v2",label:"MMAudio V2 (ค่าเริ่มต้น)",desc:"large_44k_v2 • คมชัดตรงจังหวะ"},{id:"hunyuan_foley_xl",label:"HunyuanVideo-Foley-XL",desc:"ตัวเลือกสำรอง 48kHz"}].map(b=>i.jsxs("button",{type:"button",onClick:()=>q(F=>({...F,foleyEngine:b.id})),className:`min-h-[38px] rounded-lg border px-2 py-1 text-left transition ${O.foleyEngine===b.id?"border-emerald-400 bg-emerald-500/15 text-emerald-100":"border-slate-700 bg-black/40 text-slate-300"}`,children:[i.jsx("div",{className:"text-[10px] font-bold leading-tight",children:b.label}),i.jsx("div",{className:"text-[8.5px] opacity-80",children:b.desc})]},b.id))}),i.jsx(C,{label:"แยกสร้าง Foley ทีละช็อต (Per-Shot Sync)",desc:"แนะนำ • เสียงฝนช็อต 1 ไม่ปนกับเสียงปะทะช็อต 3",checked:O.perShotFoley,onToggle:()=>We("perShotFoley")}),i.jsx("input",{type:"text",value:O.foleyPrompt,onChange:b=>q(F=>({...F,foleyPrompt:b.target.value})),placeholder:"คำอธิบายเสียง Foley (เว้นว่างให้ระบบสร้างจากช็อตอัตโนมัติ)",className:"atelier-input text-[11px]"})]}),i.jsx(C,{label:"ACE-Step 1.5 Base (32 Steps • Piano → Strings → Piano)",desc:"สกอร์อนิเมะญี่ปุ่นแท้ (แบน accordion / folk violin / polka / chiptune)",checked:O.enableAceBgm,onToggle:()=>We("enableAceBgm")}),O.enableAceBgm&&i.jsx("input",{type:"text",value:O.bgmPrompt,onChange:b=>q(F=>({...F,bgmPrompt:b.target.value})),placeholder:"สไตล์ดนตรี BGM (เว้นว่างใช้ค่ามาตรฐาน Japanese anime piano → strings → piano)",className:"atelier-input text-[11px]"}),i.jsx(C,{label:"3-Stage Dynamic Audio Envelope (16–25 dB)",desc:"อินโทรแผ่ว (-26 dBFS) → ไคลแมกซ์พุ่ง (-12 dBFS) → เอาต์โทรเปียโนอุ่น (-22 dBFS)",checked:O.dynamicAudioCurve,onToggle:()=>We("dynamicAudioCurve")}),i.jsx(C,{label:"Strategic Silence Drop",desc:"ปิดเป็นค่าเริ่มต้น • เปิดเฉพาะฉากไคลแมกซ์เท่านั้น (กันช่วงเงียบกลางคลิป)",checked:O.strategicSilenceDrop,onToggle:()=>We("strategicSilenceDrop")}),O.strategicSilenceDrop&&i.jsxs("div",{className:"flex items-center gap-1.5 px-1",children:[i.jsx("span",{className:"text-[10px] text-slate-400",children:"ความยาวเงียบ:"}),[1,1.5,2].map(b=>i.jsxs("button",{type:"button",onClick:()=>q(F=>({...F,strategicSilenceSec:b})),className:`min-h-[30px] rounded-lg border px-2.5 font-mono text-[10px] font-bold ${Math.abs(O.strategicSilenceSec-b)<.05?"border-emerald-400 bg-emerald-500/20 text-emerald-100":"border-slate-700 bg-black/40 text-slate-300"}`,children:[b.toFixed(1),"s"]},b))]}),i.jsx(C,{label:"Auto-Ducking (ลดเพลงอัตโนมัติ)",desc:"กดเสียง BGM ลงนุ่มนวลเมื่อมี SFX หรือเสียงพูดเด่น",checked:O.autoDucking,onToggle:()=>We("autoDucking")}),i.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[i.jsxs("label",{className:"nexus-btn-fx inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-black/45 px-2.5 text-[10.5px] font-semibold text-slate-200",children:[i.jsx(Jx,{className:"h-3.5 w-3.5 text-[#8AD8E8]"}),i.jsx("span",{className:"whitespace-normal break-all",children:ee?`BGM: ${ee.name}`:"แนบเพลง BGM เสริม (.mp3/.wav)"}),i.jsx("input",{type:"file",accept:"audio/*",className:"hidden",onChange:b=>{var pe;const F=(pe=b.target.files)==null?void 0:pe[0];F&&(ge({name:F.name,url:URL.createObjectURL(F)}),P("ok",`แนบไฟล์เพลง "${F.name}" แล้ว`))}})]}),ee&&i.jsx("button",{type:"button",onClick:()=>ge(null),className:"rounded-lg border border-rose-500/40 bg-rose-500/10 p-1.5 text-rose-200","aria-label":"ลบไฟล์ BGM",children:i.jsx(li,{className:"h-3.5 w-3.5"})})]}),i.jsx(C,{label:"2-Pass Linear -14 LUFS (-1.0 dBTP) + Fade ท้าย 1.2s",desc:"ปรับความดังแบบเชิงเส้นไม่บีบ Dynamic Range (คงความต่างเสียง 16–25 dB)",checked:O.loudnorm14Lufs,onToggle:()=>We("loudnorm14Lufs")})]}),i.jsxs("div",{className:"space-y-2 rounded-xl border border-slate-800/90 bg-[#040914]/75 p-3",children:[i.jsx("div",{className:"text-xs font-bold text-slate-100",children:"รวมคลิป, อัพสเกล 1080p & ปิดจบ"}),i.jsx(C,{label:"AI Upscale 1080×1920 อัตโนมัติ (GPU Real-ESRGAN)",desc:"ค่าเริ่มต้น • Full HD 1080×1920 เต็มจอแบบ cover-crop (0px ขอบดำ) @ 24fps",checked:O.aiUpscale1080p,onToggle:()=>q(b=>({...b,aiUpscale1080p:!b.aiUpscale1080p,resolution:b.aiUpscale1080p?b.resolution:"1080p"}))}),O.aiUpscale1080p&&i.jsx("div",{className:"grid grid-cols-2 gap-1.5",children:[{id:"realesr-animevideov3",label:"realesr-animevideov3",desc:"2D Anime"},{id:"realesr-general-x4v3",label:"realesr-general-x4v3",desc:"Realistic / Drama"}].map(b=>i.jsxs("button",{type:"button",onClick:()=>q(F=>({...F,upscaleModel:b.id})),className:`min-h-[38px] rounded-lg border px-2 py-1 text-left transition ${O.upscaleModel===b.id?"border-emerald-400 bg-emerald-500/15 text-emerald-100":"border-slate-700 bg-black/40 text-slate-300"}`,children:[i.jsx("div",{className:"font-mono text-[9.5px] font-bold leading-tight",children:b.label}),i.jsx("div",{className:"text-[8.5px] opacity-80",children:b.desc})]},b.id))}),i.jsx(C,{label:"บันทึกขึ้น Google Drive อัตโนมัติ (AniDirector_Outputs)",desc:"อัปโหลด Master 1080p เข้าโฟลเดอร์ Drive ทันทีหลังเรนเดอร์เสร็จ (ต้องตั้งค่า Apps Script URL)",checked:O.autoSaveToDrive,onToggle:()=>We("autoSaveToDrive")}),i.jsx(C,{label:"ขอบดำหนังโรง (Cinematic Letterbox 8.5%)",desc:"ปิดเป็นค่าเริ่มต้นเพื่อเต็มจอ 9:16 ไม่มีขอบดำ (0px Black Bars)",checked:O.cinematicLetterbox,onToggle:()=>We("cinematicLetterbox")}),i.jsxs("div",{className:"space-y-1.5 rounded-xl border border-[#E4C08E]/25 bg-black/45 p-2.5",children:[i.jsx("div",{className:"text-[11px] font-bold text-[#F4D7AD]",children:"โหมดปิดท้ายคลิป (Ending Mode)"}),i.jsx("div",{className:"space-y-1.5",children:[{id:"poetic_overlay",label:"บทประพันธ์ท้ายคลิป (Overlay)",desc:"ค่าเริ่มต้น • ตัวอักษรขาวมีขอบดำเงาชัด เฟดขึ้นทีละบรรทัดในพื้นที่ว่างช่วง 3.0s สุดท้าย"},{id:"dedicated_end_card",label:"แปะ End Card 9:16 แยกต่างหาก (ตอนพิเศษ)",desc:"ปิดเป็นค่าเริ่มต้น • ต่อการ์ดปิดท้ายพื้นหลังมืดแยก 3–8 วิ เหมาะกับตอนพิเศษ/เทศกาล"},{id:"none",label:"ไม่ใส่ข้อความปิดท้าย",desc:"จบด้วยภาพอนิเมะเต็มจอ 9:16 เพียวๆ"}].map(b=>{const F=O.endingMode===b.id;return i.jsxs("button",{type:"button",onClick:()=>q(pe=>({...pe,endingMode:b.id,includeEndCard:b.id==="dedicated_end_card"})),className:`flex w-full flex-col items-start rounded-lg border px-2.5 py-2 text-left transition ${F?"border-[#E4C08E] bg-[#E4C08E]/15 text-[#F4D7AD]":"border-slate-800 bg-black/35 text-slate-300"}`,children:[i.jsx("span",{className:"text-[11px] font-bold leading-snug",children:b.label}),i.jsx("span",{className:"text-[9.5px] leading-snug opacity-80",children:b.desc})]},b.id)})}),O.endingMode==="poetic_overlay"&&i.jsxs("div",{className:"space-y-1.5 pt-0.5",children:[i.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[i.jsx("span",{className:"text-[10px] text-slate-400",children:"ตำแหน่งพื้นที่ว่าง:"}),[{id:"auto",label:"Auto (หลบตัวละคร)"},{id:"upper_third",label:"Upper Third"},{id:"lower_safe",label:"Lower Above Safe"}].map(b=>i.jsx("button",{type:"button",onClick:()=>q(F=>({...F,overlayPosition:b.id})),className:`min-h-[28px] rounded-lg border px-2 text-[9.5px] font-bold ${O.overlayPosition===b.id?"border-white/70 bg-white/15 text-white":"border-slate-700 bg-black/40 text-slate-300"}`,children:b.label},b.id))]}),i.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[i.jsx("span",{className:"text-[10px] text-slate-400",children:"ช่วงแสดง Overlay ท้ายคลิป:"}),[2.5,2.8,3].map(b=>i.jsxs("button",{type:"button",onClick:()=>q(F=>({...F,overlayDurationSec:b})),className:`min-h-[30px] rounded-lg border px-2.5 font-mono text-[10px] font-bold ${Math.abs(O.overlayDurationSec-b)<.05?"border-[#E4C08E] bg-[#E4C08E]/20 text-[#F4D7AD]":"border-slate-700 bg-black/40 text-slate-300"}`,children:[b.toFixed(1),"s"]},b))]})]}),O.endingMode==="dedicated_end_card"&&i.jsxs("div",{className:"flex flex-wrap items-center gap-1.5 pt-0.5",children:[i.jsx("span",{className:"text-[10px] text-slate-400",children:"ความยาวการ์ดปิดท้ายแยก:"}),[3,4,5,8].map(b=>i.jsxs("button",{type:"button",onClick:()=>q(F=>({...F,endCardDurationSec:b})),className:`min-h-[30px] rounded-lg border px-2.5 font-mono text-[10px] font-bold ${O.endCardDurationSec===b?"border-[#E4C08E] bg-[#E4C08E]/20 text-[#F4D7AD]":"border-slate-700 bg-black/40 text-slate-300"}`,children:[b,"s"]},b))]})]}),i.jsx("div",{className:"grid grid-cols-2 gap-1.5 pt-1",children:["720p","1080p"].map(b=>i.jsx("button",{type:"button",onClick:()=>q(F=>({...F,resolution:b})),className:`min-h-[36px] rounded-lg border px-2 text-[10.5px] font-bold ${(O.aiUpscale1080p?"1080p":O.resolution)===b?"border-[#8AD8E8] bg-[#8AD8E8]/18 text-[#DDF6FB]":"border-slate-700 bg-black/40 text-slate-300"}`,children:b==="720p"?"720p (เร็วบนมือถือ)":"1080p (Full HD คมชัด)"},b))}),i.jsxs("div",{className:"space-y-1.5 pt-1",children:[i.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[i.jsxs("span",{className:"text-[10.5px] font-semibold text-slate-300",children:["ลำดับคลิปที่จะรวม (",K.length," ไฟล์)"]}),i.jsxs("label",{className:"nexus-btn-fx inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-emerald-400/40 bg-emerald-500/10 px-2.5 text-[10.5px] font-bold text-emerald-200",children:[i.jsx(Wu,{className:"h-3.5 w-3.5"}),i.jsx("span",{children:"เพิ่ม .mp4 จากเครื่อง"}),i.jsx("input",{type:"file",accept:"video/mp4,video/webm,video/quicktime",multiple:!0,className:"hidden",onChange:b=>{const F=Array.from(b.target.files||[]);if(!F.length)return;const pe=F.map((Pe,Qe)=>({id:`extra_${Date.now()}_${Qe}`,name:Pe.name,url:URL.createObjectURL(Pe)}));ie(Pe=>[...Pe,...pe]),P("ok",`เพิ่ม ${pe.length} คลิปเข้าคิวตัดต่อแล้ว`)}})]})]}),K.length===0?i.jsxs("div",{className:"flex items-center gap-2 rounded-lg border border-dashed border-slate-700 bg-black/35 px-3 py-2 text-[10px] text-slate-400",children:[i.jsx(Ju,{className:"h-4 w-4 shrink-0 text-slate-500"}),i.jsx("span",{children:"ยังไม่มีคลิป .mp4 — กด “เพิ่ม .mp4 จากเครื่อง” หรือเรนเดอร์ในแท็บ 2 ก่อน"})]}):i.jsx("div",{className:"space-y-1",children:K.map((b,F)=>{const pe=W.some(Pe=>Pe.id===b.id);return i.jsxs("div",{className:"flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-black/45 px-2.5 py-1.5 text-[10.5px]",children:[i.jsxs("span",{className:"min-w-0 flex-1 whitespace-normal break-words text-slate-200",children:[i.jsxs("span",{className:"mr-1.5 font-mono font-bold text-[#8AD8E8]",children:[F+1,"."]}),b.name]}),pe&&i.jsx("button",{type:"button",onClick:()=>ie(Pe=>Pe.filter(Qe=>Qe.id!==b.id)),className:"shrink-0 rounded p-1 text-rose-300","aria-label":`ลบคลิป ${b.name}`,children:i.jsx(li,{className:"h-3.5 w-3.5"})})]},b.id)})})]})]}),i.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#8AD8E8]/20 bg-[#050C18]/90 px-3 py-2 text-[10px]",children:[i.jsxs("div",{className:"min-w-0 flex-1",children:[i.jsx("div",{className:"font-semibold text-[#8AD8E8]",children:"Modal Endpoint (/render-cut)"}),i.jsx("div",{className:"break-all font-mono text-[9.5px] text-slate-300",children:Me?`${Me}/render-cut`:"ยังไม่ได้ตั้งค่า Modal Endpoint URL"})]}),!m.endpoint.trim()&&M?i.jsx("button",{type:"button",onClick:()=>h(M),className:"shrink-0 rounded-lg border border-[#E4C08E]/40 bg-[#E4C08E]/15 px-2.5 py-1 font-bold text-[#F4D7AD]",children:"ใช้ค่าเริ่มต้น"}):i.jsx("button",{type:"button",onClick:k,className:"shrink-0 rounded-lg border border-slate-700 bg-black/40 px-2.5 py-1 font-semibold text-slate-300",children:"ตั้งค่าในแท็บ 2"})]}),i.jsx("div",{className:"space-y-2",children:i.jsxs("button",{type:"button",disabled:re,onClick:()=>fl(),className:"btn-magic-gold nexus-btn-fx flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl px-4 text-sm disabled:opacity-55",children:[re?i.jsx(ia,{className:"h-4 w-4 animate-spin"}):i.jsx(L_,{className:"h-4 w-4"}),i.jsx("span",{children:re?Ae||"กำลังตัดต่อและเรนเดอร์ Master .mp4...":"รวมคลิปและเรนเดอร์ Master 1080p .mp4"})]})}),Re&&i.jsxs("div",{className:"rounded-xl border border-rose-400/45 bg-rose-500/10 p-3 text-[11px] text-rose-100",children:[i.jsx("div",{className:"font-bold",children:"เกิดข้อผิดพลาดในการรวมคลิป"}),i.jsx("p",{className:"mt-1 whitespace-pre-wrap break-words font-mono text-[10px]",children:Re})]}),(ce==null?void 0:ce.videoUrl)&&i.jsxs("div",{className:"space-y-2.5 rounded-2xl border border-emerald-400/40 bg-emerald-950/20 p-3",children:[i.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[i.jsxs("span",{className:"inline-flex items-center gap-1.5 text-xs font-bold text-emerald-200",children:[i.jsx(Gl,{className:"h-4 w-4"}),i.jsx("span",{children:"Master .mp4 พร้อมเล่น & ดาวน์โหลด!"})]}),i.jsxs("span",{className:"font-mono text-[10px] text-emerald-100/90",children:[ce.resolution," • ",ce.durationSec,"s • ",as(ce.sizeBytes)]})]}),ce.outputFilename&&i.jsxs("div",{className:"rounded-lg border border-[#8AD8E8]/35 bg-[#081322]/90 px-2.5 py-1.5 text-[10px] text-[#DDF6FB]",children:[i.jsx("span",{className:"font-bold text-[#8AD8E8]",children:"บันทึกอัตโนมัติลง Modal Cloud Vault แล้ว:"})," ",i.jsx("span",{className:"break-all font-mono",children:ce.outputFilename})]}),i.jsx("div",{className:"mx-auto aspect-[9/16] w-full max-w-[240px] overflow-hidden rounded-xl border border-emerald-400/35 bg-black shadow-2xl",children:i.jsx("video",{ref:Z,src:ce.streamUrl||ce.videoUrl,controls:!0,playsInline:!0,preload:"metadata",crossOrigin:"anonymous",className:"h-full w-full object-cover"},ce.streamUrl||ce.videoUrl)}),i.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-1.5",children:[i.jsxs("button",{type:"button",onClick:()=>ye({filename:ce.outputFilename||`${d.episodeCode}_Master.mp4`,episodeCode:d.episodeCode,preset:O.preset,resolution:ce.resolution,fps:24,durationSec:ce.durationSec,sizeBytes:ce.sizeBytes,createdAt:new Date().toISOString(),upscaleEngine:ce.appliedUpscaler,appliedFx:ce.appliedFx,streamUrl:ce.streamUrl||ce.videoUrl,downloadUrl:ce.downloadUrl||ce.videoUrl}),className:"inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#8AD8E8]/40 bg-[#8AD8E8]/12 px-2.5 text-[10.5px] font-bold text-[#DDF6FB]",children:[i.jsx(Qx,{className:"h-3.5 w-3.5"}),i.jsx("span",{children:"เล่นดูเต็มจอ"})]}),O.includeEndCard&&ce.durationSec>O.endCardDurationSec+.5&&i.jsxs("button",{type:"button",onClick:()=>{const b=Z.current;if(!b)return;const F=Math.max(0,ce.durationSec-O.endCardDurationSec+.4);b.currentTime=F,b.play().catch(()=>{})},className:"inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#E4C08E]/40 bg-[#E4C08E]/12 px-2.5 text-[10.5px] font-bold text-[#F4D7AD]",children:[i.jsx(U_,{className:"h-3.5 w-3.5"}),i.jsx("span",{children:"ข้ามไปดู End Card"})]})]}),ce.appliedFx.length>0&&i.jsx("div",{className:"flex flex-wrap gap-1",children:ce.appliedFx.map(b=>i.jsx("span",{className:"rounded border border-emerald-400/25 bg-black/45 px-1.5 py-0.5 font-mono text-[9px] text-emerald-100",children:b},b))}),i.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[i.jsxs("a",{href:ce.downloadUrl||ce.videoUrl,download:ce.outputFilename||`${(d.episodeCode||"episode").replace(/[^a-zA-Z0-9_-]+/g,"_")}_Master.mp4`,className:"btn-nexus-ice flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl px-2 text-xs",children:[i.jsx(dl,{className:"h-4 w-4 shrink-0"}),i.jsx("span",{children:"ดาวน์โหลด .mp4"})]}),i.jsxs("button",{type:"button",onClick:()=>{if(!S.trim()){_t(!0),P("ok","เปิดกล่องตัวเลือกเสริม Google Drive ด้านล่างแล้วครับ");return}Na(ce)},disabled:ht,className:"flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-600/80 bg-black/40 px-2 text-[11px] font-semibold text-slate-200 disabled:opacity-50",children:[ht?i.jsx(ia,{className:"h-4 w-4 shrink-0 animate-spin"}):i.jsx(sh,{className:"h-4 w-4 shrink-0 text-[#E4C08E]"}),i.jsx("span",{children:ht?"กำลังอัปโหลด...":"สำเนาลง Drive"})]})]}),y&&i.jsxs("div",{className:`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2 text-[10.5px] ${y.ok?"border-emerald-400/40 bg-emerald-500/12 text-emerald-100":"border-amber-400/40 bg-amber-500/10 text-amber-100"}`,children:[i.jsx("span",{className:"min-w-0 flex-1 break-words",children:y.msg}),y.viewUrl&&i.jsx("a",{href:y.viewUrl,target:"_blank",rel:"noreferrer",className:"shrink-0 font-bold text-emerald-300 underline",children:"เปิดดูใน Drive"})]})]}),i.jsxs("div",{className:"space-y-2.5 rounded-2xl border border-[#8AD8E8]/40 bg-[#040C1B]/92 p-3.5 shadow-[0_0_24px_-12px_rgba(138,216,232,0.45)]",children:[i.jsxs("div",{className:"flex flex-wrap items-start justify-between gap-2",children:[i.jsxs("div",{children:[i.jsxs("h4",{className:"flex items-center gap-1.5 text-xs font-bold text-[#DDF6FB]",children:[i.jsx($x,{className:"h-4 w-4 shrink-0 text-[#8AD8E8]"}),i.jsx("span",{children:"คลังคลิปบนคลาวด์ (Modal Cloud Output Vault)"})]}),i.jsxs("p",{className:"mt-0.5 text-[10px] text-slate-400",children:["Volume: ",i.jsx("span",{className:"font-mono text-[#8AD8E8]",children:Oe})," • บันทึกอัตโนมัติทุกครั้งที่เรนเดอร์ Master 1080p ไม่ต้องกรอก Apps Script URL"]})]}),i.jsxs("button",{type:"button",disabled:fe||!Me,onClick:()=>void kt(!1),className:"flex min-h-[34px] shrink-0 items-center gap-1 rounded-xl border border-[#8AD8E8]/40 bg-[#8AD8E8]/12 px-2.5 text-[10.5px] font-bold text-[#DDF6FB] disabled:opacity-45",children:[fe?i.jsx(ia,{className:"h-3.5 w-3.5 animate-spin"}):i.jsx(Il,{className:"h-3.5 w-3.5"}),i.jsx("span",{children:"รีเฟรช"})]})]}),Me?Ze?i.jsxs("div",{className:"rounded-xl border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-[10.5px] text-rose-100",children:["สถานะจริง: ",Ze]}):de.length===0?i.jsx("div",{className:"rounded-xl border border-slate-800 bg-black/35 px-3 py-3 text-center text-[10.5px] text-slate-400",children:fe?"กำลังโหลดรายการคลิปจาก Modal Cloud Output Vault...":'ยังไม่มีคลิปในคลัง — กด "รวมคลิปและเรนเดอร์ Master 1080p .mp4" ด้านบนเพื่อบันทึกลงคลังอัตโนมัติครับ'}):i.jsxs("div",{className:"space-y-2",children:[I&&i.jsxs("div",{className:"text-[9.5px] text-emerald-300/90",children:["ซิงก์อัตโนมัติล่าสุด: ",Gr(I)," • พบ ",de.length," คลิป (รองรับ HTTP Range Seek)"]}),de.map(b=>i.jsxs("div",{className:"space-y-2 rounded-xl border border-slate-700/80 bg-black/55 p-3",children:[i.jsxs("div",{className:"min-w-0",children:[i.jsx("div",{className:"whitespace-normal break-all text-[11px] font-bold text-slate-100",children:b.filename}),i.jsxs("div",{className:"mt-1 flex flex-wrap items-center gap-1.5 font-mono text-[9.5px] text-slate-400",children:[b.episodeCode&&i.jsx("span",{className:"rounded border border-[#E4C08E]/35 bg-[#E4C08E]/10 px-1.5 py-0.5 font-bold text-[#F4D7AD]",children:b.episodeCode}),b.preset&&i.jsx("span",{className:"rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 text-slate-300",children:b.preset}),i.jsx("span",{className:"text-[#8AD8E8]",children:b.resolution||"1080x1920"}),i.jsxs("span",{children:["• ",b.durationSec?`${b.durationSec}s`:"-"]}),i.jsxs("span",{children:["• ",as(b.sizeBytes)]}),i.jsxs("span",{children:["• ",Gr(b.createdAt)]})]})]}),i.jsxs("div",{className:"grid grid-cols-[1fr_1.15fr_auto] gap-1.5",children:[i.jsxs("button",{type:"button",onClick:()=>ye(b),className:"flex min-h-[36px] items-center justify-center gap-1 whitespace-nowrap rounded-lg border border-[#8AD8E8]/45 bg-[#8AD8E8]/14 px-2 text-[10px] font-bold text-[#DDF6FB]",children:[i.jsx(oh,{className:"h-3.5 w-3.5 shrink-0"}),i.jsx("span",{children:"เล่นดูเต็มจอ"})]}),i.jsxs("a",{href:b.downloadUrl,download:b.filename,className:"flex min-h-[36px] items-center justify-center gap-1 whitespace-nowrap rounded-lg border border-emerald-400/45 bg-emerald-500/14 px-2 text-[10px] font-bold text-emerald-100",children:[i.jsx(dl,{className:"h-3.5 w-3.5 shrink-0"}),i.jsx("span",{children:"ดาวน์โหลด .mp4"})]}),i.jsxs("button",{type:"button",disabled:J===b.filename,onClick:()=>void at(b.filename),className:"flex min-h-[36px] items-center justify-center gap-1 whitespace-nowrap rounded-lg border border-rose-400/40 bg-rose-500/10 px-2.5 text-[10px] font-bold text-rose-200 disabled:opacity-45",children:[J===b.filename?i.jsx(ia,{className:"h-3.5 w-3.5 shrink-0 animate-spin"}):i.jsx(li,{className:"h-3.5 w-3.5 shrink-0"}),i.jsx("span",{children:"ลบ"})]})]})]},b.filename))]}):i.jsx("div",{className:"rounded-xl border border-slate-700/70 bg-black/40 px-3 py-2 text-[10.5px] text-slate-300",children:"กรุณาตั้งค่า Modal Endpoint URL ในแท็บ 2 เพื่อดึงรายการคลิปจาก Modal Cloud Output Vault"})]}),i.jsxs("div",{className:"rounded-2xl border border-slate-800 bg-[#040812]/85 p-3",children:[i.jsxs("button",{type:"button",onClick:()=>_t(b=>!b),className:"flex w-full items-center justify-between gap-2 text-left text-xs font-bold text-slate-300",children:[i.jsxs("span",{className:"flex items-center gap-1.5",children:[i.jsx(ns,{className:"h-4 w-4 shrink-0 text-[#E4C08E]"}),i.jsx("span",{children:"ตัวเลือกเสริม: ซิงก์ Google Drive (Apps Script /exec)"})]}),tt?i.jsx(Ra,{className:"h-4 w-4 shrink-0"}):i.jsx(Oa,{className:"h-4 w-4 shrink-0"})]}),tt&&i.jsxs("div",{className:"mt-3 space-y-2.5 border-t border-slate-800 pt-3",children:[i.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[i.jsx("span",{className:"text-[10px] text-slate-400",children:"โฟลเดอร์ AniDirector_Outputs (pirapongart042@gmail.com)"}),i.jsxs("a",{href:hb,target:"_blank",rel:"noreferrer",className:"inline-flex min-h-[30px] items-center gap-1 rounded-lg border border-[#E4C08E]/40 bg-[#E4C08E]/10 px-2.5 text-[10px] font-bold text-[#F4D7AD]",children:[i.jsx(rh,{className:"h-3 w-3"}),i.jsx("span",{children:"เปิดโฟลเดอร์ Drive"})]})]}),i.jsxs("div",{className:"flex gap-2",children:[i.jsx("input",{type:"url",value:S,onChange:b=>g(b.target.value),placeholder:"วาง Apps Script Web App URL (/exec)...",className:"atelier-input min-h-[38px] flex-1 font-mono text-[10px]","aria-label":"Apps Script Webhook URL"}),i.jsxs("button",{type:"button",disabled:oe||!S.trim(),onClick:()=>void V(!1),className:"flex min-h-[38px] shrink-0 items-center gap-1 rounded-xl border border-[#8AD8E8]/40 bg-[#8AD8E8]/12 px-2.5 text-[10.5px] font-bold text-[#DDF6FB] disabled:opacity-45",children:[oe?i.jsx(ia,{className:"h-3.5 w-3.5 animate-spin"}):i.jsx(Il,{className:"h-3.5 w-3.5"}),i.jsx("span",{children:"รีเฟรช"})]})]}),S.trim()?rt?i.jsxs("div",{className:"rounded-xl border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-[10px] text-rose-100",children:["สถานะจริง: ",rt]}):st.length===0?i.jsx("div",{className:"rounded-xl border border-slate-800 bg-black/35 px-3 py-2 text-[10px] text-slate-400",children:oe?"กำลังอ่านรายการไฟล์จาก AniDirector_Outputs...":"ยังไม่มีไฟล์วิดีโอใน AniDirector_Outputs"}):i.jsxs("div",{className:"space-y-1.5",children:[G&&i.jsxs("div",{className:"text-[9.5px] text-emerald-300/90",children:["ซิงก์ล่าสุด: ",Gr(G)," • พบ ",st.length," คลิป"]}),st.map(b=>i.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-black/50 px-3 py-2 text-[10.5px]",children:[i.jsxs("div",{className:"min-w-0 flex-1",children:[i.jsx("div",{className:"whitespace-normal break-all font-semibold text-slate-100",children:b.name}),i.jsxs("div",{className:"mt-0.5 flex flex-wrap gap-1.5 font-mono text-[9.5px] text-slate-400",children:[i.jsx("span",{className:"text-[#8AD8E8]",children:b.resolution||"1080x1920"}),i.jsxs("span",{children:["• ",as(b.sizeBytes)]}),i.jsxs("span",{children:["• ",Gr(b.updatedAt||b.createdAt)]})]})]}),i.jsxs("div",{className:"flex shrink-0 items-center gap-1.5",children:[i.jsx("a",{href:b.viewUrl,target:"_blank",rel:"noreferrer",className:"rounded-lg border border-[#8AD8E8]/40 bg-[#8AD8E8]/12 px-2 py-1 text-[10px] font-bold text-[#DDF6FB]",children:"เปิดดู"}),i.jsx("a",{href:b.downloadUrl,target:"_blank",rel:"noreferrer",className:"rounded-lg border border-emerald-400/40 bg-emerald-500/12 px-2 py-1 text-[10px] font-bold text-emerald-100",children:"ดาวน์โหลด"})]})]},b.id))]}):i.jsx("div",{className:"rounded-xl border border-slate-800 bg-black/40 px-3 py-2 text-[10px] text-slate-400",children:"ไม่จำเป็นต้องตั้งค่า — คลิปทั้งหมดถูกเก็บปลอดภัยใน Modal Cloud Output Vault ด้านบนแล้ว หากต้องการซิงก์สำเนาเข้า Google Drive ด้วยจึงค่อยวาง Apps Script URL (/exec)"}),i.jsxs("div",{className:"rounded-xl border border-slate-800 bg-black/45 p-2.5",children:[i.jsxs("button",{type:"button",onClick:()=>ut(b=>!b),className:"flex w-full items-center justify-between text-[10.5px] font-bold text-[#F4D7AD]",children:[i.jsx("span",{children:"วิธีอัปเดต Apps Script เป็น v4.3.0 (3 ขั้นตอนสั้นๆ)"}),Ce?i.jsx(Ra,{className:"h-3.5 w-3.5"}):i.jsx(Oa,{className:"h-3.5 w-3.5"})]}),Ce&&i.jsxs("div",{className:"mt-2 space-y-2 border-t border-slate-800 pt-2 text-[10px] leading-relaxed text-slate-300",children:[i.jsxs("ol",{className:"list-decimal space-y-1 pl-4",children:[i.jsx("li",{children:"เปิด script.google.com (บัญชี pirapongart042@gmail.com) แล้ววางโค้ด v4.3.0 แทนของเดิมทั้งหมด"}),i.jsx("li",{children:"กด Deploy > Manage deployments > แก้ไข > Version: New version > Deploy (Execute as: Me, Anyone)"}),i.jsx("li",{children:"คัดลอก URL (/exec) มาวางในช่องด้านบน แล้วกด “รีเฟรช”"})]}),i.jsxs("button",{type:"button",onClick:async()=>{try{await navigator.clipboard.writeText(Pu),P("ok","คัดลอกโค้ด Apps Script v4.3.0 แล้ว")}catch{P("err","คัดลอกโค้ดไม่สำเร็จ")}},className:"inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#E4C08E]/40 bg-[#E4C08E]/12 px-3 text-[10.5px] font-bold text-[#F4D7AD]",children:[i.jsx(rs,{className:"h-3.5 w-3.5"}),i.jsx("span",{children:"คัดลอกโค้ด Apps Script v4.3.0"})]})]})]})]})]}),te&&typeof document<"u"&&ld.createPortal(i.jsx("div",{role:"dialog","aria-modal":"true","aria-label":"เล่นดูเต็มจอ",style:{position:"fixed",inset:0,zIndex:9999},className:"flex flex-col items-center justify-center bg-black/95 p-3 backdrop-blur-xl",onClick:b=>{b.target===b.currentTarget&&ye(null)},children:i.jsxs("div",{className:"flex max-h-[100dvh] w-full max-w-[420px] flex-col items-center gap-2.5",children:[i.jsxs("div",{className:"flex w-full items-center justify-between gap-2",children:[i.jsxs("div",{className:"min-w-0 flex-1",children:[i.jsx("div",{className:"truncate text-xs font-bold text-slate-100",children:te.filename}),i.jsxs("div",{className:"font-mono text-[9.5px] text-[#8AD8E8]",children:[te.resolution," • ",te.durationSec||"-","s • ",as(te.sizeBytes)]})]}),i.jsx("button",{type:"button","aria-label":"ปิดหน้าต่างเล่นเต็มจอ",onClick:()=>ye(null),className:"flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-600 bg-slate-900 text-slate-100",children:i.jsx(ul,{className:"h-4 w-4"})})]}),i.jsx("div",{className:"relative flex items-center justify-center overflow-hidden rounded-2xl border border-[#8AD8E8]/45 bg-black shadow-2xl",style:{width:"min(calc(100vw - 24px), calc(68dvh * 9 / 16), 420px)",height:"min(68dvh, calc((100vw - 24px) * 16 / 9))"},children:i.jsx("video",{ref:$,src:te.streamUrl,controls:!0,autoPlay:!0,playsInline:!0,preload:"metadata",crossOrigin:"anonymous",onError:()=>xe("โหลดสตรีมวิดีโอไม่สำเร็จ กรุณาลองกดดาวน์โหลด .mp4 หรือรีเฟรช"),className:"h-full w-full object-contain"},te.streamUrl)}),se&&i.jsx("div",{className:"w-full rounded-xl border border-rose-400/45 bg-rose-500/15 px-3 py-2 text-center text-[10.5px] text-rose-100",children:se}),i.jsxs("div",{className:"flex w-full flex-wrap items-center justify-center gap-2",children:[i.jsxs("button",{type:"button",onClick:()=>{const b=$.current;if(!b)return;const F=Number.isFinite(b.duration)&&b.duration>0?b.duration:te.durationSec;F>2&&(b.currentTime=Math.max(0,F-2),b.play().catch(()=>{}))},className:"inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#E4C08E]/45 bg-[#E4C08E]/15 px-3 text-[11px] font-bold text-[#F4D7AD]",children:[i.jsx(U_,{className:"h-3.5 w-3.5"}),i.jsx("span",{children:"ข้ามไปดู End Card"})]}),i.jsxs("a",{href:te.downloadUrl,download:te.filename,className:"btn-nexus-ice inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 text-[11px]",children:[i.jsx(dl,{className:"h-3.5 w-3.5"}),i.jsx("span",{children:"ดาวน์โหลด .mp4"})]})]})]})}),document.body),i.jsxs("div",{className:"rounded-xl border border-slate-800 bg-black/45 p-3",children:[i.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[i.jsxs("button",{type:"button",onClick:()=>Y(b=>!b),className:"flex items-center gap-1.5 text-[11px] font-bold text-[#8AD8E8]",children:[i.jsx(Qu,{className:"h-3.5 w-3.5"}),i.jsx("span",{children:"ดู / คัดลอกคำสั่ง FFmpeg (โหมด Dev)"}),Ee?i.jsx(Ra,{className:"h-3.5 w-3.5"}):i.jsx(Oa,{className:"h-3.5 w-3.5"})]}),i.jsxs("button",{type:"button",onClick:Et,className:"inline-flex min-h-[30px] items-center gap-1 rounded-lg border border-[#E4C08E]/40 bg-[#E4C08E]/10 px-2.5 text-[10px] font-bold text-[#F4D7AD]",children:[i.jsx(rs,{className:"h-3 w-3"}),i.jsx("span",{children:"คัดลอกคำสั่ง FFmpeg"})]})]}),Ee&&i.jsx("pre",{className:"mt-2 max-h-48 overflow-auto rounded-lg border border-slate-800 bg-black/80 p-2.5 font-mono text-[9.5px] leading-relaxed text-slate-300",children:Ke})]})]})]})},ls=[{label:"Playfair Display SemiBold Italic",css:'"Playfair Display", Georgia, serif'},{label:"Cormorant Garamond Light Italic",css:'"Cormorant Garamond", Georgia, serif'},{label:"Cormorant Garamond SemiBold Italic",css:'"Cormorant Garamond", Georgia, serif'},{label:"Cinzel Regular + EB Garamond Italic",css:'"Cinzel", "EB Garamond", Georgia, serif'},{label:"Great Vibes Script",css:'"Great Vibes", Georgia, serif'},{label:"Noto Sans Thai Bold",css:'"Noto Sans Thai", "IBM Plex Sans Thai", sans-serif'}],Bu=[{id:"float-center",label:"Float & Center Bloom",keyframe:"gcFloatUp",duration:"1.1s"},{id:"wind-petal",label:"Wind & Petal Settle",keyframe:"gcWindPetal",duration:"1.0s"},{id:"silver-flash",label:"Silver Flash Reveal",keyframe:"gcSilverFlash",duration:"0.85s"},{id:"starlight-lines",label:"Candlelit Starlight",keyframe:"gcStarlightLines",duration:"1.15s"}],l1=[{id:"visual",label:"ภาพ/ลายเส้น"},{id:"camera",label:"กล้อง/การเคลื่อนไหว"},{id:"audio",label:"เสียง/จังหวะ"},{id:"continuity",label:"ความต่อเนื่อง"}];function Gu(r){return r<1024*1024?`${(r/1024).toFixed(0)} KB`:`${(r/(1024*1024)).toFixed(1)} MB`}function K_(r){const c=Math.max(0,r),d=Math.floor(c/60),u=Math.floor(c%60);return`${d}:${String(u).padStart(2,"0")}`}const n1=({styleProfileId:r,job:c,episodes:d,shotStates:u,selectedReviewIndex:m,shotNotes:p,conn:S,apiKey:T,webhookUrl:M,devMode:w,defaultModalEndpoint:h,onChangeConn:g,onChangeWebhookUrl:k,onAppendLog:X,onSelectReviewIndex:P,onAttachLocalVideo:Z,onRegenerateShot:$,onAddNote:O,onToggleNote:q,onDeleteNote:W,onUpdateEpisode:ie,onGoToRenderTab:ee,onNotify:ge})=>{var We,Et,fl,Na;const re=U.useRef(null),ue=U.useRef(null),Ae=U.useRef(null),we=U.useRef(null),Re=U.useRef(null),[Te,ce]=U.useState(!0),[Ye,Ee]=U.useState(0),[Y,de]=U.useState("visual"),[ne,Oe]=U.useState(""),[Q,fe]=U.useState(!1),[He,Ze]=U.useState({}),[x,I]=U.useState(!1),[le,J]=U.useState("โหมดลิงก์ตรง Google Drive / Colab (อัปโหลดลงโฟลเดอร์ 480p ด้วยตนเอง)"),[he,te]=U.useState(r==="ai_short_drama_real"?"realesr-general-x4v3":"realesr-animevideov3"),[ye,se]=U.useState(null),[xe,tt]=U.useState(!1),_t=U.useMemo(()=>cs(c,d),[c,d]),[ht,gt]=U.useState((_t==null?void 0:_t.id)||((We=d[0])==null?void 0:We.id)||""),y=U.useMemo(()=>d.find(C=>C.id===ht)||_t||d[0]||null,[d,ht,_t]),[H,oe]=U.useState(0),[Ie,st]=U.useState("");async function xt(){if(!(!E||!(G!=null&&G.videoUrl))){fe(!0);try{const b=`${(c.episodeCode||"clip").replace(/[^a-zA-Z0-9_-]+/g,"_")}_shot_${String(rt+1).padStart(2,"0")}.mp4`,F=await Eh(M,{fileName:b,videoUrl:G.videoUrl,episodeCode:c.episodeCode,resolution:"1080x1920",durationSec:E.durationSec});Ze(pe=>({...pe,[E.id]:{ok:!0,msg:`บันทึกแล้ว: ${F.file.name}`,viewUrl:F.file.viewUrl}})),X(`DRIVE UPLOAD OK (Shot ${rt+1})`,F.raw),ge("ok",`บันทึกลง AniDirector_Outputs สำเร็จ: ${F.file.name}`)}catch(C){const b=C instanceof Error?C.message:String(C);Ze(F=>({...F,[E.id]:{ok:!1,msg:b}})),X(`DRIVE UPLOAD FAIL (Shot ${rt+1})`,b),ge("err",`บันทึก Drive ไม่สำเร็จ: ${b}`)}finally{fe(!1)}}}U.useEffect(()=>{let C=!1;if(!!window.__ANIDIRECTOR_STANDALONE__){I(!1),J("โหมดเว็บมือถือ (ยังไม่เชื่อมต่อ Google Drive OAuth — เปิดโฟลเดอร์ Drive และ Colab ได้โดยตรง)");return}return qr.getUpscaleOverview(!1).then(F=>{C||(F&&F.driveConnected===!0?(I(!0),J("เชื่อมต่อ Google Drive (Server OAuth) พร้อมอัปโหลดตรงเข้าโฟลเดอร์ 480p")):(I(!1),J("ยังไม่เชื่อมต่อ Google Drive OAuth — ใช้ปุ่มลิงก์ตรงไปโฟลเดอร์ 480p / Colab ได้เลย")))}).catch(()=>{C||(I(!1),J("โหมดลิงก์ตรง Google Drive / Colab (อัปโหลดลงโฟลเดอร์ 480p ด้วยตนเอง)"))}),()=>{C=!0}},[]);const rt=Math.max(0,Math.min(c.shots.length-1,m)),E=c.shots[rt],G=E?u[E.id]:void 0,Se=U.useMemo(()=>E?p.filter(C=>C.shotId===E.id):[],[p,E]),Ce=c.shots.map((C,b)=>{var F;return{shot:C,idx:b,url:((F=u[C.id])==null?void 0:F.videoUrl)||""}}).filter(C=>!!C.url);function ut(C,b){const F=document.createElement("a");F.href=C,F.download=b,document.body.appendChild(F),F.click(),F.remove()}function Me(){if(Ce.length===0){ge("err","ยังไม่มีคลิป .mp4 ที่เรนเดอร์เสร็จ");return}Ce.forEach((C,b)=>{window.setTimeout(()=>{const F=(c.episodeCode||"clip").replace(/[^a-zA-Z0-9_-]+/g,"_");ut(C.url,`${F}_shot_${String(C.idx+1).padStart(2,"0")}.mp4`)},b*350)}),ge("ok",`เริ่มดาวน์โหลดคลิปทั้งหมด ${Ce.length} ไฟล์แล้ว`)}function kt(C){if(!C){se(null);return}if(C.size>Kb){se(null),ge("err",`ไฟล์ใหญ่เกินกำหนด (${Gu(C.size)}) — รองรับสูงสุด 250 MB`);return}se(C),ge("ok",`เลือกไฟล์ "${C.name}" (${Gu(C.size)}) พร้อมอัพสเกล`)}async function at(){if(!ye){ge("err","กรุณาเลือกไฟล์ .mp4 ก่อน");return}tt(!0);try{const C=await qr.uploadVideoForUpscale(ye,{filename:ye.name.replace(/\s+/g,"_"),projectId:"proj_guardian_cats",modelName:he,targetShortSide:1080});ge("ok",`อัปโหลด "${C.job.inputFileName}" เข้าโฟลเดอร์ 480p/ สำเร็จ`),se(null)}catch(C){ge("err",`อัปโหลดไม่สำเร็จ: ${C instanceof Error?C.message:String(C)}`)}finally{tt(!1)}}function V(){const C=Qb(he,1080);qu("RealESRGAN_AutoWorker_AniDirector.ipynb",C,"application/json"),ge("ok",`ดาวน์โหลด Auto-Worker .ipynb (${he}) แล้ว`)}const be=(y==null?void 0:y.epilogueFont)||ls[0].label,K=((Et=ls.find(C=>C.label===be))==null?void 0:Et.css)||"Georgia, serif",ze=Bu.find(C=>C.id===(y==null?void 0:y.epilogueAnimation))||Bu[0],Ke=Ie||(y==null?void 0:y.endCardBgUrl)||((fl=y==null?void 0:y.storyboards)==null?void 0:fl.sb04)||((Na=y==null?void 0:y.storyboards)==null?void 0:Na.sb01)||"",Jt=U.useMemo(()=>!y||!be?[]:d.filter(C=>C.id!==y.id&&C.epilogueFont&&C.epilogueFont.toLowerCase()===be.toLowerCase()),[d,y,be]);return i.jsxs("div",{className:"space-y-4",children:[i.jsxs("div",{className:"grid grid-cols-2 gap-1.5 sm:grid-cols-4",children:[i.jsx("button",{type:"button",onClick:()=>{var C;return(C=ue.current)==null?void 0:C.scrollIntoView({behavior:"smooth",block:"start"})},className:"nexus-btn-fx min-h-[38px] rounded-xl border border-[#8AD8E8]/30 bg-[#081322] px-2 text-[11px] font-semibold text-[#DDF6FB]",children:"1. ตรวจเทค"}),i.jsx("button",{type:"button",onClick:()=>{var C;return(C=Ae.current)==null?void 0:C.scrollIntoView({behavior:"smooth",block:"start"})},className:"nexus-btn-fx min-h-[38px] rounded-xl border border-emerald-400/30 bg-emerald-950/30 px-2 text-[11px] font-semibold text-emerald-200",children:"2. อัพสเกลฟรี"}),i.jsx("button",{type:"button",onClick:()=>{var C;return(C=we.current)==null?void 0:C.scrollIntoView({behavior:"smooth",block:"start"})},className:"nexus-btn-fx min-h-[38px] rounded-xl border border-[#E4C08E]/30 bg-[#140F07] px-2 text-[11px] font-semibold text-[#F4D7AD]",children:"3. การ์ดปิดท้าย 9:16"}),i.jsx("button",{type:"button",onClick:()=>{var C;return(C=Re.current)==null?void 0:C.scrollIntoView({behavior:"smooth",block:"start"})},className:"nexus-btn-fx min-h-[38px] rounded-xl border border-purple-400/35 bg-purple-950/30 px-2 text-[11px] font-semibold text-purple-100",children:"4. Pro Director's Cut"})]}),i.jsxs("section",{ref:ue,className:"nexus-card relative overflow-hidden p-4",children:[i.jsx(ri,{}),i.jsxs("div",{className:"relative z-10 space-y-3",children:[i.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[i.jsxs("div",{children:[i.jsx("div",{className:"text-[11px] font-semibold text-[#8AD8E8]",children:"แท็บ 3 • ตรวจงาน, อัพสเกลฟรี & ส่งออก"}),i.jsx("h2",{className:"text-base font-bold text-slate-50",children:"Take Review (9:16 .mp4 จริง)"})]}),i.jsxs("button",{type:"button",onClick:()=>{ce(C=>!C),ge("ok",Te?"ปิดกรอบ Safe Zone แล้ว":"เปิดกรอบ Safe Zone ล่าง 20% แล้ว")},className:`min-h-[34px] rounded-lg border px-2.5 text-[10px] font-bold ${Te?"border-[#E4C08E] bg-[#E4C08E]/15 text-[#F4D7AD]":"border-slate-700 bg-black/40 text-slate-400"}`,children:["Safe Zone 20% ",Te?"ON":"OFF"]})]}),i.jsx("div",{className:"flex gap-1.5 overflow-x-auto pb-1",children:c.shots.map((C,b)=>{var Pe;const F=!!((Pe=u[C.id])!=null&&Pe.videoUrl),pe=b===rt;return i.jsxs("button",{type:"button",onClick:()=>P(b),className:`flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl border px-3 text-xs font-bold ${pe?"border-[#8AD8E8] bg-[#8AD8E8]/20 text-[#DDF6FB]":"border-slate-700/70 bg-black/40 text-slate-300"}`,children:[i.jsx("span",{className:`h-2 w-2 rounded-full ${F?"bg-emerald-400":"bg-slate-600"}`}),i.jsxs("span",{children:["Shot ",b+1]})]},C.id)})}),i.jsxs("div",{className:"relative mx-auto aspect-[9/16] w-full max-w-[260px] overflow-hidden rounded-2xl border border-[#8AD8E8]/30 bg-black shadow-2xl",children:[G!=null&&G.videoUrl?i.jsx("video",{ref:re,src:G.videoUrl,controls:!0,playsInline:!0,className:"h-full w-full object-cover"},G.videoUrl):i.jsxs("div",{className:"flex h-full w-full flex-col items-center justify-center gap-3 p-4 text-center",children:[i.jsx(Ju,{className:"h-10 w-10 text-slate-600"}),i.jsxs("div",{className:"space-y-1",children:[i.jsxs("div",{className:"text-xs font-bold text-slate-200",children:["Shot ",rt+1," ยังไม่มีไฟล์ .mp4 จริง"]}),i.jsx("p",{className:"text-[10px] leading-relaxed text-slate-400",children:"หน้านี้ไม่แสดงภาพนิ่งหลอกเป็นวิดีโอ — สั่งเรนเดอร์จริงในแท็บ 2 หรือเลือกไฟล์ .mp4 จากเครื่องเพื่อตรวจและจดโน้ตได้"})]}),i.jsx("button",{type:"button",onClick:ee,className:"btn-nexus-ice min-h-[38px] rounded-xl px-3 text-[11px]",children:"ไปแท็บ 2 เพื่อเรนเดอร์"}),i.jsxs("label",{className:"inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-xl border border-slate-600 bg-slate-900/80 px-3 text-[11px] font-semibold text-slate-200",children:[i.jsx(is,{className:"h-3.5 w-3.5"}),i.jsx("span",{children:"แนบ .mp4 จากเครื่อง"}),i.jsx("input",{type:"file",accept:"video/mp4,video/webm,video/quicktime",className:"hidden",onChange:C=>{var F;const b=(F=C.target.files)==null?void 0:F[0];if(b&&E){const pe=URL.createObjectURL(b);Z(E.id,pe)}}})]})]}),Te&&i.jsx("div",{className:"pointer-events-none absolute inset-x-0 bottom-0 h-[20%] border-t-2 border-dashed border-[#E4C08E]/85 bg-black/20",children:i.jsx("span",{className:"absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded border border-[#E4C08E]/45 bg-[#03060C]/92 px-2 py-0.5 text-[8.5px] font-bold text-[#F4D7AD] shadow",children:"SAFE ZONE • ล่าง 20%"})})]}),i.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[i.jsxs("button",{type:"button",onClick:()=>$(rt),className:"flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#8AD8E8]/40 bg-[#8AD8E8]/10 px-3 text-xs font-bold text-[#DDF6FB]",children:[i.jsx(Il,{className:"h-3.5 w-3.5"}),i.jsx("span",{children:"รีเจนเฉพาะช็อตนี้"})]}),i.jsxs("button",{type:"button",onClick:Me,className:"flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#E4C08E]/40 bg-[#E4C08E]/10 px-3 text-xs font-bold text-[#F4D7AD]",children:[i.jsx(dl,{className:"h-3.5 w-3.5"}),i.jsxs("span",{children:["โหลดทั้งหมด (",Ce.length,")"]})]})]}),(G==null?void 0:G.videoUrl)&&E&&i.jsxs("div",{className:"space-y-1.5",children:[i.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[i.jsxs("button",{type:"button",onClick:()=>{const C=(c.episodeCode||"clip").replace(/[^a-zA-Z0-9_-]+/g,"_");ut(G.videoUrl,`${C}_shot_${String(rt+1).padStart(2,"0")}.mp4`),ge("ok",`เริ่มดาวน์โหลด Shot ${rt+1} (.mp4)`)},className:"flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-black/40 px-2 text-[11px] font-semibold text-slate-200",children:[i.jsx(dl,{className:"h-3.5 w-3.5 shrink-0"}),i.jsxs("span",{children:["โหลด Shot ",rt+1]})]}),i.jsxs("button",{type:"button",disabled:Q,onClick:xt,className:"flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/12 px-2 text-[11px] font-bold text-emerald-100 disabled:opacity-50",children:[Q?i.jsx(ia,{className:"h-3.5 w-3.5 shrink-0 animate-spin"}):i.jsx(sh,{className:"h-3.5 w-3.5 shrink-0"}),i.jsx("span",{children:Q?"กำลังบันทึก...":"บันทึกลง Drive"})]})]}),He[E.id]&&i.jsxs("div",{className:`flex flex-wrap items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-[10px] ${He[E.id].ok?"border-emerald-400/35 bg-emerald-500/10 text-emerald-100":"border-rose-400/35 bg-rose-500/10 text-rose-100"}`,children:[i.jsx("span",{className:"min-w-0 flex-1 break-words",children:He[E.id].msg}),He[E.id].viewUrl&&i.jsx("a",{href:He[E.id].viewUrl,target:"_blank",rel:"noreferrer",className:"shrink-0 font-bold text-emerald-300 underline",children:"เปิดดู"})]})]}),i.jsxs("div",{className:"space-y-2 rounded-xl border border-slate-800 bg-black/40 p-3",children:[i.jsxs("div",{className:"flex items-center justify-between",children:[i.jsxs("span",{className:"text-xs font-bold text-slate-100",children:["Timestamp Notes • Shot ",rt+1," (",Se.length,")"]}),i.jsxs("button",{type:"button",onClick:()=>{var b;const C=Math.floor(((b=re.current)==null?void 0:b.currentTime)||0);Ee(C),ge("ok",`ดึงเวลาปัจจุบัน ${K_(C)}`)},className:"inline-flex items-center gap-1 text-[10px] font-semibold text-[#8AD8E8]",children:[i.jsx(Px,{className:"h-3 w-3"}),i.jsx("span",{children:"ดึงเวลาปัจจุบัน"})]})]}),i.jsxs("div",{className:"flex gap-1.5",children:[i.jsx("input",{type:"number",min:0,value:Ye,onChange:C=>Ee(Math.max(0,Math.round(Number(C.target.value)||0))),className:"atelier-input w-16 text-center font-mono text-xs","aria-label":"วินาทีที่พบปัญหา"}),i.jsx("select",{value:Y,onChange:C=>de(C.target.value),className:"atelier-input flex-1 text-xs",children:l1.map(C=>i.jsx("option",{value:C.id,children:C.label},C.id))})]}),i.jsxs("div",{className:"flex gap-2",children:[i.jsx("input",{value:ne,onChange:C=>Oe(C.target.value),placeholder:"จดจุดที่เพี้ยน (จะแนบไปตอนกดรีเจนช็อตนี้)",className:"atelier-input flex-1 text-xs"}),i.jsx("button",{type:"button",onClick:()=>{if(!E||!ne.trim()){ge("err","กรุณาพิมพ์รายละเอียดโน้ตก่อน");return}O({shotId:E.id,timecodeSec:Ye,category:Y,text:ne.trim()}),Oe("")},className:"btn-magic-gold flex min-h-[38px] shrink-0 items-center justify-center rounded-xl px-3 text-xs",children:i.jsx(Wu,{className:"h-4 w-4"})})]}),Se.length>0&&i.jsx("div",{className:"space-y-1.5 pt-1",children:Se.map(C=>i.jsxs("div",{className:`flex items-start justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-[11px] ${C.resolved?"border-emerald-500/20 bg-emerald-500/5 text-slate-400 line-through":"border-slate-700 bg-slate-900/60 text-slate-200"}`,children:[i.jsxs("div",{className:"min-w-0 flex-1",children:[i.jsx("button",{type:"button",onClick:()=>{re.current&&(re.current.currentTime=C.timecodeSec)},className:"mr-1.5 rounded bg-[#8AD8E8]/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#8AD8E8]",children:K_(C.timecodeSec)}),i.jsx("span",{children:C.text})]}),i.jsxs("div",{className:"flex shrink-0 items-center gap-1",children:[i.jsx("button",{type:"button","aria-label":"ทำเครื่องหมายแก้แล้ว",onClick:()=>q(C.id),className:"rounded p-1 text-emerald-300",children:i.jsx(Gl,{className:"h-3.5 w-3.5"})}),i.jsx("button",{type:"button","aria-label":"ลบโน้ต",onClick:()=>W(C.id),className:"rounded p-1 text-rose-300",children:i.jsx(li,{className:"h-3.5 w-3.5"})})]})]},C.id))})]})]})]}),i.jsxs("section",{ref:Ae,className:"nexus-card space-y-3 p-4",children:[i.jsxs("div",{className:"flex flex-wrap items-start justify-between gap-2",children:[i.jsxs("div",{children:[i.jsx("h3",{className:"text-base font-bold text-slate-50",children:"อัพสเกล 1080p ฟรี (Google Colab)"}),i.jsx("p",{className:"text-[11px] text-slate-400",children:"Real-ESRGAN • รองรับไฟล์ .mp4 สูงสุด 250 MB"})]}),x?i.jsxs("span",{className:"inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold text-emerald-200",children:[i.jsx(Gl,{className:"h-3 w-3"}),i.jsx("span",{children:"Drive OAuth พร้อม"})]}):i.jsxs("span",{className:"inline-flex items-center gap-1 rounded-full border border-slate-600/60 bg-slate-800/70 px-2.5 py-1 text-[10px] font-medium text-slate-200",children:[i.jsx(ns,{className:"h-3 w-3 text-[#E4C08E]"}),i.jsx("span",{children:"ลิงก์ตรง Drive / Colab"})]})]}),i.jsxs("p",{className:"rounded-lg border border-slate-800 bg-black/40 px-2.5 py-1.5 text-[10px] text-slate-300",children:["สถานะจริง: ",le]}),i.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[i.jsxs("button",{type:"button",onClick:()=>te("realesr-animevideov3"),className:`min-h-[44px] rounded-xl border px-2.5 text-left transition ${he==="realesr-animevideov3"?"border-emerald-400 bg-emerald-500/15 text-emerald-100":"border-slate-700 bg-black/40 text-slate-300"}`,children:[i.jsx("div",{className:"font-mono text-[10px] font-bold",children:"realesr-animevideov3"}),i.jsx("div",{className:"text-[9px] opacity-80",children:"แนะนำสำหรับ 2D Anime"})]}),i.jsxs("button",{type:"button",onClick:()=>te("realesr-general-x4v3"),className:`min-h-[44px] rounded-xl border px-2.5 text-left transition ${he==="realesr-general-x4v3"?"border-emerald-400 bg-emerald-500/15 text-emerald-100":"border-slate-700 bg-black/40 text-slate-300"}`,children:[i.jsx("div",{className:"font-mono text-[10px] font-bold",children:"realesr-general-x4v3"}),i.jsx("div",{className:"text-[9px] opacity-80",children:"แนะนำสำหรับคนแสดง / Drama"})]})]}),i.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[i.jsxs("label",{className:"flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed border-emerald-400/50 bg-emerald-500/5 px-3 text-xs font-semibold text-emerald-200",children:[i.jsx(is,{className:"h-4 w-4 shrink-0"}),i.jsx("span",{className:"truncate",children:ye?`${ye.name} (${Gu(ye.size)})`:"เลือกไฟล์ .mp4 (สูงสุด 250 MB)"}),i.jsx("input",{type:"file",accept:"video/mp4,video/quicktime,video/webm,video/x-matroska",className:"hidden",onChange:C=>{var b;return kt(((b=C.target.files)==null?void 0:b[0])||null)}})]}),x&&ye&&i.jsxs("button",{type:"button",disabled:xe,onClick:at,className:"btn-nexus-ice flex min-h-[42px] items-center gap-1.5 rounded-xl px-3 text-xs",children:[xe?i.jsx(ia,{className:"h-3.5 w-3.5 animate-spin"}):i.jsx(is,{className:"h-3.5 w-3.5"}),i.jsx("span",{children:"อัปโหลดเข้า 480p"})]})]}),i.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[i.jsxs("a",{href:Br.colabV2Url,target:"_blank",rel:"noreferrer",onClick:()=>ge("ok","เปิด Google Colab v2 (Real-ESRGAN 1080p)"),className:"btn-magic-gold flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs",children:[i.jsx(rh,{className:"h-3.5 w-3.5 shrink-0"}),i.jsx("span",{children:"เปิด Colab v2"})]}),i.jsxs("button",{type:"button",onClick:V,className:"flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/10 px-3 text-xs font-bold text-emerald-100",children:[i.jsx(dl,{className:"h-3.5 w-3.5 shrink-0"}),i.jsx("span",{children:"โหลด Auto-Worker .ipynb"})]})]}),i.jsxs("div",{className:"grid grid-cols-3 gap-1.5 text-[10px]",children:[i.jsxs("a",{href:Br.rootFolderUrl,target:"_blank",rel:"noreferrer",onClick:()=>ge("ok","เปิดโฟลเดอร์ Upscale480p to 1080p"),className:"flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-lg border border-slate-700 bg-black/40 px-1.5 py-1.5 text-center leading-tight text-slate-200 sm:flex-row",children:[i.jsx(ns,{className:"h-3.5 w-3.5 shrink-0 text-[#E4C08E]"}),i.jsx("span",{className:"whitespace-normal text-center leading-tight",children:"โฟลเดอร์หลัก Upscale"})]}),i.jsxs("a",{href:Br.input480pUrl,target:"_blank",rel:"noreferrer",onClick:()=>ge("ok","เปิดโฟลเดอร์ 480p บน Google Drive"),className:"flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-lg border border-slate-700 bg-black/40 px-1.5 py-1.5 text-center leading-tight text-slate-200 sm:flex-row",children:[i.jsx(ns,{className:"h-3.5 w-3.5 shrink-0 text-[#8AD8E8]"}),i.jsx("span",{className:"whitespace-normal text-center leading-tight",children:"โฟลเดอร์ 480p"})]}),i.jsxs("a",{href:Br.output1080pUrl,target:"_blank",rel:"noreferrer",onClick:()=>ge("ok","เปิดโฟลเดอร์ 1080p บน Google Drive"),className:"flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-lg border border-slate-700 bg-black/40 px-1.5 py-1.5 text-center leading-tight text-slate-200 sm:flex-row",children:[i.jsx(ns,{className:"h-3.5 w-3.5 shrink-0 text-emerald-300"}),i.jsx("span",{className:"whitespace-normal text-center leading-tight",children:"โฟลเดอร์ 1080p"})]})]})]}),i.jsxs("section",{ref:we,className:"nexus-card space-y-3 p-4",children:[i.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[i.jsxs("div",{children:[i.jsx("h3",{className:"flex items-center gap-1.5 text-base font-bold text-slate-50",children:i.jsx("span",{children:"3. การ์ดปิดท้าย 9:16"})}),i.jsx("p",{className:"text-[11px] text-slate-400",children:"ปรับข้อความบทกวี ฟอนต์ สี เรืองแสง และแอนิเมชันไม่ซ้ำตอน"})]}),d.length>0&&i.jsx("select",{value:(y==null?void 0:y.id)||"",onChange:C=>gt(C.target.value),className:"atelier-input w-auto max-w-[160px] text-[11px]","aria-label":"เลือกตอนสำหรับการ์ดปิดท้าย",children:d.map(C=>i.jsx("option",{value:C.id,children:C.code},C.id))})]}),y&&i.jsxs("div",{className:"space-y-3",children:[i.jsxs("div",{className:"relative mx-auto aspect-[9/16] w-full max-w-[230px] overflow-hidden rounded-2xl border border-[#E4C08E]/35 bg-[#050811] shadow-2xl",children:[Ke&&i.jsx("img",{src:Ke,alt:"End Card Background",className:"h-full w-full object-cover opacity-80"}),i.jsx("div",{className:"pointer-events-none absolute inset-0",style:{background:`radial-gradient(circle at 50% 25%, ${y.epilogueGlow||"#F59E0B"}38, transparent 60%), linear-gradient(to top, rgba(3,6,12,0.94) 14%, rgba(3,6,12,0.28) 52%, rgba(3,6,12,0.12) 100%)`}}),i.jsx("div",{className:"absolute inset-x-0 bottom-[28%] px-3 text-center",style:{animation:`${ze.keyframe} ${ze.duration} ease both`},children:i.jsx("div",{className:"whitespace-pre-line text-sm italic leading-snug",style:{fontFamily:K,color:y.epilogueColor||"#FFE29A",textShadow:`0 0 14px ${y.epilogueGlow||"#F59E0B"}aa`},children:y.epilogueVerseEn||`Even in the longest night,
small paws guard the dawn.`})},H)]}),i.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-2",children:[i.jsxs("button",{type:"button",onClick:()=>oe(C=>C+1),className:"nexus-btn-fx inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#E4C08E]/35 bg-[#E4C08E]/10 px-3 text-[11px] font-semibold text-[#F4D7AD]",children:[i.jsx(eb,{className:"h-3 w-3"}),i.jsx("span",{children:"เล่นแอนิเมชันซ้ำ"})]}),i.jsxs("label",{className:"nexus-btn-fx inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-slate-700 bg-black/40 px-3 text-[11px] text-slate-200",children:[i.jsx(ai,{className:"h-3 w-3"}),i.jsx("span",{children:"เปลี่ยนพื้นหลัง"}),i.jsx("input",{type:"file",accept:"image/*",className:"hidden",onChange:C=>{var F;const b=(F=C.target.files)==null?void 0:F[0];b&&(st(URL.createObjectURL(b)),ge("ok","เปลี่ยนภาพพื้นหลังการ์ดปิดท้ายแล้ว"))}})]})]}),i.jsx("textarea",{rows:2,value:y.epilogueVerseEn||"",onChange:C=>ie(y.id,{epilogueVerseEn:C.target.value}),placeholder:"ข้อความบทกวีปิดท้าย (EN)",className:"atelier-input text-xs"}),i.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[i.jsxs("div",{children:[i.jsx("label",{className:"mb-1 block text-[10px] text-slate-400",children:"ฟอนต์ (ไม่ซ้ำตอน)"}),i.jsx("select",{value:ls.some(C=>C.label===be)?be:ls[0].label,onChange:C=>ie(y.id,{epilogueFont:C.target.value}),className:"atelier-input text-[11px]",children:ls.map(C=>i.jsx("option",{value:C.label,children:C.label},C.label))})]}),i.jsxs("div",{children:[i.jsx("label",{className:"mb-1 block text-[10px] text-slate-400",children:"แอนิเมชัน"}),i.jsx("select",{value:ze.id,onChange:C=>ie(y.id,{epilogueAnimation:C.target.value}),className:"atelier-input text-[11px]",children:Bu.map(C=>i.jsx("option",{value:C.id,children:C.label},C.id))})]})]}),Jt.length>0&&i.jsxs("div",{className:"flex items-center gap-1.5 rounded-lg border border-amber-400/35 bg-amber-500/10 px-2.5 py-1.5 text-[10px] text-amber-100",children:[i.jsx(Vr,{className:"h-3.5 w-3.5 shrink-0 text-amber-300"}),i.jsxs("span",{children:["ฟอนต์นี้ซ้ำกับตอน: ",Jt.map(C=>C.code).join(", ")," (แนะนำเลือกฟอนต์อื่นให้ไม่ซ้ำ)"]})]}),i.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[i.jsxs("label",{className:"flex items-center gap-2 rounded-xl border border-slate-800 bg-black/40 px-2.5 py-1.5 text-[11px] text-slate-300",children:[i.jsx("input",{type:"color",value:y.epilogueColor||"#FFE29A",onChange:C=>ie(y.id,{epilogueColor:C.target.value}),className:"h-6 w-7 cursor-pointer rounded bg-transparent"}),i.jsx("span",{children:"สีตัวอักษร"})]}),i.jsxs("label",{className:"flex items-center gap-2 rounded-xl border border-slate-800 bg-black/40 px-2.5 py-1.5 text-[11px] text-slate-300",children:[i.jsx("input",{type:"color",value:y.epilogueGlow||"#F59E0B",onChange:C=>ie(y.id,{epilogueGlow:C.target.value}),className:"h-6 w-7 cursor-pointer rounded bg-transparent"}),i.jsx("span",{children:"สีเรืองแสง"})]})]})]})]}),i.jsx(a1,{sectionRef:Re,styleProfileId:r,job:c,shotStates:u,conn:S,apiKey:T,webhookUrl:M,devMode:w,defaultModalEndpoint:h,endCardMeta:{enabled:!1,mode:"poetic_overlay",overlay_duration_sec:3,duration_sec:(y==null?void 0:y.endCardDurationSec)||5,verse:(y==null?void 0:y.epilogueVerseEn)||`Even in the longest night,
small paws guard the dawn.`,font_label:be,text_color:"#FFFFFF",glow_color:(y==null?void 0:y.epilogueGlow)||"#F59E0B",bg_image:Ke},onApplyDefaultEndpoint:C=>{g({...S,mode:"modal_http",endpoint:C}),ge("ok","ตั้งค่า Modal Endpoint ที่ Deploy ไว้แล้ว")},onChangeWebhookUrl:k,onGoToRenderTab:ee,onAppendLog:X,onNotify:ge})]})},Q_={import:0,render:1,review:2},Dh="anidirector_v4_style",kh="anidirector_v4_conn",cl="anidirector_v4_api_key",Oh="anidirector_v4_job",J_="anidirector_v4_webhook",Rh="anidirector_v4_notes",W_="anidirector_v4_effects",eh={mode:"modal_http",endpoint:ni,engineId:"comfyui_cinema_ensemble",qualityTier:"ultra_cinema_95",keyStorage:"local",autoChainLastFrame:!0,enableAnimeLora:!0,animeLoraStrength:.65,autoKeyframe:!0,foleyEngine:"mmaudio_v2"};function i1(){try{return $r(JSON.parse(Nh),"sample_guardian_cats.json")}catch{return{id:"job_init",title:"EP.04 • TEASER (15s)",episodeCode:"EP.04",mode:"teaser_15s",globalPrompt:"",negativePrompt:"",retentionHooks:[],shots:[{id:"shot_init_1",order:1,camera:"Opening Hook",prompt:"",negativePrompt:"",durationSec:5,imageRef:"",audioCue:""}],sourceName:"empty.json",importedAt:new Date().toISOString()}}}function s1(){try{if(window.localStorage.getItem(Dh)==="ai_short_drama_real")return"ai_short_drama_real"}catch{}return"guardian_cats_2d"}function th(){try{const r=window.localStorage.getItem(kh);if(!r)return eh;const c=JSON.parse(r),d=c.mode==="runpod_serverless"||c.mode==="custom_comfyui"?c.mode:"modal_http",u=c.keyStorage==="session"?"session":"local",m=typeof c.endpoint=="string"?c.endpoint:"",p=c.qualityTier==="fast_draft"||c.qualityTier==="cinema_pro"?c.qualityTier:"ultra_cinema_95",S=Number(c.animeLoraStrength),T=c.foleyEngine==="hunyuan_foley_xl"?"hunyuan_foley_xl":"mmaudio_v2";return{mode:d,endpoint:d==="modal_http"&&!m.trim()?ni:m,engineId:c.engineId||"comfyui_cinema_ensemble",qualityTier:p,keyStorage:u,autoChainLastFrame:typeof c.autoChainLastFrame=="boolean"?c.autoChainLastFrame:!0,enableAnimeLora:typeof c.enableAnimeLora=="boolean"?c.enableAnimeLora:!0,animeLoraStrength:Number.isFinite(S)&&S>=0&&S<=1?S:.65,autoKeyframe:typeof c.autoKeyframe=="boolean"?c.autoKeyframe:!0,foleyEngine:T}}catch{return eh}}function r1(r){try{return r==="session"?window.sessionStorage.getItem(cl)||"":window.localStorage.getItem(cl)||window.sessionStorage.getItem(cl)||""}catch{return""}}function ah(){try{const r=window.localStorage.getItem(Oh);if(!r)return null;const c=JSON.parse(r);if(c&&Array.isArray(c.shots)&&c.shots.length>0)return c}catch{}return null}function o1(){try{const r=window.localStorage.getItem(Rh);if(!r)return[];const c=JSON.parse(r);return Array.isArray(c)?c:[]}catch{return[]}}function c1(r,c){let d=r.replace(/Bearer\s+[A-Za-z0-9._-]+/gi,"Bearer [REDACTED]");const u=c.trim();return u.length>=6&&(d=d.split(u).join("[REDACTED]")),d}function u1(){const[r,c]=U.useState("import"),[d,u]=U.useState(!0),[m,p]=U.useState([]),[S,T]=U.useState([]),[M,w]=U.useState(()=>s1()),[h,g]=U.useState(()=>ah()||i1()),[k,X]=U.useState(()=>th()),[P,Z]=U.useState(()=>r1(th().keyStorage)),[$,O]=U.useState(()=>{try{return window.localStorage.getItem(J_)||""}catch{return""}}),[q,W]=U.useState("manual"),[ie,ee]=U.useState("นำเข้าไฟล์ด้วยตนเอง (ยังไม่เชื่อม Apps Script)"),[ge,re]=U.useState({state:"idle",detail:"ยังไม่ทดสอบการเชื่อมต่อ"}),[ue,Ae]=U.useState({}),[we,Re]=U.useState(()=>o1()),[Te,ce]=U.useState(0),[Ye,Ee]=U.useState([]),[Y,de]=U.useState(!1),ne=U.useRef(!1),[Oe,Q]=U.useState(!1),[fe,He]=U.useState(()=>{try{return window.localStorage.getItem(W_)!=="0"}catch{return!0}}),[Ze,x]=U.useState(null),[I,le]=U.useState("forward"),[J,he]=U.useState(!1),[te,ye]=U.useState(()=>mh()),[se,xe]=U.useState(0),[tt,_t]=U.useState(null),ht=U.useRef(null),gt=U.useRef(null),y=U.useCallback((V,be)=>{te&&(V==="ok"?Hr():db()),_t({type:V,text:be}),ht.current&&window.clearTimeout(ht.current),ht.current=window.setTimeout(()=>{_t(K=>(K==null?void 0:K.text)===be?null:K)},3600)},[te]),H=U.useCallback(V=>{if(V===r)return;const be=Q_[r],K=Q_[V];le(K>=be?"forward":"back"),te&&(ss(),ub(be,K)),fe&&(x({id:Date.now(),from:r,to:V}),gt.current&&window.clearTimeout(gt.current),gt.current=window.setTimeout(()=>{x(null)},520)),c(V),window.scrollTo({top:0,behavior:"smooth"})},[r,te,fe]),oe=U.useCallback((V,be)=>{const K=new Date,ze=`${String(K.getHours()).padStart(2,"0")}:${String(K.getMinutes()).padStart(2,"0")}:${String(K.getSeconds()).padStart(2,"0")}`;Ee(Ke=>[{id:`log_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,5)}`,at:ze,label:V,text:Zr(c1(be,P))},...Ke].slice(0,30))},[P]);U.useEffect(()=>{let V=!0;return qr.bootstrap().then(be=>{if(!V)return;const K=be.episodes||[],ze=be.sequences||[];if(p(K),T(ze),!ah()&&K.length>0){const Ke=K.find(We=>We.id==="ep_drive_EP04_TRAILER_15S")||K.find(We=>We.code.includes("EP.04"))||K[0],Jt=ze.find(We=>We.episodeId===Ke.id)||ze.find(We=>We.episodeCode===Ke.code);Jt&&Jt.shots.length>0&&g(ed(Ke,Jt,Ke.driveSourceFileName||`${Ke.code}.json`))}}).catch(()=>{}).finally(()=>{V&&u(!1)}),()=>{V=!1}},[]),U.useEffect(()=>{try{window.localStorage.setItem(Dh,M)}catch{}},[M]),U.useEffect(()=>{try{window.localStorage.setItem(kh,JSON.stringify(k))}catch{}},[k]),U.useEffect(()=>{try{window.localStorage.setItem(J_,$)}catch{}},[$]),U.useEffect(()=>{try{window.localStorage.setItem(Rh,JSON.stringify(we))}catch{}},[we]),U.useEffect(()=>{try{const V=K=>K&&K.startsWith("data:")&&K.length>12e4?"":K||"",be={...h,characterAnchorImage:V(h.characterAnchorImage),shots:h.shots.map(K=>({...K,imageRef:V(K.imageRef),lastFrameRef:V(K.lastFrameRef)}))};window.localStorage.setItem(Oh,JSON.stringify(be))}catch{}},[h]),U.useEffect(()=>{try{window.localStorage.setItem(W_,fe?"1":"0")}catch{}},[fe]);function Ie(V,be){try{be==="local"?(window.sessionStorage.removeItem(cl),V?window.localStorage.setItem(cl,V):window.localStorage.removeItem(cl)):(window.localStorage.removeItem(cl),V?window.sessionStorage.setItem(cl,V):window.sessionStorage.removeItem(cl))}catch{}}function st(V){Z(V),Ie(V,k.keyStorage)}function xt(V){X(be=>({...be,keyStorage:V})),Ie(P,V),y("ok",V==="local"?"ย้ายที่เก็บ API Key ไปที่ localStorage (บันทึกในเครื่อง)":"ย้ายที่เก็บ API Key ไปที่ sessionStorage (ลบเมื่อปิดแท็บ)")}function rt(V){w(V),y("ok",`สลับเป็นโปรไฟล์: ${os[V].label}`)}function E(){const V=!te;ye(V),rb(V),V&&(ss(),Hr())}function G(){const V=!fe;He(V),y("ok",V?"เปิดเอฟเฟกต์ Living Nexus แล้ว":"ปิดเอฟเฟกต์ Living Nexus แล้ว (โหมดประหยัดแบต)")}function Se(V,be){p(K=>K.map(ze=>ze.id===V?{...ze,...be}:ze)),qr.updateEpisode(V,be).catch(()=>{})}async function Ce(V,be){const K=h.shots[V];if(!K)return{ok:!1};const ze=Yu(k,P);if(ze)return oe(`PRECHECK FAIL (Shot ${V+1})`,ze),Ae(C=>({...C,[K.id]:{...C[K.id],status:"error",error:ze,updatedAt:new Date().toISOString()}})),y("err",ze),{ok:!1};const Ke=we.filter(C=>C.shotId===K.id&&!C.resolved).map(C=>`[Fix at ${C.timecodeSec}s - ${C.category}]: ${C.text}`),Jt=Ke.length>0?{...h,shots:h.shots.map((C,b)=>b===V?{...C,prompt:`${C.prompt}
Revision Notes:
${Ke.join(`
`)}`}:C)}:h,We=cs(h,m),Et=uh(We||{code:h.episodeCode,targetDurationSec:Pr(h)},void 0,{engineId:k.engineId,clipLengthSec:Math.min(20,K.durationSec),enableFoleyAudio:!0,enableAceStepBgm:!0,enableStrategicSilence:!1,enableAutoChaining:k.autoChainLastFrame,enableRealEsrgan1080p:!0,enableComfyLineartPass:!0,enableRife24fpsLock:!0,enableAutoQcRetake:!0}),fl=Sh(Jt,V,M,k.engineId,be,k.qualityTier,{autoChainLastFrame:k.autoChainLastFrame,enableAnimeLora:k.enableAnimeLora,animeLoraStrength:k.animeLoraStrength,autoKeyframe:k.autoKeyframe,foleyEngine:k.foleyEngine});Ae(C=>({...C,[K.id]:{status:"submitting",elapsedSec:0,error:void 0,updatedAt:new Date().toISOString()}}));const Na=Date.now();try{const C=await Cb(k,P,fl,Et);oe(`SUBMIT OK Shot ${V+1} (${Bl[k.mode]})`,C.raw),Ae(pe=>({...pe,[K.id]:{status:"running",remoteId:C.remoteId,elapsedSec:0,updatedAt:new Date().toISOString()}}));const b=Na+900*1e3;for(;Date.now()<b;){if(ne.current)return Ae(Qe=>({...Qe,[K.id]:{...Qe[K.id],status:"idle",error:"หยุดคิวโดยผู้ใช้"}})),{ok:!1};await new Promise(Qe=>window.setTimeout(Qe,3e3));const pe=Math.round((Date.now()-Na)/1e3),Pe=await Db(k,P,C.remoteId);if(Pe.state==="done"&&Pe.videoUrl)return oe(`DONE Shot ${V+1} (${pe}s)`,Pe.raw),Ae(Qe=>({...Qe,[K.id]:{status:"done",remoteId:C.remoteId,videoUrl:Pe.videoUrl,lastFrameUrl:Pe.lastFrameUrl||"",elapsedSec:pe,updatedAt:new Date().toISOString()}})),te&&_h(),{ok:!0,videoUrl:Pe.videoUrl,lastFrameUrl:Pe.lastFrameUrl||""};if(Pe.state==="error"){const Qe=Pe.error||"Worker reported error";return oe(`FAIL Shot ${V+1}`,Pe.raw),Ae(Ot=>({...Ot,[K.id]:{status:"error",remoteId:C.remoteId,error:Qe,elapsedSec:pe,updatedAt:new Date().toISOString()}})),y("err",`Shot ${V+1} ผิดพลาด: ${Qe}`),{ok:!1}}Ae(Qe=>({...Qe,[K.id]:{...Qe[K.id],status:"running",elapsedSec:pe,updatedAt:new Date().toISOString()}}))}const F="หมดเวลารอผลเรนเดอร์ (15 นาที)";return oe(`TIMEOUT Shot ${V+1}`,F),Ae(pe=>({...pe,[K.id]:{status:"error",remoteId:C.remoteId,error:F}})),y("err",`Shot ${V+1}: ${F}`),{ok:!1}}catch(C){const b=C instanceof Error?C.message:String(C),F=(C==null?void 0:C.raw)||b;return oe(`ERROR Shot ${V+1} (${Bl[k.mode]})`,F),Ae(pe=>({...pe,[K.id]:{status:"error",error:b,updatedAt:new Date().toISOString()}})),y("err",`Shot ${V+1}: ${b}`),{ok:!1}}}async function ut(V){var Ke;if(Y)return;ne.current=!1,c("render");const be=V>0?h.shots[V-1]:null,K=be&&k.autoChainLastFrame&&((Ke=ue[be.id])==null?void 0:Ke.lastFrameUrl)||null;y("ok",`เริ่มเรนเดอร์ Shot ${V+1} บน ${Bl[k.mode]}...`),(await Ce(V,K)).ok&&y("ok",`เรนเดอร์ Shot ${V+1} เสร็จแล้ว — ดูคลิปได้ในแท็บ 3`)}async function Me(){const V=Yu(k,P);if(V){oe("PRECHECK FAIL",V),y("err",V);return}ne.current=!1,de(!0),y("ok",`เริ่มคิวเรนเดอร์ ${h.shots.length} ช็อต บน ${Bl[k.mode]}`);let be=null,K=0;for(let ze=0;ze<h.shots.length&&!ne.current;ze++){const Ke=await Ce(ze,k.autoChainLastFrame?be:null);if(!Ke.ok)break;K+=1,k.autoChainLastFrame&&Ke.lastFrameUrl&&(be=Ke.lastFrameUrl)}de(!1),ne.current?y("err","หยุดคิวเรนเดอร์แล้ว"):K===h.shots.length&&y("ok",`เรนเดอร์ครบทั้ง ${K} ช็อตแล้ว! ไปตรวจในแท็บ 3 ได้เลย`)}function kt(){ne.current=!0,y("ok","กำลังส่งคำสั่งหยุดคิว...")}const at=U.useMemo(()=>h.shots.filter(V=>{var be;return!!((be=ue[V.id])!=null&&be.videoUrl)}).length,[h.shots,ue]);return i.jsxs("div",{"data-studio-theme":"twilight","data-effects":fe?"on":"off",className:"atelier-canvas relative min-h-screen overflow-x-hidden text-slate-100",children:[i.jsx(Lb,{effectsEnabled:fe}),Oe?i.jsxs(i.Fragment,{children:[i.jsx("header",{className:"sticky top-0 z-30 border-b border-[#8AD8E8]/15 bg-[#040811]/88 backdrop-blur-xl",children:i.jsxs("div",{className:"mx-auto max-w-[560px] space-y-2 px-2.5 py-2 sm:px-3 md:max-w-3xl",children:[i.jsxs("div",{className:"flex items-center justify-between gap-1.5",children:[i.jsxs("button",{type:"button",onClick:()=>{te&&(ss(),cb()),Q(!1)},title:"กลับหน้าลูกแก้ว Living Nexus & System Check 13/13",className:"flex min-w-0 items-center gap-1.5 text-left sm:gap-2",children:[i.jsx(Th,{size:"xs",active:fe,pulse:fe}),i.jsx("div",{className:"min-w-0",children:i.jsxs("div",{className:"flex items-center gap-1",children:[i.jsx("span",{className:"truncate text-xs font-bold tracking-tight text-slate-50 sm:text-sm",children:"AniDirector OS"}),i.jsxs("span",{className:"shrink-0 rounded-full border border-[#8AD8E8]/35 bg-[#8AD8E8]/12 px-1.5 py-0.5 font-mono text-[8.5px] font-bold text-[#8AD8E8] sm:text-[9px]",children:["v",Ea]})]})})]}),i.jsxs("div",{className:"flex shrink-0 items-center gap-1",children:[i.jsx(Ch,{onNotify:y}),i.jsx("button",{type:"button","aria-label":"เปิด/ปิดเอฟเฟกต์ Living Nexus",title:fe?"ปิดเอฟเฟกต์ Living Nexus":"เปิดเอฟเฟกต์ Living Nexus",onClick:G,className:`nexus-btn-fx flex h-7 w-7 items-center justify-center rounded-lg border sm:h-8 sm:w-8 ${fe?"border-[#E4C08E]/55 bg-[#E4C08E]/15 text-[#F4D7AD]":"border-slate-700/70 bg-black/40 text-slate-400"}`,children:i.jsx(fn,{className:"h-3 w-3 sm:h-3.5 sm:w-3.5"})}),i.jsx("button",{type:"button","aria-label":"เช็กอัปเดต",title:"เช็กอัปเดต",onClick:()=>xe(V=>V+1),className:"nexus-btn-fx flex h-7 w-7 items-center justify-center rounded-lg border border-slate-700/70 bg-black/40 text-slate-300 sm:h-8 sm:w-8",children:i.jsx(Il,{className:"h-3 w-3 sm:h-3.5 sm:w-3.5"})}),i.jsx("button",{type:"button","aria-label":te?"ปิดเสียง":"เปิดเสียง",title:te?"ปิดเสียง":"เปิดเสียง",onClick:E,className:"nexus-btn-fx flex h-7 w-7 items-center justify-center rounded-lg border border-slate-700/70 bg-black/40 text-slate-300 sm:h-8 sm:w-8",children:te?i.jsx(lb,{className:"h-3 w-3 text-[#8AD8E8] sm:h-3.5 sm:w-3.5"}):i.jsx(nb,{className:"h-3 w-3 sm:h-3.5 sm:w-3.5"})}),i.jsxs("button",{type:"button","aria-label":"โหมดนักพัฒนา",title:"โหมดนักพัฒนา (แสดง FFmpeg ดิบ)",onClick:()=>{he(V=>!V),y("ok",J?"ปิดโหมดนักพัฒนาแล้ว":"เปิดโหมดนักพัฒนาแล้ว")},className:`nexus-btn-fx flex h-7 w-7 items-center justify-center gap-1 rounded-lg border text-[10px] font-bold sm:h-8 sm:w-auto sm:px-2 ${J?"border-[#E4C08E] bg-[#E4C08E]/20 text-[#F4D7AD]":"border-slate-700/70 bg-black/40 text-slate-400"}`,children:[i.jsx(Qu,{className:"h-3 w-3 sm:h-3.5 sm:w-3.5"}),i.jsx("span",{className:"hidden sm:inline",children:"Dev"})]})]})]}),i.jsx("div",{className:"grid grid-cols-2 gap-1.5",children:["guardian_cats_2d","ai_short_drama_real"].map(V=>{const be=os[V],K=M===V,[ze,Ke]=be.label.split("•").map(Jt=>Jt.trim());return i.jsxs("button",{type:"button",onClick:()=>rt(V),className:`nexus-btn-fx flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border px-2 py-1 text-center transition ${K?V==="guardian_cats_2d"?"border-[#E4C08E] bg-[#E4C08E]/18 text-[#F4D7AD]":"border-[#8AD8E8] bg-[#8AD8E8]/18 text-[#DDF6FB]":"border-slate-800 bg-black/35 text-slate-400 hover:border-slate-600"}`,children:[i.jsx(fn,{className:"h-3 w-3 shrink-0"}),i.jsxs("span",{className:"leading-tight",children:[i.jsx("span",{className:"block text-[11px] font-bold",children:ze}),Ke&&i.jsx("span",{className:"block text-[9px] font-medium opacity-80",children:Ke})]})]},V)})})]})}),i.jsx("main",{className:"relative z-10 mx-auto max-w-[560px] px-3 pb-28 pt-3 md:max-w-3xl",children:i.jsx("div",{style:fe?{animation:`${I==="forward"?"stepSlideForward":"stepSlideBack"} 0.34s cubic-bezier(0.22, 1, 0.36, 1) both`}:void 0,children:d?i.jsxs("div",{className:"nexus-card flex min-h-[260px] flex-col items-center justify-center gap-3 p-6 text-center",children:[i.jsx(ia,{className:"h-6 w-6 animate-spin text-[#8AD8E8]"}),i.jsxs("div",{className:"text-xs text-slate-300",children:["กำลังเปิด AniDirector OS v",Ea,"..."]})]}):r==="import"?i.jsx(Zb,{styleProfileId:M,job:h,episodes:m,sequences:S,webhookUrl:$,bridgeStatus:q,bridgeDetail:ie,onChangeJob:g,onChangeWebhookUrl:O,onChangeBridgeStatus:(V,be)=>{W(V),ee(be)},onNotify:y,onNextTab:()=>H("render")}):r==="render"?i.jsx(Yb,{styleProfileId:M,job:h,episodes:m,conn:k,connStatus:ge,apiKey:P,shotStates:ue,isRenderingAll:Y,rawLogs:Ye,devMode:J,onChangeConn:X,onChangeConnStatus:re,onChangeJob:g,onChangeApiKey:st,onSwitchKeyStorage:xt,onAppendLog:oe,onClearLogs:()=>{Ee([]),y("ok","ล้าง Raw Error Log แล้ว")},onRenderAll:Me,onStopRender:kt,onRenderSingleShot:ut,onOpenReviewShot:V=>{ce(V),H("review")},onNotify:y}):i.jsx(n1,{styleProfileId:M,job:h,episodes:m,shotStates:ue,selectedReviewIndex:Te,shotNotes:we,conn:k,apiKey:P,webhookUrl:$,devMode:J,defaultModalEndpoint:ni,onChangeConn:X,onChangeWebhookUrl:O,onAppendLog:oe,onSelectReviewIndex:ce,onAttachLocalVideo:(V,be)=>{Ae(K=>({...K,[V]:{...K[V],status:"done",videoUrl:be,updatedAt:new Date().toISOString()}})),y("ok","แนบไฟล์วิดีโอ .mp4 ในตัวเล่นพรีวิวแล้ว")},onRegenerateShot:ut,onAddNote:V=>{const be={...V,id:`note_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,5)}`,resolved:!1,createdAt:new Date().toISOString()};Re(K=>[be,...K]),y("ok",`เพิ่มโน้ตที่ ${V.timecodeSec}s แล้ว`)},onToggleNote:V=>{Re(be=>be.map(K=>K.id===V?{...K,resolved:!K.resolved}:K)),y("ok","อัปเดตสถานะโน้ตแล้ว")},onDeleteNote:V=>{Re(be=>be.filter(K=>K.id!==V)),y("ok","ลบโน้ตแล้ว")},onUpdateEpisode:Se,onGoToRenderTab:()=>H("render"),onNotify:y})},r)}),i.jsx("nav",{"aria-label":"เมนูหลัก 3 แท็บ",className:"fixed inset-x-0 bottom-0 z-40 border-t border-[#8AD8E8]/20 bg-[#040811]/94 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl",children:i.jsxs("div",{className:"mx-auto grid max-w-[560px] grid-cols-3 gap-1 px-2 py-1.5 md:max-w-3xl",children:[i.jsxs("button",{type:"button",onClick:()=>H("import"),className:`nexus-btn-fx flex min-h-[50px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-bold transition ${r==="import"?"bg-[#8AD8E8]/18 text-[#DDF6FB]":"text-slate-400 hover:text-slate-200"}`,children:[i.jsx(Iu,{className:"h-4 w-4"}),i.jsx("span",{children:"รับงาน"})]}),i.jsxs("button",{type:"button",onClick:()=>H("render"),className:`nexus-btn-fx relative flex min-h-[50px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-bold transition ${r==="render"?"bg-[#E4C08E]/18 text-[#F4D7AD]":"text-slate-400 hover:text-slate-200"}`,children:[Y?i.jsx(ia,{className:"h-4 w-4 animate-spin"}):i.jsx(Yx,{className:"h-4 w-4"}),i.jsx("span",{children:"เรนเดอร์"})]}),i.jsxs("button",{type:"button",onClick:()=>H("review"),className:`nexus-btn-fx relative flex min-h-[50px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-bold transition ${r==="review"?"bg-emerald-500/18 text-emerald-100":"text-slate-400 hover:text-slate-200"}`,children:[i.jsx(Ju,{className:"h-4 w-4"}),i.jsx("span",{children:"ตรวจ & ส่งออก"}),at>0&&i.jsx("span",{className:"absolute right-3 top-1.5 rounded-full bg-emerald-400 px-1.5 py-0.2 font-mono text-[9px] font-bold text-slate-950",children:at})]})]})}),i.jsx(zb,{transition:Ze,effectsEnabled:fe})]}):i.jsx(Vb,{effectsEnabled:fe,soundEnabled:te,onNotify:y,onAwaken:()=>{Q(!0),y("ok","ปลุกระบบ Living Nexus พร้อมใช้งาน 3 แท็บแล้ว")}}),tt&&i.jsxs("div",{role:"status",className:`fixed inset-x-3 bottom-20 z-50 mx-auto flex max-w-[460px] items-center gap-2 rounded-2xl border px-3.5 py-2.5 text-xs font-semibold shadow-2xl backdrop-blur-xl ${tt.type==="ok"?"border-emerald-400/45 bg-[#061816]/95 text-emerald-100":"border-rose-400/50 bg-[#1B0910]/95 text-rose-100"}`,children:[tt.type==="ok"?i.jsx(Gl,{className:"h-4 w-4 shrink-0 text-emerald-300"}):i.jsx(qx,{className:"h-4 w-4 shrink-0 text-rose-300"}),i.jsx("span",{className:"min-w-0 flex-1 leading-snug",children:tt.text})]}),i.jsx(Ib,{soundEnabled:te,manualCheckSeq:se,onCheckFeedback:V=>y("ok",V)})]})}Lx.createRoot(document.getElementById("root")).render(i.jsx(jx.StrictMode,{children:i.jsx(u1,{})}));
