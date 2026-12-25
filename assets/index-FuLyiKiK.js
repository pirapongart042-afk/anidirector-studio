var $x=Object.defineProperty;var Yx=(i,o,u)=>o in i?$x(i,o,{enumerable:!0,configurable:!0,writable:!0,value:u}):i[o]=u;var Y_=(i,o,u)=>Yx(i,typeof o!="symbol"?o+"":o,u);(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const p of document.querySelectorAll('link[rel="modulepreload"]'))c(p);new MutationObserver(p=>{for(const m of p)if(m.type==="childList")for(const x of m.addedNodes)x.tagName==="LINK"&&x.rel==="modulepreload"&&c(x)}).observe(document,{childList:!0,subtree:!0});function u(p){const m={};return p.integrity&&(m.integrity=p.integrity),p.referrerPolicy&&(m.referrerPolicy=p.referrerPolicy),p.crossOrigin==="use-credentials"?m.credentials="include":p.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function c(p){if(p.ep)return;p.ep=!0;const m=u(p);fetch(p.href,m)}})();function k0(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var Qd={exports:{}},Ar={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var X_;function Xx(){if(X_)return Ar;X_=1;var i=Symbol.for("react.transitional.element"),o=Symbol.for("react.fragment");function u(c,p,m){var x=null;if(m!==void 0&&(x=""+m),p.key!==void 0&&(x=""+p.key),"key"in p){m={};for(var w in p)w!=="key"&&(m[w]=p[w])}else m=p;return p=m.ref,{$$typeof:i,type:c,key:x,ref:p!==void 0?p:null,props:m}}return Ar.Fragment=o,Ar.jsx=u,Ar.jsxs=u,Ar}var K_;function Kx(){return K_||(K_=1,Qd.exports=Xx()),Qd.exports}var s=Kx(),Wd={exports:{}},Ce={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var J_;function Jx(){if(J_)return Ce;J_=1;var i=Symbol.for("react.transitional.element"),o=Symbol.for("react.portal"),u=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),p=Symbol.for("react.profiler"),m=Symbol.for("react.consumer"),x=Symbol.for("react.context"),w=Symbol.for("react.forward_ref"),j=Symbol.for("react.suspense"),v=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),h=Symbol.for("react.activity"),A=Symbol.for("react.view_transition"),K=Symbol.iterator;function q(_){return _===null||typeof _!="object"?null:(_=K&&_[K]||_["@@iterator"],typeof _=="function"?_:null)}var Z={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},$=Object.assign,R={};function I(_,z,Y){this.props=_,this.context=z,this.refs=R,this.updater=Y||Z}I.prototype.isReactComponent={},I.prototype.setState=function(_,z){if(typeof _!="object"&&typeof _!="function"&&_!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,_,z,"setState")},I.prototype.forceUpdate=function(_){this.updater.enqueueForceUpdate(this,_,"forceUpdate")};function W(){}W.prototype=I.prototype;function X(_,z,Y){this.props=_,this.context=z,this.refs=R,this.updater=Y||Z}var ae=X.prototype=new W;ae.constructor=X,$(ae,I.prototype),ae.isPureReactComponent=!0;var fe=Array.isArray;function le(){}var ue={H:null,A:null,T:null,S:null},Re=Object.prototype.hasOwnProperty;function Te(_,z,Y){var ne=Y.ref;return{$$typeof:i,type:_,key:z,ref:ne!==void 0?ne:null,props:Y}}function Fe(_,z){return Te(_.type,z,_.props)}function Oe(_){return typeof _=="object"&&_!==null&&_.$$typeof===i}function xe(_){var z={"=":"=0",":":"=2"};return"$"+_.replace(/[=:]/g,function(Y){return z[Y]})}var Me=/\/+/g;function Le(_,z){return typeof _=="object"&&_!==null&&_.key!=null?xe(""+_.key):z.toString(36)}function ee(_){switch(_.status){case"fulfilled":return _.value;case"rejected":throw _.reason;default:switch(typeof _.status=="string"?_.then(le,le):(_.status="pending",_.then(function(z){_.status==="pending"&&(_.status="fulfilled",_.value=z)},function(z){_.status==="pending"&&(_.status="rejected",_.reason=z)})),_.status){case"fulfilled":return _.value;case"rejected":throw _.reason}}throw _}function ce(_,z,Y,ne,ye){var oe=typeof _;(oe==="undefined"||oe==="boolean")&&(_=null);var J=!1;if(_===null)J=!0;else switch(oe){case"bigint":case"string":case"number":J=!0;break;case"object":switch(_.$$typeof){case i:case o:J=!0;break;case g:return J=_._init,ce(J(_._payload),z,Y,ne,ye)}}if(J)return ye=ye(_),J=ne===""?"."+Le(_,0):ne,fe(ye)?(Y="",J!=null&&(Y=J.replace(Me,"$&/")+"/"),ce(ye,z,Y,"",function(tt){return tt})):ye!=null&&(Oe(ye)&&(ye=Fe(ye,Y+(ye.key==null||_&&_.key===ye.key?"":(""+ye.key).replace(Me,"$&/")+"/")+J)),z.push(ye)),1;J=0;var Q=ne===""?".":ne+":";if(fe(_))for(var me=0;me<_.length;me++)ne=_[me],oe=Q+Le(ne,me),J+=ce(ne,z,Y,oe,ye);else if(me=q(_),typeof me=="function")for(_=me.call(_),me=0;!(ne=_.next()).done;)ne=ne.value,oe=Q+Le(ne,me++),J+=ce(ne,z,Y,oe,ye);else if(oe==="object"){if(typeof _.then=="function")return ce(ee(_),z,Y,ne,ye);throw z=String(_),Error("Objects are not valid as a React child (found: "+(z==="[object Object]"?"object with keys {"+Object.keys(_).join(", ")+"}":z)+"). If you meant to render a collection of children, use an array instead.")}return J}function se(_,z,Y){if(_==null)return _;var ne=[],ye=0;return ce(_,ne,"","",function(oe){return z.call(Y,oe,ye++)}),ne}function je(_){if(_._status===-1){var z=_._result,Y=z();Y.then(function(ne){(_._status===0||_._status===-1)&&(_._status=1,_._result=ne,Y.status===void 0&&(Y.status="fulfilled",Y.value=ne))},function(ne){(_._status===0||_._status===-1)&&(_._status=2,_._result=ne,Y.status===void 0&&(Y.status="rejected",Y.reason=ne))}),_._status===-1&&(_._status=0,_._result=Y)}if(_._status===1)return _._result.default;throw _._result}var ie=typeof reportError=="function"?reportError:function(_){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var z=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof _=="object"&&_!==null&&typeof _.message=="string"?String(_.message):String(_),error:_});if(!window.dispatchEvent(z))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",_);return}console.error(_)};function Ue(_){var z=ue.T,Y={};Y.types=z!==null?z.types:null,ue.T=Y;try{var ne=_(),ye=ue.S;ye!==null&&ye(Y,ne),typeof ne=="object"&&ne!==null&&typeof ne.then=="function"&&ne.then(le,ie)}catch(oe){ie(oe)}finally{z!==null&&Y.types!==null&&(z.types=Y.types),ue.T=z}}function Ve(_){var z=ue.T;if(z!==null){var Y=z.types;Y===null?z.types=[_]:Y.indexOf(_)===-1&&Y.push(_)}else Ue(Ve.bind(null,_))}var De={map:se,forEach:function(_,z,Y){se(_,function(){z.apply(this,arguments)},Y)},count:function(_){var z=0;return se(_,function(){z++}),z},toArray:function(_){return se(_,function(z){return z})||[]},only:function(_){if(!Oe(_))throw Error("React.Children.only expected to receive a single React element child.");return _}};return Ce.Activity=h,Ce.Children=De,Ce.Component=I,Ce.Fragment=u,Ce.Profiler=p,Ce.PureComponent=X,Ce.StrictMode=c,Ce.Suspense=j,Ce.ViewTransition=A,Ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ue,Ce.__COMPILER_RUNTIME={__proto__:null,c:function(_){return ue.H.useMemoCache(_)}},Ce.addTransitionType=Ve,Ce.cache=function(_){return function(){return _.apply(null,arguments)}},Ce.cacheSignal=function(){return null},Ce.cloneElement=function(_,z,Y){if(_==null)throw Error("The argument must be a React element, but you passed "+_+".");var ne=$({},_.props),ye=_.key;if(z!=null)for(oe in z.key!==void 0&&(ye=""+z.key),z)!Re.call(z,oe)||oe==="key"||oe==="__self"||oe==="__source"||oe==="ref"&&z.ref===void 0||(ne[oe]=z[oe]);var oe=arguments.length-2;if(oe===1)ne.children=Y;else if(1<oe){for(var J=Array(oe),Q=0;Q<oe;Q++)J[Q]=arguments[Q+2];ne.children=J}return Te(_.type,ye,ne)},Ce.createContext=function(_){return _={$$typeof:x,_currentValue:_,_currentValue2:_,_threadCount:0,Provider:null,Consumer:null},_.Provider=_,_.Consumer={$$typeof:m,_context:_},_},Ce.createElement=function(_,z,Y){var ne,ye={},oe=null;if(z!=null)for(ne in z.key!==void 0&&(oe=""+z.key),z)Re.call(z,ne)&&ne!=="key"&&ne!=="__self"&&ne!=="__source"&&(ye[ne]=z[ne]);var J=arguments.length-2;if(J===1)ye.children=Y;else if(1<J){for(var Q=Array(J),me=0;me<J;me++)Q[me]=arguments[me+2];ye.children=Q}if(_&&_.defaultProps)for(ne in J=_.defaultProps,J)ye[ne]===void 0&&(ye[ne]=J[ne]);return Te(_,oe,ye)},Ce.createRef=function(){return{current:null}},Ce.forwardRef=function(_){return{$$typeof:w,render:_}},Ce.isValidElement=Oe,Ce.lazy=function(_){return{$$typeof:g,_payload:{_status:-1,_result:_},_init:je}},Ce.memo=function(_,z){return{$$typeof:v,type:_,compare:z===void 0?null:z}},Ce.startTransition=Ue,Ce.unstable_useCacheRefresh=function(){return ue.H.useCacheRefresh()},Ce.use=function(_){return ue.H.use(_)},Ce.useActionState=function(_,z,Y){return ue.H.useActionState(_,z,Y)},Ce.useCallback=function(_,z){return ue.H.useCallback(_,z)},Ce.useContext=function(_){return ue.H.useContext(_)},Ce.useDebugValue=function(){},Ce.useDeferredValue=function(_,z){return ue.H.useDeferredValue(_,z)},Ce.useEffect=function(_,z){return ue.H.useEffect(_,z)},Ce.useEffectEvent=function(_){return ue.H.useEffectEvent(_)},Ce.useId=function(){return ue.H.useId()},Ce.useImperativeHandle=function(_,z,Y){return ue.H.useImperativeHandle(_,z,Y)},Ce.useInsertionEffect=function(_,z){return ue.H.useInsertionEffect(_,z)},Ce.useLayoutEffect=function(_,z){return ue.H.useLayoutEffect(_,z)},Ce.useMemo=function(_,z){return ue.H.useMemo(_,z)},Ce.useOptimistic=function(_,z){return ue.H.useOptimistic(_,z)},Ce.useReducer=function(_,z,Y){return ue.H.useReducer(_,z,Y)},Ce.useRef=function(_){return ue.H.useRef(_)},Ce.useState=function(_){return ue.H.useState(_)},Ce.useSyncExternalStore=function(_,z,Y){return ue.H.useSyncExternalStore(_,z,Y)},Ce.useTransition=function(){return ue.H.useTransition()},Ce.version="19.3.1",Ce}var Z_;function ju(){return Z_||(Z_=1,Wd.exports=Jx()),Wd.exports}var y=ju();const Zx=k0(y);var eu={exports:{}},Tr={},tu={exports:{}},au={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Q_;function Qx(){return Q_||(Q_=1,(function(i){function o(ee,ce){var se=ee.length;ee.push(ce);e:for(;0<se;){var je=se-1>>>1,ie=ee[je];if(0<p(ie,ce))ee[je]=ce,ee[se]=ie,se=je;else break e}}function u(ee){return ee.length===0?null:ee[0]}function c(ee){if(ee.length===0)return null;var ce=ee[0],se=ee.pop();if(se!==ce){ee[0]=se;e:for(var je=0,ie=ee.length,Ue=ie>>>1;je<Ue;){var Ve=2*(je+1)-1,De=ee[Ve],_=Ve+1,z=ee[_];if(0>p(De,se))_<ie&&0>p(z,De)?(ee[je]=z,ee[_]=se,je=_):(ee[je]=De,ee[Ve]=se,je=Ve);else if(_<ie&&0>p(z,se))ee[je]=z,ee[_]=se,je=_;else break e}}return ce}function p(ee,ce){var se=ee.sortIndex-ce.sortIndex;return se!==0?se:ee.id-ce.id}if(i.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var m=performance;i.unstable_now=function(){return m.now()}}else{var x=Date,w=x.now();i.unstable_now=function(){return x.now()-w}}var j=[],v=[],g=1,h=null,A=3,K=!1,q=!1,Z=!1,$=!1,R=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,W=typeof setImmediate<"u"?setImmediate:null;function X(ee){for(var ce=u(v);ce!==null;){if(ce.callback===null)c(v);else if(ce.startTime<=ee)c(v),ce.sortIndex=ce.expirationTime,o(j,ce);else break;ce=u(v)}}function ae(ee){if(Z=!1,X(ee),!q)if(u(j)!==null)q=!0,fe||(fe=!0,Oe());else{var ce=u(v);ce!==null&&Le(ae,ce.startTime-ee)}}var fe=!1,le=-1,ue=5,Re=-1;function Te(){return $?!0:!(i.unstable_now()-Re<ue)}function Fe(){if($=!1,fe){var ee=i.unstable_now();Re=ee;var ce=!0;try{e:{q=!1,Z&&(Z=!1,I(le),le=-1),K=!0;var se=A;try{t:{for(X(ee),h=u(j);h!==null&&!(h.expirationTime>ee&&Te());){var je=h.callback;if(typeof je=="function"){h.callback=null,A=h.priorityLevel;var ie=je(h.expirationTime<=ee);if(ee=i.unstable_now(),typeof ie=="function"){h.callback=ie,X(ee),ce=!0;break t}h===u(j)&&c(j),X(ee)}else c(j);h=u(j)}if(h!==null)ce=!0;else{var Ue=u(v);Ue!==null&&Le(ae,Ue.startTime-ee),ce=!1}}break e}finally{h=null,A=se,K=!1}ce=void 0}}finally{ce?Oe():fe=!1}}}var Oe;if(typeof W=="function")Oe=function(){W(Fe)};else if(typeof MessageChannel<"u"){var xe=new MessageChannel,Me=xe.port2;xe.port1.onmessage=Fe,Oe=function(){Me.postMessage(null)}}else Oe=function(){R(Fe,0)};function Le(ee,ce){le=R(function(){ee(i.unstable_now())},ce)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(ee){ee.callback=null},i.unstable_forceFrameRate=function(ee){0>ee||125<ee?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ue=0<ee?Math.floor(1e3/ee):5},i.unstable_getCurrentPriorityLevel=function(){return A},i.unstable_next=function(ee){switch(A){case 1:case 2:case 3:var ce=3;break;default:ce=A}var se=A;A=ce;try{return ee()}finally{A=se}},i.unstable_requestPaint=function(){$=!0},i.unstable_runWithPriority=function(ee,ce){switch(ee){case 1:case 2:case 3:case 4:case 5:break;default:ee=3}var se=A;A=ee;try{return ce()}finally{A=se}},i.unstable_scheduleCallback=function(ee,ce,se){var je=i.unstable_now();switch(typeof se=="object"&&se!==null?(se=se.delay,se=typeof se=="number"&&0<se?je+se:je):se=je,ee){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=se+ie,ee={id:g++,callback:ce,priorityLevel:ee,startTime:se,expirationTime:ie,sortIndex:-1},se>je?(ee.sortIndex=se,o(v,ee),u(j)===null&&ee===u(v)&&(Z?(I(le),le=-1):Z=!0,Le(ae,se-je))):(ee.sortIndex=ie,o(j,ee),q||K||(q=!0,fe||(fe=!0,Oe()))),ee},i.unstable_shouldYield=Te,i.unstable_wrapCallback=function(ee){var ce=A;return function(){var se=A;A=ce;try{return ee.apply(this,arguments)}finally{A=se}}}})(au)),au}var W_;function Wx(){return W_||(W_=1,tu.exports=Qx()),tu.exports}var lu={exports:{}},Qt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var e0;function eb(){if(e0)return Qt;e0=1;var i=ju();function o(g){var h="https://react.dev/errors/"+g;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var A=2;A<arguments.length;A++)h+="&args[]="+encodeURIComponent(arguments[A])}return"Minified React error #"+g+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(){}var c={d:{f:u,r:function(){throw Error(o(522))},D:u,C:u,L:u,m:u,X:u,S:u,M:u},p:0,findDOMNode:null},p=Symbol.for("react.portal"),m=Symbol.for("react.recoverable"),x=Symbol.for("react.optimistic_key");function w(g,h,A){var K=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:p,key:K==null?null:K===x?x:""+K,children:g,containerInfo:h,implementation:A}}var j=i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function v(g,h){if(g==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return Qt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=c,Qt.browser=function(g){return{$$typeof:m,_reason:g}},Qt.createPortal=function(g,h){var A=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(o(299));return w(g,h,null,A)},Qt.flushSync=function(g){var h=j.T,A=c.p;try{if(j.T=null,c.p=2,g)return g()}finally{j.T=h,c.p=A,c.d.f()}},Qt.preconnect=function(g,h){typeof g=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,c.d.C(g,h))},Qt.prefetchDNS=function(g){typeof g=="string"&&c.d.D(g)},Qt.preinit=function(g,h){if(typeof g=="string"&&h&&typeof h.as=="string"){var A=h.as,K=v(A,h.crossOrigin),q=typeof h.integrity=="string"?h.integrity:void 0,Z=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;A==="style"?c.d.S(g,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:K,integrity:q,fetchPriority:Z}):A==="script"&&c.d.X(g,{crossOrigin:K,integrity:q,fetchPriority:Z,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},Qt.preinitModule=function(g,h){if(typeof g=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var A=v(h.as,h.crossOrigin);c.d.M(g,{crossOrigin:A,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0})}}else h==null&&c.d.M(g)},Qt.preload=function(g,h){if(typeof g=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var A=h.as,K=v(A,h.crossOrigin);c.d.L(g,A,{crossOrigin:K,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},Qt.preloadModule=function(g,h){if(typeof g=="string")if(h){var A=v(h.as,h.crossOrigin);c.d.m(g,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:A,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0})}else c.d.m(g)},Qt.requestFormReset=function(g){c.d.r(g)},Qt.unstable_batchedUpdates=function(g,h){return g(h)},Qt.useFormState=function(g,h,A){return j.H.useFormState(g,h,A)},Qt.useFormStatus=function(){return j.H.useHostTransitionStatus()},Qt.version="19.3.1",Qt}var t0;function C0(){if(t0)return lu.exports;t0=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(o){console.error(o)}}return i(),lu.exports=eb(),lu.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var a0;function tb(){if(a0)return Tr;a0=1;var i=Wx(),o=ju(),u=C0();function c(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function p(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function m(e){for(var t=e,a=t;a&&!a.alternate;)t=a,(t.flags&4098)!==0&&(e=t.return),a=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function x(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function w(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function j(e){if(m(e)!==e)throw Error(c(188))}function v(e){var t=e.alternate;if(!t){if(t=m(e),t===null)throw Error(c(188));return t!==e?null:e}for(var a=e,l=t;;){var n=a.return;if(n===null)break;var r=n.alternate;if(r===null){if(l=n.return,l!==null){a=l;continue}break}if(n.child===r.child){for(r=n.child;r;){if(r===a)return j(n),e;if(r===l)return j(n),t;r=r.sibling}throw Error(c(188))}if(a.return!==l.return)a=n,l=r;else{for(var d=!1,f=n.child;f;){if(f===a){d=!0,a=n,l=r;break}if(f===l){d=!0,l=n,a=r;break}f=f.sibling}if(!d){for(f=r.child;f;){if(f===a){d=!0,a=r,l=n;break}if(f===l){d=!0,l=r,a=n;break}f=f.sibling}if(!d)throw Error(c(189))}}if(a.alternate!==l)throw Error(c(190))}if(a.tag!==3)throw Error(c(188));return a.stateNode.current===a?e:t}function g(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=g(e),t!==null)return t;e=e.sibling}return null}function h(e,t,a,l,n,r){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,l,n,r)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,a,l,n,r))return!0;e=e.sibling}return!1}function A(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function K(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function q(e){var t=[null,null],a=A(e);return a===null||Z(t,e,a.child,{foundSelf:!1}),t}function Z(e,t,a,l){for(;a!==null;){if(a===t)l.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(l.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&Z(e,t,a.child,l))return!0;a=a.sibling}return!1}function $(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(c(559))}}var R=null,I=null;function W(e,t,a){return e===a?!0:e===t?(R=e,!0):!1}function X(e,t,a){return e===a?(I=e,!1):e===t?(I!==null&&(R=e),!0):!1}function ae(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function fe(e,t,a){for(var l=0,n=e;n;n=a(n))l++;n=0;for(var r=t;r;r=a(r))n++;for(;0<l-n;)e=a(e),l--;for(;0<n-l;)t=a(t),n--;for(;l--;){if(e===t||t!==null&&e===t.alternate)return e;e=a(e),t=a(t)}return null}var le=Object.assign,ue=Symbol.for("react.element"),Re=Symbol.for("react.transitional.element"),Te=Symbol.for("react.portal"),Fe=Symbol.for("react.fragment"),Oe=Symbol.for("react.strict_mode"),xe=Symbol.for("react.profiler"),Me=Symbol.for("react.consumer"),Le=Symbol.for("react.context"),ee=Symbol.for("react.forward_ref"),ce=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),je=Symbol.for("react.memo"),ie=Symbol.for("react.lazy"),Ue=Symbol.for("react.activity"),Ve=Symbol.for("react.legacy_hidden"),De=Symbol.for("react.memo_cache_sentinel"),_=Symbol.for("react.view_transition"),z=Symbol.for("react.recoverable"),Y=Symbol.iterator;function ne(e){return e===null||typeof e!="object"?null:(e=Y&&e[Y]||e["@@iterator"],typeof e=="function"?e:null)}var ye=Symbol.for("react.client.reference");function oe(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===ye?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Fe:return"Fragment";case xe:return"Profiler";case Oe:return"StrictMode";case ce:return"Suspense";case se:return"SuspenseList";case Ue:return"Activity";case _:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Te:return"Portal";case Le:return e.displayName||"Context";case Me:return(e._context.displayName||"Context")+".Consumer";case ee:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case je:return t=e.displayName||null,t!==null?t:oe(e.type)||"Memo";case ie:t=e._payload,e=e._init;try{return oe(e(t))}catch{}}return null}var J=Array.isArray,Q=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,me=u.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,tt={pending:!1,data:null,method:null,action:null},ht=[],ft=-1;function st(e){return{current:e}}function T(e){0>ft||(e.current=ht[ft],ht[ft]=null,ft--)}function B(e,t){ft++,ht[ft]=e.current,e.current=t}var ge=st(null),Ge=st(null),Ze=st(null),nt=st(null);function He(e,t){switch(B(Ze,t),B(Ge,e),B(ge,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?a_(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=a_(t),e=l_(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}T(ge),B(ge,e)}function E(){T(ge),T(Ge),T(Ze)}function P(e){var t=e.memoizedState;t!==null&&(En._currentValue=t.memoizedState,B(nt,e)),t=ge.current;var a=l_(t,e.type);t!==a&&(B(Ge,e),B(ge,a))}function ve(e){Ge.current===e&&(T(ge),T(Ge)),nt.current===e&&(T(nt),En._currentValue=tt)}var Ae,te;function pe(e){if(Ae===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Ae=t&&t[1]||"",te=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ae+e+te}var qe=!1;function Ie(e,t){if(!e||qe)return"";qe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(t){var H=function(){throw Error()};if(Object.defineProperty(H.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(H,[])}catch(re){var k=re}Reflect.construct(e,[],H)}else{try{H.call()}catch(re){k=re}H=!1;try{var M=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),H=!0,new e}finally{H&&(M!==void 0?Object.defineProperty(e.prototype,"props",M):delete e.prototype.props)}}}else{try{throw Error()}catch(re){k=re}(H=e())&&typeof H.catch=="function"&&H.catch(function(){})}}catch(re){if(re&&k&&typeof re.stack=="string")return[re.stack,k.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=l.DetermineComponentFrameRoot(),d=r[0],f=r[1];if(d&&f){var b=d.split(`
`),D=f.split(`
`);for(n=l=0;l<b.length&&!b[l].includes("DetermineComponentFrameRoot");)l++;for(;n<D.length&&!D[n].includes("DetermineComponentFrameRoot");)n++;if(l===b.length||n===D.length)for(l=b.length-1,n=D.length-1;1<=l&&0<=n&&b[l]!==D[n];)n--;for(;1<=l&&0<=n;l--,n--)if(b[l]!==D[n]){if(l!==1||n!==1)do if(l--,n--,0>n||b[l]!==D[n]){var L=`
`+b[l].replace(" at new "," at ");return e.displayName&&L.includes("<anonymous>")&&(L=L.replace("<anonymous>",e.displayName)),L}while(1<=l&&0<=n);break}}}finally{qe=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?pe(a):""}function xt(e,t){switch(e.tag){case 26:case 27:case 5:return pe(e.type);case 16:return pe("Lazy");case 13:return e.child!==t&&t!==null?pe("Suspense Fallback"):pe("Suspense");case 19:return pe("SuspenseList");case 0:case 15:return Ie(e.type,!1);case 11:return Ie(e.type.render,!1);case 1:return Ie(e.type,!0);case 31:return pe("Activity");case 30:return pe("ViewTransition");default:return""}}function Qe(e){try{var t="",a=null;do t+=xt(e,a),a=e,e=e.return;while(e);return t}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var St=Object.prototype.hasOwnProperty,Vt=i.unstable_scheduleCallback,pa=i.unstable_cancelCallback,Rl=i.unstable_shouldYield,At=i.unstable_requestPaint,Tt=i.unstable_now,Ol=i.unstable_getCurrentPriorityLevel,bt=i.unstable_ImmediatePriority,U=i.unstable_UserBlockingPriority,N=i.unstable_NormalPriority,G=i.unstable_LowPriority,we=i.unstable_IdlePriority,yt=i.log,kt=i.unstable_setDisableYieldValue,Ot=null,Nt=null;function $e(e){if(typeof yt=="function"&&kt(e),Nt&&typeof Nt.setStrictMode=="function")try{Nt.setStrictMode(Ot,e)}catch{}}var Ct=Math.clz32?Math.clz32:On,us=Math.log,Ml=Math.LN2;function On(e){return e>>>=0,e===0?32:31-(us(e)/Ml|0)|0}var ml=256,fs=262144,ms=4194304;function pl(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function zs(e,t,a){var l=e.pendingLanes;if(l===0)return 0;var n=0,r=e.suspendedLanes,d=e.pingedLanes;e=e.warmLanes;var f=l&134217727;return f!==0?(l=f&~r,l!==0?n=pl(l):(d&=f,d!==0?n=pl(d):a||(a=f&~e,a!==0&&(n=pl(a))))):(f=l&~r,f!==0?n=pl(f):d!==0?n=pl(d):a||(a=l&~e,a!==0&&(n=pl(a)))),n===0?0:t!==0&&t!==n&&(t&r)===0&&(r=n&-n,a=t&-t,r>=a||r===32&&(a&4194048)!==0)?t:n}function _l(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Br(e,t){(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var l=31-Ct(a),n=1<<l;t|=e[l],a&=~n}return t}function Ao(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Mn(){var e=ms;return ms<<=1,(ms&62914560)===0&&(ms=4194304),e}function Bs(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function ps(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Ir(e,t,a,l,n,r){var d=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var f=e.entanglements,b=e.expirationTimes,D=e.hiddenUpdates;for(a=d&~a;0<a;){var L=31-Ct(a),H=1<<L;f[L]=0,b[L]=-1;var k=D[L];if(k!==null)for(D[L]=null,L=0;L<k.length;L++){var M=k[L];M!==null&&(M.lane&=-536870913)}a&=~H}l!==0&&Ln(e,l,0),r!==0&&n===0&&e.tag!==0&&(e.suspendedLanes|=r&~(d&~t))}function Ln(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var l=31-Ct(t);e.entangledLanes|=t,e.entanglements[l]=e.entanglements[l]|1073741824|a&261930}function Gr(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var l=31-Ct(a),n=1<<l;n&t|e[l]&t&&(e[l]|=t),a&=~n}}function Un(e,t){var a=t&-t;return a=(a&42)!==0?1:Ll(a),(a&(e.suspendedLanes|t))!==0?0:a}function Ll(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Is(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Fn(){var e=me.p;return e!==0?e:(e=window.event,e===void 0?32:I_(e.type))}function zn(e,t){var a=me.p;try{return me.p=e,t()}finally{me.p=a}}var Na=Math.random().toString(36).slice(2),Gt="__reactFiber$"+Na,F="__reactProps$"+Na,de="__reactContainer$"+Na,_e="__reactEvents$"+Na,it="__reactListeners$"+Na,ea="__reactHandles$"+Na,ja="__reactResources$"+Na,Ba="__reactMarker$"+Na,ia="__reactLoad$"+Na;function Gs(e){delete e[Gt],delete e[F],delete e[it],delete e[ea]}function Qa(e){var t;if(t=e[Gt])return t;for(var a=e.parentNode;a;){if(t=a[de]||a[Gt]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=y_(e);e!==null;){if(a=e[Gt])return a;e=y_(e)}return t}e=a,a=e.parentNode}return null}function at(e){if(e=e[Gt]||e[de]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function _a(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(c(33))}function oa(e){var t=e[ja];return t||(t=e[ja]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function mt(e){e[Ba]=!0}function Ia(e){e[ia]=void 0}var Fu=new Set,zu={};function _s(e,t){Ps(e,t),Ps(e+"Capture",t)}function Ps(e,t){for(zu[e]=t,e=0;e<t.length;e++)Fu.add(t[e])}var dh=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Bu={},Iu={};function uh(e){return St.call(Iu,e)?!0:St.call(Bu,e)?!1:dh.test(e)?Iu[e]=!0:(Bu[e]=!0,!1)}var lt=!1;function Gu(){var e=lt;return lt=!1,e}function Pr(e,t,a){if(uh(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var l=t.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,a)}}function Vr(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,a)}}function hl(e,t,a,l){if(l===null)e.removeAttribute(a);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,l)}}function ha(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Pu(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function fh(e,t,a){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var n=l.get,r=l.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return n.call(this)},set:function(d){a=""+d,r.call(this,d)}}),Object.defineProperty(e,t,{enumerable:l.enumerable}),{getValue:function(){return a},setValue:function(d){a=""+d},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function To(e){if(!e._valueTracker){var t=Pu(e)?"checked":"value";e._valueTracker=fh(e,t,""+e[t])}}function Vu(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),l="";return e&&(l=Pu(e)?e.checked?"true":"false":e.value),e=l,e!==a?(t.setValue(e),!0):!1}var mh=/[\n"\\]/g;function Ea(e){return e.replace(mh,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function ko(e,t,a,l,n,r,d,f){e.name="",d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"?e.type=d:e.removeAttribute("type"),t!=null?d==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ha(t)):e.value!==""+ha(t)&&(e.value=""+ha(t)):d!=="submit"&&d!=="reset"||e.removeAttribute("value"),t!=null?d==="number"&&e.value==t?Co(e,ha(e.value)):Co(e,ha(t)):a!=null?Co(e,ha(a)):l!=null&&e.removeAttribute("value"),n==null&&r!=null&&(e.defaultChecked=!!r),n!=null&&(e.checked=n&&typeof n!="function"&&typeof n!="symbol"),f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?e.name=""+ha(f):e.removeAttribute("name")}function Hu(e,t,a,l,n,r,d,f){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||a!=null){if(!(r!=="submit"&&r!=="reset"||t!=null)){To(e);return}a=a!=null?""+ha(a):"",t=t!=null?""+ha(t):a,f||t===e.value||(e.value=t),e.defaultValue=t}l=l??n,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=f?e.checked:!!l,e.defaultChecked=!!l,d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(e.name=d),To(e)}function Co(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Vs(e,t,a,l){if(e=e.options,t){t={};for(var n=0;n<a.length;n++)t["$"+a[n]]=!0;for(a=0;a<e.length;a++)n=t.hasOwnProperty("$"+e[a].value),e[a].selected!==n&&(e[a].selected=n),n&&l&&(e[a].defaultSelected=!0)}else{for(a=""+ha(a),t=null,n=0;n<e.length;n++){if(e[n].value===a){e[n].selected=!0,l&&(e[n].defaultSelected=!0);return}t!==null||e[n].disabled||(t=e[n])}t!==null&&(t.selected=!0)}}function qu(e,t,a){if(t!=null&&(t=""+ha(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+ha(a):""}function $u(e,t,a,l){if(t==null){if(l!=null){if(a!=null)throw Error(c(92));if(J(l)){if(1<l.length)throw Error(c(93));l=l[0]}a=l}a==null&&(a=""),t=a}a=ha(t),e.defaultValue=a,l=e.textContent,l===a&&l!==""&&l!==null&&(e.value=l),To(e)}function Hs(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var ph=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Yu(e,t,a){var l=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?l?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":l?e.setProperty(t,a):typeof a!="number"||a===0||ph.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function Xu(e,t,a){if(t!=null&&typeof t!="object")throw Error(c(62));if(e=e.style,a!=null){for(var l in a)!a.hasOwnProperty(l)||t!=null&&t.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",lt=!0);for(var n in t)l=t[n],t.hasOwnProperty(n)&&a[n]!==l&&(Yu(e,n,l),lt=!0)}else for(var r in t)t.hasOwnProperty(r)&&Yu(e,r,t[r])}function Do(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var _h=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),hh=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Hr(e){return hh.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Wa(){}var Ro=null;function Oo(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var qs=null,$s=null;function Ku(e){var t=at(e);if(t&&(e=t.stateNode)){var a=e[F]||null;e:switch(e=t.stateNode,t.type){case"input":if(ko(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ea(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var l=a[t];if(l!==e&&l.form===e.form){var n=l[F]||null;if(!n)throw Error(c(90));ko(l,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<a.length;t++)l=a[t],l.form===e.form&&Vu(l)}break e;case"textarea":qu(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&Vs(e,!!a.multiple,t,!1)}}}var Mo=!1;function Ju(e,t,a){if(Mo)return e(t,a);Mo=!0;try{var l=e(t);return l}finally{if(Mo=!1,(qs!==null||$s!==null)&&(Hi(),qs&&(t=qs,e=$s,$s=qs=null,Ku(t),e)))for(t=0;t<e.length;t++)Ku(e[t])}}function Bn(e,t){var a=e.stateNode;if(a===null)return null;var l=a[F]||null;if(l===null)return null;a=l[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(c(231,t,typeof a));return a}var gl=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Lo=!1;if(gl)try{var In={};Object.defineProperty(In,"passive",{get:function(){Lo=!0}}),window.addEventListener("test",In,In),window.removeEventListener("test",In,In)}catch{Lo=!1}var Ul=null,Uo=null,qr=null;function Zu(){if(qr)return qr;var e,t=Uo,a=t.length,l,n="value"in Ul?Ul.value:Ul.textContent,r=n.length;for(e=0;e<a&&t[e]===n[e];e++);var d=a-e;for(l=1;l<=d&&t[a-l]===n[r-l];l++);return qr=n.slice(e,1<l?1-l:void 0)}function $r(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Yr(){return!0}function Qu(){return!1}function aa(e){function t(a,l,n,r,d){this._reactName=a,this._targetInst=n,this.type=l,this.nativeEvent=r,this.target=d,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(a=e[f],this[f]=a?a(r):r[f]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Yr:Qu,this.isPropagationStopped=Qu,this}return le(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Yr)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Yr)},persist:function(){},isPersistent:Yr}),t}var Fl={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Xr=aa(Fl),Gn=le({},Fl,{view:0,detail:0}),gh=aa(Gn),Fo,zo,Pn,Kr=le({},Gn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Io,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Pn&&(Pn&&e.type==="mousemove"?(Fo=e.screenX-Pn.screenX,zo=e.screenY-Pn.screenY):zo=Fo=0,Pn=e),Fo)},movementY:function(e){return"movementY"in e?e.movementY:zo}}),Wu=aa(Kr),xh=le({},Kr,{dataTransfer:0}),bh=aa(xh),yh=le({},Gn,{relatedTarget:0}),Bo=aa(yh),vh=le({},Fl,{animationName:0,elapsedTime:0,pseudoElement:0}),wh=aa(vh),Sh=le({},Fl,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Nh=aa(Sh),jh=le({},Fl,{data:0}),ef=aa(jh),Eh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ah={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Th={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function kh(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Th[e])?!!t[e]:!1}function Io(){return kh}var Ch=le({},Gn,{key:function(e){if(e.key){var t=Eh[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=$r(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Ah[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Io,charCode:function(e){return e.type==="keypress"?$r(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?$r(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Dh=aa(Ch),Rh=le({},Kr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),tf=aa(Rh),Oh=le({},Fl,{submitter:0}),Mh=aa(Oh),Lh=le({},Gn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Io}),Uh=aa(Lh),Fh=le({},Fl,{propertyName:0,elapsedTime:0,pseudoElement:0}),zh=aa(Fh),Bh=le({},Kr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ih=aa(Bh),Gh=le({},Fl,{newState:0,oldState:0,source:0}),Ph=aa(Gh),Vh=[9,13,27,32],Go=gl&&"CompositionEvent"in window,Vn=null;gl&&"documentMode"in document&&(Vn=document.documentMode);var Hh=gl&&"TextEvent"in window&&!Vn,af=gl&&(!Go||Vn&&8<Vn&&11>=Vn),lf=" ",sf=!1;function nf(e,t){switch(e){case"keyup":return Vh.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function rf(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ys=!1;function qh(e,t){switch(e){case"compositionend":return rf(t);case"keypress":return t.which!==32?null:(sf=!0,lf);case"textInput":return e=t.data,e===lf&&sf?null:e;default:return null}}function $h(e,t){if(Ys)return e==="compositionend"||!Go&&nf(e,t)?(e=Zu(),qr=Uo=Ul=null,Ys=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return af&&t.locale!=="ko"?null:t.data;default:return null}}var Yh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function of(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Yh[e.type]:t==="textarea"}function cf(e,t,a,l){qs?$s?$s.push(l):$s=[l]:qs=l,t=Ji(t,"onChange"),0<t.length&&(a=new Xr("onChange","change",null,a,l),e.push({event:a,listeners:t}))}var Hn=null,qn=null;function Xh(e){Jp(e,0)}function Jr(e){var t=_a(e);if(Vu(t))return e}function df(e,t){if(e==="change")return t}var uf=!1;if(gl){var Po;if(gl){var Vo="oninput"in document;if(!Vo){var ff=document.createElement("div");ff.setAttribute("oninput","return;"),Vo=typeof ff.oninput=="function"}Po=Vo}else Po=!1;uf=Po&&(!document.documentMode||9<document.documentMode)}function mf(){Hn&&(Hn.detachEvent("onpropertychange",pf),qn=Hn=null)}function pf(e){if(e.propertyName==="value"&&Jr(qn)){var t=[];cf(t,qn,e,Oo(e)),Ju(Xh,t)}}function Kh(e,t,a){e==="focusin"?(mf(),Hn=t,qn=a,Hn.attachEvent("onpropertychange",pf)):e==="focusout"&&mf()}function Jh(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Jr(qn)}function Zh(e,t){if(e==="click")return Jr(t)}function Qh(e,t){if(e==="input"||e==="change")return Jr(t)}function Wh(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ga=typeof Object.is=="function"?Object.is:Wh;function $n(e,t){if(ga(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),l=Object.keys(t);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var n=a[l];if(!St.call(t,n)||!ga(e[n],t[n]))return!1}return!0}function Ho(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function _f(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function hf(e,t){var a=_f(e);e=0;for(var l;a;){if(a.nodeType===3){if(l=e+a.textContent.length,e<=t&&l>=t)return{node:a,offset:t-e};e=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=_f(a)}}function gf(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?gf(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function xf(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ho(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=Ho(e.document)}return t}function qo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var eg=gl&&"documentMode"in document&&11>=document.documentMode,Xs=null,$o=null,Yn=null,Yo=!1;function bf(e,t,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Yo||Xs==null||Xs!==Ho(l)||(l=Xs,"selectionStart"in l&&qo(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Yn&&$n(Yn,l)||(Yn=l,l=Ji($o,"onSelect"),0<l.length&&(t=new Xr("onSelect","select",null,t,a),e.push({event:t,listeners:l}),t.target=Xs)))}function hs(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Ks={animationend:hs("Animation","AnimationEnd"),animationiteration:hs("Animation","AnimationIteration"),animationstart:hs("Animation","AnimationStart"),transitionrun:hs("Transition","TransitionRun"),transitionstart:hs("Transition","TransitionStart"),transitioncancel:hs("Transition","TransitionCancel"),transitionend:hs("Transition","TransitionEnd")},Xo={},yf={};gl&&(yf=document.createElement("div").style,"AnimationEvent"in window||(delete Ks.animationend.animation,delete Ks.animationiteration.animation,delete Ks.animationstart.animation),"TransitionEvent"in window||delete Ks.transitionend.transition);function gs(e){if(Xo[e])return Xo[e];if(!Ks[e])return e;var t=Ks[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in yf)return Xo[e]=t[a];return e}var vf=gs("animationend"),wf=gs("animationiteration"),Sf=gs("animationstart"),tg=gs("transitionrun"),ag=gs("transitionstart"),lg=gs("transitioncancel"),Nf=gs("transitionend"),jf=new Map,Ko="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ko.push("scrollEnd");function Ga(e,t){jf.set(e,t),_s(t,[e])}var sg=0;function xl(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=qa.identifierPrefix;var a=sg++;return e="_"+e+"t_"+a.toString(32)+"_",t.autoName=e}function Ef(e){if(e==null||typeof e=="string")return e;var t=null,a=hn;if(a!==null)for(var l=0;l<a.length;l++){var n=e[a[l]];if(n!=null){if(n==="none")return"none";t=t==null?n:t+(" "+n)}}return t??e.default}function bl(e,t){return e=Ef(e),t=Ef(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Zr=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Aa=[],Js=0,Jo=0;function Qr(){for(var e=Js,t=Jo=Js=0;t<e;){var a=Aa[t];Aa[t++]=null;var l=Aa[t];Aa[t++]=null;var n=Aa[t];Aa[t++]=null;var r=Aa[t];if(Aa[t++]=null,l!==null&&n!==null){var d=l.pending;d===null?n.next=n:(n.next=d.next,d.next=n),l.pending=n}r!==0&&Af(a,n,r)}}function Wr(e,t,a,l){Aa[Js++]=e,Aa[Js++]=t,Aa[Js++]=a,Aa[Js++]=l,Jo|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function Zo(e,t,a,l){return Wr(e,t,a,l),ei(e)}function xs(e,t){return Wr(e,null,null,t),ei(e)}function Af(e,t,a){e.lanes|=a;var l=e.alternate;l!==null&&(l.lanes|=a);for(var n=!1,r=e.return;r!==null;)r.childLanes|=a,l=r.alternate,l!==null&&(l.childLanes|=a),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(n=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,n&&t!==null&&(n=31-Ct(a),e=r.hiddenUpdates,l=e[n],l===null?e[n]=[t]:l.push(t),t.lane=a|536870912),r):null}function ei(e){if(50<_r)throw _r=0,Vi=null,Error(c(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Zs={};function ng(e,t,a,l){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ca(e,t,a,l){return new ng(e,t,a,l)}function Qo(e){return e=e.prototype,!(!e||!e.isReactComponent)}function yl(e,t){var a=e.alternate;return a===null?(a=ca(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Tf(e,t){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ti(e,t,a,l,n,r){var d=0;if(l=e,typeof l=="function")Qo(l)&&(d=1);else if(typeof l=="string")d=Ox(e,a,ge.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case Ue:return e=ca(31,a,t,n),e.elementType=Ue,e.lanes=r,e;case Fe:return bs(a.children,n,r,t);case Oe:d=8,n|=24;break;case xe:return e=ca(12,a,t,n|2),e.elementType=xe,e.lanes=r,e;case ce:return e=ca(13,a,t,n),e.elementType=ce,e.lanes=r,e;case se:return e=ca(19,a,t,n),e.elementType=se,e.lanes=r,e;case Ve:case _:return e=n|32,e=ca(30,a,t,e),e.elementType=_,e.lanes=r,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case Le:d=10;break e;case Me:d=9;break e;case ee:d=11;break e;case je:d=14;break e;case ie:d=16,l=null;break e}d=29,a=Error(c(130,e===null?"null":typeof e,"")),l=null}return t=ca(d,a,t,n),t.elementType=e,t.type=l,t.lanes=r,t}function bs(e,t,a,l){return e=ca(7,e,l,t),e.lanes=a,e}function Wo(e,t,a){return e=ca(6,e,null,t),e.lanes=a,e}function kf(e){var t=ca(18,null,null,0);return t.stateNode=e,t}function ec(e,t,a){return t=ca(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Cf=new WeakMap;function Ta(e,t){if(typeof e=="object"&&e!==null){var a=Cf.get(e);return a!==void 0?a:(t={value:e,source:t,stack:Qe(t)},Cf.set(e,t),t)}return{value:e,source:t,stack:Qe(t)}}var Qs=[],Ws=0,ai=null,Xn=0,ka=[],Ca=0,zl=null,el=1,tl="";function vl(e,t){Qs[Ws++]=Xn,Qs[Ws++]=ai,ai=e,Xn=t}function Df(e,t,a){ka[Ca++]=el,ka[Ca++]=tl,ka[Ca++]=zl,zl=e;var l=el;e=tl;var n=32-Ct(l)-1;l&=~(1<<n),a+=1;var r=32-Ct(t)+n;if(30<r){var d=n-n%5;r=(l&(1<<d)-1).toString(32),l>>=d,n-=d,el=1<<32-Ct(t)+n|a<<n|l,tl=r+e}else el=1<<r|a<<n|l,tl=e}function li(e){e.return!==null&&(vl(e,1),Df(e,1,0))}function tc(e){for(;e===ai;)ai=Qs[--Ws],Qs[Ws]=null,Xn=Qs[--Ws],Qs[Ws]=null;for(;e===zl;)zl=ka[--Ca],ka[Ca]=null,tl=ka[--Ca],ka[Ca]=null,el=ka[--Ca],ka[Ca]=null}function Rf(e,t){ka[Ca++]=el,ka[Ca++]=tl,ka[Ca++]=zl,el=t.id,tl=t.overflow,zl=e}var Ht=null,vt=null,Pe=!1,Bl=null,Da=!1,ac=Error(c(519));function Il(e){var t=Error(c(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Kn(Ta(t,e)),ac}function Of(e){var t=e.stateNode,a=e.type,l=e.memoizedProps;switch(t[Gt]=e,t[F]=l,a){case"dialog":Xe("cancel",t),Xe("close",t);break;case"iframe":case"object":case"embed":Xe("load",t);break;case"video":case"audio":for(a=0;a<gr.length;a++)Xe(gr[a],t);break;case"source":Xe("error",t);break;case"img":case"image":case"link":Xe("error",t),Xe("load",t);break;case"details":Xe("toggle",t);break;case"input":Xe("invalid",t),Hu(t,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":Xe("invalid",t);break;case"textarea":Xe("invalid",t),$u(t,l.value,l.defaultValue,l.children)}a=l.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||l.suppressHydrationWarning===!0||e_(t.textContent,a)?(l.popover!=null&&(Xe("beforetoggle",t),Xe("toggle",t)),l.onScroll!=null&&Xe("scroll",t),l.onScrollEnd!=null&&Xe("scrollend",t),l.onClick!=null&&(t.onclick=Wa),t=!0):t=!1,t||Il(e,!0)}function si(e){for(Ht=e.return;Ht;)switch(Ht.tag){case 5:case 31:case 13:Da=!1;return;case 27:case 3:Da=!0;return;default:Ht=Ht.return}}function en(e){if(e!==Ht)return!1;if(!Pe)return si(e),Pe=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Rd(e.type,e.memoizedProps)),a=!a),a&&vt&&Il(e),si(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));vt=b_(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));vt=b_(e)}else t===27?(t=vt,as(e.type)?(e=Gd,Gd=null,vt=e):vt=t):vt=Ht?Oa(e.stateNode.nextSibling):null;return!0}function ys(){vt=Ht=null,Pe=!1}function lc(){var e=Bl;return e!==null&&(fa===null?fa=e:fa.push.apply(fa,e),Bl=null),e}function Kn(e){Bl===null?Bl=[e]:Bl.push(e)}var sc=st(null),vs=null,wl=null;function Gl(e,t,a){B(sc,t._currentValue),t._currentValue=a}function Sl(e){e._currentValue=sc.current,T(sc)}function ni(e,t,a){for(;e!==null;){var l=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),e===a)break;e=e.return}}function nc(e,t,a,l){var n=e.child;for(n!==null&&(n.return=e);n!==null;){var r=n.dependencies;if(r!==null){var d=n.child;r=r.firstContext;e:for(;r!==null;){var f=r;r=n;for(var b=0;b<t.length;b++)if(f.context===t[b]){r.lanes|=a,f=r.alternate,f!==null&&(f.lanes|=a),ni(r.return,a,e),l||(d=null);break e}r=f.next}}else if(n.tag===18){if(d=n.return,d===null)throw Error(c(341));d.lanes|=a,r=d.alternate,r!==null&&(r.lanes|=a),ni(d,a,e),d=null}else n.tag===13&&n.memoizedState!==null&&n.memoizedState.dehydrated===null?(n.lanes|=a,d=n.alternate,d!==null&&(d.lanes|=a),ni(n.return,a,e),d=n.child,d=d!==null?d.sibling:null):d=n.child;if(d!==null)d.return=n;else for(d=n;d!==null;){if(d===e){d=null;break}if(n=d.sibling,n!==null){n.return=d.return,d=n;break}d=d.return}n=d}}function ws(e,t,a,l){e=null;for(var n=t,r=!1;n!==null;){if(!r){if((n.flags&524288)!==0)r=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var d=n.alternate;if(d===null)throw Error(c(387));if(d=d.memoizedProps,d!==null){var f=n.type;ga(n.pendingProps.value,d.value)||(e!==null?e.push(f):e=[f])}}else if(n===nt.current){if(d=n.alternate,d===null)throw Error(c(387));d.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(e!==null?e.push(En):e=[En])}n=n.return}return e!==null&&nc(t,e,a,l),t.flags|=262144,e!==null}function ri(e){for(e=e.firstContext;e!==null;){if(!ga(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ss(e){vs=e,wl=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Yt(e){return Mf(vs,e)}function ii(e,t){return vs===null&&Ss(e),Mf(e,t)}function Mf(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},wl===null){if(e===null)throw Error(c(308));wl=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else wl=wl.next=t;return a}var rg=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,l){e.push(l)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},ig=i.unstable_scheduleCallback,og=i.unstable_NormalPriority,Ut={$$typeof:Le,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function rc(){return{controller:new rg,data:new Map,refCount:0}}function Jn(e){e.refCount--,e.refCount===0&&ig(og,function(){e.controller.abort()})}function Lf(e,t){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<t.length;e++){var l=t[e];a.indexOf(l)===-1&&a.push(l)}}}var Zn=null;function cg(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Qn=null,ic=0,Ns=0,tn=null;function dg(e,t){if(Qn===null){var a=Qn=[];ic=0,Ns=Sd(),tn={status:"pending",value:void 0,then:function(l){a.push(l)}}}return ic++,t.then(Uf,Uf),t}function Uf(){if(--ic===0&&(Zn=null,Qn!==null)){tn!==null&&(tn.status="fulfilled");var e=Qn;Qn=null,Ns=0,tn=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function ug(e,t){var a=[],l={status:"pending",value:null,reason:null,then:function(n){a.push(n)}};return e.then(function(){l.status="fulfilled",l.value=t;for(var n=0;n<a.length;n++)(0,a[n])(t)},function(n){for(l.status="rejected",l.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),l}var Ff=Q.S;Q.S=function(e,t){if(kp=Tt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&dg(e,t),Zn!==null)for(var a=yn;a!==null;)Lf(a,Zn),a=a.next;if(a=e.types,a!==null){for(var l=yn;l!==null;)Lf(l,a),l=l.next;if(Ns!==0){l=Zn,l===null&&(l=Zn=[]);for(var n=0;n<a.length;n++){var r=a[n];l.indexOf(r)===-1&&l.push(r)}}}Ff!==null&&Ff(e,t)};var js=st(null);function oc(){var e=js.current;return e!==null?e:gt.pooledCache}function oi(e,t){t===null?B(js,js.current):B(js,t.pool)}function zf(){var e=oc();return e===null?null:{parent:Ut._currentValue,pool:e}}var an=Error(c(460)),cc=Error(c(474)),ci=Error(c(542)),di={then:function(){}};function Bf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function If(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(Wa,Wa),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Pf(e),e===void 0&&!("reason"in t)?Error(c(600)):e;default:if(typeof t.status=="string")t.then(Wa,Wa);else{if(e=gt,e!==null&&100<e.shellSuspendCounter)throw Error(c(482));e=t,e.status="pending",e.then(function(l){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=l}},function(l){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=l}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Pf(e),e}throw As=t,an}}function Es(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(As=a,an):a}}var As=null;function Gf(){if(As===null)throw Error(c(459));var e=As;return As=null,e}function Pf(e){if(e===an||e===ci)throw Error(c(483))}var ln=null,Wn=0;function ui(e){var t=Wn;return Wn+=1,ln===null&&(ln=[]),If(ln,e,t)}function Pl(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function fi(e,t){throw t.$$typeof===ue?Error(c(525)):(e=Object.prototype.toString.call(t),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Vf(e){function t(C,S){if(e){var O=C.deletions;O===null?(C.deletions=[S],C.flags|=16):O.push(S)}}function a(C,S){if(!e)return null;for(;S!==null;)t(C,S),S=S.sibling;return null}function l(C){for(var S=new Map;C!==null;)C.key===null?S.set(C.index,C):S.set(C.key,C),C=C.sibling;return S}function n(C,S){return C=yl(C,S),C.index=0,C.sibling=null,C}function r(C,S,O){return C.index=O,e?(O=C.alternate,O!==null?(O=O.index,O<S?(C.flags|=2,S):O):(C.flags|=134217730,S)):(C.flags|=1048576,S)}function d(C){return e&&C.alternate===null&&(C.flags|=134217730),C}function f(C,S,O,V){return S===null||S.tag!==6?(S=Wo(O,C.mode,V),S.return=C,S):(S=n(S,O),S.return=C,S)}function b(C,S,O,V){var he=O.type;return he===Fe?(C=L(C,S,O.props.children,V,O.key),Pl(C,O),C):S!==null&&(S.elementType===he||typeof he=="object"&&he!==null&&he.$$typeof===ie&&Es(he)===S.type)?(S=n(S,O.props),Pl(S,O),S.return=C,S):(S=ti(O.type,O.key,O.props,null,C.mode,V),Pl(S,O),S.return=C,S)}function D(C,S,O,V){return S===null||S.tag!==4||S.stateNode.containerInfo!==O.containerInfo||S.stateNode.implementation!==O.implementation?(S=ec(O,C.mode,V),S.return=C,S):(S=n(S,O.children||[]),S.return=C,S)}function L(C,S,O,V,he){return S===null||S.tag!==7?(S=bs(O,C.mode,V,he),S.return=C,S):(S=n(S,O),S.return=C,S)}function H(C,S,O){if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return S=Wo(""+S,C.mode,O),S.return=C,S;if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Re:return O=ti(S.type,S.key,S.props,null,C.mode,O),Pl(O,S),O.return=C,O;case Te:return S=ec(S,C.mode,O),S.return=C,S;case ie:return S=Es(S),H(C,S,O)}if(J(S)||ne(S))return S=bs(S,C.mode,O,null),S.return=C,S;if(typeof S.then=="function")return H(C,ui(S),O);if(S.$$typeof===Le)return H(C,ii(C,S),O);fi(C,S)}return null}function k(C,S,O,V){var he=S!==null?S.key:null;if(typeof O=="string"&&O!==""||typeof O=="number"||typeof O=="bigint")return he!==null?null:f(C,S,""+O,V);if(typeof O=="object"&&O!==null){switch(O.$$typeof){case Re:return O.key===he?b(C,S,O,V):null;case Te:return O.key===he?D(C,S,O,V):null;case ie:return O=Es(O),k(C,S,O,V)}if(J(O)||ne(O))return he!==null?null:L(C,S,O,V,null);if(typeof O.then=="function")return k(C,S,ui(O),V);if(O.$$typeof===Le)return k(C,S,ii(C,O),V);fi(C,O)}return null}function M(C,S,O,V,he){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return C=C.get(O)||null,f(S,C,""+V,he);if(typeof V=="object"&&V!==null){switch(V.$$typeof){case Re:return C=C.get(V.key===null?O:V.key)||null,b(S,C,V,he);case Te:return C=C.get(V.key===null?O:V.key)||null,D(S,C,V,he);case ie:return V=Es(V),M(C,S,O,V,he)}if(J(V)||ne(V))return C=C.get(O)||null,L(S,C,V,he,null);if(typeof V.then=="function")return M(C,S,O,ui(V),he);if(V.$$typeof===Le)return M(C,S,O,ii(S,V),he);fi(S,V)}return null}function re(C,S,O,V){for(var he=null,Je=null,Se=S,Ee=S=0,Bt=null;Se!==null&&Ee<O.length;Ee++){Se.index>Ee?(Bt=Se,Se=null):Bt=Se.sibling;var We=k(C,Se,O[Ee],V);if(We===null){Se===null&&(Se=Bt);break}e&&Se&&We.alternate===null&&t(C,Se),S=r(We,S,Ee),Je===null?he=We:Je.sibling=We,Je=We,Se=Bt}if(Ee===O.length)return a(C,Se),Pe&&vl(C,Ee),he;if(Se===null){for(;Ee<O.length;Ee++)Se=H(C,O[Ee],V),Se!==null&&(S=r(Se,S,Ee),Je===null?he=Se:Je.sibling=Se,Je=Se);return Pe&&vl(C,Ee),he}for(Se=l(Se);Ee<O.length;Ee++)Bt=M(Se,C,Ee,O[Ee],V),Bt!==null&&(e&&(We=Bt.alternate,We!==null&&Se.delete(We.key===null?Ee:We.key)),S=r(Bt,S,Ee),Je===null?he=Bt:Je.sibling=Bt,Je=Bt);return e&&Se.forEach(function(is){return t(C,is)}),Pe&&vl(C,Ee),he}function be(C,S,O,V){if(O==null)throw Error(c(151));for(var he=null,Je=null,Se=S,Ee=S=0,Bt=null,We=O.next();Se!==null&&!We.done;Ee++,We=O.next()){Se.index>Ee?(Bt=Se,Se=null):Bt=Se.sibling;var is=k(C,Se,We.value,V);if(is===null){Se===null&&(Se=Bt);break}e&&Se&&is.alternate===null&&t(C,Se),S=r(is,S,Ee),Je===null?he=is:Je.sibling=is,Je=is,Se=Bt}if(We.done)return a(C,Se),Pe&&vl(C,Ee),he;if(Se===null){for(;!We.done;Ee++,We=O.next())We=H(C,We.value,V),We!==null&&(S=r(We,S,Ee),Je===null?he=We:Je.sibling=We,Je=We);return Pe&&vl(C,Ee),he}for(Se=l(Se);!We.done;Ee++,We=O.next())We=M(Se,C,Ee,We.value,V),We!==null&&(e&&(Bt=We.alternate,Bt!==null&&Se.delete(Bt.key===null?Ee:Bt.key)),S=r(We,S,Ee),Je===null?he=We:Je.sibling=We,Je=We);return e&&Se.forEach(function(qx){return t(C,qx)}),Pe&&vl(C,Ee),he}function Be(C,S,O,V){if(typeof O=="object"&&O!==null&&O.type===Fe&&O.key===null&&O.props.ref===void 0&&(O=O.props.children),typeof O=="object"&&O!==null){switch(O.$$typeof){case Re:e:{for(var he=O.key;S!==null;){if(S.key===he){if(he=O.type,he===Fe){if(S.tag===7){a(C,S.sibling),V=n(S,O.props.children),Pl(V,O),V.return=C,C=V;break e}}else if(S.elementType===he||typeof he=="object"&&he!==null&&he.$$typeof===ie&&Es(he)===S.type){a(C,S.sibling),V=n(S,O.props),Pl(V,O),V.return=C,C=V;break e}a(C,S);break}else t(C,S);S=S.sibling}O.type===Fe?(V=bs(O.props.children,C.mode,V,O.key),Pl(V,O),V.return=C,C=V):(V=ti(O.type,O.key,O.props,null,C.mode,V),Pl(V,O),V.return=C,C=V)}return d(C);case Te:e:{for(he=O.key;S!==null;){if(S.key===he)if(S.tag===4&&S.stateNode.containerInfo===O.containerInfo&&S.stateNode.implementation===O.implementation){a(C,S.sibling),V=n(S,O.children||[]),V.return=C,C=V;break e}else{a(C,S);break}else t(C,S);S=S.sibling}V=ec(O,C.mode,V),V.return=C,C=V}return d(C);case ie:return O=Es(O),Be(C,S,O,V)}if(J(O))return re(C,S,O,V);if(ne(O)){if(he=ne(O),typeof he!="function")throw Error(c(150));return O=he.call(O),be(C,S,O,V)}if(typeof O.then=="function")return Be(C,S,ui(O),V);if(O.$$typeof===Le)return Be(C,S,ii(C,O),V);fi(C,O)}return typeof O=="string"&&O!==""||typeof O=="number"||typeof O=="bigint"?(O=""+O,S!==null&&S.tag===6?(a(C,S.sibling),V=n(S,O),V.return=C,C=V):(a(C,S),V=Wo(O,C.mode,V),V.return=C,C=V),d(C)):a(C,S)}return function(C,S,O,V){try{Wn=0;var he=Be(C,S,O,V);return ln=null,he}catch(Se){if(Se===an||Se===ci)throw Se;var Je=ca(29,Se,null,C.mode);return Je.lanes=V,Je.return=C,Je}finally{}}}var Ts=Vf(!0),Hf=Vf(!1),Vl=!1;function dc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function uc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Hl(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ql(e,t,a){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(rt&2)!==0){var n=l.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),l.pending=t,t=ei(e),Af(e,null,a),t}return Wr(e,l,t,a),ei(e)}function er(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,Gr(e,a)}}function fc(e,t){var a=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var n=null,r=null;if(a=a.firstBaseUpdate,a!==null){do{var d={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};r===null?n=r=d:r=r.next=d,a=a.next}while(a!==null);r===null?n=r=t:r=r.next=t}else n=r=t;a={baseState:l.baseState,firstBaseUpdate:n,lastBaseUpdate:r,shared:l.shared,callbacks:l.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var mc=!1;function tr(){if(mc){var e=tn;if(e!==null)throw e}}function ar(e,t,a,l){mc=!1;var n=e.updateQueue;Vl=!1;var r=n.firstBaseUpdate,d=n.lastBaseUpdate,f=n.shared.pending;if(f!==null){n.shared.pending=null;var b=f,D=b.next;b.next=null,d===null?r=D:d.next=D,d=b;var L=e.alternate;L!==null&&(L=L.updateQueue,f=L.lastBaseUpdate,f!==d&&(f===null?L.firstBaseUpdate=D:f.next=D,L.lastBaseUpdate=b))}if(r!==null){var H=n.baseState;d=0,L=D=b=null,f=r;do{var k=f.lane&-536870913,M=k!==f.lane;if(M?(Ke&k)===k:(l&k)===k){k!==0&&k===Ns&&(mc=!0),L!==null&&(L=L.next={lane:0,tag:f.tag,payload:f.payload,callback:null,next:null});e:{var re=e,be=f;k=t;var Be=a;switch(be.tag){case 1:if(re=be.payload,typeof re=="function"){H=re.call(Be,H,k);break e}H=re;break e;case 3:re.flags=re.flags&-65537|128;case 0:if(re=be.payload,k=typeof re=="function"?re.call(Be,H,k):re,k==null)break e;H=le({},H,k);break e;case 2:Vl=!0}}k=f.callback,k!==null&&(e.flags|=64,M&&(e.flags|=8192),M=n.callbacks,M===null?n.callbacks=[k]:M.push(k))}else M={lane:k,tag:f.tag,payload:f.payload,callback:f.callback,next:null},L===null?(D=L=M,b=H):L=L.next=M,d|=k;if(f=f.next,f===null){if(f=n.shared.pending,f===null)break;M=f,f=M.next,M.next=null,n.lastBaseUpdate=M,n.shared.pending=null}}while(!0);L===null&&(b=H),n.baseState=b,n.firstBaseUpdate=D,n.lastBaseUpdate=L,r===null&&(n.shared.lanes=0),Ql|=d,e.lanes=d,e.memoizedState=H}}function qf(e,t){if(typeof e!="function")throw Error(c(191,e));e.call(t)}function $f(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)qf(a[e],t)}var $l=st(null),mi=st(0);function Yf(e,t){e=Tl,B(mi,e),B($l,t),Tl=e|t.baseLanes}function pc(){B(mi,Tl),B($l,$l.current)}function _c(){Tl=mi.current,T($l),T(mi)}var Xt=st(null),ta=null;function Yl(e){var t=e.alternate;B(Kt,Kt.current&1),B(Xt,e),ta===null&&(t===null||$l.current!==null||t.memoizedState!==null)&&(ta=e)}function hc(e){B(Kt,Kt.current),B(Xt,e),ta===null&&(ta=e)}function Xf(e){e.tag===22?(B(Kt,Kt.current),B(Xt,e),ta===null&&(ta=e)):Xl()}function Xl(){B(Kt,Kt.current),B(Xt,Xt.current)}function xa(e){T(Xt),ta===e&&(ta=null),T(Kt)}var Kt=st(0);function lr(e,t){B(Xt,Xt.current),B(Kt,t)}function gc(e){T(Kt),T(Xt),ta===e&&(ta=null)}function pi(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Bd(a)||Id(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Nl=0,ze=null,pt=null,Ft=null,_i=!1,sn=!1,ks=!1,hi=0,sr=0,nn=null,fg=0;function Dt(){throw Error(c(321))}function xc(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!ga(e[a],t[a]))return!1;return!0}function bc(e,t,a,l,n,r){return Nl=r,ze=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Q.H=e===null||e.memoizedState===null?Dm:Rm,ks=!1,r=a(l,n),ks=!1,sn&&(r=Jf(t,a,l,n)),Kf(e),r}function Kf(e){Q.H=Si;var t=pt!==null&&pt.next!==null;if(Nl=0,Ft=pt=ze=null,_i=!1,sr=0,nn=null,t)throw Error(c(300));e===null||zt||(e=e.dependencies,e!==null&&ri(e)&&(zt=!0))}function Jf(e,t,a,l){ze=e;var n=0;do{if(sn&&(nn=null),sr=0,sn=!1,25<=n)throw Error(c(301));if(n+=1,Ft=pt=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}Q.H=yg,r=t(a,l)}while(sn);return r}function mg(){var e=Q.H,t=e.useState()[0];return t=typeof t.then=="function"?nr(t):t,e=e.useState()[0],(pt!==null?pt.memoizedState:null)!==e&&(ze.flags|=1024),t}function yc(){var e=hi!==0;return hi=0,e}function vc(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function wc(e){if(_i){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}_i=!1}Nl=0,Ft=pt=ze=null,sn=!1,sr=hi=0,nn=null}function la(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ft===null?ze.memoizedState=Ft=e:Ft=Ft.next=e,Ft}function Mt(){if(pt===null){var e=ze.alternate;e=e!==null?e.memoizedState:null}else e=pt.next;var t=Ft===null?ze.memoizedState:Ft.next;if(t!==null)Ft=t,pt=e;else{if(e===null)throw ze.alternate===null?Error(c(467)):Error(c(310));pt=e,e={memoizedState:pt.memoizedState,baseState:pt.baseState,baseQueue:pt.baseQueue,queue:pt.queue,next:null},Ft===null?ze.memoizedState=Ft=e:Ft=Ft.next=e}return Ft}function gi(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function nr(e){var t=sr;return sr+=1,nn===null&&(nn=[]),e=If(nn,e,t),t=ze,(Ft===null?t.memoizedState:Ft.next)===null&&(t=t.alternate,Q.H=t===null||t.memoizedState===null?Dm:Rm),e}function xi(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return nr(e);if(e.$$typeof===z)return;if(e.$$typeof===Le)return Yt(e)}throw Error(c(438,String(e)))}function Sc(e){var t=null,a=ze.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var l=ze.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(t={data:l.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=gi(),ze.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),l=0;l<e;l++)a[l]=De;return t.index++,a}function jl(e,t){return typeof t=="function"?t(e):t}function bi(e){var t=Mt();return Nc(t,pt,e)}function Nc(e,t,a){var l=e.queue;if(l===null)throw Error(c(311));l.lastRenderedReducer=a;var n=e.baseQueue,r=l.pending;if(r!==null){if(n!==null){var d=n.next;n.next=r.next,r.next=d}t.baseQueue=n=r,l.pending=null}if(r=e.baseState,n===null)e.memoizedState=r;else{t=n.next;var f=d=null,b=null,D=t,L=!1;do{var H=D.lane&-536870913;if(H!==D.lane?(Ke&H)===H:(Nl&H)===H){var k=D.revertLane;if(k===0)b!==null&&(b=b.next={lane:0,revertLane:0,gesture:null,action:D.action,hasEagerState:D.hasEagerState,eagerState:D.eagerState,next:null}),H===Ns&&(L=!0);else if((Nl&k)===k){D=D.next,k===Ns&&(L=!0);continue}else H={lane:0,revertLane:D.revertLane,gesture:null,action:D.action,hasEagerState:D.hasEagerState,eagerState:D.eagerState,next:null},b===null?(f=b=H,d=r):b=b.next=H,ze.lanes|=k,Ql|=k;H=D.action,ks&&a(r,H),r=D.hasEagerState?D.eagerState:a(r,H)}else k={lane:H,revertLane:D.revertLane,gesture:D.gesture,action:D.action,hasEagerState:D.hasEagerState,eagerState:D.eagerState,next:null},b===null?(f=b=k,d=r):b=b.next=k,ze.lanes|=H,Ql|=H;D=D.next}while(D!==null&&D!==t);if(b===null?d=r:b.next=f,!ga(r,e.memoizedState)&&(zt=!0,L&&(a=tn,a!==null)))throw a;e.memoizedState=r,e.baseState=d,e.baseQueue=b,l.lastRenderedState=r}return n===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function jc(e){var t=Mt(),a=t.queue;if(a===null)throw Error(c(311));a.lastRenderedReducer=e;var l=a.dispatch,n=a.pending,r=t.memoizedState;if(n!==null){a.pending=null;var d=n=n.next;do r=e(r,d.action),d=d.next;while(d!==n);ga(r,t.memoizedState)||(zt=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),a.lastRenderedState=r}return[r,l]}function Zf(e,t,a){var l=ze,n=Mt(),r=Pe;if(r){if(a===void 0)throw Error(c(407));a=a()}else a=t();var d=!ga((pt||n).memoizedState,a);if(d&&(n.memoizedState=a,zt=!0),n=n.queue,Tc(em.bind(null,l,n,e),[e]),e=n.getSnapshot!==t||d||Ft!==null&&(Ft.memoizedState.tag&1)!==0,rn(e?9:8,{destroy:void 0},Wf.bind(null,l,n,a,t),null),e){if(l.flags|=2048,gt===null)throw Error(c(349));r||(Nl&127)!==0||Qf(l,t,a)}return a}function Qf(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=ze.updateQueue,t===null?(t=gi(),ze.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Wf(e,t,a,l){t.value=a,t.getSnapshot=l,tm(t)&&am(e)}function em(e,t,a){return a(function(){tm(t)&&am(e)})}function tm(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!ga(e,a)}catch{return!0}}function am(e){var t=xs(e,2);t!==null&&ma(t,e,2)}function Ec(e){var t=la();if(typeof e=="function"){var a=e;if(e=a(),ks){$e(!0);try{a()}finally{$e(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:jl,lastRenderedState:e},t}function lm(e,t,a,l){return e.baseState=a,Nc(e,pt,typeof l=="function"?l:jl)}function pg(e,t,a,l,n){if(wi(e))throw Error(c(485));if(e=t.action,e!==null){var r={payload:n,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(d){r.listeners.push(d)}};Q.T!==null?a(!0):r.isTransition=!1,l(r),a=t.pending,a===null?(r.next=t.pending=r,sm(t,r)):(r.next=a.next,t.pending=a.next=r)}}function sm(e,t){var a=t.action,l=t.payload,n=e.state;if(t.isTransition){var r=Q.T,d={};d.types=r!==null?r.types:null,Q.T=d;try{var f=a(n,l),b=Q.S;b!==null&&b(d,f),nm(e,t,f)}catch(D){Ac(e,t,D)}finally{r!==null&&d.types!==null&&(r.types=d.types),Q.T=r}}else try{r=a(n,l),nm(e,t,r)}catch(D){Ac(e,t,D)}}function nm(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(l){rm(e,t,l)},function(l){return Ac(e,t,l)}):rm(e,t,a)}function rm(e,t,a){t.status="fulfilled",t.value=a,im(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,sm(e,a)))}function Ac(e,t,a){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do t.status="rejected",t.reason=a,im(t),t=t.next;while(t!==l)}e.action=null}function im(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function om(e,t){return t}function cm(e,t){if(Pe){var a=gt.formState;if(a!==null){e:{var l=ze;if(Pe){if(vt){t:{for(var n=vt,r=Da;n.nodeType!==8;){if(!r){n=null;break t}if(n=Oa(n.nextSibling),n===null){n=null;break t}}r=n.data,n=r==="F!"||r==="F"?n:null}if(n){vt=Oa(n.nextSibling),l=n.data==="F!";break e}}Il(l)}l=!1}l&&(t=a[0])}}return a=la(),a.memoizedState=a.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:om,lastRenderedState:t},a.queue=l,a=Tm.bind(null,ze,l),l.dispatch=a,l=Ec(!1),r=Oc.bind(null,ze,!1,l.queue),l=la(),n={state:t,dispatch:null,action:e,pending:null},l.queue=n,a=pg.bind(null,ze,n,r,a),n.dispatch=a,l.memoizedState=e,[t,a,!1]}function dm(e){var t=Mt();return um(t,pt,e)}function um(e,t,a){if(t=Nc(e,t,om)[0],e=bi(jl)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var l=nr(t)}catch(d){throw d===an?ci:d}else l=t;t=Mt();var n=t.queue,r=n.dispatch;return a!==t.memoizedState&&(ze.flags|=2048,rn(9,{destroy:void 0},_g.bind(null,n,a),null)),[l,r,e]}function _g(e,t){e.action=t}function fm(e){var t=Mt(),a=pt;if(a!==null)return um(t,a,e);Mt(),t=t.memoizedState,a=Mt();var l=a.queue.dispatch;return a.memoizedState=e,[t,l,!1]}function rn(e,t,a,l){return e={tag:e,create:a,deps:l,inst:t,next:null},t=ze.updateQueue,t===null&&(t=gi(),ze.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(l=a.next,a.next=e,e.next=l,t.lastEffect=e),e}function mm(){return Mt().memoizedState}function yi(e,t,a,l){var n=la();ze.flags|=e,n.memoizedState=rn(1|t,{destroy:void 0},a,l===void 0?null:l)}function vi(e,t,a,l){var n=Mt();l=l===void 0?null:l;var r=n.memoizedState.inst;pt!==null&&l!==null&&xc(l,pt.memoizedState.deps)?n.memoizedState=rn(t,r,a,l):(ze.flags|=e,n.memoizedState=rn(1|t,r,a,l))}function pm(e,t){yi(8390656,8,e,t)}function Tc(e,t){vi(2048,8,e,t)}function hg(e){ze.flags|=4;var t=ze.updateQueue;if(t===null)t=gi(),ze.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function _m(e){var t=Mt().memoizedState;return hg({ref:t,nextImpl:e}),function(){if((rt&2)!==0)throw Error(c(440));return t.impl.apply(void 0,arguments)}}function hm(e,t){return vi(4,2,e,t)}function gm(e,t){return vi(4,4,e,t)}function xm(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function bm(e,t,a){a=a!=null?a.concat([e]):null,vi(4,4,xm.bind(null,t,e),a)}function kc(){}function ym(e,t){var a=Mt();t=t===void 0?null:t;var l=a.memoizedState;return t!==null&&xc(t,l[1])?l[0]:(a.memoizedState=[e,t],e)}function vm(e,t){var a=Mt();t=t===void 0?null:t;var l=a.memoizedState;if(t!==null&&xc(t,l[1]))return l[0];if(l=e(),ks){$e(!0);try{e()}finally{$e(!1)}}return a.memoizedState=[l,t],l}function Cc(e,t,a){return a===void 0||(Nl&1073741824)!==0&&(Ke&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=Dp(),ze.lanes|=e,Ql|=e,a)}function wm(e,t,a,l){return ga(a,t)?a:$l.current!==null?(e=Cc(e,a,l),ga(e,t)||(zt=!0),e):(Nl&106)===0||(Nl&1073741824)!==0&&(Ke&261930)===0?(zt=!0,e.memoizedState=a):(e=Dp(),ze.lanes|=e,Ql|=e,t)}function Sm(e,t,a,l,n){var r=me.p;me.p=r!==0&&8>r?r:8;var d=Q.T,f={};f.types=d!==null?d.types:null,Q.T=f,Oc(e,!1,t,a);try{var b=n(),D=Q.S;if(D!==null&&D(f,b),b!==null&&typeof b=="object"&&typeof b.then=="function"){var L=ug(b,l);rr(e,t,L,wa(e))}else rr(e,t,l,wa(e))}catch(H){rr(e,t,{then:function(){},status:"rejected",reason:H},wa())}finally{me.p=r,d!==null&&f.types!==null&&(d.types=f.types),Q.T=d}}function gg(){}function Dc(e,t,a,l){if(e.tag!==5)throw Error(c(476));var n=Nm(e).queue;Sm(e,n,t,tt,a===null?gg:function(){return jm(e),a(l)})}function Nm(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:tt,baseState:tt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:jl,lastRenderedState:tt},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:jl,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function jm(e){var t=Nm(e);t.next===null&&(t=e.alternate.memoizedState),rr(e,t.next.queue,{},wa())}function Rc(){return Yt(En)}function Em(){return Mt().memoizedState}function Am(){return Mt().memoizedState}function xg(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=wa();e=Hl(a);var l=ql(t,e,a);l!==null&&(ma(l,t,a),er(l,t,a)),t={cache:rc()},e.payload=t;return}t=t.return}}function bg(e,t,a){var l=wa();a={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},wi(e)?km(t,a):(a=Zo(e,t,a,l),a!==null&&(ma(a,e,l),Cm(a,t,l)))}function Tm(e,t,a){var l=wa();rr(e,t,a,l)}function rr(e,t,a,l){var n={lane:l,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(wi(e))km(t,n);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var d=t.lastRenderedState,f=r(d,a);if(n.hasEagerState=!0,n.eagerState=f,ga(f,d))return Wr(e,t,n,0),gt===null&&Qr(),!1}catch{}finally{}if(a=Zo(e,t,n,l),a!==null)return ma(a,e,l),Cm(a,t,l),!0}return!1}function Oc(e,t,a,l){if(l={lane:2,revertLane:Sd(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},wi(e)){if(t)throw Error(c(479))}else t=Zo(e,a,l,2),t!==null&&ma(t,e,2)}function wi(e){var t=e.alternate;return e===ze||t!==null&&t===ze}function km(e,t){sn=_i=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Cm(e,t,a){if((a&4194048)!==0){var l=t.lanes;l&=e.pendingLanes,a|=l,t.lanes=a,Gr(e,a)}}var Si={readContext:Yt,use:xi,useCallback:Dt,useContext:Dt,useEffect:Dt,useImperativeHandle:Dt,useLayoutEffect:Dt,useInsertionEffect:Dt,useMemo:Dt,useReducer:Dt,useRef:Dt,useState:Dt,useDebugValue:Dt,useDeferredValue:Dt,useTransition:Dt,useSyncExternalStore:Dt,useId:Dt,useHostTransitionStatus:Dt,useFormState:Dt,useActionState:Dt,useOptimistic:Dt,useMemoCache:Dt,useCacheRefresh:Dt,useEffectEvent:Dt},Dm={readContext:Yt,use:xi,useCallback:function(e,t){return la().memoizedState=[e,t===void 0?null:t],e},useContext:Yt,useEffect:pm,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,yi(4194308,4,xm.bind(null,t,e),a)},useLayoutEffect:function(e,t){return yi(4194308,4,e,t)},useInsertionEffect:function(e,t){yi(4,2,e,t)},useMemo:function(e,t){var a=la();t=t===void 0?null:t;var l=e();if(ks){$e(!0);try{e()}finally{$e(!1)}}return a.memoizedState=[l,t],l},useReducer:function(e,t,a){var l=la();if(a!==void 0){var n=a(t);if(ks){$e(!0);try{a(t)}finally{$e(!1)}}}else n=t;return l.memoizedState=l.baseState=n,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},l.queue=e,e=e.dispatch=bg.bind(null,ze,e),[l.memoizedState,e]},useRef:function(e){var t=la();return e={current:e},t.memoizedState=e},useState:function(e){e=Ec(e);var t=e.queue,a=Tm.bind(null,ze,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:kc,useDeferredValue:function(e,t){var a=la();return Cc(a,e,t)},useTransition:function(){var e=Ec(!1);return e=Sm.bind(null,ze,e.queue,!0,!1),la().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var l=ze,n=la();if(Pe){if(a===void 0)throw Error(c(407));a=a()}else{if(a=t(),gt===null)throw Error(c(349));(Ke&127)!==0||Qf(l,t,a)}n.memoizedState=a;var r={value:a,getSnapshot:t};return n.queue=r,pm(em.bind(null,l,r,e),[e]),l.flags|=2048,rn(9,{destroy:void 0},Wf.bind(null,l,r,a,t),null),a},useId:function(){var e=la(),t=gt.identifierPrefix;if(Pe){var a=tl,l=el;a=(l&~(1<<32-Ct(l)-1)).toString(32)+a,t="_"+t+"R_"+a,a=hi++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=fg++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Rc,useFormState:cm,useActionState:cm,useOptimistic:function(e){var t=la();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Oc.bind(null,ze,!0,a),a.dispatch=t,[e,t]},useMemoCache:Sc,useCacheRefresh:function(){return la().memoizedState=xg.bind(null,ze)},useEffectEvent:function(e){var t=la(),a={impl:e};return t.memoizedState=a,function(){if((rt&2)!==0)throw Error(c(440));return a.impl.apply(void 0,arguments)}}},Rm={readContext:Yt,use:xi,useCallback:ym,useContext:Yt,useEffect:Tc,useImperativeHandle:bm,useInsertionEffect:hm,useLayoutEffect:gm,useMemo:vm,useReducer:bi,useRef:mm,useState:function(){return bi(jl)},useDebugValue:kc,useDeferredValue:function(e,t){var a=Mt();return wm(a,pt.memoizedState,e,t)},useTransition:function(){var e=bi(jl)[0],t=Mt().memoizedState;return[typeof e=="boolean"?e:nr(e),t]},useSyncExternalStore:Zf,useId:Em,useHostTransitionStatus:Rc,useFormState:dm,useActionState:dm,useOptimistic:function(e,t){var a=Mt();return lm(a,pt,e,t)},useMemoCache:Sc,useCacheRefresh:Am,useEffectEvent:_m},yg={readContext:Yt,use:xi,useCallback:ym,useContext:Yt,useEffect:Tc,useImperativeHandle:bm,useInsertionEffect:hm,useLayoutEffect:gm,useMemo:vm,useReducer:jc,useRef:mm,useState:function(){return jc(jl)},useDebugValue:kc,useDeferredValue:function(e,t){var a=Mt();return pt===null?Cc(a,e,t):wm(a,pt.memoizedState,e,t)},useTransition:function(){var e=jc(jl)[0],t=Mt().memoizedState;return[typeof e=="boolean"?e:nr(e),t]},useSyncExternalStore:Zf,useId:Em,useHostTransitionStatus:Rc,useFormState:fm,useActionState:fm,useOptimistic:function(e,t){var a=Mt();return pt!==null?lm(a,pt,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Sc,useCacheRefresh:Am,useEffectEvent:_m};function Mc(e,t,a,l){t=e.memoizedState,a=a(l,t),a=a==null?t:le({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Lc={enqueueSetState:function(e,t,a){e=e._reactInternals;var l=wa(),n=Hl(l);n.payload=t,a!=null&&(n.callback=a),t=ql(e,n,l),t!==null&&(ma(t,e,l),er(t,e,l))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var l=wa(),n=Hl(l);n.tag=1,n.payload=t,a!=null&&(n.callback=a),t=ql(e,n,l),t!==null&&(ma(t,e,l),er(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=wa(),l=Hl(a);l.tag=2,t!=null&&(l.callback=t),t=ql(e,l,a),t!==null&&(ma(t,e,a),er(t,e,a))}};function Om(e,t,a,l,n,r,d){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,r,d):t.prototype&&t.prototype.isPureReactComponent?!$n(a,l)||!$n(n,r):!0}function Mm(e,t,a,l){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,l),t.state!==e&&Lc.enqueueReplaceState(t,t.state,null)}function Cs(e,t){var a=t;if("ref"in t){a={};for(var l in t)l!=="ref"&&(a[l]=t[l])}if(e=e.defaultProps){a===t&&(a=le({},a));for(var n in e)a[n]===void 0&&(a[n]=e[n])}return a}function Lm(e){Zr(e)}function Um(e){console.error(e)}function Fm(e){Zr(e)}function Ni(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(l){setTimeout(function(){throw l})}}function zm(e,t,a){try{var l=e.onCaughtError;l(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function Uc(e,t,a){return a=Hl(a),a.tag=3,a.payload={element:null},a.callback=function(){Ni(e,t)},a}function Bm(e){return e=Hl(e),e.tag=3,e}function Im(e,t,a,l){var n=a.type.getDerivedStateFromError;if(typeof n=="function"){var r=l.value;e.payload=function(){return n(r)},e.callback=function(){zm(t,a,l)}}var d=a.stateNode;d!==null&&typeof d.componentDidCatch=="function"&&(e.callback=function(){zm(t,a,l),typeof n!="function"&&(Wl===null?Wl=new Set([this]):Wl.add(this));var f=l.stack;this.componentDidCatch(l.value,{componentStack:f!==null?f:""})})}function vg(e,t,a,l,n){if(a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(t=a.alternate,t!==null&&ws(t,a,n,!0),a=Xt.current,a!==null){switch(a.tag){case 31:case 13:case 19:return ta===null?qi():a.alternate===null&&Rt===0&&(Rt=3),a.flags&=-257,a.flags|=65536,a.lanes=n,l===di?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([l]):t.add(l),yd(e,l,n)),!1;case 22:return a.flags|=65536,l===di?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([l])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([l]):a.add(l)),yd(e,l,n)),!1}throw Error(c(435,a.tag))}return yd(e,l,n),qi(),!1}if(Pe)return t=Xt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=n,l!==ac&&(e=Error(c(422),{cause:l}),Kn(Ta(e,a)))):(l!==ac&&(t=Error(c(423),{cause:l}),Kn(Ta(t,a))),e=e.current.alternate,e.flags|=65536,n&=-n,e.lanes|=n,l=Ta(l,a),n=Uc(e.stateNode,l,n),fc(e,n),Rt!==4&&(Rt=2)),!1;var r=Error(c(520),{cause:l});if(r=Ta(r,a),pr===null?pr=[r]:pr.push(r),Rt!==4&&(Rt=2),t===null)return!0;l=Ta(l,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=n&-n,a.lanes|=e,e=Uc(a.stateNode,l,e),fc(a,e),!1;case 1:if(t=a.type,r=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(Wl===null||!Wl.has(r))))return a.flags|=65536,n&=-n,a.lanes|=n,n=Bm(n),Im(n,e,a,l),fc(a,n),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Fc=Error(c(461)),zt=!1;function Pt(e,t,a,l){t.child=e===null?Hf(t,null,a,l):Ts(t,e.child,a,l)}function Gm(e,t,a,l,n){a=a.render;var r=t.ref;if("ref"in l){var d={};for(var f in l)f!=="ref"&&(d[f]=l[f])}else d=l;return Ss(t),l=bc(e,t,a,d,r,n),f=yc(),e!==null&&!zt?(vc(e,t,n),El(e,t,n)):(Pe&&f&&li(t),t.flags|=1,Pt(e,t,l,n),t.child)}function Pm(e,t,a,l,n){if(e===null){var r=a.type;return typeof r=="function"&&!Qo(r)&&r.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=r,Vm(e,t,r,l,n)):(e=ti(a.type,null,l,t,t.mode,n),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!qc(e,n)){var d=r.memoizedProps;if(a=a.compare,a=a!==null?a:$n,a(d,l)&&e.ref===t.ref)return El(e,t,n)}return t.flags|=1,e=yl(r,l),e.ref=t.ref,e.return=t,t.child=e}function Vm(e,t,a,l,n){if(e!==null){var r=e.memoizedProps;if($n(r,l)&&e.ref===t.ref)if(zt=!1,t.pendingProps=l=r,qc(e,n))(e.flags&131072)!==0&&(zt=!0);else return t.lanes=e.lanes,El(e,t,n)}return zc(e,t,a,l,n)}function Hm(e,t,a,l){var n=l.children,r=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((t.flags&128)!==0){if(r=r!==null?r.baseLanes|a:a,e!==null){for(l=t.child=e.child,n=0;l!==null;)n=n|l.lanes|l.childLanes,l=l.sibling;l=n&~r}else l=0,t.child=null;return qm(e,t,r,a,l)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&oi(t,r!==null?r.cachePool:null),r!==null?Yf(t,r):pc(),Xf(t);else return l=t.lanes=536870912,qm(e,t,r!==null?r.baseLanes|a:a,a,l)}else r!==null?(oi(t,r.cachePool),Yf(t,r),Xl(),t.memoizedState=null):(e!==null&&oi(t,null),pc(),Xl());return Pt(e,t,n,a),t.child}function ir(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function qm(e,t,a,l,n){var r=oc();return r=r===null?null:{parent:Ut._currentValue,pool:r},t.memoizedState={baseLanes:a,cachePool:r},e!==null&&oi(t,null),pc(),Xf(t),e!==null&&ws(e,t,l,!0),t.childLanes=n,null}function ji(e,t){return t=Ei({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function $m(e,t,a){return Ts(t,e.child,null,a),e=ji(t,t.pendingProps),e.flags|=2,xa(t),t.memoizedState=null,e}function wg(e,t,a){var l=t.pendingProps,n=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Pe){if(l.mode==="hidden")return e=ji(t,l),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},ir(null,e);if(hc(t),(e=vt)?(e=x_(e,Da),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:zl!==null?{id:el,overflow:tl}:null,retryLane:536870912,hydrationErrors:null},a=kf(e),a.return=t,t.child=a,Ht=t,vt=null)):e=null,e===null)throw Il(t);return t.lanes=536870912,null}return ji(t,l)}var r=e.memoizedState;if(r!==null){var d=r.dehydrated;if(hc(t),n)if(t.flags&256)t.flags&=-257,t=$m(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(c(558));else if(zt||ws(e,t,a,!1),n=(a&e.childLanes)!==0,zt||n){if($l.current===null){if(l=gt,l!==null&&(d=Un(l,a),d!==0&&d!==r.retryLane))throw r.retryLane=d,xs(e,d),ma(l,e,d),Fc;qi()}t=$m(e,t,a)}else e=r.treeContext,vt=Oa(d.nextSibling),Ht=t,Pe=!0,Bl=null,Da=!1,e!==null&&Rf(t,e),t=ji(t,l),t.flags|=134221824;return t}return e=yl(e.child,{mode:l.mode,children:l.children}),e.ref=t.ref,t.child=e,e.return=t,e}function on(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(c(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function zc(e,t,a,l,n){return Ss(t),a=bc(e,t,a,l,void 0,n),l=yc(),e!==null&&!zt?(vc(e,t,n),El(e,t,n)):(Pe&&l&&li(t),t.flags|=1,Pt(e,t,a,n),t.child)}function Ym(e,t,a,l,n,r){return Ss(t),t.updateQueue=null,a=Jf(t,l,a,n),Kf(e),l=yc(),e!==null&&!zt?(vc(e,t,r),El(e,t,r)):(Pe&&l&&li(t),t.flags|=1,Pt(e,t,a,r),t.child)}function Xm(e,t,a,l,n){if(Ss(t),t.stateNode===null){var r=Zs,d=a.contextType;typeof d=="object"&&d!==null&&(r=Yt(d)),r=new a(l,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Lc,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=l,r.state=t.memoizedState,r.refs={},dc(t),d=a.contextType,r.context=typeof d=="object"&&d!==null?Yt(d):Zs,r.state=t.memoizedState,d=a.getDerivedStateFromProps,typeof d=="function"&&(Mc(t,a,d,l),r.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(d=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),d!==r.state&&Lc.enqueueReplaceState(r,r.state,null),ar(t,l,r,n),tr(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),l=!0}else if(e===null){r=t.stateNode;var f=t.memoizedProps,b=Cs(a,f);r.props=b;var D=r.context,L=a.contextType;d=Zs,typeof L=="object"&&L!==null&&(d=Yt(L));var H=a.getDerivedStateFromProps;L=typeof H=="function"||typeof r.getSnapshotBeforeUpdate=="function",f=t.pendingProps!==f,L||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(f||D!==d)&&Mm(t,r,l,d),Vl=!1;var k=t.memoizedState;r.state=k,ar(t,l,r,n),tr(),D=t.memoizedState,f||k!==D||Vl?(typeof H=="function"&&(Mc(t,a,H,l),D=t.memoizedState),(b=Vl||Om(t,a,b,l,k,D,d))?(L||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=D),r.props=l,r.state=D,r.context=d,l=b):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{r=t.stateNode,uc(e,t),d=t.memoizedProps,L=Cs(a,d),r.props=L,H=t.pendingProps,k=r.context,D=a.contextType,b=Zs,typeof D=="object"&&D!==null&&(b=Yt(D)),f=a.getDerivedStateFromProps,(D=typeof f=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(d!==H||k!==b)&&Mm(t,r,l,b),Vl=!1,k=t.memoizedState,r.state=k,ar(t,l,r,n),tr();var M=t.memoizedState;d!==H||k!==M||Vl||e!==null&&e.dependencies!==null&&ri(e.dependencies)?(typeof f=="function"&&(Mc(t,a,f,l),M=t.memoizedState),(L=Vl||Om(t,a,L,l,k,M,b)||e!==null&&e.dependencies!==null&&ri(e.dependencies))?(D||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(l,M,b),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(l,M,b)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||d===e.memoizedProps&&k===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||d===e.memoizedProps&&k===e.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=M),r.props=l,r.state=M,r.context=b,l=L):(typeof r.componentDidUpdate!="function"||d===e.memoizedProps&&k===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||d===e.memoizedProps&&k===e.memoizedState||(t.flags|=1024),l=!1)}return r=l,on(e,t),l=(t.flags&128)!==0,r||l?(r=t.stateNode,a=l&&typeof a.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&l?(t.child=Ts(t,e.child,null,n),t.child=Ts(t,null,a,n)):Pt(e,t,a,n),t.memoizedState=r.state,e=t.child):e=El(e,t,n),e}function Km(e,t,a,l){return ys(),t.flags|=256,Pt(e,t,a,l),t.child}var Bc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ic(e){return{baseLanes:e,cachePool:zf()}}function Gc(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=va),e}function Jm(e,t,a){var l=t.pendingProps,n=!1,r=(t.flags&128)!==0,d;if((d=r)||(d=e!==null&&e.memoizedState===null?!1:(Kt.current&2)!==0),d&&(n=!0,t.flags&=-129),d=(t.flags&32)!==0,t.flags&=-33,e===null){if(Pe){if(n?Yl(t):Xl(),(e=vt)?(e=x_(e,Da),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:zl!==null?{id:el,overflow:tl}:null,retryLane:536870912,hydrationErrors:null},a=kf(e),a.return=t,t.child=a,Ht=t,vt=null)):e=null,e===null)throw Il(t);return Id(e)?t.lanes=32:t.lanes=536870912,null}return r=l.children,l=l.fallback,n?(Xl(),n=t.mode,r=Ei({mode:"hidden",children:r},n),l=bs(l,n,a,null),r.return=t,l.return=t,r.sibling=l,t.child=r,l=t.child,l.memoizedState=Ic(a),l.childLanes=Gc(e,d,a),t.memoizedState=Bc,ir(null,l)):(Yl(t),Pc(t,r))}var f=e.memoizedState;if(f!==null){var b=f.dehydrated;if(b!==null)return Sg(e,t,r,d,l,b,f,a)}return n?(Xl(),n=l.fallback,r=t.mode,f=e.child,b=f.sibling,l=yl(f,{mode:"hidden",children:l.children}),l.subtreeFlags=f.subtreeFlags&1206910976,b!==null?n=yl(b,n):(n=bs(n,r,a,null),n.flags|=2),n.return=t,l.return=t,l.sibling=n,t.child=l,ir(null,l),l=t.child,n=e.child.memoizedState,n===null?n=Ic(a):(r=n.cachePool,r!==null?(f=Ut._currentValue,r=r.parent!==f?{parent:f,pool:f}:r):r=zf(),n={baseLanes:n.baseLanes|a,cachePool:r}),l.memoizedState=n,l.childLanes=Gc(e,d,a),t.memoizedState=Bc,ir(e.child,l)):(Yl(t),a=e.child,e=a.sibling,a=yl(a,{mode:"visible",children:l.children}),a.return=t,a.sibling=null,e!==null&&(d=t.deletions,d===null?(t.deletions=[e],t.flags|=16):d.push(e)),t.child=a,t.memoizedState=null,a)}function Pc(e,t){return t=Ei({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Ei(e,t){return e=ca(22,e,null,t),e.lanes=0,e}function Ai(e,t,a){return Ts(t,e.child,null,a),e=Pc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Sg(e,t,a,l,n,r,d,f){if(a)return t.flags&256?(Yl(t),t.flags&=-257,Ai(e,t,f)):t.memoizedState!==null?(Xl(),t.child=e.child,t.flags|=128,null):(Xl(),r=n.fallback,d=t.mode,n=Ei({mode:"visible",children:n.children},d),r=bs(r,d,f,null),r.flags|=2,n.return=t,r.return=t,n.sibling=r,t.child=n,Ts(t,e.child,null,f),n=t.child,n.memoizedState=Ic(f),n.childLanes=Gc(e,l,f),t.memoizedState=Bc,ir(null,n));if(Yl(t),Id(r)){if(l=r.nextSibling&&r.nextSibling.dataset,l)var b=l.dgst;return l=b,l!==""&&(n=Error(c(419)),n.stack="",n.digest=l,Kn({value:n,source:null,stack:null})),Ai(e,t,f)}if(zt||ws(e,t,f,!1),l=(f&e.childLanes)!==0,zt||l){if($l.current!==null)return Ai(e,t,f);if(l=gt,l!==null&&(n=Un(l,f),n!==0&&n!==d.retryLane))throw d.retryLane=n,xs(e,n),ma(l,e,n),Fc;return Bd(r)||qi(),Ai(e,t,f)}return Bd(r)?(t.flags|=192,t.child=e.child,null):(e=d.treeContext,vt=Oa(r.nextSibling),Ht=t,Pe=!0,Bl=null,Da=!1,e!==null&&Rf(t,e),t=Pc(t,n.children),t.flags|=134221824,t)}function Zm(e,t,a){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t),ni(e.return,t,a)}function Qm(e){for(var t=null;e!==null;){var a=e.alternate;a!==null&&pi(a)===null&&(t=e),e=e.sibling}return t}function Ti(e,t,a,l,n,r){var d=e.memoizedState;d===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:n,treeForkCount:r}:(d.isBackwards=t,d.rendering=null,d.renderingStartTime=0,d.last=l,d.tail=a,d.tailMode=n,d.treeForkCount=r)}function Vc(e){var t=e.child;for(e.child=null;t!==null;){var a=t.sibling;t.sibling=e.child,e.child=t,t=a}}function Hc(e,t,a){var l=t.pendingProps,n=l.revealOrder,r=l.tail;l=l.children;var d=Kt.current;if(t.flags&128)return lr(t,d),null;var f=(d&2)!==0;if(f?(d=d&1|2,t.flags|=128):d&=1,lr(t,d),n==="backwards"&&e!==null?(Vc(e),Pt(e,t,l,a),Vc(e)):Pt(e,t,l,a),l=Pe?Xn:0,!f&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Zm(e,a,t);else if(e.tag===19)Zm(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(n){case"backwards":a=Qm(t.child),a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null,Vc(t)),Ti(t,!0,n,null,r,l);break;case"unstable_legacy-backwards":for(a=null,n=t.child,t.child=null;n!==null;){if(e=n.alternate,e!==null&&pi(e)===null){t.child=n;break}e=n.sibling,n.sibling=a,a=n,n=e}Ti(t,!0,a,null,r,l);break;case"together":Ti(t,!1,null,null,void 0,l);break;case"independent":t.memoizedState=null;break;default:a=Qm(t.child),a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null),Ti(t,!1,n,a,r,l)}return t.child}function Wm(e,t,a){var l=t.pendingProps;return Gl(t,t.type,l.value),Pt(e,t,l.children,a),t.child}function El(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),Ql|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(ws(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(c(153));if(t.child!==null){for(e=t.child,a=yl(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=yl(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function qc(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&ri(e)))}function Ng(e,t,a){switch(t.tag){case 3:He(t,t.stateNode.containerInfo),Gl(t,Ut,e.memoizedState.cache),ys();break;case 27:case 5:P(t);break;case 4:He(t,t.stateNode.containerInfo);break;case 10:Gl(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,hc(t),null;break;case 13:var l=t.memoizedState;if(l!==null){if(l.dehydrated!==null)return Yl(t),t.flags|=128,null;l=ws(e,t,a,!1);var n=t.child.childLanes;return l||(a&n)!==0?Jm(e,t,a):(Yl(t),e=El(e,t,a),e!==null?e.sibling:null)}Yl(t);break;case 19:if(t.flags&128)return Hc(e,t,a);if(n=(e.flags&128)!==0,l=(a&t.childLanes)!==0,l||(ws(e,t,a,!1),l=(a&t.childLanes)!==0),n){if(l)return Hc(e,t,a);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),lr(t,Kt.current),l)break;return null;case 22:return t.lanes=0,Hm(e,t,a,t.pendingProps);case 24:Gl(t,Ut,e.memoizedState.cache)}return El(e,t,a)}function ep(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)zt=!0;else{if(!qc(e,a)&&(t.flags&128)===0)return zt=!1,Ng(e,t,a);zt=(e.flags&131072)!==0}else zt=!1,Pe&&(t.flags&1048576)!==0&&Df(t,Xn,t.index);switch(t.lanes=0,t.tag){case 16:e:{var l=t.pendingProps;if(e=Es(t.elementType),t.type=e,typeof e=="function")Qo(e)?(l=Cs(e,l),t.tag=1,t=Xm(null,t,e,l,a)):(t.tag=0,t=zc(null,t,e,l,a));else{if(e!=null){var n=e.$$typeof;if(n===ee){t.tag=11,t=Gm(null,t,e,l,a);break e}else if(n===je){t.tag=14,t=Pm(null,t,e,l,a);break e}else if(n===Le){t.tag=10,t.type=e,t=Wm(null,t,a);break e}}throw t=oe(e)||e,Error(c(306,t,""))}}return t;case 0:return zc(e,t,t.type,t.pendingProps,a);case 1:return l=t.type,n=Cs(l,t.pendingProps),Xm(e,t,l,n,a);case 3:e:{if(He(t,t.stateNode.containerInfo),e===null)throw Error(c(387));l=t.pendingProps;var r=t.memoizedState;n=r.element,uc(e,t),ar(t,l,null,a);var d=t.memoizedState;if(l=d.cache,Gl(t,Ut,l),l!==r.cache&&nc(t,[Ut],a,!0),tr(),l=d.element,r.isDehydrated)if(r={element:l,isDehydrated:!1,cache:d.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=Km(e,t,l,a);break e}else if(l!==n){n=Ta(Error(c(424)),t),Kn(n),t=Km(e,t,l,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(vt=Oa(e.firstChild),Ht=t,Pe=!0,Bl=null,Da=!0,a=Hf(t,null,l,a),t.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(ys(),l===n){t=El(e,t,a);break e}Pt(e,t,l,a)}t=t.child}return t;case 26:return on(e,t),e===null?(a=j_(t.type,null,t.pendingProps,null))?t.memoizedState=a:Pe||(t.stateNode=s_(t.type,t.pendingProps,Ze.current,t)):t.memoizedState=j_(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return P(t),e===null&&Pe&&(l=t.stateNode=v_(t.type,t.pendingProps,Ze.current),Ht=t,Da=!0,n=vt,as(t.type)?(Gd=n,vt=Oa(l.firstChild)):vt=n),Pt(e,t,t.pendingProps.children,a),on(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Pe&&((n=l=vt)&&(l=xx(l,t.type,t.pendingProps,Da),l!==null?(t.stateNode=l,Ht=t,vt=Oa(l.firstChild),Da=!1,n=!0):n=!1),n||Il(t)),P(t),n=t.type,r=t.pendingProps,d=e!==null?e.memoizedProps:null,l=r.children,Rd(n,r)?l=null:d!==null&&Rd(n,d)&&(t.flags|=32),t.memoizedState!==null&&(n=bc(e,t,mg,null,null,a),En._currentValue=n),on(e,t),Pt(e,t,l,a),t.child;case 6:return e===null&&Pe&&((e=a=vt)&&(a=bx(a,t.pendingProps,Da),a!==null?(t.stateNode=a,Ht=t,vt=null,e=!0):e=!1),e||Il(t)),null;case 13:return Jm(e,t,a);case 4:return He(t,t.stateNode.containerInfo),l=t.pendingProps,e===null?t.child=Ts(t,null,l,a):Pt(e,t,l,a),t.child;case 11:return Gm(e,t,t.type,t.pendingProps,a);case 7:return l=t.pendingProps,on(e,t),Pt(e,t,l,a),t.child;case 8:return Pt(e,t,t.pendingProps.children,a),t.child;case 12:return Pt(e,t,t.pendingProps.children,a),t.child;case 10:return Wm(e,t,a);case 9:return n=t.type._context,l=t.pendingProps.children,Ss(t),n=Yt(n),l=l(n),t.flags|=1,Pt(e,t,l,a),t.child;case 14:return Pm(e,t,t.type,t.pendingProps,a);case 15:return Vm(e,t,t.type,t.pendingProps,a);case 19:return Hc(e,t,a);case 31:return wg(e,t,a);case 22:return Hm(e,t,a,t.pendingProps);case 24:return Ss(t),l=Yt(Ut),e===null?(n=oc(),n===null&&(n=gt,r=rc(),n.pooledCache=r,r.refCount++,r!==null&&(n.pooledCacheLanes|=a),n=r),t.memoizedState={parent:l,cache:n},dc(t),Gl(t,Ut,n)):((e.lanes&a)!==0&&(uc(e,t),ar(t,null,null,a),tr()),n=e.memoizedState,r=t.memoizedState,n.parent!==l?(n={parent:l,cache:l},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),Gl(t,Ut,l)):(l=r.cache,Gl(t,Ut,l),l!==n.cache&&nc(t,[Ut],a,!0))),Pt(e,t,t.pendingProps.children,a),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=t.pendingProps,l.name!=null&&l.name!=="auto"?t.flags|=e===null?18882560:18874368:Pe&&li(t),e!==null&&e.memoizedProps.name!==l.name?t.flags|=4194816:on(e,t),Pt(e,t,l.children,a),t.child;case 29:throw t.pendingProps}throw Error(c(156,t.tag))}function Al(e){e.flags|=4}function $c(e,t,a,l,n){var r;if((r=(e.mode&32)!==0)&&(r=a===null?k_(t,l):k_(t,l)&&(l.src!==a.src||l.srcSet!==a.srcSet)),r){if(e.flags|=16777216,(n&335544128)===n)if(e.stateNode.complete)e.flags|=8192;else if(Lp())e.flags|=8192;else throw As=di,cc}else e.flags&=-16777217}function tp(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!C_(t))if(Lp())e.flags|=8192;else throw As=di,cc}function ki(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Mn():536870912,e.lanes|=t,mn|=t)}function or(e,t){if(!Pe)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null}}function wt(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,l=0;if(t)for(var n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags&1206910976,l|=n.flags&1206910976,n.return=e,n=n.sibling;else for(n=e.child;n!==null;)a|=n.lanes|n.childLanes,l|=n.subtreeFlags,l|=n.flags,n.return=e,n=n.sibling;return e.subtreeFlags|=l,e.childLanes=a,t}function jg(e,t,a){var l=t.pendingProps;switch(tc(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return wt(t),null;case 1:return wt(t),null;case 3:return a=t.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),Sl(Ut),E(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(en(t)?Al(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,lc())),wt(t),null;case 26:var n=t.type,r=t.memoizedState;return e===null?(Al(t),r!==null?(wt(t),tp(t,r)):(wt(t),$c(t,n,null,l,a))):r?r!==e.memoizedState?(Al(t),wt(t),tp(t,r)):(wt(t),t.flags&=-16777217):(e=e.memoizedProps,e!==l&&Al(t),wt(t),$c(t,n,e,l,a)),null;case 27:if(ve(t),a=Ze.current,n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&Al(t);else{if(!l){if(t.stateNode===null)throw Error(c(166));return wt(t),t.subtreeFlags&=-33554433,null}e=ge.current,en(t)?Of(t):(e=v_(n,l,a),t.stateNode=e,Al(t))}return wt(t),t.subtreeFlags&=-33554433,null;case 5:if(ve(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==l&&Al(t);else{if(!l){if(t.stateNode===null)throw Error(c(166));return wt(t),t.subtreeFlags&=-33554433,null}if(r=ge.current,en(t))Of(t);else{var d=br(Ze.current);switch(r){case 1:r=d.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:r=d.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":r=d.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":r=d.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":r=d.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof l.is=="string"?d.createElement("select",{is:l.is}):d.createElement("select"),l.multiple?r.multiple=!0:l.size&&(r.size=l.size);break;default:r=typeof l.is=="string"?d.createElement(n,{is:l.is}):d.createElement(n)}}r[Gt]=t,r[F]=l;e:for(d=t.child;d!==null;){if(d.tag===5||d.tag===6)r.appendChild(d.stateNode);else if(d.tag!==4&&d.tag!==27&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===t)break e;for(;d.sibling===null;){if(d.return===null||d.return===t)break e;d=d.return}d.sibling.return=d.return,d=d.sibling}t.stateNode=r;e:switch(Zt(r,n,l),n){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&Al(t)}}return wt(t),t.subtreeFlags&=-33554433,$c(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==l&&Al(t);else{if(typeof l!="string"&&t.stateNode===null)throw Error(c(166));if(e=Ze.current,en(t)){if(e=t.stateNode,a=t.memoizedProps,l=null,n=Ht,n!==null)switch(n.tag){case 27:case 5:l=n.memoizedProps}e[Gt]=t,e=!!(e.nodeValue===a||l!==null&&l.suppressHydrationWarning===!0||e_(e.nodeValue,a)),e||Il(t,!0)}else e=br(e).createTextNode(l),e[Gt]=t,t.stateNode=e}return wt(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(l=en(t),a!==null){if(e===null){if(!l)throw Error(c(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(557));e[Gt]=t}else ys(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;wt(t),e=!1}else a=lc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(xa(t),t):(xa(t),null);if((t.flags&128)!==0)throw Error(c(558))}return wt(t),null;case 13:if(l=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(n=en(t),l!==null&&l.dehydrated!==null){if(e===null){if(!n)throw Error(c(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(c(317));n[Gt]=t}else ys(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;wt(t),n=!1}else n=lc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(xa(t),t):(xa(t),null)}return xa(t),(t.flags&128)!==0?(t.lanes=a,t):(a=l!==null,e=e!==null&&e.memoizedState!==null,a&&(l=t.child,n=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(n=l.alternate.memoizedState.cachePool.pool),r=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(r=l.memoizedState.cachePool.pool),r!==n&&(l.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),ki(t,t.updateQueue),wt(t),null);case 4:return E(),e===null&&Ad(t.stateNode.containerInfo),t.flags|=67108864,wt(t),null;case 10:return Sl(t.type),wt(t),null;case 19:if(gc(t),l=t.memoizedState,l===null)return wt(t),null;if(n=(t.flags&128)!==0,r=l.rendering,r===null)if(n)or(l,!1);else{if(Rt!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(r=pi(e),r!==null){for(t.flags|=128,or(l,!1),e=r.updateQueue,t.updateQueue=e,ki(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)Tf(a,e),a=a.sibling;return lr(t,Kt.current&1|2),Pe&&vl(t,l.treeForkCount),t.child}e=e.sibling}l.tail!==null&&Tt()>Gi&&(t.flags|=128,n=!0,or(l,!1),t.lanes=4194304)}else{if(!n)if(e=pi(r),e!==null){if(t.flags|=128,n=!0,e=e.updateQueue,t.updateQueue=e,ki(t,e),or(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!r.alternate&&!Pe)return wt(t),null}else 2*Tt()-l.renderingStartTime>Gi&&a!==536870912&&(t.flags|=128,n=!0,or(l,!1),t.lanes=4194304);l.isBackwards?(r.sibling=t.child,t.child=r):(e=l.last,e!==null?e.sibling=r:t.child=r,l.last=r)}if(l.tail!==null){e=l.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=Tt(),e.sibling=null,r=Kt.current,r=n?r&1|2:r&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!a||Pe?lr(t,r):(a=r,B(Xt,t),B(Kt,a),ta===null&&(ta=t)),Pe&&vl(t,l.treeForkCount),e}return wt(t),null;case 22:case 23:return xa(t),_c(),l=t.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(t.flags|=8192):l&&(t.flags|=8192),l?(a&536870912)!==0&&(t.flags&128)===0&&(wt(t),t.subtreeFlags&6&&(t.flags|=8192)):wt(t),a=t.updateQueue,a!==null&&ki(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==a&&(t.flags|=2048),e!==null&&T(js),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Sl(Ut),wt(t),null;case 25:return null;case 30:return t.flags|=33554432,wt(t),null}throw Error(c(156,t.tag))}function Eg(e,t){switch(tc(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Sl(Ut),E(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ve(t),null;case 31:if(t.memoizedState!==null){if(xa(t),t.alternate===null)throw Error(c(340));ys()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(xa(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(c(340));ys()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return gc(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return E(),null;case 10:return Sl(t.type),null;case 22:case 23:return xa(t),_c(),e!==null&&T(js),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Sl(Ut),null;case 25:return null;default:return null}}function ap(e,t){switch(tc(t),t.tag){case 3:Sl(Ut),E();break;case 26:case 27:case 5:ve(t);break;case 4:E();break;case 31:t.memoizedState!==null&&xa(t);break;case 13:xa(t);break;case 19:gc(t);break;case 10:Sl(t.type);break;case 22:case 23:xa(t),_c(),e!==null&&T(js);break;case 24:Sl(Ut)}}function cr(e,t){try{var a=t.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var n=l.next;a=n;do{if((a.tag&e)===e){l=void 0;var r=a.create,d=a.inst;l=r(),d.destroy=l}a=a.next}while(a!==n)}}catch(f){dt(t,t.return,f)}}function Kl(e,t,a){try{var l=t.updateQueue,n=l!==null?l.lastEffect:null;if(n!==null){var r=n.next;l=r;do{if((l.tag&e)===e){var d=l.inst,f=d.destroy;if(f!==void 0){d.destroy=void 0,n=t;var b=a,D=f;try{D()}catch(L){dt(n,b,L)}}}l=l.next}while(l!==r)}}catch(L){dt(t,t.return,L)}}function lp(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{$f(t,a)}catch(l){dt(e,e.return,l)}}}function sp(e,t,a){a.props=Cs(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(l){dt(e,t,l)}}function al(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var n=e.stateNode,r=xl(e.memoizedProps,n);(n.ref===null||n.ref.name!==r)&&(n.ref=u_(r)),l=n.ref;break;case 7:if(e.stateNode===null){var d=new Sa(e);h(e.child,!1,hx,d,void 0,void 0),e.stateNode=d}l=e.stateNode;break;default:l=e.stateNode}typeof a=="function"?e.refCleanup=a(l):a.current=l}}catch(f){dt(e,t,f)}}function Jt(e,t){var a=e.ref,l=e.refCleanup;if(a!==null)if(typeof l=="function")try{l()}catch(n){dt(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(n){dt(e,t,n)}else a.current=null}function Ci(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var a=0;a<t.length;a++)g_(e.stateNode,t[a])}function np(e){for(var t=e.return;t!==null&&(Xc(t)&&g_(e.stateNode,t.stateNode),!Yc(t));)t=t.return}function dr(e){for(var t=e.return;t!==null&&(Xc(t)&&gx(e.stateNode,t.stateNode),!Yc(t));)t=t.return}function Yc(e){return e.tag===5||e.tag===3||e.tag===27}function Xc(e){return e&&e.tag===7&&e.stateNode!==null}function Kc(e){var t=e.type,a=e.memoizedProps,l=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&l.focus();break e;case"img":a.src?l.src=a.src:a.srcSet&&(l.srcset=a.srcSet)}}catch(n){dt(e,e.return,n)}}function Jc(e,t,a){try{var l=e.stateNode;Qg(l,e.type,a,t),l[F]=t}catch(n){dt(e,e.return,n)}}function rp(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&as(e.type)||e.tag===4}function Zc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||rp(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&as(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Qc(e,t,a,l){var n=e.tag;if(n===5||n===6)n=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(n,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(n),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Wa)),Ci(e,l),lt=!0;else if(n!==4&&(n===27&&(Ci(e,l),l=null,as(e.type)&&(a=e.stateNode,t=null)),e=e.child,e!==null))for(Qc(e,t,a,l),e=e.sibling;e!==null;)Qc(e,t,a,l),e=e.sibling}function Di(e,t,a,l){var n=e.tag;if(n===5||n===6)n=e.stateNode,t?a.insertBefore(n,t):a.appendChild(n),Ci(e,l),lt=!0;else if(n!==4&&(n===27&&(Ci(e,l),l=null,as(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Di(e,t,a,l),e=e.sibling;e!==null;)Di(e,t,a,l),e=e.sibling}function ip(e){var t=e.stateNode,a=e.memoizedProps;try{for(var l=e.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Zt(t,l,a),t[Gt]=e,t[F]=a}catch(r){dt(e,e.return,r)}}var Ri=!1,ba=null;function op(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Ri=!0)}var ll=null;function cp(){var e=ll;return ll=null,e}var da=0;function cn(e,t,a,l,n){return da=0,dp(e.child,t,a,l,n)}function dp(e,t,a,l,n){for(var r=!1;e!==null;){if(e.tag===5){var d=e.stateNode;if(l!==null){var f=Ld(d);l.push(f),f.view&&(r=!0)}else r||Ld(d).view&&(r=!0);Ri=!0,c_(d,da===0?t:t+"_"+da,a),da++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||dp(e.child,t,a,l,n)&&(r=!0));e=e.sibling}return r}function sl(e,t){for(;e!==null;)e.tag===5?d_(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||sl(e.child,t)),e=e.sibling}function Oi(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Oi(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(c(544));var a=t.name;t=bl(t.default,t.share),t!=="none"&&(cn(e,a,t,null,!1)||sl(e.child,!1))}e=e.sibling}}function Wc(e,t){if(e.tag===30){var a=e.stateNode,l=e.memoizedProps,n=xl(l,a),r=bl(l.default,a.paired?l.share:l.enter);r!=="none"?cn(e,n,r,null,!1)?(Oi(e),a.paired||t||gn(e,l.onEnter)):sl(e.child,!1):Oi(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Wc(e,t),e=e.sibling;else Oi(e)}function ed(e){if(ba!==null&&ba.size!==0){var t=ba;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,l=a.name;if(l!=null&&l!=="auto"){var n=t.get(l);if(n!==void 0){var r=bl(a.default,a.share);if(r!=="none"&&(cn(e,l,r,null,!1)?(r=e.stateNode,n.paired=r,r.paired=n,gn(e,a.onShare)):sl(e.child,!1)),t.delete(l),t.size===0)break}}}ed(e)}e=e.sibling}}}function td(e){if(e.tag===30){var t=e.memoizedProps,a=xl(t,e.stateNode),l=ba!==null?ba.get(a):void 0,n=bl(t.default,l!==void 0?t.share:t.exit);n!=="none"&&(cn(e,a,n,null,!1)?l!==void 0?(n=e.stateNode,l.paired=n,n.paired=l,ba.delete(a),gn(e,t.onShare)):gn(e,t.onExit):sl(e.child,!1)),ba!==null&&ed(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)td(e),e=e.sibling;else ba!==null&&ed(e)}function up(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=xl(t,e.stateNode);t=bl(t.default,t.update),e.flags&=-5,t!=="none"&&cn(e,a,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&up(e);e=e.sibling}}function ad(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,sl(e.child,!1))}ad(e)}e=e.sibling}}function Mi(e){if(e.tag===30)e.stateNode.paired=null,sl(e.child,!1),ad(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Mi(e),e=e.sibling;else ad(e)}function fp(e){for(e=e.child;e!==null;)e.tag===30?sl(e.child,!1):(e.subtreeFlags&33554432)!==0&&fp(e),e=e.sibling}function ld(e,t,a,l,n,r,d){for(var f=!1;t!==null;){if(t.tag===5){var b=t.stateNode;if(r!==null&&da<r.length){var D=r[da],L=Ld(b);(D.view||L.view)&&(f=!0);var H;if(H=(e.flags&4)===0)if(L.clip)H=!0;else{H=D.rect;var k=L.rect;H=H.y!==k.y||H.x!==k.x||H.height!==k.height||H.width!==k.width}H&&(e.flags|=4),L.abs?L=!D.abs:(D=D.rect,L=L.rect,L=D.height!==L.height||D.width!==L.width),L&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&c_(b,da===0?a:a+"_"+da,n),f&&(e.flags&4)!==0||(ll===null&&(ll=[]),ll.push(b,da===0?l:l+"_"+da,t.memoizedProps)),da++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&d?e.flags|=t.flags&32:ld(e,t.child,a,l,n,r,d)&&(f=!0));t=t.sibling}return f}function mp(e,t){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,l=e.stateNode,n=xl(a,l),r=bl(a.default,a.update),d;d=e.memoizedState,e.memoizedState=null,l=e;var f=e.child;da=0,n=ld(l,f,n,n,r,d,!1),(e.flags&4)!==0&&n&&gn(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&mp(e);e=e.sibling}}var qt=!1,ot=!1,nl=!1,sd=!1,pp=typeof WeakSet=="function"?WeakSet:Set,$t=null,rl=!1,ur=!1,Li=!1,nd=!1;function Ag(e,t,a){if(e=e.containerInfo,Cd=An,e=xf(e),qo(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var n=l.getSelection&&l.getSelection();if(n&&n.rangeCount!==0){l=n.anchorNode;var r=n.anchorOffset,d=n.focusNode;n=n.focusOffset;try{l.nodeType,d.nodeType}catch{l=null;break e}var f=0,b=-1,D=-1,L=0,H=0,k=e,M=null;t:for(;;){for(var re;k!==l||r!==0&&k.nodeType!==3||(b=f+r),k!==d||n!==0&&k.nodeType!==3||(D=f+n),k.nodeType===3&&(f+=k.nodeValue.length),(re=k.firstChild)!==null;)M=k,k=re;for(;;){if(k===e)break t;if(M===l&&++L===r&&(b=f),M===d&&++H===n&&(D=f),(re=k.nextSibling)!==null)break;k=M,M=k.parentNode}k=re}l=b===-1||D===-1?null:{start:b,end:D}}else l=null}l=l||{start:0,end:0}}else l=null;for(Dd={focusedElem:e,selectionRange:l},An=!1,a=(a&335544064)===a,$t=t,t=a?9270:1024;$t!==null;){if(e=$t,a&&(l=e.deletions,l!==null))for(r=0;r<l.length;r++)a&&td(l[r]);if(e.alternate===null&&(e.flags&2)!==0)a&&op(e),Ui(a);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&a&&td(l),Ui(a);continue}else if(l!==null&&l.memoizedState!==null){a&&op(e),Ui(a);continue}}l=e.child,(e.subtreeFlags&t)!==0&&l!==null?(l.return=e,$t=l):(a&&up(e),Ui(a))}}ba=null}function Ui(e){for(;$t!==null;){var t=$t,a=e,l=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((n&1024)!==0&&l!==null){a=void 0,n=l.memoizedProps,l=l.memoizedState;var r=t.stateNode;try{var d=Cs(t.type,n);a=r.getSnapshotBeforeUpdate(d,l),r.__reactInternalSnapshotBeforeUpdate=a}catch(f){dt(t,t.return,f)}}break;case 3:if((n&1024)!==0){if(l=t.stateNode.containerInfo,a=l.nodeType,a===9)zd(l);else if(a===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":zd(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&l!==null&&(a=xl(l.memoizedProps,l.stateNode),n=t.memoizedProps,n=bl(n.default,n.update),n!=="none"&&cn(l,a,n,l.memoizedState=[],!0));break;default:if((n&1024)!==0)throw Error(c(163))}if(l=t.sibling,l!==null){l.return=t.return,$t=l;break}$t=t.return}}function _p(e,t,a){var l=a.flags;switch(a.tag){case 0:case 11:case 15:il(e,a),l&4&&cr(5,a);break;case 1:if(il(e,a),l&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(d){dt(a,a.return,d)}else{var n=Cs(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(n,t,e.__reactInternalSnapshotBeforeUpdate)}catch(d){dt(a,a.return,d)}}l&64&&lp(a),l&512&&al(a,a.return);break;case 3:if(il(e,a),l&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{$f(e,t)}catch(d){dt(a,a.return,d)}}break;case 27:t===null&&l&4&&ip(a);case 26:case 5:il(e,a),t===null&&l&4&&Kc(a),l&512&&al(a,a.return);break;case 12:il(e,a);break;case 31:il(e,a),l&4&&bp(e,a);break;case 13:il(e,a),l&4&&yp(e,a),l&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Bg.bind(null,a),yx(e,a))));break;case 22:if(l=a.memoizedState!==null||qt,!l){var r=t!==null&&t.memoizedState!==null||ot;t=qt,n=ot,qt=l,(ot=r)&&!n?(l=2,(a.subtreeFlags&8772)!==0&&(l|=1),Ha(e,a,l)):il(e,a),qt=t,ot=n}break;case 30:il(e,a),l&512&&al(a,a.return);break;case 7:l&512&&al(a,a.return);default:il(e,a)}}function rd(e,t){for(e=e.child;e!==null;)hp(e,t),e=e.sibling}function hp(e,t){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(t){var l=a.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var n=e.stateNode,r=e.memoizedProps.style,d=r!=null&&r.hasOwnProperty("display")?r.display:null;n.style.display=d==null||typeof d=="boolean"?"":(""+d).trim()}}catch(b){dt(e,e.return,b)}id(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,lt=!0}catch(b){dt(e,e.return,b)}break;case 18:try{var f=e.stateNode;t?o_(f,!0):o_(e.stateNode,!1)}catch(b){dt(e,e.return,b)}break;case 22:case 23:e.memoizedState===null&&rd(e,t);break;default:rd(e,t)}}function id(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,l=t;switch(a.tag){case 4:hp(a,l);break e;case 22:a.memoizedState===null&&id(a,l);break e;default:id(a,l)}}e=e.sibling}}function gp(e){var t=e.alternate;t!==null&&(e.alternate=null,gp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Gs(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var jt=null,ua=!1;function Pa(e,t,a){for(a=a.child;a!==null;)xp(e,t,a),a=a.sibling}function xp(e,t,a){if(Nt&&typeof Nt.onCommitFiberUnmount=="function")try{Nt.onCommitFiberUnmount(Ot,a)}catch{}switch(a.tag){case 26:ot||Jt(a,t),Pa(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!ot&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ot||Jt(a,t),dr(a);var l=jt,n=ua;as(a.type)&&(jt=a.stateNode,ua=!1),Pa(e,t,a),w_(a.stateNode,a.type,a.memoizedProps),jt=l,ua=n;break;case 5:ot||Jt(a,t),dr(a);case 6:if(a.tag===6&&dr(a),l=jt,n=ua,jt=null,Pa(e,t,a),jt=l,ua=n,jt!==null)if(ua)try{(jt.nodeType===9?jt.body:jt.nodeName==="HTML"?jt.ownerDocument.body:jt).removeChild(a.stateNode),lt=!0}catch(r){dt(a,t,r)}else try{jt.removeChild(a.stateNode),lt=!0}catch(r){dt(a,t,r)}break;case 18:jt!==null&&(ua?(e=jt,i_(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Tn(e)):i_(jt,a.stateNode));break;case 4:l=jt,n=ua,jt=a.stateNode.containerInfo,ua=!0,Pa(e,t,a),jt=l,ua=n;break;case 0:case 11:case 14:case 15:Kl(2,a,t),ot||Kl(4,a,t),Pa(e,t,a);break;case 1:ot||(Jt(a,t),l=a.stateNode,typeof l.componentWillUnmount=="function"&&sp(a,t,l)),Pa(e,t,a);break;case 21:Pa(e,t,a);break;case 22:ot=(l=ot)||a.memoizedState!==null,Pa(e,t,a),ot=l;break;case 30:Jt(a,t),Pa(e,t,a);break;case 7:ot||Jt(a,t),Pa(e,t,a);break;default:Pa(e,t,a)}}function bp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Tn(e)}catch(a){dt(t,t.return,a)}}}function yp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Tn(e)}catch(a){dt(t,t.return,a)}}function Tg(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new pp),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new pp),t;default:throw Error(c(435,e.tag))}}function Fi(e,t){var a=Tg(e);t.forEach(function(l){if(!a.has(l)){a.add(l);var n=Ig.bind(null,e,l);l.then(n,n)}})}function sa(e,t,a){var l=t.deletions;if(l!==null)for(var n=0;n<l.length;n++){var r=l[n],d=e,f=t,b=f;e:for(;b!==null;){switch(b.tag){case 27:if(as(b.type)){jt=b.stateNode,ua=!1;break e}break;case 5:jt=b.stateNode,ua=!1;break e;case 3:case 4:jt=b.stateNode.containerInfo,ua=!0;break e}b=b.return}if(jt===null)throw Error(c(160));xp(d,f,r),jt=null,ua=!1,d=r.alternate,d!==null&&(d.return=null),r.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)vp(t,e,a),t=t.sibling}var Va=null;function vp(e,t,a){var l=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(n&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var r=0;r<l.length;r++){var d=l[r];d.ref.impl=d.nextImpl}sa(t,e,a),na(e),n&4&&(Kl(3,e,e.return),cr(3,e),Kl(5,e,e.return));break;case 1:sa(t,e,a),na(e),n&512&&(ot||l===null||Jt(l,l.return)),n&64&&qt&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?t:a.concat(t))));break;case 26:if(r=Va,sa(t,e,a),na(e),n&512&&(ot||l===null||Jt(l,l.return)),n&4)if(n=l!==null?l.memoizedState:null,a=e.memoizedState,l===null)if(a===null)if(e.stateNode===null)if(qt)e.stateNode=s_(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,a=e.memoizedProps,n=r.ownerDocument||r;t:switch(t){case"title":l=n.getElementsByTagName("title")[0],(!l||l[Ba]||l[Gt]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=n.createElement(t),n.head.insertBefore(l,n.querySelector("head > title"))),Zt(l,t,a),l[Gt]=e,mt(l),t=l;break e;case"link":if(r=T_("link","href",n).get(t+(a.href||""))){for(d=0;d<r.length;d++)if(l=r[d],l.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&l.getAttribute("rel")===(a.rel==null?null:a.rel)&&l.getAttribute("title")===(a.title==null?null:a.title)&&l.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){r.splice(d,1);break t}}l=n.createElement(t),Zt(l,t,a),n.head.appendChild(l);break;case"meta":if(r=T_("meta","content",n).get(t+(a.content||""))){for(d=0;d<r.length;d++)if(l=r[d],l.getAttribute("content")===(a.content==null?null:""+a.content)&&l.getAttribute("name")===(a.name==null?null:a.name)&&l.getAttribute("property")===(a.property==null?null:a.property)&&l.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&l.getAttribute("charset")===(a.charSet==null?null:a.charSet)){r.splice(d,1);break t}}l=n.createElement(t),Zt(l,t,a),n.head.appendChild(l);break;default:throw Error(c(468,t))}l[Gt]=e,mt(l),t=l}e.stateNode=t}else qt||qd(r,e.type,e.stateNode);else e.stateNode=A_(r,a,e.memoizedProps);else n!==a?(n===null?(t=l.stateNode,t===null||ot||t.parentNode.removeChild(t)):n.count--,a===null?qt||qd(r,e.type,e.stateNode):A_(r,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Jc(e,e.memoizedProps,l.memoizedProps);break;case 27:sa(t,e,a),na(e),n&512&&(ot||l===null||Jt(l,l.return)),l!==null&&n&4&&Jc(e,e.memoizedProps,l.memoizedProps);break;case 5:if(r=nl,nl=!1,sa(t,e,a),nl=r,na(e),n&512&&(ot||l===null||Jt(l,l.return)),e.flags&32){t=e.stateNode;try{Hs(t,""),lt=!0}catch(L){dt(e,e.return,L)}}n&4&&e.stateNode!=null&&(t=e.memoizedProps,Jc(e,t,l!==null?l.memoizedProps:t)),n&1024&&(sd=!0);break;case 6:if(sa(t,e,a),na(e),n&4){if(e.stateNode===null)throw Error(c(162));t=e.memoizedProps,a=e.stateNode;try{a.nodeValue=t,lt=!0}catch(L){dt(e,e.return,L)}}break;case 3:if(lt=!1,Qi=null,r=Va,Va=yr(t.containerInfo),sa(t,e,a),Va=r,na(e),n&4&&l!==null&&l.memoizedState.isDehydrated)try{Tn(t.containerInfo)}catch(L){dt(e,e.return,L)}sd&&(sd=!1,wp(e)),lt=!1;break;case 4:n=nl,nl=qt,l=Gu(),r=Va,Va=yr(e.stateNode.containerInfo),sa(t,e,a),na(e),Va=r,lt&&ur&&(Li=!0),lt=l,nl=n;break;case 12:sa(t,e,a),na(e);break;case 31:sa(t,e,a),na(e),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Fi(e,t)));break;case 13:sa(t,e,a),na(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Ii=Tt()),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Fi(e,t)));break;case 22:r=e.memoizedState!==null,d=l!==null&&l.memoizedState!==null;var f=qt,b=ot,D=nl;qt=f||r,nl=D||r,ot=b||d,sa(t,e,a),ot=b,nl=D,qt=f,na(e),n&8192&&(t=e.stateNode,t._visibility=r?t._visibility&-2:t._visibility|1,!r||l===null||d||qt||ot||(t=d||ot,a=qt,l=ot,qt=r||qt,ot=t,Jl(e,2),qt=a,ot=l),!r&&nl||rd(e,r)),n&4&&(t=e.updateQueue,t!==null&&(a=t.retryQueue,a!==null&&(t.retryQueue=null,Fi(e,a))));break;case 19:sa(t,e,a),na(e),n&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Fi(e,t)));break;case 30:n&512&&(ot||l===null||Jt(l,l.return)),n=Gu(),r=ur,d=(a&335544064)===a,f=e.memoizedProps,ur=d&&bl(f.default,f.update)!=="none",sa(t,e,a),na(e),d&&l!==null&&lt&&(e.flags|=4),ur=r,lt=n;break;case 21:break;case 7:n&512&&(ot||l===null||Jt(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:sa(t,e,a),na(e)}}function na(e){var t=e.flags;if(t&2){try{for(var a,l=e.return;l!==null;){if(rp(l)){a=l;break}l=l.return}l=null;for(var n=e.return;n!==null;){if(Xc(n)){var r=n.stateNode;l===null?l=[r]:l.push(r)}if(Yc(n))break;n=n.return}var d=l;if(a==null)throw Error(c(160));switch(a.tag){case 27:var f=a.stateNode,b=Zc(e);Di(e,b,f,d);break;case 5:var D=a.stateNode;a.flags&32&&(Hs(D,""),a.flags&=-33);var L=Zc(e);Di(e,L,D,d);break;case 3:case 4:var H=a.stateNode.containerInfo,k=Zc(e);Qc(e,k,H,d);break;default:throw Error(c(161))}}catch(M){dt(e,e.return,M)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function wp(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;wp(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,An=!0,t.reset(),An=!1),e=e.sibling}}function dn(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Sp(t,e),t=t.sibling;else mp(t)}function Sp(e,t){var a=e.alternate;if(a===null)Wc(e,!1);else switch(e.tag){case 3:if(nd=rl=!1,cp(),dn(t,e),!rl&&!Li){if(e=ll,e!==null)for(var l=0;l<e.length;l+=3){a=e[l];var n=e[l+1];d_(a,e[l+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+n+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),nd=!0}ll=null;break;case 5:dn(t,e);break;case 4:l=rl,rl=!1,dn(t,e),rl&&(Li=!0),rl=l;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?Wc(e,!1):dn(t,e));break;case 30:l=rl,n=cp(),rl=!1,dn(t,e),rl&&(e.flags|=4);var r=e.memoizedProps,d=e.stateNode;t=xl(r,d),d=xl(a.memoizedProps,d);var f=bl(r.default,r.update);f==="none"?t=!1:(r=a.memoizedState,a.memoizedState=null,a=e.child,da=0,t=ld(e,a,t,d,f,r,!0),da!==(r===null?0:r.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(gn(e,e.memoizedProps.onUpdate),ll=n):n!==null&&(n.push.apply(n,ll),ll=n),rl=(e.flags&32)!==0?!0:l;break;default:dn(t,e)}}function il(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)_p(e,t.alternate,t),t=t.sibling}function Jl(e,t){for(e=e.child;e!==null;){var a=e,l=t;switch(a.tag){case 0:case 11:case 14:case 15:Kl(4,a,a.return),Jl(a,l);break;case 1:Jt(a,a.return);var n=a.stateNode;typeof n.componentWillUnmount=="function"&&sp(a,a.return,n),Jl(a,l);break;case 27:(l&2)!==0&&w_(a.stateNode,a.type,a.memoizedProps);case 5:Jt(a,a.return),a.tag!==5&&a.tag!==27||dr(a),Jl(a,l);break;case 6:dr(a);break;case 26:Jt(a,a.return),n=a.stateNode,a.memoizedState!==null||n===null||ot||n.parentNode.removeChild(n),Jl(a,l);break;case 22:a.memoizedState===null&&Jl(a,l);break;case 30:Jt(a,a.return),Jl(a,l);break;case 7:Jt(a,a.return);default:Jl(a,l)}e=e.sibling}}function Ha(e,t,a){for(a=(t.subtreeFlags&8772)!==0?a:a&-2,t=t.child;t!==null;){var l=t.alternate,n=e,r=t,d=r.flags,f=(a&1)!==0;switch(r.tag){case 0:case 11:case 15:Ha(n,r,a),cr(4,r);break;case 1:if(Ha(n,r,a),l=r,n=l.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(L){dt(l,l.return,L)}if(l=r,n=l.updateQueue,n!==null){var b=l.stateNode;try{var D=n.shared.hiddenCallbacks;if(D!==null)for(n.shared.hiddenCallbacks=null,n=0;n<D.length;n++)qf(D[n],b)}catch(L){dt(l,l.return,L)}}f&&d&64&&lp(r),al(r,r.return);break;case 27:(a&2)!==0&&ip(r);case 5:r.tag!==5&&r.tag!==27||np(r),Ha(n,r,a),f&&l===null&&d&4&&Kc(r),al(r,r.return);break;case 6:np(r);break;case 26:b=r.stateNode,r.memoizedState!==null||b===null||qt||qd(yr(b.ownerDocument),r.type,b),Ha(n,r,a),f&&l===null&&d&4&&Kc(r),al(r,r.return);break;case 12:Ha(n,r,a);break;case 31:Ha(n,r,a),f&&d&4&&bp(n,r);break;case 13:Ha(n,r,a),f&&d&4&&yp(n,r);break;case 22:r.memoizedState===null&&Ha(n,r,a),al(r,r.return);break;case 30:Ha(n,r,a),al(r,r.return);break;case 7:al(r,r.return);default:Ha(n,r,a)}t=t.sibling}}function od(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Jn(a))}function cd(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Jn(e))}function Ra(e,t,a,l){var n=(a&335544064)===a;if(t.subtreeFlags&(n?10262:10256))for(t=t.child;t!==null;)Np(e,t,a,l),t=t.sibling;else n&&fp(t)}function Np(e,t,a,l){var n=(a&335544064)===a;n&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Mi(t);var r=t.flags;switch(t.tag){case 0:case 11:case 15:Ra(e,t,a,l),r&2048&&cr(9,t);break;case 1:Ra(e,t,a,l);break;case 3:Ra(e,t,a,l),n&&nd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),r&2048&&(r=null,t.alternate!==null&&(r=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==r&&(t.refCount++,r!=null&&Jn(r)));break;case 12:if(r&2048){Ra(e,t,a,l),r=t.stateNode;try{var d=t.memoizedProps,f=d.id,b=d.onPostCommit;typeof b=="function"&&b(f,t.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(D){dt(t,t.return,D)}}else Ra(e,t,a,l);break;case 31:Ra(e,t,a,l);break;case 13:Ra(e,t,a,l);break;case 23:break;case 22:d=t.stateNode,f=t.alternate,t.memoizedState!==null?(n&&f!==null&&f.memoizedState===null&&Mi(f),d._visibility&2?Ra(e,t,a,l):fr(e,t)):(n&&f!==null&&f.memoizedState!==null&&Mi(t),d._visibility&2?Ra(e,t,a,l):(d._visibility|=2,un(e,t,a,l,(t.subtreeFlags&10256)!==0||!1))),r&2048&&od(f,t);break;case 24:Ra(e,t,a,l),r&2048&&cd(t.alternate,t);break;case 30:n&&(r=t.alternate,r!==null&&(sl(r.child,!0),sl(t.child,!0))),Ra(e,t,a,l);break;default:Ra(e,t,a,l)}}function un(e,t,a,l,n){for(n=n&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var r=e,d=t,f=a,b=l,D=d.flags;switch(d.tag){case 0:case 11:case 15:un(r,d,f,b,n),cr(8,d);break;case 23:break;case 22:var L=d.stateNode;d.memoizedState!==null?L._visibility&2?un(r,d,f,b,n):fr(r,d):(L._visibility|=2,un(r,d,f,b,n)),n&&D&2048&&od(d.alternate,d);break;case 24:un(r,d,f,b,n),n&&D&2048&&cd(d.alternate,d);break;default:un(r,d,f,b,n)}t=t.sibling}}function fr(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,l=t,n=l.flags;switch(l.tag){case 22:fr(a,l),n&2048&&od(l.alternate,l);break;case 24:fr(a,l),n&2048&&cd(l.alternate,l);break;default:fr(a,l)}t=t.sibling}}var Ds=8192;function Rs(e,t,a){if(e.subtreeFlags&Ds)for(e=e.child;e!==null;)jp(e,t,a),e=e.sibling}function jp(e,t,a){switch(e.tag){case 26:Rs(e,t,a),e.flags&Ds&&(e.memoizedState!==null?Mx(a,Va,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&R_(a,e)));break;case 5:Rs(e,t,a),e.flags&Ds&&(e=e.stateNode,(t&335544128)===t&&R_(a,e));break;case 3:case 4:var l=Va;Va=yr(e.stateNode.containerInfo),Rs(e,t,a),Va=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=Ds,Ds=16777216,Rs(e,t,a),Ds=l):Rs(e,t,a));break;case 30:if((e.flags&Ds)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var n=e.stateNode;n.paired=null,ba===null&&(ba=new Map),ba.set(l,n)}Rs(e,t,a);break;default:Rs(e,t,a)}}function Ep(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function mr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];$t=l,Tp(l,e)}Ep(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Ap(e),e=e.sibling}function Ap(e){switch(e.tag){case 0:case 11:case 15:mr(e),e.flags&2048&&Kl(9,e,e.return);break;case 3:mr(e);break;case 12:mr(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,zi(e)):mr(e);break;default:mr(e)}}function zi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];$t=l,Tp(l,e)}Ep(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Kl(8,t,t.return),zi(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,zi(t));break;default:zi(t)}e=e.sibling}}function Tp(e,t){for(;$t!==null;){var a=$t;switch(a.tag){case 0:case 11:case 15:Kl(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var l=a.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Jn(a.memoizedState.cache)}if(l=a.child,l!==null)l.return=a,$t=l;else e:for(a=e;$t!==null;){l=$t;var n=l.sibling,r=l.return;if(gp(l),l===a){$t=null;break e}if(n!==null){n.return=r,$t=n;break e}$t=r}}}var kg={getCacheForType:function(e){var t=Yt(Ut),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return Yt(Ut).controller.signal}},Cg=typeof WeakMap=="function"?WeakMap:Map,rt=0,gt=null,Ye=null,Ke=0,ct=0,ya=null,Zl=!1,fn=!1,dd=!1,Tl=0,Rt=0,Ql=0,Os=0,Bi=0,va=0,mn=0,pr=null,fa=null,ud=!1,Ii=0,kp=0,Gi=1/0,Pi=null,Wl=null,Et=0,qa=null,Ms=null,ol=0,fd=0,md=null,Cp=null,pn=null,_n=null,hn=null,_r=0,Vi=null;function wa(){return(rt&2)!==0&&Ke!==0?Ke&-Ke:Q.T!==null?Sd():Fn()}function Dp(){if(va===0)if((Ke&536870912)===0||Pe){var e=fs;fs<<=1,(fs&3932160)===0&&(fs=262144),va=e}else va=536870912;return e=Xt.current,e!==null&&(e.flags|=32),va}function gn(e,t){if(t!=null){var a=e.stateNode,l=a.ref;l===null&&(l=a.ref=u_(xl(e.memoizedProps,a))),_n===null&&(_n=[]),_n.push(t.bind(null,l))}}function ma(e,t,a){(e===gt&&(ct===2||ct===9)||e.cancelPendingCommit!==null)&&(xn(e,0),es(e,Ke,va,!1)),ps(e,a),((rt&2)===0||e!==gt)&&(e===gt&&((rt&2)===0&&(Os|=a),Rt===4&&es(e,Ke,va,!1)),cl(e))}function Rp(e,t,a){if((rt&6)!==0)throw Error(c(327));var l=!a&&(t&127)===0&&(t&e.expiredLanes)===0||_l(e,t),n=l?Og(e,t):_d(e,t,!0),r=l;do{if(n===0){fn&&!l&&es(e,t,0,!1);break}else{if(a=e.current.alternate,r&&!Dg(a)){n=_d(e,t,!1),r=!1;continue}if(n===2){if(r=t,e.errorRecoveryDisabledLanes&r)var d=0;else d=e.pendingLanes&-536870913,d=d!==0?d:d&536870912?536870912:0;if(d!==0){t=d;e:{var f=e;n=pr;var b=f.current.memoizedState.isDehydrated;if(b&&(xn(f,d).flags|=256),d=_d(f,d,!1),d!==2&&d!==6){if(dd&&!b){f.errorRecoveryDisabledLanes|=r,Os|=r,n=4;break e}r=fa,fa=n,r!==null&&(fa===null?fa=r:fa.push.apply(fa,r))}n=d}if(r=!1,n!==2)continue}}if(n===1){xn(e,0),es(e,t,0,!0);break}e:{switch(l=e,r=n,r){case 0:case 1:throw Error(c(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:es(l,t,va,!Zl);break e;case 2:fa=null;break;case 3:case 5:break;default:throw Error(c(329))}if((t&62914560)===t&&(n=Ii+300-Tt(),10<n)){if(es(l,t,va,!Zl),zs(l,0,!0)!==0)break e;ol=t,l.timeoutHandle=Md(Op.bind(null,l,a,fa,Pi,ud,t,va,Os,mn,Zl,r,"Throttled",-0,0),n);break e}Op(l,a,fa,Pi,ud,t,va,Os,mn,Zl,r,null,-0,0)}}break}while(!0);cl(e)}function Op(e,t,a,l,n,r,d,f,b,D,L,H,k,M){e.timeoutHandle=-1;var re=t.subtreeFlags,be=(r&335544064)===r;if(H=null,(be||re&8192||(re&16785408)===16785408)&&(H={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Wa},ba=null,jp(t,r,H),be&&(re=H,be=e.containerInfo,be=(be.nodeType===9?be:be.ownerDocument).__reactViewTransition,be!=null&&(re.count++,re.waitingForViewTransition=!0,re=Sr.bind(re),be.finished.then(re,re))),re=(r&62914560)===r?Ii-Tt():(r&4194048)===r?kp-Tt():0,re=Lx(H,re),re!==null)){ol=r,e.cancelPendingCommit=re(Gp.bind(null,e,t,r,a,l,n,d,f,b,D,L,H,null,k,M)),es(e,r,d,!D);return}Gp(e,t,r,a,l,n,d,f,b,D,L,H)}function Dg(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var l=0;l<a.length;l++){var n=a[l],r=n.getSnapshot;n=n.value;try{if(!ga(r(),n))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function es(e,t,a,l){t=Br(e,t),t&=~Bi,t&=~Os,e.suspendedLanes|=t,e.pingedLanes&=~t,l&&(e.warmLanes|=t),l=e.expirationTimes;for(var n=t;0<n;){var r=31-Ct(n),d=1<<r;l[r]=-1,n&=~d}a!==0&&Ln(e,a,t)}function Hi(){return(rt&6)===0?(hr(0),!1):!0}function pd(){if(Ye!==null){if(ct===0)var e=Ye.return;else e=Ye,wl=vs=null,wc(e),ln=null,Wn=0,e=Ye;for(;e!==null;)ap(e.alternate,e),e=e.return;Ye=null}}function xn(e,t){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,tx(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ol=0,pd(),gt=e,Ye=a=yl(e.current,null),Ke=t,ct=0,ya=null,Zl=!1,fn=_l(e,t),dd=!1,mn=va=Bi=Os=Ql=Rt=0,fa=pr=null,ud=!1,Tl=Br(e,t),Qr(),a}function Mp(e,t){ze=null,Q.H=Si,t===an||t===ci?(t=Gf(),ct=3):t===cc?(t=Gf(),ct=4):ct=t===Fc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,ya=t,Ye===null&&(Rt=1,Ni(e,Ta(t,e.current)))}function Lp(){var e=Xt.current;return e===null?!0:(Ke&4194048)===Ke?ta===null:(Ke&62914560)===Ke||(Ke&536870912)!==0?e===ta:!1}function Up(){var e=Q.H;return Q.H=Si,e===null?Si:e}function Fp(){var e=Q.A;return Q.A=kg,e}function qi(){Rt=4,Zl||(Ke&4194048)!==Ke&&Xt.current!==null||(fn=!0),(Ql&134217727)===0&&(Os&134217727)===0||gt===null||es(gt,Ke,va,!1)}function _d(e,t,a){var l=rt;rt|=2;var n=Up(),r=Fp();(gt!==e||Ke!==t)&&(Pi=null,xn(e,t)),t=!1;var d=Rt;e:do try{if(ct!==0&&Ye!==null){var f=Ye,b=ya;switch(ct){case 8:pd(),d=6;break e;case 3:case 2:case 9:case 6:Xt.current===null&&(t=!0);var D=ct;if(ct=0,ya=null,bn(e,f,b,D),a&&fn){d=0;break e}break;default:D=ct,ct=0,ya=null,bn(e,f,b,D)}}Rg(),d=Rt;break}catch(L){Mp(e,L)}while(!0);return t&&e.shellSuspendCounter++,wl=vs=null,rt=l,Q.H=n,Q.A=r,Ye===null&&(gt=null,Ke=0,Qr()),d}function Rg(){for(;Ye!==null;)zp(Ye)}function Og(e,t){var a=rt;rt|=2;var l=Up(),n=Fp();gt!==e||Ke!==t?(Pi=null,Gi=Tt()+500,xn(e,t)):fn=_l(e,t);e:do try{if(ct!==0&&Ye!==null){t=Ye;var r=ya;t:switch(ct){case 1:ct=0,ya=null,bn(e,t,r,1);break;case 2:case 9:if(Bf(r)){ct=0,ya=null,Bp(t);break}t=function(){ct!==2&&ct!==9||gt!==e||(ct=7),cl(e)},r.then(t,t);break e;case 3:ct=7;break e;case 4:ct=5;break e;case 7:Bf(r)?(ct=0,ya=null,Bp(t)):(ct=0,ya=null,bn(e,t,r,7));break;case 5:var d=null;switch(Ye.tag){case 26:d=Ye.memoizedState;case 5:case 27:var f=Ye;if(d?C_(d):f.stateNode.complete){ct=0,ya=null;var b=f.sibling;if(b!==null)Ye=b;else{var D=f.return;D!==null?(Ye=D,$i(D)):Ye=null}break t}}ct=0,ya=null,bn(e,t,r,5);break;case 6:ct=0,ya=null,bn(e,t,r,6);break;case 8:pd(),Rt=6;break e;default:throw Error(c(462))}}Mg();break}catch(L){Mp(e,L)}while(!0);return wl=vs=null,Q.H=l,Q.A=n,rt=a,Ye!==null?0:(gt=null,Ke=0,Qr(),Rt)}function Mg(){for(;Ye!==null&&!Rl();)zp(Ye)}function zp(e){var t=ep(e.alternate,e,Tl);e.memoizedProps=e.pendingProps,t===null?$i(e):Ye=t}function Bp(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=Ym(a,t,t.pendingProps,t.type,void 0,Ke);break;case 11:t=Ym(a,t,t.pendingProps,t.type.render,t.ref,Ke);break;case 5:wc(t);var l=t;l===Ht&&(Pe?(si(l),l.tag===5&&l.stateNode!=null&&(vt=l.stateNode)):(si(l),Pe=!0));default:ap(a,t),t=Ye=Tf(t,Tl),t=ep(a,t,Tl)}e.memoizedProps=e.pendingProps,t===null?$i(e):Ye=t}function bn(e,t,a,l){wl=vs=null,wc(t),ln=null,Wn=0;var n=t.return;try{if(vg(e,n,t,a,Ke)){Rt=1,Ni(e,Ta(a,e.current)),Ye=null;return}}catch(r){if(n!==null)throw Ye=n,r;Rt=1,Ni(e,Ta(a,e.current)),Ye=null;return}t.flags&32768?(Pe||l===1?e=!0:fn||(Ke&536870912)!==0?e=!1:(Zl=e=!0,(l===2||l===9||l===3||l===6)&&(l=Xt.current,l!==null&&l.tag===13&&(l.flags|=16384))),Ip(t,e)):$i(t)}function $i(e){var t=e;do{if((t.flags&32768)!==0){Ip(t,Zl);return}e=t.return;var a=jg(t.alternate,t,Tl);if(a!==null){Ye=a;return}if(t=t.sibling,t!==null){Ye=t;return}Ye=t=e}while(t!==null);Rt===0&&(Rt=5)}function Ip(e,t){do{var a=Eg(e.alternate,e);if(a!==null){a.flags&=32767,Ye=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){Ye=e;return}Ye=e=a}while(e!==null);Rt=6,Ye=null}function Gp(e,t,a,l,n,r,d,f,b,D,L,H){e.cancelPendingCommit=null;do Yi();while(Et!==0);if((rt&6)!==0)throw Error(c(327));if(t!==null){if(t===e.current)throw Error(c(177));e===gt&&(Ye=gt=null,Ke=0),Ms=t,qa=e,ol=a,md=n,Cp=l,Lg(e,t,a,d,f,b,H)}}function Lg(e,t,a,l,n,r,d){var f=t.lanes|t.childLanes;if(fd=f,f|=Jo,Ir(e,a,f,l,n,r),_n=null,(a&335544064)===a?(hn=cg(e),l=10262):(hn=null,l=10256),(t.subtreeFlags&l)!==0||(t.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,Gg(N,function(){return bd(),null})):(e.callbackNode=null,e.callbackPriority=0),Ri=!1,l=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||l){l=Q.T,Q.T=null,n=me.p,me.p=2,r=rt,rt|=4;try{Ag(e,t,a)}finally{rt=r,me.p=n,Q.T=l}}Et=1,Ri?pn=ix(d,e.containerInfo,hn,hd,gd,Fg,xd,bd,Ug):(hd(),gd(),xd())}function Ug(e){if(Et!==0){var t=qa.onRecoverableError;t(e,{componentStack:null})}}function Fg(){Et===3&&(Et=0,Sp(Ms,qa),Et=4)}function hd(){if(Et===1){Et=0;var e=qa,t=Ms,a=ol,l=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||l){l=Q.T,Q.T=null;var n=me.p;me.p=2;var r=rt;rt|=4;try{ur=Li=!1,vp(t,e,a),a=Dd;var d=xf(e.containerInfo),f=a.focusedElem,b=a.selectionRange;if(d!==f&&f&&f.ownerDocument&&gf(f.ownerDocument.documentElement,f)){if(b!==null&&qo(f)){var D=b.start,L=b.end;if(L===void 0&&(L=D),"selectionStart"in f)f.selectionStart=D,f.selectionEnd=Math.min(L,f.value.length);else{var H=f.ownerDocument||document,k=H&&H.defaultView||window;if(k.getSelection){var M=k.getSelection(),re=f.textContent.length,be=Math.min(b.start,re),Be=b.end===void 0?be:Math.min(b.end,re);!M.extend&&be>Be&&(d=Be,Be=be,be=d);var C=hf(f,be),S=hf(f,Be);if(C&&S&&(M.rangeCount!==1||M.anchorNode!==C.node||M.anchorOffset!==C.offset||M.focusNode!==S.node||M.focusOffset!==S.offset)){var O=H.createRange();O.setStart(C.node,C.offset),M.removeAllRanges(),be>Be?(M.addRange(O),M.extend(S.node,S.offset)):(O.setEnd(S.node,S.offset),M.addRange(O))}}}}for(H=[],M=f;M=M.parentNode;)M.nodeType===1&&H.push({element:M,left:M.scrollLeft,top:M.scrollTop});for(typeof f.focus=="function"&&f.focus(),f=0;f<H.length;f++){var V=H[f];V.element.scrollLeft=V.left,V.element.scrollTop=V.top}}An=!!Cd,Dd=Cd=null}finally{rt=r,me.p=n,Q.T=l}}e.current=t,Et=2}}function gd(){if(Et===2){Et=0;var e=qa,t=Ms,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=Q.T,Q.T=null;var l=me.p;me.p=2;var n=rt;rt|=4;try{_p(e,t.alternate,t)}finally{rt=n,me.p=l,Q.T=a}}Et=3}}function xd(){if(Et===4||Et===3){Et=0;var e=pn;pn=null,At();var t=qa,a=Ms,l=ol,n=Cp,r=(l&335544064)===l?10262:10256;if((a.subtreeFlags&r)!==0||(a.flags&r)!==0?Et=5:(Et=0,Ms=qa=null,Pp(t,t.pendingLanes)),r=t.pendingLanes,r===0&&(Wl=null),Is(l),a=a.stateNode,Nt&&typeof Nt.onCommitFiberRoot=="function")try{Nt.onCommitFiberRoot(Ot,a,void 0,(a.current.flags&128)===128)}catch{}if(n!==null){a=Q.T,r=me.p,me.p=2,Q.T=null;try{for(var d=t.onRecoverableError,f=0;f<n.length;f++){var b=n[f];d(b.value,{componentStack:b.stack})}}finally{Q.T=a,me.p=r}}if(n=_n,d=hn,hn=null,n!==null&&(_n=null,d===null&&(d=[]),e!==null))for(b=0;b<n.length;b++)a=(0,n[b])(d),a!==void 0&&e.finished.finally(a);(ol&3)!==0&&Yi(),cl(t),r=t.pendingLanes,(l&261930)!==0&&(r&42)!==0?t===Vi?_r++:(_r=0,Vi=t):(_r=0,Vi=null),hr(0)}}function Pp(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Jn(t)))}function Yi(){return pn!==null&&(pn.skipTransition(),pn=null),hd(),gd(),xd(),bd()}function bd(){if(Et!==5)return!1;var e=qa,t=fd;fd=0;var a=Is(ol),l=Q.T,n=me.p;try{me.p=32>a?32:a,Q.T=null,a=md,md=null;var r=qa,d=ol;if(Et=0,Ms=qa=null,ol=0,(rt&6)!==0)throw Error(c(331));var f=rt;if(rt|=4,Ap(r.current),Np(r,r.current,d,a),rt=f,hr(0,!1),Nt&&typeof Nt.onPostCommitFiberRoot=="function")try{Nt.onPostCommitFiberRoot(Ot,r)}catch{}return!0}finally{me.p=n,Q.T=l,Pp(e,t)}}function Vp(e,t,a){t=Ta(a,t),t=Uc(e.stateNode,t,2),e=ql(e,t,2),e!==null&&(ps(e,2),cl(e))}function dt(e,t,a){if(e.tag===3)Vp(e,e,a);else for(;t!==null;){if(t.tag===3){Vp(t,e,a);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Wl===null||!Wl.has(l))){e=Ta(a,e),a=Bm(2),l=ql(t,a,2),l!==null&&(Im(a,l,t,e),ps(l,2),cl(l));break}}t=t.return}}function yd(e,t,a){var l=e.pingCache;if(l===null){l=e.pingCache=new Cg;var n=new Set;l.set(t,n)}else n=l.get(t),n===void 0&&(n=new Set,l.set(t,n));n.has(a)||(dd=!0,n.add(a),e=zg.bind(null,e,t,a),t.then(e,e))}function zg(e,t,a){var l=e.pingCache;l!==null&&l.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,gt===e&&(Ke&a)===a&&((Rt===4||Rt===3&&(Ke&62914560)===Ke&&300>Tt()-Ii)&&(rt&2)===0?xn(e,0):Bi|=a,mn===Ke&&(mn=0)),cl(e)}function Hp(e,t){t===0&&(t=Mn()),e=xs(e,t),e!==null&&(ps(e,t),cl(e))}function Bg(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),Hp(e,a)}function Ig(e,t){var a=0;switch(e.tag){case 31:case 13:var l=e.stateNode,n=e.memoizedState;n!==null&&(a=n.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(c(314))}l!==null&&l.delete(t),Hp(e,a)}function Gg(e,t){return Vt(e,t)}var yn=null,vn=null,vd=!1,Xi=!1,wd=!1,ts=0;function cl(e){e!==vn&&e.next===null&&(vn===null?yn=vn=e:vn=vn.next=e),Xi=!0,vd||(vd=!0,Vg())}function hr(e,t){if(!wd&&Xi){wd=!0;do for(var a=!1,l=yn;l!==null;){if(e!==0){var n=l.pendingLanes;if(n===0)var r=0;else{var d=l.suspendedLanes,f=l.pingedLanes;r=(1<<31-Ct(42|e)+1)-1,r&=n&~(d&~f),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(a=!0,Xp(l,r))}else r=Ke,r=zs(l,l===gt?r:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(r&3)===0||_l(l,r)||(a=!0,Xp(l,r));l=l.next}while(a);wd=!1}}function Pg(){qp()}function qp(){Xi=vd=!1;var e=0;ts!==0&&ex()&&(e=ts);for(var t=Tt(),a=null,l=yn;l!==null;){var n=l.next,r=$p(l,t);r===0?(l.next=null,a===null?yn=n:a.next=n,n===null&&(vn=a)):(a=l,(e!==0||(r&3)!==0)&&(Xi=!0)),l=n}Et!==0&&Et!==5||hr(e),ts!==0&&(ts=0)}function $p(e,t){for(var a=e.suspendedLanes,l=e.pingedLanes,n=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var d=31-Ct(r),f=1<<d,b=n[d];b===-1?((f&a)===0||(f&l)!==0)&&(n[d]=Ao(f,t)):b<=t&&(e.expiredLanes|=f),r&=~f}if(t=gt,a=Ke,a=zs(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,a===0||e===t&&(ct===2||ct===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&pa(l),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||_l(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(l!==null&&pa(l),Is(a)){case 2:case 8:a=U;break;case 32:a=N;break;case 268435456:a=we;break;default:a=N}return l=Yp.bind(null,e),a=Vt(a,l),e.callbackPriority=t,e.callbackNode=a,t}return l!==null&&l!==null&&pa(l),e.callbackPriority=2,e.callbackNode=null,2}function Yp(e,t){if(Et!==0&&Et!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Yi()&&e.callbackNode!==a)return null;var l=Ke;return l=zs(e,e===gt?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(Rp(e,l,t),$p(e,Tt()),e.callbackNode!=null&&e.callbackNode===a?Yp.bind(null,e):null)}function Xp(e,t){if(Yi())return null;Rp(e,t,!0)}function Vg(){ax(function(){(rt&6)!==0?Vt(bt,Pg):qp()})}function Sd(){if(ts===0){var e=Ns;e===0&&(e=ml,ml<<=1,(ml&261888)===0&&(ml=256)),ts=e}return ts}function Kp(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Hr(e)}function Hg(e,t,a,l,n){if(t==="submit"&&a&&a.stateNode===n){var r=Kp((n[F]||null).action),d=l.submitter;d&&(t=(t=d[F]||null)?Kp(t.formAction):d.getAttribute("formAction"),t!==null&&(r=t,d=null));var f=new Xr("action","action",null,l,n);e.push({event:f,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(ts!==0){var b=new FormData(n,d);Dc(a,{pending:!0,data:b,method:n.method,action:r},null,b)}}else typeof r=="function"&&(f.preventDefault(),b=new FormData(n,d),Dc(a,{pending:!0,data:b,method:n.method,action:r},r,b))},currentTarget:n}]})}}for(var Nd=0;Nd<Ko.length;Nd++){var jd=Ko[Nd],qg=jd.toLowerCase(),$g=jd[0].toUpperCase()+jd.slice(1);Ga(qg,"on"+$g)}Ga(vf,"onAnimationEnd"),Ga(wf,"onAnimationIteration"),Ga(Sf,"onAnimationStart"),Ga("dblclick","onDoubleClick"),Ga("focusin","onFocus"),Ga("focusout","onBlur"),Ga(tg,"onTransitionRun"),Ga(ag,"onTransitionStart"),Ga(lg,"onTransitionCancel"),Ga(Nf,"onTransitionEnd"),Ps("onMouseEnter",["mouseout","mouseover"]),Ps("onMouseLeave",["mouseout","mouseover"]),Ps("onPointerEnter",["pointerout","pointerover"]),Ps("onPointerLeave",["pointerout","pointerover"]),_s("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),_s("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),_s("onBeforeInput",["compositionend","keypress","textInput","paste"]),_s("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),_s("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),_s("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var gr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Yg=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(gr));function Jp(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var l=e[a],n=l.event;l=l.listeners;e:{var r=void 0;if(t)for(var d=l.length-1;0<=d;d--){var f=l[d],b=f.instance,D=f.currentTarget;if(f=f.listener,b!==r&&n.isPropagationStopped())break e;r=f,n.currentTarget=D;try{r(n)}catch(L){Zr(L)}n.currentTarget=null,r=b}else for(d=0;d<l.length;d++){if(f=l[d],b=f.instance,D=f.currentTarget,f=f.listener,b!==r&&n.isPropagationStopped())break e;r=f,n.currentTarget=D;try{r(n)}catch(L){Zr(L)}n.currentTarget=null,r=b}}}}function Xe(e,t){var a=t[_e];a===void 0&&(a=t[_e]=new Set);var l=e+"__bubble";a.has(l)||(Zp(t,e,2,!1),a.add(l))}function Ed(e,t,a){var l=0;t&&(l|=4),Zp(a,e,l,t)}var Ki="_reactListening"+Math.random().toString(36).slice(2);function Ad(e){if(!e[Ki]){e[Ki]=!0,Fu.forEach(function(a){a!=="selectionchange"&&(Yg.has(a)||Ed(a,!1,e),Ed(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Ki]||(t[Ki]=!0,Ed("selectionchange",!1,t))}}function Zp(e,t,a,l){switch(I_(t)){case 2:var n=Bx;break;case 8:n=Ix;break;default:n=Yd}a=n.bind(null,t,a,e),n=void 0,!Lo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),l?n!==void 0?e.addEventListener(t,a,{capture:!0,passive:n}):e.addEventListener(t,a,!0):n!==void 0?e.addEventListener(t,a,{passive:n}):e.addEventListener(t,a,!1)}function Td(e,t,a,l,n){var r=l;if((t&1)===0&&(t&2)===0&&l!==null)e:for(;;){if(l===null)return;var d=l.tag;if(d===3||d===4){var f=l.stateNode.containerInfo;if(f===n)break;if(d===4)for(d=l.return;d!==null;){var b=d.tag;if((b===3||b===4)&&d.stateNode.containerInfo===n)return;d=d.return}for(;f!==null;){if(d=Qa(f),d===null)return;if(b=d.tag,b===5||b===6||b===26||b===27){l=r=d;continue e}f=f.parentNode}}l=l.return}Ju(function(){var D=r,L=Oo(a),H=[];e:{var k=jf.get(e);if(k!==void 0){var M=Xr,re=e;switch(e){case"keypress":if($r(a)===0)break e;case"keydown":case"keyup":M=Dh;break;case"focusin":re="focus",M=Bo;break;case"focusout":re="blur",M=Bo;break;case"beforeblur":case"afterblur":M=Bo;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":M=Wu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":M=bh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":M=Uh;break;case vf:case wf:case Sf:M=wh;break;case Nf:M=zh;break;case"scroll":case"scrollend":M=gh;break;case"wheel":M=Ih;break;case"copy":case"cut":case"paste":M=Nh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":M=tf;break;case"submit":M=Mh;break;case"toggle":case"beforetoggle":M=Ph}var be=(t&4)!==0,Be=!be&&(e==="scroll"||e==="scrollend"),C=be?k!==null?k+"Capture":null:k;be=[];for(var S=D,O;S!==null;){var V=S;if(O=V.stateNode,V=V.tag,V!==5&&V!==26&&V!==27||O===null||C===null||(V=Bn(S,C),V!=null&&be.push(xr(S,V,O))),Be)break;S=S.return}0<be.length&&(k=new M(k,re,null,a,L),H.push({event:k,listeners:be}))}}if((t&7)===0){e:{if(M=e==="mouseover"||e==="pointerover",k=e==="mouseout"||e==="pointerout",M&&a!==Ro&&(re=a.relatedTarget||a.fromElement)&&(Qa(re)||re[de]))break e;(k||M)&&(re=L.window===L?L:(M=L.ownerDocument)?M.defaultView||M.parentWindow:window,k?(M=a.relatedTarget||a.toElement,k=D,M=M?Qa(M):null,M!==null&&(Be=m(M),be=M.tag,M!==Be||be!==5&&be!==27&&be!==6)&&(M=null)):(k=null,M=D),k!==M&&(be=Wu,V="onMouseLeave",C="onMouseEnter",S="mouse",(e==="pointerout"||e==="pointerover")&&(be=tf,V="onPointerLeave",C="onPointerEnter",S="pointer"),Be=k==null?re:_a(k),O=M==null?re:_a(M),re=new be(V,S+"leave",k,a,L),re.target=Be,re.relatedTarget=O,V=null,Qa(L)===D&&(be=new be(C,S+"enter",M,a,L),be.target=O,be.relatedTarget=Be,V=be),Be=V,be=k&&M?fe(k,M,Xg):null,k!==null&&Qp(H,re,k,be,!1),M!==null&&Be!==null&&Qp(H,Be,M,be,!0)))}e:{if(k=D?_a(D):window,M=k.nodeName&&k.nodeName.toLowerCase(),M==="select"||M==="input"&&k.type==="file")var he=df;else if(of(k))if(uf)he=Qh;else{he=Jh;var Je=Kh}else M=k.nodeName,!M||M.toLowerCase()!=="input"||k.type!=="checkbox"&&k.type!=="radio"?D&&Do(D.elementType)&&(he=df):he=Zh;if(he&&(he=he(e,D))){cf(H,he,a,L);break e}Je&&Je(e,k,D)}switch(Je=D?_a(D):window,e){case"focusin":(of(Je)||Je.contentEditable==="true")&&(Xs=Je,$o=D,Yn=null);break;case"focusout":Yn=$o=Xs=null;break;case"mousedown":Yo=!0;break;case"contextmenu":case"mouseup":case"dragend":Yo=!1,bf(H,a,L);break;case"selectionchange":if(eg)break;case"keydown":case"keyup":bf(H,a,L)}var Se;if(Go)e:{switch(e){case"compositionstart":var Ee="onCompositionStart";break e;case"compositionend":Ee="onCompositionEnd";break e;case"compositionupdate":Ee="onCompositionUpdate";break e}Ee=void 0}else Ys?nf(e,a)&&(Ee="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(Ee="onCompositionStart");Ee&&(af&&a.locale!=="ko"&&(Ys||Ee!=="onCompositionStart"?Ee==="onCompositionEnd"&&Ys&&(Se=Zu()):(Ul=L,Uo="value"in Ul?Ul.value:Ul.textContent,Ys=!0)),Je=Ji(D,Ee),0<Je.length&&(Ee=new ef(Ee,e,null,a,L),H.push({event:Ee,listeners:Je}),Se?Ee.data=Se:(Se=rf(a),Se!==null&&(Ee.data=Se)))),(Se=Hh?qh(e,a):$h(e,a))&&(Ee=Ji(D,"onBeforeInput"),0<Ee.length&&(Je=new ef("onBeforeInput","beforeinput",null,a,L),H.push({event:Je,listeners:Ee}),Je.data=Se)),Hg(H,e,D,a,L)}Jp(H,t)})}function xr(e,t,a){return{instance:e,listener:t,currentTarget:a}}function Ji(e,t){for(var a=t+"Capture",l=[];e!==null;){var n=e,r=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||r===null||(n=Bn(e,a),n!=null&&l.unshift(xr(e,n,r)),n=Bn(e,t),n!=null&&l.push(xr(e,n,r))),e.tag===3)return l;e=e.return}return[]}function Xg(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Qp(e,t,a,l,n){for(var r=t._reactName,d=[];a!==null&&a!==l;){var f=a,b=f.alternate,D=f.stateNode;if(f=f.tag,b!==null&&b===l)break;f!==5&&f!==26&&f!==27||D===null||(b=D,n?(D=Bn(a,r),D!=null&&d.unshift(xr(a,D,b))):n||(D=Bn(a,r),D!=null&&d.push(xr(a,D,b)))),a=a.return}d.length!==0&&e.push({event:t,listeners:d})}var Kg=/\r\n?/g,Jg=/\u0000|\uFFFD/g;function Wp(e){return(typeof e=="string"?e:""+e).replace(Kg,`
`).replace(Jg,"")}function e_(e,t){return t=Wp(t),Wp(e)===t}function ut(e,t,a,l,n,r){switch(a){case"children":if(typeof l=="string")t==="body"||t==="textarea"&&l===""||Hs(e,l);else if(typeof l=="number"||typeof l=="bigint")t!=="body"&&Hs(e,""+l);else return;break;case"className":Vr(e,"class",l);break;case"tabIndex":Vr(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Vr(e,a,l);break;case"style":Xu(e,l,r);return;case"data":if(t!=="object"){Vr(e,"data",l);break}case"src":case"href":if(l===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=Hr(l),e.setAttribute(a,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(a==="formAction"?(t!=="input"&&ut(e,t,"name",n.name,n,null),ut(e,t,"formEncType",n.formEncType,n,null),ut(e,t,"formMethod",n.formMethod,n,null),ut(e,t,"formTarget",n.formTarget,n,null)):(ut(e,t,"encType",n.encType,n,null),ut(e,t,"method",n.method,n,null),ut(e,t,"target",n.target,n,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(a);break}l=Hr(l),e.setAttribute(a,l);break;case"onClick":l!=null&&(e.onclick=Wa);return;case"onScroll":l!=null&&Xe("scroll",e);return;case"onScrollEnd":l!=null&&Xe("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(c(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(c(60));(r!=null?r.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}a=Hr(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,l):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":l===!0?e.setAttribute(a,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(a,l):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(a,l):e.removeAttribute(a);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(a):e.setAttribute(a,l);break;case"popover":Xe("beforetoggle",e),Xe("toggle",e),Pr(e,"popover",l);break;case"xlinkActuate":hl(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":hl(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":hl(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":hl(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":hl(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":hl(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":hl(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":hl(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":hl(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Pr(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=_h.get(a)||a,Pr(e,a,l);else return}lt=!0}function kd(e,t,a,l,n,r){switch(a){case"style":Xu(e,l,r);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(c(61));if(a=l.__html,a!=null){if(n.children!=null)throw Error(c(60));(r!=null?r.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof l=="string")Hs(e,l);else if(typeof l=="number"||typeof l=="bigint")Hs(e,""+l);else return;break;case"onScroll":l!=null&&Xe("scroll",e);return;case"onScrollEnd":l!=null&&Xe("scrollend",e);return;case"onClick":l!=null&&(e.onclick=Wa);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!zu.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(n=a.endsWith("Capture"),r=a.slice(2,n?a.length-7:void 0),t=e[F]||null,t=t!=null?t[a]:null,typeof t=="function"&&e.removeEventListener(r,t,n),typeof l=="function")){typeof t!="function"&&t!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(r,l,n);break e}lt=!0,a in e?e[a]=l:l===!0?e.setAttribute(a,""):Pr(e,a,l)}return}lt=!0}function Zt(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Xe("error",e),Xe("load",e);var l=!1,n=!1,r;for(r in a)if(a.hasOwnProperty(r)){var d=a[r];if(d!=null)switch(r){case"src":l=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:ut(e,t,r,d,a,null)}}n&&ut(e,t,"srcSet",a.srcSet,a,null),l&&ut(e,t,"src",a.src,a,null);return;case"input":Xe("invalid",e);var f=r=d=n=null,b=null,D=null;for(l in a)if(a.hasOwnProperty(l)){var L=a[l];if(L!=null)switch(l){case"name":n=L;break;case"type":d=L;break;case"checked":b=L;break;case"defaultChecked":D=L;break;case"value":r=L;break;case"defaultValue":f=L;break;case"children":case"dangerouslySetInnerHTML":if(L!=null)throw Error(c(137,t));break;default:ut(e,t,l,L,a,null)}}Hu(e,r,f,b,D,d,n,!1);return;case"select":Xe("invalid",e),l=d=r=null;for(n in a)if(a.hasOwnProperty(n)&&(f=a[n],f!=null))switch(n){case"value":r=f;break;case"defaultValue":d=f;break;case"multiple":l=f;default:ut(e,t,n,f,a,null)}t=r,a=d,e.multiple=!!l,t!=null?Vs(e,!!l,t,!1):a!=null&&Vs(e,!!l,a,!0);return;case"textarea":Xe("invalid",e),r=n=l=null;for(d in a)if(a.hasOwnProperty(d)&&(f=a[d],f!=null))switch(d){case"value":l=f;break;case"defaultValue":n=f;break;case"children":r=f;break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(c(91));break;default:ut(e,t,d,f,a,null)}$u(e,l,n,r);return;case"option":for(b in a)if(a.hasOwnProperty(b)&&(l=a[b],l!=null))switch(b){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:ut(e,t,b,l,a,null)}return;case"dialog":Xe("beforetoggle",e),Xe("toggle",e),Xe("cancel",e),Xe("close",e);break;case"iframe":case"object":Xe("load",e);break;case"video":case"audio":for(l=0;l<gr.length;l++)Xe(gr[l],e);break;case"image":Xe("error",e),Xe("load",e);break;case"details":Xe("toggle",e);break;case"embed":case"source":case"link":Xe("error",e),Xe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(D in a)if(a.hasOwnProperty(D)&&(l=a[D],l!=null))switch(D){case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:ut(e,t,D,l,a,null)}return;default:if(Do(t)){for(L in a)a.hasOwnProperty(L)&&(l=a[L],l!==void 0&&kd(e,t,L,l,a,void 0));return}}for(f in a)a.hasOwnProperty(f)&&(l=a[f],l!=null&&ut(e,t,f,l,a,null))}var Zg={};function Qg(e,t,a,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,r=null,d=null,f=null,b=null,D=null,L=null;for(M in a){var H=a[M];if(a.hasOwnProperty(M)&&H!=null)switch(M){case"checked":break;case"value":break;case"defaultValue":b=H;default:l.hasOwnProperty(M)||ut(e,t,M,null,l,H)}}for(var k in l){var M=l[k];if(H=a[k],l.hasOwnProperty(k)&&(M!=null||H!=null))switch(k){case"type":M!==H&&(lt=!0),r=M;break;case"name":M!==H&&(lt=!0),n=M;break;case"checked":M!==H&&(lt=!0),D=M;break;case"defaultChecked":M!==H&&(lt=!0),L=M;break;case"value":M!==H&&(lt=!0),d=M;break;case"defaultValue":M!==H&&(lt=!0),f=M;break;case"children":case"dangerouslySetInnerHTML":if(M!=null)throw Error(c(137,t));break;default:M!==H&&ut(e,t,k,M,l,H)}}ko(e,d,f,b,D,L,r,n);return;case"select":M=d=f=k=null;for(r in a)if(b=a[r],a.hasOwnProperty(r)&&b!=null)switch(r){case"value":break;case"multiple":M=b;default:l.hasOwnProperty(r)||ut(e,t,r,null,l,b)}for(n in l)if(r=l[n],b=a[n],l.hasOwnProperty(n)&&(r!=null||b!=null))switch(n){case"value":r!==b&&(lt=!0),k=r;break;case"defaultValue":r!==b&&(lt=!0),f=r;break;case"multiple":r!==b&&(lt=!0),d=r;default:r!==b&&ut(e,t,n,r,l,b)}t=f,a=d,l=M,k!=null?Vs(e,!!a,k,!1):!!l!=!!a&&(t!=null?Vs(e,!!a,t,!0):Vs(e,!!a,a?[]:"",!1));return;case"textarea":M=k=null;for(f in a)if(n=a[f],a.hasOwnProperty(f)&&n!=null&&!l.hasOwnProperty(f))switch(f){case"value":break;case"children":break;default:ut(e,t,f,null,l,n)}for(d in l)if(n=l[d],r=a[d],l.hasOwnProperty(d)&&(n!=null||r!=null))switch(d){case"value":n!==r&&(lt=!0),k=n;break;case"defaultValue":n!==r&&(lt=!0),M=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(c(91));break;default:n!==r&&ut(e,t,d,n,l,r)}qu(e,k,M);return;case"option":for(var re in a)if(k=a[re],a.hasOwnProperty(re)&&k!=null&&!l.hasOwnProperty(re))switch(re){case"selected":e.selected=!1;break;default:ut(e,t,re,null,l,k)}for(b in l)if(k=l[b],M=a[b],l.hasOwnProperty(b)&&k!==M&&(k!=null||M!=null))switch(b){case"selected":k!==M&&(lt=!0),e.selected=k&&typeof k!="function"&&typeof k!="symbol";break;default:ut(e,t,b,k,l,M)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var be in a)k=a[be],a.hasOwnProperty(be)&&k!=null&&!l.hasOwnProperty(be)&&ut(e,t,be,null,l,k);for(D in l)if(k=l[D],M=a[D],l.hasOwnProperty(D)&&k!==M&&(k!=null||M!=null))switch(D){case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(c(137,t));break;default:ut(e,t,D,k,l,M)}return;default:if(Do(t)){for(var Be in a)k=a[Be],a.hasOwnProperty(Be)&&k!==void 0&&!l.hasOwnProperty(Be)&&kd(e,t,Be,void 0,l,k);for(L in l)k=l[L],M=a[L],!l.hasOwnProperty(L)||k===M||k===void 0&&M===void 0||kd(e,t,L,k,l,M);return}}for(var C in a)k=a[C],a.hasOwnProperty(C)&&k!=null&&!l.hasOwnProperty(C)&&ut(e,t,C,null,l,k);for(H in l)k=l[H],M=a[H],!l.hasOwnProperty(H)||k===M||k==null&&M==null||ut(e,t,H,k,l,M)}function t_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Wg(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),l=0;l<a.length;l++){var n=a[l],r=n.transferSize,d=n.initiatorType,f=n.duration;if(r&&f&&t_(d)){for(d=0,f=n.responseEnd,l+=1;l<a.length;l++){var b=a[l],D=b.startTime;if(D>f)break;var L=b.transferSize,H=b.initiatorType;L&&t_(H)&&(b=b.responseEnd,d+=L*(b<f?1:(f-D)/(b-D)))}if(--l,t+=8*(r+d)/(n.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Cd=null,Dd=null;function br(e){return e.nodeType===9?e:e.ownerDocument}function a_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function l_(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function s_(e,t,a,l){return a=br(a).createElement(e),a[Gt]=l,a[F]=t,Zt(a,e,t),mt(a),a}function Rd(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Od=null;function ex(){var e=window.event;return e&&e.type==="popstate"?e===Od?!1:(Od=e,!0):(Od=null,!1)}var Md=typeof setTimeout=="function"?setTimeout:void 0,tx=typeof clearTimeout=="function"?clearTimeout:void 0,n_=typeof Promise=="function"?Promise:void 0,r_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Md,ax=typeof queueMicrotask=="function"?queueMicrotask:typeof n_<"u"?function(e){return n_.resolve(null).then(e).catch(lx)}:Md;function lx(e){setTimeout(function(){throw e})}function as(e){return e==="head"}function i_(e,t){var a=t,l=0;do{var n=a.nextSibling;if(e.removeChild(a),n&&n.nodeType===8)if(a=n.data,a==="/$"||a==="/&"){if(l===0){e.removeChild(n),Tn(t);return}l--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")l++;else if(a==="html")Pd(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Pd(a);for(var r=a.firstChild;r;){var d=r.nextSibling,f=r.nodeName;r[Ba]||f==="SCRIPT"||f==="STYLE"||f==="LINK"&&r.rel.toLowerCase()==="stylesheet"||a.removeChild(r),r=d}}else a==="body"&&Pd(e.ownerDocument.body);a=n}while(a);Tn(t)}function o_(e,t){var a=e;e=0;do{var l=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),l&&l.nodeType===8)if(a=l.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=l}while(a)}function c_(e,t,a){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(t=e.getClientRects(),t.length===1)var l=1;else for(var n=l=0;n<t.length;n++){var r=t[n];0<r.width&&0<r.height&&l++}l===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function d_(e,t){e=e.style,t=t.style;var a=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(a=t.display,e.display=a==null||typeof a=="boolean"?"":a,a=t.margin,a!=null?e.margin=a:(a=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function sx(e,t,a){return a=a.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function Ld(e){var t=e.getBoundingClientRect(),a=getComputedStyle(e);return sx(t,a,e)}function nx(e){return e.documentElement.clientHeight}function rx(e){this.addEventListener("load",e),this.addEventListener("error",e)}function ix(e,t,a,l,n,r,d,f,b){var D=t.nodeType===9?t:t.ownerDocument;try{var L=D.startViewTransition({update:function(){var k=D.defaultView,M=k.navigation&&k.navigation.transition,re=D.fonts.status;l();var be=[];if(re==="loaded"&&(nx(D),D.fonts.status==="loading"&&be.push(D.fonts.ready)),re=be.length,e!==null)for(var Be=e.suspenseyImages,C=0,S=0;S<Be.length;S++){var O=Be[S];if(!O.complete){var V=O.getBoundingClientRect();if(0<V.bottom&&0<V.right&&V.top<k.innerHeight&&V.left<k.innerWidth){if(C+=D_(O),C>Wi){be.length=re;break}O=new Promise(rx.bind(O)),be.push(O)}}}if(0<be.length)return k=Promise.race([Promise.all(be),new Promise(function(he){return setTimeout(he,500)})]).then(n,n),(M?Promise.allSettled([M.finished,k]):k).then(r,r);if(n(),M)return M.finished.then(r,r);r()},types:a});D.__reactViewTransition=L;var H=[];return L.ready.then(function(){for(var k=D.documentElement.getAnimations({subtree:!0}),M=0;M<k.length;M++){var re=k[M],be=re.effect,Be=be.pseudoElement;if(Be!=null&&Be.startsWith("::view-transition")){H.push(re),re=be.getKeyframes();for(var C=Be=void 0,S=!0,O=0;O<re.length;O++){var V=re[O],he=V.width;if(Be===void 0)Be=he;else if(Be!==he){S=!1;break}if(he=V.height,C===void 0)C=he;else if(C!==he){S=!1;break}delete V.width,delete V.height,V.transform==="none"&&delete V.transform}S&&Be!==void 0&&C!==void 0&&(be.setKeyframes(re),S=getComputedStyle(be.target,be.pseudoElement),S.width!==Be||S.height!==C)&&(S=re[0],S.width=Be,S.height=C,S=re[re.length-1],S.width=Be,S.height=C,be.setKeyframes(re))}}d()},function(k){D.__reactViewTransition===L&&(D.__reactViewTransition=null);try{if(typeof k=="object"&&k!==null)switch(k.name){case"InvalidStateError":(k.message==="View transition was skipped because document visibility state is hidden."||k.message==="Skipping view transition because document visibility state has become hidden."||k.message==="Skipping view transition because viewport size changed."||k.message==="Transition was aborted because of invalid state")&&(k=null)}k!==null&&b(k)}finally{l(),n(),d()}}),L.finished.finally(function(){for(var k=0;k<H.length;k++)H[k].cancel();D.__reactViewTransition===L&&(D.__reactViewTransition=null),f()}),L}catch{return l(),n(),d(),null}}function Ls(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Ls.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:le({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Ls.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,a=e.getAnimations({subtree:!0}),l=[],n=0;n<a.length;n++){var r=a[n].effect;r!==null&&r.target===e&&r.pseudoElement===t&&l.push(a[n])}return l},Ls.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function u_(e){return{name:e,group:new Ls("group",e),imagePair:new Ls("image-pair",e),old:new Ls("old",e),new:new Ls("new",e)}}function Sa(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Sa.prototype.addEventListener=function(e,t,a){var l=null,n=null;if(!(a!=null&&typeof a!="boolean"&&(l=a.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(m_(r,e,t,a)===-1){var d=this,f=t;a!=null&&typeof a!="boolean"&&a.once===!0&&(f=function(b){d.removeEventListener(e,t,a),typeof t=="function"?t.call(this,b):t.handleEvent(b)}),l!==null&&(n=d.removeEventListener.bind(d,e,t,a),l.addEventListener("abort",n,{once:!0}),n=l.removeEventListener.bind(l,"abort",n)),l=wn(a),r.push({type:e,listener:t,optionsOrUseCapture:a,attachedListener:f,cleanup:n}),h(this._fragmentFiber.child,!1,ox,e,f,l)}this._eventListeners=r}};function ox(e,t,a,l){return $(e).addEventListener(t,a,l),!1}Sa.prototype.removeEventListener=function(e,t,a){var l=this._eventListeners;if(l!==null&&(t=m_(l,e,t,a),t!==-1)){var n=l[t];a=n.attachedListener;var r=n.cleanup;n=wn(n.optionsOrUseCapture),h(this._fragmentFiber.child,!1,cx,e,a,n),l.splice(t,1),r!==null&&r()}};function cx(e,t,a,l){return $(e).removeEventListener(t,a,l),!1}function wn(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function f_(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function m_(e,t,a,l){if(e.length===0)return-1;l=f_(l);for(var n=0;n<e.length;n++){var r=e[n];if(r.type===t&&r.listener===a&&f_(r.optionsOrUseCapture)===l)return n}return-1}Sa.prototype.dispatchEvent=function(e){var t=A(this._fragmentFiber);if(t===null)return!0;t=$(t);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var l=t.nodeType===9?t.createComment(""):document.createTextNode("");if(a)for(var n=0;n<a.length;n++){var r=a[n];l.addEventListener(r.type,r.attachedListener,wn(r.optionsOrUseCapture))}if(t.appendChild(l),e=l.dispatchEvent(e),a)for(n=0;n<a.length;n++)r=a[n],l.removeEventListener(r.type,r.attachedListener,wn(r.optionsOrUseCapture));return t.removeChild(l),e}return t.dispatchEvent(e)},Sa.prototype.focus=function(e){h(this._fragmentFiber.child,!0,p_,e,void 0,void 0)};function p_(e,t){return e.tag===6?!1:(e=$(e),vx(e,t))}Sa.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Ud,t,void 0,void 0);for(var a=t.length-1;0<=a&&!p_(t[a],e);a--);};function Ud(e,t){return t.push(e),!1}Sa.prototype.blur=function(){var e=A(this._fragmentFiber);e!==null&&(e=$(e),e=br(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,dx,e,void 0,void 0))};function dx(e,t){return e.tag===6?!1:(e=$(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Sa.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,ux,e,void 0,void 0)};function ux(e,t){return e.tag===6||(e=$(e),t.observe(e)),!1}Sa.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,fx,e,void 0,void 0);for(var a=t=0;a<$a.length;a++){var l=$a[a];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):$a[t++]=l}$a.length=t}};function fx(e,t){return e.tag===6||(e=$(e),t.unobserve(e)),!1}var $a=[],Fd=!1;function mx(e,t,a){$a.push({fragmentInstance:e,observer:t,instance:a}),Fd||(Fd=!0,wx(function(){Fd=!1;var l=$a;$a=[];for(var n=0;n<l.length;n++){var r=l[n];r.observer.unobserve(r.instance)}}))}Sa.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,px,e,void 0,void 0),e};function px(e,t){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),t.push.apply(t,a.getClientRects())}else e=$(e),t.push.apply(t,e.getClientRects());return!1}Sa.prototype.getRootNode=function(e){var t=A(this._fragmentFiber);return t===null?this:$(t).getRootNode(e)},Sa.prototype.compareDocumentPosition=function(e){var t=A(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];h(this._fragmentFiber.child,!1,Ud,a,void 0,void 0);var l=$(t);if(a.length===0){if(a=l,K(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(a=t)}t=this._fragmentFiber;var n=l=a.compareDocumentPosition(e);return a===e?n=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=q(t)[1],a===null?n=Node.DOCUMENT_POSITION_PRECEDING:(e=$(a).compareDocumentPosition(e),n=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),n|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=$(a[0]),n=$(a[a.length-1]);var r=K(this._fragmentFiber)?t.parentElement:l;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=r.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY;var d=t.compareDocumentPosition(e),f=n.compareDocumentPosition(e),b=d&Node.DOCUMENT_POSITION_CONTAINED_BY||f&Node.DOCUMENT_POSITION_CONTAINED_BY;return f=l&&r&&d&Node.DOCUMENT_POSITION_FOLLOWING&&f&Node.DOCUMENT_POSITION_PRECEDING,t=l&&t===e||r&&n===e||b||f?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&t===e||!r&&n===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:d,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||_x(t,this._fragmentFiber,a[0],a[a.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function _x(e,t,a,l,n){var r=Qa(n);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!r)e:{for(;r!==null;){if(r.tag===7&&(r===t||r.alternate===t)){a=!0;break e}r=r.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=n.ownerDocument,n===r||n===r.documentElement||n===r.body;e:{for(r=t,t=A(t);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==t&&r.alternate!==t)){r=!0;break e}r=r.return}r=!1}return r}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!r)&&!(t=r===a)&&(t=fe(a,r,ae),t===null?t=!1:(h(t,!0,W,r,a),r=R,R=null,t=r!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!r)&&!(t=r===l)&&(t=fe(l,r,ae),t===null?t=!1:(h(t,!0,X,r,l),r=R,I=R=null,t=r!==null)),t):!1}function __(e,t){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Sa.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(c(566));var t=[];h(this._fragmentFiber.child,!1,Ud,t,void 0,void 0);var a=e!==!1;if(t.length===0){var l=q(this._fragmentFiber);if(l=a?l[1]||l[0]||A(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=$(l),__(e,a);return}if(l=$(l),l.nodeType!==9){if(l.nodeType===11){a="host"in l?l.host:null,a!==null&&a.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=a?t.length-1:0;l!==(a?-1:t.length);){var n=t[l];n.tag===6?(n=$(n),__(n,a)):$(n).scrollIntoView(e),l+=a?-1:1}};function hx(e,t){return e=$(e),h_(e,t),!1}function h_(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function g_(e,t){var a=t._eventListeners;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l];e.addEventListener(n.type,n.attachedListener,wn(n.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(r){for(var d=0,f=0;f<$a.length;f++){var b=$a[f];(b.fragmentInstance!==t||b.observer!==r||b.instance!==e)&&($a[d++]=b)}$a.length=d,r.observe(e)}),h_(e,t))}function gx(e,t){var a=t._eventListeners;if(a!==null)for(var l=0;l<a.length;l++){var n=a[l];e.removeEventListener(n.type,n.attachedListener,wn(n.optionsOrUseCapture))}e.nodeType!==3&&(a=t._observers,a!==null&&a.forEach(function(r){typeof r.rootMargin=="string"?mx(t,r,e):r.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function zd(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":zd(a),Gs(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function xx(e,t,a,l){for(;e.nodeType===1;){var n=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[Ba])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==n.rel||e.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||e.getAttribute("title")!==(n.title==null?null:n.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(n.src==null?null:n.src)||e.getAttribute("type")!==(n.type==null?null:n.type)||e.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=n.name==null?null:""+n.name;if(n.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=Oa(e.nextSibling),e===null)break}return null}function bx(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Oa(e.nextSibling),e===null))return null;return e}function x_(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Oa(e.nextSibling),e===null))return null;return e}function Bd(e){return e.data==="$?"||e.data==="$~"}function Id(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function yx(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var l=function(){t(),a.removeEventListener("DOMContentLoaded",l)};a.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function Oa(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Gd=null;function b_(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return Oa(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function y_(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function vx(e,t){function a(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return l}function wx(e){r_(function(){r_(function(t){return e(t)})})}function v_(e,t,a){switch(t=br(a),e){case"html":if(e=t.documentElement,!e)throw Error(c(452));return e;case"head":if(e=t.head,!e)throw Error(c(453));return e;case"body":if(e=t.body,!e)throw Error(c(454));return e;default:throw Error(c(451))}}function w_(e,t,a){for(var l in a){var n=a[l];a.hasOwnProperty(l)&&n!=null&&ut(e,t,l,null,Zg,n)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Wa&&(e.onclick=null),Gs(e)}function Pd(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Gs(e)}var Ma=new Map,S_=new Set;function yr(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var kl=me.d;me.d={f:Sx,r:Nx,D:jx,C:Ex,L:Ax,m:Tx,X:Cx,S:kx,M:Dx};function Sx(){var e=kl.f(),t=Hi();return e||t}function Nx(e){var t=at(e);t!==null&&t.tag===5&&t.type==="form"?jm(t):kl.r(e)}var Sn=typeof document>"u"?null:document;function N_(e,t,a){var l=Sn;if(l&&typeof t=="string"&&t){var n=Ea(t);n='link[rel="'+e+'"][href="'+n+'"]',typeof a=="string"&&(n+='[crossorigin="'+a+'"]'),S_.has(n)||(S_.add(n),e={rel:e,crossOrigin:a,href:t},l.querySelector(n)===null&&(t=l.createElement("link"),Zt(t,"link",e),mt(t),l.head.appendChild(t)))}}function jx(e){kl.D(e),N_("dns-prefetch",e,null)}function Ex(e,t){kl.C(e,t),N_("preconnect",e,t)}function Ax(e,t,a){kl.L(e,t,a);var l=Sn;if(l&&e&&t){var n='link[rel="preload"][as="'+Ea(t)+'"]';t==="image"&&a&&a.imageSrcSet?(n+='[imagesrcset="'+Ea(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(n+='[imagesizes="'+Ea(a.imageSizes)+'"]')):n+='[href="'+Ea(e)+'"]';var r=n;switch(t){case"style":r=Nn(e);break;case"script":r=jn(e)}if(!(Ma.has(r)||(e=le({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),Ma.set(r,e),l.querySelector(n)!==null||t==="style"&&l.querySelector(vr(r))||t==="script"&&l.querySelector(wr(r))))){var d=l.createElement("link");Zt(d,"link",e),t==="style"&&(d[ia]=!0,d.onload=d.onerror=function(){Ia(d)}),mt(d),l.head.appendChild(d)}}}function Tx(e,t){kl.m(e,t);var a=Sn;if(a&&e){var l=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+Ea(l)+'"][href="'+Ea(e)+'"]',r=n;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=jn(e)}if(!Ma.has(r)&&(e=le({rel:"modulepreload",href:e},t),Ma.set(r,e),a.querySelector(n)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(wr(r)))return}l=a.createElement("link"),Zt(l,"link",e),mt(l),a.head.appendChild(l)}}}function kx(e,t,a){kl.S(e,t,a);var l=Sn;if(l&&e){var n=oa(l).hoistableStyles,r=Nn(e);t=t||"default";var d=n.get(r);if(!d){var f={loading:0,preload:null};if(d=l.querySelector(vr(r)))f.loading=5;else{e=le({rel:"stylesheet",href:e,"data-precedence":t},a),(a=Ma.get(r))&&Vd(e,a);var b=d=l.createElement("link");mt(b),Zt(b,"link",e),b._p=new Promise(function(D,L){b.onload=D,b.onerror=L}),b.addEventListener("load",function(){f.loading|=1}),b.addEventListener("error",function(){f.loading|=2}),f.loading|=4,Zi(d,t,l)}d={type:"stylesheet",instance:d,count:1,state:f},n.set(r,d)}}}function Cx(e,t){kl.X(e,t);var a=Sn;if(a&&e){var l=oa(a).hoistableScripts,n=jn(e),r=l.get(n);r||(r=a.querySelector(wr(n)),r||(e=le({src:e,async:!0},t),(t=Ma.get(n))&&Hd(e,t),r=a.createElement("script"),mt(r),Zt(r,"link",e),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},l.set(n,r))}}function Dx(e,t){kl.M(e,t);var a=Sn;if(a&&e){var l=oa(a).hoistableScripts,n=jn(e),r=l.get(n);r||(r=a.querySelector(wr(n)),r||(e=le({src:e,async:!0,type:"module"},t),(t=Ma.get(n))&&Hd(e,t),r=a.createElement("script"),mt(r),Zt(r,"link",e),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},l.set(n,r))}}function j_(e,t,a,l){var n=(n=Ze.current)?yr(n):null;if(!n)throw Error(c(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Nn(a.href),t=oa(n).hoistableStyles,l=t.get(a),l||(l={type:"style",instance:null,count:0,state:null},t.set(a,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Nn(a.href);var r=oa(n).hoistableStyles,d=r.get(e);if(d||(n=n.ownerDocument||n,d={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,d),(r=n.querySelector(vr(e)))?r._p||(d.instance=r,d.state.loading=5):(r=Ma.get(e),r||(r={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ma.set(e,r)),Rx(n,e,r,d.state))),t&&l===null)throw Error(c(528,""));return d}if(t&&l!==null)throw Error(c(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(a=jn(a),t=oa(n).hoistableScripts,l=t.get(a),l||(l={type:"script",instance:null,count:0,state:null},t.set(a,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(c(444,e))}}function Nn(e){return'href="'+Ea(e)+'"'}function vr(e){return'link[rel="stylesheet"]['+e+"]"}function E_(e){return le({},e,{"data-precedence":e.precedence,precedence:null})}function Rx(e,t,a,l){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[ia]!==!0){l.loading=1;return}}else t=e.createElement("link"),t[ia]=!0,t.onload=t.onerror=Ia.bind(null,t),Zt(t,"link",a),mt(t),e.head.appendChild(t);l.preload=t,t.addEventListener("load",function(){return l.loading|=1}),t.addEventListener("error",function(){return l.loading|=2})}function jn(e){return'[src="'+Ea(e)+'"]'}function wr(e){return"script[async]"+e}function A_(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var l=e.querySelector('style[data-href~="'+Ea(a.href)+'"]');if(l)return t.instance=l,mt(l),l;var n=le({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),mt(l),Zt(l,"style",n),Zi(l,a.precedence,e),t.instance=l;case"stylesheet":n=Nn(a.href);var r=e.querySelector(vr(n));if(r)return t.state.loading|=4,t.instance=r,mt(r),r;l=E_(a),(n=Ma.get(n))&&Vd(l,n),r=(e.ownerDocument||e).createElement("link"),mt(r);var d=r;return d._p=new Promise(function(f,b){d.onload=f,d.onerror=b}),Zt(r,"link",l),t.state.loading|=4,Zi(r,a.precedence,e),t.instance=r;case"script":return r=jn(a.src),(n=e.querySelector(wr(r)))?(t.instance=n,mt(n),n):(l=a,(n=Ma.get(r))&&(l=le({},a),Hd(l,n)),e=e.ownerDocument||e,n=e.createElement("script"),mt(n),Zt(n,"link",l),e.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(c(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(l=t.instance,t.state.loading|=4,Zi(l,a.precedence,e));return t.instance}function Zi(e,t,a){for(var l=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=l.length?l[l.length-1]:null,r=n,d=0;d<l.length;d++){var f=l[d];if(f.dataset.precedence===t)r=f;else if(r!==n)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function Vd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Hd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Qi=null;function T_(e,t,a){if(Qi===null){var l=new Map,n=Qi=new Map;n.set(a,l)}else n=Qi,l=n.get(a),l||(l=new Map,n.set(a,l));if(l.has(e))return l;for(l.set(e,null),a=a.getElementsByTagName(e),n=0;n<a.length;n++){var r=a[n];if(!(r[Ba]||r[Gt]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var d=r.getAttribute(t)||"";d=e+d;var f=l.get(d);f?f.push(r):l.set(d,[r])}}return l}function qd(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function Ox(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function k_(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function C_(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function D_(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function R_(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=D_(t),e.suspenseyImages.push(t)),e=Ux.bind(e),t.decode().then(e,e))}function Mx(e,t,a,l){if(a.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var n=Nn(l.href),r=t.querySelector(vr(n));if(r){t=r._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Sr.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=r,mt(r);return}r=t.ownerDocument||t,l=E_(l),(n=Ma.get(n))&&Vd(l,n),r=r.createElement("link"),mt(r);var d=r;d._p=new Promise(function(f,b){d.onload=f,d.onerror=b}),Zt(r,"link",l),a.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Sr.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var Wi=0;function Lx(e,t){return e.stylesheets&&e.count===0&&to(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var l=setTimeout(function(){if(e.stylesheets&&to(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+t);0<e.imgBytes&&Wi===0&&(Wi=62500*Wg());var n=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&to(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>Wi?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(n)}}:null}function O_(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)to(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Sr(){this.count--,O_(this)}function Ux(){this.imgCount--,O_(this)}var eo=null;function to(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,eo=new Map,t.forEach(Fx,e),eo=null,Sr.call(e))}function Fx(e,t){if(!(t.state.loading&4)){var a=eo.get(e);if(a)var l=a.get(null);else{a=new Map,eo.set(e,a);for(var n=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<n.length;r++){var d=n[r];(d.nodeName==="LINK"||d.getAttribute("media")!=="not all")&&(a.set(d.dataset.precedence,d),l=d)}l&&a.set(null,l)}n=t.instance,d=n.getAttribute("data-precedence"),r=a.get(d)||l,r===l&&a.set(null,n),a.set(d,n),this.count++,l=Sr.bind(this),n.addEventListener("load",l),n.addEventListener("error",l),r?r.parentNode.insertBefore(n,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(n,e.firstChild)),t.state.loading|=4}}var En={$$typeof:Le,Provider:null,Consumer:null,_currentValue:tt,_currentValue2:tt,_threadCount:0};function zx(e,t,a,l,n,r,d,f,b){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Bs(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Bs(0),this.hiddenUpdates=Bs(null),this.identifierPrefix=l,this.onUncaughtError=n,this.onCaughtError=r,this.onRecoverableError=d,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=b,this.transitionTypes=null,this.incompleteTransitions=new Map}function M_(e,t,a,l,n,r,d,f,b,D,L,H){return e=new zx(e,t,a,d,b,D,L,H,f),t=1,r===!0&&(t|=24),r=ca(3,null,null,t),e.current=r,r.stateNode=e,t=rc(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:l,isDehydrated:a,cache:t},dc(r),e}function L_(e){return e?(e=Zs,e):Zs}function U_(e,t,a,l,n,r){n=L_(n),l.context===null?l.context=n:l.pendingContext=n,l=Hl(t),l.payload={element:a},r=r===void 0?null:r,r!==null&&(l.callback=r),a=ql(e,l,t),a!==null&&(ma(a,e,t),er(a,e,t))}function F_(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function $d(e,t){F_(e,t),(e=e.alternate)&&F_(e,t)}function z_(e){if(e.tag===13||e.tag===31){var t=xs(e,67108864);t!==null&&ma(t,e,67108864),$d(e,67108864)}}function B_(e){if(e.tag===13||e.tag===31){var t=wa();t=Ll(t);var a=xs(e,t);a!==null&&ma(a,e,t),$d(e,t)}}var An=!0;function Bx(e,t,a,l){var n=Q.T;Q.T=null;var r=me.p;try{me.p=2,Yd(e,t,a,l)}finally{me.p=r,Q.T=n}}function Ix(e,t,a,l){var n=Q.T;Q.T=null;var r=me.p;try{me.p=8,Yd(e,t,a,l)}finally{me.p=r,Q.T=n}}function Yd(e,t,a,l){if(An){var n=Xd(l);if(n===null)Td(e,t,l,ao,a),G_(e,l);else if(Px(n,e,t,a,l))l.stopPropagation();else if(G_(e,l),t&4&&-1<Gx.indexOf(e)){for(;n!==null;){var r=at(n);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var d=pl(r.pendingLanes);if(d!==0){var f=r;for(f.pendingLanes|=2,f.entangledLanes|=2;d;){var b=1<<31-Ct(d);f.entanglements[1]|=b,d&=~b}cl(r),(rt&6)===0&&(Gi=Tt()+500,hr(0))}}break;case 31:case 13:f=xs(r,2),f!==null&&ma(f,r,2),Hi(),$d(r,2)}if(r=Xd(l),r===null&&Td(e,t,l,ao,a),r===n)break;n=r}n!==null&&l.stopPropagation()}else Td(e,t,l,null,a)}}function Xd(e){return e=Oo(e),Kd(e)}var ao=null;function Kd(e){if(ao=null,e=Qa(e),e!==null){var t=m(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=x(t),e!==null)return e;e=null}else if(a===31){if(e=w(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return ao=e,null}function I_(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ol()){case bt:return 2;case U:return 8;case N:case G:return 32;case we:return 268435456;default:return 32}default:return 32}}var Jd=!1,ls=null,ss=null,ns=null,Nr=new Map,jr=new Map,rs=[],Gx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function G_(e,t){switch(e){case"focusin":case"focusout":ls=null;break;case"dragenter":case"dragleave":ss=null;break;case"mouseover":case"mouseout":ns=null;break;case"pointerover":case"pointerout":Nr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":jr.delete(t.pointerId)}}function Er(e,t,a,l,n,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:a,eventSystemFlags:l,nativeEvent:r,targetContainers:[n]},t!==null&&(t=at(t),t!==null&&z_(t)),e):(e.eventSystemFlags|=l,t=e.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),e)}function Px(e,t,a,l,n){switch(t){case"focusin":return ls=Er(ls,e,t,a,l,n),!0;case"dragenter":return ss=Er(ss,e,t,a,l,n),!0;case"mouseover":return ns=Er(ns,e,t,a,l,n),!0;case"pointerover":var r=n.pointerId;return Nr.set(r,Er(Nr.get(r)||null,e,t,a,l,n)),!0;case"gotpointercapture":return r=n.pointerId,jr.set(r,Er(jr.get(r)||null,e,t,a,l,n)),!0}return!1}function P_(e){var t=Qa(e.target);if(t!==null){var a=m(t);if(a!==null){if(t=a.tag,t===13){if(t=x(a),t!==null){e.blockedOn=t,zn(e.priority,function(){B_(a)});return}}else if(t===31){if(t=w(a),t!==null){e.blockedOn=t,zn(e.priority,function(){B_(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function lo(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Xd(e.nativeEvent);if(a===null){a=e.nativeEvent;var l=new a.constructor(a.type,a);Ro=l,a.target.dispatchEvent(l),Ro=null}else return t=at(a),t!==null&&z_(t),e.blockedOn=a,!1;t.shift()}return!0}function V_(e,t,a){lo(e)&&a.delete(t)}function Vx(){Jd=!1,ls!==null&&lo(ls)&&(ls=null),ss!==null&&lo(ss)&&(ss=null),ns!==null&&lo(ns)&&(ns=null),Nr.forEach(V_),jr.forEach(V_)}function so(e,t){e.blockedOn===t&&(e.blockedOn=null,Jd||(Jd=!0,i.unstable_scheduleCallback(i.unstable_NormalPriority,Vx)))}var no=null;function H_(e){no!==e&&(no=e,i.unstable_scheduleCallback(i.unstable_NormalPriority,function(){no===e&&(no=null);for(var t=0;t<e.length;t+=3){var a=e[t],l=e[t+1],n=e[t+2];if(typeof l!="function"){if(Kd(l||a)===null)continue;break}var r=at(a);r!==null&&(e.splice(t,3),t-=3,Dc(r,{pending:!0,data:n,method:a.method,action:l},l,n))}}))}function Tn(e){function t(b){return so(b,e)}ls!==null&&so(ls,e),ss!==null&&so(ss,e),ns!==null&&so(ns,e),Nr.forEach(t),jr.forEach(t);for(var a=0;a<rs.length;a++){var l=rs[a];l.blockedOn===e&&(l.blockedOn=null)}for(;0<rs.length&&(a=rs[0],a.blockedOn===null);)P_(a),a.blockedOn===null&&rs.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(l=0;l<a.length;l+=3){var n=a[l],r=a[l+1],d=n[F]||null;if(typeof r=="function")d||H_(a);else if(d){var f=null;if(r&&r.hasAttribute("formAction")){if(n=r,d=r[F]||null)f=d.formAction;else if(Kd(n)!==null)continue}else f=d.action;typeof f=="function"?a[l+1]=f:(a.splice(l,3),l-=3),H_(a)}}}function q_(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(d){return n=d})},focusReset:"manual",scroll:"manual"})}function t(){n!==null&&(n(),n=null),l||setTimeout(a,20)}function a(){if(!l&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,n=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),n!==null&&(n(),n=null)}}}function Zd(e){this._internalRoot=e}ro.prototype.render=Zd.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(c(409));var a=t.current,l=wa();U_(a,l,e,t,null,null)},ro.prototype.unmount=Zd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;U_(e.current,2,null,e,null,null),Hi(),t[de]=null}};function ro(e){this._internalRoot=e}ro.prototype.unstable_scheduleHydration=function(e){if(e){var t=Fn();e={blockedOn:null,target:e,priority:t};for(var a=0;a<rs.length&&t!==0&&t<rs[a].priority;a++);rs.splice(a,0,e),a===0&&P_(e)}};var $_=o.version;if($_!=="19.3.1")throw Error(c(527,$_,"19.3.1"));me.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=v(t),e=e!==null?g(e):null,e=e===null?null:e.stateNode,e};var Hx={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Q,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var io=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!io.isDisabled&&io.supportsFiber)try{Ot=io.inject(Hx),Nt=io}catch{}}return Tr.createRoot=function(e,t){if(!p(e))throw Error(c(299));var a=!1,l="",n=Lm,r=Um,d=Fm;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(d=t.onRecoverableError)),t=M_(e,1,!1,null,null,a,l,null,n,r,d,q_),e[de]=t.current,Ad(e),new Zd(t)},Tr.hydrateRoot=function(e,t,a){if(!p(e))throw Error(c(299));var l=!1,n="",r=Lm,d=Um,f=Fm,b=null;return a!=null&&(a.unstable_strictMode===!0&&(l=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(r=a.onUncaughtError),a.onCaughtError!==void 0&&(d=a.onCaughtError),a.onRecoverableError!==void 0&&(f=a.onRecoverableError),a.formState!==void 0&&(b=a.formState)),t=M_(e,1,!0,t,a??null,l,n,b,r,d,f,q_),t.context=L_(null),a=t.current,l=wa(),l=Ll(l),n=Hl(l),n.callback=null,ql(a,n,l),a=l,t.current.lanes=a,ps(t,a),cl(t),e[de]=t.current,Ad(e),new ro(t)},Tr.version="19.3.1",Tr}var l0;function ab(){if(l0)return eu.exports;l0=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(o){console.error(o)}}return i(),eu.exports=tb(),eu.exports}var lb=ab();const sb=k0(lb);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nb=i=>i.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),D0=(...i)=>i.filter((o,u,c)=>!!o&&o.trim()!==""&&c.indexOf(o)===u).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var rb={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=y.forwardRef(({color:i="currentColor",size:o=24,strokeWidth:u=2,absoluteStrokeWidth:c,className:p="",children:m,iconNode:x,...w},j)=>y.createElement("svg",{ref:j,...rb,width:o,height:o,stroke:i,strokeWidth:c?Number(u)*24/Number(o):u,className:D0("lucide",p),...w},[...x.map(([v,g])=>y.createElement(v,g)),...Array.isArray(m)?m:[m]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ne=(i,o)=>{const u=y.forwardRef(({className:c,...p},m)=>y.createElement(ib,{ref:m,iconNode:o,className:D0(`lucide-${nb(i)}`,c),...p}));return u.displayName=`${i}`,u};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ob=Ne("ArrowDown",[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cb=Ne("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const db=Ne("ArrowUp",[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ub=Ne("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ya=Ne("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xa=Ne("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=Ne("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ul=Ne("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mb=Ne("CirclePlus",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M8 12h8",key:"1wcyev"}],["path",{d:"M12 8v8",key:"napkw2"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R0=Ne("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s0=Ne("Clapperboard",[["path",{d:"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z",key:"1tn4o7"}],["path",{d:"m6.2 5.3 3.1 3.9",key:"iuk76l"}],["path",{d:"m12.4 3.4 3.1 4",key:"6hsd6n"}],["path",{d:"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",key:"ltgou9"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pb=Ne("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O0=Ne("CloudUpload",[["path",{d:"M12 13v8",key:"1l5pq0"}],["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",key:"1pljnt"}],["path",{d:"m8 17 4-4 4 4",key:"1quai1"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M0=Ne("Cloud",[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z",key:"p7xjir"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eu=Ne("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kn=Ne("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Au=Ne("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _b=Ne("Delete",[["path",{d:"M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z",key:"1yo7s0"}],["path",{d:"m12 9 6 6",key:"anjzzh"}],["path",{d:"m18 9-6 6",key:"1fp51s"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dl=Ne("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=Ne("EllipsisVertical",[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"12",cy:"5",r:"1",key:"gxeob9"}],["circle",{cx:"12",cy:"19",r:"1",key:"lyex9k"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yo=Ne("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L0=Ne("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U0=Ne("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n0=Ne("FastForward",[["polygon",{points:"13 19 22 12 13 5 13 19",key:"587y9g"}],["polygon",{points:"2 19 11 12 2 5 2 19",key:"3pweh0"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mu=Ne("FileJson",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1",key:"1oajmo"}],["path",{d:"M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1",key:"mpwhp6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vo=Ne("Film",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M3 7.5h4",key:"zfgn84"}],["path",{d:"M3 12h18",key:"1i2n21"}],["path",{d:"M3 16.5h4",key:"1230mu"}],["path",{d:"M17 3v18",key:"in4fa5"}],["path",{d:"M17 7.5h4",key:"myr1c1"}],["path",{d:"M17 16.5h4",key:"go4c1d"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dr=Ne("FolderOpen",[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gb=Ne("History",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Us=Ne("ImagePlus",[["path",{d:"M16 5h6",key:"1vod17"}],["path",{d:"M19 2v6",key:"4bpg5p"}],["path",{d:"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5",key:"1ue2ih"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tu=Ne("KeyRound",[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xb=Ne("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pu=Ne("Link2",[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lt=Ne("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bb=Ne("LockOpen",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1",key:"1mm8w8"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yb=Ne("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vb=Ne("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=Ne("Music",[["path",{d:"M9 18V5l12-2v13",key:"1jmyc2"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ku=Ne("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r0=Ne("PlugZap",[["path",{d:"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z",key:"goz73y"}],["path",{d:"m2 22 3-3",key:"19mgm9"}],["path",{d:"M7.5 13.5 10 11",key:"7xgeeb"}],["path",{d:"M10.5 16.5 13 14",key:"10btkg"}],["path",{d:"m18 3-4 4h6l-4 4",key:"16psg9"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cu=Ne("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ja=Ne("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sb=Ne("Rocket",[["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",key:"m3kijz"}],["path",{d:"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",key:"1fmvmk"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",key:"1f8sc4"}],["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F0=Ne("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=Ne("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i0=Ne("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wo=Ne("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jb=Ne("Smartphone",[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Za=Ne("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eb=Ne("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const os=Ne("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cn=Ne("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Or=Ne("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=Ne("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tb=Ne("VolumeX",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z0=Ne("Wallet",[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fa=Ne("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ur=Ne("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]);async function ke(i,o={}){const u=await fetch(i,{...o,headers:{"Content-Type":"application/json",...o.headers||{}}}),c=await u.json().catch(()=>({}));if(!u.ok)throw new Error((c==null?void 0:c.error)||`HTTP ${u.status}`);return c}function su(i){if(!i)return{};const o={};return i.apiKey.trim()&&(o["x-provider-api-key"]=i.apiKey.trim()),i.accessKey.trim()&&(o["x-kling-access-key"]=i.accessKey.trim()),i.secretKey.trim()&&(o["x-kling-secret-key"]=i.secretKey.trim()),o}const Mr={bootstrap:()=>ke("/api/studio/bootstrap"),resetDemo:()=>ke("/api/studio/reset-demo",{method:"POST"}),createProject:i=>ke("/api/projects",{method:"POST",body:JSON.stringify(i)}),updateProject:(i,o)=>ke(`/api/projects/${i}?_method=PATCH`,{method:"POST",body:JSON.stringify(o)}),deleteProject:i=>ke(`/api/projects/${i}?_method=DELETE`,{method:"POST"}),createEpisode:i=>ke("/api/episodes",{method:"POST",body:JSON.stringify(i)}),updateEpisode:(i,o)=>ke(`/api/episodes/${i}?_method=PATCH`,{method:"POST",body:JSON.stringify(o)}),deleteEpisode:i=>ke(`/api/episodes/${i}?_method=DELETE`,{method:"POST"}),scaffoldEpisodeSequences:i=>ke(`/api/episodes/${i}/scaffold-sequences`,{method:"POST"}),createStyle:i=>ke("/api/styles",{method:"POST",body:JSON.stringify(i)}),updateStyle:(i,o)=>ke(`/api/styles/${i}?_method=PATCH`,{method:"POST",body:JSON.stringify(o)}),deleteStyle:i=>ke(`/api/styles/${i}?_method=DELETE`,{method:"POST"}),createAsset:i=>ke("/api/assets",{method:"POST",body:JSON.stringify(i)}),updateAsset:(i,o)=>ke(`/api/assets/${i}?_method=PATCH`,{method:"POST",body:JSON.stringify(o)}),deleteAsset:i=>ke(`/api/assets/${i}?_method=DELETE`,{method:"POST"}),createSequence:i=>ke("/api/sequences",{method:"POST",body:JSON.stringify(i)}),updateSequence:(i,o)=>ke(`/api/sequences/${i}?_method=PATCH`,{method:"POST",body:JSON.stringify(o)}),deleteSequence:i=>ke(`/api/sequences/${i}?_method=DELETE`,{method:"POST"}),updateProviderConfig:i=>ke("/api/provider-config?_method=PATCH",{method:"POST",body:JSON.stringify(i)}),createKlingAccount:i=>ke("/api/kling-accounts",{method:"POST",body:JSON.stringify(i)}),updateKlingAccount:(i,o)=>ke(`/api/kling-accounts/${i}?_method=PATCH`,{method:"POST",body:JSON.stringify(o)}),deleteKlingAccount:i=>ke(`/api/kling-accounts/${i}?_method=DELETE`,{method:"POST"}),activateKlingAccount:i=>ke(`/api/kling-accounts/${i}/activate`,{method:"POST"}),dispatchKling:(i,o)=>ke("/api/kling/dispatch",{method:"POST",headers:su(o),body:JSON.stringify(i)}),promoteDraftTo1080p:(i,o)=>ke("/api/kling/draft-to-video",{method:"POST",headers:su(o),body:JSON.stringify(i)}),pollJob:(i,o,u)=>ke(`/api/kling/poll/${i}`,{method:"POST",headers:su(o),body:JSON.stringify(u?{accountId:u}:{})}),addNote:(i,o)=>ke(`/api/render-jobs/${i}/notes`,{method:"POST",body:JSON.stringify(o)}),updateNote:(i,o,u)=>ke(`/api/render-jobs/${i}/notes/${o}?_method=PATCH`,{method:"POST",body:JSON.stringify(u)}),deleteNote:(i,o)=>ke(`/api/render-jobs/${i}/notes/${o}?_method=DELETE`,{method:"POST"}),getUpscaleOverview:(i=!0)=>ke(`/api/upscale/overview?live=${i?"1":"0"}`),updateUpscaleConfig:i=>ke("/api/upscale/config?_method=PATCH",{method:"POST",body:JSON.stringify(i)}),uploadVideoForUpscale:async(i,o)=>{const u=new URLSearchParams;o.filename&&u.set("filename",o.filename),o.projectId&&u.set("projectId",o.projectId),o.sequenceId&&u.set("sequenceId",o.sequenceId),o.sourceRenderJobId&&u.set("sourceRenderJobId",o.sourceRenderJobId),o.modelName&&u.set("modelName",o.modelName),o.targetShortSide&&u.set("targetShortSide",String(o.targetShortSide));const c=await fetch(`/api/upscale/upload-video?${u.toString()}`,{method:"POST",headers:{"Content-Type":"application/octet-stream"},body:i}),p=await c.json().catch(()=>({}));if(!c.ok)throw new Error((p==null?void 0:p.error)||`HTTP ${c.status}`);return p},upscaleFromRenderJob:i=>ke("/api/upscale/from-render-job",{method:"POST",body:JSON.stringify(i)}),installWorkerNotebook:()=>ke("/api/upscale/install-worker-notebook",{method:"POST"}),deleteUpscaleJob:i=>ke(`/api/upscale/jobs/${i}?_method=DELETE`,{method:"POST"}),updateCloudGpuConfig:i=>ke("/api/cloud-gpu/config?_method=PATCH",{method:"POST",body:JSON.stringify(i)}),dispatchCloudGpu:(i,o)=>ke("/api/cloud-gpu/dispatch",{method:"POST",headers:o!=null&&o.trim()?{"x-cloud-gpu-api-key":o.trim()}:void 0,body:JSON.stringify(i)}),updateCloudGpuJob:(i,o)=>ke(`/api/cloud-gpu/jobs/${i}?_method=PATCH`,{method:"POST",body:JSON.stringify(o)}),getNeonBridgeStatus:()=>ke("/api/neon/bridge/status"),sendNeonBridgeTask:i=>ke("/api/neon/bridge/send",{method:"POST",body:JSON.stringify(i)}),getNeonGeminiStatus:()=>ke("/api/neon/gemini/status"),listNeonGeminiModels:i=>ke("/api/neon/models",{method:"GET",headers:i!=null&&i.trim()?{"x-gemini-api-key":i.trim()}:void 0}),chatWithGeminiNeon:(i,o)=>ke("/api/neon/chat",{method:"POST",headers:o!=null&&o.trim()?{"x-gemini-api-key":o.trim()}:void 0,body:JSON.stringify(i)}),getDriveSyncStatus:()=>ke("/api/drive/sync-status"),updateDriveSyncConfig:i=>ke("/api/drive/sync-config?_method=PATCH",{method:"POST",body:JSON.stringify(i)}),syncEpisodesFromDrive:i=>ke("/api/drive/sync-episodes",{method:"POST",body:JSON.stringify(i||{})}),importEpisodeJson:(i,o)=>ke("/api/drive/import-json",{method:"POST",body:JSON.stringify({payload:i,fileName:o||"manual_import.json"})}),syncStageToNeonBridge:i=>ke("/api/neon/bridge/sync-stage",{method:"POST",body:JSON.stringify(i)})},La="5.0.0",po="20261225-220146",o0="https://gemini.google.com/app/5fcedc3faf736067",c0={apimodels:{"480p":.04165,"1080p":.16745},beatapi:{"480p":.049,"1080p":.1576}},B0={apimodels:"https://apimodels.app/pricing",beatapi:"https://beatapi.io/dashboard"},I0=33.92;function cs(i){return String(i||"").trim().replace(/\/+(health|generate|render-cut|render-multishot|outputs|usage|premium).*$/i,"").replace(/\/+$/,"")}function ds(i,o=!1){const u={};o&&(u["Content-Type"]="application/json");const c=(i||"").trim();return c&&(u.Authorization=`Bearer ${c}`),u}function kb(i){const o=i.provider==="beatapi"?"beatapi":"apimodels",c=Math.max(o==="beatapi"?4:3,Math.min(45,Math.round(i.durationSec||15))),p=i.resolution==="1080p"?"1080p":"480p",m=i.usdThbRate&&i.usdThbRate>10?i.usdThbRate:I0,x=c0[o][p],w=Math.round(c*x*1e6)/1e6,j=Math.round(w*m*100)/100,v=Math.round(c*c0[o]["1080p"]*m*100)/100,g=Math.max(0,i.balanceUsd||0),h=Math.round(g*m*100)/100;return{ok:!0,provider:o,resolution:p,duration_sec:c,auto_modal_upscale:i.autoModalUpscale&&p==="480p",rate_usd_per_sec:x,cost_usd:w,cost_thb:j,native_1080p_thb:v,savings_thb:p==="480p"?Math.max(0,Math.round((v-j)*100)/100):0,usd_thb_rate:m,fx_source:i.usdThbRate?"cached":"fallback",balance_usd:g,balance_thb:h,post_balance_usd:Math.max(0,Math.round((g-w)*1e6)/1e6),post_balance_thb:Math.max(0,Math.round((g-w)*m*100)/100),sufficient_balance:g+1e-6>=w,key_configured:!!i.keyConfigured,billing_url:B0[o]}}async function Cb(i,o=!1,u){const c=cs(i),m=await fetch(`${c}/health${o?"?probe_gpu=1":""}`,{method:"GET",headers:ds(u),cache:"no-store"}),x=await m.json();if(!m.ok)throw new Error((x==null?void 0:x.error)||`HTTP ${m.status}`);return{...x,checks:Array.isArray(x.checks)?x.checks:[],passed_count:typeof x.passed_count=="number"?x.passed_count:0,total_count:typeof x.total_count=="number"?x.total_count:0}}async function Db(i,o){const u=cs(i),c=await fetch(`${u}/usage/monthly`,{method:"GET",headers:ds(o),cache:"no-store"}),p=await c.json();if(!c.ok)throw new Error((p==null?void 0:p.error)||`HTTP ${c.status}`);return p}async function Rb(i,o){const u=cs(i),c=await fetch(`${u}/premium/wallet`,{method:"GET",headers:ds(o),cache:"no-store"}),p=await c.json();if(!c.ok)throw new Error((p==null?void 0:p.error)||`HTTP ${c.status}`);return p}async function Ob(i,o,u){const c=cs(i),p=await fetch(`${c}/premium/wallet/save-key`,{method:"POST",headers:ds(u,!0),body:JSON.stringify(o)}),m=await p.json();if(!p.ok)throw new Error((m==null?void 0:m.error)||`HTTP ${p.status}`);return m}async function Mb(i,o,u){const c=cs(i),p=await fetch(`${c}/premium/wallet/topup-record`,{method:"POST",headers:ds(u,!0),body:JSON.stringify(o)}),m=await p.json();if(!p.ok)throw new Error((m==null?void 0:m.error)||`HTTP ${p.status}`);return m}async function Lb(i,o,u){const c=cs(i),p=await fetch(`${c}/premium/kling45/estimate`,{method:"POST",headers:ds(u,!0),body:JSON.stringify(o)}),m=await p.json();if(!p.ok)throw new Error((m==null?void 0:m.error)||`HTTP ${p.status}`);return m}async function Ub(i,o,u){const c=cs(i),p=await fetch(`${c}/premium/kling45/generate`,{method:"POST",headers:ds(u,!0),body:JSON.stringify(o)}),m=await p.json();if(!p.ok)throw new Error((m==null?void 0:m.error)||`HTTP ${p.status}`);return m}async function Fb(i,o,u){const c=cs(i),p=await fetch(`${c}/premium/kling45/status/${encodeURIComponent(o)}`,{method:"GET",headers:ds(u),cache:"no-store"}),m=await p.json();if(!p.ok)throw new Error((m==null?void 0:m.error)||`HTTP ${p.status}`);return m}const d0="anidirector_v5_pin_salt",So="anidirector_v5_pin_hash",_u="anidirector_v5_recovery_hash";function Du(){var i;try{let o=window.localStorage.getItem(d0)||"";if(!o){const u=new Uint8Array(12);if((i=window.crypto)!=null&&i.getRandomValues)window.crypto.getRandomValues(u);else for(let c=0;c<u.length;c++)u[c]=Math.floor(Math.random()*256);o=Array.from(u,c=>c.toString(16).padStart(2,"0")).join(""),window.localStorage.setItem(d0,o)}return o}catch{return"anidirector_fallback_salt"}}async function _o(i){var c;if(typeof window<"u"&&((c=window.crypto)!=null&&c.subtle)){const p=new TextEncoder().encode(i),m=await window.crypto.subtle.digest("SHA-256",p);return Array.from(new Uint8Array(m),x=>x.toString(16).padStart(2,"0")).join("")}let o=3735928559^i.length,u=1103547991^i.length;for(let p=0;p<i.length;p++){const m=i.charCodeAt(p);o=Math.imul(o^m,2654435761),u=Math.imul(u^m,1597334677)}return o=Math.imul(o^o>>>16,2246822507)^Math.imul(u^u>>>13,3266489909),u=Math.imul(u^u>>>16,2246822507)^Math.imul(o^o>>>13,3266489909),(u>>>0).toString(16).padStart(8,"0")+(o>>>0).toString(16).padStart(8,"0")}function zb(){try{return!!window.localStorage.getItem(So)}catch{return!1}}function Bb(){const i="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",o=u=>Array.from({length:u},()=>i[Math.floor(Math.random()*i.length)]).join("");return`NEXUS-${o(4)}-${o(4)}`}async function Ib(i){if(!/^\d{4}$/.test(i))throw new Error("PIN ต้องเป็นตัวเลข 4 หลัก");const o=Du(),u=Bb(),c=await _o(`${o}:pin:${i}`),p=await _o(`${o}:rec:${u.toUpperCase()}`);return window.localStorage.setItem(So,c),window.localStorage.setItem(_u,p),u}async function Gb(i){try{const o=window.localStorage.getItem(So);if(!o)return!1;const u=Du();return await _o(`${u}:pin:${i}`)===o}catch{return!1}}async function Pb(i){try{const o=window.localStorage.getItem(_u);if(!o)return!1;const u=String(i||"").trim().toUpperCase().replace(/\s+/g,""),c=Du();return await _o(`${c}:rec:${u}`)!==o?!1:(window.localStorage.removeItem(So),window.localStorage.removeItem(_u),!0)}catch{return!1}}const Vb=["#thaianimation","#catstory","#animation","#cats","#catlover","#emotionalstory","#shortfilm","#anime"],u0={comfyui_cinema_ensemble:{id:"comfyui_cinema_ensemble",name:"ComfyUI Cinema Ensemble (5-Stage Film Stack)",shortName:"ComfyUI Cinema",tagline:"แบ่งงาน 5 ขั้น: Lineart Lock + MiniMax H3/LTX-2.5/AniSora + V2V Polish + 4-Stem Audio + QC Retake (96% vs Kling 4.5)",maxClipSec:20,nativeAudio:!0,supportsRetake:!0,maxRefImages:9,maxRefAudio:3,recommendedGpu:"l40s_48gb",avgRenderSecPer15s:125,licenseNote:"Open-Weights Stack (จ่ายเฉพาะค่าเช่า GPU รายวินาที)"},ltx_2_5:{id:"ltx_2_5",name:"LTX-2.5 (Lightricks 22B)",shortName:"LTX-2.5",tagline:"สูงสุด 20 วิ/ท่อน + Retake แก้เฉพาะช่วง + เสียงพร้อมภาพ",maxClipSec:20,nativeAudio:!0,supportsRetake:!0,maxRefImages:4,maxRefAudio:1,recommendedGpu:"l40s_48gb",avgRenderSecPer15s:90,licenseNote:"Commercial free < $10M/yr"},minimax_h3:{id:"minimax_h3",name:"MiniMax H3 (33.1B Omni)",shortName:"MiniMax H3",tagline:"ใกล้เคียง Seedance 2.6 ที่สุด • Omni-Ref 9 รูป + เสียง 32kHz",maxClipSec:15,nativeAudio:!0,supportsRetake:!1,maxRefImages:9,maxRefAudio:3,recommendedGpu:"h100_80gb",avgRenderSecPer15s:155,licenseNote:"Community License (TH OK)"},wan_2_2_anisora:{id:"wan_2_2_anisora",name:"Wan 2.2 MoE + AniSora v3.2 + Lightx2v V2",shortName:"Wan 2.2 AniSora",tagline:"ลายเส้นอนิเมะ 2D แท้ • เร็วขึ้น 4× (8–12 steps) • Apache 2.0",maxClipSec:10,nativeAudio:!1,supportsRetake:!1,maxRefImages:2,maxRefAudio:0,recommendedGpu:"a5000_24gb",avgRenderSecPer15s:78,licenseNote:"Apache 2.0 100% Free"}};function G0(i,o,u){const c=u.engineId||"comfyui_cinema_ensemble",p=(i==null?void 0:i.targetDurationSec)||(o==null?void 0:o.durationSec)||90,m=c==="wan_2_2_anisora"?10:c==="minimax_h3"?15:20,x=Math.min(m,u.clipLengthSec||m),w=`${(i==null?void 0:i.code)||"EP"} Guardian Cats 9:16 24fps anime masterpiece`;if(c==="comfyui_cinema_ensemble"){const g={_meta:{generator:"AniDirector OS v3 — ComfyUI Cinema Ensemble (5-Stage Theatrical Film DAG)",engine:"comfyui_cinema_ensemble",targetParityVsKling45:"96%",targetParityVsSeedance26:"94%",episode:(i==null?void 0:i.code)||(o==null?void 0:o.episodeCode)||"EP",totalDurationSec:p,clipLengthSec:x,aspectRatio:"9:16",fps:24,nodesCount:12},"1_StyleBibleKeyframeForge":{class_type:u.enableComfyLineartPass!==!1?"ControlNetAnimeLineartIPAdapter":"LoadImage",inputs:{primary_anchor:"SB_01_first_frame_9x16.png",controlnet_model:"controlnet-anime-lineart-v2",ip_adapter_model:"ip-adapter-plus-face-anime",style_strength:.88,safe_zone_bottom20_darken:!0}},"2_OmniRefCharacterLock":{class_type:"MiniMaxH3OmniRefLoader",inputs:{max_images:9,max_audio_clips:3,character_turnaround:"guardian_cat_dna_turnaround.png",location_ref:"cozy_twilight_room_ref.png",style_ref:"shinkai_ufotable_ghibli_4pillar.png"}},"3_SmartBeatRouter":{class_type:"AniDirectorSmartBeatRouter",inputs:{hero_emotional_engine:"minimax-h3-33.1b-omni",camera_sweep_engine:"ltx-2.5-22b-av",sakuga_combat_engine:"wan2.2-moe-anisora-v3.2-lightx2v-v2",duration_sec:x,fps:24,prompt:w,keyframe:["1_StyleBibleKeyframeForge",0],omni_refs:["2_OmniRefCharacterLock",0]}},"4_LineartV2VStylizer":{class_type:u.enableComfyLineartPass!==!1?"ComfyV2VLineartPolishNode":"BypassNode",inputs:{denoise:.24,controlnet_lineart_weight:.72,lora_stack:"shinkai_lighting_0.45+ufotable_vfx_0.35",source_video:["3_SmartBeatRouter",0]}},"5_LTX2RetakeGate":{class_type:u.enableAutoQcRetake!==!1?"LTX2RetakeSegmentNode":"BypassNode",inputs:{auto_trigger_on_qc_fail:!0,window_start_sec:15,window_end_sec:20,revision_prompt:"Override from Step 5 ClipPreviewEditor or Auto QC Gate",source_video:["4_LineartV2VStylizer",0]}},"6_DualAnchorRifeColorMaster":{class_type:"DualAnchorRifeLABColorMaster",inputs:{auto_chain_enabled:u.enableAutoChaining!==!1,anchor_weight_sb01:.35,anchor_weight_prev_last_frame:.65,overlap_crossfade_frames:4,rife_model:u.enableRife24fpsLock!==!1?"rife-4.25-lite":"bypass",target_fps:24,lab_histogram_match:!0,shinkai_halation_bloom:.18,source_video:["5_LTX2RetakeGate",0]}},"7_AudioFoley":{class_type:u.enableFoleyAudio!==!1?"HunyuanVideoFoleyNode":"BypassNode",inputs:{model:"hunyuanvideo-foley-v1",sample_rate:44100,strategic_silence_start_sec:u.enableStrategicSilence!==!1?2:-1,strategic_silence_dur_sec:u.enableStrategicSilence!==!1?1.4:0,ducking_db:-48,video_ref:["6_DualAnchorRifeColorMaster",0]}},"8_UpscaleAndMaster":{class_type:u.enableRealEsrgan1080p!==!1?"RealESRGANAnimeVideoV3":"BypassNode",inputs:{target_width:1080,target_height:1908,fps:24,video_codec:"h264_high",video_bitrate_mbps:11.4,audio_codec:"aac_stereo_44100hz",tile:0,half_precision:!0,source_video:["6_DualAnchorRifeColorMaster",0]}},"9_MusicBgm":{class_type:u.enableAceStepBgm!==!1?"ACEStep15OrchestralNode":"BypassNode",inputs:{model:"ace-step-1.5-xl",prompt:(i==null?void 0:i.musicPlan)||"Evan Call style emotional orchestral anime score with solo piano ending",duration_sec:p,target_lufs:-14,beat_sync_to_shots:!0}},"10_Audio4ActMasterBus":{class_type:"FourStemDynamicAudioMasterBus",inputs:{stems:["native_bed","hunyuan_foley","ace_step_15_bgm","ambient_purr"],act1_lufs:-22,silence_dip_window:"2.0-3.4s",silence_dip_db:-48,climax_boost_db:18,dynamic_range_target_db:34,foley:["7_AudioFoley",0],bgm:["9_MusicBgm",0]}},"11_SafeZonePoetryScrim":{class_type:"Bottom20GradientPoetryScrim",inputs:{region_bottom_pct:20,max_luma_target:96,softness:.65,video:["8_UpscaleAndMaster",0],audio:["10_Audio4ActMasterBus",0]}},"12_AutoQCGate":{class_type:u.enableAutoQcRetake!==!1?"PyAVCinemaQCGateNode":"BypassNode",inputs:{require_width:1080,require_height:1908,require_fps:24,max_bottom20_luma:110,max_seam_delta_e:6,min_audio_dynamic_range_db:28,max_early_dip_rms:.012,source_master:["11_SafeZonePoetryScrim",0]}}};return JSON.stringify(g,null,2)}const j={"6_AudioFoley":{class_type:u.enableFoleyAudio!==!1?"HunyuanVideoFoleyNode":"BypassNode",inputs:{model:"hunyuanvideo-foley-v1",sample_rate:44100,strategic_silence_start_sec:u.enableStrategicSilence!==!1?2:-1,strategic_silence_dur_sec:u.enableStrategicSilence!==!1?1.4:0,ducking_db:-48}},"7_MusicBgm":{class_type:u.enableAceStepBgm!==!1?"ACEStep15OrchestralNode":"BypassNode",inputs:{model:"ace-step-1.5-xl",prompt:(i==null?void 0:i.musicPlan)||"Evan Call style emotional orchestral anime score with solo piano ending",duration_sec:p,target_lufs:-14}},"8_UpscaleAndMaster":{class_type:u.enableRealEsrgan1080p!==!1?"RealESRGANAnimeVideoV3":"BypassNode",inputs:{target_width:1080,target_height:1908,fps:24,video_codec:"h264_high",video_bitrate_mbps:11,audio_codec:"aac_stereo_44100hz",tile:0,half_precision:!0}}};let v;return c==="minimax_h3"?v={_meta:{generator:"AniDirector OS v3 — Living Nexus (MiniMax H3 Omni)",engine:"minimax_h3",episode:(i==null?void 0:i.code)||(o==null?void 0:o.episodeCode)||"EP",totalDurationSec:p,clipLengthSec:x,aspectRatio:"9:16",fps:24,referenceMode:"omni_ref_9img_3audio"},"1_OmniRefLoader":{class_type:"MiniMaxH3OmniRefLoader",inputs:{max_images:9,max_audio_clips:3,primary_anchor:"SB_01_first_frame_9x16.png",character_sheet:"guardian_cat_dna_turnaround.png",style_ref:"shinkai_ghibli_4pillar_ref.png"}},"2_PromptEncoder":{class_type:"Qwen3VLTextEncode",inputs:{text:w}},"3_VideoEngine":{class_type:"MiniMaxH3FL2VASampler",inputs:{model:"minimax-h3-33.1b-omni",duration_sec:x,native_short_side:768,aspect_ratio:"9:16",fps:24,audio_sample_rate:32e3,seed:42026,omni_refs:["1_OmniRefLoader",0],prompt:["2_PromptEncoder",0]}},"4_ContinuityChain":{class_type:"DualAnchorLABColorMatcher",inputs:{enabled:u.enableAutoChaining!==!1,overlap_crossfade_frames:4,anchor_weight_sb01:.35,anchor_weight_prev_last_frame:.65}},...j}:c==="wan_2_2_anisora"?v={_meta:{generator:"AniDirector OS v3 — Living Nexus (Wan 2.2 MoE + AniSora v3.2 + Lightx2v V2)",engine:"wan_2_2_anisora",episode:(i==null?void 0:i.code)||(o==null?void 0:o.episodeCode)||"EP",totalDurationSec:p,clipLengthSec:x,aspectRatio:"9:16",fps:24,acceleration:"lightx2v_v2_4x_distill"},"1_LoadFirstFrame":{class_type:"VACEFirstFrameLock",inputs:{image:"SB_01_first_frame_9x16.png",strength:.92}},"2_PromptEncoder":{class_type:"UMT5XXLTextEncode",inputs:{text:w}},"3_Lightx2vLoRA":{class_type:"Lightx2vV2DistillLoRA",inputs:{lora_name:"wan22_lightx2v_v2_distill.safetensors",strength:1}},"4_HighNoiseKSampler":{class_type:"Wan22HighNoiseKSampler",inputs:{model:"wan2.2-moe-27b-high-noise",steps:12,start_at_step:0,end_at_step:6,cfg:2.2,sampler_name:"lcm",scheduler:"simple",duration_sec:x,fps:24,first_frame:["1_LoadFirstFrame",0],lora:["3_Lightx2vLoRA",0],prompt:["2_PromptEncoder",0]}},"5_LowNoiseKSampler":{class_type:"Wan22LowNoiseKSampler",inputs:{model:"wan2.2-moe-27b-low-noise",adapter:"AniSoraV32MotionAdapter",steps:12,start_at_step:6,end_at_step:12,cfg:2,sampler_name:"lcm",scheduler:"simple",latent_in:["4_HighNoiseKSampler",0]}},...j}:v={_meta:{generator:"AniDirector OS v3 — Living Nexus (LTX-2.5 20s + Surgical Retake)",engine:"ltx_2_5",episode:(i==null?void 0:i.code)||(o==null?void 0:o.episodeCode)||"EP",totalDurationSec:p,clipLengthSec:x,aspectRatio:"9:16",fps:24,supportsRetake:!0},"1_LoadFirstFrame":{class_type:"LoadImage",inputs:{image:"SB_01_first_frame_9x16.png"}},"2_PromptEncoder":{class_type:"CLIPTextEncode",inputs:{text:w}},"3_VideoEngine":{class_type:"LTX25MultiShotSampler",inputs:{model:"ltx-2.5-22b-av",duration_sec:x,aspect_ratio:"9:16",fps:24,native_audio:!0,seed:42026,first_frame:["1_LoadFirstFrame",0],prompt:["2_PromptEncoder",0]}},"4_RetakeNode":{class_type:"LTX2RetakeSegmentNode",inputs:{enabled:!1,window_start_sec:15,window_end_sec:20,revision_prompt:"Override from Step 5 ClipPreviewEditor revision box",source_video:["3_VideoEngine",0]}},"5_ContinuityChain":{class_type:"DualAnchorLABColorMatcher",inputs:{enabled:u.enableAutoChaining!==!1,overlap_crossfade_frames:4,anchor_weight_sb01:.35,anchor_weight_prev_last_frame:.65}},...j},JSON.stringify(v,null,2)}function hu(i,o,u="application/json"){const c=new Blob([o],{type:u}),p=URL.createObjectURL(c),m=document.createElement("a");m.href=p,m.download=i,document.body.appendChild(m),m.click(),m.remove(),window.setTimeout(()=>URL.revokeObjectURL(p),1500)}const P0="anidirector_sound_enabled";let oo=null;function V0(){if(typeof window>"u")return null;if(oo)return oo;const i=window.AudioContext||window.webkitAudioContext;if(!i)return null;try{return oo=new i,oo}catch{return null}}function H0(){try{if(window.localStorage.getItem(P0)==="0")return!1}catch{}return!0}function Hb(i){try{window.localStorage.setItem(P0,i?"1":"0")}catch{}}function gu(){const i=V0();i&&i.state==="suspended"&&i.resume().catch(()=>{})}function et(i,o){const u=i.currentTime+(o.startOffset||0),c=i.createOscillator(),p=i.createGain();c.type=o.type||"sine",c.frequency.setValueAtTime(o.freq,u),o.endFreq&&o.endFreq!==o.freq&&c.frequency.exponentialRampToValueAtTime(Math.max(20,o.endFreq),u+o.duration);const m=o.attack??.015;p.gain.setValueAtTime(1e-4,u),p.gain.linearRampToValueAtTime(o.gainPeak,u+m),p.gain.exponentialRampToValueAtTime(1e-4,u+o.duration),c.connect(p),p.connect(i.destination),c.start(u),c.stop(u+o.duration+.02)}function Ru(i,o){const u=i.sampleRate,c=Math.max(1,Math.floor(u*o.duration)),p=i.createBuffer(1,c,u),m=p.getChannelData(0);let x=0;for(let h=0;h<c;h++){const A=Math.random()*2-1;x=(x+.08*A)/1.08,m[h]=x*2.2}const w=i.createBufferSource();w.buffer=p;const j=i.createBiquadFilter();j.type="bandpass",j.Q.setValueAtTime(o.q??2.2,i.currentTime);const v=i.currentTime+(o.startOffset||0);j.frequency.setValueAtTime(Math.max(80,o.startFreq),v),j.frequency.exponentialRampToValueAtTime(Math.max(80,o.endFreq),v+o.duration);const g=i.createGain();g.gain.setValueAtTime(1e-4,v),g.gain.linearRampToValueAtTime(o.gainPeak,v+o.duration*.25),g.gain.exponentialRampToValueAtTime(1e-4,v+o.duration),w.connect(j),j.connect(g),g.connect(i.destination),w.start(v),w.stop(v+o.duration+.02)}function fl(){if(!H0())return null;const i=V0();return i?(i.state==="suspended"&&i.resume().catch(()=>{}),i):null}function qb(){const i=fl();if(i)try{[523.25,659.25,783.99,987.77,1174.66].forEach((u,c)=>{const p=c*.068;et(i,{freq:u,type:"sine",startOffset:p,duration:.42-c*.025,gainPeak:.068-c*.006,attack:.012}),et(i,{freq:u*2,type:"triangle",startOffset:p+.01,duration:.24,gainPeak:.016,attack:.01})}),Ru(i,{duration:.52,startFreq:420,endFreq:2400,q:1.8,gainPeak:.032})}catch{}}function $b(i,o){const u=fl();if(u)try{if(o===0){et(u,{freq:523.25,endFreq:392,type:"sine",duration:.28,gainPeak:.045}),et(u,{freq:261.63,type:"triangle",startOffset:.04,duration:.34,gainPeak:.03});return}if(o<i){et(u,{freq:587.33,type:"sine",duration:.14,gainPeak:.042}),et(u,{freq:440,type:"sine",startOffset:.055,duration:.18,gainPeak:.034});return}switch(o){case 1:et(u,{freq:523.25,type:"sine",duration:.26,gainPeak:.055}),et(u,{freq:659.25,type:"triangle",startOffset:.05,duration:.22,gainPeak:.025});break;case 2:et(u,{freq:587.33,type:"sine",duration:.26,gainPeak:.055}),et(u,{freq:880,type:"triangle",startOffset:.05,duration:.22,gainPeak:.024});break;case 3:et(u,{freq:659.25,type:"sine",duration:.25,gainPeak:.055}),et(u,{freq:987.77,type:"sine",startOffset:.045,duration:.22,gainPeak:.03});break;case 4:et(u,{freq:196,endFreq:392,type:"triangle",duration:.34,gainPeak:.045}),et(u,{freq:783.99,type:"sine",startOffset:.08,duration:.28,gainPeak:.055});break;case 5:et(u,{freq:880,type:"sine",duration:.38,gainPeak:.05}),et(u,{freq:1318.5,type:"triangle",startOffset:.02,duration:.26,gainPeak:.022});break;case 6:et(u,{freq:493.88,endFreq:987.77,type:"sine",duration:.32,gainPeak:.048}),et(u,{freq:987.77,type:"triangle",startOffset:.09,duration:.28,gainPeak:.026});break;case 7:default:[1046.5,1318.51,1567.98].forEach((c,p)=>{et(u,{freq:c,type:p===0?"sine":"triangle",startOffset:p*.055,duration:.62,gainPeak:.046-p*.008,attack:.016})}),et(u,{freq:523.25,type:"sine",startOffset:.02,duration:.68,gainPeak:.04});break}Ru(u,{duration:.22,startFreq:500+o*110,endFreq:1600+o*180,q:2.6,gainPeak:.022})}catch{}}function Fs(){const i=fl();if(i)try{et(i,{freq:1240,endFreq:920,type:"sine",duration:.038,gainPeak:.028,attack:.004})}catch{}}function Ou(){const i=fl();if(i)try{et(i,{freq:587.33,type:"sine",duration:.22,gainPeak:.052}),et(i,{freq:880,type:"sine",startOffset:.075,duration:.36,gainPeak:.058}),et(i,{freq:1174.66,type:"triangle",startOffset:.14,duration:.32,gainPeak:.022})}catch{}}function Fr(){const i=fl();if(i)try{et(i,{freq:220,type:"triangle",duration:.12,gainPeak:.048,attack:.008}),et(i,{freq:185,type:"triangle",startOffset:.11,duration:.16,gainPeak:.042,attack:.008})}catch{}}function q0(i){const o=fl();if(o)try{const u=Math.max(0,Math.min(1,i)),c=220+u*680;et(o,{freq:c,endFreq:c*1.12,type:"triangle",duration:.09,gainPeak:.018+u*.025,attack:.008})}catch{}}function Yb(){const i=fl();if(i)try{et(i,{freq:110,endFreq:440,type:"sawtooth",duration:.28,gainPeak:.032,attack:.01}),[523.25,783.99,1046.5,1318.51].forEach((o,u)=>{et(i,{freq:o,type:"sine",startOffset:.04+u*.035,duration:.45,gainPeak:.048-u*.006,attack:.012})}),Ru(i,{duration:.42,startFreq:320,endFreq:3200,q:1.5,gainPeak:.04})}catch{}}function $0(){const i=fl();if(i)try{[880,1174.66,1396.91,1760].forEach((o,u)=>{et(i,{freq:o,type:"sine",startOffset:u*.045,duration:.28,gainPeak:.04-u*.005,attack:.008})})}catch{}}function xu(){const i=fl();if(i)try{et(i,{freq:392,type:"triangle",duration:.14,gainPeak:.05}),et(i,{freq:587.33,type:"sine",startOffset:.08,duration:.22,gainPeak:.05}),et(i,{freq:1174.66,type:"sine",startOffset:.16,duration:.38,gainPeak:.048})}catch{}}function Xb(i=0){const o=fl();if(o)try{et(o,{freq:660+i*95,type:"sine",duration:.055,gainPeak:.032,attack:.005})}catch{}}const Y0="Modern Japanese theatrical 2D anime film masterpiece using the locked 4-pillar visual formula—Makoto Shinkai / CoMix Wave crisp fine dark ink linework with delicate fur-tuft detail, backlit white whiskers, glassy reflective eyes, intense dual rim-lighting, rich deep shadows, glossy wet/icy specular reflections, and cinematic depth-of-field bokeh, blended with Studio Ghibli cozy lived-in warmth, Frieren refined celestial magic, and ufotable-grade grand wide-scale environmental VFX and dynamic 3D camera cinematography, vertical 9:16 composition, zero dialogue, no subtitles, no on-screen text.";function Kb(i,o,u){var ae,fe;const c=o.toLowerCase(),p=[],m=i.sequenceRole==="teaser"?i.aspectRatio==="9:16":i.aspectRatio==="adaptive"||i.aspectRatio==="9:16";p.push({id:"ratio",label:"สัดส่วนแนวตั้ง 9:16 / Adaptive",status:m?"pass":"fail",detail:i.sequenceRole==="teaser"?i.aspectRatio==="9:16"?"Teaser ล็อก 9:16 ถูกต้อง":"Teaser ต้องตั้งเป็น 9:16":m?`ตั้งค่า ${i.aspectRatio} เหมาะกับ First Frame 9:16`:`ปัจจุบันเป็น ${i.aspectRatio} ควรเปลี่ยนเป็น adaptive หรือ 9:16`});let x="pass",w="";i.sequenceRole==="teaser"?i.lastFrameUrl?(x="fail",w="ห้ามล็อก Last Frame ใน Teaser (ให้ใช้เฉพาะ First Frame หรือ T2V)"):i.firstFrameUrl?w="First Frame ล็อก SB_01 พร้อมรัน Cloud GPU (I2V Trailer)":w="Text-to-Video ล้วน ไม่มีภาพอ้างอิง (ถูกต้อง)":i.lastFrameUrl?(x="fail",w="ห้ามล็อก Last Frame บน Kling 4.5 Preview (ลบ Last Frame ออก)"):i.firstFrameUrl?w="First Frame ONLY (ไม่ล็อก Last Frame) — ถูกต้องตามกฎเหล็ก":(x="warn",w=i.sequenceRole==="full_part1"?"ยังไม่ได้อัปโหลด SB_01 เป็น First Frame (ใช้ได้ในโหมดทดสอบ แต่ต้องใส่ก่อนยิงจริง)":"ยังไม่ได้อัปโหลดเฟรมสุดท้ายของ Part 1 เป็น First Frame"),p.push({id:"frames",label:i.sequenceRole==="teaser"?"Teaser: First Frame / T2V (ห้ามล็อก Last Frame)":"First Frame ONLY (ห้ามล็อก Last Frame)",status:x,detail:w});const j=i.dialogues.length>0,v=c.includes("zero dialogue")&&c.includes("no subtitles")&&c.includes("no on-screen text");p.push({id:"silent",label:"ไร้บทพูด & ไม่มีข้อความ 100%",status:!j&&v?"pass":"fail",detail:j?`พบบทพูด ${i.dialogues.length} บรรทัด — Guardian Cats ต้องไร้บทพูด 100%`:v?"Pure Visual Storytelling ครบถ้วน":"ขาดคำสั่ง zero dialogue / no subtitles / no on-screen text"});const g=c.replace(/no armor/g,"").replace(/no cartoon clothes/g,"").replace(/no clothes/g,"").replace(/no santa hat/g,"").replace(/no hat/g,"").replace(/no bipedal human stance/g,"").replace(/never obscuring[^.\n]*/g,""),h=/\b(wearing armor|santa hat|wears a hat|wearing clothes|shirt|costume|stands on two legs|bipedal warrior)\b/.exec(g);p.push({id:"realism",label:"100% Natural Cat Realism",status:h?"fail":"pass",detail:h?`พบคำเสี่ยงทำลายสรีระแมวจริง: "${h[0]}"`:"ไม่พบคำสั่งใส่ชุด/เกราะ/หมวกหรือยืนสองขาแบบมนุษย์"});const A=!!((ae=u==null?void 0:u.signatureAura)!=null&&ae.trim()&&((fe=u==null?void 0:u.microGimmick)!=null&&fe.trim()));p.push({id:"aura",label:"1 Signature Aura + 1 Micro-Gimmick",status:A?"pass":"warn",detail:A?"Aura & Micro-Gimmick ระบุครบแล้ว":"แนะนำระบุ Signature Aura และ Micro-Gimmick ให้ครบใน Episode Registry"});const K=i.shots.length>0&&i.shots.every(le=>{var ue;return!!((ue=le.audioCue)!=null&&ue.trim())}),q=i.sequenceRole==="full_part1"?c.includes("silence")&&c.includes("0:02"):i.sequenceRole==="full_part2"?c.includes("bottom fifth")&&c.includes("purr"):!0;p.push({id:"audio",label:"แท็ก Audio: ทุกช่วง + เงียบ 0:02 / พื้นที่ 1/5 ท้ายคลิป",status:K&&q?"pass":"warn",detail:K&&q?"ครบทุก Timecode Block และจังหวะเสียงเฉพาะ":K?i.sequenceRole==="full_part1"?"แนะนำระบุ Strategic Silence ช่วง 0:02":"แนะนำระบุพื้นที่เงา 1/5 ด้านล่าง + เสียง happy cat purring ในช่วง 0:40–0:45":"ยังมีบางช็อตที่ไม่ได้ระบุช่อง Audio:"});const Z=i.shots.reduce((le,ue)=>Math.max(le,ue.endSec),0);p.push({id:"timecode",label:"Timecode ตรงกับความยาว Kling เป๊ะ",status:Z===i.durationSec?"pass":"warn",detail:Z===i.durationSec?`จบที่ ${Z}s ตรงกับตั้งค่า ${i.durationSec}s`:`ช็อตสุดท้ายจบที่ ${Z}s แต่ตั้งค่าความยาวไว้ ${i.durationSec}s`});const $=/(entire|city|skyline|horizon|valley|rooftop|clouds|wide-scale|มหานคร|ทั้งเมือง|สุดขอบฟ้า)/.test(c);p.push({id:"vfx",label:"Wide-Scale Environmental VFX (ระดับเมือง/ฟ้า)",status:$?"pass":"warn",detail:$?"ระบุสเกลเอฟเฟกต์วงกว้างชัดเจน":"ควรเพิ่มคำบรรยายแรงกระแทกที่สะเทือนทั้งห้อง/เมือง/ท้องฟ้า"});const R=/\b(shatter(?:s|ed|ing)?|disintegrat(?:e|es|ed|ing)|destroy(?:s|ed|ing)?)\b/i,I=[...i.shots].sort((le,ue)=>le.order-ue.order);let W=I;if(i.sequenceRole!=="full_part1"&&I.length>0){let le=I.findIndex(ue=>/(climax|finisher|supernova|ultimate|ไคลแมกซ์)/i.test(`${ue.camera} ${ue.action}`));if(le===-1){const ue=I[I.length-1],Re=/(morning|dawn|sunrise|payoff|epilogue|เช้า)/i.test(`${ue.camera} ${ue.action}`);le=I.length>=3&&Re?I.length-2:I.length-1}W=I.slice(0,Math.max(0,le))}let X=null;for(const le of W){const ue=`${le.camera||""} ${le.action||""}`,Re=R.exec(ue);if(Re){X={order:le.order,word:Re[0]};break}}return p.push({id:"mid_boss_survival",label:"กฎข้อที่ 9: ห้ามบอสสลายกลางเรื่อง (shatter / disintegrate / destroy)",status:X?"fail":"pass",detail:X?`พบคำต้องห้าม "${X.word}" ใน Shot #${X.order} (ช็อตกลางเรื่อง) — ห้ามใช้ shatter/disintegrate/destroy ก่อนถึงฉากไคลแมกซ์ กันบอสสลายซ้ำ!`:"ไม่พบคำ shatter / disintegrate / destroy ในช็อตกลางเรื่อง (บอสไม่สลายซ้ำ ✓)"}),p}const Jb=new Set(["บ้าน","คืน","ฤดู","แมว","ของ","และ","ที่","ใน","กับ","แบบ","ออร่า","พลัง","แสง","สี","รอบ","ขน","ไม่","รู้","เรื่อง","ตื่น","มา"]);function f0(i){const o=i.toLowerCase().replace(/[^\u0E00-\u0E7Fa-z0-9\s]/g," ").split(/\s+/).filter(u=>u.length>=3&&!Jb.has(u));return Array.from(new Set(o))}function Zb(i,o){const u=o.filter(m=>m.id!==i.id),c=[{key:"settingAndWeather",label:"1. สถานที่ / ฤดูกาล / อากาศ"},{key:"humanAndTrauma",label:"2. เจ้าของและปมทางใจ"},{key:"catBreedAndPersonality",label:"3. สายพันธุ์และบุคลิกแมว"},{key:"signatureAura",label:"4. ระบบพลัง / ออร่า"},{key:"threatAndSymbolism",label:"5. ปีศาจ / ภัยคุกคาม"},{key:"combatStyle",label:"6. สไตล์การต่อสู้"},{key:"endingResolution",label:"7. วิธีคลี่คลายฉากจบ"},{key:"epilogueFont",label:"ฟอนต์บทกวีปิดท้าย (ห้ามซ้ำ)"}],p=[];for(const m of c){const x=String(i[m.key]||"").trim();if(!x)continue;if(m.key==="epilogueFont"){for(const j of u)j.epilogueFont&&j.epilogueFont.toLowerCase()===x.toLowerCase()&&p.push({dimension:m.label,existingCode:j.code,overlap:j.epilogueFont});continue}const w=f0(x);if(w.length!==0)for(const j of u){const v=new Set(f0(String(j[m.key]||""))),g=w.filter(h=>v.has(h));g.length>=2&&p.push({dimension:m.label,existingCode:j.code,overlap:g.slice(0,4).join(", ")})}}return p}function Qb(i,o=38,u){const c=i.code.toLowerCase().replace(/[^a-z0-9]+/g,"_"),p=Math.max(8,Math.min(15,Math.round((u==null?void 0:u.endCardDurationSec)??i.endCardDurationSec??10))),m=Math.max(10,Math.round((u==null?void 0:u.mainDurationSec)??i.targetDurationSec??90)),x=Math.max(.5,Number((m-.6).toFixed(2))),w=(u==null?void 0:u.endCardBgName)||(i.endCardBgFileId?`${i.endCardBgFileId}.jpg`:`${c}_endcard_bg.jpg`),j=(u==null?void 0:u.endingMusicName)||i.endingMusicFilename||`${c}_ending_music.mp3`;return{extractLastFrame:`# 1. ดึงเฟรมสุดท้ายจริงของ Part 1 เพื่อใช้เป็น First Frame ของ Part 2 (Auto-Chain First Frame ONLY)
ffmpeg -sseof -0.1 -i ${c}_part1_480p.mp4 -frames:v 1 -q:v 2 ${c}_part1_last_frame.jpg`,stitchAndCrossfade:`# 2. ต่อคลิป Part 1 + Part 2 (ตัดเฟรมซ้ำ ~0.04s + Audio Crossfade + Loudnorm ให้เสียงเท่ากันทุกช่วง)
ffmpeg -i ${c}_part1_1080p.mp4 -i ${c}_part2_1080p.mp4 -filter_complex \\
"[0:v]trim=0:44.96,setpts=PTS-STARTPTS[v0]; \\
 [1:v]setpts=PTS-STARTPTS[v1]; \\
 [v0][v1]concat=n=2:v=1:a=0[vout]; \\
 [0:a]atrim=0:45.00,asetpts=PTS-STARTPTS,loudnorm=I=-14:TP=-1.5:LRA=11[a0]; \\
 [1:a]asetpts=PTS-STARTPTS,loudnorm=I=-14:TP=-1.5:LRA=11[a1]; \\
 [a0][a1]acrossfade=d=0.6:c1=tri:c2=tri[aout]" \\
-map "[vout]" -map "[aout]" -c:v libx264 -crf 18 -preset slow -c:a aac -b:a 192k ${c}_master_90s.mp4`,dedicatedEndCardAndAudioMix:`# 3. โหมด Dedicated End Card (${p}s แยกต่างหาก) + acrossfade + loudnorm + เพลงปิดท้าย
ffmpeg -i ${c}_main_1080p.mp4 -loop 1 -t ${p} -i ${w} -i ${j} \\
-filter_complex \\
"[1:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,zoompan=z='min(1.06,1.0+0.00025*on)':d=${p*24}:s=1080x1920:fps=24,fade=t=in:st=0:d=0.6,fade=t=out:st=${Math.max(1,p-1)}:d=1.0,format=yuv420p[vc]; \\
 [0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=24,format=yuv420p[vm]; \\
 [vm][vc]xfade=transition=fade:duration=0.6:offset=${x}[vout]; \\
 [0:a]loudnorm=I=-14:TP=-1.5:LRA=11[am]; \\
 [2:a]atrim=0:${p+1.2},afade=t=out:st=${Math.max(1,p-1.2)}:d=2.2,loudnorm=I=-14:TP=-1.5:LRA=11[ac]; \\
 [am][ac]acrossfade=d=1.2:c1=tri:c2=tri[aout]" \\
-map "[vout]" -map "[aout]" -c:v libx264 -crf 18 -preset slow -c:a aac -ar 48000 -b:a 192k ${c}_full_with_endcard_${p}s.mp4`,shortCreditExtend:`# 4. ทางเลือกกรณีเครดิต Part 2 ไม่เต็ม 45s (เช่น ได้ ${o}s):
# ดึงเฟรมสุดท้ายของ Part 2 แล้วทำ Slow Pullback 5.5s สำหรับวางบทกวีปิดท้าย
ffmpeg -sseof -0.1 -i ${c}_part2.mp4 -frames:v 1 -q:v 2 ${c}_end_hold.jpg
ffmpeg -loop 1 -i ${c}_end_hold.jpg -t 5.5 -vf "zoompan=z='min(1.06,1.06-0.0005*on)':d=165:s=1080x1920:fps=30,format=yuv420p" \\
-c:v libx264 -crf 18 ${c}_outro_5s5.mp4`,autoStopGpuSnippet:`# 5. Auto-Stop Cloud GPU หลังอัปโหลดไฟล์ลง Google Drive เสร็จ (ประหยัดค่าเช่า GPU)
curl -X POST "https://api.runpod.io/graphql" \\
  -H "Authorization: Bearer $RUNPOD_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"query":"mutation { podStop(input: { podId: \\"$RUNPOD_POD_ID\\" }) { id desiredStatus } }"}'`,colabChecklist:["รับแพ็กเกจงานอัตโนมัติจาก Gemini Neon (AniDirector_Neon_Bridge)","ส่งไฟล์ที่อนุมัติแล้วขึ้น Google Drive: Upscale480p to 1080p/480p/ และรัน Real-ESRGAN (1080p)","รวมคลิป + Dedicated End Card (8–15s) ด้วย FFmpeg acrossfade + loudnorm (-14 LUFS)","Auto-Stop Cloud GPU ทันทีหลังอัปโหลดไฟล์ 1080p เสร็จ & ซิงก์ File ID กลับลง antigravity_to_neon.json"]}}const X0="1AB2XHaBawzFakeVhjIpskLkWfH7EmuRU",bu="1z4BL7e9702VzFFGNphTNsUOieaMV15b8",Wb="https://drive.google.com/drive/folders/1z4BL7e9702VzFFGNphTNsUOieaMV15b8",yu=`/**
 * AniDirector OS Studio v4.3.0 — Google Drive Bridge & Output Vault (Apps Script Web App)
 * บัญชี: pirapongart042@gmail.com
 * 1) เปิด https://script.google.com แล้ววางโค้ดนี้แทนของเดิมทั้งหมด
 * 2) กด Deploy > Manage deployments > Edit > Version: New version > Deploy (Execute as: Me, Anyone)
 * 3) คัดลอก URL (/exec) มาวางในแอปแท็บ 1 หรือกล่อง "คลังคลิปใน Google Drive" แท็บ 3
 */
const BRIDGE_FOLDER_ID = '${X0}';
const OUTPUTS_FOLDER_ID = '${bu}';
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
`;function dl(i){const o=String(i||"").trim();return o?`https://drive.google.com/thumbnail?id=${encodeURIComponent(o)}&sz=w1080`:""}function e1(i){const u=String(i||"").trim().match(/(\d{1,2}):(\d{2})\s*[-–—]\s*(\d{1,2}):(\d{2})/);if(!u)return null;const c=Number(u[1])*60+Number(u[2]),p=Number(u[3])*60+Number(u[4]);return!Number.isFinite(c)||!Number.isFinite(p)?null:{startSec:c,endSec:Math.max(c+1,p)}}function t1(i){const o={},u=String(i||""),c=/\[(\d{1,2}:\d{2}\s*[-–—]\s*\d{1,2}:\d{2})\]\s*([^\n[]+(?:\n(?!\[|Audio:)[^\n]*)*)/g;let p;for(;(p=c.exec(u))!==null;){const m=p[1].replace(/\s+/g,"").replace(/[–—]/g,"-");o[m]=p[2].trim()}return o}function a1(i){const o={},c=String(i||"").match(/Audio:\s*([^\n]+)/i);if(!c)return o;const p=c[1].split(/->|→/);for(const m of p){const x=m.match(/(\d{1,2}:\d{2}\s*[-–—]\s*\d{1,2}:\d{2})/);if(x){const w=x[1].replace(/\s+/g,"").replace(/[–—]/g,"-");o[w]=m.replace(/\(?\d{1,2}:\d{2}\s*[-–—]\s*\d{1,2}:\d{2}\)?/g,"").trim()}}return o}function l1(i,o,u,c={}){var ee,ce,se,je;const p=new Date().toISOString(),m=i.episode&&typeof i.episode=="object"?i.episode:i,x=String(m.id||m.code||c.fileName||`job_${Date.now()}`).trim().replace(/[^a-zA-Z0-9_-]/g,"_"),w=String(i.jobType||m.jobType||""),j=Math.max(10,Math.min(300,Math.round(Number(m.durationSeconds||m.targetDurationSec||i.durationSeconds||15)))),v=String(i.masterPrompt15s||i.masterPrompt||m.masterPrompt||"").trim(),g=w==="episode_trailer_15s"||/trailer/i.test(x)||j<=20;let h=String(m.code||"").trim();if(!h){const ie=x.match(/EP\.?_?(\d+)/i);ie&&g?h=`EP.${ie[1].padStart(2,"0")} • TEASER (${j}s)`:ie?h=`EP.${ie[1].padStart(2,"0")}`:h=x.slice(0,22)}const A=String(m.firstFrameFileId||"").trim(),K=String(m.firstFrameFilename||"").trim(),q=String(m.endCardBgFileId||i.endCardBgFileId||"").trim(),Z=String(m.endingMusicFileId||i.endingMusicFileId||"").trim(),$=String(m.endingMusicFilename||i.endingMusicFilename||"").trim(),R=A?dl(A):"",I=Array.isArray(m.storyboardFileIds||i.storyboardFileIds)?(m.storyboardFileIds||i.storyboardFileIds).map(ie=>String(ie||"").trim()).filter(Boolean):[],W=m.storyboardFileIds&&!Array.isArray(m.storyboardFileIds)?m.storyboardFileIds:{},X=I[1]?dl(I[1]):W.sb02?dl(String(W.sb02)):"",ae=I[2]?dl(I[2]):W.sb03?dl(String(W.sb03)):"",fe=I[3]?dl(I[3]):W.sb04?dl(String(W.sb04)):"",le=W.cover?dl(String(W.cover)):"",ue=q?dl(q):fe,Re=t1(v),Te=a1(v),Fe=Array.isArray(i.shots)?i.shots:Array.isArray(m.shots)?m.shots:[],Oe=Fe.map((ie,Ue)=>{const Ve=String(ie.time||"").replace(/\s+/g,"").replace(/[–—]/g,"-"),De=e1(String(ie.time||""))||{startSec:Math.round(Number(ie.startSec??Ue*Math.max(1,j/Math.max(1,Fe.length)))),endSec:Math.round(Number(ie.endSec??(Ue+1)*Math.max(1,j/Math.max(1,Fe.length))))},_=String(ie.beat||ie.camera||`Shot ${Ue+1}`);return{id:`shot_drv_${x}_${Ue+1}`,order:Ue+1,startSec:De.startSec,endSec:De.endSec,camera:_,action:String(ie.action||Re[Ve]||_),audioCue:String(ie.audioCue||Te[Ve]||"")}}),xe=`ep_drive_${x}`,Me={id:xe,projectId:o,code:h,titleEn:String(m.titleEn||"Imported Drive Episode"),titleTh:String(m.titleTh||m.titleEn||"ตอนนำเข้าจาก Google Drive"),statusLabel:String(i.status||m.statusLabel||"พร้อมตรวจอนุมัติ (จาก Neon)"),statusStage:"ready",settingAndWeather:String(m.settingAndWeather||""),humanAndTrauma:String(m.humanAndTrauma||""),catBreedAndPersonality:String(m.catBreedAndPersonality||""),signatureAura:String(m.signatureAura||""),microGimmick:String(m.microGimmick||""),threatAndSymbolism:String(m.threatAndSymbolism||""),combatStyle:String(m.combatStyle||""),endingResolution:String(m.endingResolution||""),toneNotes:String(m.toneNotes||"Bittersweet & Uplifting"),hooks:{beat1:((ee=Oe[0])==null?void 0:ee.camera)||"",beat2:((ce=Oe[1])==null?void 0:ce.camera)||"",beat3:((se=Oe[2])==null?void 0:se.camera)||"",beat4:((je=Oe[3])==null?void 0:je.camera)||""},musicPlan:String(m.musicPlan||""),epilogueVerseEn:String(m.epilogueVerseEn||i.epilogueVerseEn||""),epilogueFont:String(m.epilogueFont||""),epilogueColor:String(m.epilogueColor||"#FFE29A"),epilogueGlow:String(m.epilogueGlow||"#F59E0B"),epilogueAnimation:String(m.epilogueAnimation||"float-center"),isSpecial:!!m.isSpecial,specialGreeting:String(m.specialGreeting||""),storyboards:{sb01:R,sb02:X,sb03:ae,sb04:fe,cover:le},fbCaptionEn:String(m.fbCaptionEn||i.fbCaptionEn||""),fbCaptionTh:String(m.fbCaptionTh||i.fbCaptionTh||""),pinnedComment:`Follow Ordinary Days Studio for the next Guardian Cats tale.
กดติดตามเพจ Ordinary Days Studio เพื่อรอชมตอนต่อไปนะครับ`,hashtags:["#thaianimation","#catstory","#animation","#cats","#catlover","#emotionalstory","#shortfilm","#anime"],targetDurationSec:j,customDetails:[],clipRevisions:[],masterPrompt:v,driveSourceId:c.fileId||x,driveSourceKey:x,driveSourceFileName:c.fileName||"",driveFolderId:String(m.driveFolderId||""),productionDocId:String(m.productionDocId||""),firstFrameFileId:A,firstFrameFilename:K,driveModifiedTime:String(c.modifiedTime||i.updatedAt||p),syncedFromDrive:!0,jobType:w,endCardEnabled:m.endCardEnabled!==!1,endCardDurationSec:Math.max(8,Math.min(15,Math.round(Number(m.endCardDurationSec||i.endCardDurationSec||10)))),endCardBgFileId:q,endCardBgUrl:ue,endingMusicFileId:Z,endingMusicFilename:$,endingMusicUrl:"",storyboardFileIds:I,approvalState:{},createdAt:p,updatedAt:p},Le={id:`seq_drive_${x}`,projectId:o,episodeId:xe,episodeCode:h,sceneCode:g?`TEASER (${j}s)`:"DRIVE SYNC",sequenceRole:"custom",sequenceOrder:90,title:g?`${h} — Official Trailer (First Frame Locked)`:`${h} — ${Me.titleTh}`,status:R?"keyframes_ready":"scripted",styleProfileId:u,castIds:[],locationId:"",propIds:[],targetModel:"kling-4.5-preview",promptMode:"precision",durationSec:j,aspectRatio:"9:16",firstFrameUrl:R,lastFrameUrl:"",shots:Oe,audioStrategy:"native_first",dialogues:[],bgmCue:Me.musicPlan||"Evan Call style cinematic orchestral",sfxCues:[],compiledPrompt:v,createdAt:p,updatedAt:p};return{episode:Me,sequence:Le}}const s1="Photorealistic cinematic live-action short drama, vertical 9:16 composition, consistent actor identity and wardrobe across every shot, natural skin texture, 35mm anamorphic lens, motivated practical lighting, shallow depth of field, subtle film grain, 24fps cinematic motion, no subtitles, no on-screen text, no watermark.",No={guardian_cats_2d:{id:"guardian_cats_2d",label:"Guardian Cats • 2D Anime",short:"Guardian Cats",header:Y0,defaultNegative:"armor, clothes, costume, hat, bipedal human stance, text, subtitles, watermark, logo, extra limbs, deformed paws, 3D CGI plastic look, flat old Ghibli copy, blurry, low quality",canonRules:!0,nonRepetition:!0,hashtags:Vb,note:"เปิดกฎ Canon 9 ข้อ + สูตรภาพ 4 เสาหลัก + กันซ้ำ 7 มิติ"},ai_short_drama_real:{id:"ai_short_drama_real",label:"AI Short Drama • Realistic",short:"AI Drama",header:s1,defaultNegative:"cartoon, anime, illustration, plastic skin, face morphing, identity drift, extra fingers, text, subtitles, watermark, logo, blurry, low quality",canonRules:!1,nonRepetition:!1,hashtags:["#shortdrama","#aidrama","#ละครสั้น","#shortfilm","#drama","#cinematic","#reels","#thaidrama"],note:"ปลดล็อกกฎแมว/อนิเมะ แต่ยังใช้ช็อต, Chaining, Cloud GPU และ Colab Upscale เดิมได้ครบ"}};function ra(i){return typeof i=="string"?i.trim():i==null?"":String(i).trim()}function m0(i,o){const u=Number(i);return Number.isFinite(u)&&u>0?u:o}function K0(i){return`${i}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}function nu(i){const o=ra(i);return o?/^(data:|https?:|blob:|\.\/|\/)/i.test(o)?o:/^[A-Za-z0-9_-]{20,}$/.test(o)?dl(o):o:""}function p0(i){return Array.isArray(i)?i.map(o=>{if(typeof o=="string")return o.trim();if(o&&typeof o=="object"){const u=o,c=ra(u.time||u.at||u.timestamp),p=ra(u.hook||u.text||u.description||u.beat);return c?`${c} — ${p}`:p}return""}).filter(Boolean):typeof i=="string"&&i.trim()?[i.trim()]:[]}function ho(i){return i.shots.reduce((o,u)=>o+u.durationSec,0)}function J0(i,o){return i.shots.slice(0,o).reduce((u,c)=>u+c.durationSec,0)}function go(i,o="job.json"){if(!i||typeof i!="object")throw new Error("ไฟล์ไม่ใช่ JSON object");const u=i,c=u.episode&&typeof u.episode=="object"?u.episode:{},p=Array.isArray(u.shots)?u.shots:Array.isArray(c.shots)?c.shots:[],m=p.some(v=>v&&(v.prompt||v.description||v.text)),x=new Date().toISOString();if(m||u.prompt&&p.length===0){const v=p.length>0?p:[{prompt:u.prompt,duration:u.duration}],g=Math.max(2,Math.round(m0(u.duration,15)/Math.max(1,v.length))),h=v.map((Z,$)=>({id:ra(Z.id)||`shot_${$+1}`,order:$+1,prompt:ra(Z.prompt||Z.description||Z.text||Z.action),negativePrompt:ra(Z.negative_prompt||Z.negativePrompt),durationSec:Math.max(1,Math.min(20,Math.round(m0(Z.duration??Z.durationSec??Z.duration_sec,g)))),imageRef:nu(Z.image_ref||Z.imageRef||Z.first_frame||Z.firstFrame),lastFrameRef:nu(Z.last_frame_ref||Z.lastFrameRef||Z.last_frame||Z.lastFrame),audioCue:ra(Z.audio_cue||Z.audioCue||Z.audio),camera:ra(Z.camera||Z.beat||Z.title)||`Shot ${$+1}`})),A=h.reduce((Z,$)=>Z+$.durationSec,0),K=ra(u.mode||u.render_mode||u.jobType).toLowerCase(),q=K.includes("full")||K.includes("90")?"full_90s":K.includes("teaser")||K.includes("trailer")||A<=20?"teaser_15s":"full_90s";return{id:K0("job"),title:ra(u.title||c.titleEn||u.name)||o.replace(/\.json$/i,""),episodeCode:ra(u.episode_code||u.episodeCode||c.code||u.code)||"EP.??",mode:q,globalPrompt:ra(u.prompt||u.global_prompt||u.style_prompt),negativePrompt:ra(u.negative_prompt||u.negativePrompt),characterAnchorLock:ra(u.character_anchor_lock||u.characterAnchorLock||c.characterAnchorLock),characterAnchorImage:nu(u.character_anchor_image||u.characterAnchorImage||c.characterAnchorImage),retentionHooks:p0(u.retention_hooks||u.retentionHooks||u.hooks),shots:h,sourceName:o,importedAt:x,episodeMeta:Object.keys(c).length?c:void 0}}const{episode:w,sequence:j}=l1(u,"proj_guardian_cats","style_gc_4pillar",{fileName:o});if(!j.shots.length)throw new Error("ไม่พบ shots[] ในไฟล์ (ต้องมีอย่างน้อย 1 ช็อต)");return Mu(w,j,o,p0(u.retention_hooks||u.retentionHooks))}function Mu(i,o,u,c=[]){var w;const p=[...o.shots].sort((j,v)=>j.order-v.order),m=p.map((j,v)=>{var g;return{id:j.id||`shot_${v+1}`,order:v+1,prompt:j.action,negativePrompt:"",durationSec:Math.max(1,Math.round(j.endSec-j.startSec)||5),imageRef:v===0&&(o.firstFrameUrl||((g=i==null?void 0:i.storyboards)==null?void 0:g.sb01))||"",lastFrameRef:"",audioCue:j.audioCue||"",camera:j.camera}}),x=m.reduce((j,v)=>j+v.durationSec,0);return{id:K0("job"),title:o.title||(i==null?void 0:i.titleEn)||u,episodeCode:(i==null?void 0:i.code)||o.episodeCode,mode:x<=20?"teaser_15s":"full_90s",globalPrompt:"",negativePrompt:"",characterAnchorLock:(i==null?void 0:i.catBreedAndPersonality)||"",characterAnchorImage:((w=i==null?void 0:i.storyboards)==null?void 0:w.sb01)||"",retentionHooks:c.length?c:p.map(j=>`${j.startSec}s — ${j.camera}`),shots:m,sourceName:u,importedAt:new Date().toISOString(),episodeMeta:i}}function _0(i){const o=Math.floor(i/60),u=Math.round(i%60);return`${o}:${String(u).padStart(2,"0")}`}function Z0(i,o,u){var g;const c=No[u],p=i.shots[o],x=o===i.shots.length-1&&i.mode==="full_90s"&&!!p.lastFrameRef,w=J0(i,o),j=w+p.durationSec,v=[c.header];return(g=i.characterAnchorLock)!=null&&g.trim()&&v.push(`Character Anchor Lock (Multi-Part Identity): ${i.characterAnchorLock.trim()}`),i.globalPrompt&&v.push(i.globalPrompt),i.mode==="teaser_15s"?v.push("Mode: Text-to-Video vertical 9:16 teaser (no reference image locked, dynamic free-flowing camera)."):x?v.push("Continuity: First Frame = previous last frame (chaining) + Final-Shot Last Frame LOCKED to closing character anchor (Multi-Part Character Lock)."):o===0?v.push("Continuity: First Frame ONLY anchored to the opening keyframe. Do NOT lock the Last Frame."):v.push("Continuity: First Frame ONLY = actual last frame of the previous shot (auto last-frame chaining). Do NOT lock the Last Frame."),v.push(`[${_0(w)}-${_0(j)}] (${p.camera}) ${p.prompt}`),v.push(`Audio: ${p.audioCue||"cinematic score matching visual intensity with crisp SFX."}`),c.canonRules&&v.push("Strict Cat Realism & Pure Visual Storytelling: zero dialogue, no subtitles, no on-screen text, no clothes, no armor, no hat. Wide-scale environmental VFX across the entire skyline."),v.push("Keep the bottom 20% of the 9:16 frame clean (safe zone for captions/epilogue)."),v.join(`

`)}const Q0="collar, pet collar, neckband, leash, bell collar, clothes on cat, armor on cat, disappearing objects, morphing mug, vanishing coffee cup, extra limbs, extra paws, deformed jump, rubber body, static image, frozen, slideshow, flat vector art, children book illustration, thick outlines, 3D render, CGI, text, watermark, black bars, garbled text, gibberish letters, logo, overexposed, blown-out highlights, blinding white bloom, deformed anatomy, unnatural balance, blurry face, low quality";function vu(i,o,u="",c=""){const p=`${c} ${u}`.toLowerCase(),m=/\b(leap|jump|combat|climax|explosion|burst|eruption|orbit|flash|zoom|lightning|sakuga|strike|attack|boss|colossus|supernova|portal)\b/.test(p);return o<=1?m?{beatRole:"action_climax",physicsProfile:"action",flowShift:8}:{beatRole:"calm_hook",physicsProfile:"calm",flowShift:5}:i===0?{beatRole:"calm_hook",physicsProfile:"calm",flowShift:5}:i===o-1?{beatRole:"warm_payoff",physicsProfile:"calm",flowShift:5}:i===o-2||o>=4&&i===2?{beatRole:"action_climax",physicsProfile:"action",flowShift:8.5}:{beatRole:"escalation",physicsProfile:"action",flowShift:7.8}}function jo(i){return String(i||"").replace(/data:(video|audio|image)\/[^;\s"']+;base64,[A-Za-z0-9+/=]{120,}/gi,(o,u)=>`data:${String(u).toLowerCase()}/...;base64,[BASE64_OMITTED:${o.length}chars]`).replace(/"video_url"\s*:\s*"data:[^"]{120,}"/gi,'"video_url":"[VIDEO_DATA_URL_OMITTED]"')}function W0(i,o,u){var m;const c=[(m=i.shots[o])==null?void 0:m.negativePrompt,i.negativePrompt,No[u].defaultNegative,Q0].filter(Boolean).join(", "),p=new Set;return c.split(",").map(x=>x.trim()).filter(x=>{const w=x.toLowerCase();return!w||p.has(w)?!1:(p.add(w),!0)}).join(", ")}function n1(i,o){var x;const u=i.shots[i.shots.length-1],c=i.mode==="full_90s"&&!!(u!=null&&u.lastFrameRef),p=[`=== Kling 4.5 Fallback Pack • ${i.episodeCode} (${i.title}) ===`,`Mode: ${i.mode==="teaser_15s"?"Teaser 15s (Text-to-Video)":"Full Episode (Multi-Part Auto-Chaining)"}`,`Character Anchor Lock: ${((x=i.characterAnchorLock)==null?void 0:x.trim())||"(not specified)"}`,`Character Anchor Image: ${i.characterAnchorImage?"Attached (use as Omni/Ref face anchor)":"None"}`,`Frame Policy: Early/Mid shots = First Frame ONLY (NO Last Frame) | Final shot = ${c?"Last Frame Anchor LOCKED":"No Last Frame attached"}`],m=i.shots.map((w,j)=>{const v=j===i.shots.length-1,g=i.mode==="teaser_15s"?"[T2V — No Frames]":v&&w.lastFrameRef?"[FINAL LAST FRAME LOCKED]":"[First Frame ONLY — NO Last Frame]";return`===== Shot ${j+1}/${i.shots.length} (${w.durationSec}s) ${g} =====
${Z0(i,j,o)}

Negative: ${W0(i,j,o)}`}).join(`

`);return`${p.join(`
`)}

${m}`}function zr(i,o){const u=i.episodeCode.toUpperCase(),c=u.match(/EP\.?\s*0?(\d+)/);return o.find(p=>p.code.toUpperCase()===u)||(c?o.find(p=>p.code.toUpperCase()===`EP.${c[1].padStart(2,"0")}`):void 0)||(u.includes("XMAS")?o.find(p=>p.code.toUpperCase().includes("XMAS")):void 0)}function r1(i){var p;let o=0;const u=i.shots.map((m,x)=>{const w=o;return o+=m.durationSec,{id:m.id,order:x+1,startSec:w,endSec:o,camera:m.camera,action:m.prompt,audioCue:m.audioCue}}),c=new Date().toISOString();return{id:`seq_v4_${i.id}`,projectId:"proj_guardian_cats",episodeCode:i.episodeCode,sceneCode:i.mode==="teaser_15s"?"TEASER":"FULL",sequenceRole:i.mode==="teaser_15s"?"teaser":"custom",sequenceOrder:0,title:i.title,status:"scripted",styleProfileId:"style_gc_4pillar",castIds:[],locationId:"",propIds:[],targetModel:"comfyui_cinema_ensemble",promptMode:"precision",durationSec:o,aspectRatio:"9:16",firstFrameUrl:i.mode==="teaser_15s"?"":((p=i.shots[0])==null?void 0:p.imageRef)||"",lastFrameUrl:"",shots:u,audioStrategy:"native_first",dialogues:[],bgmCue:"",sfxCues:[],compiledPrompt:"",createdAt:c,updatedAt:c}}function i1(i,o){const u=r1(i),c=[Y0,i.globalPrompt,...i.shots.map(m=>`(${m.camera}) ${m.prompt}
Audio: ${m.audioCue}`)].filter(Boolean).join(`

`),p={...zr(i,o)||{},...i.episodeMeta||{}};return Kb(u,c,p)}function o1(i,o){const c={...zr(i,o)||{},...i.episodeMeta||{}},p=(c.code||i.episodeCode).toUpperCase().replace(/\s*•.*$/,""),m=o.filter(w=>w.id!==c.id&&w.code.toUpperCase().replace(/\s*•.*$/,"")!==p);c.code||(c.code=i.episodeCode),c.id||(c.id=`cand_${i.id}`);const x=["settingAndWeather","humanAndTrauma","catBreedAndPersonality","signatureAura","threatAndSymbolism","combatStyle","endingResolution"].some(w=>ra(c[w]));return{conflicts:x?Zb(c,m):[],candidate:x?c:void 0,historyCodes:m.map(w=>w.code)}}const Ua="https://pirapongart042--anidirector-comfyui-cinema-web.us-east.modal.run";function Eo(i){return i.trim().replace(/\/+$/,"").replace(/\/(health|generate|render-cut)(\/.*)?$/i,"")}const Rr={modal_http:"Modal HTTP Endpoint",runpod_serverless:"RunPod Serverless API",custom_comfyui:"Custom ComfyUI URL"},c1={modal_http:Ua,runpod_serverless:"Endpoint ID หรือ https://api.runpod.ai/v2/<id>",custom_comfyui:"https://<your-comfyui-host>:8188"};class _t extends Error{constructor(u,c){super(u);Y_(this,"raw");this.raw=c}}async function Wt(i,o={},u=3e4){const c=new AbortController,p=window.setTimeout(()=>c.abort(),u);try{const m=await fetch(i,{...o,signal:c.signal,cache:"no-store"}),x=await m.text();let w=null;try{w=x?JSON.parse(x):null}catch{w=null}return{ok:m.ok,status:m.status,json:w,text:x}}catch(m){const x=m instanceof Error?m.name:"",w=m instanceof Error?m.message:String(m);throw x==="AbortError"?new _t(`หมดเวลารอ (${Math.round(u/1e3)} วินาที)`,`${i}
AbortError timeout ${u}ms`):new _t("เชื่อมต่อไม่ได้ (เครือข่าย/CORS/URL ผิด) — ถ้าเป็น Modal ให้ใช้ modal_worker.py จากแอปนี้ซึ่งเปิด CORS ไว้แล้ว",`${i}
${x}: ${w}`)}finally{window.clearTimeout(p)}}function Lu(i){return i.trim().replace(/\/+$/,"")}function Uu(i){const o=i.match(/v2\/([A-Za-z0-9_-]+)/);return(o?o[1]:i.trim()).replace(/\/.*$/,"")}function Ka(i){const o={"Content-Type":"application/json"};return i.trim()&&(o.Authorization=`Bearer ${i.trim()}`),o}function It(i,o){return`${i} → HTTP ${o.status}
${jo(o.text).slice(0,1500)}`}function wu(i,o){return i.endpoint.trim()?i.mode!=="runpod_serverless"&&!/^https?:\/\//i.test(i.endpoint.trim())?"Endpoint ต้องขึ้นต้นด้วย https://":i.mode==="runpod_serverless"&&!o.trim()?"RunPod ต้องใช้ API Key":null:"กรุณากรอก Endpoint URL ก่อน"}async function d1(i,o){var x,w,j;const u=wu(i,o);if(u)throw new _t(u,u);if(i.mode==="modal_http"){const v=Eo(i.endpoint);let g=await Wt(`${v}/health`,{method:"GET",headers:o.trim()?{Authorization:`Bearer ${o.trim()}`}:{}},45e3),h="GET /health";if((g.status===404||g.status===405)&&(g=await Wt(v,{method:"POST",headers:Ka(o),body:JSON.stringify({action:"health"})},45e3),h="POST health"),!g.ok||!((x=g.json)!=null&&x.ok))throw new _t(g.status===401?"API Key ไม่ถูกต้อง (401)":`Modal ตอบกลับผิดปกติ (HTTP ${g.status})`,It(h,g));const A=g.json.ffmpeg_ready===!0?" • FFmpeg พร้อม":"";return{detail:`Modal${g.json.version?` v${String(g.json.version)}`:""} พร้อม • GPU ${String(g.json.gpu||"?")} • scale-to-zero ${String(g.json.scaledown_window_sec??"?")}s${A}`,raw:It(h,g)}}if(i.mode==="runpod_serverless"){const g=`https://api.runpod.ai/v2/${Uu(i.endpoint)}/health`,h=await Wt(g,{headers:Ka(o)},3e4);if(!h.ok)throw new _t(h.status===401?"RunPod API Key ไม่ถูกต้อง (401)":`RunPod ตอบกลับ HTTP ${h.status}`,It("GET health",h));const A=((w=h.json)==null?void 0:w.workers)||{};return{detail:`RunPod พร้อม • workers idle ${String(A.idle??0)} / running ${String(A.running??0)}`,raw:It("GET health",h)}}const c=`${Lu(i.endpoint)}/system_stats`,p=await Wt(c,{headers:o?Ka(o):{}},2e4);if(!p.ok||!p.json)throw new _t(`ComfyUI ตอบกลับ HTTP ${p.status}`,It("GET /system_stats",p));const m=p.json.devices||[];return{detail:`ComfyUI พร้อม • ${String(((j=m[0])==null?void 0:j.name)||"GPU")}`,raw:It("GET /system_stats",p)}}function ru(i){if(!i)return"";if(/^(data:|https?:)/i.test(i))return i;try{return new URL(i,window.location.href).toString()}catch{return i}}function eh(i,o,u,c,p,m="ultra_cinema_95",x){const w=i.shots[o],j=(x==null?void 0:x.autoChainLastFrame)??!0,v=u==="ai_short_drama_real",g=(x==null?void 0:x.enableAnimeLora)??!v,h=(x==null?void 0:x.autoKeyframe)??!v,A=(x==null?void 0:x.foleyEngine)??"mmaudio_v2",K=m==="ultra_cinema_95",q=m==="cinema_pro",Z=K?.65:.7,$=typeof(x==null?void 0:x.animeLoraStrength)=="number"&&Number.isFinite(x.animeLoraStrength)?Math.max(0,Math.min(1,x.animeLoraStrength)):Z,R=vu(o,i.shots.length,w.prompt,w.camera),I=j&&o>0&&!!p,W=I?p:w.imageRef&&ru(w.imageRef)||null,X=w.lastFrameRef&&ru(w.lastFrameRef)||null,ae=!!X;return{action:"render_shot",job_id:i.id,episode_code:i.episodeCode,style_profile:u,engine:c,quality_tier:m,mode:i.mode,shot_index:o,shot_count:i.shots.length,beat_role:R.beatRole,physics_profile:R.physicsProfile,auto_keyframe:h,prompt:Z0(i,o,u),negative_prompt:W0(i,o,u),duration_sec:w.durationSec,fps:24,aspect_ratio:"9:16",enable_anime_lora:g,anime_lora_strength:$,use_lightx2v:q,lightx2v_strength:q?.8:0,sampling_steps:K?24:8,high_cfg:K?4.5:2,low_cfg:K?4:1.5,flow_shift:R.flowShift,enable_sage_attention:!0,enable_rife:!0,first_frame:W,last_frame:X,lock_last_frame:ae,character_anchor_lock:(i.characterAnchorLock||"").trim(),character_anchor_image:i.characterAnchorImage&&ru(i.characterAnchorImage)||null,chain:{enabled:I,previous_last_frame_url:I?p:null},audio:{cue:w.audioCue,foley_engine:A,hunyuan_foley:A==="hunyuan_foley_xl",ace_step_music:!0,strategic_silence:null},pipeline:{wan22_anisora_lightx2v:!0,ltx25_retake_gate:!0,minimax_h3_omni_ref:!0,rife_24fps_cadence:!0,safe_zone_bottom_pct:20}}}async function u1(i,o,u,c){var v;const p=Eo(i.endpoint);if(!p||!/^https?:\/\//i.test(p))throw new _t("กรุณาตั้งค่า Modal Endpoint URL (ขึ้นต้นด้วย https://) ก่อน","Empty endpoint");c==null||c("กำลังส่งคิว 15s Multi-Shot Master ไปยัง Modal L40S...");const m=await Wt(`${p}/render-multishot`,{method:"POST",headers:Ka(o),body:JSON.stringify(u)},9e4),x=String(((v=m.json)==null?void 0:v.call_id)||"");if(!m.ok||!x)throw new _t(`Modal ไม่รับคิว Multi-Shot (HTTP ${m.status})`,It("POST /render-multishot",m));const w=Date.now(),j=w+2700*1e3;for(;Date.now()<j;){await new Promise(K=>window.setTimeout(K,5e3));const g=Math.round((Date.now()-w)/1e3);c==null||c(`กำลังสร้าง Keyframes + เรนเดอร์ 4 ช็อต + MMAudio V2 + ACE-Step + 1080p... (${g}s)`);const h=await Wt(`${p}/render-multishot/${encodeURIComponent(x)}`,{method:"GET",headers:o.trim()?{Authorization:`Bearer ${o.trim()}`}:{}},45e3);if(!h.ok)continue;const A=h.json||{};if(A.status==="done"&&(A.stream_url||A.output_filename)){const K=A.output_filename?String(A.output_filename):void 0,q=String(A.stream_url||A.output_url||(K?`${p}/outputs/${encodeURIComponent(K)}`:"")),Z=String(A.download_url||(q?`${q}?download=1`:""));return{outputFilename:K,streamUrl:q,downloadUrl:Z,durationSec:Number(A.duration_sec||0),sizeBytes:Number(A.size_bytes||0),resolution:String(A.resolution||"1080x1920"),multishotCount:Number(A.multishot_count||0),appliedFx:Array.isArray(A.applied_fx)?A.applied_fx:[],raw:jo(JSON.stringify(A,null,2))}}if(A.status==="error"||A.ok===!1)throw new _t(String(A.error||"Multi-Shot render failed"),It("GET /render-multishot/{call_id}",h))}throw new _t("หมดเวลารอผลลัพธ์ 15s Multi-Shot Master จาก Modal",`Timeout call_id=${x}`)}function iu(i,o){const u=JSON.parse(i);delete u._meta;for(const c of Object.values(u)){const p=(c==null?void 0:c.inputs)||{};typeof p.prompt=="string"&&(p.prompt=o.prompt),typeof p.text=="string"&&(p.text=o.prompt),typeof p.duration_sec=="number"&&(p.duration_sec=o.duration_sec)}return u}async function f1(i,o,u,c){var x,w,j;if(i.mode==="modal_http"){const v=Eo(i.endpoint),g=JSON.stringify({action:"submit",input:u,workflow:iu(c,u)});let h=await Wt(`${v}/generate`,{method:"POST",headers:Ka(o),body:g},6e4),A="POST /generate";(h.status===404||h.status===405)&&(h=await Wt(v,{method:"POST",headers:Ka(o),body:g},6e4),A="POST submit");const K=String(((x=h.json)==null?void 0:x.call_id)||"");if(!h.ok||!K)throw new _t(`Modal ไม่รับงาน (HTTP ${h.status})`,It(A,h));return{remoteId:K,raw:It(A,h)}}if(i.mode==="runpod_serverless"){const v=Uu(i.endpoint),g=await Wt(`https://api.runpod.ai/v2/${v}/run`,{method:"POST",headers:Ka(o),body:JSON.stringify({input:{...u,workflow:iu(c,u)}})},6e4),h=String(((w=g.json)==null?void 0:w.id)||"");if(!g.ok||!h)throw new _t(`RunPod ไม่รับงาน (HTTP ${g.status})`,It("POST /run",g));return{remoteId:h,raw:It("POST /run",g)}}const p=await Wt(`${Lu(i.endpoint)}/prompt`,{method:"POST",headers:o?Ka(o):{"Content-Type":"application/json"},body:JSON.stringify({prompt:iu(c,u),client_id:`anidirector_${u.job_id}`})},6e4),m=String(((j=p.json)==null?void 0:j.prompt_id)||"");if(!p.ok||!m)throw new _t(`ComfyUI ไม่รับ workflow (HTTP ${p.status}) — ตรวจว่าติดตั้ง custom nodes ครบ`,It("POST /prompt",p));return{remoteId:m,raw:It("POST /prompt",p)}}function h0(i,o="video/mp4"){const u=i.replace(/^data:[^;]+;base64,/,""),c=atob(u),p=new Uint8Array(c.length);for(let m=0;m<c.length;m++)p[m]=c.charCodeAt(m);return URL.createObjectURL(new Blob([p],{type:o}))}async function m1(i,o,u){var v,g,h,A,K,q,Z,$;if(i.mode==="modal_http"){const R=Eo(i.endpoint);let I=await Wt(`${R}/generate/${encodeURIComponent(u)}`,{method:"GET",headers:o.trim()?{Authorization:`Bearer ${o.trim()}`}:{}},45e3),W="GET /generate/{call_id}";(I.status===404||I.status===405)&&(I=await Wt(R,{method:"POST",headers:Ka(o),body:JSON.stringify({action:"status",call_id:u})},45e3),W="POST status");const X=It(W,I),ae=String(((v=I.json)==null?void 0:v.status)||"");return I.ok?ae==="done"&&((g=I.json)!=null&&g.video_url)?{state:"done",videoUrl:String(I.json.video_url),lastFrameUrl:String(I.json.last_frame_url||""),raw:X}:ae==="error"?{state:"error",error:String(((h=I.json)==null?void 0:h.error)||"worker error"),raw:X}:{state:"running",raw:X}:{state:"error",error:`HTTP ${I.status}`,raw:X}}if(i.mode==="runpod_serverless"){const R=Uu(i.endpoint),I=await Wt(`https://api.runpod.ai/v2/${R}/status/${u}`,{headers:Ka(o)},3e4),W=It("GET /status",I),X=String(((A=I.json)==null?void 0:A.status)||"");if(!I.ok)return{state:"error",error:`HTTP ${I.status}`,raw:W};if(X==="COMPLETED"){const ae=((K=I.json)==null?void 0:K.output)||{},fe=ae.images||[],le=ae.video_url?String(ae.video_url):ae.video_base64?h0(String(ae.video_base64)):(q=fe[0])!=null&&q.data?h0(String(fe[0].data),String(fe[0].filename||"").endsWith(".mp4")?"video/mp4":"video/webm"):"";return le?{state:"done",videoUrl:le,lastFrameUrl:String(ae.last_frame_url||""),raw:W}:{state:"error",error:"COMPLETED แต่ไม่พบไฟล์วิดีโอใน output",raw:W}}return X==="FAILED"||X==="CANCELLED"||X==="TIMED_OUT"?{state:"error",error:`${X}: ${String(((Z=I.json)==null?void 0:Z.error)||"")}`,raw:W}:{state:"running",raw:W}}const c=Lu(i.endpoint),p=await Wt(`${c}/history/${u}`,{headers:o?Ka(o):{}},3e4),m=It("GET /history",p);if(!p.ok)return{state:"error",error:`HTTP ${p.status}`,raw:m};const x=(($=p.json)==null?void 0:$[u])||null;if(!x)return{state:"running",raw:m};const w=x.status||{};if(w.status_str==="error")return{state:"error",error:"ComfyUI execution error",raw:m};const j=x.outputs||{};for(const R of Object.values(j)){const W=[].concat(R.gifs||[],R.videos||[]).find(X=>/\.(mp4|webm|mov)$/i.test(String(X.filename||"")));if(W){const X=new URLSearchParams({filename:String(W.filename),subfolder:String(W.subfolder||""),type:String(W.type||"output")});return{state:"done",videoUrl:`${c}/view?${X.toString()}`,raw:m}}}return w.completed?{state:"error",error:"เสร็จแต่ไม่พบไฟล์วิดีโอ (ต้องมี node บันทึก .mp4)",raw:m}:{state:"running",raw:m}}async function th(i){const o=i.trim();if(!o)throw new _t("กรุณาใส่ Apps Script Webhook URL ก่อน","Empty webhookUrl");if(!/^https:\/\//i.test(o))throw new _t("Apps Script URL ต้องขึ้นต้นด้วย https://",o);const u=o.includes("?")?"&":"?",c=await Wt(`${o}${u}images=1&_t=${Date.now()}`,{method:"GET"},3e4),p=It("GET Apps Script Bridge",c);if(!c.ok||!c.json)throw new _t(`Apps Script ตอบกลับ HTTP ${c.status}`,p);if(c.json.ok===!1)throw new _t(String(c.json.error||"Apps Script error"),p);const m=[];if(Array.isArray(c.json.jobs)&&c.json.jobs.length>0){const w=[...c.json.jobs].sort((j,v)=>String(v.modifiedTime||"").localeCompare(String(j.modifiedTime||"")));for(const j of w){const v=j.data&&typeof j.data=="object"?j.data:j;try{m.push(go(v,String(j.fileName||"bridge_job.json")))}catch{}}}else(Array.isArray(c.json.shots)||c.json.episode)&&m.push(go(c.json,"apps_script_job.json"));const x=Array.isArray(c.json.bridgeFiles)?c.json.bridgeFiles.length:m.length;if(m.length===0)throw new _t("เชื่อม Apps Script สำเร็จ แต่ไม่พบไฟล์ Job .json ในโฟลเดอร์",p);return{jobs:m,bridgeFilesCount:x,raw:p}}async function p1(i){if(i.startsWith("data:")){const m=i.match(/^data:([^;]+);base64,(.*)$/s);if(!m)throw new Error("รูปแบบ data URL ของวิดีโอไม่ถูกต้อง");return{mimeType:m[1]||"video/mp4",base64:m[2]}}const o=await fetch(i);if(!o.ok)throw new Error(`อ่านไฟล์วิดีโอไม่สำเร็จ (HTTP ${o.status})`);const u=await o.blob(),p=(await new Promise((m,x)=>{const w=new FileReader;w.onload=()=>m(String(w.result||"")),w.onerror=()=>x(new Error("แปลงไฟล์วิดีโอเป็น Base64 ไม่สำเร็จ")),w.readAsDataURL(u)})).match(/^data:([^;]+);base64,(.*)$/s);if(!p)throw new Error("ไม่สามารถถอดรหัส Base64 ได้");return{mimeType:u.type||p[1]||"video/mp4",base64:p[2]}}async function _1(i,o){const u=i.trim();if(!u)throw new _t("ยังไม่ตั้งค่า Apps Script Webhook URL","Empty webhookUrl");if(!/^https:\/\//i.test(u))throw new _t("Apps Script URL ต้องขึ้นต้นด้วย https://",u);const c=u.includes("?")?"&":"?",p=new URLSearchParams({action:"list_outputs",_t:String(Date.now())});p.set("outputsFolderId",o);const m=await Wt(`${u}${c}${p.toString()}`,{method:"GET"},3e4),x=It("GET Apps Script list_outputs",m);if(!m.ok||!m.json)throw new _t(`Apps Script ตอบกลับ HTTP ${m.status}`,x);if(m.json.ok===!1)throw new _t(String(m.json.error||"Apps Script error"),x);if(!Array.isArray(m.json.outputs))throw new _t("Apps Script เวอร์ชันเดิมยังไม่รองรับ action=list_outputs — กรุณาอัปเดตโค้ดเป็น v4.3.0 แล้ว Deploy New version",x);return{outputs:m.json.outputs,outputsFolderName:m.json.outputsFolderName?String(m.json.outputsFolderName):void 0,raw:x}}async function ah(i,o){const u=i.trim();if(!u)throw new _t("ยังไม่ตั้งค่า Apps Script Webhook URL — กรุณาวาง URL (/exec) ก่อนจึงจะอัปโหลดเข้า Google Drive ได้จริง","Empty webhookUrl");if(!/^https:\/\//i.test(u))throw new _t("Apps Script URL ต้องขึ้นต้นด้วย https://",u);const{base64:c,mimeType:p}=await p1(o.videoUrl),m=c.length*.75/(1024*1024);if(m>25)throw new _t(`ไฟล์ใหญ่ ${m.toFixed(1)} MB เกินขีดจำกัด Apps Script Web App (~25 MB) — กรุณาดาวน์โหลดแล้วอัปโหลดลง AniDirector_Outputs โดยตรง`,`size=${m.toFixed(1)}MB`);const x=JSON.stringify({action:"upload_output",outputsFolderId:o.outputsFolderId||void 0,fileName:o.fileName,mimeType:p,base64:c,resolution:o.resolution||"1080x1920",durationSec:o.durationSec||0,episodeCode:o.episodeCode||""}),w=await Wt(u,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:x},12e4),j=It("POST Apps Script upload_output",w);if(!w.ok||!w.json)throw new _t(`อัปโหลดเข้า Apps Script ไม่สำเร็จ (HTTP ${w.status})`,j);if(w.json.ok===!1||!w.json.file)throw new _t(String(w.json.error||"Apps Script ยังไม่รองรับ upload_output — กรุณาอัปเดตเป็น v4.3.0 แล้ว Deploy New version"),j);return{file:w.json.file,raw:j}}const lh=JSON.stringify({title:"EP.04 • Clockwork Deadline (Teaser 15s)",episode_code:"EP.04",mode:"teaser_15s",prompt:"Vertical 9:16 theatrical anime teaser, rainy Tokyo 1K apartment transforming into floating clockwork cathedral above amber cloud sea.",negative_prompt:"armor, clothes, hat, bipedal human stance, text, subtitles, watermark",retention_hooks:["0:00 — กาแฟกระเพื่อมรุนแรง + แมวส้มกะพริบตาเบื่อโลก","0:03 — อุ้งเท้าเดียวหยุดแผ่นหินนาฬิกายักษ์กลางอากาศ","0:07 — 3 AM Zoomies พุ่งชนพอร์ทัลสุริยะทั่วท้องฟ้า","0:12 — จบเช้าอบอุ่น เผื่อพื้นที่เงาล่าง 20%"],shots:[{camera:"Macro Close-Up -> Deadpan Reveal",prompt:"Rainy night Japanese apartment desk, exhausted woman sleeping beside cluttered papers. Heavy invisible pressure ripples dark coffee. Chubby orange tabby cat (100% natural feline, no outfits) opens glowing molten-gold eyes with an unimpressed deadpan blink.",negative_prompt:"dialogue, speech bubble, clothes",duration:3,image_ref:"",audio_cue:"Rain ambience + strategic silence 0:02-0:03.4 + sub-bass gravity thud"},{camera:"Low-Angle Clash",prompt:"Bronze Roman-numeral rift opens overhead. Towering Clockwork Stone Colossus drops a blazing basalt slab. The orange cat hops onto the desk and halts the falling slab mid-air with one plump paw, erupting in golden astrolabe shockwaves across the room.",negative_prompt:"shatter, disintegrate, destroy",duration:4,image_ref:"",audio_cue:"Cathedral clock ticks + heavy brass hit + cheeky golden chime"},{camera:"3D Sakuga Tracking Orbit",prompt:"Cut to crumbling clockwork cathedral floating above a burning amber cloud sea. The chubby orange cat ricochets through dozens of golden Solar Gravity portals at blinding speed around the staggering Colossus, shaking the entire skyline before a radiant horizon finisher.",negative_prompt:"blurry, low fps",duration:5,image_ref:"",audio_cue:"Heroic orchestral ostinato crescendo + roaring solar wind"},{camera:"Gentle Morning Hold",prompt:"Warm sunrise fills the quiet apartment. Woman wakes peacefully smiling as the orange cat curls beside her laptop, purring softly. Clean warm shadowed space along the bottom 20% of the 9:16 frame.",negative_prompt:"text, logo",duration:3,image_ref:"",audio_cue:"Soft solo piano + gentle happy cat purring"}]},null,2),h1=JSON.stringify({title:"AI Short Drama • Rainy Rooftop Secret (EP.01)",episode_code:"DRAMA-01",mode:"full_90s",prompt:"Photorealistic vertical 9:16 Thai-inspired cinematic short drama, wet Bangkok rooftop neon reflections at midnight, consistent actress identity in charcoal trench coat.",negative_prompt:"anime, cartoon, plastic skin, face morphing, watermark, subtitles",retention_hooks:["0:00 — เสียงวางซองเอกสารกลางฝน + สายตาตกใจ","0:05 — พระเอกหันกลับมาพร้อมประโยคหักมุมทางสายตา","0:10 — ลิฟต์เปิดออกพบพยานคนที่สาม"],shots:[{camera:"Tight Close-Up Push-In",prompt:"Midnight rainy Bangkok rooftop overlooking bokeh city lights. A young woman in a charcoal trench coat stares down at a soaked white envelope trembling in her hands. Neon cyan and amber reflections glint on wet concrete.",negative_prompt:"extra fingers, distorted face",duration:5,image_ref:"",audio_cue:"Heavy midnight rain + distant traffic hum + low cello drone"},{camera:"Over-the-Shoulder Reverse",prompt:"She turns sharply as footsteps stop behind her. A man in a dark suit stands under a clear umbrella, expression calm and conflicted as rain streams down the edges.",negative_prompt:"identity drift, blurry face",duration:5,image_ref:"",audio_cue:"Footsteps on puddle + sudden music pause + heartbeat thump"},{camera:"Slow Pull-Back Cliffhanger",prompt:"The rooftop steel door swings open revealing glowing amber hallway light and a silhouette holding a phone recording the moment. Clean darker bottom 20% safe zone.",negative_prompt:"watermark, text overlay",duration:5,image_ref:"",audio_cue:"Creaking metal door + dramatic piano hit + fading rain"}]},null,2);var Rn=C0();const sh=({size:i="md",active:o=!0,pulse:u=!0,className:c=""})=>{const p={xs:"h-7 w-7",sm:"h-10 w-10",md:"h-16 w-16",lg:"h-24 w-24",xl:"h-32 w-32"},m={xs:"h-2.5 w-2.5",sm:"h-4 w-4",md:"h-6 w-6",lg:"h-9 w-9",xl:"h-12 w-12"};return s.jsxs("div",{className:`relative inline-flex shrink-0 items-center justify-center ${p[i]} ${c}`,"aria-hidden":"true",children:[s.jsx("span",{className:"absolute inset-0 rounded-full blur-md",style:{background:"radial-gradient(circle, rgba(138,216,232,0.52) 0%, rgba(228,192,142,0.34) 48%, rgba(3,6,12,0) 78%)",animation:o&&u?"orbPulse 2.8s ease-in-out infinite":void 0}}),s.jsxs("svg",{viewBox:"0 0 100 100",className:"absolute inset-0 h-full w-full",style:{animation:o?"orbSpinCW 10s linear infinite":void 0},children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:"nexusRingGradA",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[s.jsx("stop",{offset:"0%",stopColor:"#8AD8E8",stopOpacity:"0.95"}),s.jsx("stop",{offset:"52%",stopColor:"#E4C08E",stopOpacity:"0.88"}),s.jsx("stop",{offset:"100%",stopColor:"#8AD8E8",stopOpacity:"0.9"})]})}),s.jsx("circle",{cx:"50",cy:"50",r:"46",fill:"none",stroke:"url(#nexusRingGradA)",strokeWidth:"1.9",strokeDasharray:"38 12 10 14",strokeLinecap:"round"}),s.jsx("ellipse",{cx:"50",cy:"50",rx:"42",ry:"28",fill:"none",stroke:"#E4C08E",strokeOpacity:"0.45",strokeWidth:"0.9",transform:"rotate(-24 50 50)"}),s.jsx("circle",{cx:"50",cy:"4",r:"2.6",fill:"#8AD8E8"}),s.jsx("circle",{cx:"96",cy:"50",r:"2.1",fill:"#E4C08E"})]}),s.jsxs("svg",{viewBox:"0 0 100 100",className:"absolute inset-[13%] h-[74%] w-[74%]",style:{animation:o?"orbSpinCCW 6.2s linear infinite":void 0},children:[s.jsx("circle",{cx:"50",cy:"50",r:"42",fill:"none",stroke:"#E4C08E",strokeOpacity:"0.82",strokeWidth:"1.6",strokeDasharray:"24 10 6 12",strokeLinecap:"round"}),s.jsx("circle",{cx:"50",cy:"50",r:"30",fill:"none",stroke:"#8AD8E8",strokeOpacity:"0.55",strokeWidth:"1.2",strokeDasharray:"8 8"}),s.jsx("circle",{cx:"50",cy:"8",r:"2.4",fill:"#F4D7AD"})]}),s.jsx("span",{className:`relative rounded-full bg-gradient-to-br from-[#DDF6FB] via-[#8AD8E8] to-[#E4C08E] shadow-[0_0_18px_rgba(138,216,232,0.85)] ${m[i]}`,style:{animation:o?"orbPulse 2.4s ease-in-out infinite":void 0},children:s.jsx("span",{className:"absolute inset-[22%] rounded-full bg-white/90"})})]})},za=({className:i="",colorClass:o="text-[#8AD8E8]/55"})=>s.jsxs("div",{className:`pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] ${i}`,"aria-hidden":"true",children:[s.jsxs("svg",{className:`absolute left-1.5 top-1.5 h-5 w-5 ${o}`,viewBox:"0 0 24 24",fill:"none",children:[s.jsx("path",{d:"M1 12V3a2 2 0 0 1 2-2h9",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round"}),s.jsx("circle",{cx:"4.5",cy:"4.5",r:"1.1",fill:"#E4C08E",opacity:"0.88"})]}),s.jsxs("svg",{className:`absolute right-1.5 top-1.5 h-5 w-5 -scale-x-100 ${o}`,viewBox:"0 0 24 24",fill:"none",children:[s.jsx("path",{d:"M1 12V3a2 2 0 0 1 2-2h9",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round"}),s.jsx("circle",{cx:"4.5",cy:"4.5",r:"1.1",fill:"#8AD8E8",opacity:"0.88"})]}),s.jsx("svg",{className:"absolute bottom-1.5 left-1.5 h-5 w-5 -scale-y-100 text-[#E4C08E]/45",viewBox:"0 0 24 24",fill:"none",children:s.jsx("path",{d:"M1 12V3a2 2 0 0 1 2-2h9",stroke:"currentColor",strokeWidth:"1.3",strokeLinecap:"round"})}),s.jsx("svg",{className:"absolute bottom-1.5 right-1.5 h-5 w-5 scale-[-1] text-[#8AD8E8]/45",viewBox:"0 0 24 24",fill:"none",children:s.jsx("path",{d:"M1 12V3a2 2 0 0 1 2-2h9",stroke:"currentColor",strokeWidth:"1.3",strokeLinecap:"round"})})]}),g0={import:0,render:1,review:2},g1={import:"TAB 01 • IMPORT JOB & CANON",render:"TAB 02 • CLOUD GPU • COMFYUI CINEMA",review:"TAB 03 • REVIEW, UPSCALE & EXPORT"},x1=({transition:i,effectsEnabled:o})=>{if(!i||!o)return null;const u=g0[i.to]<g0[i.from];return s.jsxs("div",{className:"pointer-events-none fixed inset-0 overflow-hidden",style:{zIndex:90},"aria-hidden":"true",children:[s.jsx("div",{className:"absolute inset-y-0 left-0 w-[44%]",style:{background:u?"linear-gradient(90deg, transparent 0%, rgba(228,192,142,0.16) 45%, rgba(138,216,232,0.22) 58%, transparent 100%)":"linear-gradient(90deg, transparent 0%, rgba(138,216,232,0.22) 45%, rgba(228,192,142,0.18) 58%, transparent 100%)",animation:"stepWarpSweep 0.44s cubic-bezier(0.22, 1, 0.36, 1) both"}}),s.jsx("div",{className:"absolute left-1/2 top-1/2 h-40 w-40 rounded-full border border-[#8AD8E8]/55",style:{boxShadow:"0 0 28px rgba(138,216,232,0.35), inset 0 0 20px rgba(228,192,142,0.22)",animation:"orbShockwave 0.46s cubic-bezier(0.22, 1, 0.36, 1) both"}}),s.jsx("div",{className:"flex justify-center pt-[108px] px-3",children:s.jsxs("div",{className:"inline-flex items-center gap-2 rounded-full border border-[#8AD8E8]/35 bg-[#040914]/92 px-3.5 py-1 font-mono text-[9.5px] font-bold tracking-[0.14em] text-[#DDF6FB] shadow-[0_8px_24px_-8px_rgba(138,216,232,0.55)] backdrop-blur-md",style:{animation:"hudWhisperFade 0.5s ease both"},children:[s.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-[#E4C08E] shadow-[0_0_8px_#E4C08E]"}),s.jsx("span",{children:g1[i.to]})]})})]},i.id)},b1=15e3,y1=18e4,ou="anidirector_auto_updated_ver",x0="anidirector_auto_reload_target",v1=({soundEnabled:i=!0,manualCheckSeq:o=0,onCheckFeedback:u})=>{const[c,p]=y.useState(null),[m,x]=y.useState(null),[w,j]=y.useState(!1),v=y.useRef(0),g=y.useRef(o),h=y.useRef(null),A=y.useRef(!1),K=y.useCallback(async($,R,I=!1)=>{if(A.current)return!1;try{if(!I&&window.sessionStorage.getItem(x0)===$)return!1;window.sessionStorage.setItem(x0,$),window.sessionStorage.setItem(ou,R)}catch{if(!I)return!1}A.current=!0,j(!0);try{if("caches"in window){const X=await window.caches.keys();await Promise.all(X.map(ae=>window.caches.delete(ae).catch(()=>!1)))}if("serviceWorker"in navigator)try{h.current&&h.current.postMessage({type:"SKIP_WAITING"});const X=await navigator.serviceWorker.getRegistrations();for(const ae of X)ae.waiting&&ae.waiting.postMessage({type:"SKIP_WAITING"}),await ae.update().catch(()=>{})}catch{}const W=new URL(window.location.href);return W.searchParams.delete("testUpdate"),W.searchParams.set("u",String(Date.now())),window.location.replace(W.toString()),!0}catch{return window.location.reload(),!0}},[]);y.useEffect(()=>{try{window.sessionStorage.getItem(ou)&&(window.sessionStorage.removeItem(ou),window.setTimeout(()=>{u==null||u(`อัปเดตระบบอัตโนมัติเรียบร้อย (v${La})`,!1)},450));const R=new URL(window.location.href);R.searchParams.has("u")&&(R.searchParams.delete("u"),window.history.replaceState({},"",R.toString()))}catch{}},[u]);const q=y.useCallback(async($=!1)=>{if(typeof window>"u")return;if(window.location.protocol==="file:"){$&&u&&u(`โหมดไฟล์ออฟไลน์ (v${La})`,!1);return}const R=Date.now();if(!(!$&&R-v.current<b1)){v.current=R,"serviceWorker"in navigator&&navigator.serviceWorker.getRegistration().then(I=>{I&&(I.waiting&&(h.current=I.waiting,I.waiting.postMessage({type:"SKIP_WAITING"})),I.addEventListener("updatefound",()=>{const W=I.installing;W&&W.addEventListener("statechange",()=>{W.state==="installed"&&navigator.serviceWorker.controller&&(h.current=W,W.postMessage({type:"SKIP_WAITING"}))})}),I.update().catch(()=>{}))}).catch(()=>{});try{const I=await fetch(`./version.json?_t=${R}`,{cache:"no-store"});if(!I.ok){$&&u&&u(`ใช้เวอร์ชันล่าสุดแล้ว (v${La})`,!1);return}const W=await I.json();if(W&&W.buildId&&W.buildId!==po){if(!$&&await K(W.buildId,W.version||La,!1))return;p(W),$&&(x(null),u&&u(`พบเวอร์ชันใหม่ v${W.version} พร้อมอัปเดต!`,!0)),i&&Ou();return}$&&u&&u(`แอพเป็นเวอร์ชันล่าสุดแล้ว (v${La} • ${po})`,!1)}catch{$&&u&&u("ตรวจสอบอัปเดตไม่สำเร็จชั่วคราว (เช็กอินเทอร์เน็ต)",!1)}}},[u,K,i]);y.useEffect(()=>{try{if(new URLSearchParams(window.location.search).get("testUpdate")==="1"){p({version:"4.2.0-preview",buildId:"preview-update-demo",releasedAt:new Date().toISOString(),highlights:["ComfyUI + Wan 2.2 TI2V 5B รันจริงบน Modal L40S","ปุ่มติดตั้งแอป (PWA) มุมขวาบน รองรับ Android Chrome","อัปเดตอัตโนมัติทุกครั้งที่เปิดหรือสลับกลับมาหน้าแอป"]});return}}catch{}const $=!!("serviceWorker"in navigator&&navigator.serviceWorker.controller),R=()=>{$&&K(`sw-${po}`,La,!1)};"serviceWorker"in navigator&&navigator.serviceWorker.addEventListener("controllerchange",R);const I=window.setTimeout(()=>{q(!1)},900),W=window.setInterval(()=>{q(!1)},y1),X=()=>{document.visibilityState==="visible"&&q(!1)},ae=()=>q(!1);return document.addEventListener("visibilitychange",X),window.addEventListener("focus",ae),()=>{window.clearTimeout(I),window.clearInterval(W),document.removeEventListener("visibilitychange",X),window.removeEventListener("focus",ae),"serviceWorker"in navigator&&navigator.serviceWorker.removeEventListener("controllerchange",R)}},[q,K]),y.useEffect(()=>{o!==g.current&&(g.current=o,q(!0))},[o,q]);async function Z(){i&&Fs(),await K((c==null?void 0:c.buildId)||`manual-${Date.now()}`,(c==null?void 0:c.version)||La,!0)}return!c||c.buildId===m?null:Rn.createPortal(s.jsxs("div",{className:"flex items-center justify-center p-3",style:{position:"fixed",inset:0,zIndex:9997},children:[s.jsx("div",{className:"absolute inset-0 bg-[#020409]/82 backdrop-blur-md",onClick:()=>!w&&x(c.buildId)}),s.jsxs("div",{role:"dialog","aria-modal":"true","aria-label":"แจ้งเตือนอัปเดต AniDirector เวอร์ชันใหม่",className:"nexus-popover holo-scan relative z-10 w-full max-w-sm space-y-3.5 rounded-3xl p-4 sm:p-5",style:{animation:"holoStepIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) both"},children:[s.jsx(za,{}),s.jsxs("div",{className:"flex items-start justify-between gap-2",children:[s.jsxs("div",{className:"flex items-center gap-2.5",children:[s.jsx(sh,{size:"sm"}),s.jsxs("div",{className:"leading-tight",children:[s.jsxs("div",{className:"inline-flex items-center gap-1 rounded-full border border-[#8AD8E8]/40 bg-[#8AD8E8]/12 px-2 py-0.5 font-mono text-[8.5px] font-bold tracking-[0.14em] text-[#8AD8E8]",children:[s.jsx(Za,{className:"h-2.5 w-2.5 text-[#E4C08E]"}),s.jsx("span",{children:"SYSTEM UPDATE AVAILABLE"})]}),s.jsx("h3",{className:"mt-1 text-sm font-extrabold text-white",children:"มีอัปเดต AniDirector เวอร์ชันใหม่!"})]})]}),s.jsx("button",{type:"button",disabled:w,"aria-label":"ปิดการแจ้งเตือนชั่วคราว",onClick:()=>x(c.buildId),className:"flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-700/80 bg-[#07101E] text-slate-300",children:s.jsx(Fa,{className:"h-4 w-4"})})]}),s.jsxs("div",{className:"flex items-center justify-between gap-2 rounded-2xl border border-[#E4C08E]/25 bg-[#050A14]/90 px-3 py-2 text-[11px]",children:[s.jsxs("span",{className:"font-mono text-slate-400",children:["v",La]}),s.jsx("span",{className:"font-mono text-[#8AD8E8]",children:"━━▶"}),s.jsxs("span",{className:"rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono font-bold text-emerald-200 ring-1 ring-emerald-400/40",children:["v",c.version]})]}),Array.isArray(c.highlights)&&c.highlights.length>0&&s.jsxs("div",{className:"space-y-1.5 rounded-2xl border border-slate-700/60 bg-[#040812]/90 p-3",children:[s.jsx("div",{className:"text-[10px] font-bold text-[#F4D7AD]",children:"สิ่งใหม่ในอัปเดตนี้:"}),s.jsx("ul",{className:"space-y-1.5 text-[11px] leading-relaxed text-slate-200",children:c.highlights.slice(0,4).map(($,R)=>s.jsxs("li",{className:"flex items-start gap-2",children:[s.jsx("span",{className:"mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8AD8E8]"}),s.jsx("span",{children:$})]},R))})]}),s.jsxs("div",{className:"space-y-2 pt-0.5",children:[s.jsxs("button",{type:"button",disabled:w,onClick:Z,className:"btn-nexus-ice flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-xs font-extrabold disabled:opacity-70",children:[w?s.jsx(Lt,{className:"h-4 w-4 animate-spin"}):s.jsx(Ur,{className:"h-4 w-4"}),s.jsx("span",{children:w?"กำลังล้างแคช & อัปเดตระบบ...":"⚡ อัปเดตเป็นเวอร์ชันล่าสุดทันที"})]}),s.jsxs("button",{type:"button",disabled:w,onClick:()=>x(c.buildId),className:"flex w-full items-center justify-center gap-1.5 rounded-2xl border border-slate-700/70 bg-[#060C18] px-4 py-2.5 text-[11px] font-semibold text-slate-300 transition hover:text-white",children:[s.jsx(Ja,{className:"h-3 w-3"}),s.jsx("span",{children:"ไว้ทีหลัง"})]})]})]})]}),document.body)},w1={ok:{dot:"bg-emerald-400 shadow-[0_0_10px_#34d399]",ring:"border-emerald-400/45 bg-emerald-500/10",text:"text-emerald-200"},warn:{dot:"bg-amber-400 shadow-[0_0_10px_#fbbf24]",ring:"border-amber-400/45 bg-amber-500/10",text:"text-amber-200"},err:{dot:"bg-rose-400 shadow-[0_0_10px_#fb7185]",ring:"border-rose-400/45 bg-rose-500/10",text:"text-rose-200"}},S1=({health:i,wallet:o,effectsEnabled:u,onOpenSystemCheck:c,onOpenWallet:p})=>{var w,j;const m=v=>{var h;const g=(h=i==null?void 0:i.checks)==null?void 0:h.find(A=>A.id===v);return g?g.status==="error"?"err":g.ok?"ok":"warn":"warn"},x=[{id:"kling",label:"Kling 4.5",sub:(w=i==null?void 0:i.kling_api_key)!=null&&w.configured?"พร้อมยิง":"รอใส่คีย์",tone:m("kling_api_key"),icon:s.jsx(Za,{className:"h-3.5 w-3.5"}),onClick:c},{id:"modal",label:"Modal L40S",sub:(j=i==null?void 0:i.gpu_telemetry)!=null&&j.ok?"1080p ฟรี":"รอ Probe",tone:m("modal_gpu")==="ok"&&m("realesrgan_weights")==="ok"?"ok":"warn",icon:s.jsx(Au,{className:"h-3.5 w-3.5"}),onClick:c},{id:"wallet",label:"Astral Vault",sub:o?`฿${o.balance_thb.toFixed(0)}`:"รอซิงก์",tone:o?o.balance_usd>=.15?"ok":"warn":m("astral_wallet"),icon:s.jsx(z0,{className:"h-3.5 w-3.5"}),onClick:p},{id:"vault",label:"Output Vault",sub:i?m("output_vault")==="ok"?"ออนไลน์":"ออฟไลน์":"เช็ก...",tone:m("output_vault"),icon:s.jsx(M0,{className:"h-3.5 w-3.5"}),onClick:c}];return s.jsx("div",{className:"grid grid-cols-4 gap-1.5","aria-label":"4 Astral Cores สถานะระบบจริง",children:x.map((v,g)=>{const h=w1[v.tone];return s.jsxs("button",{type:"button",onClick:v.onClick,className:`nexus-btn-fx flex min-w-0 items-center gap-1.5 rounded-xl border px-1.5 py-1.5 text-left transition ${h.ring}`,children:[s.jsxs("span",{className:"relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#050712]/80 text-slate-100",children:[u&&s.jsx("span",{className:"pointer-events-none absolute inset-[-2px] rounded-full border border-dashed border-current opacity-40",style:{animation:`orbSpinCW ${9+g*2}s linear infinite`}}),v.icon,s.jsx("span",{className:`absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full ${h.dot} ${u?"animate-pulse":""}`})]}),s.jsxs("span",{className:"min-w-0 flex-1 leading-tight",children:[s.jsx("span",{className:"block truncate text-[9.5px] font-bold text-slate-100 sm:text-[10.5px]",children:v.label}),s.jsx("span",{className:`block truncate font-mono text-[8.5px] sm:text-[9px] ${h.text}`,children:v.sub})]})]},v.id)})})},b0="anidirector_v5_wallet_stealth",N1=({wallet:i,modalEndpoint:o,modalApiKey:u,loading:c,deductPulseSeq:p=0,soundEnabled:m,effectsEnabled:x,onRefresh:w,onWalletUpdated:j,onNotify:v})=>{const[g,h]=y.useState(()=>{try{return window.localStorage.getItem(b0)==="1"}catch{return!1}}),[A,K]=y.useState((i==null?void 0:i.balance_thb)??0),[q,Z]=y.useState(!1),[$,R]=y.useState(!1),[I,W]=y.useState("add"),[X,ae]=y.useState("350"),[fe,le]=y.useState(""),[ue,Re]=y.useState(!1),[Te,Fe]=y.useState(!1),[Oe,xe]=y.useState(!1),[Me,Le]=y.useState({rx:0,ry:0,gx:50,gy:30}),ee=y.useRef((i==null?void 0:i.balance_thb)??0),ce=y.useRef(p),se=(i==null?void 0:i.usd_thb_rate)||I0,je=(i==null?void 0:i.balance_thb)??0,ie=(i==null?void 0:i.balance_usd)??0,Ue=(i==null?void 0:i.provider)==="beatapi"?"beatapi":"apimodels",Ve=(i==null?void 0:i.billing_url)||B0[Ue];y.useEffect(()=>{const J=ee.current,Q=je;if(ee.current=Q,Math.abs(Q-J)<.01){K(Q);return}Q>J&&J>=0&&(Fe(!0),m&&$0(),window.setTimeout(()=>Fe(!1),900));let me=0;const tt=performance.now(),ht=580,ft=st=>{const T=Math.min(1,(st-tt)/ht),B=1-Math.pow(1-T,3);K(J+(Q-J)*B),T<1&&(me=window.requestAnimationFrame(ft))};return me=window.requestAnimationFrame(ft),()=>window.cancelAnimationFrame(me)},[je,m]),y.useEffect(()=>{if(p!==ce.current){ce.current=p,xe(!0);const J=window.setTimeout(()=>xe(!1),950);return()=>window.clearTimeout(J)}},[p]);const De=Math.max(4,Math.min(100,je/500*100)),_=je>200?"high":je>=70?"mid":"low",z=_==="high"?{bar:"from-[#38bdf8] via-[#ffd700] to-[#ff8c00]",label:"ASTRAL FULL",cls:"text-[#38bdf8]"}:_==="mid"?{bar:"from-[#ff8c00] to-[#ffd700]",label:"WARM AMBER",cls:"text-amber-300"}:{bar:"from-rose-600 to-rose-400",label:"Recharge Needed",cls:"text-rose-300"};function Y(){const J=!g;h(J);try{window.localStorage.setItem(b0,J?"1":"0")}catch{}m&&Fs()}function ne(J){if(!x)return;const Q=J.currentTarget.getBoundingClientRect(),me=(J.clientX-Q.left)/Math.max(1,Q.width),tt=(J.clientY-Q.top)/Math.max(1,Q.height);Le({rx:(.5-tt)*5.5,ry:(me-.5)*6.5,gx:me*100,gy:tt*100})}async function ye(){const J=Number(X);if(!Number.isFinite(J)||(I==="add"?J<=0:J<0)){v("err","กรุณาระบุจำนวนเงินบาทที่ถูกต้อง");return}Re(!0);try{const Q=await Mb(o,{mode:I,provider:Ue,amount_thb:J,note:fe.trim()||void 0},u);j(Q),Z(!1),le(""),v("ok",I==="set"?`ซิงก์ยอดคงเหลือเป็น ฿${Q.balance_thb.toFixed(2)} แล้ว`:`บันทึกยอดเติม ฿${J.toFixed(2)} เข้าสมุดบัญชี ASTRAL VAULT แล้ว`)}catch(Q){v("err",Q instanceof Error?Q.message:"บันทึกยอดไม่สำเร็จ")}finally{Re(!1)}}const oe=(i==null?void 0:i.transactions)||[];return s.jsxs("div",{onPointerMove:ne,onPointerLeave:()=>Le({rx:0,ry:0,gx:50,gy:30}),className:`celestial-vault-card relative space-y-3 p-3.5 transition-transform duration-200 ${_==="low"&&x?"celestial-vault-low":""}`,style:{transform:x?`perspective(900px) rotateX(${Me.rx.toFixed(2)}deg) rotateY(${Me.ry.toFixed(2)}deg)`:void 0},children:[s.jsx(za,{colorClass:_==="low"?"text-rose-400/70":"text-[#ffd700]/65"}),x&&s.jsx("div",{className:"pointer-events-none absolute inset-0 rounded-[inherit] opacity-35 transition-opacity",style:{background:`radial-gradient(circle 220px at ${Me.gx}% ${Me.gy}%, rgba(255,215,0,0.22), rgba(56,189,248,0.14) 40%, rgba(168,85,247,0.08) 65%, transparent 80%)`}}),Te&&x&&s.jsx("div",{className:"pointer-events-none absolute inset-0 overflow-hidden","aria-hidden":"true",children:Array.from({length:12},(J,Q)=>{const me=Q/12*Math.PI*2;return s.jsx("span",{className:"absolute left-1/2 top-1/3 h-2 w-2 rounded-full bg-[#ffd700] shadow-[0_0_10px_#ffd700]",style:{"--stream-dx":`${Math.cos(me)*90}px`,"--stream-dy":`${Math.sin(me)*70}px`,animation:"stardustStream 0.85s ease-out both"}},Q)})}),Oe&&x&&s.jsx("div",{className:"pointer-events-none absolute inset-x-6 -top-1 flex justify-between","aria-hidden":"true",children:[0,1,2,3,4].map(J=>s.jsx("span",{className:"h-2 w-2 rounded-full bg-gradient-to-r from-[#ffd700] to-[#38bdf8] shadow-[0_0_12px_#38bdf8]",style:{"--stream-dx":`${(J-2)*18}px`,"--stream-dy":"-110px",animation:`stardustStream 0.8s ease-in ${(J*.08).toFixed(2)}s both`}},J))}),s.jsxs("div",{className:"relative z-10 flex items-center justify-between gap-2",children:[s.jsxs("div",{className:"flex min-w-0 items-center gap-2",children:[s.jsx("div",{className:"flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#ffd700]/40 bg-[#ffd700]/12 text-[#ffd700]",children:s.jsx(z0,{className:"h-4 w-4"})}),s.jsxs("div",{className:"min-w-0 leading-tight",children:[s.jsx("div",{className:"font-display-arcane truncate text-xs font-bold tracking-[0.1em] text-[#fde68a]",children:"ASTRAL VAULT"}),s.jsxs("div",{className:"truncate font-mono text-[9.5px] text-slate-300",children:[Ue.toUpperCase()," • 1 USD = ฿",se.toFixed(2)," (",(i==null?void 0:i.fx_source)==="live"?"สด":"ฐาน",")"]})]})]}),s.jsxs("div",{className:"flex shrink-0 items-center gap-1",children:[s.jsx("button",{type:"button",onClick:Y,"aria-label":g?"แสดงยอดเงินจริง":"ซ่อนยอดเงินเป็นอักษรรูน",title:g?"แสดงยอดเงินจริง":"Rune Stealth Eye (ซ่อนยอดขณะอัดหน้าจอ)",className:"nexus-btn-fx flex h-8 w-8 items-center justify-center rounded-xl border border-[#38bdf8]/35 bg-[#050712]/80 text-[#38bdf8]",children:g?s.jsx(U0,{className:"h-3.5 w-3.5"}):s.jsx(L0,{className:"h-3.5 w-3.5"})}),s.jsx("button",{type:"button",onClick:w,disabled:c,"aria-label":"รีเฟรชยอดกระเป๋า",className:"nexus-btn-fx flex h-8 w-8 items-center justify-center rounded-xl border border-slate-700/80 bg-[#050712]/80 text-slate-300 disabled:opacity-60",children:c?s.jsx(Lt,{className:"h-3.5 w-3.5 animate-spin"}):s.jsx(Ja,{className:"h-3.5 w-3.5"})})]})]}),s.jsxs("div",{className:"relative z-10 flex items-baseline justify-between gap-2 pt-0.5",children:[s.jsxs("div",{className:"min-w-0",children:[s.jsx("div",{className:"text-[10px] font-semibold text-slate-400",children:"ยอดเงินสำรองค่าคลิป Kling 4.5"}),s.jsx("div",{className:"mt-0.5 font-mono text-2xl font-extrabold tracking-tight text-white",children:g?s.jsx("span",{className:"tracking-[0.22em] text-[#ffd700] drop-shadow-[0_0_12px_rgba(255,215,0,0.65)]",children:"✦ ✦ ✦ ✦"}):s.jsxs(s.Fragment,{children:[s.jsx("span",{className:"text-[#ffd700]",children:"฿"}),s.jsx("span",{children:A.toFixed(2)})]})}),s.jsx("div",{className:"font-mono text-[10px] text-slate-400",children:g?"ซ่อนยอดเงินแล้ว (โหมดอัดหน้าจอ)":`$${ie.toFixed(2)} USD • ตัดเฉพาะงานที่สำเร็จ`})]}),s.jsx("span",{className:`shrink-0 rounded-full border border-current/40 bg-black/40 px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase ${z.cls}`,children:z.label})]}),s.jsxs("div",{className:"relative z-10 space-y-1",children:[s.jsx("div",{className:"h-2.5 w-full overflow-hidden rounded-full border border-white/10 bg-[#050712]/90",children:s.jsx("div",{className:`h-full rounded-full bg-gradient-to-r transition-all duration-500 ${z.bar}`,style:{width:`${je<=0?3:De}%`}})}),s.jsxs("div",{className:"flex items-center justify-between font-mono text-[9px] text-slate-400",children:[s.jsx("span",{children:"< ฿70 แดง"}),s.jsx("span",{children:"฿70–฿200 อำพัน"}),s.jsx("span",{children:"> ฿200 ทอง–ฟ้า"})]})]}),s.jsxs("div",{className:"relative z-10 grid grid-cols-1 gap-1.5 sm:grid-cols-2",children:[s.jsxs("a",{href:Ve,target:"_blank",rel:"noopener noreferrer",className:"btn-magic-gold nexus-btn-fx flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-3 text-[11px] font-extrabold text-[#050712]",children:[s.jsx(yo,{className:"h-3.5 w-3.5 shrink-0"}),s.jsxs("span",{children:["เติมเงินผ่านบัตรเดบิต (",Ue==="beatapi"?"BEATAPI":"APIMODELS",")"]})]}),s.jsxs("button",{type:"button",onClick:()=>Z(J=>!J),className:"nexus-btn-fx flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#38bdf8]/40 bg-[#38bdf8]/12 px-3 text-[11px] font-bold text-[#e0f2fe]",children:[s.jsx(mb,{className:"h-3.5 w-3.5 shrink-0"}),s.jsx("span",{children:"บันทึก/ซิงก์ยอดที่เติม"})]})]}),s.jsxs("p",{className:"relative z-10 flex items-center gap-1.5 text-[9.5px] leading-snug text-slate-400",children:[s.jsx(wo,{className:"h-3 w-3 shrink-0 text-emerald-400"}),s.jsx("span",{children:"ไม่รับหรือเก็บเลขบัตรในแอป • ชำระตรงที่หน้าผู้ให้บริการอย่างปลอดภัย"})]}),q&&s.jsxs("div",{className:"relative z-10 space-y-2 rounded-2xl border border-[#38bdf8]/30 bg-[#050712]/92 p-3",children:[s.jsxs("div",{className:"grid grid-cols-2 gap-1.5",children:[s.jsx("button",{type:"button",onClick:()=>W("add"),className:`min-h-[34px] rounded-xl border text-[11px] font-bold ${I==="add"?"border-[#ffd700] bg-[#ffd700]/15 text-[#fde68a]":"border-slate-700 bg-black/30 text-slate-400"}`,children:"บวกยอดเติมเพิ่ม"}),s.jsx("button",{type:"button",onClick:()=>W("set"),className:`min-h-[34px] rounded-xl border text-[11px] font-bold ${I==="set"?"border-[#38bdf8] bg-[#38bdf8]/15 text-[#e0f2fe]":"border-slate-700 bg-black/30 text-slate-400"}`,children:"ตั้งยอดคงเหลือจริง"})]}),s.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[s.jsxs("div",{children:[s.jsx("label",{className:"mb-1 block text-[10px] font-semibold text-slate-300",children:"จำนวนเงิน (บาท THB)"}),s.jsx("input",{type:"number",inputMode:"decimal",min:"0",step:"10",value:X,onChange:J=>ae(J.target.value),className:"atelier-input font-mono",placeholder:"350"})]}),s.jsxs("div",{children:[s.jsx("label",{className:"mb-1 block text-[10px] font-semibold text-slate-300",children:"หมายเหตุ (ไม่บังคับ)"}),s.jsx("input",{type:"text",value:fe,onChange:J=>le(J.target.value),className:"atelier-input",placeholder:"เช่น เติมบัตร $10"})]})]}),s.jsxs("button",{type:"button",disabled:ue,onClick:ye,className:"btn-nexus-ice flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl text-xs font-extrabold disabled:opacity-60",children:[ue?s.jsx(Lt,{className:"h-3.5 w-3.5 animate-spin"}):s.jsx(Za,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:ue?"กำลังบันทึก...":"บันทึกลง ASTRAL VAULT Ledger"})]})]}),s.jsxs("div",{className:"relative z-10 border-t border-white/10 pt-2",children:[s.jsxs("button",{type:"button",onClick:()=>R(J=>!J),className:"flex w-full items-center justify-between text-[11px] font-semibold text-slate-300 hover:text-white",children:[s.jsxs("span",{className:"inline-flex items-center gap-1.5",children:[s.jsx(gb,{className:"h-3.5 w-3.5 text-[#38bdf8]"}),s.jsxs("span",{children:["ประวัติการตัดเงินรายคลิป (",oe.length,")"]})]}),$?s.jsx(Xa,{className:"h-3.5 w-3.5"}):s.jsx(Ya,{className:"h-3.5 w-3.5"})]}),$&&s.jsx("div",{className:"mt-2 max-h-44 space-y-1.5 overflow-y-auto pr-0.5",children:oe.length===0?s.jsx("div",{className:"rounded-xl border border-slate-800 bg-black/35 p-2.5 text-center text-[10.5px] text-slate-400",children:"ยังไม่มีรายการตัดเงิน Kling 4.5"}):oe.slice(0,15).map(J=>s.jsxs("div",{className:"flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-[#050712]/80 px-2.5 py-1.5 text-[10px]",children:[s.jsxs("div",{className:"min-w-0",children:[s.jsxs("div",{className:"truncate font-bold text-slate-100",children:[J.episode_code||"KLING"," • ",J.duration_sec,"s ",J.resolution]}),s.jsx("div",{className:"truncate font-mono text-[9px] text-slate-400",children:J.status==="failed_refunded"?"ล้มเหลว (ไม่หักเงิน ฿0)":J.provider.toUpperCase()})]}),s.jsx("span",{className:`shrink-0 font-mono font-bold ${J.status==="failed_refunded"?"text-emerald-300":"text-[#fde68a]"}`,children:g?"✦✦":J.status==="failed_refunded"?"฿0.00":`-฿${Number(J.amount_thb||0).toFixed(2)}`})]},J.id))})]})]})},j1=({effectsEnabled:i})=>{const o=y.useRef(null),u=y.useRef(null),c=y.useRef(null);return y.useEffect(()=>{if(!i)return;let p=0,m=0,x=0,w=0,j=0,v=!0;const g=()=>{x+=(p-x)*.08,w+=(m-w)*.08,o.current&&(o.current.style.transform=`translate3d(${(x*18).toFixed(2)}px, ${(w*14).toFixed(2)}px, 0)`),u.current&&(u.current.style.transform=`translate3d(${(-x*26).toFixed(2)}px, ${(-w*20).toFixed(2)}px, 0)`),Math.abs(p-x)>.002||Math.abs(m-w)>.002?j=window.requestAnimationFrame(g):j=0},h=()=>{!j&&v&&(j=window.requestAnimationFrame(g))},A=q=>{p=(q.clientX/Math.max(1,window.innerWidth)-.5)*2,m=(q.clientY/Math.max(1,window.innerHeight)-.5)*2,h()},K=q=>{q.gamma==null||q.beta==null||(p=Math.max(-1,Math.min(1,q.gamma/32)),m=Math.max(-1,Math.min(1,(q.beta-45)/38)),h())};return window.addEventListener("pointermove",A,{passive:!0}),window.addEventListener("deviceorientation",K,{passive:!0}),()=>{v=!1,j&&window.cancelAnimationFrame(j),window.removeEventListener("pointermove",A),window.removeEventListener("deviceorientation",K)}},[i]),y.useEffect(()=>{if(!i||window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const m=c.current;if(!m)return;const x=m.getContext("2d");if(!x)return;let w=Math.min(1.5,window.devicePixelRatio||1);const j=()=>{w=Math.min(1.5,window.devicePixelRatio||1),m.width=Math.round(window.innerWidth*w),m.height=Math.round(window.innerHeight*w),x.setTransform(w,0,0,w,0,0)};j(),window.addEventListener("resize",j,{passive:!0});const v=[],g=["#ffd700","#38bdf8","#ff8c00","#e0f2fe","#a855f7"];let h=0,A=0,K=performance.now();const q=R=>{const I=Math.min(.05,(R-K)/1e3);K=R,x.clearRect(0,0,window.innerWidth,window.innerHeight);for(let W=v.length-1;W>=0;W--){const X=v[W];if(X.life+=I,X.life>=X.maxLife){v.splice(W,1);continue}X.x+=X.vx*I,X.y+=X.vy*I,X.vx*=.96,X.vy*=.96;const ae=1-X.life/X.maxLife;x.globalAlpha=ae*.85,x.fillStyle=X.color,x.beginPath(),x.arc(X.x,X.y,X.size*ae,0,Math.PI*2),x.fill()}x.globalAlpha=1,v.length>0?A=window.requestAnimationFrame(q):A=0},Z=(R,I)=>{const W=performance.now();if(!(W-h<28)){h=W,v.length>42&&v.splice(0,2);for(let X=0;X<2;X++){const ae=Math.random()*Math.PI*2,fe=16+Math.random()*44;v.push({x:R,y:I,vx:Math.cos(ae)*fe,vy:Math.sin(ae)*fe-10,life:0,maxLife:.48+Math.random()*.25,size:1.4+Math.random()*1.9,color:g[Math.floor(Math.random()*g.length)]})}A||(K=performance.now(),A=window.requestAnimationFrame(q))}},$=R=>Z(R.clientX,R.clientY);return window.addEventListener("pointermove",$,{passive:!0}),()=>{A&&window.cancelAnimationFrame(A),window.removeEventListener("resize",j),window.removeEventListener("pointermove",$)}},[i]),s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:"pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050712]","aria-hidden":"true",children:[s.jsx("div",{className:"absolute inset-0",style:{background:"linear-gradient(175deg, #050712 0%, #0b1026 54%, #050712 100%)"}}),s.jsx("div",{className:`absolute -left-24 -top-28 h-[420px] w-[420px] rounded-full blur-[130px] ${i?"nexus-aurora-drift-a":""}`,style:{background:"rgba(56, 189, 248, 0.16)"}}),s.jsx("div",{className:`absolute -right-24 top-12 h-[440px] w-[440px] rounded-full blur-[140px] ${i?"nexus-aurora-drift-b":""}`,style:{background:"rgba(255, 215, 0, 0.12)"}}),s.jsx("div",{className:`absolute bottom-[-110px] left-1/3 h-[340px] w-[460px] rounded-full blur-[140px] ${i?"nexus-aurora-drift-a":""}`,style:{background:"rgba(168, 85, 247, 0.12)"}}),s.jsx("div",{ref:o,className:"absolute -right-28 -top-24 opacity-[0.14] will-change-transform",children:s.jsxs("svg",{viewBox:"0 0 420 420",className:`h-[380px] w-[380px] sm:h-[520px] sm:w-[520px] ${i?"animate-[orbSpinCW_96s_linear_infinite]":""}`,fill:"none",children:[s.jsx("circle",{cx:"210",cy:"210",r:"196",stroke:"#ffd700",strokeWidth:"1",strokeDasharray:"18 10 4 10"}),s.jsx("circle",{cx:"210",cy:"210",r:"158",stroke:"#38bdf8",strokeWidth:"0.9",strokeDasharray:"5 9"}),s.jsx("circle",{cx:"210",cy:"210",r:"118",stroke:"#a855f7",strokeWidth:"0.8"}),s.jsx("polygon",{points:"210,32 364,300 56,300",stroke:"#ffd700",strokeOpacity:"0.45",strokeWidth:"0.8"}),s.jsx("polygon",{points:"210,388 364,120 56,120",stroke:"#38bdf8",strokeOpacity:"0.4",strokeWidth:"0.8"})]})}),s.jsx("div",{ref:u,className:"absolute -bottom-32 -left-24 opacity-[0.12] will-change-transform",children:s.jsxs("svg",{viewBox:"0 0 360 360",className:`h-[320px] w-[320px] sm:h-[440px] sm:w-[440px] ${i?"animate-[orbSpinCCW_82s_linear_infinite]":""}`,fill:"none",children:[s.jsx("circle",{cx:"180",cy:"180",r:"164",stroke:"#38bdf8",strokeWidth:"1",strokeDasharray:"12 12"}),s.jsx("circle",{cx:"180",cy:"180",r:"126",stroke:"#ffd700",strokeWidth:"0.8",strokeDasharray:"3 8"}),s.jsx("path",{d:"M180 12V348M12 180H348M60 60L300 300M300 60L60 300",stroke:"#a855f7",strokeOpacity:"0.35",strokeWidth:"0.7"})]})})]}),i&&s.jsx("canvas",{ref:c,className:"pointer-events-none fixed inset-0 z-[45]","aria-hidden":"true"})]})},E1=({progress:i,phaseLabel:o,done:u,soundEnabled:c,onFinish:p})=>{const[m,x]=y.useState(!1);y.useEffect(()=>{if(!u||m)return;x(!0),c&&(gu(),qb());const h=window.setTimeout(()=>p(),480);return()=>window.clearTimeout(h)},[u,m,p,c]);const w=Math.max(0,Math.min(100,Math.round(i))),j=92,v=2*Math.PI*j,g=v*(1-w/100);return s.jsxs("div",{role:"status","aria-label":"กำลังเปิดระบบ Celestial Arcane Nexus",className:`fixed inset-0 z-[9990] flex flex-col items-center justify-center overflow-hidden bg-[#050712] px-6 text-center transition-all duration-500 ${m?"pointer-events-none scale-110 opacity-0":"opacity-100"}`,children:[s.jsx("div",{className:"pointer-events-none absolute inset-0",style:{background:"radial-gradient(circle at 50% 45%, rgba(56,189,248,0.18) 0%, rgba(168,85,247,0.12) 34%, rgba(5,7,18,0.96) 72%)"}}),s.jsxs("div",{className:"relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72",children:[s.jsxs("svg",{viewBox:"0 0 260 260",className:"absolute inset-0 h-full w-full",style:{animation:"orbSpinCW 16s linear infinite"},"aria-hidden":"true",children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:"stargateGold",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[s.jsx("stop",{offset:"0%",stopColor:"#ffd700"}),s.jsx("stop",{offset:"50%",stopColor:"#ff8c00"}),s.jsx("stop",{offset:"100%",stopColor:"#38bdf8"})]})}),s.jsx("circle",{cx:"130",cy:"130",r:"122",fill:"none",stroke:"url(#stargateGold)",strokeWidth:"1.8",strokeDasharray:"32 10 8 12"}),s.jsx("circle",{cx:"130",cy:"130",r:"110",fill:"none",stroke:"#ffd700",strokeOpacity:"0.28",strokeWidth:"0.9",strokeDasharray:"4 6"}),[0,60,120,180,240,300].map(h=>s.jsx("g",{transform:`rotate(${h} 130 130)`,children:s.jsx("polygon",{points:"130,3 134,12 126,12",fill:"#ffd700",opacity:"0.9"})},h))]}),s.jsxs("svg",{viewBox:"0 0 220 220",className:"absolute inset-5 h-[calc(100%-40px)] w-[calc(100%-40px)]",style:{animation:"orbSpinCCW 11s linear infinite"},"aria-hidden":"true",children:[s.jsx("circle",{cx:"110",cy:"110",r:"96",fill:"none",stroke:"#38bdf8",strokeOpacity:"0.58",strokeWidth:"1.3",strokeDasharray:"18 8 6 10"}),s.jsx("rect",{x:"44",y:"44",width:"132",height:"132",fill:"none",stroke:"#a855f7",strokeOpacity:"0.38",strokeWidth:"0.9"}),s.jsx("rect",{x:"44",y:"44",width:"132",height:"132",fill:"none",stroke:"#ffd700",strokeOpacity:"0.35",strokeWidth:"0.9",transform:"rotate(45 110 110)"})]}),s.jsxs("svg",{viewBox:"0 0 210 210",className:"absolute inset-6 h-[calc(100%-48px)] w-[calc(100%-48px)] -rotate-90","aria-hidden":"true",children:[s.jsx("circle",{cx:"105",cy:"105",r:j,fill:"none",stroke:"rgba(148,163,184,0.16)",strokeWidth:"4"}),s.jsx("circle",{cx:"105",cy:"105",r:j,fill:"none",stroke:"url(#stargateGold)",strokeWidth:"4.5",strokeLinecap:"round",strokeDasharray:v,strokeDashoffset:g,style:{transition:"stroke-dashoffset 0.25s ease-out",filter:"drop-shadow(0 0 8px rgba(56,189,248,0.65))"}})]}),s.jsxs("div",{className:"relative z-10 flex flex-col items-center",children:[s.jsxs("span",{className:"font-mono text-3xl font-extrabold tracking-tight text-white drop-shadow-[0_0_16px_rgba(255,215,0,0.55)]",children:[w,"%"]}),s.jsx("span",{className:"mt-0.5 font-mono text-[9.5px] font-bold tracking-[0.2em] text-[#38bdf8]",children:"STARGATE BOOT"})]})]}),s.jsxs("div",{className:"mt-5 max-w-xs space-y-1.5",children:[s.jsx("div",{className:"font-display-arcane bg-gradient-to-r from-[#ffd700] via-white to-[#38bdf8] bg-clip-text text-xl font-bold tracking-[0.14em] text-transparent sm:text-2xl",children:"ANIDIRECTOR OS"}),s.jsxs("div",{className:"inline-flex items-center gap-1.5 rounded-full border border-[#ffd700]/35 bg-[#0b1026]/85 px-3 py-0.5 font-mono text-[10px] font-semibold text-[#fde68a]",children:[s.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-[#38bdf8]"}),s.jsxs("span",{children:["CELESTIAL NEXUS • v",La]})]}),s.jsx("p",{className:"pt-1 text-xs text-slate-300",children:o})]})]})},A1=({open:i,modalEndpoint:o,modalApiKey:u,wallet:c,devMode:p,soundEnabled:m,legacyRenderSlot:x,onClose:w,onChangeModalEndpoint:j,onChangeModalApiKey:v,onToggleDevMode:g,onWalletUpdated:h,onNotify:A})=>{const[K,q]=y.useState(!1),[Z,$]=y.useState(!1),[R,I]=y.useState(!1),[W,X]=y.useState(""),[ae,fe]=y.useState(""),[le,ue]=y.useState(""),[Re,Te]=y.useState(""),[Fe,Oe]=y.useState((c==null?void 0:c.provider)||"apimodels"),[xe,Me]=y.useState(""),[Le,ee]=y.useState(!1),[ce,se]=y.useState("keys");if(y.useEffect(()=>{if(!i){q(!1),X(""),Te(""),I(!1),ue("");return}$(!zb()),c!=null&&c.provider&&Oe(c.provider)},[i,c==null?void 0:c.provider]),!i)return null;async function je(_){if(Z){try{const Y=await Ib(_);ue(Y),q(!0),$(!1),X(""),m&&xu(),A("ok","ตั้งรหัส PIN Engine Vault สำเร็จ — เก็บ Recovery Code ไว้ด้วย!")}catch(Y){Te(Y instanceof Error?Y.message:"ตั้งรหัสไม่สำเร็จ")}return}await Gb(_)?(q(!0),X(""),Te(""),m&&xu()):(Te("รหัส PIN ไม่ถูกต้อง ลองอีกครั้ง"),X(""),m&&Fr())}function ie(_){if(W.length>=4)return;const z=W+_;X(z),Te(""),m&&Xb(z.length-1),z.length===4&&window.setTimeout(()=>je(z),120)}async function Ue(){await Pb(ae)?($(!0),I(!1),fe(""),Te(""),A("ok","รีเซ็ต PIN สำเร็จ — กรุณาตั้งรหัส 4 หลักใหม่")):(Te("Recovery Code ไม่ถูกต้อง"),m&&Fr())}async function Ve(_=!1){if(!_&&xe.trim().length<8){A("err","กรุณาวาง Kling API Key ที่ถูกต้อง (อย่างน้อย 8 ตัวอักษร)");return}ee(!0);try{const z=await Ob(o,{provider:Fe,api_key:_?"":xe.trim(),clear:_},u);h(z.wallet),Me(""),A("ok",_?"ลบ Kling API Key ออกจาก Modal Volume แล้ว":`บันทึกคีย์ ${Fe.toUpperCase()} (${z.kling_api_key.masked}) ลง Modal Volume แล้ว!`)}catch(z){A("err",z instanceof Error?z.message:"บันทึกคีย์ไม่สำเร็จ")}finally{ee(!1)}}const De=c==null?void 0:c.kling_api_key;return Rn.createPortal(s.jsxs("div",{className:"fixed inset-0 z-[9994] flex items-center justify-center p-3",children:[s.jsx("div",{className:"absolute inset-0 bg-[#02040a]/88 backdrop-blur-lg",onClick:w}),s.jsxs("div",{role:"dialog","aria-modal":"true","aria-label":"PIN-Locked Hidden Engine Vault",className:`nexus-popover relative z-10 max-h-[92vh] w-full overflow-y-auto rounded-3xl p-4 sm:p-5 ${K&&ce==="legacy"?"max-w-2xl":"max-w-sm"}`,children:[s.jsx(za,{colorClass:"text-[#a855f7]/70"}),s.jsxs("div",{className:"flex items-center justify-between gap-2 border-b border-white/10 pb-3",children:[s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx("div",{className:"flex h-8 w-8 items-center justify-center rounded-xl border border-[#a855f7]/50 bg-[#a855f7]/15 text-[#d8b4fe]",children:K?s.jsx(bb,{className:"h-4 w-4"}):s.jsx(yb,{className:"h-4 w-4"})}),s.jsxs("div",{children:[s.jsx("div",{className:"font-mono text-[9px] font-bold tracking-[0.18em] text-[#a855f7]",children:"HIDDEN ENGINE VAULT"}),s.jsx("h3",{className:"text-sm font-extrabold text-white",children:K?"คลังตั้งค่า API Key & Engine ภายใน":Z?"ตั้งรหัส PIN 4 หลักครั้งแรก":"ใส่รหัส PIN เพื่อปลดล็อก"})]})]}),s.jsx("button",{type:"button",onClick:w,"aria-label":"ปิด Engine Vault",className:"flex h-8 w-8 items-center justify-center rounded-full border border-slate-700 bg-[#0b1026] text-slate-300",children:s.jsx(Fa,{className:"h-4 w-4"})})]}),K?s.jsxs("div",{className:"space-y-3 pt-3",children:[le&&s.jsxs("div",{className:"space-y-1.5 rounded-2xl border border-[#ffd700]/55 bg-[#ffd700]/10 p-3 text-left",children:[s.jsx("div",{className:"text-[10.5px] font-bold text-[#fde68a]",children:"บันทึก Recovery Code นี้ไว้ (แสดงครั้งเดียว):"}),s.jsxs("div",{className:"flex items-center justify-between gap-2",children:[s.jsx("code",{className:"font-mono text-sm font-extrabold tracking-wider text-white",children:le}),s.jsxs("button",{type:"button",onClick:()=>{var _;(_=navigator.clipboard)==null||_.writeText(le),A("ok","คัดลอก Recovery Code แล้ว")},className:"inline-flex items-center gap-1 rounded-lg border border-[#ffd700]/40 bg-black/40 px-2 py-1 text-[10px] font-bold text-[#ffd700]",children:[s.jsx(kn,{className:"h-3 w-3"}),"คัดลอก"]})]})]}),s.jsxs("div",{className:"grid grid-cols-2 gap-1.5",children:[s.jsxs("button",{type:"button",onClick:()=>se("keys"),className:`flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border text-[11px] font-bold ${ce==="keys"?"border-[#ffd700] bg-[#ffd700]/15 text-[#fde68a]":"border-slate-700 bg-black/40 text-slate-400"}`,children:[s.jsx(Tu,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:"API Key & Modal"})]}),s.jsxs("button",{type:"button",onClick:()=>se("legacy"),className:`flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border text-[11px] font-bold ${ce==="legacy"?"border-[#38bdf8] bg-[#38bdf8]/15 text-[#e0f2fe]":"border-slate-700 bg-black/40 text-slate-400"}`,children:[s.jsx(Au,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:"Legacy Open-Source"})]})]}),ce==="keys"?s.jsxs("div",{className:"space-y-3 text-left",children:[s.jsxs("div",{className:"space-y-2 rounded-2xl border border-[#ffd700]/30 bg-[#050712]/90 p-3",children:[s.jsxs("div",{className:"flex items-center justify-between gap-2",children:[s.jsx("span",{className:"text-xs font-bold text-[#fde68a]",children:"Kling 4.5 API Key"}),De!=null&&De.configured?s.jsxs("span",{className:"inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 font-mono text-[9px] font-bold text-emerald-200",children:[s.jsx(ul,{className:"h-2.5 w-2.5"}),De.masked]}):s.jsx("span",{className:"rounded-full bg-amber-500/20 px-2 py-0.5 font-mono text-[9px] font-bold text-amber-200",children:"ยังไม่ได้ตั้งค่า"})]}),s.jsx("div",{className:"grid grid-cols-2 gap-1.5",children:["apimodels","beatapi"].map(_=>s.jsx("button",{type:"button",onClick:()=>Oe(_),className:`min-h-[34px] rounded-xl border text-[10.5px] font-bold ${Fe===_?"border-[#38bdf8] bg-[#38bdf8]/18 text-[#e0f2fe]":"border-slate-700 bg-black/40 text-slate-400"}`,children:_==="apimodels"?"APIMODELS (แนะนำ)":"BeatAPI (สำรอง)"},_))}),s.jsx("input",{type:"password",autoComplete:"off",value:xe,onChange:_=>Me(_.target.value),placeholder:`วาง API Key ของ ${Fe.toUpperCase()}...`,className:"atelier-input font-mono"}),s.jsxs("div",{className:"flex gap-1.5",children:[s.jsxs("button",{type:"button",disabled:Le,onClick:()=>Ve(!1),className:"btn-magic-gold flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-xl text-[11px] font-extrabold text-[#050712] disabled:opacity-60",children:[Le?s.jsx(Lt,{className:"h-3.5 w-3.5 animate-spin"}):s.jsx(Nb,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:"บันทึกลง Modal Volume"})]}),(De==null?void 0:De.configured)&&De.source==="modal_volume"&&s.jsx("button",{type:"button",disabled:Le,onClick:()=>Ve(!0),"aria-label":"ลบ API Key",className:"flex h-[38px] w-[38px] items-center justify-center rounded-xl border border-rose-500/40 bg-rose-500/15 text-rose-300",children:s.jsx(os,{className:"h-3.5 w-3.5"})})]}),s.jsx("p",{className:"text-[9.5px] leading-snug text-slate-400",children:"คีย์จะถูกเก็บแบบส่วนตัวบน Modal Volume (`anidirector-outputs/.kling_secret.json`) ไม่ขึ้น GitHub และแสดงแบบปิดบัง `sk-••••` เท่านั้น"})]}),s.jsxs("div",{className:"space-y-2 rounded-2xl border border-slate-700/70 bg-[#050712]/80 p-3",children:[s.jsx("label",{className:"block text-[11px] font-bold text-slate-200",children:"Modal Endpoint URL"}),s.jsx("input",{type:"url",value:o,onChange:_=>j(_.target.value),className:"atelier-input font-mono text-[10.5px]"}),s.jsx("label",{className:"block text-[10px] font-semibold text-slate-400",children:"Modal Bearer Token (เว้นว่างได้หากไม่ได้ล็อก endpoint)"}),s.jsx("input",{type:"password",value:u,onChange:_=>v(_.target.value),placeholder:"Optional Bearer token",className:"atelier-input font-mono text-[10.5px]"}),s.jsxs("button",{type:"button",onClick:g,className:`flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-xl border text-[11px] font-bold ${p?"border-[#ffd700] bg-[#ffd700]/15 text-[#fde68a]":"border-slate-700 bg-black/30 text-slate-300"}`,children:[s.jsx(Eu,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:p?"ปิดโหมดนักพัฒนา (Raw FFmpeg)":"เปิดโหมดนักพัฒนา (Raw FFmpeg)"})]})]})]}):s.jsxs("div",{className:"space-y-2",children:[s.jsx("p",{className:"text-[10.5px] text-slate-300",children:"เครื่องยนต์ Open-Source สำรอง (Wan 2.2 A14B / AniSora V3.2 / LTX-2.5 22B / ComfyUI Cinema)"}),x]})]}):s.jsx("div",{className:"space-y-4 pt-4 text-center",children:R?s.jsxs("div",{className:"space-y-3 text-left",children:[s.jsx("label",{className:"block text-xs font-semibold text-slate-200",children:"ใส่ Recovery Code (รูปแบบ NEXUS-XXXX-XXXX)"}),s.jsx("input",{type:"text",value:ae,onChange:_=>fe(_.target.value),placeholder:"NEXUS-ABCD-1234",className:"atelier-input font-mono uppercase"}),Re&&s.jsx("p",{className:"text-xs text-rose-300",children:Re}),s.jsx("button",{type:"button",onClick:Ue,className:"btn-nexus-ice min-h-[42px] w-full rounded-xl text-xs font-bold",children:"รีเซ็ต PIN ด้วย Recovery Code"}),s.jsx("button",{type:"button",onClick:()=>I(!1),className:"w-full text-[11px] text-slate-400 underline",children:"กลับหน้ากด PIN"})]}):s.jsxs(s.Fragment,{children:[s.jsx("p",{className:"text-[11px] text-slate-300",children:Z?"รหัส PIN จะถูกแฮชแบบ SHA-256 เก็บไว้เฉพาะบนเครื่องนี้เท่านั้น":"แตะตัวเลข 4 หลักเพื่อเข้าสู่ห้องเครื่องและตั้งค่า Kling API Key"}),s.jsx("div",{className:"flex items-center justify-center gap-3 py-1",children:[0,1,2,3].map(_=>s.jsx("span",{className:`h-4 w-4 rounded-full border transition-all ${_<W.length?"scale-110 border-[#ffd700] bg-[#ffd700] shadow-[0_0_12px_#ffd700]":"border-[#38bdf8]/45 bg-[#050712]"}`},_))}),Re&&s.jsx("p",{className:"text-xs font-semibold text-rose-300",children:Re}),s.jsxs("div",{className:"mx-auto grid max-w-[248px] grid-cols-3 gap-2.5",children:[["1","2","3","4","5","6","7","8","9"].map(_=>s.jsx("button",{type:"button",onClick:()=>ie(_),className:"nexus-btn-fx flex h-14 items-center justify-center rounded-2xl border border-[#38bdf8]/25 bg-[#0b1026]/90 font-mono text-xl font-bold text-white hover:border-[#ffd700]/60",children:_},_)),s.jsx("button",{type:"button",onClick:()=>X(""),"aria-label":"ล้างรหัส",className:"nexus-btn-fx flex h-14 items-center justify-center rounded-2xl border border-slate-800 bg-[#050712] text-slate-400",children:s.jsx(F0,{className:"h-4 w-4"})}),s.jsx("button",{type:"button",onClick:()=>ie("0"),className:"nexus-btn-fx flex h-14 items-center justify-center rounded-2xl border border-[#38bdf8]/25 bg-[#0b1026]/90 font-mono text-xl font-bold text-white hover:border-[#ffd700]/60",children:"0"}),s.jsx("button",{type:"button",onClick:()=>X(_=>_.slice(0,-1)),"aria-label":"ลบตัวเลขล่าสุด",className:"nexus-btn-fx flex h-14 items-center justify-center rounded-2xl border border-slate-800 bg-[#050712] text-slate-300",children:s.jsx(_b,{className:"h-4 w-4"})})]}),!Z&&s.jsx("button",{type:"button",onClick:()=>I(!0),className:"text-[11px] text-[#38bdf8] underline",children:"ลืม PIN? ใช้ Recovery Code"})]})})]})]}),document.body)},T1={"21:9":21/9,"16:9":16/9,"4:3":4/3,"1:1":1,"3:4":3/4,"9:16":9/16};async function Lr(i,o){if(!i.type.startsWith("image/"))throw new Error("กรุณาอัปโหลดไฟล์รูปภาพ (JPG / PNG / WebP)");const u=await new Promise((R,I)=>{const W=new FileReader;W.onload=()=>R(String(W.result)),W.onerror=()=>I(new Error("อ่านไฟล์รูปภาพไม่สำเร็จ")),W.readAsDataURL(i)}),c=await new Promise((R,I)=>{const W=new Image;W.onload=()=>R(W),W.onerror=()=>I(new Error("ไม่สามารถประมวลผลรูปภาพนี้ได้")),W.src=u});if(c.naturalWidth<300||c.naturalHeight<300)throw new Error("รูปภาพต้องมีขนาดอย่างน้อย 300 × 300 px ตามเงื่อนไข Kling 4.5 Preview");const p=c.naturalWidth/c.naturalHeight,m=T1[o];let x=c.naturalWidth,w=c.naturalHeight,j=0,v=0;p>m?(x=Math.round(c.naturalHeight*m),j=Math.round((c.naturalWidth-x)/2)):p<m&&(w=Math.round(c.naturalWidth/m),v=Math.round((c.naturalHeight-w)/2));const g=1280;let h=x,A=w;if(Math.max(h,A)>g){const R=g/Math.max(h,A);h=Math.max(300,Math.round(h*R)),A=Math.max(300,Math.round(A*R))}const K=document.createElement("canvas");K.width=h,K.height=A;const q=K.getContext("2d");if(!q)throw new Error("เบราว์เซอร์ไม่รองรับ Canvas สำหรับปรับขนาดภาพ");q.imageSmoothingEnabled=!0,q.imageSmoothingQuality="high",q.drawImage(c,j,v,x,w,0,0,h,A);const Z=K.toDataURL("image/jpeg",.88),$=Math.round(Z.length*3/4/1024);return{dataUrl:Z,width:h,height:A,sizeKb:$,ratioLabel:o==="adaptive"?`${h}:${A}`:o}}const cu=[{id:"theatrical_anime",label:"Theatrical Anime",subtitle:"แสงทองโรงหนัง • เต็มจอ 9:16 ไร้ขอบดำ",config:{preset:"theatrical_anime",jLCut:!0,jLCutSec:.8,transition:"hard_cut",transitionSec:.3,speedRampFreeze:!1,colorGrade:"shinkai_golden",highlightRollOff:!0,softBloom:!0,fineFilmGrain:!0,anamorphicVignette:!0,strategicSilenceDrop:!1,strategicSilenceSec:1.5,enableFoleySfx:!0,foleyEngine:"mmaudio_v2",perShotFoley:!0,foleyPrompt:"",enableAceBgm:!0,bgmPrompt:"",dynamicAudioCurve:!0,autoDucking:!0,loudnorm14Lufs:!0,cinematicLetterbox:!1,endingMode:"poetic_overlay",overlayDurationSec:3,overlayPosition:"auto",overlayLineByLine:!0,includeEndCard:!1,endCardDurationSec:5,aiUpscale1080p:!0,upscaleModel:"realesr-animevideov3",autoSaveToDrive:!1,resolution:"1080p"}},{id:"high_impact_action",label:"High-Impact Action",subtitle:"แฟลชตัดไว • ฟรีซจุดปะทะ",config:{preset:"high_impact_action",jLCut:!0,jLCutSec:.5,transition:"white_flash",transitionSec:.25,speedRampFreeze:!0,colorGrade:"ufotable_high_contrast",highlightRollOff:!0,softBloom:!0,fineFilmGrain:!0,anamorphicVignette:!0,strategicSilenceDrop:!1,strategicSilenceSec:1,enableFoleySfx:!0,foleyEngine:"mmaudio_v2",perShotFoley:!0,foleyPrompt:"",enableAceBgm:!0,bgmPrompt:"",dynamicAudioCurve:!0,autoDucking:!0,loudnorm14Lufs:!0,cinematicLetterbox:!1,endingMode:"poetic_overlay",overlayDurationSec:3,overlayPosition:"auto",overlayLineByLine:!0,includeEndCard:!1,endCardDurationSec:4,aiUpscale1080p:!0,upscaleModel:"realesr-animevideov3",autoSaveToDrive:!1,resolution:"1080p"}},{id:"emotional_slow_burn",label:"Emotional Slow-Burn",subtitle:"ละมุนอารมณ์ • เฟดบทประพันธ์ซึ้ง",config:{preset:"emotional_slow_burn",jLCut:!0,jLCutSec:1.3,transition:"dip_to_black",transitionSec:.5,speedRampFreeze:!1,colorGrade:"ghibli_warm",highlightRollOff:!0,softBloom:!0,fineFilmGrain:!0,anamorphicVignette:!0,strategicSilenceDrop:!1,strategicSilenceSec:2,enableFoleySfx:!0,foleyEngine:"mmaudio_v2",perShotFoley:!0,foleyPrompt:"",enableAceBgm:!0,bgmPrompt:"",dynamicAudioCurve:!0,autoDucking:!0,loudnorm14Lufs:!0,cinematicLetterbox:!1,endingMode:"poetic_overlay",overlayDurationSec:3,overlayPosition:"auto",overlayLineByLine:!0,includeEndCard:!1,endCardDurationSec:6,aiUpscale1080p:!0,upscaleModel:"realesr-animevideov3",autoSaveToDrive:!1,resolution:"1080p"}},{id:"ai_short_drama",label:"AI Short Drama",subtitle:"ตัดคมเล่าเรื่อง • คอนทราสต์เข้ม",config:{preset:"ai_short_drama",jLCut:!0,jLCutSec:.9,transition:"hard_cut",transitionSec:.2,speedRampFreeze:!1,colorGrade:"apocalyptic_midnight",highlightRollOff:!0,softBloom:!1,fineFilmGrain:!0,anamorphicVignette:!0,strategicSilenceDrop:!1,strategicSilenceSec:1.2,enableFoleySfx:!0,foleyEngine:"mmaudio_v2",perShotFoley:!0,foleyPrompt:"",enableAceBgm:!0,bgmPrompt:"",dynamicAudioCurve:!0,autoDucking:!0,loudnorm14Lufs:!0,cinematicLetterbox:!1,endingMode:"poetic_overlay",overlayDurationSec:3,overlayPosition:"auto",overlayLineByLine:!0,includeEndCard:!1,endCardDurationSec:5,aiUpscale1080p:!0,upscaleModel:"realesr-general-x4v3",autoSaveToDrive:!1,resolution:"1080p"}}],Su=[{id:"hard_cut",label:"Hard Cut",xfade:"concat"},{id:"white_flash",label:"White Flash",xfade:"fadewhite"},{id:"dip_to_black",label:"Dip to Black",xfade:"fadeblack"},{id:"cross_dissolve",label:"Cross Dissolve",xfade:"fade"},{id:"whip_zoom",label:"Whip Zoom",xfade:"zoomin"}],Nu=[{id:"shinkai_golden",label:"Shinkai Golden",desc:"ฟ้าคราม + แสงอาทิตย์ทอง",swatch:"linear-gradient(135deg, #2563EB 0%, #F59E0B 60%, #FDE68A 100%)",ffmpeg:"eq=contrast=1.08:saturation=1.28:brightness=0.02,colorbalance=rs=0.06:gs=0.02:bs=-0.05:rh=0.09:gh=0.03:bh=-0.06"},{id:"apocalyptic_midnight",label:"Apocalyptic Midnight",desc:"ราตรีน้ำเงินเข้มดราม่า",swatch:"linear-gradient(135deg, #090D1F 0%, #1E3A8A 55%, #38BDF8 100%)",ffmpeg:"eq=contrast=1.18:saturation=0.88:brightness=-0.04,colorbalance=rs=-0.07:gs=-0.02:bs=0.09:rm=-0.04:bm=0.07"},{id:"ghibli_warm",label:"Ghibli Warm",desc:"อุ่นนุ่มสบายตาแนวฟิล์ม",swatch:"linear-gradient(135deg, #78350F 0%, #D97706 55%, #FEF3C7 100%)",ffmpeg:"eq=contrast=1.02:saturation=1.12:brightness=0.03,colorbalance=rs=0.04:gs=0.03:bs=-0.03:rh=0.05:gh=0.03:bh=-0.02"},{id:"ufotable_high_contrast",label:"Ufotable High-Contrast",desc:"คอนทราสต์คม แสงเอฟเฟกต์จัด",swatch:"linear-gradient(135deg, #18181B 0%, #7C3AED 50%, #F43F5E 100%)",ffmpeg:"eq=contrast=1.24:saturation=1.22:brightness=-0.02,colorbalance=rs=0.02:gs=0.0:bs=0.04:rh=0.06:gh=0.02:bh=0.05"}];function Dn(i){return i.trim().replace(/\/+$/,"").replace(/\/(health|generate|render-cut)(\/.*)?$/i,"")}function k1(i,o,u){const c=Math.max(1,o),p=i.resolution==="1080p"?1080:720,m=i.resolution==="1080p"?1920:1280,x=Su.find($=>$.id===i.transition)||Su[0],w=Nu.find($=>$.id===i.colorGrade)||Nu[0],j=Array.from({length:c},($,R)=>`-i shot_${String(R+1).padStart(2,"0")}.mp4`).join(" "),v=[],g=[];if(i.speedRampFreeze&&v.push("setpts=0.94*PTS,tpad=stop_mode=clone:stop_duration=0.35"),v.push(w.ffmpeg),i.softBloom&&v.push("split[vb1][vb2];[vb2]gblur=sigma=8[vblur];[vb1][vblur]blend=all_mode=screen:all_opacity=0.10"),i.fineFilmGrain&&v.push("noise=alls=5:allf=t+u"),i.anamorphicVignette&&v.push("vignette=PI/4.8"),i.cinematicLetterbox){const $=Math.round(m*.085);v.push(`drawbox=x=0:y=0:w=iw:h=${$}:color=black:t=fill,drawbox=x=0:y=ih-${$}:w=iw:h=${$}:color=black:t=fill`)}const h=c>1?x.id==="hard_cut"?`[0:v][1:v]concat=n=${c}:v=1:a=1[vst][ast]`:`[0:v][1:v]xfade=transition=${x.xfade}:duration=${i.transitionSec.toFixed(2)}:offset=AUTO[vst];[0:a][1:a]acrossfade=d=${(i.jLCut?i.jLCutSec:i.transitionSec).toFixed(2)}:c1=tri:c2=tri[ast]`:`[0:v]scale=${p}:${m}:force_original_aspect_ratio=increase,crop=${p}:${m},fps=24[vst]`;i.autoDucking&&g.push("[bgm][vo_sc]sidechaincompress=threshold=0.06:ratio=3.5:attack=30:release=350"),i.strategicSilenceDrop&&g.push(`volume=enable='between(t,PEAK_START,PEAK_START+${i.strategicSilenceSec.toFixed(1)})':volume=0.008`),i.loudnorm14Lufs&&g.push("loudnorm=I=-14:TP=-1.0:LRA=11,afade=t=out:st=END-1.2:d=1.2");const A=i.aiUpscale1080p?` \\
  # + GPU Real-ESRGAN (${i.upscaleModel}) cover-crop -> 1080x1920 @ 24fps (0px black bars)`:"",K=i.enableFoleySfx||i.enableAceBgm?` \\
  # + Real Neural Audio: ${[i.enableFoleySfx?"HunyuanVideo-Foley-XL":"",i.enableAceBgm?"ACE-Step 1.5 Base (>=28 steps)":""].filter(Boolean).join(" + ")}`:"",q=(u==null?void 0:u.mode)||i.endingMode||(i.includeEndCard?"dedicated_end_card":"poetic_overlay"),Z=q==="poetic_overlay"?` \\
  # + Poetic Overlay (${((u==null?void 0:u.overlay_duration_sec)||i.overlayDurationSec||2.8).toFixed(1)}s over final moving frames, above Safe Zone 20%)`:q==="dedicated_end_card"?` \\
  # + Dedicated End Card 9:16 (${i.endCardDurationSec}s, real font raised 62%-72%, "${((u==null?void 0:u.verse)||"").replace(/\n/g," ").slice(0,40)}") concat`:"";return[`ffmpeg -y ${j}${i.autoDucking||i.enableAceBgm?" -stream_loop -1 -i bgm.flac":""} \\`,`  -filter_complex "${h}; \\`,`    [vst]${v.join(",")},format=yuv420p[vfinal]; \\`,`    [ast]${g.length?g.join(","):"anull"}[afinal]" \\`,`  -map "[vfinal]" -map "[afinal]" -r 24 -s ${p}x${m} \\`,"  -c:v libx264 -preset medium -crf 18 -c:a aac -ar 44100 -b:a 192k \\",`  -movflags +faststart master_directors_cut_${i.resolution}.mp4${A}${K}${Z}`].join(`
`)}async function du(i){if(!i)return"";if(/^(data:|https?:)/i.test(i))return i;const o=await fetch(i);if(!o.ok)throw new Error(`อ่านไฟล์ไม่สำเร็จ (${o.status})`);const u=await o.blob();return new Promise((c,p)=>{const m=new FileReader;m.onload=()=>c(String(m.result||"")),m.onerror=()=>p(new Error("แปลงไฟล์เป็น Base64 ไม่สำเร็จ")),m.readAsDataURL(u)})}function xo(i,o,u=!1,c=""){const p=Dn(i),m=encodeURIComponent(o),x=new URLSearchParams;u&&x.set("download","1"),c.trim()&&x.set("token",c.trim());const w=x.toString();return`${p}/outputs/${m}${w?`?${w}`:""}`}function bo(i,o,u=""){const c=String(o||"").trim();if(!c)return"";if(c.startsWith("data:"))return c;const p=/^https?:\/\//i.test(c)?c:`${i}${c.startsWith("/")?"":"/"}${c}`;if(u.trim()&&!/[?&]token=/.test(p)){const m=p.includes("?")?"&":"?";return`${p}${m}token=${encodeURIComponent(u.trim())}`}return p}async function nh(i,o=""){const u=Dn(i);if(!u||!/^https?:\/\//i.test(u))throw new Error("ยังไม่ได้ตั้งค่า Modal Endpoint URL");const c={};o.trim()&&(c.Authorization=`Bearer ${o.trim()}`);const p=await fetch(`${u}/outputs?_t=${Date.now()}`,{method:"GET",headers:c,cache:"no-store"}),m=await p.text();let x={};try{x=JSON.parse(m)}catch{throw new Error(`Modal /outputs ตอบกลับไม่ใช่ JSON (HTTP ${p.status}): ${m.slice(0,200)}`)}if(!p.ok||x.ok===!1)throw new Error(String(x.error||`Modal /outputs HTTP ${p.status}`));return{outputs:(Array.isArray(x.outputs)?x.outputs:[]).filter(v=>v&&typeof v.filename=="string"&&v.filename.trim()).map(v=>{const g=String(v.filename);return{filename:g,episodeCode:String(v.episode_code||v.episodeCode||""),preset:String(v.preset||""),resolution:String(v.resolution||"1080x1920"),fps:Number(v.fps||24),durationSec:Number(v.duration_sec||v.durationSec||0),sizeBytes:Number(v.size_bytes||v.sizeBytes||0),createdAt:String(v.created_at||v.createdAt||""),upscaleEngine:v.upscale_engine?String(v.upscale_engine):void 0,endCardFontUsed:v.end_card_font_used?String(v.end_card_font_used):void 0,appliedFx:Array.isArray(v.applied_fx)?v.applied_fx:void 0,streamUrl:v.stream_url?bo(u,String(v.stream_url),o):xo(u,g,!1,o),downloadUrl:v.download_url?bo(u,String(v.download_url),o):xo(u,g,!0,o)}}),volume:String(x.volume||"anidirector-outputs"),syncedAt:new Date().toISOString()}}async function C1(i,o,u){const c=Dn(i);if(!c||!/^https?:\/\//i.test(c))throw new Error("ยังไม่ได้ตั้งค่า Modal Endpoint URL");const p={};o.trim()&&(p.Authorization=`Bearer ${o.trim()}`);const m=await fetch(`${c}/outputs/${encodeURIComponent(u)}`,{method:"DELETE",headers:p,cache:"no-store"}),x=await m.text();let w={};try{w=JSON.parse(x)}catch{throw new Error(`ลบไฟล์ไม่สำเร็จ (HTTP ${m.status}): ${x.slice(0,200)}`)}if(!m.ok||w.ok===!1)throw new Error(String(w.error||`DELETE /outputs HTTP ${m.status}`));return{ok:!0,deleted:String(w.deleted||u)}}async function D1(i,o,u,c){const p=Dn(i);if(!p||!/^https?:\/\//i.test(p))throw new Error("กรุณาตั้งค่า Modal Endpoint URL (ขึ้นต้นด้วย https://) ก่อน");const m={"Content-Type":"application/json"};o.trim()&&(m.Authorization=`Bearer ${o.trim()}`),c==null||c("กำลังส่งคำสั่งและคลิปไปยัง Modal /render-cut...");const x=await fetch(`${p}/render-cut`,{method:"POST",headers:m,body:JSON.stringify({...u,async_mode:!0}),cache:"no-store"}),w=await x.text();let j={};try{j=JSON.parse(w)}catch{throw new Error(`Modal ตอบกลับไม่ใช่ JSON (HTTP ${x.status}): ${w.slice(0,300)}`)}if(!x.ok||j.ok===!1)throw new Error(String(j.error||`Modal /render-cut HTTP ${x.status}`));let v=j;if(j.status!=="done"&&j.call_id){const q=String(j.call_id),Z=Date.now(),$=Z+720*1e3;for(;Date.now()<$;){await new Promise(ae=>window.setTimeout(ae,2500));const R=Math.round((Date.now()-Z)/1e3);c==null||c(`กำลังตัดต่อ + Foley/BGM + AI Upscale 1080p + บันทึกลง Cloud Vault... (${R}s)`);const I=await fetch(`${p}/render-cut/${encodeURIComponent(q)}`,{method:"GET",headers:o.trim()?{Authorization:`Bearer ${o.trim()}`}:{},cache:"no-store"}),W=await I.text();let X={};try{X=JSON.parse(W)}catch{continue}if(!I.ok)throw new Error(`Modal poll HTTP ${I.status}: ${W.slice(0,300)}`);if(X.status==="done"&&(X.stream_url||X.output_url||X.video_url||X.output_filename)){v=X;break}if(X.status==="error"||X.ok===!1)throw new Error(String(X.error||"Pro Director's Cut render error"))}}const g=v.output_filename?String(v.output_filename):void 0,h=v.stream_url||v.output_url||v.video_url||"",A=h?bo(p,String(h),o):g?xo(p,g,!1,o):"",K=v.download_url?bo(p,String(v.download_url),o):g?xo(p,g,!0,o):A;if(!A)throw new Error("หมดเวลารอผลลัพธ์ Master .mp4 จาก Modal");return{videoUrl:A,outputFilename:g,streamUrl:A,downloadUrl:K,durationSec:Number(v.duration_sec||0),sizeBytes:Number(v.size_bytes||0),resolution:String(v.resolution||"1080x1920"),appliedFx:Array.isArray(v.applied_fx)?v.applied_fx:[],appliedUpscaler:v.upscale_engine?String(v.upscale_engine):v.upscaler?String(v.upscaler):void 0,audioEngines:Array.isArray(v.audio_engines)?v.audio_engines:v.audio_engines&&typeof v.audio_engines=="object"?Object.entries(v.audio_engines).map(([q,Z])=>`${q}: ${String(Z)}`):void 0,ffmpegCmd:String(v.ffmpeg_cmd||""),raw:JSON.stringify({...v,video_url:A.startsWith("data:")?"[VIDEO_DATA_URL_OMITTED]":A},null,2)}}const R1=1500,O1=({job:i,styleProfileId:o,wallet:u,modalEndpoint:c,modalApiKey:p,soundEnabled:m,effectsEnabled:x,onWalletUpdated:w,onDeductPulse:j,onOpenVaultPin:v,onOpenOutputTab:g,onNotify:h})=>{const A=(u==null?void 0:u.provider)==="beatapi"?"beatapi":"apimodels",K=A==="beatapi"?4:3,[q,Z]=y.useState(45),[$,R]=y.useState("480p"),[I,W]=y.useState(!0),[X,ae]=y.useState(()=>{var te;return((te=i.shots[0])==null?void 0:te.prompt)||i.globalPrompt||""}),[fe,le]=y.useState(()=>{var te;return((te=i.shots[0])==null?void 0:te.imageRef)||""}),[ue,Re]=y.useState(""),[Te,Fe]=y.useState("poetic_overlay"),[Oe,xe]=y.useState(`The heaviest hours lose their weight,
where warm paws guard the quiet dawn.`),[Me,Le]=y.useState([]),[ee,ce]=y.useState([]),[se,je]=y.useState(!1),[ie,Ue]=y.useState(null),[Ve,De]=y.useState(!1),[_,z]=y.useState(!1),[Y,ne]=y.useState(null),[ye,oe]=y.useState(0),[J,Q]=y.useState(!1),[me,tt]=y.useState(!1),ht=y.useRef(0),ft=y.useRef(0),st=y.useRef(0),T=y.useMemo(()=>{var te;return kb({provider:A,durationSec:q,resolution:$,autoModalUpscale:I,usdThbRate:u==null?void 0:u.usd_thb_rate,balanceUsd:u==null?void 0:u.balance_usd,keyConfigured:(te=u==null?void 0:u.kling_api_key)==null?void 0:te.configured})},[A,q,$,I,u]),B=ie&&ie.duration_sec===Math.max(K,q)&&ie.resolution===$&&ie.provider===A?ie:T;y.useEffect(()=>{!Ve||!c||Lb(c,{provider:A,duration_sec:q,resolution:$,auto_modal_upscale:I},p).then(te=>Ue(te)).catch(()=>{})},[Ve,c,p,A,q,$,I]),y.useEffect(()=>{!se||!c||nh(c,p).then(te=>ce(te.outputs||[])).catch(()=>ce([]))},[se,c,p]),y.useEffect(()=>{if(!Y||Y.status!=="running"||!c)return;const te=window.setInterval(async()=>{try{const pe=await Fb(c,Y.job_id,p);ne(pe),pe.wallet&&w(pe.wallet),pe.status==="done"?(j(),m&&Ou(),h("ok",`สร้างคลิป Kling 4.5 + Modal 1080p สำเร็จ! (${pe.output_filename||"Saved"})`)):pe.status==="failed"&&(m&&Fr(),h("err",`งานล้มเหลว ไม่หักเงิน (฿0): ${pe.error||"unknown"}`))}catch{}},5e3);return()=>window.clearInterval(te)},[Y,c,p,w,j,h,m]);function ge(){if(tt(!0),m&&Yb(),navigator.vibrate)try{navigator.vibrate([35,30,60])}catch{}window.setTimeout(()=>tt(!1),520),De(!0)}function Ge(){if(J||(Y==null?void 0:Y.status)==="running")return;Q(!0),oe(0),ft.current=performance.now(),st.current=0;const te=pe=>{const qe=pe-ft.current,Ie=Math.min(100,qe/R1*100);if(oe(Ie),pe-st.current>210&&(st.current=pe,m&&q0(Ie/100),navigator.vibrate))try{navigator.vibrate(12)}catch{}if(Ie>=100){Q(!1),oe(0),ge();return}ht.current=window.requestAnimationFrame(te)};ht.current=window.requestAnimationFrame(te)}function Ze(){ht.current&&(window.cancelAnimationFrame(ht.current),ht.current=0),Q(!1),oe(0)}async function nt(te,pe){if(te)try{const qe=await Lr(te,"9:16");pe==="first"?le(qe.dataUrl):Re(qe.dataUrl),h("ok",`แนบภาพ ${pe==="first"?"First Frame (I2V)":"Last Frame (FLF2V)"} แล้ว`)}catch{h("err","อ่านไฟล์ภาพไม่สำเร็จ")}}function He(){var pe;const te=i.shots.map((qe,Ie)=>`[Shot ${Ie+1} • ${qe.durationSec}s] ${qe.camera}: ${qe.prompt}`).join(`
`);ae(te||i.globalPrompt||""),(pe=i.shots[0])!=null&&pe.imageRef&&le(i.shots[0].imageRef),m&&Fs(),h("ok",`ดึง Prompt จาก ${i.episodeCode} (${i.shots.length} ช็อต) แล้ว`)}async function E(){if(!(!B.key_configured||!B.sufficient_balance)){z(!0);try{const te=await Ub(c,{provider:A,episode_code:i.episodeCode||"EP.04",prompt:X.trim(),duration_sec:B.duration_sec,resolution:$,auto_modal_upscale:$==="480p"&&I,upscale_model:o==="ai_short_drama_real"?"realesr-general-x4v3":"realesr-animevideov3",first_frame:fe||void 0,last_frame:ue||void 0,ending_mode:Te,verse:Te==="none"?void 0:Oe,font_label:"Playfair Display Italic",overlay_position:"auto",overlay_duration_sec:3,end_card_duration_sec:4,stitch_vault_filenames:Me},p);ne({ok:!0,job_id:te.job_id,provider:A,status:"running",stage:te.stage||"kling_queued",duration_sec:B.duration_sec,resolution:$}),De(!1),h("ok",`ส่งงานเข้าคิว Kling 4.5 (${te.job_id}) แล้ว!`)}catch(te){m&&Fr(),h("err",te instanceof Error?te.message:"ส่งคำสั่งไม่สำเร็จ (ไม่หักเงิน ฿0)")}finally{z(!1)}}}const P=2*Math.PI*30,ve=P*(1-ye/100),Ae=B.key_configured&&B.sufficient_balance&&!!(X.trim()||fe||ue);return s.jsxs("div",{className:"nexus-card relative space-y-3.5 p-3.5 sm:p-4",children:[s.jsx(za,{colorClass:"text-[#ffd700]/65"}),s.jsxs("div",{className:"flex items-start justify-between gap-2",children:[s.jsxs("div",{children:[s.jsxs("div",{className:"inline-flex items-center gap-1 rounded-full border border-[#ffd700]/40 bg-[#ffd700]/10 px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-[0.14em] text-[#fde68a]",children:[s.jsx(Za,{className:"h-2.5 w-2.5 text-[#38bdf8]"}),s.jsx("span",{children:"HYBRID PRIMARY ENGINE"})]}),s.jsx("h2",{className:"font-display-arcane mt-1 text-base font-bold tracking-wide text-white",children:"KLING 4.5 • 1080p Studio"}),s.jsxs("p",{className:"text-[11px] text-slate-300",children:["สร้างด้วย Kling 4.5 Preview (",A.toUpperCase(),") + อัปสเกล 1080p ฟรีบน Modal L40S"]})]}),s.jsx("button",{type:"button",onClick:He,className:"nexus-btn-fx shrink-0 rounded-xl border border-[#38bdf8]/40 bg-[#38bdf8]/12 px-2.5 py-1.5 text-[10px] font-bold text-[#e0f2fe]",children:"ดึงจากแท็บ 1"})]}),s.jsxs("div",{className:"grid grid-cols-1 gap-2 sm:grid-cols-2",children:[s.jsxs("button",{type:"button",onClick:()=>{R("480p"),W(!0)},className:`nexus-btn-fx rounded-2xl border p-2.5 text-left transition ${$==="480p"?"border-[#ffd700] bg-[#ffd700]/14 text-white shadow-[0_0_20px_-8px_rgba(255,215,0,0.55)]":"border-slate-700/80 bg-[#050712]/70 text-slate-300"}`,children:[s.jsxs("div",{className:"flex items-center justify-between gap-1",children:[s.jsx("span",{className:"text-[11.5px] font-extrabold text-[#fde68a]",children:"480p → Modal 1080p"}),s.jsx("span",{className:"rounded-full bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[8.5px] font-bold text-emerald-200",children:"ประหยัด 3x"})]}),s.jsx("p",{className:"mt-0.5 text-[10px] leading-snug text-slate-300",children:"แนะนำ • อัปสเกล 1080×1920 ฟรีบน L40S พร้อมเสียง Stereo เดิม"})]}),s.jsxs("button",{type:"button",onClick:()=>{R("1080p"),W(!1)},className:`nexus-btn-fx rounded-2xl border p-2.5 text-left transition ${$==="1080p"?"border-[#38bdf8] bg-[#38bdf8]/15 text-white":"border-slate-700/80 bg-[#050712]/70 text-slate-300"}`,children:[s.jsxs("div",{className:"flex items-center justify-between gap-1",children:[s.jsx("span",{className:"text-[11.5px] font-extrabold text-[#e0f2fe]",children:"1080p Native"}),s.jsx("span",{className:"font-mono text-[8.5px] font-bold text-[#38bdf8]",children:"MASTER"})]}),s.jsx("p",{className:"mt-0.5 text-[10px] leading-snug text-slate-300",children:"เรนเดอร์ 1080p ตรงจาก Kling 4.5 (ราคาสูงกว่า ~3–4 เท่า)"})]})]}),s.jsxs("div",{className:"space-y-2 rounded-2xl border border-white/10 bg-[#050712]/80 p-3",children:[s.jsxs("div",{className:"flex items-center justify-between gap-2",children:[s.jsx("span",{className:"text-[11px] font-bold text-slate-200",children:"ความยาวคลิป (Duration)"}),s.jsxs("span",{className:"font-mono text-sm font-extrabold text-[#ffd700]",children:[q," วิ ≈ ฿",B.cost_thb.toFixed(2)]})]}),s.jsx("input",{type:"range",min:K,max:45,step:1,value:Math.max(K,q),onChange:te=>Z(Number(te.target.value)),className:"h-2 w-full cursor-pointer accent-[#ffd700]","aria-label":"ความยาวคลิป Kling 4.5"}),s.jsx("div",{className:"flex items-center justify-between gap-1.5",children:[15,30,45].map(te=>s.jsxs("button",{type:"button",onClick:()=>Z(te),className:`min-h-[30px] flex-1 rounded-lg border font-mono text-[10.5px] font-bold transition ${q===te?"border-[#ffd700] bg-[#ffd700]/20 text-[#fde68a]":"border-slate-700 bg-black/40 text-slate-400"}`,children:[te,"s"]},te))}),$==="480p"&&B.savings_thb>0&&s.jsxs("div",{className:"text-[10px] font-semibold text-emerald-300",children:["ประหยัด ฿",B.savings_thb.toFixed(2)," เทียบกับการยิง 1080p Native (฿",B.native_1080p_thb.toFixed(2),")"]})]}),s.jsxs("div",{className:"space-y-1",children:[s.jsx("label",{className:"block text-[11px] font-bold text-slate-200",children:"Prompt หลัก (รองรับ Timecode 3–45s)"}),s.jsx("textarea",{rows:4,value:X,onChange:te=>ae(te.target.value),placeholder:"บรรยายฉาก การเคลื่อนกล้อง อารมณ์ตัวละคร และเสียงประกอบ (เช่น [00:00-00:15] ...)",className:"atelier-input resize-y text-[11.5px] leading-relaxed"})]}),s.jsx("div",{className:"grid grid-cols-2 gap-2",children:["first","last"].map(te=>{const pe=te==="first"?fe:ue,qe=te==="first"?"First Frame (I2V)":"Last Frame (FLF2V)";return s.jsxs("div",{className:"space-y-1.5 rounded-2xl border border-slate-700/70 bg-[#050712]/75 p-2",children:[s.jsxs("div",{className:"flex items-center justify-between gap-1",children:[s.jsx("span",{className:"truncate text-[10px] font-bold text-slate-200",children:qe}),pe&&s.jsx("button",{type:"button",onClick:()=>te==="first"?le(""):Re(""),className:"text-rose-300","aria-label":`ลบภาพ ${qe}`,children:s.jsx(os,{className:"h-3 w-3"})})]}),pe?s.jsx("img",{src:pe,alt:qe,className:"h-24 w-full rounded-xl object-cover ring-1 ring-[#38bdf8]/40"}):s.jsx("div",{className:"flex h-16 items-center justify-center rounded-xl border border-dashed border-slate-700 text-[9.5px] text-slate-400",children:te==="first"?"เสริม (ไม่บังคับ)":"เสริมล็อกท้าย"}),s.jsxs("label",{className:"flex min-h-[34px] cursor-pointer items-center justify-center gap-1 rounded-xl border border-[#38bdf8]/35 bg-[#38bdf8]/10 text-[10px] font-bold text-[#e0f2fe]",children:[s.jsx(Us,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:pe?"เปลี่ยนรูป":"อัปโหลดรูป"}),s.jsx("input",{type:"file",accept:"image/*",className:"hidden",onChange:Ie=>{var xt;nt((xt=Ie.target.files)==null?void 0:xt[0],te),Ie.target.value=""}})]})]},te)})}),s.jsxs("div",{className:"space-y-2 rounded-2xl border border-white/10 bg-[#050712]/75 p-2.5",children:[s.jsx("div",{className:"text-[10.5px] font-bold text-slate-200",children:"ฉากปิดท้ายคลิป (Post-Production ฟรีบน Modal)"}),s.jsx("div",{className:"grid grid-cols-3 gap-1.5",children:[{id:"poetic_overlay",label:"บทประพันธ์ (แนะนำ)"},{id:"dedicated_end_card",label:"End Card พิเศษ"},{id:"none",label:"ไม่ใส่"}].map(te=>s.jsx("button",{type:"button",onClick:()=>Fe(te.id),className:`min-h-[34px] rounded-xl border px-1.5 text-[9.5px] font-bold leading-tight ${Te===te.id?"border-[#ffd700] bg-[#ffd700]/16 text-[#fde68a]":"border-slate-700 bg-black/40 text-slate-400"}`,children:te.label},te.id))}),Te!=="none"&&s.jsx("textarea",{rows:2,value:Oe,onChange:te=>xe(te.target.value),className:"atelier-input text-[10.5px]",placeholder:"บทประพันธ์ท้ายคลิป..."}),s.jsxs("button",{type:"button",onClick:()=>je(te=>!te),className:"inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#38bdf8]",children:[s.jsx(xb,{className:"h-3.5 w-3.5"}),s.jsxs("span",{children:["ต่อคลิปเดิมจาก Modal Vault (",Me.length," คลิป)"]})]}),se&&s.jsx("div",{className:"max-h-28 space-y-1 overflow-y-auto rounded-xl border border-slate-800 bg-black/45 p-2",children:ee.length===0?s.jsx("div",{className:"text-[10px] text-slate-400",children:"ยังไม่มีคลิปใน Vault หรือกำลังโหลด..."}):ee.slice(0,6).map(te=>{const pe=Me.includes(te.filename);return s.jsxs("label",{className:"flex cursor-pointer items-center gap-2 text-[10px] text-slate-200",children:[s.jsx("input",{type:"checkbox",checked:pe,onChange:()=>Le(qe=>pe?qe.filter(Ie=>Ie!==te.filename):[...qe,te.filename])}),s.jsxs("span",{className:"truncate",children:[te.filename," (",te.durationSec,"s)"]})]},te.filename)})})]}),s.jsxs("div",{className:"space-y-2 pt-1",children:[s.jsxs("div",{className:`celestial-overdrive-shell select-none transition-transform ${J?"scale-[0.985]":""}`,style:{touchAction:"none"},onPointerDown:Ge,onPointerUp:Ze,onPointerLeave:Ze,onPointerCancel:Ze,children:[me&&x&&s.jsx("span",{className:"pointer-events-none absolute left-1/2 top-1/2 z-20 h-32 w-32 rounded-full border-2 border-[#ffd700]",style:{animation:"orbShockwave 0.48s ease-out both"}}),s.jsxs("button",{type:"button",disabled:(Y==null?void 0:Y.status)==="running",onContextMenu:te=>te.preventDefault(),className:"celestial-overdrive-core flex min-h-[76px] w-full items-center justify-between gap-3 px-4 py-3 text-left disabled:opacity-65",children:[s.jsxs("div",{className:"relative flex h-12 w-12 shrink-0 items-center justify-center",children:[s.jsxs("svg",{viewBox:"0 0 72 72",className:"pointer-events-none absolute inset-0 h-full w-full -rotate-90","aria-hidden":"true",children:[s.jsx("circle",{cx:"36",cy:"36",r:"30",fill:"none",stroke:"rgba(56,189,248,0.28)",strokeWidth:"2",strokeDasharray:"6 6"}),s.jsx("circle",{cx:"36",cy:"36",r:"30",fill:"none",stroke:"#ffd700",strokeWidth:"3.5",strokeLinecap:"round",strokeDasharray:P,strokeDashoffset:ve})]}),s.jsx(Ur,{className:`h-5 w-5 text-[#ffd700] drop-shadow-[0_0_12px_rgba(255,215,0,0.85)] ${x?"animate-pulse":""}`})]}),s.jsxs("div",{className:"min-w-0 flex-1 leading-tight",children:[s.jsx("div",{className:"font-display-arcane flex flex-wrap items-center gap-1.5 text-sm font-bold tracking-[0.06em] text-white sm:text-base",children:s.jsx("span",{className:"bg-gradient-to-r from-[#ffd700] via-[#fff5c0] to-[#38bdf8] bg-clip-text text-transparent",children:"KLING 4.5 • OVERDRIVE"})}),s.jsx("div",{className:"mt-0.5 text-[10.5px] font-semibold text-slate-200",children:(Y==null?void 0:Y.status)==="running"?`กำลังประมวลผล (${Y.stage})...`:J?`กำลังชาร์จ Warp Ignition... ${Math.round(ye)}%`:"กดค้าง 1.5 วิ เพื่อจุดระเบิดสร้างคลิป (ไม่หักเงินหากล้มเหลว)"})]}),s.jsxs("span",{className:"shrink-0 rounded-full border border-[#ffd700]/55 bg-[#ffd700]/15 px-2.5 py-1 font-mono text-[9.5px] font-extrabold text-[#fde68a]",children:["PRO ENGINE • ",q,"s"]})]})]}),s.jsxs("button",{type:"button",disabled:(Y==null?void 0:Y.status)==="running",onClick:ge,className:"flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#38bdf8]/30 bg-[#0b1026]/80 text-[10.5px] font-semibold text-[#e0f2fe] hover:border-[#ffd700]/45 disabled:opacity-50",children:[s.jsx(ku,{className:"h-3 w-3 text-[#ffd700]"}),s.jsxs("span",{children:["เปิดหน้าต่างยืนยันราคา (Quick-Tap: ฿",B.cost_thb.toFixed(2),")"]})]})]}),Y&&s.jsxs("div",{className:`space-y-1.5 rounded-2xl border p-3 text-xs ${Y.status==="done"?"border-emerald-400/50 bg-emerald-500/10 text-emerald-100":Y.status==="failed"?"border-rose-400/50 bg-rose-500/10 text-rose-100":"border-[#38bdf8]/45 bg-[#38bdf8]/10 text-[#e0f2fe]"}`,children:[s.jsxs("div",{className:"flex items-center justify-between gap-2",children:[s.jsxs("span",{className:"inline-flex items-center gap-1.5 font-bold",children:[Y.status==="running"?s.jsx(Lt,{className:"h-4 w-4 animate-spin"}):Y.status==="done"?s.jsx(ul,{className:"h-4 w-4 text-emerald-300"}):s.jsx(Cn,{className:"h-4 w-4 text-rose-300"}),s.jsx("span",{children:Y.status==="done"?"เรนเดอร์ Kling 4.5 + Modal 1080p เสร็จแล้ว!":Y.status==="failed"?"ล้มเหลว — ไม่หักเงิน (฿0)":`กำลังรัน: ${Y.stage}`})]}),s.jsx("span",{className:"font-mono text-[9.5px]",children:Y.job_id})]}),Y.error&&s.jsx("p",{className:"text-[11px]",children:Y.error}),Y.status==="done"&&Y.stream_url&&s.jsxs("div",{className:"flex flex-wrap gap-2 pt-1",children:[s.jsxs("a",{href:Y.stream_url,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1 rounded-xl bg-emerald-400 px-3 py-1.5 text-[11px] font-bold text-slate-950",children:[s.jsx(vo,{className:"h-3.5 w-3.5"}),"เปิดดู 1080p .mp4"]}),s.jsx("button",{type:"button",onClick:g,className:"inline-flex items-center gap-1 rounded-xl border border-white/20 bg-black/40 px-3 py-1.5 text-[11px] font-semibold text-white",children:"ไปที่คลังคลิป"})]})]}),Ve&&Rn.createPortal(s.jsxs("div",{className:"fixed inset-0 z-[9995] flex items-center justify-center p-3",children:[s.jsx("div",{className:"absolute inset-0 bg-[#02040a]/88 backdrop-blur-lg",onClick:()=>!_&&De(!1)}),s.jsxs("div",{role:"dialog","aria-modal":"true","aria-label":"ยืนยันค่าใช้จ่ายก่อนเรนเดอร์ Kling 4.5",className:"nexus-popover relative z-10 w-full max-w-sm space-y-3.5 rounded-3xl p-4 sm:p-5",children:[s.jsx(za,{colorClass:"text-[#ffd700]/75"}),s.jsxs("div",{className:"flex items-start justify-between gap-2",children:[s.jsxs("div",{children:[s.jsx("div",{className:"font-mono text-[9px] font-bold tracking-[0.16em] text-[#ffd700]",children:"BAHT COST CONFIRMATION"}),s.jsx("h3",{className:"text-base font-extrabold text-white",children:"ยืนยันก่อนส่งสร้างคลิป"})]}),s.jsx("button",{type:"button",disabled:_,onClick:()=>De(!1),className:"flex h-8 w-8 items-center justify-center rounded-full border border-slate-700 bg-[#0b1026] text-slate-300",children:s.jsx(Fa,{className:"h-4 w-4"})})]}),s.jsxs("div",{className:"space-y-2 rounded-2xl border border-white/10 bg-[#050712]/90 p-3 text-xs",children:[s.jsxs("div",{className:"flex justify-between",children:[s.jsx("span",{className:"text-slate-400",children:"เครื่องยนต์"}),s.jsxs("span",{className:"font-bold text-[#e0f2fe]",children:["Kling 4.5 (",A.toUpperCase(),")"]})]}),s.jsxs("div",{className:"flex justify-between",children:[s.jsx("span",{className:"text-slate-400",children:"ความยาว & โหมด"}),s.jsxs("span",{className:"font-bold text-white",children:[B.duration_sec,"s • ",$==="480p"?"480p → Modal 1080p ฟรี":"1080p Native"]})]}),s.jsxs("div",{className:"flex justify-between border-t border-white/10 pt-2",children:[s.jsx("span",{className:"text-slate-300",children:"ราคาประมาณการ"}),s.jsxs("span",{className:"font-mono text-base font-extrabold text-[#ffd700]",children:["฿",B.cost_thb.toFixed(2)," ",s.jsxs("span",{className:"text-[10px] font-normal text-slate-400",children:["($",B.cost_usd.toFixed(3),")"]})]})]}),s.jsxs("div",{className:"flex justify-between text-[11px]",children:[s.jsx("span",{className:"text-slate-400",children:"ยอดคงเหลือปัจจุบัน → หลังตัดเงิน"}),s.jsxs("span",{className:"font-mono font-bold text-slate-100",children:["฿",B.balance_thb.toFixed(2)," →"," ",s.jsxs("span",{className:B.sufficient_balance?"text-emerald-300":"text-rose-300",children:["฿",B.post_balance_thb.toFixed(2)]})]})]})]}),s.jsx("div",{className:"rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-center text-[11px] font-semibold text-emerald-200",children:"หากล้มเหลวหรือหมดเวลาไม่หักเงิน (฿0)"}),!B.key_configured&&s.jsxs("div",{className:"space-y-2 rounded-2xl border border-amber-400/45 bg-amber-500/10 p-3 text-xs text-amber-100",children:[s.jsxs("div",{className:"flex items-center gap-1.5 font-bold",children:[s.jsx(Tu,{className:"h-4 w-4 text-amber-300"}),s.jsx("span",{children:"ยังไม่ได้ตั้งค่า Kling API Key"})]}),s.jsx("button",{type:"button",onClick:()=>{De(!1),v()},className:"btn-nexus-ice min-h-[38px] w-full rounded-xl text-[11px] font-bold",children:"เปิด Engine Vault เพื่อบันทึก API Key"})]}),B.key_configured&&!B.sufficient_balance&&s.jsxs("div",{className:"space-y-2 rounded-2xl border border-rose-400/45 bg-rose-500/10 p-3 text-xs text-rose-100",children:[s.jsx("div",{className:"font-bold",children:"ยอดเงินไม่พอสำหรับคลิปนี้"}),s.jsxs("a",{href:B.billing_url,target:"_blank",rel:"noopener noreferrer",className:"btn-magic-gold flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl text-[11px] font-extrabold text-[#050712]",children:[s.jsx(yo,{className:"h-3.5 w-3.5"}),s.jsxs("span",{children:["เติมเงินผ่านบัตรเดบิต (",A.toUpperCase(),")"]})]})]}),s.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[s.jsx("button",{type:"button",disabled:_,onClick:()=>De(!1),className:"min-h-[44px] rounded-2xl border border-slate-700 bg-[#050712] text-xs font-bold text-slate-300",children:"ยกเลิก"}),s.jsxs("button",{type:"button",disabled:!Ae||_,onClick:E,className:"btn-magic-gold flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl text-xs font-extrabold text-[#050712] disabled:cursor-not-allowed disabled:opacity-40",children:[_?s.jsx(Lt,{className:"h-4 w-4 animate-spin"}):s.jsx(Ur,{className:"h-4 w-4"}),s.jsx("span",{children:_?"กำลังส่ง...":"ยืนยันสร้างคลิป"})]})]})]})]}),document.body)]})},M1=({open:i,health:o,scanning:u,onClose:c,onRescan:p,onCheckAppUpdate:m,onOpenVaultPin:x})=>{if(!i)return null;const w=(o==null?void 0:o.checks)||[],j=(o==null?void 0:o.passed_count)??0,v=(o==null?void 0:o.total_count)??w.length,g=v>0&&j===v;return Rn.createPortal(s.jsxs("div",{className:"fixed inset-0 z-[9992] flex items-center justify-center p-3",children:[s.jsx("div",{className:"absolute inset-0 bg-[#02040a]/85 backdrop-blur-md",onClick:c}),s.jsxs("div",{role:"dialog","aria-modal":"true","aria-label":"Live System Check",className:"nexus-popover relative z-10 max-h-[90vh] w-full max-w-md space-y-3 overflow-y-auto rounded-3xl p-4 sm:p-5",children:[s.jsx(za,{}),s.jsxs("div",{className:"flex items-start justify-between gap-2",children:[s.jsxs("div",{className:"flex items-center gap-2.5",children:[s.jsx("div",{className:`flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border ${g?"border-emerald-400/50 bg-emerald-500/15 text-emerald-300":"border-amber-400/50 bg-amber-500/15 text-amber-300"}`,children:s.jsx(wo,{className:"h-5 w-5"})}),s.jsxs("div",{children:[s.jsx("div",{className:"font-mono text-[9.5px] font-bold tracking-[0.16em] text-[#38bdf8]",children:"REAL LIVE TELEMETRY"}),s.jsx("h3",{className:"text-sm font-extrabold text-white",children:v>0?`${j} / ${v} PASSED`:"กำลังรอผลตรวจสดจาก Modal"})]})]}),s.jsx("button",{type:"button",onClick:c,"aria-label":"ปิดหน้าต่างตรวจเช็กระบบ",className:"flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-700/80 bg-[#0b1026] text-slate-300",children:s.jsx(Fa,{className:"h-4 w-4"})})]}),s.jsx("div",{className:"space-y-1.5",children:w.length===0?s.jsx("div",{className:"rounded-2xl border border-amber-400/35 bg-amber-500/10 p-3 text-xs text-amber-100",children:o!=null&&o.error?`เชื่อมต่อ Modal ไม่สำเร็จ: ${o.error}`:"ยังไม่มีผลตรวจสด — กดปุ่ม Re-Scan ด้านล่างเพื่อตรวจสถานะจริง"}):w.map(h=>{const A=h.status==="ok"?s.jsx(ul,{className:"mt-0.5 h-4 w-4 shrink-0 text-emerald-400"}):h.status==="error"?s.jsx(R0,{className:"mt-0.5 h-4 w-4 shrink-0 text-rose-400"}):s.jsx(Cn,{className:"mt-0.5 h-4 w-4 shrink-0 text-amber-400"}),K=h.status==="ok"?"border-emerald-400/40 bg-emerald-500/15 text-emerald-200":h.status==="error"?"border-rose-400/40 bg-rose-500/15 text-rose-200":"border-amber-400/40 bg-amber-500/15 text-amber-200";return s.jsxs("div",{className:"flex items-start gap-2.5 rounded-2xl border border-slate-700/60 bg-[#050712]/90 px-3 py-2.5",children:[A,s.jsxs("div",{className:"min-w-0 flex-1 space-y-0.5",children:[s.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-1",children:[s.jsx("span",{className:"text-[11.5px] font-bold text-slate-100",children:h.name}),s.jsx("span",{className:`rounded-full border px-2 py-0.5 font-mono text-[8.5px] font-bold uppercase ${K}`,children:h.status})]}),s.jsx("p",{className:"break-words font-mono text-[10px] leading-snug text-slate-300",children:h.detail})]})]},h.id)})}),s.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#38bdf8]/20 bg-[#050712]/80 px-3 py-2 font-mono text-[10px] text-slate-300",children:[s.jsxs("span",{children:["PWA: v",La," (",po,")"]}),s.jsxs("span",{children:["Modal: v",(o==null?void 0:o.version)||"—"]})]}),s.jsxs("div",{className:"grid grid-cols-1 gap-2 sm:grid-cols-2",children:[s.jsxs("button",{type:"button",disabled:u,onClick:()=>p(!0),className:"btn-nexus-ice flex min-h-[42px] items-center justify-center gap-1.5 rounded-2xl px-3 text-[11.5px] font-bold disabled:opacity-60",children:[u?s.jsx(Lt,{className:"h-4 w-4 animate-spin"}):s.jsx(Ja,{className:"h-4 w-4"}),s.jsx("span",{children:u?"กำลังสแกนสด...":"ตรวจเช็กระบบใหม่ตอนนี้"})]}),s.jsxs("button",{type:"button",onClick:m,className:"flex min-h-[42px] items-center justify-center gap-1.5 rounded-2xl border border-[#38bdf8]/35 bg-[#0b1026] px-3 text-[11.5px] font-semibold text-[#e0f2fe]",children:[s.jsx(Ur,{className:"h-4 w-4 text-[#ffd700]"}),s.jsx("span",{children:"ตรวจสอบอัปเดตเดี๋ยวนี้"})]})]}),(o==null?void 0:o.kling_api_key)&&!o.kling_api_key.configured&&s.jsxs("button",{type:"button",onClick:()=>{c(),x()},className:"flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-2xl border border-[#ffd700]/40 bg-[#ffd700]/10 px-3 text-xs font-bold text-[#fde68a]",children:[s.jsx(Tu,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:"เปิด Engine Vault (ตั้งค่า Kling 4.5 API Key)"})]})]})]}),document.body)},L1=({usage:i,loading:o,effectsEnabled:u,onRefresh:c})=>{const p=i?Math.max(0,Math.min(100,i.remaining_pct)):0,m=40,x=2*Math.PI*m,w=x*(1-p/100),j=!!(i&&(i.is_recharge_day||p>=99.9)),v=p>35?"url(#reactorCyanGold)":p>12?"#ff8c00":"#f43f5e";return s.jsxs("div",{className:"nexus-card relative space-y-2.5 p-3.5",children:[s.jsx(za,{colorClass:"text-[#38bdf8]/60"}),s.jsxs("div",{className:"flex items-center justify-between gap-2",children:[s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx("div",{className:"flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border border-[#38bdf8]/40 bg-[#38bdf8]/12 text-[#38bdf8]",children:s.jsx(Au,{className:"h-3.5 w-3.5"})}),s.jsxs("div",{className:"leading-tight",children:[s.jsx("div",{className:"font-display-arcane text-[11px] font-bold tracking-[0.08em] text-[#e0f2fe]",children:"GPU REACTOR"}),s.jsx("div",{className:"font-mono text-[9px] text-slate-400",children:"เครดิต Modal L40S ฟรี $30/เดือน"})]})]}),s.jsx("button",{type:"button",onClick:c,disabled:o,"aria-label":"รีเฟรชมิเตอร์ GPU รายเดือน",className:"nexus-btn-fx flex h-7 w-7 items-center justify-center rounded-lg border border-slate-700/80 bg-[#050712]/80 text-slate-300 disabled:opacity-60",children:o?s.jsx(Lt,{className:"h-3 w-3 animate-spin"}):s.jsx(Ja,{className:"h-3 w-3"})})]}),s.jsxs("div",{className:"flex items-center gap-3.5",children:[s.jsxs("div",{className:"relative flex h-24 w-24 shrink-0 items-center justify-center",children:[u&&j&&s.jsx("div",{className:"pointer-events-none absolute inset-[-4px] rounded-full border border-[#38bdf8]/50 shadow-[0_0_24px_rgba(56,189,248,0.5)]",style:{animation:"overdriveHaloPulse 2.4s ease-in-out infinite"}}),s.jsxs("svg",{viewBox:"0 0 100 100",className:"h-full w-full -rotate-90","aria-hidden":"true",children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:"reactorCyanGold",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[s.jsx("stop",{offset:"0%",stopColor:"#38bdf8"}),s.jsx("stop",{offset:"55%",stopColor:"#a855f7"}),s.jsx("stop",{offset:"100%",stopColor:"#ffd700"})]})}),s.jsx("circle",{cx:"50",cy:"50",r:m,fill:"none",stroke:"rgba(148,163,184,0.16)",strokeWidth:"7.5"}),s.jsx("circle",{cx:"50",cy:"50",r:m,fill:"none",stroke:v,strokeWidth:"7.5",strokeLinecap:"round",strokeDasharray:x,strokeDashoffset:w,style:{transition:"stroke-dashoffset 0.55s ease-out",filter:"drop-shadow(0 0 6px rgba(56,189,248,0.6))"}})]}),s.jsxs("div",{className:"absolute inset-0 flex flex-col items-center justify-center text-center",children:[s.jsx("span",{className:"font-mono text-base font-extrabold text-white",children:i?`${Math.round(p)}%`:"—"}),s.jsx("span",{className:"font-mono text-[8px] font-bold uppercase text-[#38bdf8]",children:j?"RECHARGE":(i==null?void 0:i.month)||"SYNC"})]})]}),s.jsxs("div",{className:"min-w-0 flex-1 space-y-1",children:[j&&s.jsxs("div",{className:"inline-flex items-center gap-1 rounded-full border border-[#38bdf8]/45 bg-[#38bdf8]/15 px-2 py-0.5 font-mono text-[9px] font-bold text-[#e0f2fe]",children:[s.jsx(Za,{className:"h-2.5 w-2.5 text-[#ffd700]"}),s.jsx("span",{children:"Recharge 100%"})]}),s.jsxs("div",{className:"text-[11px] font-bold text-white",children:["คงเหลือ"," ",s.jsx("span",{className:"font-mono text-[#ffd700]",children:i?`$${i.remaining_usd.toFixed(2)}`:"—"}),s.jsx("span",{className:"ml-1 font-mono text-[10px] font-normal text-slate-300",children:i?`(฿${i.remaining_thb.toFixed(0)})`:""})]}),s.jsxs("div",{className:"font-mono text-[10px] text-slate-400",children:["ใช้ไป: ",i?`${i.gpu_seconds_used.toFixed(1)}s ($${i.used_usd.toFixed(4)})`:"รอซิงก์จาก Modal"]}),s.jsx("div",{className:"font-mono text-[9px] text-slate-500",children:"อัตราจริง $0.000553/s • รีเซ็ตวันที่ 1 ของเดือน"})]})]})]})};function y0(){var u,c;if(typeof window>"u")return!1;const i=(c=(u=window.matchMedia)==null?void 0:u.call(window,"(display-mode: standalone)"))==null?void 0:c.matches,o=!!window.navigator.standalone;return!!(i||o)}const U1=({onNotify:i,className:o=""})=>{const[u,c]=y.useState(()=>y0()),[p,m]=y.useState(()=>typeof window<"u"&&window.__DEFERRED_PWA_PROMPT__||null),[x,w]=y.useState(!1);if(y.useEffect(()=>{var q,Z;const v=()=>c(y0()),g=(q=window.matchMedia)==null?void 0:q.call(window,"(display-mode: standalone)");(Z=g==null?void 0:g.addEventListener)==null||Z.call(g,"change",v);const h=$=>{$.preventDefault();const R=$;window.__DEFERRED_PWA_PROMPT__=R,m(R)},A=()=>{window.__DEFERRED_PWA_PROMPT__&&m(window.__DEFERRED_PWA_PROMPT__)},K=()=>{window.__DEFERRED_PWA_PROMPT__=null,m(null),c(!0),w(!1),i==null||i("ok","ติดตั้ง AniDirector OS ลงหน้าจอโฮมแล้ว!")};return window.addEventListener("beforeinstallprompt",h),window.addEventListener("anidirector:pwa-prompt-ready",A),window.addEventListener("appinstalled",K),A(),()=>{var $;($=g==null?void 0:g.removeEventListener)==null||$.call(g,"change",v),window.removeEventListener("beforeinstallprompt",h),window.removeEventListener("anidirector:pwa-prompt-ready",A),window.removeEventListener("appinstalled",K)}},[i]),u)return null;async function j(){const v=p||window.__DEFERRED_PWA_PROMPT__||null;if(v)try{await v.prompt();const g=await v.userChoice;window.__DEFERRED_PWA_PROMPT__=null,m(null),g.outcome==="accepted"?i==null||i("ok","กำลังติดตั้งแอปลงหน้าจอโฮม..."):i==null||i("ok","ยกเลิกการติดตั้งชั่วคราว (กดได้ทุกเมื่อ)");return}catch{}w(!0)}return s.jsxs(s.Fragment,{children:[s.jsxs("button",{type:"button",onClick:j,"aria-label":"ติดตั้งแอป",title:"ติดตั้งเว็บแอปลงหน้าจอโฮมมือถือ",className:`nexus-btn-fx inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-[#8AD8E8]/55 bg-[#8AD8E8]/15 px-2 text-[10px] font-bold text-[#DDF6FB] shadow-[0_0_16px_-8px_rgba(138,216,232,0.8)] transition hover:border-[#E4C08E]/60 sm:h-8 sm:px-2.5 ${o}`,children:[s.jsx(Dl,{className:"h-3 w-3 shrink-0 text-[#8AD8E8] sm:h-3.5 sm:w-3.5"}),s.jsx("span",{children:"ติดตั้งแอป"})]}),x&&Rn.createPortal(s.jsxs("div",{className:"flex items-center justify-center p-4",style:{position:"fixed",inset:0,zIndex:9998},children:[s.jsx("div",{className:"absolute inset-0 bg-[#020409]/82 backdrop-blur-md",onClick:()=>w(!1)}),s.jsxs("div",{role:"dialog","aria-modal":"true","aria-label":"วิธีติดตั้งแอป AniDirector OS",className:"nexus-popover relative z-10 w-full max-w-xs space-y-3.5 rounded-3xl p-4",children:[s.jsx(za,{}),s.jsxs("div",{className:"flex items-start justify-between gap-2",children:[s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx(jb,{className:"h-4 w-4 shrink-0 text-[#8AD8E8]"}),s.jsx("h3",{className:"text-sm font-extrabold text-white",children:"ติดตั้งแอปลงหน้าจอโฮม"})]}),s.jsx("button",{type:"button","aria-label":"ปิดคำแนะนำ",onClick:()=>w(!1),className:"flex h-7 w-7 items-center justify-center rounded-full border border-slate-700 bg-black/50 text-slate-300",children:s.jsx(Fa,{className:"h-3.5 w-3.5"})})]}),s.jsxs("ol",{className:"space-y-2.5 text-xs leading-relaxed text-slate-200",children:[s.jsxs("li",{className:"flex items-start gap-2 rounded-xl border border-[#8AD8E8]/20 bg-[#050A14]/90 p-2.5",children:[s.jsx("span",{className:"flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#8AD8E8]/20 font-mono text-[10px] font-bold text-[#8AD8E8]",children:"1"}),s.jsxs("span",{children:["แตะเมนู ",s.jsx(hb,{className:"mx-0.5 inline h-3.5 w-3.5 text-[#E4C08E]"})," ",s.jsx("strong",{children:"(3 จุดมุมขวาบน)"})," บน Chrome (หรือปุ่มแชร์บน Safari iOS)"]})]}),s.jsxs("li",{className:"flex items-start gap-2 rounded-xl border border-[#E4C08E]/25 bg-[#050A14]/90 p-2.5",children:[s.jsx("span",{className:"flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E4C08E]/20 font-mono text-[10px] font-bold text-[#E4C08E]",children:"2"}),s.jsxs("span",{children:["เลือก ",s.jsx("strong",{children:"“ติดตั้งแอป (Install app)”"})," หรือ"," ",s.jsx("strong",{children:"“เพิ่มลงในหน้าจอหลัก”"})," — ระบบจะอัปเดตอัตโนมัติในอนาคตไม่ต้องลงใหม่"]})]})]}),s.jsx("button",{type:"button",onClick:()=>w(!1),className:"btn-nexus-ice flex min-h-[42px] w-full items-center justify-center rounded-xl text-xs",children:"เข้าใจแล้ว"})]})]}),document.body)]})};function F1(i={}){const o=(i.episodeCode||"EP").replace(/["'\\]/g,""),u=i.engineId||"comfyui_cinema_ensemble",c=i.mode||"full_90s",p=(i.gpuType||"L40S").replace(/["'\\]/g,""),m=(i.characterAnchorLock||"").replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\r?\n/g," ").trim();return`"""
AniDirector Studio v5.0.0 — Celestial Nexus Edition (Hybrid Kling 4.5 API + Free Modal L40S 1080p Post-Production + ASTRAL VAULT Ledger + Real Live Health)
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
import uuid
from pathlib import Path

import modal

APP_NAME = "anidirector-comfyui-cinema"
WORKER_VERSION = "5.0.0"
GPU_TYPE = os.environ.get("ANIDIRECTOR_GPU", "${p}")
GPU_SPEC = None if str(GPU_TYPE).strip().lower() in ("", "none", "cpu") else str(GPU_TYPE).strip()
SCALEDOWN_WINDOW_SEC = 60
MIN_CONTAINERS = 0
COMFY_DIR = os.environ.get("COMFY_DIR", "/opt/ComfyUI")
FOLEY_DIR = os.environ.get("FOLEY_DIR", "/opt/HunyuanVideo-Foley")
MMAUDIO_DIR = os.environ.get("MMAUDIO_DIR", "/opt/MMAudio")
FONT_DIR = os.environ.get("ANIDIRECTOR_FONT_DIR", "/usr/share/fonts/anidirector")
COMFY_API_BASE = os.environ.get("COMFY_API_BASE", "http://127.0.0.1:8188").rstrip("/")
OUTPUT_BASE_URL = os.environ.get("OUTPUT_BASE_URL", "").rstrip("/")
DEFAULT_ENGINE = "${u}"
DEFAULT_MODE = "${c}"
DEFAULT_EPISODE = "${o}"
DEFAULT_CHARACTER_ANCHOR_LOCK = "${m}"

MODEL_VOLUME_NAME = "anidirector-models"
OUTPUT_VOLUME_NAME = "anidirector-outputs"
OUTPUTS_DIR = "/outputs"
KLING_SECRET_PATH = Path(OUTPUTS_DIR) / ".kling_secret.json"
WALLET_LEDGER_PATH = Path(OUTPUTS_DIR) / "kling_wallet_ledger.json"
GPU_HEALTH_CACHE_PATH = Path(OUTPUTS_DIR) / ".gpu_health_cache.json"
KLING_JOBS_DIR = Path(OUTPUTS_DIR) / ".kling_jobs"

APIMODELS_ENDPOINT = "https://api.apimodels.app/v1/video/generations"
BEATAPI_BASE = "https://api.beatapi.io"
KLING_PRICING_USD_PER_SEC = {
    "apimodels": {"480p": 0.04165, "1080p": 0.16745},
    "beatapi": {"480p": 0.049, "1080p": 0.1576},
}
KLING_BILLING_URLS = {
    "apimodels": "https://apimodels.app/pricing",
    "beatapi": "https://beatapi.io/dashboard",
}
MODAL_L40S_USD_PER_SEC = 0.000553
MODAL_MONTHLY_QUOTA_USD = 30.00
FALLBACK_USD_THB_RATE = 33.92
FX_CACHE_TTL_SEC = 6 * 3600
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
    volumes={"/models": model_volume, "/outputs": output_volume},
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
                "elapsed_sec": round(_gpu_elapsed := (time.time() - started), 2),
                "gpu_usage_recorded": _safe_record_gpu_usage(_gpu_elapsed, "render_shot_gpu"),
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
    volumes={"/models": model_volume, "/outputs": output_volume},
)
def generate_keyframe_gpu(payload: dict) -> dict:
    """Stage 1 standalone 2D anime Keyframe generator (Animagine XL 4.0 Opt + IP-Adapter Plus SDXL)."""
    _kf_started = time.time()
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
        _safe_record_gpu_usage(time.time() - _kf_started, "generate_keyframe_gpu")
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
    _dc_started = time.time()
    res = _run_directors_cut_pipeline(payload)
    _safe_record_gpu_usage(time.time() - _dc_started, "render_directors_cut")
    return res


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
        _safe_record_gpu_usage(time.time() - started, "render_multishot_master")
        return cut_res


def _safe_output_filename(name: str) -> str:
    clean = str(name or "").strip()
    if not clean or clean.startswith(".") or "/" in clean or "\\\\" in clean or ".." in clean:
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



# ==============================================================================
# v5.0.0 CELESTIAL NEXUS: KLING 4.5 HYBRID + ASTRAL VAULT + GPU METERING + HEALTH
# ==============================================================================

def _mask_key(raw: str) -> str:
    clean = str(raw or "").strip()
    if not clean:
        return ""
    if len(clean) <= 6:
        return "sk-••••"
    prefix = "sk-" if clean.lower().startswith("sk-") else clean[:3]
    return f"{prefix}••••{clean[-4:]}"


def _norm_provider(provider: str) -> str:
    p = str(provider or "apimodels").strip().lower()
    return "beatapi" if p == "beatapi" else "apimodels"


def _load_kling_secret(reload_vol: bool = False) -> dict:
    if reload_vol:
        try:
            output_volume.reload()
        except Exception:
            pass
    env_key = os.environ.get("KLING_API_KEY", "").strip()
    env_prov = _norm_provider(os.environ.get("KLING_PROVIDER", "apimodels"))
    if env_key:
        return {
            "configured": True,
            "api_key": env_key,
            "provider": env_prov,
            "source": "modal_secret",
            "masked": _mask_key(env_key),
            "updated_at": "",
        }
    if KLING_SECRET_PATH.exists():
        try:
            data = json.loads(KLING_SECRET_PATH.read_text(encoding="utf-8"))
            if isinstance(data, dict):
                saved_key = str(data.get("api_key") or "").strip()
                saved_prov = _norm_provider(data.get("provider") or "apimodels")
                if saved_key:
                    return {
                        "configured": True,
                        "api_key": saved_key,
                        "provider": saved_prov,
                        "source": "modal_volume",
                        "masked": _mask_key(saved_key),
                        "updated_at": str(data.get("updated_at") or ""),
                    }
        except Exception:
            pass
    return {
        "configured": False,
        "api_key": "",
        "provider": "apimodels",
        "source": "none",
        "masked": "",
        "updated_at": "",
    }


def _save_kling_secret(provider: str, api_key: str, clear: bool = False) -> dict:
    Path(OUTPUTS_DIR).mkdir(parents=True, exist_ok=True)
    prov = _norm_provider(provider)
    now_iso = datetime.now(timezone.utc).isoformat()
    if clear:
        if KLING_SECRET_PATH.exists():
            KLING_SECRET_PATH.unlink()
        output_volume.commit()
        return _load_kling_secret(reload_vol=False)
    clean_key = str(api_key or "").strip()
    if len(clean_key) < 8:
        raise ValueError("API Key สั้นเกินไป (ต้องยาวอย่างน้อย 8 ตัวอักษร)")
    payload = {
        "provider": prov,
        "api_key": clean_key,
        "updated_at": now_iso,
    }
    KLING_SECRET_PATH.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    try:
        os.chmod(KLING_SECRET_PATH, 0o600)
    except Exception:
        pass
    # Also update default provider in ledger
    ledger = _load_wallet_ledger(reload_vol=False, refresh_fx=False)
    ledger["provider"] = prov
    _save_wallet_ledger(ledger, commit_vol=False)
    output_volume.commit()
    return {
        "configured": True,
        "provider": prov,
        "source": "modal_volume",
        "masked": _mask_key(clean_key),
        "updated_at": now_iso,
    }


def _fetch_usd_thb_rate(ledger: dict | None = None) -> tuple[float, str, str]:
    now = time.time()
    if isinstance(ledger, dict):
        cached_rate = float(ledger.get("usd_thb_rate") or 0.0)
        cached_ts = float(ledger.get("fx_updated_epoch") or 0.0)
        cached_src = str(ledger.get("fx_source") or "fallback")
        if cached_rate > 10.0 and cached_src == "live" and (now - cached_ts) < FX_CACHE_TTL_SEC:
            return cached_rate, cached_src, str(ledger.get("fx_updated_at") or "")
    try:
        req = urllib.request.Request(
            "https://open.er-api.com/v6/latest/USD",
            headers={"User-Agent": "AniDirectorOS/5.0"},
        )
        with urllib.request.urlopen(req, timeout=4) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        thb = float((data.get("rates") or {}).get("THB") or 0.0)
        if 20.0 <= thb <= 60.0:
            return round(thb, 4), "live", datetime.now(timezone.utc).isoformat()
    except Exception:
        pass
    return FALLBACK_USD_THB_RATE, "fallback", datetime.now(timezone.utc).isoformat()


def _load_wallet_ledger(reload_vol: bool = True, refresh_fx: bool = True) -> dict:
    if reload_vol:
        try:
            output_volume.reload()
        except Exception:
            pass
    ledger: dict = {}
    if WALLET_LEDGER_PATH.exists():
        try:
            raw = json.loads(WALLET_LEDGER_PATH.read_text(encoding="utf-8"))
            if isinstance(raw, dict):
                ledger = raw
        except Exception:
            ledger = {}
    ledger.setdefault("provider", "apimodels")
    ledger.setdefault("balance_usd", 0.0)
    ledger.setdefault("usd_thb_rate", FALLBACK_USD_THB_RATE)
    ledger.setdefault("fx_source", "fallback")
    ledger.setdefault("fx_updated_at", "")
    ledger.setdefault("fx_updated_epoch", 0.0)
    if not isinstance(ledger.get("topups"), list):
        ledger["topups"] = []
    if not isinstance(ledger.get("transactions"), list):
        ledger["transactions"] = []
    ledger["provider"] = _norm_provider(ledger.get("provider"))
    ledger["balance_usd"] = round(max(0.0, float(ledger.get("balance_usd") or 0.0)), 6)

    if refresh_fx:
        rate, src, updated_at = _fetch_usd_thb_rate(ledger)
        changed = abs(rate - float(ledger.get("usd_thb_rate") or 0.0)) > 1e-6 or src != ledger.get("fx_source")
        ledger["usd_thb_rate"] = rate
        ledger["fx_source"] = src
        ledger["fx_updated_at"] = updated_at
        if src == "live":
            ledger["fx_updated_epoch"] = time.time()
        if changed and WALLET_LEDGER_PATH.parent.exists():
            try:
                _save_wallet_ledger(ledger, commit_vol=True)
            except Exception:
                pass
    return ledger


def _save_wallet_ledger(ledger: dict, commit_vol: bool = True) -> None:
    Path(OUTPUTS_DIR).mkdir(parents=True, exist_ok=True)
    WALLET_LEDGER_PATH.write_text(json.dumps(ledger, ensure_ascii=False, indent=2), encoding="utf-8")
    if commit_vol:
        output_volume.commit()


def _wallet_summary(ledger: dict, secret_info: dict | None = None) -> dict:
    sec = secret_info if isinstance(secret_info, dict) else _load_kling_secret(reload_vol=False)
    rate = float(ledger.get("usd_thb_rate") or FALLBACK_USD_THB_RATE)
    bal_usd = round(max(0.0, float(ledger.get("balance_usd") or 0.0)), 6)
    bal_thb = round(bal_usd * rate, 2)
    active_prov = _norm_provider(sec.get("provider") if sec.get("configured") else ledger.get("provider"))
    return {
        "provider": active_prov,
        "billing_url": KLING_BILLING_URLS.get(active_prov, KLING_BILLING_URLS["apimodels"]),
        "billing_urls": KLING_BILLING_URLS,
        "pricing_usd_per_sec": KLING_PRICING_USD_PER_SEC,
        "usd_thb_rate": rate,
        "fx_source": str(ledger.get("fx_source") or "fallback"),
        "fx_updated_at": str(ledger.get("fx_updated_at") or ""),
        "balance_usd": bal_usd,
        "balance_thb": bal_thb,
        "low_balance": bal_thb < 70.0,
        "kling_api_key": {
            "configured": bool(sec.get("configured")),
            "provider": active_prov,
            "masked": str(sec.get("masked") or ""),
            "source": str(sec.get("source") or "none"),
            "updated_at": str(sec.get("updated_at") or ""),
        },
        "topups": list(ledger.get("topups") or [])[:50],
        "transactions": list(ledger.get("transactions") or [])[:100],
    }


def _monthly_usage_path(dt: datetime | None = None) -> tuple[str, Path]:
    now = dt or datetime.now(timezone.utc)
    month_key = now.strftime("%Y-%m")
    return month_key, Path(OUTPUTS_DIR) / f"usage_{month_key}.json"


def _get_monthly_usage(reload_vol: bool = True) -> dict:
    if reload_vol:
        try:
            output_volume.reload()
        except Exception:
            pass
    now = datetime.now(timezone.utc)
    month_key, upath = _monthly_usage_path(now)
    data: dict = {}
    if upath.exists():
        try:
            raw = json.loads(upath.read_text(encoding="utf-8"))
            if isinstance(raw, dict):
                data = raw
        except Exception:
            data = {}
    gpu_sec = round(max(0.0, float(data.get("gpu_seconds_used") or 0.0)), 2)
    used_usd = round(gpu_sec * MODAL_L40S_USD_PER_SEC, 4)
    rem_usd = round(max(0.0, MODAL_MONTHLY_QUOTA_USD - used_usd), 4)
    rem_pct = round(max(0.0, min(100.0, (rem_usd / MODAL_MONTHLY_QUOTA_USD) * 100.0)), 2)
    ledger = _load_wallet_ledger(reload_vol=False, refresh_fx=False)
    rate = float(ledger.get("usd_thb_rate") or FALLBACK_USD_THB_RATE)
    next_month = datetime(now.year + (1 if now.month == 12 else 0), 1 if now.month == 12 else now.month + 1, 1, tzinfo=timezone.utc)
    return {
        "month": month_key,
        "quota_usd": MODAL_MONTHLY_QUOTA_USD,
        "quota_thb": round(MODAL_MONTHLY_QUOTA_USD * rate, 2),
        "rate_usd_per_sec": MODAL_L40S_USD_PER_SEC,
        "gpu_seconds_used": gpu_sec,
        "used_usd": used_usd,
        "used_thb": round(used_usd * rate, 2),
        "remaining_usd": rem_usd,
        "remaining_thb": round(rem_usd * rate, 2),
        "remaining_pct": rem_pct,
        "usd_thb_rate": rate,
        "is_recharge_day": now.day == 1,
        "resets_at": next_month.isoformat(),
        "events_count": int(len(data.get("events") or [])),
        "recent_events": list(data.get("events") or [])[:20],
        "updated_at": str(data.get("updated_at") or ""),
    }


def _record_gpu_usage(gpu_seconds: float, task_label: str, gpu_telemetry: dict | None = None) -> dict:
    Path(OUTPUTS_DIR).mkdir(parents=True, exist_ok=True)
    try:
        output_volume.reload()
    except Exception:
        pass
    secs = round(max(0.0, float(gpu_seconds or 0.0)), 2)
    now = datetime.now(timezone.utc)
    month_key, upath = _monthly_usage_path(now)
    data: dict = {"month": month_key, "gpu_seconds_used": 0.0, "events": []}
    if upath.exists():
        try:
            raw = json.loads(upath.read_text(encoding="utf-8"))
            if isinstance(raw, dict):
                data = raw
        except Exception:
            pass
    prev_sec = float(data.get("gpu_seconds_used") or 0.0)
    new_sec = round(prev_sec + secs, 2)
    events = list(data.get("events") or [])
    events.insert(0, {
        "at": now.isoformat(),
        "task": str(task_label or "gpu_task"),
        "seconds": secs,
        "cost_usd": round(secs * MODAL_L40S_USD_PER_SEC, 5),
    })
    data["month"] = month_key
    data["gpu_seconds_used"] = new_sec
    data["used_usd"] = round(new_sec * MODAL_L40S_USD_PER_SEC, 4)
    data["updated_at"] = now.isoformat()
    data["events"] = events[:100]
    upath.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    if isinstance(gpu_telemetry, dict) and gpu_telemetry.get("name"):
        _write_gpu_health_cache(gpu_telemetry, commit_vol=False)
    output_volume.commit()
    return {"month": month_key, "seconds_added": secs, "total_seconds": new_sec}


def _safe_record_gpu_usage(gpu_seconds: float, task_label: str) -> bool:
    try:
        _record_gpu_usage(gpu_seconds, task_label, _run_nvidia_smi_probe())
        return True
    except Exception:
        return False


def _run_nvidia_smi_probe() -> dict:
    try:
        res = subprocess.run(
            ["nvidia-smi", "--query-gpu=name,memory.total,driver_version", "--format=csv,noheader"],
            capture_output=True,
            text=True,
            timeout=10,
        )
        if res.returncode == 0 and res.stdout.strip():
            line = res.stdout.strip().splitlines()[0]
            parts = [p.strip() for p in line.split(",")]
            return {
                "ok": True,
                "name": parts[0] if len(parts) > 0 else (GPU_SPEC or "GPU"),
                "memory_total": parts[1] if len(parts) > 1 else "",
                "driver_version": parts[2] if len(parts) > 2 else "",
                "probed_at": datetime.now(timezone.utc).isoformat(),
            }
    except Exception as exc:
        return {"ok": False, "error": str(exc), "probed_at": datetime.now(timezone.utc).isoformat()}
    return {"ok": False, "error": "nvidia-smi unavailable", "probed_at": datetime.now(timezone.utc).isoformat()}


def _write_gpu_health_cache(telemetry: dict, commit_vol: bool = True) -> None:
    Path(OUTPUTS_DIR).mkdir(parents=True, exist_ok=True)
    GPU_HEALTH_CACHE_PATH.write_text(json.dumps(telemetry, ensure_ascii=False, indent=2), encoding="utf-8")
    if commit_vol:
        output_volume.commit()


def _read_gpu_health_cache() -> dict | None:
    if not GPU_HEALTH_CACHE_PATH.exists():
        return None
    try:
        raw = json.loads(GPU_HEALTH_CACHE_PATH.read_text(encoding="utf-8"))
        return raw if isinstance(raw, dict) else None
    except Exception:
        return None


def _safe_kling_job_id(job_id: str) -> str:
    clean = str(job_id or "").strip()
    if not re.fullmatch(r"k45_[a-zA-Z0-9_-]{6,48}", clean):
        return ""
    return clean


def _kling_job_path(job_id: str) -> Path:
    return KLING_JOBS_DIR / f"{job_id}.json"


def _write_kling_job(job_data: dict, commit_vol: bool = True) -> None:
    KLING_JOBS_DIR.mkdir(parents=True, exist_ok=True)
    job_id = str(job_data.get("job_id") or "")
    _kling_job_path(job_id).write_text(json.dumps(job_data, ensure_ascii=False, indent=2), encoding="utf-8")
    if commit_vol:
        output_volume.commit()


def _read_kling_job(job_id: str, reload_vol: bool = True) -> dict | None:
    safe_id = _safe_kling_job_id(job_id)
    if not safe_id:
        return None
    if reload_vol:
        try:
            output_volume.reload()
        except Exception:
            pass
    p = _kling_job_path(safe_id)
    if not p.exists():
        return None
    try:
        raw = json.loads(p.read_text(encoding="utf-8"))
        return raw if isinstance(raw, dict) else None
    except Exception:
        return None


def _compute_kling_estimate(
    provider: str,
    duration_sec: int,
    resolution: str,
    auto_modal_upscale: bool = True,
    ledger: dict | None = None,
    secret_info: dict | None = None,
) -> dict:
    prov = _norm_provider(provider)
    min_dur = 4 if prov == "beatapi" else 3
    dur = max(min_dur, min(45, int(round(float(duration_sec or 15)))))
    res_norm = "1080p" if str(resolution or "480p").strip().lower() == "1080p" else "480p"
    rate_sec = float(KLING_PRICING_USD_PER_SEC[prov][res_norm])
    cost_usd = round(dur * rate_sec, 6)
    led = ledger if isinstance(ledger, dict) else _load_wallet_ledger(reload_vol=True, refresh_fx=True)
    sec = secret_info if isinstance(secret_info, dict) else _load_kling_secret(reload_vol=False)
    fx = float(led.get("usd_thb_rate") or FALLBACK_USD_THB_RATE)
    bal_usd = round(max(0.0, float(led.get("balance_usd") or 0.0)), 6)
    cost_thb = round(cost_usd * fx, 2)
    bal_thb = round(bal_usd * fx, 2)
    native_1080_thb = round(dur * float(KLING_PRICING_USD_PER_SEC[prov]["1080p"]) * fx, 2)
    savings_thb = round(max(0.0, native_1080_thb - cost_thb), 2) if res_norm == "480p" else 0.0
    after_usd = round(bal_usd - cost_usd, 6)
    after_thb = round(after_usd * fx, 2)
    return {
        "ok": True,
        "provider": prov,
        "resolution": res_norm,
        "duration_sec": dur,
        "auto_modal_upscale": bool(auto_modal_upscale) and res_norm == "480p",
        "rate_usd_per_sec": rate_sec,
        "cost_usd": cost_usd,
        "cost_thb": cost_thb,
        "native_1080p_thb": native_1080_thb,
        "savings_thb": savings_thb,
        "usd_thb_rate": fx,
        "fx_source": str(led.get("fx_source") or "fallback"),
        "balance_usd": bal_usd,
        "balance_thb": bal_thb,
        "post_balance_usd": max(0.0, after_usd),
        "post_balance_thb": max(0.0, after_thb),
        "sufficient_balance": bal_usd + 1e-6 >= cost_usd,
        "key_configured": bool(sec.get("configured")),
        "billing_url": KLING_BILLING_URLS[prov],
    }


def _http_req_json(method: str, url: str, headers: dict, payload: dict | None = None, timeout: int = 60) -> tuple[int, dict]:
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            raw = resp.read().decode("utf-8", errors="ignore")
            return resp.status, (json.loads(raw) if raw.strip() else {})
    except urllib.error.HTTPError as err:
        raw = err.read().decode("utf-8", errors="ignore")
        try:
            parsed = json.loads(raw)
        except Exception:
            parsed = {"raw": raw[:500]}
        return err.code, parsed


def _beatapi_upload_frame(api_key: str, data_uri_or_url: str) -> str:
    clean = str(data_uri_or_url or "").strip()
    if not clean:
        return ""
    if clean.startswith("https://") or clean.startswith("http://"):
        return clean
    if not clean.startswith("data:image/"):
        raise ValueError("BeatAPI frame must be an HTTPS URL or data:image/... URI")
    header, b64_part = clean.split(",", 1)
    mime = header.split(";")[0].replace("data:", "") or "image/jpeg"
    ext = "png" if "png" in mime else ("webp" if "webp" in mime else "jpg")
    img_bytes = base64.b64decode(b64_part)
    boundary = f"----AniDir{uuid.uuid4().hex}"
    body = (
        f"--{boundary}\\r\\n"
        f'Content-Disposition: form-data; name="file"; filename="frame.{ext}"\\r\\n'
        f"Content-Type: {mime}\\r\\n\\r\\n"
    ).encode("utf-8") + img_bytes + f"\\r\\n--{boundary}--\\r\\n".encode("utf-8")
    req = urllib.request.Request(
        f"{BEATAPI_BASE}/v1/files",
        data=body,
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": f"multipart/form-data; boundary={boundary}",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=60) as resp:
        res = json.loads(resp.read().decode("utf-8"))
    url = str((res.get("data") or {}).get("url") or res.get("url") or "").strip()
    if not url:
        raise RuntimeError(f"BeatAPI file upload returned no URL: {str(res)[:300]}")
    return url


def _submit_kling_provider(
    provider: str,
    api_key: str,
    prompt: str,
    duration_sec: int,
    resolution: str,
    first_frame: str = "",
    last_frame: str = "",
) -> dict:
    prov = _norm_provider(provider)
    auth_headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
    }
    if prov == "beatapi":
        dur = max(4, min(45, int(duration_sec)))
        body: dict = {
            "model": "kling-v4.5-preview",
            "prompt": prompt,
            "duration": dur,
            "aspect_ratio": "9:16",
            "resolution": resolution,
            "generate_audio": True,
        }
        if resolution == "480p":
            body["draft"] = True
        imgs: list[str] = []
        if first_frame:
            imgs.append(_beatapi_upload_frame(api_key, first_frame))
        if last_frame:
            imgs.append(_beatapi_upload_frame(api_key, last_frame))
        if imgs:
            body["images"] = imgs[:2]
        code, res = _http_req_json("POST", f"{BEATAPI_BASE}/v1/videos/tasks", auth_headers, body, timeout=60)
        if code >= 400:
            err = res.get("error") or {}
            raise RuntimeError(f"BeatAPI HTTP {code}: {err.get('message') or res.get('msg') or str(res)[:300]}")
        task_id = str((res.get("data") or {}).get("id") or res.get("id") or "").strip()
        if not task_id:
            raise RuntimeError(f"BeatAPI missing task id: {str(res)[:300]}")
        return {"provider": prov, "task_id": task_id, "duration_sec": dur, "resolution": resolution}

    # APIMODELS (DEFAULT)
    dur = max(3, min(45, int(duration_sec)))
    body = {
        "model": "kling-4.5-preview",
        "resolution": resolution,
        "duration": dur,
    }
    if prompt:
        body["prompt"] = prompt
    has_frames = bool(first_frame or last_frame)
    if not has_frames:
        body["aspect_ratio"] = "9:16"
    if first_frame:
        body["first_frame_url"] = first_frame
    if last_frame:
        body["last_frame_url"] = last_frame
    code, res = _http_req_json("POST", APIMODELS_ENDPOINT, auth_headers, body, timeout=60)
    if code >= 400 or (isinstance(res.get("code"), int) and res.get("code") != 200):
        raise RuntimeError(f"APIMODELS HTTP {code}: {res.get('msg') or res.get('message') or str(res)[:300]}")
    task_id = str((res.get("data") or {}).get("taskId") or res.get("taskId") or res.get("task_id") or "").strip()
    if not task_id:
        raise RuntimeError(f"APIMODELS missing taskId: {str(res)[:300]}")
    return {"provider": prov, "task_id": task_id, "duration_sec": dur, "resolution": resolution}


def _poll_kling_provider(provider: str, api_key: str, task_id: str) -> dict:
    prov = _norm_provider(provider)
    headers = {"Authorization": f"Bearer {api_key}"}
    if prov == "beatapi":
        code, res = _http_req_json("GET", f"{BEATAPI_BASE}/v1/tasks/{urllib.parse.quote(task_id)}", headers, None, timeout=30)
        if code >= 400:
            return {"state": "running", "detail": f"poll HTTP {code}"}
        data = res.get("data") or {}
        st = str(data.get("status") or "").lower()
        if st == "succeeded":
            out = data.get("output") or {}
            video_url = str(out.get("url") or ((out.get("media") or [{}])[0].get("url") if isinstance(out.get("media"), list) and out.get("media") else "") or "")
            usage = data.get("usage") or {}
            billed_sec = int(usage.get("billable_duration_seconds") or 0)
            charged_usd = float(usage.get("credits_charged") or 0.0)
            return {"state": "completed", "video_url": video_url, "billed_sec": billed_sec, "charged_usd": charged_usd}
        if st == "failed":
            return {"state": "failed", "error": str(data.get("error_message") or data.get("error_code") or "BeatAPI task failed")}
        return {"state": "running", "detail": st or "processing"}

    # APIMODELS
    q_url = f"{APIMODELS_ENDPOINT}?task_id={urllib.parse.quote(task_id)}"
    code, res = _http_req_json("GET", q_url, headers, None, timeout=30)
    if code >= 400:
        return {"state": "running", "detail": f"poll HTTP {code}"}
    data = res.get("data") or {}
    st = str(data.get("state") or "").lower()
    if st in ("completed", "succeeded", "success"):
        urls = data.get("resultUrls") or data.get("result_urls") or []
        video_url = str(urls[0] if isinstance(urls, list) and urls else (data.get("video_url") or "")).strip()
        if not video_url:
            return {"state": "failed", "error": "APIMODELS completed without video URL"}
        return {"state": "completed", "video_url": video_url, "billed_sec": int(data.get("duration") or 0), "charged_usd": 0.0}
    if st in ("failed", "error", "canceled"):
        return {"state": "failed", "error": str(data.get("failMsg") or data.get("msg") or "APIMODELS task failed")}
    return {"state": "running", "detail": st or "processing"}


@app.function(
    image=gpu_image,
    gpu=GPU_SPEC,
    timeout=120,
    scaledown_window=SCALEDOWN_WINDOW_SEC,
    min_containers=MIN_CONTAINERS,
    volumes={"/models": model_volume, "/outputs": output_volume},
)
def probe_gpu_health() -> dict:
    t0 = time.time()
    tel = _run_nvidia_smi_probe()
    elapsed = round(time.time() - t0, 2)
    _record_gpu_usage(max(elapsed, 1.0), "probe_gpu_health", tel)
    return {"ok": bool(tel.get("ok")), "gpu": tel, "probe_seconds": elapsed}


@app.function(
    image=gpu_image,
    gpu=GPU_SPEC,
    timeout=1200,
    scaledown_window=SCALEDOWN_WINDOW_SEC,
    min_containers=MIN_CONTAINERS,
    volumes={"/models": model_volume, "/outputs": output_volume},
)
def postprocess_kling45_gpu(job_cfg: dict) -> dict:
    """Download Kling 4.5 video -> Free Modal L40S Real-ESRGAN 1080x1920 + Optional Multi-Part Stitch + Gold Poetic Overlay -> Vault."""
    started = time.time()
    video_url = str(job_cfg.get("video_url") or "").strip()
    if not video_url:
        raise ValueError("Missing Kling 4.5 output video_url")
    episode_code = str(job_cfg.get("episode_code") or DEFAULT_EPISODE).strip() or "EP"
    resolution = str(job_cfg.get("resolution") or "480p").lower()
    auto_modal_upscale = bool(job_cfg.get("auto_modal_upscale", True))
    upscale_model = str(job_cfg.get("upscale_model") or "realesr-animevideov3")
    ending_mode = str(job_cfg.get("ending_mode") or "poetic_overlay").lower()
    if ending_mode not in ("poetic_overlay", "dedicated_end_card", "none"):
        ending_mode = "poetic_overlay"
    verse_text = str(job_cfg.get("verse") or "Even in the longest night,\\nsmall paws guard the dawn.").strip()
    font_label = str(job_cfg.get("font_label") or "Playfair Display Italic")
    overlay_pos = str(job_cfg.get("overlay_position") or "auto")
    overlay_dur = max(1.5, min(5.0, float(job_cfg.get("overlay_duration_sec") or 3.0)))
    end_card_dur = max(2.0, min(12.0, float(job_cfg.get("end_card_duration_sec") or 4.0)))
    stitch_names = [n for n in (job_cfg.get("stitch_vault_filenames") or []) if _safe_output_filename(str(n))]
    provider = _norm_provider(job_cfg.get("provider") or "apimodels")
    public_base = str(job_cfg.get("_public_base_url") or OUTPUT_BASE_URL or "").rstrip("/")

    output_volume.reload()
    applied_fx: list[str] = [f"source:kling_4.5_preview:{provider}:{resolution}"]
    cmd_log: list[str] = []
    upscale_engine = "cover_scale_1080x1920"
    end_card_font_used = ""

    with tempfile.TemporaryDirectory(prefix="anidirector_k45_") as td:
        tmp = Path(td)
        raw_mp4 = tmp / "kling_raw.mp4"
        req = urllib.request.Request(video_url, headers={"User-Agent": "AniDirectorOS/5.0"})
        with urllib.request.urlopen(req, timeout=180) as resp:
            raw_mp4.write_bytes(resp.read())
        if not raw_mp4.exists() or raw_mp4.stat().st_size == 0:
            raise RuntimeError("Downloaded Kling 4.5 video is empty")

        src_dur, has_audio, src_w, src_h = _probe_media(str(raw_mp4))
        cur_mp4 = tmp / "kling_1080.mp4"

        if resolution == "480p" and auto_modal_upscale and (src_w < 1000 or src_h < 1800):
            # Upscale video frames via Real-ESRGAN while preserving Kling native stereo audio
            up_vid = tmp / "kling_esrgan.mp4"
            used_esr = _upscale_video_realesrgan_gpu(str(raw_mp4), str(up_vid), upscale_model, 1080, 1920)
            upscale_engine = f"real_esrgan:{used_esr}"
            applied_fx.append(f"real_esrgan:{used_esr}:1080x1920_0px_bars")
            if has_audio:
                _run_cmd([
                    "ffmpeg", "-y", "-i", str(up_vid), "-i", str(raw_mp4),
                    "-map", "0:v:0", "-map", "1:a:0",
                    "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-ac", "2",
                    "-movflags", "+faststart", "-shortest", str(cur_mp4),
                ], "mux kling stereo audio", cmd_log)
            else:
                shutil.copy2(up_vid, cur_mp4)
        else:
            vf = "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=24,format=yuv420p"
            cmd = ["ffmpeg", "-y", "-i", str(raw_mp4), "-vf", vf, "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709"]
            if has_audio:
                cmd += ["-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-ac", "2"]
            else:
                cmd += ["-an"]
            cmd += ["-movflags", "+faststart", str(cur_mp4)]
            _run_cmd(cmd, "normalize 1080x1920 native", cmd_log)
            applied_fx.append("native_1080x1920_cover_crop_0px_bars")

        # Optional Multi-Part FFmpeg Stitching with existing Vault clips
        if stitch_names:
            part_files: list[Path] = []
            for sname in stitch_names:
                p_src = Path(OUTPUTS_DIR) / sname
                if p_src.exists() and p_src.stat().st_size > 0:
                    norm_p = tmp / f"part_{len(part_files):02d}.mp4"
                    pdur, paud, _, _ = _probe_media(str(p_src))
                    if paud:
                        _run_cmd(["ffmpeg", "-y", "-i", str(p_src), "-vf", "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=24,format=yuv420p", "-af", "aresample=44100,aformat=channel_layouts=stereo", "-c:v", "libx264", "-preset", "fast", "-crf", "18", "-c:a", "aac", "-b:a", "192k", str(norm_p)], f"norm part {sname}", cmd_log)
                    else:
                        _run_cmd(["ffmpeg", "-y", "-i", str(p_src), "-f", "lavfi", "-t", f"{pdur:.3f}", "-i", "anullsrc=channel_layout=stereo:sample_rate=44100", "-map", "0:v:0", "-map", "1:a:0", "-vf", "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=24,format=yuv420p", "-c:v", "libx264", "-preset", "fast", "-crf", "18", "-c:a", "aac", "-b:a", "192k", "-shortest", str(norm_p)], f"norm silent part {sname}", cmd_log)
                    part_files.append(norm_p)
            if part_files:
                part_files.append(cur_mp4)
                concat_txt = tmp / "stitch_list.txt"
                concat_txt.write_text("\\n".join(f"file '{p}'" for p in part_files) + "\\n", encoding="utf-8")
                stitched = tmp / "stitched_k45.mp4"
                _run_cmd(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(concat_txt), "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(stitched)], "multipart stitch", cmd_log)
                cur_mp4 = stitched
                applied_fx.append(f"multipart_stitch:{len(part_files)}_parts")

        cur_dur, cur_has_audio, _, _ = _probe_media(str(cur_mp4))
        final_mp4 = tmp / "kling_final_master.mp4"

        if ending_mode == "poetic_overlay" and verse_text:
            chosen_band = _choose_clear_overlay_band(str(cur_mp4), overlay_pos)
            layers, end_card_font_used = _render_poetic_overlay_layers(
                tmp / "po_layers",
                verse=verse_text,
                font_label=font_label,
                text_color="#FFFFFF",
                width=1080,
                height=1920,
                position=chosen_band,
            )
            ov_start = max(0.0, cur_dur - overlay_dur)
            fc_inputs: list[str] = []
            fc_parts: list[str] = []
            prev_lbl = "0:v"
            step_dur = max(0.35, min(0.75, (overlay_dur * 0.6) / max(1, len(layers))))
            for li, lpng in enumerate(layers):
                fc_inputs += ["-loop", "1", "-t", f"{cur_dur:.3f}", "-i", str(lpng)]
                l_start = ov_start + (0.0 if li == 0 else min(overlay_dur - 0.5, (li - 1) * step_dur))
                fc_parts.append(f"[{li + 1}:v]format=rgba,fade=t=in:st={l_start:.2f}:d=0.45:alpha=1[ov{li}]")
                nxt_lbl = f"vov{li}"
                fc_parts.append(f"[{prev_lbl}][ov{li}]overlay=0:0:enable='gte(t,{l_start:.2f})'[{nxt_lbl}]")
                prev_lbl = nxt_lbl
            cmd = ["ffmpeg", "-y", "-i", str(cur_mp4)] + fc_inputs + [
                "-filter_complex", ";".join(fc_parts),
                "-map", f"[{prev_lbl}]",
            ]
            if cur_has_audio:
                cmd += ["-map", "0:a:0", "-c:a", "copy"]
            cmd += ["-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p", "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", "-movflags", "+faststart", "-shortest", str(final_mp4)]
            _run_cmd(cmd, "apply poetic overlay", cmd_log)
            applied_fx.append(f"poetic_overlay_gold:{chosen_band}:{overlay_dur:.1f}s({end_card_font_used})")
        elif ending_mode == "dedicated_end_card" and verse_text:
            ec_png = tmp / "end_card.png"
            end_card_font_used = _render_end_card_png(
                ec_png,
                verse=verse_text,
                font_label=font_label,
                text_color="#FFFFFF",
                glow_color="#F59E0B",
                bg_path=None,
                width=1080,
                height=1920,
            )
            ec_mp4 = tmp / "end_card.mp4"
            _run_cmd([
                "ffmpeg", "-y", "-loop", "1", "-t", f"{end_card_dur:.2f}", "-i", str(ec_png),
                "-f", "lavfi", "-t", f"{end_card_dur:.2f}", "-i", "anullsrc=channel_layout=stereo:sample_rate=44100",
                "-vf", "fps=24,format=yuv420p,fade=t=in:st=0:d=0.6,fade=t=out:st=" + f"{max(0.1, end_card_dur - 0.6):.2f}:d=0.6",
                "-c:v", "libx264", "-preset", "fast", "-crf", "18", "-c:a", "aac", "-b:a", "192k", "-shortest", str(ec_mp4),
            ], "render end card clip", cmd_log)
            ec_list = tmp / "ec_concat.txt"
            ec_list.write_text(f"file '{cur_mp4}'\\nfile '{ec_mp4}'\\n", encoding="utf-8")
            _run_cmd(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(ec_list), "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", str(final_mp4)], "append end card", cmd_log)
            applied_fx.append(f"dedicated_end_card:{end_card_dur:.1f}s({end_card_font_used})")
        else:
            shutil.copy2(cur_mp4, final_mp4)

        final_dur, _, _, _ = _probe_media(str(final_mp4))
        vault_meta = {
            "episode_code": episode_code,
            "preset": f"kling45_{provider}",
            "resolution": "1080x1920",
            "fps": 24,
            "duration_sec": round(final_dur, 2),
            "upscale_engine": upscale_engine,
            "audio_engines": {"native": f"kling_4.5_preview_stereo ({provider})"},
            "ending_mode": ending_mode,
            "end_card_font_used": end_card_font_used,
            "applied_fx": applied_fx,
        }
        out_fname, saved_meta = _save_output_to_vault(final_mp4, vault_meta)
        gpu_elapsed = round(time.time() - started, 2)
        _record_gpu_usage(gpu_elapsed, "postprocess_kling45_gpu", _run_nvidia_smi_probe())
        rel_stream = f"/outputs/{urllib.parse.quote(out_fname)}"
        stream_url = f"{public_base}{rel_stream}" if public_base else rel_stream
        return {
            "ok": True,
            "output_filename": out_fname,
            "stream_url": stream_url,
            "download_url": f"{stream_url}?download=1",
            "output_meta": saved_meta,
            "duration_sec": round(final_dur, 2),
            "size_bytes": int(saved_meta.get("size_bytes") or 0),
            "resolution": "1080x1920",
            "upscale_engine": upscale_engine,
            "applied_fx": applied_fx,
            "gpu_seconds": gpu_elapsed,
        }


@app.function(
    image=image,
    cpu=2.0,
    memory=2048,
    timeout=1800,
    scaledown_window=SCALEDOWN_WINDOW_SEC,
    min_containers=MIN_CONTAINERS,
    volumes={"/outputs": output_volume},
)
def kling45_orchestrate_cpu(job_id: str, public_base: str = "") -> dict:
    """Zero-GPU-cost poller for Kling 4.5 API -> triggers Modal L40S Real-ESRGAN 1080p only after success -> Zero charge on failure."""
    job = _read_kling_job(job_id, reload_vol=True)
    if not job:
        return {"ok": False, "error": f"Job {job_id} not found"}
    sec = _load_kling_secret(reload_vol=False)
    api_key = sec.get("api_key", "")
    provider = _norm_provider(job.get("provider") or sec.get("provider") or "apimodels")
    task_id = str(job.get("provider_task_id") or "").strip()
    cost_usd = float(job.get("estimated_cost_usd") or 0.0)
    cost_thb = float(job.get("estimated_cost_thb") or 0.0)

    def _fail_and_refund(err_msg: str) -> dict:
        now_iso = datetime.now(timezone.utc).isoformat()
        job.update({"status": "failed", "stage": "failed_refunded", "error": err_msg, "charged_usd": 0.0, "charged_thb": 0.0, "updated_at": now_iso})
        _write_kling_job(job, commit_vol=False)
        ledger = _load_wallet_ledger(reload_vol=True, refresh_fx=False)
        txs = list(ledger.get("transactions") or [])
        txs.insert(0, {
            "id": f"tx_{uuid.uuid4().hex[:10]}",
            "at": now_iso,
            "job_id": job_id,
            "provider": provider,
            "resolution": str(job.get("resolution") or "480p"),
            "duration_sec": int(job.get("duration_sec") or 0),
            "episode_code": str(job.get("episode_code") or ""),
            "status": "failed_refunded",
            "amount_usd": 0.0,
            "amount_thb": 0.0,
            "note": err_msg[:180],
        })
        ledger["transactions"] = txs[:100]
        _save_wallet_ledger(ledger, commit_vol=True)
        return {"ok": False, "status": "failed", "error": err_msg, "charged_usd": 0.0, "charged_thb": 0.0}

    if not api_key or not task_id:
        return _fail_and_refund("Missing Kling API key or provider task_id")

    deadline = time.time() + 1200
    video_url = ""
    billed_sec = int(job.get("duration_sec") or 0)
    charged_usd_api = 0.0

    while time.time() < deadline:
        poll = _poll_kling_provider(provider, api_key, task_id)
        if poll["state"] == "completed":
            video_url = str(poll.get("video_url") or "")
            if poll.get("billed_sec"):
                billed_sec = int(poll["billed_sec"])
            charged_usd_api = float(poll.get("charged_usd") or 0.0)
            break
        if poll["state"] == "failed":
            return _fail_and_refund(str(poll.get("error") or "Kling 4.5 generation failed"))
        job["stage"] = f"kling_{poll.get('detail') or 'rendering'}"
        job["updated_at"] = datetime.now(timezone.utc).isoformat()
        _write_kling_job(job, commit_vol=True)
        time.sleep(10)

    if not video_url:
        return _fail_and_refund("Timed out waiting for Kling 4.5 video (no charge)")

    # Trigger Free Modal L40S 1080p Post-Production
    job["stage"] = "modal_upscaling_1080p"
    job["updated_at"] = datetime.now(timezone.utc).isoformat()
    _write_kling_job(job, commit_vol=True)

    try:
        pp_res = postprocess_kling45_gpu.remote({
            "video_url": video_url,
            "provider": provider,
            "episode_code": job.get("episode_code") or DEFAULT_EPISODE,
            "resolution": job.get("resolution") or "480p",
            "auto_modal_upscale": bool(job.get("auto_modal_upscale", True)),
            "upscale_model": job.get("upscale_model") or "realesr-animevideov3",
            "ending_mode": job.get("ending_mode") or "poetic_overlay",
            "verse": job.get("verse") or "",
            "font_label": job.get("font_label") or "Playfair Display Italic",
            "overlay_position": job.get("overlay_position") or "auto",
            "overlay_duration_sec": job.get("overlay_duration_sec") or 3.0,
            "end_card_duration_sec": job.get("end_card_duration_sec") or 4.0,
            "stitch_vault_filenames": job.get("stitch_vault_filenames") or [],
            "_public_base_url": public_base,
        })
    except Exception as exc:
        return _fail_and_refund(f"Modal 1080p post-processing error: {str(exc)[:220]}")

    # Deduct exact completed cost from ledger
    res_norm = "1080p" if str(job.get("resolution") or "480p").lower() == "1080p" else "480p"
    actual_usd = round(charged_usd_api if charged_usd_api > 0 else (billed_sec * float(KLING_PRICING_USD_PER_SEC[provider][res_norm])), 6)
    if actual_usd <= 0:
        actual_usd = cost_usd
    ledger = _load_wallet_ledger(reload_vol=True, refresh_fx=False)
    fx = float(ledger.get("usd_thb_rate") or FALLBACK_USD_THB_RATE)
    actual_thb = round(actual_usd * fx, 2)
    new_bal_usd = round(max(0.0, float(ledger.get("balance_usd") or 0.0) - actual_usd), 6)
    now_iso = datetime.now(timezone.utc).isoformat()
    ledger["balance_usd"] = new_bal_usd
    txs = list(ledger.get("transactions") or [])
    txs.insert(0, {
        "id": f"tx_{uuid.uuid4().hex[:10]}",
        "at": now_iso,
        "job_id": job_id,
        "provider": provider,
        "resolution": res_norm,
        "duration_sec": billed_sec,
        "episode_code": str(job.get("episode_code") or ""),
        "status": "completed",
        "amount_usd": actual_usd,
        "amount_thb": actual_thb,
        "output_filename": str(pp_res.get("output_filename") or ""),
        "note": "Kling 4.5 + Modal L40S 1080p" if job.get("auto_modal_upscale") else "Kling 4.5 Native",
    })
    ledger["transactions"] = txs[:100]
    _save_wallet_ledger(ledger, commit_vol=False)

    job.update({
        "status": "done",
        "stage": "completed",
        "charged_usd": actual_usd,
        "charged_thb": actual_thb,
        "output_filename": pp_res.get("output_filename"),
        "stream_url": pp_res.get("stream_url"),
        "download_url": pp_res.get("download_url"),
        "duration_sec": pp_res.get("duration_sec"),
        "resolution": pp_res.get("resolution"),
        "upscale_engine": pp_res.get("upscale_engine"),
        "applied_fx": pp_res.get("applied_fx"),
        "gpu_seconds": pp_res.get("gpu_seconds"),
        "updated_at": now_iso,
    })
    _write_kling_job(job, commit_vol=True)
    return {
        "ok": True,
        "status": "done",
        **pp_res,
        "charged_usd": actual_usd,
        "charged_thb": actual_thb,
        "wallet": _wallet_summary(ledger, sec),
    }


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
    volumes={"/outputs": output_volume, "/models": model_volume},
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

    def _health_payload(probe_gpu: bool = False) -> dict:
        try:
            output_volume.reload()
        except Exception:
            pass
        try:
            model_volume.reload()
        except Exception:
            pass

        gpu_tel = _read_gpu_health_cache()
        if probe_gpu:
            try:
                p_res = probe_gpu_health.remote()
                if isinstance(p_res, dict) and isinstance(p_res.get("gpu"), dict):
                    gpu_tel = p_res["gpu"]
            except Exception as exc:
                gpu_tel = {"ok": False, "error": str(exc)}

        ffmpeg_bin = shutil.which("ffmpeg")
        ffmpeg_ver = ""
        if ffmpeg_bin:
            try:
                fv = subprocess.run([ffmpeg_bin, "-version"], capture_output=True, text=True, timeout=5)
                if fv.stdout:
                    ffmpeg_ver = fv.stdout.splitlines()[0][:72]
            except Exception:
                ffmpeg_ver = "detected"

        esr_anime = Path("/models/upscale_models/realesr-animevideov3.pth")
        esr_gen = Path("/models/upscale_models/realesr-general-x4v3.pth")
        esr_anime_mb = round(esr_anime.stat().st_size / (1024 * 1024), 1) if esr_anime.exists() else 0.0
        esr_gen_mb = round(esr_gen.stat().st_size / (1024 * 1024), 1) if esr_gen.exists() else 0.0

        out_dir = Path(OUTPUTS_DIR)
        vault_ok = out_dir.exists() and out_dir.is_dir()
        vault_count = len([p for p in out_dir.glob("*.mp4") if _safe_output_filename(p.name)]) if vault_ok else 0

        sec = _load_kling_secret(reload_vol=False)
        ledger = _load_wallet_ledger(reload_vol=False, refresh_fx=False)
        wsum = _wallet_summary(ledger, sec)

        gpu_ok = bool(gpu_tel and gpu_tel.get("ok"))
        gpu_detail = (
            f"{gpu_tel.get('name')} • {gpu_tel.get('memory_total') or '46 GB'} • CUDA driver {gpu_tel.get('driver_version') or '?'}"
            if gpu_ok
            else "ยังไม่ Probe สด (กด Re-Scan เพื่อเช็ก nvidia-smi)"
        )
        esr_ok = esr_anime.exists() and esr_anime.stat().st_size > 1_000_000
        esr_detail = (
            f"animevideov3 ({esr_anime_mb} MB)" + (f" + general-x4v3 ({esr_gen_mb} MB)" if esr_gen.exists() else "")
            if esr_ok
            else "ไม่พบไฟล์น้ำหนัก Real-ESRGAN บน /models/upscale_models"
        )
        key_ok = bool(sec.get("configured"))
        key_detail = (
            f"{wsum['provider'].upper()} ({sec.get('masked')}) • {sec.get('source')}"
            if key_ok
            else "ยังไม่ได้ตั้งค่า KLING_API_KEY (กดลูกแก้วค้าง 5 วิ → Vault)"
        )
        bal_ok = wsum["balance_usd"] >= 0.15
        bal_detail = (
            f"฿{wsum['balance_thb']:.2f} (\${wsum['balance_usd']:.2f}) • {wsum['provider'].upper()}"
            if bal_ok
            else f"฿{wsum['balance_thb']:.2f} (\${wsum['balance_usd']:.2f}) — Recharge Needed"
        )

        checks = [
            {
                "id": "modal_gpu",
                "name": "Modal L40S GPU (nvidia-smi)",
                "ok": gpu_ok,
                "status": "ok" if gpu_ok else "warn",
                "detail": gpu_detail,
            },
            {
                "id": "ffmpeg",
                "name": "FFmpeg 1080p Stitcher",
                "ok": bool(ffmpeg_bin),
                "status": "ok" if ffmpeg_bin else "error",
                "detail": ffmpeg_ver or "ffmpeg not found",
            },
            {
                "id": "realesrgan_weights",
                "name": "Real-ESRGAN Weights (Modal Free Upscale)",
                "ok": esr_ok,
                "status": "ok" if esr_ok else "error",
                "detail": esr_detail,
            },
            {
                "id": "output_vault",
                "name": "Output Vault (/outputs)",
                "ok": vault_ok,
                "status": "ok" if vault_ok else "error",
                "detail": f"Volume {OUTPUT_VOLUME_NAME} • {vault_count} คลิป .mp4" if vault_ok else "Volume unavailable",
            },
            {
                "id": "kling_api_key",
                "name": "Kling 4.5 API Key",
                "ok": key_ok,
                "status": "ok" if key_ok else "warn",
                "detail": key_detail,
            },
            {
                "id": "astral_wallet",
                "name": "ASTRAL VAULT Wallet",
                "ok": bal_ok,
                "status": "ok" if bal_ok else "warn",
                "detail": bal_detail,
            },
            {
                "id": "modal_version",
                "name": "Modal Backend Version & Auto-Sleep",
                "ok": WORKER_VERSION == "5.0.0",
                "status": "ok" if WORKER_VERSION == "5.0.0" else "warn",
                "detail": f"v{WORKER_VERSION} • scaledown={SCALEDOWN_WINDOW_SEC}s • min_containers={MIN_CONTAINERS}",
            },
        ]
        passed_count = sum(1 for c in checks if c["ok"])
        total_count = len(checks)

        return {
            "ok": True,
            "version": WORKER_VERSION,
            "service": APP_NAME,
            "gpu": GPU_SPEC or "CPU",
            "gpu_requested": GPU_TYPE,
            "gpu_telemetry": gpu_tel,
            "checks": checks,
            "passed_count": passed_count,
            "total_count": total_count,
            "kling_api_key": wsum["kling_api_key"],
            "wallet_summary": {
                "provider": wsum["provider"],
                "balance_usd": wsum["balance_usd"],
                "balance_thb": wsum["balance_thb"],
                "usd_thb_rate": wsum["usd_thb_rate"],
                "low_balance": wsum["low_balance"],
            },
            "models": [
                "Kling 4.5 Preview API (APIMODELS / BeatAPI • 3-45s + Native Stereo Audio)",
                "Real-ESRGAN (animevideov3/general-x4v3 Free Modal L40S 1080x1920)",
                "Animagine XL 4.0 Opt + IP-Adapter Plus SDXL (Legacy Vault Engine)",
                "Wan 2.2 A14B MoE Ultra Cinema 95% (Legacy Vault Engine)",
                "Wan 2.2 AniSora V3.2 14B FP8 (Legacy Vault Engine)",
                "LTX-2.5 22B INT8-ConvRot (Legacy Vault Engine)",
                "MMAudio V2 + HunyuanVideo-Foley-XL + ACE-Step 1.5 Base (Legacy Vault Engine)",
            ],
            "volume": MODEL_VOLUME_NAME,
            "output_volume": OUTPUT_VOLUME_NAME,
            "cloud_output_vault": True,
            "comfyui_managed": True,
            "scaledown_window_sec": SCALEDOWN_WINDOW_SEC,
            "min_containers": MIN_CONTAINERS,
            "ffmpeg_ready": bool(ffmpeg_bin),
            "pro_directors_cut": True,
            "endpoints": [
                "GET /health",
                "GET /usage/monthly",
                "GET /premium/wallet",
                "POST /premium/wallet/save-key",
                "POST /premium/wallet/topup-record",
                "POST /premium/kling45/estimate",
                "POST /premium/kling45/generate",
                "GET /premium/kling45/status/{job_id}",
                "GET /outputs",
                "GET /outputs/{filename}",
                "DELETE /outputs/{filename}",
                "POST /generate",
                "GET /generate/{call_id}",
                "POST /generate-keyframe",
                "POST /render-multishot",
                "GET /render-multishot/{call_id}",
                "POST /render-cut",
                "GET /render-cut/{call_id}",
            ],
            "pipeline": "celestial_hybrid_kling45_modal_1080p",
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
    async def health_get(request: Request):
        probe = str(request.query_params.get("probe_gpu") or "").lower() in ("1", "true", "yes")
        return _health_payload(probe_gpu=probe)

    @fastapi_app.get("/usage/monthly")
    async def usage_monthly_get(request: Request):
        if not _authorized(request):
            return JSONResponse({"ok": False, "error": "Unauthorized"}, status_code=401)
        return {"ok": True, **_get_monthly_usage(reload_vol=True)}

    @fastapi_app.get("/premium/wallet")
    async def wallet_get(request: Request):
        if not _authorized(request):
            return JSONResponse({"ok": False, "error": "Unauthorized"}, status_code=401)
        sec = _load_kling_secret(reload_vol=True)
        ledger = _load_wallet_ledger(reload_vol=False, refresh_fx=True)
        return {"ok": True, **_wallet_summary(ledger, sec)}

    @fastapi_app.post("/premium/wallet/save-key")
    async def wallet_save_key(request: Request):
        if not _authorized(request):
            return JSONResponse({"ok": False, "error": "Unauthorized"}, status_code=401)
        payload = await request.json()
        provider = _norm_provider(payload.get("provider") or "apimodels")
        clear = bool(payload.get("clear", False))
        api_key = str(payload.get("api_key") or "").strip()
        try:
            saved = _save_kling_secret(provider, api_key, clear=clear)
            ledger = _load_wallet_ledger(reload_vol=False, refresh_fx=False)
            return {"ok": True, "kling_api_key": saved, "wallet": _wallet_summary(ledger, saved)}
        except ValueError as exc:
            return JSONResponse({"ok": False, "error": str(exc)}, status_code=400)

    @fastapi_app.post("/premium/wallet/topup-record")
    async def wallet_topup_record(request: Request):
        if not _authorized(request):
            return JSONResponse({"ok": False, "error": "Unauthorized"}, status_code=401)
        payload = await request.json()
        ledger = _load_wallet_ledger(reload_vol=True, refresh_fx=True)
        sec = _load_kling_secret(reload_vol=False)
        fx = float(ledger.get("usd_thb_rate") or FALLBACK_USD_THB_RATE)
        mode = str(payload.get("mode") or "add").strip().lower()
        note = str(payload.get("note") or "").strip()[:120]
        prov = _norm_provider(payload.get("provider") or ledger.get("provider"))
        amount_usd = float(payload.get("amount_usd") or 0.0)
        amount_thb = float(payload.get("amount_thb") or 0.0)
        if amount_usd <= 0 and amount_thb > 0:
            amount_usd = round(amount_thb / fx, 6)
        if amount_thb <= 0 and amount_usd > 0:
            amount_thb = round(amount_usd * fx, 2)
        if mode == "set":
            if amount_usd < 0:
                return JSONResponse({"ok": False, "error": "ยอดเงินต้องไม่ติดลบ"}, status_code=400)
            prev_usd = float(ledger.get("balance_usd") or 0.0)
            delta_usd = round(amount_usd - prev_usd, 6)
            ledger["balance_usd"] = round(amount_usd, 6)
        else:
            if amount_usd <= 0:
                return JSONResponse({"ok": False, "error": "กรุณาระบุยอดเติมเงินมากกว่า 0"}, status_code=400)
            delta_usd = round(amount_usd, 6)
            ledger["balance_usd"] = round(float(ledger.get("balance_usd") or 0.0) + delta_usd, 6)
        ledger["provider"] = prov
        now_iso = datetime.now(timezone.utc).isoformat()
        topups = list(ledger.get("topups") or [])
        topups.insert(0, {
            "id": f"top_{uuid.uuid4().hex[:10]}",
            "at": now_iso,
            "mode": mode,
            "provider": prov,
            "amount_usd": round(amount_usd, 4),
            "amount_thb": round(amount_thb, 2),
            "delta_usd": round(delta_usd, 4),
            "usd_thb_rate": fx,
            "note": note or ("ซิงก์ยอดคงเหลือ" if mode == "set" else "เติมเงินผ่านหน้าผู้ให้บริการ"),
        })
        ledger["topups"] = topups[:50]
        _save_wallet_ledger(ledger, commit_vol=True)
        return {"ok": True, **_wallet_summary(ledger, sec)}

    @fastapi_app.post("/premium/kling45/estimate")
    async def kling45_estimate(request: Request):
        if not _authorized(request):
            return JSONResponse({"ok": False, "error": "Unauthorized"}, status_code=401)
        payload = await request.json()
        sec = _load_kling_secret(reload_vol=True)
        ledger = _load_wallet_ledger(reload_vol=False, refresh_fx=True)
        prov = _norm_provider(payload.get("provider") or (sec.get("provider") if sec.get("configured") else ledger.get("provider")))
        return _compute_kling_estimate(
            provider=prov,
            duration_sec=int(payload.get("duration_sec") or 15),
            resolution=str(payload.get("resolution") or "480p"),
            auto_modal_upscale=bool(payload.get("auto_modal_upscale", True)),
            ledger=ledger,
            secret_info=sec,
        )

    @fastapi_app.post("/premium/kling45/generate")
    async def kling45_generate(request: Request):
        if not _authorized(request):
            return JSONResponse({"ok": False, "error": "Unauthorized"}, status_code=401)
        payload = await request.json()
        sec = _load_kling_secret(reload_vol=True)
        if not sec.get("configured"):
            return JSONResponse({"ok": False, "error": "ยังไม่ได้ตั้งค่า KLING_API_KEY กรุณาเปิด Vault (กดลูกแก้วค้าง 5 วิ) เพื่อบันทึกคีย์ก่อนสร้างคลิป"}, status_code=400)
        ledger = _load_wallet_ledger(reload_vol=False, refresh_fx=True)
        provider = _norm_provider(payload.get("provider") or sec.get("provider") or ledger.get("provider"))
        resolution = "1080p" if str(payload.get("resolution") or "480p").lower() == "1080p" else "480p"
        auto_modal_upscale = bool(payload.get("auto_modal_upscale", True))
        est = _compute_kling_estimate(provider, int(payload.get("duration_sec") or 15), resolution, auto_modal_upscale, ledger, sec)
        if not est["sufficient_balance"]:
            return JSONResponse({"ok": False, "error": f"ยอดเงินไม่พอ: ต้องใช้ ฿{est['cost_thb']:.2f} (คงเหลือ ฿{est['balance_thb']:.2f})", "estimate": est}, status_code=402)
        prompt = str(payload.get("prompt") or "").strip()
        first_frame = str(payload.get("first_frame") or payload.get("first_frame_url") or "").strip()
        last_frame = str(payload.get("last_frame") or payload.get("last_frame_url") or "").strip()
        if not prompt and not first_frame and not last_frame:
            return JSONResponse({"ok": False, "error": "กรุณากรอก Prompt หรือแนบภาพ First/Last Frame อย่างน้อย 1 อย่าง"}, status_code=400)

        try:
            sub = _submit_kling_provider(
                provider=provider,
                api_key=sec["api_key"],
                prompt=prompt,
                duration_sec=est["duration_sec"],
                resolution=resolution,
                first_frame=first_frame,
                last_frame=last_frame,
            )
        except Exception as exc:
            return JSONResponse({"ok": False, "status": "failed_refunded", "charged_usd": 0.0, "charged_thb": 0.0, "error": str(exc)}, status_code=502)

        job_id = f"k45_{uuid.uuid4().hex[:16]}"
        now_iso = datetime.now(timezone.utc).isoformat()
        pub_base = _public_base_url(request)
        job_doc = {
            "job_id": job_id,
            "provider": provider,
            "provider_task_id": sub["task_id"],
            "status": "running",
            "stage": "kling_queued",
            "episode_code": str(payload.get("episode_code") or DEFAULT_EPISODE).strip() or "EP.04",
            "resolution": resolution,
            "duration_sec": sub["duration_sec"],
            "auto_modal_upscale": auto_modal_upscale and resolution == "480p",
            "upscale_model": str(payload.get("upscale_model") or "realesr-animevideov3"),
            "ending_mode": str(payload.get("ending_mode") or "poetic_overlay"),
            "verse": str(payload.get("verse") or ""),
            "font_label": str(payload.get("font_label") or "Playfair Display Italic"),
            "overlay_position": str(payload.get("overlay_position") or "auto"),
            "overlay_duration_sec": float(payload.get("overlay_duration_sec") or 3.0),
            "end_card_duration_sec": float(payload.get("end_card_duration_sec") or 4.0),
            "stitch_vault_filenames": list(payload.get("stitch_vault_filenames") or []),
            "estimated_cost_usd": est["cost_usd"],
            "estimated_cost_thb": est["cost_thb"],
            "charged_usd": 0.0,
            "charged_thb": 0.0,
            "created_at": now_iso,
            "updated_at": now_iso,
        }
        _write_kling_job(job_doc, commit_vol=True)
        call = kling45_orchestrate_cpu.spawn(job_id, pub_base)
        return {
            "ok": True,
            "job_id": job_id,
            "call_id": call.object_id,
            "status": "running",
            "stage": "kling_queued",
            "estimate": est,
        }

    @fastapi_app.get("/premium/kling45/status/{job_id}")
    async def kling45_status(job_id: str, request: Request):
        if not _authorized(request):
            return JSONResponse({"ok": False, "error": "Unauthorized"}, status_code=401)
        doc = _read_kling_job(job_id, reload_vol=True)
        if not doc:
            return JSONResponse({"ok": False, "error": "Job not found"}, status_code=404)
        pub_base = _public_base_url(request)
        if doc.get("output_filename"):
            rel = f"/outputs/{urllib.parse.quote(str(doc['output_filename']))}"
            if pub_base:
                doc["stream_url"] = f"{pub_base}{rel}"
                doc["download_url"] = f"{pub_base}{rel}?download=1"
        sec = _load_kling_secret(reload_vol=False)
        ledger = _load_wallet_ledger(reload_vol=False, refresh_fx=False)
        return {"ok": doc.get("status") != "failed", **doc, "wallet": _wallet_summary(ledger, sec)}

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
`}const z1=["Stage 1: Animagine XL 4.0 + IP-Adapter","Ultra Cinema 95% (24 Steps • No LightX2V)","Wan 2.2 AniSora V3.2 (Action/VFX)","LTX-2.5 22B INT8 (Native Synced AV)","Wan 2.2 2D Anime Style LoRA","PatchSageAttentionKJ","Wan 2.2 TI2V 5B (Fast Draft)","MMAudio V2 Per-Shot Foley","ACE-Step 1.5 Base (Piano→Strings 32 Steps)","3-Stage Dynamic Audio (16–25 dB DR)","Real-ESRGAN GPU 1080p","RIFE v4.9 (16→24fps)","True 9:16 (0px Black Bars)"],B1=["modal_http","runpod_serverless","custom_comfyui"];function co(i,o){let u=jo(i).replace(/Bearer\s+[A-Za-z0-9._-]+/gi,"Bearer [REDACTED]");const c=o.trim();return c.length>=6&&(u=u.split(c).join("[REDACTED]")),u}const I1=({styleProfileId:i,job:o,episodes:u,conn:c,connStatus:p,apiKey:m,shotStates:x,isRenderingAll:w,rawLogs:j,devMode:v,onChangeConn:g,onChangeConnStatus:h,onChangeJob:A,onChangeApiKey:K,onSwitchKeyStorage:q,onAppendLog:Z,onClearLogs:$,onRenderAll:R,onStopRender:I,onRenderSingleShot:W,onOpenReviewShot:X,onNotify:ae})=>{const[fe,le]=y.useState(!1),[ue,Re]=y.useState(!1),[Te,Fe]=y.useState(!1),[Oe,xe]=y.useState(!1),[Me,Le]=y.useState(!1),[ee,ce]=y.useState(""),[se,je]=y.useState(null),ie=ho(o),Ue=y.useMemo(()=>zr(o,u),[o,u]);async function Ve(){if(c.mode!=="modal_http"){ae("err","โหมด 15s Multi-Shot Master รองรับเฉพาะ Modal HTTP Endpoint");return}Le(!0),ce("กำลังเตรียม 4 ช็อตและภาพ Keyframe..."),je(null);try{const T=o.shots.slice(0,5).map((ge,Ge,Ze)=>{const nt=vu(Ge,Ze.length,ge.prompt,ge.camera);return{beat_role:nt.beatRole,physics_profile:nt.physicsProfile,flow_shift:nt.flowShift,duration_sec:Math.max(2.5,Math.min(5,ge.durationSec||3.5)),camera:ge.camera,prompt:ge.prompt,negative_prompt:ge.negativePrompt||"",first_frame:ge.imageRef||"",last_frame:ge.lastFrameRef||"",foley_prompt:ge.audioCue||""}}),B=await u1(c,m,{episode_code:o.episodeCode,style_profile:i,engine:c.engineId,quality_tier:c.qualityTier,auto_keyframe:c.autoKeyframe,auto_chain_last_frame:!1,enable_anime_lora:c.enableAnimeLora,anime_lora_strength:c.animeLoraStrength,character_anchor_lock:o.characterAnchorLock||"",character_anchor_image:o.characterAnchorImage||"",shots:T.length>=2?T:void 0,config:{foley_engine:c.foleyEngine,per_shot_foley:!0,dynamic_audio_curve:!0,highlight_roll_off:!0,cinematic_letterbox:!1,strategic_silence_drop:!1,ace_steps:32},end_card:{enabled:!1,mode:"poetic_overlay",position:"auto",overlay_duration_sec:3,text_color:"#FFFFFF",font_label:"Playfair Display SemiBold Italic"}},ge=>ce(ge));Z("15s MULTISHOT OK",B.raw),B.outputFilename&&je({filename:B.outputFilename,streamUrl:B.streamUrl,downloadUrl:B.downloadUrl,meta:`${B.resolution} • ${B.durationSec}s • ${B.multishotCount} ช็อต`}),ae("ok",`เรนเดอร์ 15s Multi-Shot เสร็จแล้ว! บันทึกเข้า Cloud Vault (${B.outputFilename||B.resolution})`)}catch(T){const B=T instanceof Error?T.message:String(T);Z("15s MULTISHOT ERROR",(T==null?void 0:T.raw)||B),Fe(!0),ae("err",`เรนเดอร์ Multi-Shot ไม่สำเร็จ: ${B}`)}finally{Le(!1)}}const De=y.useMemo(()=>{var B;const T=Ue||{code:o.episodeCode,targetDurationSec:ie};return G0(T,void 0,{engineId:c.engineId,clipLengthSec:Math.min(20,((B=o.shots[0])==null?void 0:B.durationSec)||15),enableFoleyAudio:!0,enableAceStepBgm:!0,enableStrategicSilence:!1,enableAutoChaining:c.autoChainLastFrame,enableRealEsrgan1080p:!0,enableComfyLineartPass:!0,enableRife24fpsLock:!0,enableAutoQcRetake:!0})},[Ue,o,ie,c.engineId,c.autoChainLastFrame]),_=y.useMemo(()=>{const T=Ue||{id:o.id,code:o.episodeCode,targetDurationSec:ie,endCardDurationSec:10};return Qb(T,38,{mainDurationSec:ie})},[Ue,o,ie]),z=y.useMemo(()=>JSON.stringify(eh(o,0,i,c.engineId,null,c.qualityTier,{autoChainLastFrame:c.autoChainLastFrame,enableAnimeLora:c.enableAnimeLora,animeLoraStrength:c.animeLoraStrength,autoKeyframe:c.autoKeyframe,foleyEngine:c.foleyEngine}),null,2),[o,i,c.engineId,c.qualityTier,c.autoChainLastFrame,c.enableAnimeLora,c.animeLoraStrength,c.autoKeyframe,c.foleyEngine]);async function Y(T,B,ge){if(ge)try{const Ge=await Lr(ge,"9:16"),Ze=o.shots.map((nt,He)=>He===T?B==="first"?{...nt,imageRef:Ge.dataUrl}:{...nt,lastFrameRef:Ge.dataUrl}:nt);A({...o,shots:Ze}),ae("ok",B==="first"?`แนบ First Frame (I2V) Shot ${T+1} แล้ว (${Ge.width}×${Ge.height})`:`แนบ Last Frame (FLF2V) Shot ${T+1} แล้ว (${Ge.width}×${Ge.height})`)}catch(Ge){ae("err",Ge instanceof Error?Ge.message:"อัปโหลดภาพ Keyframe ไม่สำเร็จ")}}function ne(T,B){const ge=o.shots.map((Ge,Ze)=>Ze===T?B==="first"?{...Ge,imageRef:""}:{...Ge,lastFrameRef:""}:Ge);A({...o,shots:ge}),ae("ok",`ล้างภาพ ${B==="first"?"First Frame":"Last Frame"} ของ Shot ${T+1} แล้ว`)}async function ye(){Re(!0),h({state:"idle",detail:"กำลังทดสอบการเชื่อมต่อ..."});try{const T=await d1(c,m);h({state:"ok",detail:T.detail}),Z(`TEST OK (${Rr[c.mode]})`,co(T.raw,m)),ae("ok",`เชื่อมต่อสำเร็จ: ${T.detail}`)}catch(T){const B=T instanceof Error?T.message:String(T),ge=(T==null?void 0:T.raw)||B;h({state:"err",detail:B}),Z(`TEST FAIL (${Rr[c.mode]})`,co(ge,m)),Fe(!0),ae("err",`เชื่อมต่อไม่ได้: ${B}`)}finally{Re(!1)}}function oe(){const T=(o.episodeCode||"episode").replace(/[^a-zA-Z0-9_-]+/g,"_");hu(`${T}_ComfyUI_Cinema_5Stage.json`,De,"application/json"),ae("ok",`ดาวน์โหลด ComfyUI .json (${c.engineId}) แล้ว`)}function J(){const T=F1({episodeCode:o.episodeCode,engineId:c.engineId,mode:o.mode,gpuType:c.engineId==="minimax_h3"?"H100":"L40S",characterAnchorLock:o.characterAnchorLock});hu("modal_worker.py",T,"text/x-python"),ae("ok","ดาวน์โหลด modal_worker.py v4.5.0 (Ultra Cinema 95% + AniSora V3.2 + LTX-2.5 22B + MMAudio V2) แล้ว")}async function Q(){try{const T=n1(o,i);await navigator.clipboard.writeText(T),ae("ok",`คัดลอกพรอมต์สำรองสำหรับ Kling 4.5 (${o.shots.length} ช็อต + Multi-Part Lock) แล้ว`)}catch{ae("err","คัดลอกพรอมต์ไม่สำเร็จ")}}async function me(){const T=[`AniDirector Studio v${La} — Error Report`,`Mode: ${Rr[c.mode]}`,`Engine: ${c.engineId} | Quality: ${c.qualityTier}`,`Endpoint: ${c.endpoint||"(empty)"}`,`Job: ${o.title} (${o.shots.length} shots, ${ie}s, ${o.mode})`,"---"].join(`
`),B=j.length>0?j.map(ge=>`[${ge.at}] ${ge.label}
${co(ge.text,m)}`).join(`

`):"ไม่มี Error Log ล่าสุด";try{await navigator.clipboard.writeText(`${T}
${B}`),ae("ok","คัดลอก Raw Error Log (ซ่อน API Key & ตัด Base64 แล้ว) พร้อมส่งให้ Gemini")}catch{ae("err","คัดลอก Error Log ไม่สำเร็จ")}}const tt=o.shots.filter(T=>{var B;return!!((B=x[T.id])!=null&&B.videoUrl)}).length,ht=o.shots.filter(T=>{var B;return((B=x[T.id])==null?void 0:B.status)==="error"}).length,ft=o.shots[o.shots.length-1],st=o.mode==="full_90s"&&!!(ft!=null&&ft.lastFrameRef);return s.jsxs("div",{className:"space-y-4",children:[s.jsxs("section",{className:"nexus-card relative overflow-hidden p-4",children:[s.jsx(za,{}),s.jsxs("div",{className:"relative z-10 space-y-3",children:[s.jsxs("div",{children:[s.jsx("div",{className:"text-[11px] font-semibold text-[#8AD8E8]",children:"แท็บ 2 • เรนเดอร์ (Cloud GPU • ComfyUI Cinema)"}),s.jsx("h2",{className:"mt-0.5 text-base font-bold text-slate-50",children:"ComfyUI Cinema Ensemble (5-Stage)"}),s.jsx("p",{className:"mt-0.5 text-[11px] text-slate-400",children:"จัดการเครดิตและการชำระเงินโดยตรงที่แดชบอร์ด Modal / RunPod ของคุณ"})]}),s.jsx("div",{className:"grid grid-cols-2 gap-1.5 sm:grid-cols-4",children:Object.keys(u0).map(T=>{const B=u0[T],ge=c.engineId===T;return s.jsxs("button",{type:"button",onClick:()=>{g({...c,engineId:T}),ae("ok",`เลือกเอนจิ้น: ${B.shortName}`)},className:`nexus-btn-fx min-h-[42px] rounded-xl border px-2 py-1.5 text-left transition ${ge?"border-[#8AD8E8] bg-[#8AD8E8]/15 text-[#DDF6FB]":"border-slate-700/70 bg-black/35 text-slate-300 hover:border-slate-500"}`,children:[s.jsx("div",{className:"truncate text-[11px] font-bold",children:B.shortName}),s.jsxs("div",{className:"text-[9px] text-slate-400",children:["สูงสุด ",B.maxClipSec,"s/ช็อต"]})]},T)})}),s.jsxs("div",{className:"flex flex-wrap gap-1.5",children:[z1.map(T=>s.jsx("span",{className:"rounded-md border border-[#8AD8E8]/20 bg-[#081322]/90 px-2 py-0.5 text-[10px] font-medium text-[#CFEAF2]",children:T},T)),s.jsx("span",{className:"rounded-md border border-[#E4C08E]/35 bg-[#E4C08E]/10 px-2 py-0.5 text-[10px] font-semibold text-[#F4D7AD]",children:o.mode==="teaser_15s"?"Teaser 15s • Text-to-Video ล้วน":"Auto Last-Frame Chaining • First Frame ONLY"})]}),s.jsxs("div",{className:"space-y-2 rounded-xl border border-[#E4C08E]/25 bg-[#0A0E1A]/90 p-2.5",children:[s.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-1",children:[s.jsx("span",{className:"text-[11px] font-bold text-[#F4D7AD]",children:"ระดับคุณภาพวิดีโอ (v4.5.0 • 95% Master)"}),s.jsx("span",{className:"font-mono text-[9px] text-slate-400",children:"24 Steps • No LightX2V • AniSora V3.2 / LTX-2.5"})]}),s.jsx("div",{className:"grid grid-cols-1 gap-1.5 sm:grid-cols-3",children:[{id:"ultra_cinema_95",title:"Ultra Cinema 95%",desc:"ค่าเริ่มต้น • 24 Steps • CFG 4.5/4.0 • ไม่มี LightX2V กันตัวเบี้ยว/ปลอกคอหลอน",badge:"95% Master"},{id:"cinema_pro",title:"Fast 8-Step (LightX2V)",desc:"เร็วกว่า • 8 Steps (4H+4L) • Balanced LightX2V 0.80 + RIFE 24fps",badge:"Draft ไว"},{id:"fast_draft",title:"Fast Draft (Wan 2.2 5B)",desc:"~1 นาที/ช็อต • สำหรับเช็กมุมกล้องและจังหวะเบื้องต้น",badge:"ประหยัด"}].map(T=>{const B=c.qualityTier===T.id;return s.jsxs("button",{type:"button",onClick:()=>{g({...c,qualityTier:T.id}),ae("ok",`เลือกโหมดคุณภาพ: ${T.title}`)},className:`nexus-btn-fx flex min-h-[54px] flex-col items-start justify-center rounded-xl border px-3 py-2 text-left transition ${B?T.id==="ultra_cinema_95"?"border-[#E4C08E] bg-[#E4C08E]/20 text-[#F4D7AD]":"border-[#8AD8E8] bg-[#8AD8E8]/18 text-[#DDF6FB]":"border-slate-700/80 bg-black/40 text-slate-300"}`,children:[s.jsxs("div",{className:"flex w-full items-center justify-between gap-1.5",children:[s.jsx("span",{className:"whitespace-normal break-words text-[10.5px] font-bold leading-snug",children:T.title}),s.jsx("span",{className:"shrink-0 rounded-full border border-current/35 px-1.5 py-0.5 text-[8px] font-bold",children:T.badge})]}),s.jsx("span",{className:"mt-0.5 whitespace-normal text-[9px] leading-snug opacity-80",children:T.desc})]},T.id)})}),s.jsxs("button",{type:"button",role:"switch","aria-checked":c.autoKeyframe,onClick:()=>g({...c,autoKeyframe:!c.autoKeyframe}),className:`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition ${c.autoKeyframe?"border-[#E4C08E]/50 bg-[#E4C08E]/10 text-[#F4D7AD]":"border-slate-700 bg-black/40 text-slate-300"}`,children:[s.jsxs("div",{className:"min-w-0 flex-1",children:[s.jsx("div",{className:"text-[11px] font-bold",children:"Stage 1 Auto-Keyframe (Animagine XL 4.0 + IP-Adapter Lock)"}),s.jsx("div",{className:"text-[9.5px] leading-snug opacity-80",children:"ถ้าช็อตไหนไม่แนบภาพ First Frame จะสร้างภาพ 2D Anime 9:16 และล็อกหน้าแมว/คนข้ามช็อตอัตโนมัติ (ไม่มี T2V Fallback)"})]}),s.jsx("span",{className:`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition ${c.autoKeyframe?"bg-[#E4C08E]":"bg-slate-700"}`,children:s.jsx("span",{className:`inline-block h-3.5 w-3.5 rounded-full bg-[#03060C] shadow transition-transform ${c.autoKeyframe?"translate-x-[18px]":"translate-x-[3px]"}`})})]}),s.jsxs("div",{className:"space-y-1.5 rounded-lg border border-[#8AD8E8]/20 bg-black/40 p-2",children:[s.jsxs("div",{className:"flex items-center justify-between gap-2",children:[s.jsxs("div",{className:"min-w-0 flex-1",children:[s.jsx("div",{className:"text-[11px] font-bold text-[#DDF6FB]",children:"Wan 2.2 2D Anime Style LoRA"}),s.jsx("div",{className:"text-[9.5px] leading-snug text-slate-400",children:"กันลายเส้นไหลไปทาง 3D CGI หรือเวกเตอร์แบน (เปิดอัตโนมัติใน Cinema Master)"})]}),s.jsx("button",{type:"button",role:"switch","aria-checked":c.enableAnimeLora,"aria-label":"เปิด/ปิด Wan 2.2 2D Anime Style LoRA",onClick:()=>g({...c,enableAnimeLora:!c.enableAnimeLora}),className:`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition ${c.enableAnimeLora?"bg-[#8AD8E8]":"bg-slate-700"}`,children:s.jsx("span",{className:`inline-block h-3.5 w-3.5 rounded-full bg-[#03060C] shadow transition-transform ${c.enableAnimeLora?"translate-x-[18px]":"translate-x-[3px]"}`})})]}),c.enableAnimeLora&&s.jsxs("div",{className:"flex flex-wrap items-center gap-1.5 pt-0.5",children:[s.jsx("span",{className:"text-[9.5px] text-slate-400",children:"ความแรง LoRA:"}),[.65,.7,.75].map(T=>s.jsx("button",{type:"button",onClick:()=>g({...c,animeLoraStrength:T}),className:`min-h-[28px] rounded-lg border px-2 font-mono text-[10px] font-bold ${Math.abs(c.animeLoraStrength-T)<.01?"border-[#8AD8E8] bg-[#8AD8E8]/20 text-[#DDF6FB]":"border-slate-700 bg-black/40 text-slate-300"}`,children:T.toFixed(2)},T))]})]}),s.jsxs("button",{type:"button",role:"switch","aria-checked":c.autoChainLastFrame,onClick:()=>g({...c,autoChainLastFrame:!c.autoChainLastFrame}),className:`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition ${c.autoChainLastFrame?"border-emerald-400/45 bg-emerald-500/10 text-emerald-100":"border-slate-700 bg-black/40 text-slate-300"}`,children:[s.jsxs("div",{className:"min-w-0 flex-1",children:[s.jsxs("div",{className:"flex items-center gap-1 text-[11px] font-bold",children:[s.jsx(pu,{className:"h-3.5 w-3.5 shrink-0"}),s.jsx("span",{children:"Auto-Chain Last Frame → Next Shot"})]}),s.jsx("div",{className:"text-[9.5px] leading-snug opacity-80",children:"ดึงเฟรมสุดท้ายของ Shot N ไปเป็น First Frame ของ Shot N+1 อัตโนมัติ"})]}),s.jsx("span",{className:`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition ${c.autoChainLastFrame?"bg-emerald-400":"bg-slate-700"}`,children:s.jsx("span",{className:`inline-block h-3.5 w-3.5 rounded-full bg-[#03060C] shadow transition-transform ${c.autoChainLastFrame?"translate-x-[18px]":"translate-x-[3px]"}`})})]}),s.jsxs("div",{className:"whitespace-normal break-words rounded-lg bg-black/40 px-2 py-1 text-[9.5px] leading-snug text-slate-400",children:[s.jsx("span",{className:"font-semibold text-slate-300",children:"Standard Negative Guard:"})," ",Q0]})]})]})]}),s.jsxs("section",{className:"nexus-card space-y-2 p-3.5",children:[s.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[s.jsx("h3",{className:"text-xs font-bold text-[#F4D7AD]",children:"Multi-Part Character Anchor Lock"}),s.jsxs("div",{className:"flex flex-wrap gap-1 text-[9.5px]",children:[s.jsx("span",{className:"rounded-full border border-[#8AD8E8]/35 bg-[#8AD8E8]/10 px-2 py-0.5 font-semibold text-[#DDF6FB]",children:"ท่อนต้น-กลาง: First Frame ONLY"}),s.jsx("span",{className:`rounded-full border px-2 py-0.5 font-semibold ${st?"border-emerald-400/40 bg-emerald-500/15 text-emerald-200":"border-slate-700 bg-black/40 text-slate-400"}`,children:st?"ช็อตสุดท้าย: Last Frame ล็อกแล้ว":"ยังไม่แนบ Last Frame เสริม"})]})]}),s.jsx("textarea",{rows:2,value:o.characterAnchorLock||"",onChange:T=>A({...o,characterAnchorLock:T.target.value}),placeholder:"Character Anchor Lock (จะแนบไปกับ modal_worker.py และพรอมต์ Kling 4.5 Fallback อัตโนมัติ)",className:"atelier-input text-xs leading-snug"})]}),s.jsxs("section",{className:"nexus-card space-y-3 p-4",children:[s.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[s.jsx("h3",{className:"text-sm font-bold text-slate-100",children:"เชื่อมต่อเครื่อง Cloud GPU"}),s.jsxs("span",{className:`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${p.state==="ok"?"border-emerald-400/40 bg-emerald-500/15 text-emerald-200":p.state==="err"?"border-rose-400/40 bg-rose-500/15 text-rose-200":"border-slate-600/60 bg-slate-800/70 text-slate-300"}`,children:[p.state==="ok"?s.jsx(ul,{className:"h-3 w-3"}):p.state==="err"?s.jsx(R0,{className:"h-3 w-3"}):s.jsx(r0,{className:"h-3 w-3 text-[#8AD8E8]"}),s.jsx("span",{children:p.state==="ok"?"เชื่อมต่อสำเร็จ":p.state==="err"?"เชื่อมต่อไม่ได้":"ยังไม่ทดสอบ"})]})]}),s.jsx("div",{className:"grid grid-cols-3 gap-1.5",children:B1.map(T=>s.jsx("button",{type:"button",onClick:()=>{g({...c,mode:T}),h({state:"idle",detail:"ยังไม่ทดสอบการเชื่อมต่อโหมดนี้"})},className:`min-h-[44px] rounded-xl border px-2 text-center text-[11px] font-bold transition ${c.mode===T?"border-[#E4C08E] bg-[#E4C08E]/15 text-[#F4D7AD]":"border-slate-700/70 bg-black/40 text-slate-300"}`,children:T==="modal_http"?"Modal HTTP":T==="runpod_serverless"?"RunPod API":"Custom ComfyUI"},T))}),s.jsxs("div",{children:[s.jsxs("label",{className:"mb-1 block text-[11px] font-medium text-slate-300",children:["Endpoint URL (",Rr[c.mode],")"]}),s.jsx("input",{type:"url",value:c.endpoint,onChange:T=>g({...c,endpoint:T.target.value}),placeholder:c1[c.mode],className:"atelier-input min-h-[42px] font-mono text-[11px]"}),c.mode==="modal_http"&&c.endpoint.trim()!==Ua&&s.jsx("button",{type:"button",onClick:()=>{g({...c,endpoint:Ua}),ae("ok","คืนค่า Modal Endpoint ที่ Deploy ไว้แล้ว")},className:"mt-1.5 inline-flex items-center gap-1 rounded-lg border border-[#E4C08E]/35 bg-[#E4C08E]/10 px-2.5 py-1 text-[10px] font-semibold text-[#F4D7AD]",children:s.jsx("span",{children:"ใช้ Modal Endpoint ที่ Deploy ไว้"})})]}),s.jsxs("div",{children:[s.jsxs("label",{className:"mb-1 block text-[11px] font-medium text-slate-300",children:["API Key ",c.mode==="custom_comfyui"?"(ถ้ามี)":""]}),s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx("input",{type:fe?"text":"password",value:m,onChange:T=>K(T.target.value),placeholder:"วาง API Key หรือ Bearer Token...",autoComplete:"off",className:"atelier-input min-h-[42px] flex-1 font-mono text-[11px]"}),s.jsx("button",{type:"button","aria-label":fe?"ซ่อน API Key":"แสดง API Key",onClick:()=>le(T=>!T),className:"flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-black/50 text-slate-300",children:fe?s.jsx(L0,{className:"h-4 w-4"}):s.jsx(U0,{className:"h-4 w-4"})})]})]}),s.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-[10px]",children:[s.jsx("span",{className:"text-slate-400",children:"ที่เก็บ API Key:"}),s.jsx("button",{type:"button",onClick:()=>q("local"),className:`min-h-[32px] rounded-lg border px-2.5 font-semibold ${c.keyStorage==="local"?"border-[#8AD8E8] bg-[#8AD8E8]/15 text-[#DDF6FB]":"border-slate-700 text-slate-400"}`,children:"localStorage (บันทึกในเครื่อง)"}),s.jsx("button",{type:"button",onClick:()=>q("session"),className:`min-h-[32px] rounded-lg border px-2.5 font-semibold ${c.keyStorage==="session"?"border-[#E4C08E] bg-[#E4C08E]/15 text-[#F4D7AD]":"border-slate-700 text-slate-400"}`,children:"sessionStorage (ลบเมื่อปิดแท็บ)"})]}),s.jsxs("button",{type:"button",onClick:ye,disabled:ue,className:"flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#8AD8E8]/45 bg-[#8AD8E8]/12 px-4 text-xs font-bold text-[#DDF6FB] transition hover:bg-[#8AD8E8]/20 disabled:opacity-50",children:[ue?s.jsx(Lt,{className:"h-4 w-4 animate-spin"}):s.jsx(r0,{className:"h-4 w-4"}),s.jsx("span",{children:"ทดสอบการเชื่อมต่อ (Test Connection)"})]}),p.detail&&s.jsx("p",{className:`rounded-lg px-2.5 py-1.5 text-[11px] ${p.state==="ok"?"bg-emerald-500/10 text-emerald-200":p.state==="err"?"bg-rose-500/10 text-rose-200":"bg-black/35 text-slate-400"}`,children:p.detail})]}),s.jsxs("section",{className:"nexus-card space-y-2.5 p-3.5",children:[s.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[s.jsxs("button",{type:"button",onClick:oe,className:"flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#8AD8E8]/35 bg-[#081322] px-3 text-xs font-bold text-[#DDF6FB]",children:[s.jsx(Dl,{className:"h-4 w-4 shrink-0 text-[#8AD8E8]"}),s.jsx("span",{children:"ComfyUI .json"})]}),s.jsxs("button",{type:"button",onClick:J,className:"flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#E4C08E]/35 bg-[#120E08] px-3 text-xs font-bold text-[#F4D7AD]",children:[s.jsx(Dl,{className:"h-4 w-4 shrink-0 text-[#E4C08E]"}),s.jsx("span",{children:"modal_worker.py"})]})]}),s.jsxs("button",{type:"button",onClick:Q,className:"flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-700/70 bg-black/35 px-3 text-[11px] font-medium text-slate-300 hover:border-slate-500",children:[s.jsx(kn,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:"คัดลอกพรอมต์สำหรับ Kling 4.5 (สำรอง)"})]})]}),s.jsxs("section",{className:"nexus-card space-y-3 p-4",children:[s.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[s.jsxs("div",{children:[s.jsx("h3",{className:"text-sm font-bold text-slate-100",children:"สั่งเรนเดอร์ทุกช็อต"}),s.jsxs("p",{className:"text-[10px] text-slate-400",children:["เสร็จแล้ว ",tt,"/",o.shots.length," ช็อต",ht>0?` • ผิดพลาด ${ht}`:""," • รวม ",ie,"s"]})]}),w?s.jsxs("button",{type:"button",onClick:I,className:"flex min-h-[40px] items-center gap-1.5 rounded-xl border border-rose-400/50 bg-rose-500/20 px-3 text-xs font-bold text-rose-100",children:[s.jsx(Eb,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:"หยุดคิว"})]}):null]}),s.jsxs("button",{type:"button",onClick:()=>void Ve(),disabled:Me||w,className:"btn-magic-gold nexus-btn-fx flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl px-4 text-sm disabled:opacity-50",children:[Me?s.jsx(Lt,{className:"h-4 w-4 animate-spin"}):s.jsx(Sb,{className:"h-4 w-4"}),s.jsx("span",{className:"whitespace-normal text-center leading-tight",children:Me?ee||"กำลังรัน 15s Multi-Shot Master...":"เรนเดอร์ 15s Multi-Shot Master (4 ช็อต + ตัดต่อ + เสียง)"})]}),se&&s.jsxs("div",{className:"space-y-1.5 rounded-xl border border-emerald-400/40 bg-emerald-950/25 p-2.5 text-[10.5px] text-emerald-100",children:[s.jsx("div",{className:"font-bold",children:"บันทึก Master 15s เข้า Cloud Output Vault แล้ว!"}),s.jsx("div",{className:"break-all font-mono text-[10px] text-[#8AD8E8]",children:se.filename}),s.jsxs("div",{className:"flex flex-wrap gap-2 pt-0.5",children:[s.jsx("a",{href:se.streamUrl,target:"_blank",rel:"noopener noreferrer",className:"rounded-lg border border-emerald-400/40 bg-emerald-500/20 px-2.5 py-1 font-bold text-emerald-100",children:"เปิดดู .mp4"}),s.jsx("a",{href:se.downloadUrl,className:"rounded-lg border border-[#8AD8E8]/40 bg-[#8AD8E8]/15 px-2.5 py-1 font-bold text-[#DDF6FB]",children:"ดาวน์โหลด"})]})]}),s.jsxs("button",{type:"button",onClick:R,disabled:w||Me,className:"btn-nexus-ice flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl px-4 text-xs disabled:opacity-50",children:[w?s.jsx(Lt,{className:"h-4 w-4 animate-spin"}):s.jsx(Ja,{className:"h-4 w-4"}),s.jsx("span",{children:w?"กำลังเรนเดอร์คิวช็อต...":`เรนเดอร์ทีละช็อตลงคิว (${o.shots.length} ช็อต • ${ie}s)`})]}),s.jsx("div",{className:"space-y-2",children:o.shots.map((T,B)=>{const ge=x[T.id]||{status:"idle"},Ge=vu(B,o.shots.length,T.prompt,T.camera);return s.jsxs("div",{className:"flex flex-col gap-2 rounded-xl border border-slate-800 bg-black/40 p-3",children:[s.jsxs("div",{className:"flex items-start justify-between gap-2",children:[s.jsxs("div",{className:"min-w-0",children:[s.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[s.jsxs("span",{className:"font-mono text-xs font-bold text-[#8AD8E8]",children:["Shot ",B+1]}),s.jsx("span",{className:`shrink-0 rounded-full border px-1.5 py-0.5 text-[8.5px] font-bold ${Ge.physicsProfile==="action"?"border-amber-400/50 bg-amber-500/15 text-amber-200":"border-sky-400/45 bg-sky-500/15 text-sky-200"}`,children:Ge.physicsProfile==="action"?`Action • shift ${Ge.flowShift.toFixed(1)}`:`Calm • shift ${Ge.flowShift.toFixed(1)}`}),s.jsx("span",{className:"truncate text-[11px] font-semibold text-slate-200",children:T.camera}),s.jsxs("span",{className:"shrink-0 font-mono text-[10px] text-slate-400",children:[T.durationSec,"s"]})]}),ge.remoteId&&s.jsxs("div",{className:"mt-0.5 truncate font-mono text-[9px] text-slate-500",children:["ID: ",ge.remoteId]}),ge.error&&s.jsx("div",{className:"mt-1 rounded bg-rose-500/15 px-2 py-1 text-[10px] text-rose-200",children:ge.error})]}),s.jsx("span",{className:`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${ge.status==="done"?"bg-emerald-500/20 text-emerald-200":ge.status==="error"?"bg-rose-500/20 text-rose-200":ge.status==="running"||ge.status==="submitting"?"bg-sky-500/20 text-sky-200":"bg-slate-800 text-slate-400"}`,children:ge.status==="done"?"เสร็จ (.mp4)":ge.status==="error"?"ผิดพลาด":ge.status==="submitting"?"กำลังส่ง...":ge.status==="running"?`กำลังเรนเดอร์ ${ge.elapsedSec??0}s`:"รอคิว"})]}),(()=>{var P;const Ze=B>0?o.shots[B-1]:null,nt=c.autoChainLastFrame&&Ze&&((P=x[Ze.id])==null?void 0:P.lastFrameUrl)||"",He=T.imageRef||nt,E=!T.imageRef&&!!nt;return s.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[s.jsxs("div",{className:"flex flex-col gap-1.5 rounded-lg border border-[#8AD8E8]/25 bg-[#060E1B]/80 p-2",children:[s.jsxs("div",{className:"flex items-center justify-between gap-1",children:[s.jsx("span",{className:"truncate text-[10px] font-bold text-[#9BE2F0]",children:"First Frame (I2V)"}),E&&s.jsxs("span",{className:"inline-flex shrink-0 items-center gap-0.5 rounded bg-emerald-500/20 px-1 py-0.5 text-[8.5px] font-bold text-emerald-200",children:[s.jsx(pu,{className:"h-2.5 w-2.5"}),"Chain"]})]}),s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx("div",{className:"relative h-14 w-9 shrink-0 overflow-hidden rounded border border-slate-700/80 bg-slate-950/90",children:He?s.jsx("img",{src:He,alt:`First Frame Shot ${B+1}`,className:"h-full w-full object-cover"}):s.jsx("div",{className:"flex h-full w-full items-center justify-center text-[8px] text-slate-500",children:"9:16"})}),s.jsxs("div",{className:"flex min-w-0 flex-1 flex-col gap-1",children:[s.jsxs("label",{className:"inline-flex min-h-[30px] cursor-pointer items-center justify-center gap-1 rounded-md border border-[#8AD8E8]/40 bg-[#8AD8E8]/10 px-1.5 text-[10px] font-semibold text-[#DDF6FB] active:scale-[0.98]",children:[s.jsx(Us,{className:"h-3 w-3 shrink-0"}),s.jsx("span",{className:"truncate",children:T.imageRef?"เปลี่ยนภาพ":"อัปโหลด"}),s.jsx("input",{type:"file",accept:"image/*","data-keyframe-slot":`first-${B}`,className:"hidden",onChange:ve=>{var te;const Ae=((te=ve.target.files)==null?void 0:te[0])||null;Y(B,"first",Ae),ve.target.value=""}})]}),T.imageRef?s.jsxs("button",{type:"button",onClick:()=>ne(B,"first"),className:"inline-flex items-center justify-center gap-0.5 rounded-md border border-slate-700/80 bg-black/40 px-1.5 py-0.5 text-[9.5px] text-slate-300",children:[s.jsx(Fa,{className:"h-2.5 w-2.5"}),s.jsx("span",{children:"ล้าง"})]}):E?s.jsxs("span",{className:"truncate text-[9px] text-emerald-300/90",children:["Auto-Chain จาก Shot ",B]}):s.jsx("span",{className:"truncate text-[9px] text-slate-500",children:"แนะนำสำหรับ Cinema"})]})]})]}),s.jsxs("div",{className:"flex flex-col gap-1.5 rounded-lg border border-[#E4C08E]/25 bg-[#0A0F1A]/80 p-2",children:[s.jsxs("div",{className:"flex items-center justify-between gap-1",children:[s.jsx("span",{className:"truncate text-[10px] font-bold text-[#F4D7AD]",children:"Last Frame (เสริม)"}),s.jsx("span",{className:"shrink-0 rounded bg-[#E4C08E]/15 px-1 py-0.5 text-[8.5px] font-bold text-[#F4D7AD]",children:"FLF2V"})]}),s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx("div",{className:"relative h-14 w-9 shrink-0 overflow-hidden rounded border border-slate-700/80 bg-slate-950/90",children:T.lastFrameRef?s.jsx("img",{src:T.lastFrameRef,alt:`Last Frame Shot ${B+1}`,className:"h-full w-full object-cover"}):s.jsx("div",{className:"flex h-full w-full items-center justify-center text-[8px] text-slate-500",children:"9:16"})}),s.jsxs("div",{className:"flex min-w-0 flex-1 flex-col gap-1",children:[s.jsxs("label",{className:"inline-flex min-h-[30px] cursor-pointer items-center justify-center gap-1 rounded-md border border-[#E4C08E]/40 bg-[#E4C08E]/10 px-1.5 text-[10px] font-semibold text-[#F4D7AD] active:scale-[0.98]",children:[s.jsx(Us,{className:"h-3 w-3 shrink-0"}),s.jsx("span",{className:"truncate",children:T.lastFrameRef?"เปลี่ยนภาพ":"อัปโหลด"}),s.jsx("input",{type:"file",accept:"image/*","data-keyframe-slot":`last-${B}`,className:"hidden",onChange:ve=>{var te;const Ae=((te=ve.target.files)==null?void 0:te[0])||null;Y(B,"last",Ae),ve.target.value=""}})]}),T.lastFrameRef?s.jsxs("button",{type:"button",onClick:()=>ne(B,"last"),className:"inline-flex items-center justify-center gap-0.5 rounded-md border border-slate-700/80 bg-black/40 px-1.5 py-0.5 text-[9.5px] text-slate-300",children:[s.jsx(Fa,{className:"h-2.5 w-2.5"}),s.jsx("span",{children:"ล้าง"})]}):s.jsx("span",{className:"truncate text-[9px] text-slate-500",children:"ล็อกเฟรมจบ/หน้าตัวละคร"})]})]})]})]})})(),s.jsxs("div",{className:"flex flex-wrap gap-2",children:[s.jsxs("button",{type:"button",disabled:w||ge.status==="running"||ge.status==="submitting",onClick:()=>W(B),className:"inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-700 bg-slate-900/70 px-2.5 text-[11px] font-semibold text-slate-200 disabled:opacity-40",children:[s.jsx(Ja,{className:"h-3 w-3"}),s.jsx("span",{children:ge.videoUrl?"รีเจนช็อตนี้":"เรนเดอร์ช็อตนี้"})]}),ge.videoUrl&&s.jsxs("button",{type:"button",onClick:()=>X(B),className:"inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-2.5 text-[11px] font-semibold text-emerald-200",children:[s.jsx(ku,{className:"h-3 w-3"}),s.jsx("span",{children:"ดูในแท็บ 3"})]})]})]},T.id)})})]}),s.jsxs("section",{className:"nexus-card overflow-hidden p-3.5",children:[s.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[s.jsxs("button",{type:"button",onClick:()=>Fe(T=>!T),className:"flex items-center gap-1.5 text-xs font-bold text-slate-100",children:[s.jsx(Cn,{className:`h-4 w-4 ${j.length>0?"text-amber-300":"text-slate-500"}`}),s.jsxs("span",{children:["Raw Error Log (",j.length,")"]}),Te?s.jsx(Xa,{className:"h-4 w-4"}):s.jsx(Ya,{className:"h-4 w-4"})]}),s.jsxs("div",{className:"flex items-center gap-1.5",children:[s.jsxs("button",{type:"button",onClick:me,className:"inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#E4C08E]/40 bg-[#E4C08E]/10 px-2.5 text-[10px] font-bold text-[#F4D7AD]",children:[s.jsx(kn,{className:"h-3 w-3"}),s.jsx("span",{children:"คัดลอก Error ส่งให้ Gemini"})]}),j.length>0&&s.jsx("button",{type:"button","aria-label":"ล้าง Log",onClick:$,className:"rounded-lg border border-slate-700 p-1.5 text-slate-400",children:s.jsx(os,{className:"h-3.5 w-3.5"})})]})]}),(Te||j.length>0)&&s.jsx("div",{className:"mt-2.5 max-h-56 space-y-2 overflow-auto rounded-xl border border-slate-800 bg-black/75 p-2.5 font-mono text-[10px] leading-relaxed text-slate-300",children:j.length===0?s.jsx("div",{className:"text-slate-500",children:"ยังไม่มี Log — เมื่อทดสอบการเชื่อมต่อหรือเรนเดอร์ ผลลัพธ์ดิบจะแสดงที่นี่"}):j.map(T=>s.jsxs("div",{className:"border-b border-slate-800/80 pb-2 last:border-b-0 last:pb-0",children:[s.jsxs("div",{className:"font-bold text-[#8AD8E8]",children:["[",T.at,"] ",T.label]}),s.jsx("pre",{className:"mt-0.5 whitespace-pre-wrap break-all text-slate-300",children:co(T.text,m)})]},T.id))})]}),v&&s.jsxs("section",{className:"nexus-card border-[#8AD8E8]/30 p-3.5",children:[s.jsxs("button",{type:"button",onClick:()=>xe(T=>!T),className:"flex w-full items-center justify-between text-xs font-bold text-[#8AD8E8]",children:[s.jsxs("span",{className:"flex items-center gap-1.5",children:[s.jsx(Eu,{className:"h-4 w-4"}),s.jsx("span",{children:"โหมดนักพัฒนา: คำสั่ง FFmpeg ดิบ & Request Payload"})]}),Oe?s.jsx(Xa,{className:"h-4 w-4"}):s.jsx(Ya,{className:"h-4 w-4"})]}),Oe&&s.jsx("div",{className:"mt-3 space-y-3 border-t border-slate-800 pt-3",children:[{label:"1. Extract Last Frame (Chaining)",cmd:_.extractLastFrame},{label:"2. Stitch + acrossfade + loudnorm",cmd:_.stitchAndCrossfade},{label:"3. Dedicated End Card Mix",cmd:_.dedicatedEndCardAndAudioMix},{label:"Shot 1 Request JSON",cmd:z}].map(T=>s.jsxs("div",{className:"space-y-1",children:[s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsx("span",{className:"text-[10px] font-semibold text-slate-300",children:T.label}),s.jsx("button",{type:"button",onClick:async()=>{await navigator.clipboard.writeText(T.cmd),ae("ok",`คัดลอก ${T.label} แล้ว`)},className:"text-[10px] text-[#E4C08E] underline",children:"คัดลอก"})]}),s.jsx("pre",{className:"max-h-36 overflow-auto rounded-lg border border-slate-800 bg-black/75 p-2 font-mono text-[10px] text-slate-300",children:T.cmd})]},T.label))})]})]})};function v0(i){const o=Math.floor(i/60),u=Math.round(i%60);return`${o}:${String(u).padStart(2,"0")}`}const G1=[{key:"settingAndWeather",label:"1. สถานที่ / ฤดูกาล / อากาศ",placeholder:"เช่น อพาร์ตเมนต์ญี่ปุ่น 1K คืนฝนตก"},{key:"humanAndTrauma",label:"2. เจ้าของและปมทางใจ",placeholder:"เช่น พนักงานสาวหมดไฟกับกองเอกสาร"},{key:"catBreedAndPersonality",label:"3. สายพันธุ์และบุคลิกแมว",placeholder:"เช่น แมวส้มอ้วนนิ่งหน้านิ่ง"},{key:"signatureAura",label:"4. ระบบพลัง / ออร่า (1 อย่าง)",placeholder:"เช่น Solar Gravity วงแหวนทอง"},{key:"microGimmick",label:"5. Micro-Gimmick (1 อย่าง ไม่บังตา)",placeholder:"เช่น สะเก็ดนาฬิกาที่ปลายหนวด"},{key:"threatAndSymbolism",label:"6. ปีศาจ / ภัยคุกคามเชิงสัญลักษณ์",placeholder:"เช่น ยักษ์หินนาฬิกา (เดดไลน์)"},{key:"combatStyle",label:"7. สไตล์การต่อสู้",placeholder:"เช่น 3 AM Zoomies ทะลุพอร์ทัลสุริยะ"},{key:"endingResolution",label:"วิธีคลี่คลายฉากจบ",placeholder:"เช่น ตื่นรับแสงเช้าอย่างสงบ"}],P1=({styleProfileId:i,job:o,episodes:u,sequences:c,webhookUrl:p,bridgeStatus:m,bridgeDetail:x,onChangeJob:w,onChangeWebhookUrl:j,onChangeBridgeStatus:v,onNotify:g,onNextTab:h})=>{const A=No[i],K=y.useRef(null),[q,Z]=y.useState(""),[$,R]=y.useState(!1),[I,W]=y.useState(!1),[X,ae]=y.useState(!1),[fe,le]=y.useState(!1),[ue,Re]=y.useState(p),[Te,Fe]=y.useState(!1),[Oe,xe]=y.useState([]),[Me,Le]=y.useState({}),[ee,ce]=y.useState(!1),[se,je]=y.useState(!1),[ie,Ue]=y.useState(!1),Ve=ho(o),De=y.useMemo(()=>A.canonRules?i1(o,u):[],[A.canonRules,o,u]),_=De.filter(E=>E.status==="pass").length,z=De.filter(E=>E.status==="fail").length,Y=De.find(E=>E.id==="mid_boss_survival"),ne=De.find(E=>E.id==="realism"),ye=De.find(E=>E.id==="aura"),oe=y.useMemo(()=>A.nonRepetition?o1(o,u):{conflicts:[],historyCodes:[]},[A.nonRepetition,o,u]);function J(E,P){try{const ve=JSON.parse(E),Ae=go(ve,P);w(Ae),R(!1),Z(""),g("ok",`นำเข้า "${Ae.title}" (${Ae.shots.length} ช็อต • ${ho(Ae)}s) สำเร็จ`)}catch(ve){g("err",`อ่านไฟล์ Job JSON ไม่สำเร็จ: ${ve instanceof Error?ve.message:"รูปแบบไม่ถูกต้อง"}`)}}async function Q(E){if(E)try{const P=await E.text();J(P,E.name)}catch(P){g("err",`เปิดไฟล์ไม่สำเร็จ: ${P instanceof Error?P.message:String(P)}`)}finally{K.current&&(K.current.value="")}}function me(){const E=i==="guardian_cats_2d"?lh:h1;Z(E),J(E,i==="guardian_cats_2d"?"sample_guardian_cats.json":"sample_ai_drama.json")}function tt(E){var te;const P=u.find(pe=>pe.id===E);if(!P)return;const ve=c.find(pe=>pe.episodeId===P.id)||c.find(pe=>pe.episodeCode===P.code);if(ve){const pe=Mu(P,ve,`${P.code}.json`);w(pe),g("ok",`โหลดตอน ${P.code} (${pe.shots.length} ช็อต) เข้าตัวแก้ไขแล้ว`);return}const Ae={id:`job_ep_${P.id}`,title:`${P.code} — ${P.titleEn}`,episodeCode:P.code,mode:(P.targetDurationSec||90)<=20?"teaser_15s":"full_90s",globalPrompt:P.masterPrompt||"",negativePrompt:"",retentionHooks:[P.hooks.beat1,P.hooks.beat2,P.hooks.beat3,P.hooks.beat4].filter(Boolean),shots:[{id:`shot_${P.id}_1`,order:1,camera:"Opening Mystery Hook",prompt:P.hooks.beat1||P.settingAndWeather||P.titleEn,negativePrompt:"",durationSec:5,imageRef:((te=P.storyboards)==null?void 0:te.sb01)||"",audioCue:P.musicPlan||""}],sourceName:`${P.code}.json`,importedAt:new Date().toISOString(),episodeMeta:P};w(Ae),g("ok",`โหลดข้อมูลตอน ${P.code} เข้าตัวแก้ไขแล้ว`)}function ht(){const E=ue.trim();if(j(E),!E){v("manual","นำเข้าไฟล์ด้วยตนเอง"),g("ok","ล้าง Apps Script URL แล้ว — กลับสู่โหมดนำเข้าไฟล์ด้วยตนเอง");return}if(!/^https:\/\//i.test(E)){v("error","URL ต้องขึ้นต้นด้วย https://"),g("err","Apps Script Webhook URL ต้องขึ้นต้นด้วย https://");return}v("manual",'บันทึก URL แล้ว — กด "ดึงงานจาก Bridge" เพื่อทดสอบจริง'),g("ok",'บันทึก Apps Script URL แล้ว (กด "ดึงงานจาก Bridge" เพื่อเช็กจริง)')}async function ft(){const E=ue.trim()||p.trim();if(!E){ae(!0),g("err","กรุณาใส่ Apps Script Webhook URL ก่อน หรือใช้โหมดนำเข้าไฟล์ด้วยตนเอง");return}Fe(!0);try{const P=await th(E);j(E),xe(P.jobs),w(P.jobs[0]),v("ok",`ดึงจริงสำเร็จ (${P.jobs.length} ไฟล์งาน จาก ${P.bridgeFilesCount} ไฟล์)`),g("ok",`ดึงงานจาก Apps Script สำเร็จ: "${P.jobs[0].title}"`)}catch(P){const ve=P instanceof Error?P.message:String(P);v("error",ve),g("err",`ดึงงานจาก Apps Script ไม่สำเร็จ: ${ve}`)}finally{Fe(!1)}}async function st(E,P){try{await navigator.clipboard.writeText(P),g("ok",`คัดลอก${E}แล้ว`)}catch{g("err",`คัดลอก${E}ไม่สำเร็จ`)}}function T(E){w({...o,mode:E}),g("ok",E==="teaser_15s"?"สลับเป็น Teaser 15s (Text-to-Video ล้วน ไม่ล็อกภาพ)":"สลับเป็น Full Episode 90s (Auto Last-Frame Chaining • First Frame ONLY)")}function B(E,P){const ve=o.shots.map((Ae,te)=>te===E?{...Ae,...P}:Ae);w({...o,shots:ve})}function ge(){const E=o.shots.length+1,P={id:`shot_${Date.now().toString(36)}_${E}`,order:E,camera:`Shot ${E}`,prompt:"",negativePrompt:"",durationSec:5,imageRef:"",audioCue:""};w({...o,shots:[...o.shots,P]}),Le(ve=>({...ve,[P.id]:!0})),g("ok",`เพิ่ม Shot ${E} แล้ว`)}function Ge(E){if(o.shots.length<=1){g("err","ต้องมีอย่างน้อย 1 ช็อต");return}const P=o.shots.filter((ve,Ae)=>Ae!==E).map((ve,Ae)=>({...ve,order:Ae+1}));w({...o,shots:P}),g("ok",`ลบ Shot ${E+1} แล้ว`)}function Ze(E,P){const ve=E+P;if(ve<0||ve>=o.shots.length)return;const Ae=[...o.shots],te=Ae[E];Ae[E]=Ae[ve],Ae[ve]=te,w({...o,shots:Ae.map((pe,qe)=>({...pe,order:qe+1}))})}async function nt(E,P){if(P)try{const ve=await Lr(P,"9:16");B(E,{imageRef:ve.dataUrl}),g("ok",`แนบภาพเปิด Shot ${E+1} แล้ว (${ve.width}×${ve.height})`)}catch(ve){g("err",ve instanceof Error?ve.message:"แนบภาพไม่สำเร็จ")}}function He(E,P){w({...o,episodeMeta:{...o.episodeMeta||{},[E]:P}})}return s.jsxs("div",{className:"space-y-4",children:[s.jsxs("section",{className:"nexus-card relative overflow-hidden p-4",children:[s.jsx(za,{}),s.jsxs("div",{className:"relative z-10 space-y-3",children:[s.jsxs("div",{className:"flex flex-wrap items-start justify-between gap-2",children:[s.jsxs("div",{className:"min-w-0",children:[s.jsxs("div",{className:"flex items-center gap-1.5 text-[11px] font-semibold text-[#8AD8E8]",children:[s.jsx(mu,{className:"h-3.5 w-3.5 shrink-0"}),s.jsx("span",{children:"แท็บ 1 • รับงาน (Import Job & Canon)"})]}),s.jsx("h2",{className:"mt-0.5 truncate text-base font-bold text-slate-50",children:o.title}),s.jsxs("p",{className:"text-[11px] text-slate-400",children:["แหล่งข้อมูล: ",s.jsx("span",{className:"font-mono text-slate-300",children:o.sourceName})," • ",o.shots.length," ช็อต • รวม ",Ve,"s"]})]}),m==="ok"?s.jsxs("span",{className:"inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold text-emerald-200",children:[s.jsx(ul,{className:"h-3 w-3 shrink-0"}),s.jsx("span",{children:"เชื่อม Apps Script แล้ว"})]}):m==="error"?s.jsxs("span",{className:"inline-flex shrink-0 items-center gap-1 rounded-full border border-rose-400/40 bg-rose-500/15 px-2.5 py-1 text-[10px] font-semibold text-rose-200",children:[s.jsx(Cn,{className:"h-3 w-3 shrink-0"}),s.jsx("span",{children:"ดึงจาก Bridge ไม่สำเร็จ"})]}):s.jsxs("span",{className:"inline-flex shrink-0 items-center gap-1 rounded-full border border-slate-600/60 bg-slate-800/70 px-2.5 py-1 text-[10px] font-medium text-slate-200",children:[s.jsx(Or,{className:"h-3 w-3 shrink-0 text-[#E4C08E]"}),s.jsx("span",{children:"นำเข้าไฟล์ด้วยตนเอง"})]})]}),s.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[s.jsx("input",{ref:K,type:"file",accept:".json,application/json",className:"hidden",onChange:E=>{var P;return Q(((P=E.target.files)==null?void 0:P[0])||null)}}),s.jsxs("button",{type:"button",onClick:()=>{var E;return(E=K.current)==null?void 0:E.click()},className:"btn-nexus-ice flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs",children:[s.jsx(Or,{className:"h-4 w-4 shrink-0"}),s.jsx("span",{children:"อัปโหลด .json"})]}),s.jsxs("button",{type:"button",onClick:()=>R(E=>!E),className:"flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#8AD8E8]/35 bg-[#0A1324]/90 px-3 text-xs font-semibold text-[#DDF6FB] transition hover:border-[#8AD8E8]/70",children:[s.jsx(mu,{className:"h-4 w-4 shrink-0 text-[#8AD8E8]"}),s.jsx("span",{children:$?"ซ่อนกล่องวาง JSON":"วาง Job JSON"})]})]}),s.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[s.jsxs("select",{"aria-label":"โหลดตอนเดิมในสตูดิโอ",className:"atelier-input min-h-[40px] flex-1",value:"",onChange:E=>{E.target.value&&tt(E.target.value)},children:[s.jsxs("option",{value:"",children:["โหลดตอนเดิม (",u.length," ตอน)..."]}),u.map(E=>s.jsxs("option",{value:E.id,children:[E.code," — ",E.titleTh||E.titleEn]},E.id))]}),s.jsxs("button",{type:"button",onClick:me,className:"flex min-h-[40px] shrink-0 items-center gap-1 rounded-xl border border-[#E4C08E]/40 bg-[#E4C08E]/10 px-3 text-[11px] font-semibold text-[#F4D7AD] transition hover:bg-[#E4C08E]/20",children:[s.jsx(Za,{className:"h-3.5 w-3.5 shrink-0"}),s.jsx("span",{children:"ตัวอย่าง JSON"})]})]}),$&&s.jsxs("div",{className:"space-y-2 rounded-xl border border-[#8AD8E8]/25 bg-[#040810]/90 p-3",children:[s.jsx("textarea",{rows:6,value:q,onChange:E=>Z(E.target.value),placeholder:"วางไฟล์ JSON จาก Gemini (รองรับ shots[], prompt, negative_prompt, duration, image_ref, audio_cue, retention_hooks หรือไฟล์ Drive Bridge)",className:"atelier-input font-mono text-[11px]"}),s.jsxs("div",{className:"flex gap-2",children:[s.jsxs("button",{type:"button",onClick:()=>J(q,"pasted_job.json"),disabled:!q.trim(),className:"btn-magic-gold flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl px-3 text-xs disabled:opacity-40",children:[s.jsx(ub,{className:"h-4 w-4"}),s.jsx("span",{children:"นำเข้า Job JSON"})]}),s.jsx("button",{type:"button",onClick:()=>{Z(""),R(!1)},className:"flex min-h-[42px] items-center justify-center rounded-xl border border-slate-700 bg-slate-900/70 px-3 text-xs text-slate-300",children:s.jsx(Fa,{className:"h-4 w-4"})})]})]}),s.jsxs("div",{className:"space-y-1.5 pt-1",children:[s.jsx("div",{className:"text-[11px] font-semibold text-slate-300",children:"โหมดการเรนเดอร์ (Core Lock)"}),s.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[s.jsxs("button",{type:"button",onClick:()=>T("teaser_15s"),className:`min-h-[48px] rounded-xl border px-2.5 py-2 text-left transition ${o.mode==="teaser_15s"?"border-[#8AD8E8] bg-[#8AD8E8]/15 text-[#DDF6FB] shadow-[0_0_16px_-6px_rgba(138,216,232,0.65)]":"border-slate-700/70 bg-slate-950/60 text-slate-300 hover:border-slate-500"}`,children:[s.jsx("div",{className:"text-xs font-bold",children:"Teaser 15s"}),s.jsx("div",{className:"text-[10px] leading-tight text-slate-400",children:"Text-to-Video ล้วน"})]}),s.jsxs("button",{type:"button",onClick:()=>T("full_90s"),className:`min-h-[48px] rounded-xl border px-2.5 py-2 text-left transition ${o.mode==="full_90s"?"border-[#E4C08E] bg-[#E4C08E]/15 text-[#F4D7AD] shadow-[0_0_16px_-6px_rgba(228,192,142,0.65)]":"border-slate-700/70 bg-slate-950/60 text-slate-300 hover:border-slate-500"}`,children:[s.jsx("div",{className:"text-xs font-bold",children:"Full Episode 90s"}),s.jsx("div",{className:"text-[10px] leading-tight text-slate-400",children:"Chaining • First Frame ONLY"})]})]})]}),s.jsxs("div",{className:"rounded-xl border border-slate-700/60 bg-[#050A14]/80",children:[s.jsxs("button",{type:"button",onClick:()=>ae(E=>!E),className:"flex min-h-[44px] w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-semibold text-slate-200",children:[s.jsxs("span",{className:"flex min-w-0 items-center gap-1.5",children:[s.jsx(pu,{className:"h-3.5 w-3.5 shrink-0 text-[#8AD8E8]"}),s.jsx("span",{className:"truncate",children:"Apps Script Bridge (AniDirector_Neon_Bridge • เสริม)"})]}),X?s.jsx(Xa,{className:"h-4 w-4 shrink-0"}):s.jsx(Ya,{className:"h-4 w-4 shrink-0"})]}),X&&s.jsxs("div",{className:"space-y-2.5 border-t border-slate-800 px-3 pb-3 pt-2.5",children:[s.jsxs("p",{className:"text-[11px] leading-relaxed text-slate-400",children:["สถานะจริง: ",s.jsx("span",{className:"text-slate-200",children:x}),s.jsx("br",{}),"โฟลเดอร์ Drive: ",s.jsx("span",{className:"font-mono text-[#8AD8E8]",children:X0})]}),s.jsx("input",{type:"url",value:ue,onChange:E=>Re(E.target.value),placeholder:"https://script.google.com/macros/s/.../exec",className:"atelier-input font-mono text-[11px]"}),s.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[s.jsx("button",{type:"button",onClick:ht,className:"flex min-h-[40px] items-center justify-center rounded-xl border border-slate-600/70 bg-slate-900/80 px-3 text-xs font-semibold text-slate-200",children:"บันทึก URL"}),s.jsxs("button",{type:"button",onClick:ft,disabled:Te,className:"btn-nexus-ice flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs disabled:opacity-50",children:[Te?s.jsx(Lt,{className:"h-3.5 w-3.5 animate-spin"}):s.jsx(Ja,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:"ดึงงานจาก Bridge"})]})]}),Oe.length>1&&s.jsxs("div",{className:"space-y-1",children:[s.jsx("div",{className:"text-[10px] font-semibold text-slate-400",children:"งานล่าสุดที่ดึงจาก Bridge:"}),s.jsx("div",{className:"flex flex-wrap gap-1.5",children:Oe.map(E=>s.jsx("button",{type:"button",onClick:()=>{w(E),g("ok",`เลือกงาน "${E.title}"`)},className:"rounded-lg border border-[#8AD8E8]/30 bg-[#8AD8E8]/10 px-2 py-1 text-[10px] text-[#DDF6FB]",children:E.sourceName},E.id))})]}),s.jsxs("div",{className:"flex flex-wrap items-center gap-2 pt-1",children:[s.jsxs("button",{type:"button",onClick:()=>st("โค้ด Apps Script",yu),className:"inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#E4C08E]/35 bg-[#E4C08E]/10 px-2.5 text-[11px] font-semibold text-[#F4D7AD]",children:[s.jsx(kn,{className:"h-3 w-3"}),s.jsx("span",{children:"คัดลอกโค้ด Apps Script"})]}),s.jsx("button",{type:"button",onClick:()=>le(E=>!E),className:"text-[11px] text-slate-400 underline",children:fe?"ซ่อนโค้ด":"ดูโค้ด"})]}),fe&&s.jsx("pre",{className:"max-h-40 overflow-auto rounded-lg border border-slate-800 bg-black/70 p-2 font-mono text-[10px] leading-relaxed text-slate-300",children:yu})]})]}),o.retentionHooks.length>0&&s.jsxs("div",{className:"space-y-1.5",children:[s.jsxs("div",{className:"text-[11px] font-semibold text-[#E4C08E]",children:["Retention Hooks (",o.retentionHooks.length,")"]}),s.jsx("div",{className:"flex flex-wrap gap-1.5",children:o.retentionHooks.map((E,P)=>s.jsx("span",{className:"rounded-lg border border-[#E4C08E]/25 bg-[#E4C08E]/10 px-2 py-1 text-[10px] text-[#F4D7AD]",children:E},`${P}_${E.slice(0,12)}`))})]}),s.jsxs("div",{className:"rounded-xl border border-slate-800 bg-[#050A14]/60",children:[s.jsxs("button",{type:"button",onClick:()=>W(E=>!E),className:"flex min-h-[40px] w-full items-center justify-between px-3 text-[11px] font-semibold text-slate-300",children:[s.jsx("span",{children:"ตั้งค่า Title / Global Prompt / Negative Prompt"}),I?s.jsx(Xa,{className:"h-4 w-4"}):s.jsx(Ya,{className:"h-4 w-4"})]}),I&&s.jsxs("div",{className:"space-y-2 border-t border-slate-800 px-3 pb-3 pt-2",children:[s.jsxs("div",{className:"grid grid-cols-3 gap-2",children:[s.jsxs("div",{className:"col-span-2",children:[s.jsx("label",{className:"mb-1 block text-[10px] text-slate-400",children:"ชื่องาน"}),s.jsx("input",{value:o.title,onChange:E=>w({...o,title:E.target.value}),className:"atelier-input"})]}),s.jsxs("div",{children:[s.jsx("label",{className:"mb-1 block text-[10px] text-slate-400",children:"รหัสตอน"}),s.jsx("input",{value:o.episodeCode,onChange:E=>w({...o,episodeCode:E.target.value}),className:"atelier-input font-mono"})]})]}),s.jsxs("div",{children:[s.jsx("label",{className:"mb-1 block text-[10px] text-slate-400",children:"Global Prompt (ต่อท้าย Style Header)"}),s.jsx("textarea",{rows:3,value:o.globalPrompt,onChange:E=>w({...o,globalPrompt:E.target.value}),placeholder:"รายละเอียดฉากรวมหรือคาแรกเตอร์ที่ต้องการล็อกทั้งตอน",className:"atelier-input"})]}),s.jsxs("div",{children:[s.jsx("label",{className:"mb-1 block text-[10px] text-slate-400",children:"Global Negative Prompt"}),s.jsx("input",{value:o.negativePrompt,onChange:E=>w({...o,negativePrompt:E.target.value}),placeholder:"เช่น blurry, watermark, extra limbs",className:"atelier-input"})]})]})]})]})]}),A.canonRules?s.jsxs("section",{className:"nexus-card overflow-hidden p-3.5",children:[s.jsxs("button",{type:"button",onClick:()=>ce(E=>!E),className:"flex w-full items-center justify-between gap-2 text-left",children:[s.jsxs("div",{className:"min-w-0",children:[s.jsxs("div",{className:"flex items-center gap-1.5 text-xs font-bold text-slate-100",children:[z>0?s.jsx(i0,{className:"h-4 w-4 shrink-0 text-rose-400"}):s.jsx(wo,{className:"h-4 w-4 shrink-0 text-emerald-400"}),s.jsx("span",{children:"ตรวจกฎ Guardian Cats Canon 9 ข้อ"}),s.jsxs("span",{className:`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${z>0?"bg-rose-500/20 text-rose-200":_===9?"bg-emerald-500/20 text-emerald-200":"bg-amber-500/20 text-amber-200"}`,children:[_,"/9"]})]}),s.jsxs("div",{className:"mt-1.5 flex flex-wrap gap-1",children:[s.jsxs("span",{className:`rounded-md px-1.5 py-0.5 text-[10px] ${(Y==null?void 0:Y.status)==="fail"?"bg-rose-500/20 text-rose-200":"bg-emerald-500/15 text-emerald-200"}`,children:["#9 บอสไม่สลายซ้ำ: ",(Y==null?void 0:Y.status)==="fail"?"เตือน!":"ผ่าน"]}),s.jsxs("span",{className:`rounded-md px-1.5 py-0.5 text-[10px] ${(ne==null?void 0:ne.status)==="fail"?"bg-rose-500/20 text-rose-200":"bg-emerald-500/15 text-emerald-200"}`,children:["Cat Realism: ",(ne==null?void 0:ne.status)==="fail"?"เตือน!":"ผ่าน"]}),s.jsxs("span",{className:`rounded-md px-1.5 py-0.5 text-[10px] ${(ye==null?void 0:ye.status)==="pass"?"bg-emerald-500/15 text-emerald-200":"bg-amber-500/15 text-amber-200"}`,children:["Aura+Gimmick: ",(ye==null?void 0:ye.status)==="pass"?"ครบ":"แนะนำเพิ่ม"]})]})]}),ee?s.jsx(Xa,{className:"h-4 w-4 shrink-0 text-slate-400"}):s.jsx(Ya,{className:"h-4 w-4 shrink-0 text-slate-400"})]}),ee&&s.jsx("div",{className:"mt-3 space-y-1.5 border-t border-slate-800 pt-3",children:De.map((E,P)=>s.jsxs("div",{className:`rounded-xl border px-3 py-2 text-[11px] ${E.status==="pass"?"border-emerald-500/25 bg-emerald-500/10 text-emerald-100":E.status==="fail"?"border-rose-500/40 bg-rose-500/15 text-rose-100":"border-amber-500/30 bg-amber-500/10 text-amber-100"}`,children:[s.jsxs("div",{className:"flex items-center gap-1.5 font-semibold",children:[E.status==="pass"?s.jsx(ul,{className:"h-3.5 w-3.5 shrink-0 text-emerald-300"}):E.status==="fail"?s.jsx(i0,{className:"h-3.5 w-3.5 shrink-0 text-rose-300"}):s.jsx(Cn,{className:"h-3.5 w-3.5 shrink-0 text-amber-300"}),s.jsxs("span",{children:[P+1,". ",E.label]})]}),s.jsx("p",{className:"mt-0.5 pl-5 text-[10px] opacity-90",children:E.detail})]},E.id))})]}):s.jsxs("section",{className:"nexus-card border-[#8AD8E8]/25 bg-[#081322]/85 p-3.5 text-[11px] text-[#DDF6FB]",children:[s.jsxs("div",{className:"flex items-center gap-2 font-semibold text-[#8AD8E8]",children:[s.jsx(Za,{className:"h-4 w-4 shrink-0"}),s.jsx("span",{children:"โหมด AI Short Drama • Realistic"})]}),s.jsx("p",{className:"mt-1 text-slate-300",children:"ปลดล็อกกฎแมว/อนิเมะ 9 ข้อ และตัวกันซ้ำ 7 มิติแล้ว — ยังคงใช้โครงสร้างช็อต, Auto Last-Frame Chaining, Cloud GPU และ Colab Upscale ได้ครบทั้งหมด"})]}),A.nonRepetition&&s.jsxs("section",{className:"nexus-card overflow-hidden p-3.5",children:[s.jsxs("button",{type:"button",onClick:()=>je(E=>!E),className:"flex w-full items-center justify-between gap-2 text-left",children:[s.jsxs("div",{className:"min-w-0",children:[s.jsxs("div",{className:"flex flex-wrap items-center gap-1.5 text-xs font-bold text-slate-100",children:[s.jsx("span",{children:"กันซ้ำ 7 มิติ"}),s.jsx("span",{className:`rounded-full px-2 py-0.5 text-[10px] font-semibold ${oe.conflicts.length>0?"bg-amber-500/20 text-amber-200":"bg-emerald-500/20 text-emerald-200"}`,children:oe.conflicts.length>0?`พบจุดคล้าย ${oe.conflicts.length} จุด`:"ไม่ซ้ำทั้ง 7 มิติ"})]}),s.jsxs("p",{className:"mt-0.5 truncate text-[10px] text-slate-400",children:["เทียบประวัติ: ",oe.historyCodes.length>0?oe.historyCodes.join(", "):"EP.01–EP.06, XMAS"]})]}),se?s.jsx(Xa,{className:"h-4 w-4 shrink-0 text-slate-400"}):s.jsx(Ya,{className:"h-4 w-4 shrink-0 text-slate-400"})]}),se&&s.jsxs("div",{className:"mt-3 space-y-3 border-t border-slate-800 pt-3",children:[oe.conflicts.length>0&&s.jsx("div",{className:"space-y-1.5",children:oe.conflicts.map((E,P)=>s.jsxs("div",{className:"rounded-lg border border-amber-400/30 bg-amber-500/10 px-2.5 py-1.5 text-[11px] text-amber-100",children:[s.jsx("span",{className:"font-semibold",children:E.dimension})," ซ้ำกับ"," ",s.jsx("span",{className:"font-mono text-amber-300",children:E.existingCode}),": ",E.overlap]},`${E.dimension}_${E.existingCode}_${P}`))}),s.jsx("div",{className:"grid gap-2 sm:grid-cols-2",children:G1.map(E=>{const P=String((o.episodeMeta||{})[E.key]||"");return s.jsxs("div",{children:[s.jsx("label",{className:"mb-1 block text-[10px] font-medium text-slate-400",children:E.label}),s.jsx("input",{value:P,onChange:ve=>He(E.key,ve.target.value),placeholder:E.placeholder,className:"atelier-input text-[11px]"})]},String(E.key))})}),s.jsx("button",{type:"button",onClick:()=>Ue(E=>!E),className:"text-[11px] font-semibold text-[#8AD8E8] underline",children:ie?"ซ่อนประวัติตอนเดิม":`ดูประวัติตอนเดิม (${u.length} ตอน)`}),ie&&s.jsx("div",{className:"space-y-1.5",children:u.map(E=>s.jsxs("div",{className:"rounded-lg border border-slate-800 bg-black/40 p-2 text-[10px] text-slate-300",children:[s.jsxs("div",{className:"font-bold text-[#E4C08E]",children:[E.code," • ",E.titleTh||E.titleEn]}),s.jsxs("div",{className:"mt-0.5 text-slate-400",children:["ฉาก: ",E.settingAndWeather||"-"," | ออร่า: ",E.signatureAura||"-"," | บอส:"," ",E.threatAndSymbolism||"-"]})]},E.id))})]})]}),s.jsxs("section",{className:"nexus-card space-y-2.5 p-3.5",children:[s.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[s.jsxs("div",{children:[s.jsx("div",{className:"text-xs font-bold text-[#F4D7AD]",children:"Multi-Part Character Anchor Lock"}),s.jsx("p",{className:"text-[10px] text-slate-400",children:"ท่อนต้น-กลางคง First Frame ONLY • ท่อนสุดท้ายแนบ Last Frame เสริมได้เพื่อล็อกหน้าตัวละคร"})]}),o.characterAnchorImage&&s.jsx("span",{className:"rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-200",children:"แนบภาพอ้างอิงแล้ว"})]}),s.jsx("textarea",{rows:2,value:o.characterAnchorLock||"",onChange:E=>w({...o,characterAnchorLock:E.target.value}),placeholder:"ระบุรายละเอียดหน้าตา/สีขน/เสื้อผ้าตัวละครที่ต้องล็อกตรงกันทุกท่อน (เช่น แมวส้มลายสลิดอ้วน ตาสีอำพัน ไม่มีเสื้อผ้า)",className:"atelier-input text-xs leading-snug"}),s.jsxs("div",{className:"flex items-center gap-2.5",children:[o.characterAnchorImage?s.jsx("img",{src:o.characterAnchorImage,alt:"Character Anchor",className:"h-14 w-10 shrink-0 rounded-lg border border-[#E4C08E]/40 object-cover"}):s.jsx("div",{className:"flex h-14 w-10 shrink-0 items-center justify-center rounded-lg border border-dashed border-slate-600 bg-black/40 text-[9px] text-slate-500",children:"REF"}),s.jsxs("div",{className:"flex flex-wrap gap-1.5",children:[s.jsxs("label",{className:"nexus-btn-fx inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-xl border border-[#E4C08E]/40 bg-[#E4C08E]/10 px-3 text-[11px] font-semibold text-[#F4D7AD]",children:[s.jsx(Us,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:o.characterAnchorImage?"เปลี่ยนภาพหน้าตัวละคร":"แนบภาพหน้าตัวละคร (Ref)"}),s.jsx("input",{type:"file",accept:"image/*",className:"hidden",onChange:async E=>{var ve;const P=(ve=E.target.files)==null?void 0:ve[0];if(P)try{const Ae=await Lr(P,"9:16");w({...o,characterAnchorImage:Ae.dataUrl}),g("ok",`แนบภาพ Character Anchor Lock แล้ว (${Ae.width}×${Ae.height})`)}catch(Ae){g("err",Ae instanceof Error?Ae.message:"แนบภาพไม่สำเร็จ")}}})]}),o.characterAnchorImage&&s.jsxs("button",{type:"button",onClick:()=>{w({...o,characterAnchorImage:""}),g("ok","ล้างภาพ Character Anchor แล้ว")},className:"inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-slate-700 px-2.5 text-[10px] text-slate-300",children:[s.jsx(Fa,{className:"h-3 w-3"}),s.jsx("span",{children:"ล้างภาพ"})]})]})]})]}),s.jsxs("section",{className:"space-y-2.5",children:[s.jsxs("div",{className:"flex items-center justify-between px-0.5",children:[s.jsxs("div",{children:[s.jsxs("h3",{className:"text-sm font-bold text-slate-100",children:["รายการช็อต (",o.shots.length," ช็อต)"]}),s.jsxs("p",{className:"text-[10px] text-slate-400",children:["ความยาวรวม ",Ve,"s •"," ",o.mode==="teaser_15s"?"Teaser 15s (Text-to-Video ล้วน)":"ต้น-กลาง: First Frame ONLY • ช็อตสุดท้ายล็อก Last Frame ได้"]})]}),s.jsxs("button",{type:"button",onClick:ge,className:"nexus-btn-fx flex min-h-[38px] items-center gap-1 rounded-xl border border-[#8AD8E8]/40 bg-[#8AD8E8]/10 px-3 text-xs font-semibold text-[#DDF6FB]",children:[s.jsx(Cu,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:"เพิ่มช็อต"})]})]}),o.shots.map((E,P)=>{const ve=J0(o,P),Ae=ve+E.durationSec,te=!!Me[E.id],pe=o.mode==="teaser_15s",qe=P===o.shots.length-1;return s.jsxs("div",{className:"nexus-card space-y-2.5 p-3.5",children:[s.jsxs("div",{className:"flex items-center justify-between gap-2",children:[s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx("span",{className:"inline-flex h-6 min-w-[24px] shrink-0 items-center justify-center rounded-full bg-[#8AD8E8]/20 px-1.5 font-mono text-[11px] font-bold text-[#8AD8E8]",children:P+1}),s.jsxs("span",{className:"shrink-0 font-mono text-[11px] text-[#E4C08E]",children:[v0(ve),"–",v0(Ae)]}),qe&&!pe&&s.jsx("span",{className:"rounded-md bg-[#E4C08E]/15 px-1.5 py-0.5 text-[9px] font-bold text-[#F4D7AD]",children:"ท่อนสุดท้าย"})]}),s.jsxs("div",{className:"flex shrink-0 items-center gap-1",children:[s.jsx("button",{type:"button","aria-label":"เลื่อนช็อตขึ้น",onClick:()=>Ze(P,-1),disabled:P===0,className:"rounded-lg border border-slate-700/70 p-1.5 text-slate-300 disabled:opacity-30",children:s.jsx(db,{className:"h-3 w-3"})}),s.jsx("button",{type:"button","aria-label":"เลื่อนช็อตลง",onClick:()=>Ze(P,1),disabled:qe,className:"rounded-lg border border-slate-700/70 p-1.5 text-slate-300 disabled:opacity-30",children:s.jsx(ob,{className:"h-3 w-3"})}),s.jsx("button",{type:"button","aria-label":"ลบช็อต",onClick:()=>Ge(P),className:"rounded-lg border border-rose-500/30 bg-rose-500/10 p-1.5 text-rose-300",children:s.jsx(os,{className:"h-3 w-3"})})]})]}),s.jsxs("div",{children:[s.jsx("label",{className:"mb-1 block text-[10px] font-medium text-slate-400",children:"ชื่อช็อต / มุมกล้อง"}),s.jsx("textarea",{rows:2,value:E.camera,onChange:Ie=>B(P,{camera:Ie.target.value}),placeholder:"ชื่อช็อต / มุมกล้อง (พับบรรทัดอัตโนมัติไม่ตัดขอบ)",className:"atelier-input w-full resize-y break-words text-xs font-semibold leading-snug text-slate-100"})]}),s.jsx("textarea",{rows:3,value:E.prompt,onChange:Ie=>B(P,{prompt:Ie.target.value}),placeholder:`บรรยายภาพและการเคลื่อนไหวของ Shot ${P+1}...`,className:"atelier-input text-xs leading-relaxed"}),s.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[s.jsxs("label",{className:"inline-flex items-center gap-1.5 rounded-lg border border-slate-700/70 bg-black/40 px-2.5 py-1 text-[11px] text-slate-300",children:[s.jsx("span",{children:"ความยาว"}),s.jsx("input",{type:"number",min:1,max:20,value:E.durationSec,onChange:Ie=>B(P,{durationSec:Math.max(1,Math.min(20,Math.round(Number(Ie.target.value)||5)))}),className:"w-10 bg-transparent text-center font-mono text-xs font-bold text-[#8AD8E8] outline-none"}),s.jsx("span",{children:"วิ"})]}),s.jsxs("button",{type:"button",onClick:()=>Le(Ie=>({...Ie,[E.id]:!Ie[E.id]})),className:"inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-slate-200",children:[s.jsx("span",{children:te?"ซ่อนเสียง/Negative":"เสียง & Negative Prompt"}),te?s.jsx(Xa,{className:"h-3.5 w-3.5"}):s.jsx(Ya,{className:"h-3.5 w-3.5"})]})]}),pe?s.jsx("div",{className:"rounded-lg border border-slate-800 bg-black/35 px-2.5 py-1.5 text-[10px] text-slate-400",children:"โหมด Teaser 15s ใช้ Text-to-Video ล้วน (ไม่ล็อกภาพเปิด)"}):P===0?s.jsxs("div",{className:"flex items-center gap-2.5 rounded-xl border border-[#E4C08E]/25 bg-[#E4C08E]/5 p-2",children:[E.imageRef?s.jsx("img",{src:E.imageRef,alt:`Shot ${P+1} First Frame`,className:"h-16 w-11 shrink-0 rounded-lg border border-[#E4C08E]/40 object-cover"}):s.jsx("div",{className:"flex h-16 w-11 shrink-0 items-center justify-center rounded-lg border border-dashed border-slate-600 bg-black/40 text-[9px] text-slate-500",children:"9:16"}),s.jsxs("div",{className:"min-w-0 flex-1 space-y-1",children:[s.jsx("div",{className:"text-[10px] font-semibold text-[#F4D7AD]",children:"First Frame ONLY • ไม่ล็อก Last Frame"}),s.jsxs("div",{className:"flex flex-wrap gap-1.5",children:[s.jsxs("label",{className:"nexus-btn-fx inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-[#8AD8E8]/40 bg-[#8AD8E8]/10 px-2.5 text-[11px] font-semibold text-[#DDF6FB]",children:[s.jsx(Us,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:E.imageRef?"เปลี่ยนภาพเปิด":"แนบภาพเปิด 9:16"}),s.jsx("input",{type:"file",accept:"image/*",className:"hidden",onChange:Ie=>{var xt;return nt(P,((xt=Ie.target.files)==null?void 0:xt[0])||null)}})]}),E.imageRef&&s.jsxs("button",{type:"button",onClick:()=>B(P,{imageRef:""}),className:"inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-700 px-2 text-[10px] text-slate-300",children:[s.jsx(Fa,{className:"h-3 w-3"}),s.jsx("span",{children:"ล้างภาพ"})]})]})]})]}):s.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#8AD8E8]/25 bg-[#8AD8E8]/5 px-2.5 py-1.5 text-[10px] text-[#DDF6FB]",children:[s.jsxs("span",{children:["Auto Last-Frame Chaining จากเฟรมท้ายของ Shot ",P,qe?"":" • ไม่ล็อก Last Frame"]}),s.jsxs("label",{className:"cursor-pointer font-semibold text-[#8AD8E8] underline",children:[E.imageRef?"เปลี่ยนภาพทับ":"แนบภาพทับ",s.jsx("input",{type:"file",accept:"image/*",className:"hidden",onChange:Ie=>{var xt;return nt(P,((xt=Ie.target.files)==null?void 0:xt[0])||null)}})]})]}),!pe&&qe&&s.jsxs("div",{className:"flex items-center gap-2.5 rounded-xl border border-[#8AD8E8]/35 bg-[#071625]/70 p-2.5",children:[E.lastFrameRef?s.jsx("img",{src:E.lastFrameRef,alt:"Final Last Frame Anchor",className:"h-16 w-11 shrink-0 rounded-lg border border-[#8AD8E8]/50 object-cover"}):s.jsx("div",{className:"flex h-16 w-11 shrink-0 items-center justify-center rounded-lg border border-dashed border-[#8AD8E8]/40 bg-black/40 text-[8px] text-slate-400",children:"LAST"}),s.jsxs("div",{className:"min-w-0 flex-1 space-y-1",children:[s.jsx("div",{className:"text-[10px] font-bold text-[#DDF6FB]",children:"แนบ Last Frame (ล็อกหน้าตัวละครท่อนสุดท้าย • เสริม)"}),s.jsx("div",{className:"text-[9.5px] text-slate-400",children:"ใช้เฉพาะช็อตสุดท้ายเพื่อส่งเข้า modal_worker.py และ Kling 4.5 Fallback"}),s.jsxs("div",{className:"flex flex-wrap gap-1.5",children:[s.jsxs("label",{className:"nexus-btn-fx inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-[#E4C08E]/40 bg-[#E4C08E]/12 px-2.5 text-[10.5px] font-semibold text-[#F4D7AD]",children:[s.jsx(Us,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:E.lastFrameRef?"เปลี่ยน Last Frame":"แนบ Last Frame"}),s.jsx("input",{type:"file",accept:"image/*",className:"hidden",onChange:async Ie=>{var Qe;const xt=(Qe=Ie.target.files)==null?void 0:Qe[0];if(xt)try{const St=await Lr(xt,"9:16");B(P,{lastFrameRef:St.dataUrl}),g("ok",`แนบ Last Frame ท่อนสุดท้ายแล้ว (${St.width}×${St.height})`)}catch(St){g("err",St instanceof Error?St.message:"แนบภาพไม่สำเร็จ")}}})]}),E.lastFrameRef&&s.jsxs("button",{type:"button",onClick:()=>{B(P,{lastFrameRef:""}),g("ok","ล้าง Last Frame ท่อนสุดท้ายแล้ว")},className:"inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-700 px-2 text-[10px] text-slate-300",children:[s.jsx(Fa,{className:"h-3 w-3"}),s.jsx("span",{children:"ล้างภาพ"})]})]})]})]}),te&&s.jsxs("div",{className:"space-y-2 border-t border-slate-800 pt-2",children:[s.jsxs("div",{children:[s.jsx("label",{className:"mb-1 block text-[10px] text-slate-400",children:"Audio Cue (Foley / BGM / Strategic Silence)"}),s.jsx("input",{value:E.audioCue,onChange:Ie=>B(P,{audioCue:Ie.target.value}),placeholder:"เช่น Rain ambience + silence 0:02 + heavy brass hit",className:"atelier-input text-[11px]"})]}),s.jsxs("div",{children:[s.jsx("label",{className:"mb-1 block text-[10px] text-slate-400",children:"Negative Prompt (เฉพาะช็อตนี้)"}),s.jsx("input",{value:E.negativePrompt,onChange:Ie=>B(P,{negativePrompt:Ie.target.value}),placeholder:"เช่น shatter, disintegrate, destroy, text",className:"atelier-input text-[11px]"})]})]})]},E.id)})]}),s.jsxs("button",{type:"button",onClick:h,className:"btn-nexus-ice flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl px-4 text-sm",children:[s.jsx("span",{children:"ไปแท็บ 2: เรนเดอร์บน Cloud GPU"}),s.jsx(cb,{className:"h-4 w-4"})]})]})},uo={rootFolderId:"17p0iACgMRK9PRLgBTbGZBdIGZUrNFRbk",inputFolderId:"1_IGCRS6n8so_-oK3muxnDIWoE5No9AGi",outputFolderId:"1agVOKi9TAYvs7GxnGFpTawOihczRdKeJ",colabV2FileId:"1b6BV-g1FHoiBzRp1Tr5dUubWZldNb0yA"},fo={rootFolderUrl:`https://drive.google.com/drive/folders/${uo.rootFolderId}`,input480pUrl:`https://drive.google.com/drive/folders/${uo.inputFolderId}`,output1080pUrl:`https://drive.google.com/drive/folders/${uo.outputFolderId}`,colabV2Url:`https://colab.research.google.com/drive/${uo.colabV2FileId}`},V1=250*1024*1024;function H1(i="realesr-animevideov3",o=1080){const u=i==="realesr-general-x4v3"?"realesr-general-x4v3":"realesr-animevideov3",c=Math.max(720,Math.min(2160,Math.round(Number(o)||1080))),p="Upscale480p to 1080p",m={nbformat:4,nbformat_minor:0,metadata:{colab:{provenance:[],gpuType:"T4"},kernelspec:{name:"python3",display_name:"Python 3"},language_info:{name:"python"},accelerator:"GPU"},cells:[{cell_type:"markdown",metadata:{},source:[`# Real-ESRGAN Auto-Worker สำหรับ AniDirector Studio (480p → 1080p)
`,`
`,`1. กด **รันไทม์ → เปลี่ยนประเภทรันไทม์ → T4 GPU**
`,`2. กด **เรียกใช้ทุกเซลล์** แล้วอนุญาตสิทธิ์ Google Drive
`,`3. โน้ตบุ๊กจะเฝ้าโฟลเดอร์ **${p}/480p/** อัตโนมัติ และบันทึกคลิป 1080p ลง **${p}/1080p/**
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
`,`BASE_DIR = Path('/content/drive/MyDrive/${p}')
`,`INPUT_DIR = BASE_DIR / '480p'
`,`OUTPUT_DIR = BASE_DIR / '1080p'
`,`STATUS_FILE = BASE_DIR / '.anidirector_status.json'
`,`DEFAULT_MODEL = '${u}'  # @param ["realesr-animevideov3", "realesr-general-x4v3"]
`,`DEFAULT_TARGET_SHORT_SIDE = ${c}  # @param {type:"integer"}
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
`]}]};return JSON.stringify(m,null,2)}function kr(i){return i?i<1024*1024?`${(i/1024).toFixed(0)} KB`:`${(i/(1024*1024)).toFixed(2)} MB`:"0 KB"}function mo(i){if(!i)return"-";try{return new Date(i).toLocaleString("th-TH",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"})}catch{return i.slice(0,16)}}const q1=({sectionRef:i,styleProfileId:o,job:u,shotStates:c,conn:p,apiKey:m,webhookUrl:x,devMode:w,defaultModalEndpoint:j,endCardMeta:v,onApplyDefaultEndpoint:g,onChangeWebhookUrl:h,onGoToRenderTab:A,onAppendLog:K,onNotify:q})=>{const Z=y.useRef(null),$=y.useRef(null),[R,I]=y.useState(()=>({...cu[0].config,upscaleModel:o==="ai_short_drama_real"?"realesr-general-x4v3":"realesr-animevideov3"})),[W,X]=y.useState([]),[ae,fe]=y.useState(null),[le,ue]=y.useState(!1),[Re,Te]=y.useState(""),[Fe,Oe]=y.useState(""),[xe,Me]=y.useState(null),[Le,ee]=y.useState(w),[ce,se]=y.useState([]),[je,ie]=y.useState("anidirector-outputs"),[Ue,Ve]=y.useState(!1),[De,_]=y.useState(""),[z,Y]=y.useState(""),[ne,ye]=y.useState(null),[oe,J]=y.useState(null),[Q,me]=y.useState("");y.useEffect(()=>{if(!oe)return;me("");const N=document.body.style.overflow;document.body.style.overflow="hidden";const G=we=>{we.key==="Escape"&&J(null)};return window.addEventListener("keydown",G),()=>{document.body.style.overflow=N,window.removeEventListener("keydown",G)}},[oe]);const[tt,ht]=y.useState(!1),[ft,st]=y.useState(!1),[T,B]=y.useState(null),[ge,Ge]=y.useState(!1),[Ze,nt]=y.useState([]),[He,E]=y.useState(""),[P,ve]=y.useState(""),[Ae,te]=y.useState(!1),pe=y.useMemo(()=>p.mode==="modal_http"&&p.endpoint.trim()?Dn(p.endpoint):j?Dn(j):"",[p.mode,p.endpoint,j]);y.useEffect(()=>{w&&ee(!0)},[w]);const qe=y.useCallback(async(N=!1)=>{if(!pe){se([]),_("");return}Ve(!0),_("");try{const G=await nh(pe,m);se(G.outputs),ie(G.volume),Y(G.syncedAt),N||q("ok",`โหลด Modal Cloud Vault สำเร็จ (${G.outputs.length} คลิป)`)}catch(G){const we=G instanceof Error?G.message:String(G);_(we),N||q("err",`โหลด Modal Cloud Vault ไม่สำเร็จ: ${we}`)}finally{Ve(!1)}},[pe,m,q]);y.useEffect(()=>{pe&&qe(!0)},[pe,qe]);const Ie=y.useCallback(async N=>{if(pe){ye(N);try{await C1(pe,m,N),se(G=>G.filter(we=>we.filename!==N)),(oe==null?void 0:oe.filename)===N&&J(null),q("ok",`ลบคลิป "${N}" ออกจาก Modal Cloud Vault แล้ว`)}catch(G){const we=G instanceof Error?G.message:String(G);q("err",`ลบคลิปไม่สำเร็จ: ${we}`)}finally{ye(null)}}},[pe,m,oe,q]),xt=y.useCallback(async(N=!1)=>{if(!x.trim()){nt([]),E("");return}Ge(!0),E("");try{const G=await _1(x,bu);nt(G.outputs),ve(new Date().toISOString()),N||q("ok",`โหลดคลัง AniDirector_Outputs สำเร็จ (${G.outputs.length} คลิป)`)}catch(G){const we=G instanceof Error?G.message:String(G);E(we),N||q("err",`โหลดคลัง Drive ไม่สำเร็จ: ${we}`)}finally{Ge(!1)}},[x,q]);y.useEffect(()=>{x.trim()&&tt&&xt(!0)},[x,tt,xt]);const Qe=y.useMemo(()=>u.shots.map((N,G)=>{var we;return{id:N.id,name:`Shot ${G+1}: ${N.camera.slice(0,28)}`,url:((we=c[N.id])==null?void 0:we.videoUrl)||""}}).filter(N=>!!N.url),[u.shots,c]),St=y.useMemo(()=>[...Qe,...W],[Qe,W]),Vt=y.useMemo(()=>({...v,mode:R.endingMode,enabled:R.endingMode==="dedicated_end_card",overlay_duration_sec:R.overlayDurationSec,duration_sec:R.endCardDurationSec}),[v,R.endingMode,R.overlayDurationSec,R.endCardDurationSec]),pa=y.useMemo(()=>(xe==null?void 0:xe.ffmpegCmd)||k1(R,St.length||1,Vt),[xe==null?void 0:xe.ffmpegCmd,R,St.length,Vt]);function Rl(N){const G=cu.find(we=>we.id===N);G&&(I({...G.config}),q("ok",`ใช้พรีเซ็ต ${G.label} แล้ว`))}function At(N){I(G=>({...G,[N]:!G[N]}))}async function Tt(){try{await navigator.clipboard.writeText(pa),q("ok","คัดลอกคำสั่ง FFmpeg (Pro Director's Cut) แล้ว")}catch{q("err","คัดลอกคำสั่ง FFmpeg ไม่สำเร็จ")}}async function Ol(){if(!pe){q("err","กรุณาตั้งค่า Modal Endpoint URL ในแท็บ 2 ก่อน");return}if(St.length===0){q("err","ยังไม่มีคลิป .mp4 จริง — แนบคลิปจากเครื่องหรือเรนเดอร์ในแท็บ 2 ก่อน");return}ue(!0),Oe(""),Te("กำลังเตรียมไฟล์คลิปและเสียงจริง...");try{const N=[];for(let Ot=0;Ot<St.length;Ot++){const Nt=St[Ot];if(Te(`กำลังเข้ารหัสคลิป ${Ot+1}/${St.length}: ${Nt.name}`),/^https?:\/\//i.test(Nt.url))N.push({name:Nt.name,url:Nt.url});else{const $e=await du(Nt.url);N.push({name:Nt.name,data_url:$e})}}let G="";ae!=null&&ae.url&&(Te("กำลังแนบไฟล์เสียง BGM..."),G=await du(ae.url));let we="";if(R.endingMode==="dedicated_end_card"&&Vt.bg_image)if(/^https?:\/\//i.test(Vt.bg_image))we=Vt.bg_image;else try{we=await du(Vt.bg_image)}catch{we=""}const yt={episode_code:u.episodeCode,clips:N,bgm_audio:G||void 0,config:{preset:R.preset,j_l_cut:R.jLCut,j_l_cut_sec:R.jLCutSec,transition:R.transition,transition_sec:R.transitionSec,speed_ramp_freeze:R.speedRampFreeze,color_grade:R.colorGrade,highlight_roll_off:R.highlightRollOff,soft_bloom:R.softBloom,fine_film_grain:R.fineFilmGrain,anamorphic_vignette:R.anamorphicVignette,strategic_silence_drop:R.strategicSilenceDrop,strategic_silence_sec:R.strategicSilenceSec,enable_foley_sfx:R.enableFoleySfx,foley_engine:R.foleyEngine,per_shot_foley:R.perShotFoley,foley_prompt:R.foleyPrompt.trim()||void 0,enable_ace_bgm:R.enableAceBgm,bgm_prompt:R.bgmPrompt.trim()||void 0,ace_steps:32,dynamic_audio_curve:R.dynamicAudioCurve,auto_ducking:R.autoDucking,loudnorm_14_lufs:R.loudnorm14Lufs,cinematic_letterbox:R.cinematicLetterbox,ai_upscale_1080p:R.aiUpscale1080p,upscale_model:R.upscaleModel,resolution:R.aiUpscale1080p?"1080p":R.resolution},end_card:{...Vt,mode:R.endingMode,position:R.overlayPosition,enabled:R.endingMode==="dedicated_end_card",overlay_duration_sec:R.overlayDurationSec,text_color:R.endingMode==="poetic_overlay"?"#FFFFFF":Vt.text_color,bg_image:we||""}},kt=await D1(pe,m,yt,Ot=>Te(Ot));Me(kt),B(null),K("PRO CUT OK (/render-cut)",kt.raw),qe(!0),q("ok",kt.outputFilename?`เรนเดอร์ & บันทึกเข้า Modal Cloud Vault แล้ว (${kt.resolution} • ${kt.durationSec}s)`:`เรนเดอร์ Master .mp4 สำเร็จ (${kt.resolution} • ${kt.durationSec}s • ${kr(kt.sizeBytes)})`),R.autoSaveToDrive&&kt.videoUrl&&x.trim()&&(Te("กำลังอัปโหลดสำเนาขึ้น Google Drive (AniDirector_Outputs)..."),await bt(kt))}catch(N){const G=N instanceof Error?N.message:String(N);Oe(G),K("PRO CUT ERROR (/render-cut)",G),q("err",`รวมคลิปไม่สำเร็จ: ${G}`)}finally{ue(!1),Te("")}}async function bt(N){const G=N||xe;if(G!=null&&G.videoUrl){st(!0);try{const we=(u.episodeCode||"episode").replace(/[^a-zA-Z0-9_-]+/g,"_"),yt=new Date().toISOString().replace(/[:-]|T/g,"").slice(0,12),kt=`${we}_Master_${G.resolution||R.resolution}_${yt}.mp4`,Ot=await ah(x,{fileName:kt,videoUrl:G.videoUrl,episodeCode:u.episodeCode,resolution:G.resolution||(R.aiUpscale1080p?"1080x1920":R.resolution),durationSec:G.durationSec,outputsFolderId:bu});B({ok:!0,msg:`บันทึกขึ้น AniDirector_Outputs สำเร็จ: ${Ot.file.name}`,viewUrl:Ot.file.viewUrl}),K("DRIVE UPLOAD OK (Master)",Ot.raw),q("ok",`อัปโหลด Master 1080p ขึ้น Google Drive แล้ว: ${Ot.file.name}`),xt(!0)}catch(we){const yt=we instanceof Error?we.message:String(we);B({ok:!1,msg:yt}),K("DRIVE UPLOAD FAIL (Master)",yt),q("err",`อัปโหลด Google Drive ไม่สำเร็จ: ${yt}`)}finally{st(!1)}}}const U=({label:N,desc:G,checked:we,onToggle:yt})=>s.jsxs("button",{type:"button",role:"switch","aria-checked":we,onClick:yt,className:`nexus-btn-fx flex min-h-[46px] w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition ${we?"border-[#8AD8E8]/55 bg-[#8AD8E8]/12 text-[#DDF6FB]":"border-slate-800 bg-black/40 text-slate-300"}`,children:[s.jsxs("div",{className:"min-w-0 flex-1",children:[s.jsx("div",{className:"whitespace-normal break-words text-[11.5px] font-bold leading-snug",children:N}),s.jsx("div",{className:"whitespace-normal break-words text-[9.5px] leading-snug text-slate-400",children:G})]}),s.jsx("span",{className:`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition ${we?"bg-[#8AD8E8]":"bg-slate-700"}`,children:s.jsx("span",{className:`inline-block h-3.5 w-3.5 rounded-full bg-[#03060C] shadow transition-transform ${we?"translate-x-[18px]":"translate-x-[3px]"}`})})]});return s.jsxs("section",{ref:i,className:"nexus-card relative overflow-hidden p-4",children:[s.jsx(za,{}),s.jsxs("div",{className:"relative z-10 space-y-4",children:[s.jsxs("div",{className:"flex flex-wrap items-start justify-between gap-2",children:[s.jsxs("div",{children:[s.jsxs("h3",{className:"flex items-center gap-1.5 text-base font-bold text-slate-50",children:[s.jsx(s0,{className:"h-4 w-4 shrink-0 text-[#E4C08E]"}),s.jsx("span",{children:"4. Pro Director's Cut"})]}),s.jsx("p",{className:"text-[11px] text-slate-400",children:"ตัดต่อและรวมคลิปมืออาชีพ • เกรดสี มิกซ์เสียง -14 LUFS & ต่อ End Card บน Modal (/render-cut)"})]}),s.jsxs("span",{className:"inline-flex items-center gap-1 rounded-full border border-[#E4C08E]/40 bg-[#E4C08E]/10 px-2.5 py-0.5 font-mono text-[9.5px] font-bold text-[#F4D7AD]",children:[St.length," คลิปพร้อมตัดต่อ"]})]}),s.jsxs("div",{className:"space-y-1.5",children:[s.jsx("div",{className:"text-[11px] font-bold text-[#8AD8E8]",children:"เลือกพรีเซ็ตระดับมืออาชีพ"}),s.jsx("div",{className:"grid grid-cols-2 gap-2",children:cu.map(N=>{const G=R.preset===N.id;return s.jsxs("button",{type:"button",onClick:()=>Rl(N.id),className:`nexus-btn-fx flex min-h-[54px] flex-col items-start justify-center rounded-xl border px-3 py-2 text-left transition ${G?"border-[#E4C08E] bg-[#E4C08E]/18 text-[#F4D7AD] shadow-[0_0_20px_-8px_rgba(228,192,142,0.7)]":"border-slate-700/80 bg-black/45 text-slate-200 hover:border-slate-500"}`,children:[s.jsxs("span",{className:"flex items-center gap-1 text-[11.5px] font-bold leading-tight",children:[s.jsx(Za,{className:"h-3 w-3 shrink-0"}),s.jsx("span",{children:N.label})]}),s.jsx("span",{className:"mt-0.5 whitespace-normal text-[9.5px] leading-snug text-slate-400",children:N.subtitle})]},N.id)})})]}),s.jsxs("div",{className:"space-y-2 rounded-xl border border-slate-800/90 bg-[#040914]/75 p-3",children:[s.jsx("div",{className:"text-xs font-bold text-[#DDF6FB]",children:"จังหวะและทรานซิชัน"}),s.jsx(U,{label:"J-Cut / L-Cut (เหลื่อมเสียงข้ามช็อต)",desc:"ให้เสียงช็อตถัดไปเข้าก่อนภาพ หรือเสียงช็อตเดิมคลอต่อ",checked:R.jLCut,onToggle:()=>At("jLCut")}),R.jLCut&&s.jsxs("div",{className:"flex items-center gap-2 px-1",children:[s.jsx("span",{className:"shrink-0 text-[10px] text-slate-400",children:"เหลื่อมเสียง"}),s.jsx("input",{type:"range",min:.5,max:1.5,step:.1,value:R.jLCutSec,onChange:N=>I(G=>({...G,jLCutSec:Number(N.target.value)})),className:"flex-1 accent-[#8AD8E8]","aria-label":"ระยะเวลาเหลื่อมเสียง J-Cut L-Cut"}),s.jsxs("span",{className:"w-10 shrink-0 text-right font-mono text-[11px] font-bold text-[#8AD8E8]",children:[R.jLCutSec.toFixed(1),"s"]})]}),s.jsxs("div",{className:"space-y-1",children:[s.jsx("div",{className:"text-[10px] font-semibold text-slate-400",children:"ทรานซิชันระหว่างช็อต"}),s.jsx("div",{className:"flex flex-wrap gap-1.5",children:Su.map(N=>s.jsx("button",{type:"button",onClick:()=>I(G=>({...G,transition:N.id})),className:`nexus-btn-fx min-h-[34px] rounded-lg border px-2.5 text-[10.5px] font-bold transition ${R.transition===N.id?"border-[#8AD8E8] bg-[#8AD8E8]/20 text-[#DDF6FB]":"border-slate-700 bg-black/40 text-slate-300"}`,children:N.label},N.id))})]}),s.jsx(U,{label:"Speed Ramp / Impact Freeze Frame",desc:"เร่งจังหวะและค้างเฟรมกระแทกอารมณ์ 0.35s ช่วงพีคท้าย",checked:R.speedRampFreeze,onToggle:()=>At("speedRampFreeze")})]}),s.jsxs("div",{className:"space-y-2 rounded-xl border border-slate-800/90 bg-[#040914]/75 p-3",children:[s.jsx("div",{className:"text-xs font-bold text-[#F4D7AD]",children:"เกรดสีและฟิล์มฟินิชชิ่ง"}),s.jsx("div",{className:"grid grid-cols-2 gap-1.5",children:Nu.map(N=>{const G=R.colorGrade===N.id;return s.jsxs("button",{type:"button",onClick:()=>I(we=>({...we,colorGrade:N.id})),className:`nexus-btn-fx flex items-center gap-2 rounded-xl border p-2 text-left transition ${G?"border-[#E4C08E] bg-[#E4C08E]/15 text-[#F4D7AD]":"border-slate-800 bg-black/45 text-slate-300"}`,children:[s.jsx("span",{className:"h-7 w-7 shrink-0 rounded-lg border border-white/20",style:{background:N.swatch}}),s.jsxs("div",{className:"min-w-0 flex-1",children:[s.jsx("div",{className:"whitespace-normal text-[10.5px] font-bold leading-tight",children:N.label}),s.jsx("div",{className:"whitespace-normal text-[9px] leading-tight text-slate-400",children:N.desc})]})]},N.id)})}),s.jsxs("div",{className:"grid grid-cols-1 gap-1.5 sm:grid-cols-2",children:[s.jsx(U,{label:"Highlight Roll-Off & Cross-Shot Color Lock",desc:"คุมแสงไฮไลต์ทองไม่ให้เบิร์นหน้าตัวละคร + ล็อกโทน BT.709 ข้ามทุกช็อต",checked:R.highlightRollOff,onToggle:()=>At("highlightRollOff")}),s.jsx(U,{label:"Selective Highlight Bloom",desc:"ฟุ้งแสงนุ่มเฉพาะจุดสว่างจัด (opacity 0.07)",checked:R.softBloom,onToggle:()=>At("softBloom")}),s.jsx(U,{label:"Fine Film Grain",desc:"เกรนฟิล์มละเอียดธรรมชาติ",checked:R.fineFilmGrain,onToggle:()=>At("fineFilmGrain")}),s.jsx(U,{label:"Anamorphic Vignette",desc:"ขอบมืดนุ่มดึงสายตาเข้ากลาง",checked:R.anamorphicVignette,onToggle:()=>At("anamorphicVignette")})]})]}),s.jsxs("div",{className:"space-y-2 rounded-xl border border-slate-800/90 bg-[#040914]/75 p-3",children:[s.jsx("div",{className:"text-xs font-bold text-emerald-200",children:"มิกซ์เสียงระดับโรงภาพยนตร์ (16–25 dB DR)"}),s.jsx(U,{label:"Per-Shot Synced Foley (เสียง SFX แยกช็อต)",desc:"สร้างเสียงฝน/ลม/แรงปะทะตรงภาพแยกทีละช็อต มิกซ์เด่น -6 dB เทียบ BGM",checked:R.enableFoleySfx,onToggle:()=>At("enableFoleySfx")}),R.enableFoleySfx&&s.jsxs("div",{className:"space-y-1.5",children:[s.jsx("div",{className:"grid grid-cols-2 gap-1.5",children:[{id:"mmaudio_v2",label:"MMAudio V2 (ค่าเริ่มต้น)",desc:"large_44k_v2 • คมชัดตรงจังหวะ"},{id:"hunyuan_foley_xl",label:"HunyuanVideo-Foley-XL",desc:"ตัวเลือกสำรอง 48kHz"}].map(N=>s.jsxs("button",{type:"button",onClick:()=>I(G=>({...G,foleyEngine:N.id})),className:`min-h-[38px] rounded-lg border px-2 py-1 text-left transition ${R.foleyEngine===N.id?"border-emerald-400 bg-emerald-500/15 text-emerald-100":"border-slate-700 bg-black/40 text-slate-300"}`,children:[s.jsx("div",{className:"text-[10px] font-bold leading-tight",children:N.label}),s.jsx("div",{className:"text-[8.5px] opacity-80",children:N.desc})]},N.id))}),s.jsx(U,{label:"แยกสร้าง Foley ทีละช็อต (Per-Shot Sync)",desc:"แนะนำ • เสียงฝนช็อต 1 ไม่ปนกับเสียงปะทะช็อต 3",checked:R.perShotFoley,onToggle:()=>At("perShotFoley")}),s.jsx("input",{type:"text",value:R.foleyPrompt,onChange:N=>I(G=>({...G,foleyPrompt:N.target.value})),placeholder:"คำอธิบายเสียง Foley (เว้นว่างให้ระบบสร้างจากช็อตอัตโนมัติ)",className:"atelier-input text-[11px]"})]}),s.jsx(U,{label:"ACE-Step 1.5 Base (32 Steps • Piano → Strings → Piano)",desc:"สกอร์อนิเมะญี่ปุ่นแท้ (แบน accordion / folk violin / polka / chiptune)",checked:R.enableAceBgm,onToggle:()=>At("enableAceBgm")}),R.enableAceBgm&&s.jsx("input",{type:"text",value:R.bgmPrompt,onChange:N=>I(G=>({...G,bgmPrompt:N.target.value})),placeholder:"สไตล์ดนตรี BGM (เว้นว่างใช้ค่ามาตรฐาน Japanese anime piano → strings → piano)",className:"atelier-input text-[11px]"}),s.jsx(U,{label:"3-Stage Dynamic Audio Envelope (16–25 dB)",desc:"อินโทรแผ่ว (-26 dBFS) → ไคลแมกซ์พุ่ง (-12 dBFS) → เอาต์โทรเปียโนอุ่น (-22 dBFS)",checked:R.dynamicAudioCurve,onToggle:()=>At("dynamicAudioCurve")}),s.jsx(U,{label:"Strategic Silence Drop",desc:"ปิดเป็นค่าเริ่มต้น • เปิดเฉพาะฉากไคลแมกซ์เท่านั้น (กันช่วงเงียบกลางคลิป)",checked:R.strategicSilenceDrop,onToggle:()=>At("strategicSilenceDrop")}),R.strategicSilenceDrop&&s.jsxs("div",{className:"flex items-center gap-1.5 px-1",children:[s.jsx("span",{className:"text-[10px] text-slate-400",children:"ความยาวเงียบ:"}),[1,1.5,2].map(N=>s.jsxs("button",{type:"button",onClick:()=>I(G=>({...G,strategicSilenceSec:N})),className:`min-h-[30px] rounded-lg border px-2.5 font-mono text-[10px] font-bold ${Math.abs(R.strategicSilenceSec-N)<.05?"border-emerald-400 bg-emerald-500/20 text-emerald-100":"border-slate-700 bg-black/40 text-slate-300"}`,children:[N.toFixed(1),"s"]},N))]}),s.jsx(U,{label:"Auto-Ducking (ลดเพลงอัตโนมัติ)",desc:"กดเสียง BGM ลงนุ่มนวลเมื่อมี SFX หรือเสียงพูดเด่น",checked:R.autoDucking,onToggle:()=>At("autoDucking")}),s.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[s.jsxs("label",{className:"nexus-btn-fx inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-black/45 px-2.5 text-[10.5px] font-semibold text-slate-200",children:[s.jsx(wb,{className:"h-3.5 w-3.5 text-[#8AD8E8]"}),s.jsx("span",{className:"whitespace-normal break-all",children:ae?`BGM: ${ae.name}`:"แนบเพลง BGM เสริม (.mp3/.wav)"}),s.jsx("input",{type:"file",accept:"audio/*",className:"hidden",onChange:N=>{var we;const G=(we=N.target.files)==null?void 0:we[0];G&&(fe({name:G.name,url:URL.createObjectURL(G)}),q("ok",`แนบไฟล์เพลง "${G.name}" แล้ว`))}})]}),ae&&s.jsx("button",{type:"button",onClick:()=>fe(null),className:"rounded-lg border border-rose-500/40 bg-rose-500/10 p-1.5 text-rose-200","aria-label":"ลบไฟล์ BGM",children:s.jsx(os,{className:"h-3.5 w-3.5"})})]}),s.jsx(U,{label:"2-Pass Linear -14 LUFS (-1.0 dBTP) + Fade ท้าย 1.2s",desc:"ปรับความดังแบบเชิงเส้นไม่บีบ Dynamic Range (คงความต่างเสียง 16–25 dB)",checked:R.loudnorm14Lufs,onToggle:()=>At("loudnorm14Lufs")})]}),s.jsxs("div",{className:"space-y-2 rounded-xl border border-slate-800/90 bg-[#040914]/75 p-3",children:[s.jsx("div",{className:"text-xs font-bold text-slate-100",children:"รวมคลิป, อัพสเกล 1080p & ปิดจบ"}),s.jsx(U,{label:"AI Upscale 1080×1920 อัตโนมัติ (GPU Real-ESRGAN)",desc:"ค่าเริ่มต้น • Full HD 1080×1920 เต็มจอแบบ cover-crop (0px ขอบดำ) @ 24fps",checked:R.aiUpscale1080p,onToggle:()=>I(N=>({...N,aiUpscale1080p:!N.aiUpscale1080p,resolution:N.aiUpscale1080p?N.resolution:"1080p"}))}),R.aiUpscale1080p&&s.jsx("div",{className:"grid grid-cols-2 gap-1.5",children:[{id:"realesr-animevideov3",label:"realesr-animevideov3",desc:"2D Anime"},{id:"realesr-general-x4v3",label:"realesr-general-x4v3",desc:"Realistic / Drama"}].map(N=>s.jsxs("button",{type:"button",onClick:()=>I(G=>({...G,upscaleModel:N.id})),className:`min-h-[38px] rounded-lg border px-2 py-1 text-left transition ${R.upscaleModel===N.id?"border-emerald-400 bg-emerald-500/15 text-emerald-100":"border-slate-700 bg-black/40 text-slate-300"}`,children:[s.jsx("div",{className:"font-mono text-[9.5px] font-bold leading-tight",children:N.label}),s.jsx("div",{className:"text-[8.5px] opacity-80",children:N.desc})]},N.id))}),s.jsx(U,{label:"บันทึกขึ้น Google Drive อัตโนมัติ (AniDirector_Outputs)",desc:"อัปโหลด Master 1080p เข้าโฟลเดอร์ Drive ทันทีหลังเรนเดอร์เสร็จ (ต้องตั้งค่า Apps Script URL)",checked:R.autoSaveToDrive,onToggle:()=>At("autoSaveToDrive")}),s.jsx(U,{label:"ขอบดำหนังโรง (Cinematic Letterbox 8.5%)",desc:"ปิดเป็นค่าเริ่มต้นเพื่อเต็มจอ 9:16 ไม่มีขอบดำ (0px Black Bars)",checked:R.cinematicLetterbox,onToggle:()=>At("cinematicLetterbox")}),s.jsxs("div",{className:"space-y-1.5 rounded-xl border border-[#E4C08E]/25 bg-black/45 p-2.5",children:[s.jsx("div",{className:"text-[11px] font-bold text-[#F4D7AD]",children:"โหมดปิดท้ายคลิป (Ending Mode)"}),s.jsx("div",{className:"space-y-1.5",children:[{id:"poetic_overlay",label:"บทประพันธ์ท้ายคลิป (Overlay)",desc:"ค่าเริ่มต้น • ตัวอักษรขาวมีขอบดำเงาชัด เฟดขึ้นทีละบรรทัดในพื้นที่ว่างช่วง 3.0s สุดท้าย"},{id:"dedicated_end_card",label:"แปะ End Card 9:16 แยกต่างหาก (ตอนพิเศษ)",desc:"ปิดเป็นค่าเริ่มต้น • ต่อการ์ดปิดท้ายพื้นหลังมืดแยก 3–8 วิ เหมาะกับตอนพิเศษ/เทศกาล"},{id:"none",label:"ไม่ใส่ข้อความปิดท้าย",desc:"จบด้วยภาพอนิเมะเต็มจอ 9:16 เพียวๆ"}].map(N=>{const G=R.endingMode===N.id;return s.jsxs("button",{type:"button",onClick:()=>I(we=>({...we,endingMode:N.id,includeEndCard:N.id==="dedicated_end_card"})),className:`flex w-full flex-col items-start rounded-lg border px-2.5 py-2 text-left transition ${G?"border-[#E4C08E] bg-[#E4C08E]/15 text-[#F4D7AD]":"border-slate-800 bg-black/35 text-slate-300"}`,children:[s.jsx("span",{className:"text-[11px] font-bold leading-snug",children:N.label}),s.jsx("span",{className:"text-[9.5px] leading-snug opacity-80",children:N.desc})]},N.id)})}),R.endingMode==="poetic_overlay"&&s.jsxs("div",{className:"space-y-1.5 pt-0.5",children:[s.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[s.jsx("span",{className:"text-[10px] text-slate-400",children:"ตำแหน่งพื้นที่ว่าง:"}),[{id:"auto",label:"Auto (หลบตัวละคร)"},{id:"upper_third",label:"Upper Third"},{id:"lower_safe",label:"Lower Above Safe"}].map(N=>s.jsx("button",{type:"button",onClick:()=>I(G=>({...G,overlayPosition:N.id})),className:`min-h-[28px] rounded-lg border px-2 text-[9.5px] font-bold ${R.overlayPosition===N.id?"border-white/70 bg-white/15 text-white":"border-slate-700 bg-black/40 text-slate-300"}`,children:N.label},N.id))]}),s.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[s.jsx("span",{className:"text-[10px] text-slate-400",children:"ช่วงแสดง Overlay ท้ายคลิป:"}),[2.5,2.8,3].map(N=>s.jsxs("button",{type:"button",onClick:()=>I(G=>({...G,overlayDurationSec:N})),className:`min-h-[30px] rounded-lg border px-2.5 font-mono text-[10px] font-bold ${Math.abs(R.overlayDurationSec-N)<.05?"border-[#E4C08E] bg-[#E4C08E]/20 text-[#F4D7AD]":"border-slate-700 bg-black/40 text-slate-300"}`,children:[N.toFixed(1),"s"]},N))]})]}),R.endingMode==="dedicated_end_card"&&s.jsxs("div",{className:"flex flex-wrap items-center gap-1.5 pt-0.5",children:[s.jsx("span",{className:"text-[10px] text-slate-400",children:"ความยาวการ์ดปิดท้ายแยก:"}),[3,4,5,8].map(N=>s.jsxs("button",{type:"button",onClick:()=>I(G=>({...G,endCardDurationSec:N})),className:`min-h-[30px] rounded-lg border px-2.5 font-mono text-[10px] font-bold ${R.endCardDurationSec===N?"border-[#E4C08E] bg-[#E4C08E]/20 text-[#F4D7AD]":"border-slate-700 bg-black/40 text-slate-300"}`,children:[N,"s"]},N))]})]}),s.jsx("div",{className:"grid grid-cols-2 gap-1.5 pt-1",children:["720p","1080p"].map(N=>s.jsx("button",{type:"button",onClick:()=>I(G=>({...G,resolution:N})),className:`min-h-[36px] rounded-lg border px-2 text-[10.5px] font-bold ${(R.aiUpscale1080p?"1080p":R.resolution)===N?"border-[#8AD8E8] bg-[#8AD8E8]/18 text-[#DDF6FB]":"border-slate-700 bg-black/40 text-slate-300"}`,children:N==="720p"?"720p (เร็วบนมือถือ)":"1080p (Full HD คมชัด)"},N))}),s.jsxs("div",{className:"space-y-1.5 pt-1",children:[s.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[s.jsxs("span",{className:"text-[10.5px] font-semibold text-slate-300",children:["ลำดับคลิปที่จะรวม (",St.length," ไฟล์)"]}),s.jsxs("label",{className:"nexus-btn-fx inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-emerald-400/40 bg-emerald-500/10 px-2.5 text-[10.5px] font-bold text-emerald-200",children:[s.jsx(Cu,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:"เพิ่ม .mp4 จากเครื่อง"}),s.jsx("input",{type:"file",accept:"video/mp4,video/webm,video/quicktime",multiple:!0,className:"hidden",onChange:N=>{const G=Array.from(N.target.files||[]);if(!G.length)return;const we=G.map((yt,kt)=>({id:`extra_${Date.now()}_${kt}`,name:yt.name,url:URL.createObjectURL(yt)}));X(yt=>[...yt,...we]),q("ok",`เพิ่ม ${we.length} คลิปเข้าคิวตัดต่อแล้ว`)}})]})]}),St.length===0?s.jsxs("div",{className:"flex items-center gap-2 rounded-lg border border-dashed border-slate-700 bg-black/35 px-3 py-2 text-[10px] text-slate-400",children:[s.jsx(vo,{className:"h-4 w-4 shrink-0 text-slate-500"}),s.jsx("span",{children:"ยังไม่มีคลิป .mp4 — กด “เพิ่ม .mp4 จากเครื่อง” หรือเรนเดอร์ในแท็บ 2 ก่อน"})]}):s.jsx("div",{className:"space-y-1",children:St.map((N,G)=>{const we=W.some(yt=>yt.id===N.id);return s.jsxs("div",{className:"flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-black/45 px-2.5 py-1.5 text-[10.5px]",children:[s.jsxs("span",{className:"min-w-0 flex-1 whitespace-normal break-words text-slate-200",children:[s.jsxs("span",{className:"mr-1.5 font-mono font-bold text-[#8AD8E8]",children:[G+1,"."]}),N.name]}),we&&s.jsx("button",{type:"button",onClick:()=>X(yt=>yt.filter(kt=>kt.id!==N.id)),className:"shrink-0 rounded p-1 text-rose-300","aria-label":`ลบคลิป ${N.name}`,children:s.jsx(os,{className:"h-3.5 w-3.5"})})]},N.id)})})]})]}),s.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#8AD8E8]/20 bg-[#050C18]/90 px-3 py-2 text-[10px]",children:[s.jsxs("div",{className:"min-w-0 flex-1",children:[s.jsx("div",{className:"font-semibold text-[#8AD8E8]",children:"Modal Endpoint (/render-cut)"}),s.jsx("div",{className:"break-all font-mono text-[9.5px] text-slate-300",children:pe?`${pe}/render-cut`:"ยังไม่ได้ตั้งค่า Modal Endpoint URL"})]}),!p.endpoint.trim()&&j?s.jsx("button",{type:"button",onClick:()=>g(j),className:"shrink-0 rounded-lg border border-[#E4C08E]/40 bg-[#E4C08E]/15 px-2.5 py-1 font-bold text-[#F4D7AD]",children:"ใช้ค่าเริ่มต้น"}):s.jsx("button",{type:"button",onClick:A,className:"shrink-0 rounded-lg border border-slate-700 bg-black/40 px-2.5 py-1 font-semibold text-slate-300",children:"ตั้งค่าในแท็บ 2"})]}),s.jsx("div",{className:"space-y-2",children:s.jsxs("button",{type:"button",disabled:le,onClick:()=>Ol(),className:"btn-magic-gold nexus-btn-fx flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl px-4 text-sm disabled:opacity-55",children:[le?s.jsx(Lt,{className:"h-4 w-4 animate-spin"}):s.jsx(s0,{className:"h-4 w-4"}),s.jsx("span",{children:le?Re||"กำลังตัดต่อและเรนเดอร์ Master .mp4...":"รวมคลิปและเรนเดอร์ Master 1080p .mp4"})]})}),Fe&&s.jsxs("div",{className:"rounded-xl border border-rose-400/45 bg-rose-500/10 p-3 text-[11px] text-rose-100",children:[s.jsx("div",{className:"font-bold",children:"เกิดข้อผิดพลาดในการรวมคลิป"}),s.jsx("p",{className:"mt-1 whitespace-pre-wrap break-words font-mono text-[10px]",children:Fe})]}),(xe==null?void 0:xe.videoUrl)&&s.jsxs("div",{className:"space-y-2.5 rounded-2xl border border-emerald-400/40 bg-emerald-950/20 p-3",children:[s.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[s.jsxs("span",{className:"inline-flex items-center gap-1.5 text-xs font-bold text-emerald-200",children:[s.jsx(ul,{className:"h-4 w-4"}),s.jsx("span",{children:"Master .mp4 พร้อมเล่น & ดาวน์โหลด!"})]}),s.jsxs("span",{className:"font-mono text-[10px] text-emerald-100/90",children:[xe.resolution," • ",xe.durationSec,"s • ",kr(xe.sizeBytes)]})]}),xe.outputFilename&&s.jsxs("div",{className:"rounded-lg border border-[#8AD8E8]/35 bg-[#081322]/90 px-2.5 py-1.5 text-[10px] text-[#DDF6FB]",children:[s.jsx("span",{className:"font-bold text-[#8AD8E8]",children:"บันทึกอัตโนมัติลง Modal Cloud Vault แล้ว:"})," ",s.jsx("span",{className:"break-all font-mono",children:xe.outputFilename})]}),s.jsx("div",{className:"mx-auto aspect-[9/16] w-full max-w-[240px] overflow-hidden rounded-xl border border-emerald-400/35 bg-black shadow-2xl",children:s.jsx("video",{ref:Z,src:xe.streamUrl||xe.videoUrl,controls:!0,playsInline:!0,preload:"metadata",crossOrigin:"anonymous",className:"h-full w-full object-cover"},xe.streamUrl||xe.videoUrl)}),s.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-1.5",children:[s.jsxs("button",{type:"button",onClick:()=>J({filename:xe.outputFilename||`${u.episodeCode}_Master.mp4`,episodeCode:u.episodeCode,preset:R.preset,resolution:xe.resolution,fps:24,durationSec:xe.durationSec,sizeBytes:xe.sizeBytes,createdAt:new Date().toISOString(),upscaleEngine:xe.appliedUpscaler,appliedFx:xe.appliedFx,streamUrl:xe.streamUrl||xe.videoUrl,downloadUrl:xe.downloadUrl||xe.videoUrl}),className:"inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#8AD8E8]/40 bg-[#8AD8E8]/12 px-2.5 text-[10.5px] font-bold text-[#DDF6FB]",children:[s.jsx(vb,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:"เล่นดูเต็มจอ"})]}),R.includeEndCard&&xe.durationSec>R.endCardDurationSec+.5&&s.jsxs("button",{type:"button",onClick:()=>{const N=Z.current;if(!N)return;const G=Math.max(0,xe.durationSec-R.endCardDurationSec+.4);N.currentTime=G,N.play().catch(()=>{})},className:"inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#E4C08E]/40 bg-[#E4C08E]/12 px-2.5 text-[10.5px] font-bold text-[#F4D7AD]",children:[s.jsx(n0,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:"ข้ามไปดู End Card"})]})]}),xe.appliedFx.length>0&&s.jsx("div",{className:"flex flex-wrap gap-1",children:xe.appliedFx.map(N=>s.jsx("span",{className:"rounded border border-emerald-400/25 bg-black/45 px-1.5 py-0.5 font-mono text-[9px] text-emerald-100",children:N},N))}),s.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[s.jsxs("a",{href:xe.downloadUrl||xe.videoUrl,download:xe.outputFilename||`${(u.episodeCode||"episode").replace(/[^a-zA-Z0-9_-]+/g,"_")}_Master.mp4`,className:"btn-nexus-ice flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl px-2 text-xs",children:[s.jsx(Dl,{className:"h-4 w-4 shrink-0"}),s.jsx("span",{children:"ดาวน์โหลด .mp4"})]}),s.jsxs("button",{type:"button",onClick:()=>{if(!x.trim()){ht(!0),q("ok","เปิดกล่องตัวเลือกเสริม Google Drive ด้านล่างแล้วครับ");return}bt(xe)},disabled:ft,className:"flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-600/80 bg-black/40 px-2 text-[11px] font-semibold text-slate-200 disabled:opacity-50",children:[ft?s.jsx(Lt,{className:"h-4 w-4 shrink-0 animate-spin"}):s.jsx(O0,{className:"h-4 w-4 shrink-0 text-[#E4C08E]"}),s.jsx("span",{children:ft?"กำลังอัปโหลด...":"สำเนาลง Drive"})]})]}),T&&s.jsxs("div",{className:`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2 text-[10.5px] ${T.ok?"border-emerald-400/40 bg-emerald-500/12 text-emerald-100":"border-amber-400/40 bg-amber-500/10 text-amber-100"}`,children:[s.jsx("span",{className:"min-w-0 flex-1 break-words",children:T.msg}),T.viewUrl&&s.jsx("a",{href:T.viewUrl,target:"_blank",rel:"noreferrer",className:"shrink-0 font-bold text-emerald-300 underline",children:"เปิดดูใน Drive"})]})]}),s.jsxs("div",{className:"space-y-2.5 rounded-2xl border border-[#8AD8E8]/40 bg-[#040C1B]/92 p-3.5 shadow-[0_0_24px_-12px_rgba(138,216,232,0.45)]",children:[s.jsxs("div",{className:"flex flex-wrap items-start justify-between gap-2",children:[s.jsxs("div",{children:[s.jsxs("h4",{className:"flex items-center gap-1.5 text-xs font-bold text-[#DDF6FB]",children:[s.jsx(M0,{className:"h-4 w-4 shrink-0 text-[#8AD8E8]"}),s.jsx("span",{children:"คลังคลิปบนคลาวด์ (Modal Cloud Output Vault)"})]}),s.jsxs("p",{className:"mt-0.5 text-[10px] text-slate-400",children:["Volume: ",s.jsx("span",{className:"font-mono text-[#8AD8E8]",children:je})," • บันทึกอัตโนมัติทุกครั้งที่เรนเดอร์ Master 1080p ไม่ต้องกรอก Apps Script URL"]})]}),s.jsxs("button",{type:"button",disabled:Ue||!pe,onClick:()=>void qe(!1),className:"flex min-h-[34px] shrink-0 items-center gap-1 rounded-xl border border-[#8AD8E8]/40 bg-[#8AD8E8]/12 px-2.5 text-[10.5px] font-bold text-[#DDF6FB] disabled:opacity-45",children:[Ue?s.jsx(Lt,{className:"h-3.5 w-3.5 animate-spin"}):s.jsx(Ja,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:"รีเฟรช"})]})]}),pe?De?s.jsxs("div",{className:"rounded-xl border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-[10.5px] text-rose-100",children:["สถานะจริง: ",De]}):ce.length===0?s.jsx("div",{className:"rounded-xl border border-slate-800 bg-black/35 px-3 py-3 text-center text-[10.5px] text-slate-400",children:Ue?"กำลังโหลดรายการคลิปจาก Modal Cloud Output Vault...":'ยังไม่มีคลิปในคลัง — กด "รวมคลิปและเรนเดอร์ Master 1080p .mp4" ด้านบนเพื่อบันทึกลงคลังอัตโนมัติครับ'}):s.jsxs("div",{className:"space-y-2",children:[z&&s.jsxs("div",{className:"text-[9.5px] text-emerald-300/90",children:["ซิงก์อัตโนมัติล่าสุด: ",mo(z)," • พบ ",ce.length," คลิป (รองรับ HTTP Range Seek)"]}),ce.map(N=>s.jsxs("div",{className:"space-y-2 rounded-xl border border-slate-700/80 bg-black/55 p-3",children:[s.jsxs("div",{className:"min-w-0",children:[s.jsx("div",{className:"whitespace-normal break-all text-[11px] font-bold text-slate-100",children:N.filename}),s.jsxs("div",{className:"mt-1 flex flex-wrap items-center gap-1.5 font-mono text-[9.5px] text-slate-400",children:[N.episodeCode&&s.jsx("span",{className:"rounded border border-[#E4C08E]/35 bg-[#E4C08E]/10 px-1.5 py-0.5 font-bold text-[#F4D7AD]",children:N.episodeCode}),N.preset&&s.jsx("span",{className:"rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 text-slate-300",children:N.preset}),s.jsx("span",{className:"text-[#8AD8E8]",children:N.resolution||"1080x1920"}),s.jsxs("span",{children:["• ",N.durationSec?`${N.durationSec}s`:"-"]}),s.jsxs("span",{children:["• ",kr(N.sizeBytes)]}),s.jsxs("span",{children:["• ",mo(N.createdAt)]})]})]}),s.jsxs("div",{className:"grid grid-cols-[1fr_1.15fr_auto] gap-1.5",children:[s.jsxs("button",{type:"button",onClick:()=>J(N),className:"flex min-h-[36px] items-center justify-center gap-1 whitespace-nowrap rounded-lg border border-[#8AD8E8]/45 bg-[#8AD8E8]/14 px-2 text-[10px] font-bold text-[#DDF6FB]",children:[s.jsx(ku,{className:"h-3.5 w-3.5 shrink-0"}),s.jsx("span",{children:"เล่นดูเต็มจอ"})]}),s.jsxs("a",{href:N.downloadUrl,download:N.filename,className:"flex min-h-[36px] items-center justify-center gap-1 whitespace-nowrap rounded-lg border border-emerald-400/45 bg-emerald-500/14 px-2 text-[10px] font-bold text-emerald-100",children:[s.jsx(Dl,{className:"h-3.5 w-3.5 shrink-0"}),s.jsx("span",{children:"ดาวน์โหลด .mp4"})]}),s.jsxs("button",{type:"button",disabled:ne===N.filename,onClick:()=>void Ie(N.filename),className:"flex min-h-[36px] items-center justify-center gap-1 whitespace-nowrap rounded-lg border border-rose-400/40 bg-rose-500/10 px-2.5 text-[10px] font-bold text-rose-200 disabled:opacity-45",children:[ne===N.filename?s.jsx(Lt,{className:"h-3.5 w-3.5 shrink-0 animate-spin"}):s.jsx(os,{className:"h-3.5 w-3.5 shrink-0"}),s.jsx("span",{children:"ลบ"})]})]})]},N.filename))]}):s.jsx("div",{className:"rounded-xl border border-slate-700/70 bg-black/40 px-3 py-2 text-[10.5px] text-slate-300",children:"กรุณาตั้งค่า Modal Endpoint URL ในแท็บ 2 เพื่อดึงรายการคลิปจาก Modal Cloud Output Vault"})]}),s.jsxs("div",{className:"rounded-2xl border border-slate-800 bg-[#040812]/85 p-3",children:[s.jsxs("button",{type:"button",onClick:()=>ht(N=>!N),className:"flex w-full items-center justify-between gap-2 text-left text-xs font-bold text-slate-300",children:[s.jsxs("span",{className:"flex items-center gap-1.5",children:[s.jsx(Dr,{className:"h-4 w-4 shrink-0 text-[#E4C08E]"}),s.jsx("span",{children:"ตัวเลือกเสริม: ซิงก์ Google Drive (Apps Script /exec)"})]}),tt?s.jsx(Xa,{className:"h-4 w-4 shrink-0"}):s.jsx(Ya,{className:"h-4 w-4 shrink-0"})]}),tt&&s.jsxs("div",{className:"mt-3 space-y-2.5 border-t border-slate-800 pt-3",children:[s.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[s.jsx("span",{className:"text-[10px] text-slate-400",children:"โฟลเดอร์ AniDirector_Outputs (pirapongart042@gmail.com)"}),s.jsxs("a",{href:Wb,target:"_blank",rel:"noreferrer",className:"inline-flex min-h-[30px] items-center gap-1 rounded-lg border border-[#E4C08E]/40 bg-[#E4C08E]/10 px-2.5 text-[10px] font-bold text-[#F4D7AD]",children:[s.jsx(yo,{className:"h-3 w-3"}),s.jsx("span",{children:"เปิดโฟลเดอร์ Drive"})]})]}),s.jsxs("div",{className:"flex gap-2",children:[s.jsx("input",{type:"url",value:x,onChange:N=>h(N.target.value),placeholder:"วาง Apps Script Web App URL (/exec)...",className:"atelier-input min-h-[38px] flex-1 font-mono text-[10px]","aria-label":"Apps Script Webhook URL"}),s.jsxs("button",{type:"button",disabled:ge||!x.trim(),onClick:()=>void xt(!1),className:"flex min-h-[38px] shrink-0 items-center gap-1 rounded-xl border border-[#8AD8E8]/40 bg-[#8AD8E8]/12 px-2.5 text-[10.5px] font-bold text-[#DDF6FB] disabled:opacity-45",children:[ge?s.jsx(Lt,{className:"h-3.5 w-3.5 animate-spin"}):s.jsx(Ja,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:"รีเฟรช"})]})]}),x.trim()?He?s.jsxs("div",{className:"rounded-xl border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-[10px] text-rose-100",children:["สถานะจริง: ",He]}):Ze.length===0?s.jsx("div",{className:"rounded-xl border border-slate-800 bg-black/35 px-3 py-2 text-[10px] text-slate-400",children:ge?"กำลังอ่านรายการไฟล์จาก AniDirector_Outputs...":"ยังไม่มีไฟล์วิดีโอใน AniDirector_Outputs"}):s.jsxs("div",{className:"space-y-1.5",children:[P&&s.jsxs("div",{className:"text-[9.5px] text-emerald-300/90",children:["ซิงก์ล่าสุด: ",mo(P)," • พบ ",Ze.length," คลิป"]}),Ze.map(N=>s.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-black/50 px-3 py-2 text-[10.5px]",children:[s.jsxs("div",{className:"min-w-0 flex-1",children:[s.jsx("div",{className:"whitespace-normal break-all font-semibold text-slate-100",children:N.name}),s.jsxs("div",{className:"mt-0.5 flex flex-wrap gap-1.5 font-mono text-[9.5px] text-slate-400",children:[s.jsx("span",{className:"text-[#8AD8E8]",children:N.resolution||"1080x1920"}),s.jsxs("span",{children:["• ",kr(N.sizeBytes)]}),s.jsxs("span",{children:["• ",mo(N.updatedAt||N.createdAt)]})]})]}),s.jsxs("div",{className:"flex shrink-0 items-center gap-1.5",children:[s.jsx("a",{href:N.viewUrl,target:"_blank",rel:"noreferrer",className:"rounded-lg border border-[#8AD8E8]/40 bg-[#8AD8E8]/12 px-2 py-1 text-[10px] font-bold text-[#DDF6FB]",children:"เปิดดู"}),s.jsx("a",{href:N.downloadUrl,target:"_blank",rel:"noreferrer",className:"rounded-lg border border-emerald-400/40 bg-emerald-500/12 px-2 py-1 text-[10px] font-bold text-emerald-100",children:"ดาวน์โหลด"})]})]},N.id))]}):s.jsx("div",{className:"rounded-xl border border-slate-800 bg-black/40 px-3 py-2 text-[10px] text-slate-400",children:"ไม่จำเป็นต้องตั้งค่า — คลิปทั้งหมดถูกเก็บปลอดภัยใน Modal Cloud Output Vault ด้านบนแล้ว หากต้องการซิงก์สำเนาเข้า Google Drive ด้วยจึงค่อยวาง Apps Script URL (/exec)"}),s.jsxs("div",{className:"rounded-xl border border-slate-800 bg-black/45 p-2.5",children:[s.jsxs("button",{type:"button",onClick:()=>te(N=>!N),className:"flex w-full items-center justify-between text-[10.5px] font-bold text-[#F4D7AD]",children:[s.jsx("span",{children:"วิธีอัปเดต Apps Script เป็น v4.3.0 (3 ขั้นตอนสั้นๆ)"}),Ae?s.jsx(Xa,{className:"h-3.5 w-3.5"}):s.jsx(Ya,{className:"h-3.5 w-3.5"})]}),Ae&&s.jsxs("div",{className:"mt-2 space-y-2 border-t border-slate-800 pt-2 text-[10px] leading-relaxed text-slate-300",children:[s.jsxs("ol",{className:"list-decimal space-y-1 pl-4",children:[s.jsx("li",{children:"เปิด script.google.com (บัญชี pirapongart042@gmail.com) แล้ววางโค้ด v4.3.0 แทนของเดิมทั้งหมด"}),s.jsx("li",{children:"กด Deploy > Manage deployments > แก้ไข > Version: New version > Deploy (Execute as: Me, Anyone)"}),s.jsx("li",{children:"คัดลอก URL (/exec) มาวางในช่องด้านบน แล้วกด “รีเฟรช”"})]}),s.jsxs("button",{type:"button",onClick:async()=>{try{await navigator.clipboard.writeText(yu),q("ok","คัดลอกโค้ด Apps Script v4.3.0 แล้ว")}catch{q("err","คัดลอกโค้ดไม่สำเร็จ")}},className:"inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#E4C08E]/40 bg-[#E4C08E]/12 px-3 text-[10.5px] font-bold text-[#F4D7AD]",children:[s.jsx(kn,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:"คัดลอกโค้ด Apps Script v4.3.0"})]})]})]})]})]}),oe&&typeof document<"u"&&Rn.createPortal(s.jsx("div",{role:"dialog","aria-modal":"true","aria-label":"เล่นดูเต็มจอ",style:{position:"fixed",inset:0,zIndex:9999},className:"flex flex-col items-center justify-center bg-black/95 p-3 backdrop-blur-xl",onClick:N=>{N.target===N.currentTarget&&J(null)},children:s.jsxs("div",{className:"flex max-h-[100dvh] w-full max-w-[420px] flex-col items-center gap-2.5",children:[s.jsxs("div",{className:"flex w-full items-center justify-between gap-2",children:[s.jsxs("div",{className:"min-w-0 flex-1",children:[s.jsx("div",{className:"truncate text-xs font-bold text-slate-100",children:oe.filename}),s.jsxs("div",{className:"font-mono text-[9.5px] text-[#8AD8E8]",children:[oe.resolution," • ",oe.durationSec||"-","s • ",kr(oe.sizeBytes)]})]}),s.jsx("button",{type:"button","aria-label":"ปิดหน้าต่างเล่นเต็มจอ",onClick:()=>J(null),className:"flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-600 bg-slate-900 text-slate-100",children:s.jsx(Fa,{className:"h-4 w-4"})})]}),s.jsx("div",{className:"relative flex items-center justify-center overflow-hidden rounded-2xl border border-[#8AD8E8]/45 bg-black shadow-2xl",style:{width:"min(calc(100vw - 24px), calc(68dvh * 9 / 16), 420px)",height:"min(68dvh, calc((100vw - 24px) * 16 / 9))"},children:s.jsx("video",{ref:$,src:oe.streamUrl,controls:!0,autoPlay:!0,playsInline:!0,preload:"metadata",crossOrigin:"anonymous",onError:()=>me("โหลดสตรีมวิดีโอไม่สำเร็จ กรุณาลองกดดาวน์โหลด .mp4 หรือรีเฟรช"),className:"h-full w-full object-contain"},oe.streamUrl)}),Q&&s.jsx("div",{className:"w-full rounded-xl border border-rose-400/45 bg-rose-500/15 px-3 py-2 text-center text-[10.5px] text-rose-100",children:Q}),s.jsxs("div",{className:"flex w-full flex-wrap items-center justify-center gap-2",children:[s.jsxs("button",{type:"button",onClick:()=>{const N=$.current;if(!N)return;const G=Number.isFinite(N.duration)&&N.duration>0?N.duration:oe.durationSec;G>2&&(N.currentTime=Math.max(0,G-2),N.play().catch(()=>{}))},className:"inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#E4C08E]/45 bg-[#E4C08E]/15 px-3 text-[11px] font-bold text-[#F4D7AD]",children:[s.jsx(n0,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:"ข้ามไปดู End Card"})]}),s.jsxs("a",{href:oe.downloadUrl,download:oe.filename,className:"btn-nexus-ice inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 text-[11px]",children:[s.jsx(Dl,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:"ดาวน์โหลด .mp4"})]})]})]})}),document.body),s.jsxs("div",{className:"rounded-xl border border-slate-800 bg-black/45 p-3",children:[s.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[s.jsxs("button",{type:"button",onClick:()=>ee(N=>!N),className:"flex items-center gap-1.5 text-[11px] font-bold text-[#8AD8E8]",children:[s.jsx(Eu,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:"ดู / คัดลอกคำสั่ง FFmpeg (โหมด Dev)"}),Le?s.jsx(Xa,{className:"h-3.5 w-3.5"}):s.jsx(Ya,{className:"h-3.5 w-3.5"})]}),s.jsxs("button",{type:"button",onClick:Tt,className:"inline-flex min-h-[30px] items-center gap-1 rounded-lg border border-[#E4C08E]/40 bg-[#E4C08E]/10 px-2.5 text-[10px] font-bold text-[#F4D7AD]",children:[s.jsx(kn,{className:"h-3 w-3"}),s.jsx("span",{children:"คัดลอกคำสั่ง FFmpeg"})]})]}),Le&&s.jsx("pre",{className:"mt-2 max-h-48 overflow-auto rounded-lg border border-slate-800 bg-black/80 p-2.5 font-mono text-[9.5px] leading-relaxed text-slate-300",children:pa})]})]})]})},Cr=[{label:"Playfair Display SemiBold Italic",css:'"Playfair Display", Georgia, serif'},{label:"Cormorant Garamond Light Italic",css:'"Cormorant Garamond", Georgia, serif'},{label:"Cormorant Garamond SemiBold Italic",css:'"Cormorant Garamond", Georgia, serif'},{label:"Cinzel Regular + EB Garamond Italic",css:'"Cinzel", "EB Garamond", Georgia, serif'},{label:"Great Vibes Script",css:'"Great Vibes", Georgia, serif'},{label:"Noto Sans Thai Bold",css:'"Noto Sans Thai", "IBM Plex Sans Thai", sans-serif'}],uu=[{id:"float-center",label:"Float & Center Bloom",keyframe:"gcFloatUp",duration:"1.1s"},{id:"wind-petal",label:"Wind & Petal Settle",keyframe:"gcWindPetal",duration:"1.0s"},{id:"silver-flash",label:"Silver Flash Reveal",keyframe:"gcSilverFlash",duration:"0.85s"},{id:"starlight-lines",label:"Candlelit Starlight",keyframe:"gcStarlightLines",duration:"1.15s"}],$1=[{id:"visual",label:"ภาพ/ลายเส้น"},{id:"camera",label:"กล้อง/การเคลื่อนไหว"},{id:"audio",label:"เสียง/จังหวะ"},{id:"continuity",label:"ความต่อเนื่อง"}];function fu(i){return i<1024*1024?`${(i/1024).toFixed(0)} KB`:`${(i/(1024*1024)).toFixed(1)} MB`}function w0(i){const o=Math.max(0,i),u=Math.floor(o/60),c=Math.floor(o%60);return`${u}:${String(c).padStart(2,"0")}`}const Y1=({styleProfileId:i,job:o,episodes:u,shotStates:c,selectedReviewIndex:p,shotNotes:m,conn:x,apiKey:w,webhookUrl:j,devMode:v,defaultModalEndpoint:g,onChangeConn:h,onChangeWebhookUrl:A,onAppendLog:K,onSelectReviewIndex:q,onAttachLocalVideo:Z,onRegenerateShot:$,onAddNote:R,onToggleNote:I,onDeleteNote:W,onUpdateEpisode:X,onGoToRenderTab:ae,onNotify:fe})=>{var At,Tt,Ol,bt;const le=y.useRef(null),ue=y.useRef(null),Re=y.useRef(null),Te=y.useRef(null),Fe=y.useRef(null),[Oe,xe]=y.useState(!0),[Me,Le]=y.useState(0),[ee,ce]=y.useState("visual"),[se,je]=y.useState(""),[ie,Ue]=y.useState(!1),[Ve,De]=y.useState({}),[_,z]=y.useState(!1),[Y,ne]=y.useState("โหมดลิงก์ตรง Google Drive / Colab (อัปโหลดลงโฟลเดอร์ 480p ด้วยตนเอง)"),[ye,oe]=y.useState(i==="ai_short_drama_real"?"realesr-general-x4v3":"realesr-animevideov3"),[J,Q]=y.useState(null),[me,tt]=y.useState(!1),ht=y.useMemo(()=>zr(o,u),[o,u]),[ft,st]=y.useState((ht==null?void 0:ht.id)||((At=u[0])==null?void 0:At.id)||""),T=y.useMemo(()=>u.find(U=>U.id===ft)||ht||u[0]||null,[u,ft,ht]),[B,ge]=y.useState(0),[Ge,Ze]=y.useState("");async function nt(){if(!(!E||!(P!=null&&P.videoUrl))){Ue(!0);try{const N=`${(o.episodeCode||"clip").replace(/[^a-zA-Z0-9_-]+/g,"_")}_shot_${String(He+1).padStart(2,"0")}.mp4`,G=await ah(j,{fileName:N,videoUrl:P.videoUrl,episodeCode:o.episodeCode,resolution:"1080x1920",durationSec:E.durationSec});De(we=>({...we,[E.id]:{ok:!0,msg:`บันทึกแล้ว: ${G.file.name}`,viewUrl:G.file.viewUrl}})),K(`DRIVE UPLOAD OK (Shot ${He+1})`,G.raw),fe("ok",`บันทึกลง AniDirector_Outputs สำเร็จ: ${G.file.name}`)}catch(U){const N=U instanceof Error?U.message:String(U);De(G=>({...G,[E.id]:{ok:!1,msg:N}})),K(`DRIVE UPLOAD FAIL (Shot ${He+1})`,N),fe("err",`บันทึก Drive ไม่สำเร็จ: ${N}`)}finally{Ue(!1)}}}y.useEffect(()=>{let U=!1;if(!!window.__ANIDIRECTOR_STANDALONE__){z(!1),ne("โหมดเว็บมือถือ (ยังไม่เชื่อมต่อ Google Drive OAuth — เปิดโฟลเดอร์ Drive และ Colab ได้โดยตรง)");return}return Mr.getUpscaleOverview(!1).then(G=>{U||(G&&G.driveConnected===!0?(z(!0),ne("เชื่อมต่อ Google Drive (Server OAuth) พร้อมอัปโหลดตรงเข้าโฟลเดอร์ 480p")):(z(!1),ne("ยังไม่เชื่อมต่อ Google Drive OAuth — ใช้ปุ่มลิงก์ตรงไปโฟลเดอร์ 480p / Colab ได้เลย")))}).catch(()=>{U||(z(!1),ne("โหมดลิงก์ตรง Google Drive / Colab (อัปโหลดลงโฟลเดอร์ 480p ด้วยตนเอง)"))}),()=>{U=!0}},[]);const He=Math.max(0,Math.min(o.shots.length-1,p)),E=o.shots[He],P=E?c[E.id]:void 0,ve=y.useMemo(()=>E?m.filter(U=>U.shotId===E.id):[],[m,E]),Ae=o.shots.map((U,N)=>{var G;return{shot:U,idx:N,url:((G=c[U.id])==null?void 0:G.videoUrl)||""}}).filter(U=>!!U.url);function te(U,N){const G=document.createElement("a");G.href=U,G.download=N,document.body.appendChild(G),G.click(),G.remove()}function pe(){if(Ae.length===0){fe("err","ยังไม่มีคลิป .mp4 ที่เรนเดอร์เสร็จ");return}Ae.forEach((U,N)=>{window.setTimeout(()=>{const G=(o.episodeCode||"clip").replace(/[^a-zA-Z0-9_-]+/g,"_");te(U.url,`${G}_shot_${String(U.idx+1).padStart(2,"0")}.mp4`)},N*350)}),fe("ok",`เริ่มดาวน์โหลดคลิปทั้งหมด ${Ae.length} ไฟล์แล้ว`)}function qe(U){if(!U){Q(null);return}if(U.size>V1){Q(null),fe("err",`ไฟล์ใหญ่เกินกำหนด (${fu(U.size)}) — รองรับสูงสุด 250 MB`);return}Q(U),fe("ok",`เลือกไฟล์ "${U.name}" (${fu(U.size)}) พร้อมอัพสเกล`)}async function Ie(){if(!J){fe("err","กรุณาเลือกไฟล์ .mp4 ก่อน");return}tt(!0);try{const U=await Mr.uploadVideoForUpscale(J,{filename:J.name.replace(/\s+/g,"_"),projectId:"proj_guardian_cats",modelName:ye,targetShortSide:1080});fe("ok",`อัปโหลด "${U.job.inputFileName}" เข้าโฟลเดอร์ 480p/ สำเร็จ`),Q(null)}catch(U){fe("err",`อัปโหลดไม่สำเร็จ: ${U instanceof Error?U.message:String(U)}`)}finally{tt(!1)}}function xt(){const U=H1(ye,1080);hu("RealESRGAN_AutoWorker_AniDirector.ipynb",U,"application/json"),fe("ok",`ดาวน์โหลด Auto-Worker .ipynb (${ye}) แล้ว`)}const Qe=(T==null?void 0:T.epilogueFont)||Cr[0].label,St=((Tt=Cr.find(U=>U.label===Qe))==null?void 0:Tt.css)||"Georgia, serif",Vt=uu.find(U=>U.id===(T==null?void 0:T.epilogueAnimation))||uu[0],pa=Ge||(T==null?void 0:T.endCardBgUrl)||((Ol=T==null?void 0:T.storyboards)==null?void 0:Ol.sb04)||((bt=T==null?void 0:T.storyboards)==null?void 0:bt.sb01)||"",Rl=y.useMemo(()=>!T||!Qe?[]:u.filter(U=>U.id!==T.id&&U.epilogueFont&&U.epilogueFont.toLowerCase()===Qe.toLowerCase()),[u,T,Qe]);return s.jsxs("div",{className:"space-y-4",children:[s.jsxs("div",{className:"grid grid-cols-2 gap-1.5 sm:grid-cols-4",children:[s.jsx("button",{type:"button",onClick:()=>{var U;return(U=ue.current)==null?void 0:U.scrollIntoView({behavior:"smooth",block:"start"})},className:"nexus-btn-fx min-h-[38px] rounded-xl border border-[#8AD8E8]/30 bg-[#081322] px-2 text-[11px] font-semibold text-[#DDF6FB]",children:"1. ตรวจเทค"}),s.jsx("button",{type:"button",onClick:()=>{var U;return(U=Re.current)==null?void 0:U.scrollIntoView({behavior:"smooth",block:"start"})},className:"nexus-btn-fx min-h-[38px] rounded-xl border border-emerald-400/30 bg-emerald-950/30 px-2 text-[11px] font-semibold text-emerald-200",children:"2. อัพสเกลฟรี"}),s.jsx("button",{type:"button",onClick:()=>{var U;return(U=Te.current)==null?void 0:U.scrollIntoView({behavior:"smooth",block:"start"})},className:"nexus-btn-fx min-h-[38px] rounded-xl border border-[#E4C08E]/30 bg-[#140F07] px-2 text-[11px] font-semibold text-[#F4D7AD]",children:"3. การ์ดปิดท้าย 9:16"}),s.jsx("button",{type:"button",onClick:()=>{var U;return(U=Fe.current)==null?void 0:U.scrollIntoView({behavior:"smooth",block:"start"})},className:"nexus-btn-fx min-h-[38px] rounded-xl border border-purple-400/35 bg-purple-950/30 px-2 text-[11px] font-semibold text-purple-100",children:"4. Pro Director's Cut"})]}),s.jsxs("section",{ref:ue,className:"nexus-card relative overflow-hidden p-4",children:[s.jsx(za,{}),s.jsxs("div",{className:"relative z-10 space-y-3",children:[s.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[s.jsxs("div",{children:[s.jsx("div",{className:"text-[11px] font-semibold text-[#8AD8E8]",children:"แท็บ 3 • ตรวจงาน, อัพสเกลฟรี & ส่งออก"}),s.jsx("h2",{className:"text-base font-bold text-slate-50",children:"Take Review (9:16 .mp4 จริง)"})]}),s.jsxs("button",{type:"button",onClick:()=>{xe(U=>!U),fe("ok",Oe?"ปิดกรอบ Safe Zone แล้ว":"เปิดกรอบ Safe Zone ล่าง 20% แล้ว")},className:`min-h-[34px] rounded-lg border px-2.5 text-[10px] font-bold ${Oe?"border-[#E4C08E] bg-[#E4C08E]/15 text-[#F4D7AD]":"border-slate-700 bg-black/40 text-slate-400"}`,children:["Safe Zone 20% ",Oe?"ON":"OFF"]})]}),s.jsx("div",{className:"flex gap-1.5 overflow-x-auto pb-1",children:o.shots.map((U,N)=>{var yt;const G=!!((yt=c[U.id])!=null&&yt.videoUrl),we=N===He;return s.jsxs("button",{type:"button",onClick:()=>q(N),className:`flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl border px-3 text-xs font-bold ${we?"border-[#8AD8E8] bg-[#8AD8E8]/20 text-[#DDF6FB]":"border-slate-700/70 bg-black/40 text-slate-300"}`,children:[s.jsx("span",{className:`h-2 w-2 rounded-full ${G?"bg-emerald-400":"bg-slate-600"}`}),s.jsxs("span",{children:["Shot ",N+1]})]},U.id)})}),s.jsxs("div",{className:"relative mx-auto aspect-[9/16] w-full max-w-[260px] overflow-hidden rounded-2xl border border-[#8AD8E8]/30 bg-black shadow-2xl",children:[P!=null&&P.videoUrl?s.jsx("video",{ref:le,src:P.videoUrl,controls:!0,playsInline:!0,className:"h-full w-full object-cover"},P.videoUrl):s.jsxs("div",{className:"flex h-full w-full flex-col items-center justify-center gap-3 p-4 text-center",children:[s.jsx(vo,{className:"h-10 w-10 text-slate-600"}),s.jsxs("div",{className:"space-y-1",children:[s.jsxs("div",{className:"text-xs font-bold text-slate-200",children:["Shot ",He+1," ยังไม่มีไฟล์ .mp4 จริง"]}),s.jsx("p",{className:"text-[10px] leading-relaxed text-slate-400",children:"หน้านี้ไม่แสดงภาพนิ่งหลอกเป็นวิดีโอ — สั่งเรนเดอร์จริงในแท็บ 2 หรือเลือกไฟล์ .mp4 จากเครื่องเพื่อตรวจและจดโน้ตได้"})]}),s.jsx("button",{type:"button",onClick:ae,className:"btn-nexus-ice min-h-[38px] rounded-xl px-3 text-[11px]",children:"ไปแท็บ 2 เพื่อเรนเดอร์"}),s.jsxs("label",{className:"inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-xl border border-slate-600 bg-slate-900/80 px-3 text-[11px] font-semibold text-slate-200",children:[s.jsx(Or,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:"แนบ .mp4 จากเครื่อง"}),s.jsx("input",{type:"file",accept:"video/mp4,video/webm,video/quicktime",className:"hidden",onChange:U=>{var G;const N=(G=U.target.files)==null?void 0:G[0];if(N&&E){const we=URL.createObjectURL(N);Z(E.id,we)}}})]})]}),Oe&&s.jsx("div",{className:"pointer-events-none absolute inset-x-0 bottom-0 h-[20%] border-t-2 border-dashed border-[#E4C08E]/85 bg-black/20",children:s.jsx("span",{className:"absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded border border-[#E4C08E]/45 bg-[#03060C]/92 px-2 py-0.5 text-[8.5px] font-bold text-[#F4D7AD] shadow",children:"SAFE ZONE • ล่าง 20%"})})]}),s.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[s.jsxs("button",{type:"button",onClick:()=>$(He),className:"flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#8AD8E8]/40 bg-[#8AD8E8]/10 px-3 text-xs font-bold text-[#DDF6FB]",children:[s.jsx(Ja,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:"รีเจนเฉพาะช็อตนี้"})]}),s.jsxs("button",{type:"button",onClick:pe,className:"flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#E4C08E]/40 bg-[#E4C08E]/10 px-3 text-xs font-bold text-[#F4D7AD]",children:[s.jsx(Dl,{className:"h-3.5 w-3.5"}),s.jsxs("span",{children:["โหลดทั้งหมด (",Ae.length,")"]})]})]}),(P==null?void 0:P.videoUrl)&&E&&s.jsxs("div",{className:"space-y-1.5",children:[s.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[s.jsxs("button",{type:"button",onClick:()=>{const U=(o.episodeCode||"clip").replace(/[^a-zA-Z0-9_-]+/g,"_");te(P.videoUrl,`${U}_shot_${String(He+1).padStart(2,"0")}.mp4`),fe("ok",`เริ่มดาวน์โหลด Shot ${He+1} (.mp4)`)},className:"flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-black/40 px-2 text-[11px] font-semibold text-slate-200",children:[s.jsx(Dl,{className:"h-3.5 w-3.5 shrink-0"}),s.jsxs("span",{children:["โหลด Shot ",He+1]})]}),s.jsxs("button",{type:"button",disabled:ie,onClick:nt,className:"flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/12 px-2 text-[11px] font-bold text-emerald-100 disabled:opacity-50",children:[ie?s.jsx(Lt,{className:"h-3.5 w-3.5 shrink-0 animate-spin"}):s.jsx(O0,{className:"h-3.5 w-3.5 shrink-0"}),s.jsx("span",{children:ie?"กำลังบันทึก...":"บันทึกลง Drive"})]})]}),Ve[E.id]&&s.jsxs("div",{className:`flex flex-wrap items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-[10px] ${Ve[E.id].ok?"border-emerald-400/35 bg-emerald-500/10 text-emerald-100":"border-rose-400/35 bg-rose-500/10 text-rose-100"}`,children:[s.jsx("span",{className:"min-w-0 flex-1 break-words",children:Ve[E.id].msg}),Ve[E.id].viewUrl&&s.jsx("a",{href:Ve[E.id].viewUrl,target:"_blank",rel:"noreferrer",className:"shrink-0 font-bold text-emerald-300 underline",children:"เปิดดู"})]})]}),s.jsxs("div",{className:"space-y-2 rounded-xl border border-slate-800 bg-black/40 p-3",children:[s.jsxs("div",{className:"flex items-center justify-between",children:[s.jsxs("span",{className:"text-xs font-bold text-slate-100",children:["Timestamp Notes • Shot ",He+1," (",ve.length,")"]}),s.jsxs("button",{type:"button",onClick:()=>{var N;const U=Math.floor(((N=le.current)==null?void 0:N.currentTime)||0);Le(U),fe("ok",`ดึงเวลาปัจจุบัน ${w0(U)}`)},className:"inline-flex items-center gap-1 text-[10px] font-semibold text-[#8AD8E8]",children:[s.jsx(pb,{className:"h-3 w-3"}),s.jsx("span",{children:"ดึงเวลาปัจจุบัน"})]})]}),s.jsxs("div",{className:"flex gap-1.5",children:[s.jsx("input",{type:"number",min:0,value:Me,onChange:U=>Le(Math.max(0,Math.round(Number(U.target.value)||0))),className:"atelier-input w-16 text-center font-mono text-xs","aria-label":"วินาทีที่พบปัญหา"}),s.jsx("select",{value:ee,onChange:U=>ce(U.target.value),className:"atelier-input flex-1 text-xs",children:$1.map(U=>s.jsx("option",{value:U.id,children:U.label},U.id))})]}),s.jsxs("div",{className:"flex gap-2",children:[s.jsx("input",{value:se,onChange:U=>je(U.target.value),placeholder:"จดจุดที่เพี้ยน (จะแนบไปตอนกดรีเจนช็อตนี้)",className:"atelier-input flex-1 text-xs"}),s.jsx("button",{type:"button",onClick:()=>{if(!E||!se.trim()){fe("err","กรุณาพิมพ์รายละเอียดโน้ตก่อน");return}R({shotId:E.id,timecodeSec:Me,category:ee,text:se.trim()}),je("")},className:"btn-magic-gold flex min-h-[38px] shrink-0 items-center justify-center rounded-xl px-3 text-xs",children:s.jsx(Cu,{className:"h-4 w-4"})})]}),ve.length>0&&s.jsx("div",{className:"space-y-1.5 pt-1",children:ve.map(U=>s.jsxs("div",{className:`flex items-start justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-[11px] ${U.resolved?"border-emerald-500/20 bg-emerald-500/5 text-slate-400 line-through":"border-slate-700 bg-slate-900/60 text-slate-200"}`,children:[s.jsxs("div",{className:"min-w-0 flex-1",children:[s.jsx("button",{type:"button",onClick:()=>{le.current&&(le.current.currentTime=U.timecodeSec)},className:"mr-1.5 rounded bg-[#8AD8E8]/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#8AD8E8]",children:w0(U.timecodeSec)}),s.jsx("span",{children:U.text})]}),s.jsxs("div",{className:"flex shrink-0 items-center gap-1",children:[s.jsx("button",{type:"button","aria-label":"ทำเครื่องหมายแก้แล้ว",onClick:()=>I(U.id),className:"rounded p-1 text-emerald-300",children:s.jsx(ul,{className:"h-3.5 w-3.5"})}),s.jsx("button",{type:"button","aria-label":"ลบโน้ต",onClick:()=>W(U.id),className:"rounded p-1 text-rose-300",children:s.jsx(os,{className:"h-3.5 w-3.5"})})]})]},U.id))})]})]})]}),s.jsxs("section",{ref:Re,className:"nexus-card space-y-3 p-4",children:[s.jsxs("div",{className:"flex flex-wrap items-start justify-between gap-2",children:[s.jsxs("div",{children:[s.jsx("h3",{className:"text-base font-bold text-slate-50",children:"อัพสเกล 1080p ฟรี (Google Colab)"}),s.jsx("p",{className:"text-[11px] text-slate-400",children:"Real-ESRGAN • รองรับไฟล์ .mp4 สูงสุด 250 MB"})]}),_?s.jsxs("span",{className:"inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold text-emerald-200",children:[s.jsx(ul,{className:"h-3 w-3"}),s.jsx("span",{children:"Drive OAuth พร้อม"})]}):s.jsxs("span",{className:"inline-flex items-center gap-1 rounded-full border border-slate-600/60 bg-slate-800/70 px-2.5 py-1 text-[10px] font-medium text-slate-200",children:[s.jsx(Dr,{className:"h-3 w-3 text-[#E4C08E]"}),s.jsx("span",{children:"ลิงก์ตรง Drive / Colab"})]})]}),s.jsxs("p",{className:"rounded-lg border border-slate-800 bg-black/40 px-2.5 py-1.5 text-[10px] text-slate-300",children:["สถานะจริง: ",Y]}),s.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[s.jsxs("button",{type:"button",onClick:()=>oe("realesr-animevideov3"),className:`min-h-[44px] rounded-xl border px-2.5 text-left transition ${ye==="realesr-animevideov3"?"border-emerald-400 bg-emerald-500/15 text-emerald-100":"border-slate-700 bg-black/40 text-slate-300"}`,children:[s.jsx("div",{className:"font-mono text-[10px] font-bold",children:"realesr-animevideov3"}),s.jsx("div",{className:"text-[9px] opacity-80",children:"แนะนำสำหรับ 2D Anime"})]}),s.jsxs("button",{type:"button",onClick:()=>oe("realesr-general-x4v3"),className:`min-h-[44px] rounded-xl border px-2.5 text-left transition ${ye==="realesr-general-x4v3"?"border-emerald-400 bg-emerald-500/15 text-emerald-100":"border-slate-700 bg-black/40 text-slate-300"}`,children:[s.jsx("div",{className:"font-mono text-[10px] font-bold",children:"realesr-general-x4v3"}),s.jsx("div",{className:"text-[9px] opacity-80",children:"แนะนำสำหรับคนแสดง / Drama"})]})]}),s.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[s.jsxs("label",{className:"flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed border-emerald-400/50 bg-emerald-500/5 px-3 text-xs font-semibold text-emerald-200",children:[s.jsx(Or,{className:"h-4 w-4 shrink-0"}),s.jsx("span",{className:"truncate",children:J?`${J.name} (${fu(J.size)})`:"เลือกไฟล์ .mp4 (สูงสุด 250 MB)"}),s.jsx("input",{type:"file",accept:"video/mp4,video/quicktime,video/webm,video/x-matroska",className:"hidden",onChange:U=>{var N;return qe(((N=U.target.files)==null?void 0:N[0])||null)}})]}),_&&J&&s.jsxs("button",{type:"button",disabled:me,onClick:Ie,className:"btn-nexus-ice flex min-h-[42px] items-center gap-1.5 rounded-xl px-3 text-xs",children:[me?s.jsx(Lt,{className:"h-3.5 w-3.5 animate-spin"}):s.jsx(Or,{className:"h-3.5 w-3.5"}),s.jsx("span",{children:"อัปโหลดเข้า 480p"})]})]}),s.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[s.jsxs("a",{href:fo.colabV2Url,target:"_blank",rel:"noreferrer",onClick:()=>fe("ok","เปิด Google Colab v2 (Real-ESRGAN 1080p)"),className:"btn-magic-gold flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-3 text-xs",children:[s.jsx(yo,{className:"h-3.5 w-3.5 shrink-0"}),s.jsx("span",{children:"เปิด Colab v2"})]}),s.jsxs("button",{type:"button",onClick:xt,className:"flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/10 px-3 text-xs font-bold text-emerald-100",children:[s.jsx(Dl,{className:"h-3.5 w-3.5 shrink-0"}),s.jsx("span",{children:"โหลด Auto-Worker .ipynb"})]})]}),s.jsxs("div",{className:"grid grid-cols-3 gap-1.5 text-[10px]",children:[s.jsxs("a",{href:fo.rootFolderUrl,target:"_blank",rel:"noreferrer",onClick:()=>fe("ok","เปิดโฟลเดอร์ Upscale480p to 1080p"),className:"flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-lg border border-slate-700 bg-black/40 px-1.5 py-1.5 text-center leading-tight text-slate-200 sm:flex-row",children:[s.jsx(Dr,{className:"h-3.5 w-3.5 shrink-0 text-[#E4C08E]"}),s.jsx("span",{className:"whitespace-normal text-center leading-tight",children:"โฟลเดอร์หลัก Upscale"})]}),s.jsxs("a",{href:fo.input480pUrl,target:"_blank",rel:"noreferrer",onClick:()=>fe("ok","เปิดโฟลเดอร์ 480p บน Google Drive"),className:"flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-lg border border-slate-700 bg-black/40 px-1.5 py-1.5 text-center leading-tight text-slate-200 sm:flex-row",children:[s.jsx(Dr,{className:"h-3.5 w-3.5 shrink-0 text-[#8AD8E8]"}),s.jsx("span",{className:"whitespace-normal text-center leading-tight",children:"โฟลเดอร์ 480p"})]}),s.jsxs("a",{href:fo.output1080pUrl,target:"_blank",rel:"noreferrer",onClick:()=>fe("ok","เปิดโฟลเดอร์ 1080p บน Google Drive"),className:"flex min-h-[46px] flex-col items-center justify-center gap-1 rounded-lg border border-slate-700 bg-black/40 px-1.5 py-1.5 text-center leading-tight text-slate-200 sm:flex-row",children:[s.jsx(Dr,{className:"h-3.5 w-3.5 shrink-0 text-emerald-300"}),s.jsx("span",{className:"whitespace-normal text-center leading-tight",children:"โฟลเดอร์ 1080p"})]})]})]}),s.jsxs("section",{ref:Te,className:"nexus-card space-y-3 p-4",children:[s.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[s.jsxs("div",{children:[s.jsx("h3",{className:"flex items-center gap-1.5 text-base font-bold text-slate-50",children:s.jsx("span",{children:"3. การ์ดปิดท้าย 9:16"})}),s.jsx("p",{className:"text-[11px] text-slate-400",children:"ปรับข้อความบทกวี ฟอนต์ สี เรืองแสง และแอนิเมชันไม่ซ้ำตอน"})]}),u.length>0&&s.jsx("select",{value:(T==null?void 0:T.id)||"",onChange:U=>st(U.target.value),className:"atelier-input w-auto max-w-[160px] text-[11px]","aria-label":"เลือกตอนสำหรับการ์ดปิดท้าย",children:u.map(U=>s.jsx("option",{value:U.id,children:U.code},U.id))})]}),T&&s.jsxs("div",{className:"space-y-3",children:[s.jsxs("div",{className:"relative mx-auto aspect-[9/16] w-full max-w-[230px] overflow-hidden rounded-2xl border border-[#E4C08E]/35 bg-[#050811] shadow-2xl",children:[pa&&s.jsx("img",{src:pa,alt:"End Card Background",className:"h-full w-full object-cover opacity-80"}),s.jsx("div",{className:"pointer-events-none absolute inset-0",style:{background:`radial-gradient(circle at 50% 25%, ${T.epilogueGlow||"#F59E0B"}38, transparent 60%), linear-gradient(to top, rgba(3,6,12,0.94) 14%, rgba(3,6,12,0.28) 52%, rgba(3,6,12,0.12) 100%)`}}),s.jsx("div",{className:"absolute inset-x-0 bottom-[28%] px-3 text-center",style:{animation:`${Vt.keyframe} ${Vt.duration} ease both`},children:s.jsx("div",{className:"whitespace-pre-line text-sm italic leading-snug",style:{fontFamily:St,color:T.epilogueColor||"#FFE29A",textShadow:`0 0 14px ${T.epilogueGlow||"#F59E0B"}aa`},children:T.epilogueVerseEn||`Even in the longest night,
small paws guard the dawn.`})},B)]}),s.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-2",children:[s.jsxs("button",{type:"button",onClick:()=>ge(U=>U+1),className:"nexus-btn-fx inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#E4C08E]/35 bg-[#E4C08E]/10 px-3 text-[11px] font-semibold text-[#F4D7AD]",children:[s.jsx(F0,{className:"h-3 w-3"}),s.jsx("span",{children:"เล่นแอนิเมชันซ้ำ"})]}),s.jsxs("label",{className:"nexus-btn-fx inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-slate-700 bg-black/40 px-3 text-[11px] text-slate-200",children:[s.jsx(Us,{className:"h-3 w-3"}),s.jsx("span",{children:"เปลี่ยนพื้นหลัง"}),s.jsx("input",{type:"file",accept:"image/*",className:"hidden",onChange:U=>{var G;const N=(G=U.target.files)==null?void 0:G[0];N&&(Ze(URL.createObjectURL(N)),fe("ok","เปลี่ยนภาพพื้นหลังการ์ดปิดท้ายแล้ว"))}})]})]}),s.jsx("textarea",{rows:2,value:T.epilogueVerseEn||"",onChange:U=>X(T.id,{epilogueVerseEn:U.target.value}),placeholder:"ข้อความบทกวีปิดท้าย (EN)",className:"atelier-input text-xs"}),s.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[s.jsxs("div",{children:[s.jsx("label",{className:"mb-1 block text-[10px] text-slate-400",children:"ฟอนต์ (ไม่ซ้ำตอน)"}),s.jsx("select",{value:Cr.some(U=>U.label===Qe)?Qe:Cr[0].label,onChange:U=>X(T.id,{epilogueFont:U.target.value}),className:"atelier-input text-[11px]",children:Cr.map(U=>s.jsx("option",{value:U.label,children:U.label},U.label))})]}),s.jsxs("div",{children:[s.jsx("label",{className:"mb-1 block text-[10px] text-slate-400",children:"แอนิเมชัน"}),s.jsx("select",{value:Vt.id,onChange:U=>X(T.id,{epilogueAnimation:U.target.value}),className:"atelier-input text-[11px]",children:uu.map(U=>s.jsx("option",{value:U.id,children:U.label},U.id))})]})]}),Rl.length>0&&s.jsxs("div",{className:"flex items-center gap-1.5 rounded-lg border border-amber-400/35 bg-amber-500/10 px-2.5 py-1.5 text-[10px] text-amber-100",children:[s.jsx(Cn,{className:"h-3.5 w-3.5 shrink-0 text-amber-300"}),s.jsxs("span",{children:["ฟอนต์นี้ซ้ำกับตอน: ",Rl.map(U=>U.code).join(", ")," (แนะนำเลือกฟอนต์อื่นให้ไม่ซ้ำ)"]})]}),s.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[s.jsxs("label",{className:"flex items-center gap-2 rounded-xl border border-slate-800 bg-black/40 px-2.5 py-1.5 text-[11px] text-slate-300",children:[s.jsx("input",{type:"color",value:T.epilogueColor||"#FFE29A",onChange:U=>X(T.id,{epilogueColor:U.target.value}),className:"h-6 w-7 cursor-pointer rounded bg-transparent"}),s.jsx("span",{children:"สีตัวอักษร"})]}),s.jsxs("label",{className:"flex items-center gap-2 rounded-xl border border-slate-800 bg-black/40 px-2.5 py-1.5 text-[11px] text-slate-300",children:[s.jsx("input",{type:"color",value:T.epilogueGlow||"#F59E0B",onChange:U=>X(T.id,{epilogueGlow:U.target.value}),className:"h-6 w-7 cursor-pointer rounded bg-transparent"}),s.jsx("span",{children:"สีเรืองแสง"})]})]})]})]}),s.jsx(q1,{sectionRef:Fe,styleProfileId:i,job:o,shotStates:c,conn:x,apiKey:w,webhookUrl:j,devMode:v,defaultModalEndpoint:g,endCardMeta:{enabled:!1,mode:"poetic_overlay",overlay_duration_sec:3,duration_sec:(T==null?void 0:T.endCardDurationSec)||5,verse:(T==null?void 0:T.epilogueVerseEn)||`Even in the longest night,
small paws guard the dawn.`,font_label:Qe,text_color:"#FFFFFF",glow_color:(T==null?void 0:T.epilogueGlow)||"#F59E0B",bg_image:pa},onApplyDefaultEndpoint:U=>{h({...x,mode:"modal_http",endpoint:U}),fe("ok","ตั้งค่า Modal Endpoint ที่ Deploy ไว้แล้ว")},onChangeWebhookUrl:A,onGoToRenderTab:ae,onAppendLog:K,onNotify:fe})]})},X1=({hasNewBrief:i,syncing:o,soundEnabled:u,effectsEnabled:c,onLongPressSync:p,onClearNewBrief:m})=>{const x=y.useRef(null),w=y.useRef(!1),[j,v]=y.useState(!1);function g(){w.current=!1,v(!0),x.current=window.setTimeout(()=>{if(w.current=!0,v(!1),navigator.vibrate)try{navigator.vibrate([30,40,30])}catch{}u&&$0(),p()},1e3)}function h(A){x.current&&(window.clearTimeout(x.current),x.current=null),v(!1),A&&!w.current&&(u&&Fs(),m(),window.open(o0,"_blank","noopener,noreferrer"))}return s.jsxs("div",{className:"fixed bottom-20 right-3 z-40 flex flex-col items-end gap-1 min-[900px]:bottom-6 min-[900px]:right-6",children:[i&&s.jsx("span",{className:"animate-bounce rounded-full border border-[#ffd700]/70 bg-[#0b1026]/95 px-2 py-0.5 font-mono text-[8.5px] font-extrabold tracking-wider text-[#ffd700] shadow-[0_0_16px_rgba(255,215,0,0.45)]",children:"NEW BRIEF"}),s.jsxs("a",{href:o0,target:"_blank",rel:"noopener noreferrer",onClick:A=>{A.preventDefault()},onPointerDown:g,onPointerUp:()=>h(!0),onPointerCancel:()=>h(!1),onPointerLeave:()=>h(!1),"aria-label":"Twin-Star Astral Spark Beacon: แตะ 1 ครั้งเปิดแชต Gemini, กดค้าง 1 วิซิงก์บรีฟล่าสุดจาก Drive",title:"แตะ: เปิดแชต Gemini • กดค้าง 1 วิ: ซิงก์บรีฟล่าสุดจาก Drive",className:`relative flex h-13 w-13 items-center justify-center rounded-full border transition-transform active:scale-95 ${i?"border-[#ffd700] bg-gradient-to-br from-[#38bdf8]/35 via-[#0b1026] to-[#ffd700]/35 shadow-[0_0_30px_rgba(255,215,0,0.6),0_0_18px_rgba(56,189,248,0.5)]":"border-[#38bdf8]/60 bg-gradient-to-br from-[#0b1026] via-[#050712] to-[#1b143a] shadow-[0_0_24px_rgba(56,189,248,0.45)]"} ${j?"scale-110 border-[#ffd700]":""}`,style:{width:52,height:52},children:[c&&s.jsx("span",{className:"pointer-events-none absolute inset-[-5px] rounded-full border border-dashed border-[#ffd700]/55",style:{animation:i?"twinStarHalo 1.2s ease-in-out infinite":"orbSpinCW 14s linear infinite"}}),o?s.jsx(Lt,{className:"h-5 w-5 animate-spin text-[#ffd700]"}):s.jsxs("div",{className:"relative flex items-center justify-center",children:[s.jsx(Za,{className:"h-5 w-5 text-[#38bdf8] drop-shadow-[0_0_8px_#38bdf8]"}),s.jsx("span",{className:"absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#ffd700] shadow-[0_0_8px_#ffd700]"})]})]})]})},S0={import:0,render:1,review:2},rh="anidirector_v4_style",ih="anidirector_v4_conn",Cl="anidirector_v4_api_key",oh="anidirector_v4_job",N0="anidirector_v4_webhook",ch="anidirector_v4_notes",j0="anidirector_v4_effects",K1=5e3,E0={mode:"modal_http",endpoint:Ua,engineId:"comfyui_cinema_ensemble",qualityTier:"ultra_cinema_95",keyStorage:"local",autoChainLastFrame:!0,enableAnimeLora:!0,animeLoraStrength:.65,autoKeyframe:!0,foleyEngine:"mmaudio_v2"};function J1(){try{return go(JSON.parse(lh),"sample_guardian_cats.json")}catch{return{id:"job_init",title:"EP.04 • TEASER (15s)",episodeCode:"EP.04",mode:"teaser_15s",globalPrompt:"",negativePrompt:"",retentionHooks:[],shots:[{id:"shot_init_1",order:1,camera:"Opening Hook",prompt:"",negativePrompt:"",durationSec:5,imageRef:"",audioCue:""}],sourceName:"empty.json",importedAt:new Date().toISOString()}}}function Z1(){try{if(window.localStorage.getItem(rh)==="ai_short_drama_real")return"ai_short_drama_real"}catch{}return"guardian_cats_2d"}function A0(){try{const i=window.localStorage.getItem(ih);if(!i)return E0;const o=JSON.parse(i),u=o.mode==="runpod_serverless"||o.mode==="custom_comfyui"?o.mode:"modal_http",c=o.keyStorage==="session"?"session":"local",p=typeof o.endpoint=="string"?o.endpoint:"",m=o.qualityTier==="fast_draft"||o.qualityTier==="cinema_pro"?o.qualityTier:"ultra_cinema_95",x=Number(o.animeLoraStrength),w=o.foleyEngine==="hunyuan_foley_xl"?"hunyuan_foley_xl":"mmaudio_v2";return{mode:u,endpoint:u==="modal_http"&&!p.trim()?Ua:p,engineId:o.engineId||"comfyui_cinema_ensemble",qualityTier:m,keyStorage:c,autoChainLastFrame:typeof o.autoChainLastFrame=="boolean"?o.autoChainLastFrame:!0,enableAnimeLora:typeof o.enableAnimeLora=="boolean"?o.enableAnimeLora:!0,animeLoraStrength:Number.isFinite(x)&&x>=0&&x<=1?x:.65,autoKeyframe:typeof o.autoKeyframe=="boolean"?o.autoKeyframe:!0,foleyEngine:w}}catch{return E0}}function Q1(i){try{return i==="session"?window.sessionStorage.getItem(Cl)||"":window.localStorage.getItem(Cl)||window.sessionStorage.getItem(Cl)||""}catch{return""}}function T0(){try{const i=window.localStorage.getItem(oh);if(!i)return null;const o=JSON.parse(i);if(o&&Array.isArray(o.shots)&&o.shots.length>0)return o}catch{}return null}function W1(){try{const i=window.localStorage.getItem(ch);if(!i)return[];const o=JSON.parse(i);return Array.isArray(o)?o:[]}catch{return[]}}function ey(i,o){let u=i.replace(/Bearer\s+[A-Za-z0-9._-]+/gi,"Bearer [REDACTED]");const c=o.trim();return c.length>=6&&(u=u.split(c).join("[REDACTED]")),u}function ty(){const[i,o]=y.useState("render"),[u,c]=y.useState([]),[p,m]=y.useState([]),[x,w]=y.useState(()=>Z1()),[j,v]=y.useState(()=>T0()||J1()),[g,h]=y.useState(()=>A0()),[A,K]=y.useState(()=>Q1(A0().keyStorage)),[q,Z]=y.useState(()=>{try{return window.localStorage.getItem(N0)||""}catch{return""}}),[$,R]=y.useState("manual"),[I,W]=y.useState("นำเข้าไฟล์ด้วยตนเอง (ยังไม่เชื่อม Apps Script)"),[X,ae]=y.useState({state:"idle",detail:"ยังไม่ทดสอบการเชื่อมต่อ"}),[fe,le]=y.useState(8),[ue,Re]=y.useState("กำลังเปิดประตู Astrolabe Stargate..."),[Te,Fe]=y.useState(!1),[Oe,xe]=y.useState(!0),[Me,Le]=y.useState(null),[ee,ce]=y.useState(!1),[se,je]=y.useState(null),[ie,Ue]=y.useState(!1),[Ve,De]=y.useState(null),[_,z]=y.useState(!1),[Y,ne]=y.useState(0),[ye,oe]=y.useState(!1),[J,Q]=y.useState(!1),[me,tt]=y.useState(!1),[ht,ft]=y.useState(!1),[st,T]=y.useState(0),B=y.useRef(0),ge=y.useRef(0),Ge=y.useRef(!1),Ze=y.useRef(0),[nt,He]=y.useState({}),[E,P]=y.useState(()=>W1()),[ve,Ae]=y.useState(0),[te,pe]=y.useState([]),[qe,Ie]=y.useState(!1),xt=y.useRef(!1),[Qe,St]=y.useState(()=>{try{return window.localStorage.getItem(j0)!=="0"}catch{return!0}}),[Vt,pa]=y.useState(null),[Rl,At]=y.useState("forward"),[Tt,Ol]=y.useState(!1),[bt,U]=y.useState(()=>H0()),[N,G]=y.useState(0),[we,yt]=y.useState(null),kt=y.useRef(null),Ot=y.useRef(null),Nt=y.useRef(null),$e=y.useCallback((F,de)=>{bt&&(F==="ok"?Fs():Fr()),yt({type:F,text:de}),kt.current&&window.clearTimeout(kt.current),kt.current=window.setTimeout(()=>{yt(_e=>(_e==null?void 0:_e.text)===de?null:_e)},3600)},[bt]),Ct=y.useCallback(F=>{if(F===i)return;const de=S0[i],_e=S0[F];At(_e>=de?"forward":"back"),bt&&(gu(),$b(de,_e)),Qe&&(pa({id:Date.now(),from:i,to:F}),Ot.current&&window.clearTimeout(Ot.current),Ot.current=window.setTimeout(()=>pa(null),500)),o(F),window.scrollTo({top:0,behavior:"smooth"})},[i,bt,Qe]),us=y.useCallback((F,de)=>{const _e=new Date,it=`${String(_e.getHours()).padStart(2,"0")}:${String(_e.getMinutes()).padStart(2,"0")}:${String(_e.getSeconds()).padStart(2,"0")}`;pe(ea=>[{id:`log_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,5)}`,at:it,label:F,text:jo(ey(de,A))},...ea].slice(0,30))},[A]),Ml=y.useCallback(async(F=!1)=>{ce(!0);try{const de=await Cb(g.endpoint||Ua,F,A);Le(de),F&&$e("ok",`ตรวจเช็กระบบสดเรียบร้อย: ผ่าน ${de.passed_count}/${de.total_count} รายการ`)}catch(de){const _e=de instanceof Error?de.message:"เชื่อมต่อ Modal ไม่ได้";Le({ok:!1,version:"—",checks:[],passed_count:0,total_count:0,error:_e}),F&&$e("err",`สแกนสดไม่สำเร็จ: ${_e}`)}finally{ce(!1)}},[g.endpoint,A,$e]),On=y.useCallback(async()=>{Ue(!0);try{const F=await Rb(g.endpoint||Ua,A);je(F)}catch{}finally{Ue(!1)}},[g.endpoint,A]),ml=y.useCallback(async()=>{z(!0);try{const F=await Db(g.endpoint||Ua,A);De(F)}catch{}finally{z(!1)}},[g.endpoint,A]);y.useEffect(()=>{let F=!0;const de=window.setTimeout(()=>{F&&(le(100),Re("เปิดสตูดิโอ Celestial Nexus แล้ว"),Fe(!0))},2900);return(async()=>{le(20),Re("กำลังโหลดรายการตอน & กฎ Canon 9 ข้อ...");try{const _e=await Mr.bootstrap();if(!F)return;const it=_e.episodes||[],ea=_e.sequences||[];if(c(it),m(ea),!T0()&&it.length>0){const ja=it.find(ia=>ia.id==="ep_drive_EP04_TRAILER_15S")||it.find(ia=>ia.code.includes("EP.04"))||it[0],Ba=ea.find(ia=>ia.episodeId===ja.id)||ea.find(ia=>ia.episodeCode===ja.code);Ba&&Ba.shots.length>0&&v(Mu(ja,Ba,ja.driveSourceFileName||`${ja.code}.json`))}}catch{}F&&(le(56),Re("กำลังตรวจเช็กสถานะ Modal L40S จริง (/health)..."),await Promise.allSettled([Ml(!1),(async()=>{le(78),Re("กำลังซิงก์ ASTRAL VAULT & เครดิต GPU รายเดือน..."),await Promise.allSettled([On(),ml()])})()]),F&&(le(100),Re("ระบบ Celestial Arcane Nexus พร้อมใช้งาน"),window.clearTimeout(de),Fe(!0)))})(),()=>{F=!1,window.clearTimeout(de)}},[]),y.useEffect(()=>{try{window.localStorage.setItem(rh,x)}catch{}},[x]),y.useEffect(()=>{try{window.localStorage.setItem(ih,JSON.stringify(g))}catch{}},[g]),y.useEffect(()=>{try{window.localStorage.setItem(N0,q)}catch{}},[q]),y.useEffect(()=>{try{window.localStorage.setItem(ch,JSON.stringify(E))}catch{}},[E]),y.useEffect(()=>{try{window.localStorage.setItem(j0,Qe?"1":"0")}catch{}},[Qe]),y.useEffect(()=>{try{const F=_e=>_e&&_e.startsWith("data:")&&_e.length>12e4?"":_e||"",de={...j,characterAnchorImage:F(j.characterAnchorImage),shots:j.shots.map(_e=>({..._e,imageRef:F(_e.imageRef),lastFrameRef:F(_e.lastFrameRef)}))};window.localStorage.setItem(oh,JSON.stringify(de))}catch{}},[j]);function fs(F,de){try{de==="local"?(window.sessionStorage.removeItem(Cl),F?window.localStorage.setItem(Cl,F):window.localStorage.removeItem(Cl)):(window.localStorage.removeItem(Cl),F?window.sessionStorage.setItem(Cl,F):window.sessionStorage.removeItem(Cl))}catch{}}function ms(F){K(F),fs(F,g.keyStorage)}function pl(F){h(de=>({...de,keyStorage:F})),fs(A,F),$e("ok",F==="local"?"ย้ายที่เก็บ Token ไป localStorage แล้ว":"ย้ายที่เก็บ Token ไป sessionStorage แล้ว")}function zs(){Ge.current=!1,ge.current=performance.now(),Ze.current=0;const F=de=>{const _e=de-ge.current,it=Math.min(100,_e/K1*100);if(T(it),it>15&&de-Ze.current>450&&(Ze.current=de,bt&&q0(it/100)),it>=100){if(Ge.current=!0,T(0),bt&&xu(),navigator.vibrate)try{navigator.vibrate([40,30,60])}catch{}Q(!0);return}B.current=window.requestAnimationFrame(F)};B.current=window.requestAnimationFrame(F)}function _l(F){B.current&&(window.cancelAnimationFrame(B.current),B.current=0);const de=Ge.current;T(0),F&&!de&&(bt&&Fs(),oe(!0))}async function Br(){var F;ft(!0);try{if(q.trim()){const _e=await th(q.trim());if(_e.jobs.length>0){v(_e.jobs[0]),R("ok"),W(`ซิงก์ผ่าน Twin-Star สำเร็จ (${_e.jobs[0].sourceName})`),tt(!0),$e("ok",`ดึงบรีฟใหม่ "${_e.jobs[0].title}" จาก Drive Bridge แล้ว!`);return}}const de=await Mr.syncEpisodesFromDrive();(F=de.episodes)!=null&&F.length?(c(de.episodes),m(de.sequences||[]),tt(!0),$e("ok",`ซิงก์รายการตอนจาก Drive เรียบร้อย (${de.episodes.length} ตอน)`)):$e("ok","ตรวจสอบ Drive Bridge แล้ว — ยังไม่พบบรีฟใหม่")}catch(de){$e("err",de instanceof Error?de.message:"ซิงก์บรีฟไม่สำเร็จ")}finally{ft(!1)}}function Ao(F,de){c(_e=>_e.map(it=>it.id===F?{...it,...de}:it)),Mr.updateEpisode(F,de).catch(()=>{})}async function Mn(F,de){const _e=j.shots[F];if(!_e)return{ok:!1};const it=wu(g,A);if(it)return us(`PRECHECK FAIL (Shot ${F+1})`,it),He(at=>({...at,[_e.id]:{...at[_e.id],status:"error",error:it,updatedAt:new Date().toISOString()}})),$e("err",it),{ok:!1};const ea=E.filter(at=>at.shotId===_e.id&&!at.resolved).map(at=>`[Fix at ${at.timecodeSec}s - ${at.category}]: ${at.text}`),ja=ea.length>0?{...j,shots:j.shots.map((at,_a)=>_a===F?{...at,prompt:`${at.prompt}
Revision Notes:
${ea.join(`
`)}`}:at)}:j,Ba=zr(j,u),ia=G0(Ba||{code:j.episodeCode,targetDurationSec:ho(j)},void 0,{engineId:g.engineId,clipLengthSec:Math.min(20,_e.durationSec),enableFoleyAudio:!0,enableAceStepBgm:!0,enableStrategicSilence:!1,enableAutoChaining:g.autoChainLastFrame,enableRealEsrgan1080p:!0,enableComfyLineartPass:!0,enableRife24fpsLock:!0,enableAutoQcRetake:!0}),Gs=eh(ja,F,x,g.engineId,de,g.qualityTier,{autoChainLastFrame:g.autoChainLastFrame,enableAnimeLora:g.enableAnimeLora,animeLoraStrength:g.animeLoraStrength,autoKeyframe:g.autoKeyframe,foleyEngine:g.foleyEngine});He(at=>({...at,[_e.id]:{status:"submitting",elapsedSec:0,error:void 0,updatedAt:new Date().toISOString()}}));const Qa=Date.now();try{const at=await f1(g,A,Gs,ia);us(`SUBMIT OK Shot ${F+1} (${Rr[g.mode]})`,at.raw),He(oa=>({...oa,[_e.id]:{status:"running",remoteId:at.remoteId,elapsedSec:0,updatedAt:new Date().toISOString()}}));const _a=Qa+900*1e3;for(;Date.now()<_a;){if(xt.current)return{ok:!1};await new Promise(Ia=>window.setTimeout(Ia,3e3));const oa=Math.round((Date.now()-Qa)/1e3),mt=await m1(g,A,at.remoteId);if(mt.state==="done"&&mt.videoUrl)return He(Ia=>({...Ia,[_e.id]:{status:"done",remoteId:at.remoteId,videoUrl:mt.videoUrl,lastFrameUrl:mt.lastFrameUrl||"",elapsedSec:oa,updatedAt:new Date().toISOString()}})),bt&&Ou(),{ok:!0,videoUrl:mt.videoUrl,lastFrameUrl:mt.lastFrameUrl||""};if(mt.state==="error")return He(Ia=>({...Ia,[_e.id]:{status:"error",remoteId:at.remoteId,error:mt.error||"Error",elapsedSec:oa,updatedAt:new Date().toISOString()}})),$e("err",`Shot ${F+1}: ${mt.error}`),{ok:!1};He(Ia=>({...Ia,[_e.id]:{...Ia[_e.id],status:"running",elapsedSec:oa,updatedAt:new Date().toISOString()}}))}return{ok:!1}}catch(at){const _a=at instanceof Error?at.message:String(at);return us(`ERROR Shot ${F+1}`,_a),He(oa=>({...oa,[_e.id]:{status:"error",error:_a,updatedAt:new Date().toISOString()}})),$e("err",`Shot ${F+1}: ${_a}`),{ok:!1}}}async function Bs(F){var ea;if(qe)return;xt.current=!1;const de=F>0?j.shots[F-1]:null,_e=de&&g.autoChainLastFrame&&((ea=nt[de.id])==null?void 0:ea.lastFrameUrl)||null;$e("ok",`เริ่มเรนเดอร์ Shot ${F+1}...`),(await Mn(F,_e)).ok&&$e("ok",`เรนเดอร์ Shot ${F+1} เสร็จแล้ว`)}async function ps(){const F=wu(g,A);if(F){$e("err",F);return}xt.current=!1,Ie(!0);let de=null;for(let _e=0;_e<j.shots.length&&!xt.current;_e++){const it=await Mn(_e,g.autoChainLastFrame?de:null);if(!it.ok)break;g.autoChainLastFrame&&it.lastFrameUrl&&(de=it.lastFrameUrl)}Ie(!1)}const Ir=y.useMemo(()=>j.shots.filter(F=>{var de;return!!((de=nt[F.id])!=null&&de.videoUrl)}).length,[j.shots,nt]),Ln=2*Math.PI*16,Gr=Ln*(1-st/100),Un=(Me==null?void 0:Me.passed_count)??0,Ll=(Me==null?void 0:Me.total_count)??0,Is=s.jsx(P1,{styleProfileId:x,job:j,episodes:u,sequences:p,webhookUrl:q,bridgeStatus:$,bridgeDetail:I,onChangeJob:v,onChangeWebhookUrl:Z,onChangeBridgeStatus:(F,de)=>{R(F),W(de)},onNotify:$e,onNextTab:()=>Ct("render")}),Fn=s.jsx(O1,{job:j,styleProfileId:x,wallet:se,modalEndpoint:g.endpoint||Ua,modalApiKey:A,soundEnabled:bt,effectsEnabled:Qe,onWalletUpdated:F=>{je(F),Ml(!1)},onDeductPulse:()=>{ne(F=>F+1),ml()},onOpenVaultPin:()=>Q(!0),onOpenOutputTab:()=>Ct("review"),onNotify:$e}),zn=s.jsxs("div",{ref:Nt,className:"space-y-3",children:[s.jsx(N1,{wallet:se,modalEndpoint:g.endpoint||Ua,modalApiKey:A,loading:ie,deductPulseSeq:Y,soundEnabled:bt,effectsEnabled:Qe,onRefresh:()=>{On(),Ml(!1)},onWalletUpdated:F=>{je(F),Ml(!1)},onNotify:$e}),s.jsx(L1,{usage:Ve,loading:_,effectsEnabled:Qe,onRefresh:ml})]}),Na=s.jsx(Y1,{styleProfileId:x,job:j,episodes:u,shotStates:nt,selectedReviewIndex:ve,shotNotes:E,conn:g,apiKey:A,webhookUrl:q,devMode:Tt,defaultModalEndpoint:Ua,onChangeConn:h,onChangeWebhookUrl:Z,onAppendLog:us,onSelectReviewIndex:Ae,onAttachLocalVideo:(F,de)=>{He(_e=>({..._e,[F]:{..._e[F],status:"done",videoUrl:de,updatedAt:new Date().toISOString()}})),$e("ok","แนบไฟล์วิดีโอ .mp4 ในตัวเล่นพรีวิวแล้ว")},onRegenerateShot:Bs,onAddNote:F=>{P(de=>[{...F,id:`note_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,5)}`,resolved:!1,createdAt:new Date().toISOString()},...de]),$e("ok",`เพิ่มโน้ตที่ ${F.timecodeSec}s แล้ว`)},onToggleNote:F=>{P(de=>de.map(_e=>_e.id===F?{..._e,resolved:!_e.resolved}:_e))},onDeleteNote:F=>{P(de=>de.filter(_e=>_e.id!==F))},onUpdateEpisode:Ao,onGoToRenderTab:()=>Ct("render"),onNotify:$e}),Gt=s.jsx(I1,{styleProfileId:x,job:j,episodes:u,conn:g,connStatus:X,apiKey:A,shotStates:nt,isRenderingAll:qe,rawLogs:te,devMode:Tt,onChangeConn:h,onChangeConnStatus:ae,onChangeJob:v,onChangeApiKey:ms,onSwitchKeyStorage:pl,onAppendLog:us,onClearLogs:()=>pe([]),onRenderAll:ps,onStopRender:()=>{xt.current=!0},onRenderSingleShot:Bs,onOpenReviewShot:F=>{Ae(F),Q(!1),Ct("review")},onNotify:$e});return s.jsxs("div",{"data-studio-theme":"twilight","data-effects":Qe?"on":"off",className:"font-thai-clean relative min-h-screen overflow-x-hidden bg-[#050712] text-slate-100",children:[s.jsx(j1,{effectsEnabled:Qe}),Oe&&s.jsx(E1,{progress:fe,phaseLabel:ue,done:Te,soundEnabled:bt,onFinish:()=>xe(!1)}),s.jsxs("div",{className:`relative z-10 ${Oe?"":"celestial-iris-in"}`,children:[s.jsx("header",{className:"sticky top-0 z-30 border-b border-[#38bdf8]/20 bg-[#050712]/88 backdrop-blur-xl",children:s.jsxs("div",{className:"mx-auto max-w-[560px] space-y-2 px-2.5 py-2 sm:px-3 min-[900px]:max-w-[1440px] min-[900px]:px-5",children:[s.jsxs("div",{className:"flex items-center justify-between gap-2",children:[s.jsxs("button",{type:"button",onPointerDown:zs,onPointerUp:()=>_l(!0),onPointerLeave:()=>_l(!1),onPointerCancel:()=>_l(!1),onContextMenu:F=>F.preventDefault(),title:"แตะ: Live System Check • กดค้าง 5 วิ: เปิด Hidden Engine Vault (PIN)",className:"relative flex min-w-0 select-none items-center gap-2 text-left",style:{touchAction:"none"},children:[s.jsxs("span",{className:"relative flex h-9 w-9 shrink-0 items-center justify-center",children:[s.jsx("svg",{viewBox:"0 0 38 38",className:"pointer-events-none absolute inset-0 h-full w-full -rotate-90","aria-hidden":"true",children:s.jsx("circle",{cx:"19",cy:"19",r:"16",fill:"none",stroke:st>0?"#ffd700":"transparent",strokeWidth:"2.5",strokeDasharray:Ln,strokeDashoffset:Gr})}),s.jsx(sh,{size:"xs",active:Qe,pulse:Qe})]}),s.jsxs("div",{className:"min-w-0 leading-tight",children:[s.jsxs("div",{className:"flex items-center gap-1.5",children:[s.jsx("span",{className:"font-display-arcane truncate text-xs font-bold tracking-[0.06em] text-white sm:text-sm",children:"AniDirector OS"}),s.jsxs("span",{className:"shrink-0 rounded-full border border-[#ffd700]/45 bg-[#ffd700]/12 px-1.5 py-0.5 font-mono text-[8.5px] font-bold text-[#fde68a]",children:["v",La]})]}),s.jsx("div",{className:"hidden truncate font-mono text-[9px] text-[#38bdf8]/90 sm:block",children:st>0?`HOLD FOR VAULT... ${Math.round(st)}%`:"CELESTIAL NEXUS • กดค้าง 5 วิเปิด Vault"})]})]}),s.jsxs("div",{className:"flex shrink-0 items-center gap-1",children:[s.jsxs("button",{type:"button",onClick:()=>oe(!0),"aria-label":"เปิดผลตรวจเช็กระบบจริง",className:`nexus-btn-fx inline-flex h-7 items-center gap-1 rounded-lg border px-2 font-mono text-[9.5px] font-bold sm:h-8 ${Ll>0&&Un===Ll?"border-emerald-400/50 bg-emerald-500/15 text-emerald-200":"border-amber-400/50 bg-amber-500/12 text-amber-200"}`,children:[s.jsx(wo,{className:"h-3 w-3"}),s.jsx("span",{children:Ll>0?`${Un}/${Ll}`:"LIVE"})]}),s.jsx(U1,{onNotify:$e}),s.jsx("button",{type:"button","aria-label":"เปิด/ปิดเอฟเฟกต์",onClick:()=>{const F=!Qe;St(F),$e("ok",F?"เปิดเอฟเฟกต์ Celestial Nexus แล้ว":"ปิดเอฟเฟกต์เพื่อประหยัดแบตเตอรี่แล้ว")},className:`nexus-btn-fx flex h-7 w-7 items-center justify-center rounded-lg border sm:h-8 sm:w-8 ${Qe?"border-[#ffd700]/55 bg-[#ffd700]/15 text-[#fde68a]":"border-slate-700/70 bg-black/40 text-slate-400"}`,children:s.jsx(Za,{className:"h-3 w-3 sm:h-3.5 sm:w-3.5"})}),s.jsx("button",{type:"button","aria-label":"เช็กอัปเดต",onClick:()=>G(F=>F+1),className:"nexus-btn-fx flex h-7 w-7 items-center justify-center rounded-lg border border-slate-700/70 bg-black/40 text-slate-300 sm:h-8 sm:w-8",children:s.jsx(Ja,{className:"h-3 w-3 sm:h-3.5 sm:w-3.5"})}),s.jsx("button",{type:"button","aria-label":bt?"ปิดเสียง":"เปิดเสียง",onClick:()=>{const F=!bt;U(F),Hb(F),F&&(gu(),Fs())},className:"nexus-btn-fx flex h-7 w-7 items-center justify-center rounded-lg border border-slate-700/70 bg-black/40 text-slate-300 sm:h-8 sm:w-8",children:bt?s.jsx(Ab,{className:"h-3 w-3 text-[#38bdf8] sm:h-3.5 sm:w-3.5"}):s.jsx(Tb,{className:"h-3 w-3 sm:h-3.5 sm:w-3.5"})})]})]}),s.jsx(S1,{health:Me,wallet:se,effectsEnabled:Qe,onOpenSystemCheck:()=>oe(!0),onOpenWallet:()=>{var F;window.innerWidth<900?(Ct("render"),window.setTimeout(()=>{var de;return(de=Nt.current)==null?void 0:de.scrollIntoView({behavior:"smooth",block:"center"})},220)):(F=Nt.current)==null||F.scrollIntoView({behavior:"smooth",block:"center"})}}),s.jsx("div",{className:"grid grid-cols-2 gap-1.5",children:["guardian_cats_2d","ai_short_drama_real"].map(F=>{const de=No[F],_e=x===F,[it,ea]=de.label.split("•").map(ja=>ja.trim());return s.jsxs("button",{type:"button",onClick:()=>{w(F),$e("ok",`สลับเป็นโปรไฟล์: ${de.label}`)},className:`nexus-btn-fx flex min-h-[34px] items-center justify-center gap-1.5 rounded-xl border px-2 py-1 text-center transition ${_e?F==="guardian_cats_2d"?"border-[#ffd700] bg-[#ffd700]/16 text-[#fde68a]":"border-[#38bdf8] bg-[#38bdf8]/16 text-[#e0f2fe]":"border-slate-800 bg-black/35 text-slate-400"}`,children:[s.jsx(Za,{className:"h-3 w-3 shrink-0"}),s.jsxs("span",{className:"truncate text-[10.5px] font-bold",children:[it," ",ea?`• ${ea}`:""]})]},F)})})]})}),s.jsxs("main",{className:"mx-auto hidden max-w-[1440px] gap-4 px-5 pb-14 pt-4 min-[900px]:grid min-[900px]:grid-cols-[minmax(300px,1fr)_minmax(390px,1.25fr)_minmax(330px,1fr)] min-[900px]:items-start",children:[s.jsx("section",{"aria-label":"บรีฟและช็อต",className:"min-w-0 space-y-3",children:Is}),s.jsx("section",{"aria-label":"ASTRAL OVERDRIVE และพรีวิว 9:16",className:"min-w-0 space-y-3",children:Fn}),s.jsxs("section",{"aria-label":"กระเป๋าเงิน GPU Reactor และคลังคลิป",className:"min-w-0 space-y-3",children:[zn,Na]})]}),s.jsx("main",{className:"mx-auto max-w-[560px] px-3 pb-28 pt-3 min-[900px]:hidden",children:s.jsx("div",{style:Qe?{animation:`${Rl==="forward"?"stepSlideForward":"stepSlideBack"} 0.32s cubic-bezier(0.22, 1, 0.36, 1) both`}:void 0,children:i==="import"?Is:i==="render"?s.jsxs("div",{className:"space-y-3",children:[Fn,zn]}):Na},i)}),s.jsx("nav",{"aria-label":"เมนูหลัก 3 แท็บ",className:"fixed inset-x-0 bottom-0 z-40 border-t border-[#38bdf8]/25 bg-[#050712]/94 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl min-[900px]:hidden",children:s.jsxs("div",{className:"mx-auto grid max-w-[560px] grid-cols-3 gap-1 px-2 py-1.5",children:[s.jsxs("button",{type:"button",onClick:()=>Ct("import"),className:`nexus-btn-fx flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[10px] font-bold transition ${i==="import"?"bg-[#38bdf8]/18 text-[#e0f2fe]":"text-slate-400"}`,children:[s.jsx(mu,{className:"h-4 w-4"}),s.jsx("span",{className:"truncate",children:"รับงาน & บรีฟ"})]}),s.jsxs("button",{type:"button",onClick:()=>Ct("render"),className:`nexus-btn-fx relative flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[10px] font-bold transition ${i==="render"?"bg-[#ffd700]/18 text-[#fde68a]":"text-slate-400"}`,children:[qe?s.jsx(Lt,{className:"h-4 w-4 animate-spin"}):s.jsx(Ur,{className:"h-4 w-4"}),s.jsx("span",{className:"truncate",children:"สร้างคลิป • Overdrive"})]}),s.jsxs("button",{type:"button",onClick:()=>Ct("review"),className:`nexus-btn-fx relative flex min-h-[52px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[10px] font-bold transition ${i==="review"?"bg-emerald-500/18 text-emerald-100":"text-slate-400"}`,children:[s.jsx(vo,{className:"h-4 w-4"}),s.jsx("span",{className:"truncate",children:"คลังคลิป & ส่งออก"}),Ir>0&&s.jsx("span",{className:"absolute right-3 top-1.5 rounded-full bg-emerald-400 px-1.5 font-mono text-[9px] font-bold text-slate-950",children:Ir})]})]})}),s.jsx(x1,{transition:Vt,effectsEnabled:Qe})]}),s.jsx(X1,{hasNewBrief:me,syncing:ht,soundEnabled:bt,effectsEnabled:Qe,onLongPressSync:Br,onClearNewBrief:()=>tt(!1)}),s.jsx(M1,{open:ye,health:Me,scanning:ee,onClose:()=>oe(!1),onRescan:F=>{Ml(F),ml(),On()},onCheckAppUpdate:()=>{oe(!1),G(F=>F+1)},onOpenVaultPin:()=>Q(!0)}),s.jsx(A1,{open:J,modalEndpoint:g.endpoint||Ua,modalApiKey:A,wallet:se,devMode:Tt,soundEnabled:bt,legacyRenderSlot:Gt,onClose:()=>Q(!1),onChangeModalEndpoint:F=>h(de=>({...de,endpoint:F})),onChangeModalApiKey:ms,onToggleDevMode:()=>Ol(F=>!F),onWalletUpdated:F=>{je(F),Ml(!1)},onNotify:$e}),we&&s.jsxs("div",{role:"status",className:`fixed inset-x-3 bottom-20 z-50 mx-auto flex max-w-[460px] items-center gap-2 rounded-2xl border px-3.5 py-2.5 text-xs font-semibold shadow-2xl backdrop-blur-xl min-[900px]:bottom-6 ${we.type==="ok"?"border-emerald-400/45 bg-[#061816]/95 text-emerald-100":"border-rose-400/50 bg-[#1B0910]/95 text-rose-100"}`,children:[we.type==="ok"?s.jsx(ul,{className:"h-4 w-4 shrink-0 text-emerald-300"}):s.jsx(fb,{className:"h-4 w-4 shrink-0 text-rose-300"}),s.jsx("span",{className:"min-w-0 flex-1 leading-snug",children:we.text})]}),s.jsx(v1,{soundEnabled:bt,manualCheckSeq:N,onCheckFeedback:F=>$e("ok",F)})]})}sb.createRoot(document.getElementById("root")).render(s.jsx(Zx.StrictMode,{children:s.jsx(ty,{})}));
