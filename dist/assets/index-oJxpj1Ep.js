(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))r(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function a(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(u){if(u.ep)return;u.ep=!0;const f=a(u);fetch(u.href,f)}})();function eS(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var jh={exports:{}},Wo={};var qv;function mM(){if(qv)return Wo;qv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function a(r,u,f){var h=null;if(f!==void 0&&(h=""+f),u.key!==void 0&&(h=""+u.key),"key"in u){f={};for(var d in u)d!=="key"&&(f[d]=u[d])}else f=u;return u=f.ref,{$$typeof:o,type:r,key:h,ref:u!==void 0?u:null,props:f}}return Wo.Fragment=e,Wo.jsx=a,Wo.jsxs=a,Wo}var Yv;function gM(){return Yv||(Yv=1,jh.exports=mM()),jh.exports}var Od=gM(),Zh={exports:{}},le={};var Wv;function _M(){if(Wv)return le;Wv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),_=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),S=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),M=Symbol.iterator;function b(B){return B===null||typeof B!="object"?null:(B=M&&B[M]||B["@@iterator"],typeof B=="function"?B:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},x=Object.assign,v={};function U(B,ot,J){this.props=B,this.context=ot,this.refs=v,this.updater=J||w}U.prototype.isReactComponent={},U.prototype.setState=function(B,ot){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,ot,"setState")},U.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function N(){}N.prototype=U.prototype;function A(B,ot,J){this.props=B,this.context=ot,this.refs=v,this.updater=J||w}var I=A.prototype=new N;I.constructor=A,x(I,U.prototype),I.isPureReactComponent=!0;var P=Array.isArray;function L(){}var F={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function R(B,ot,J){var at=J.ref;return{$$typeof:o,type:B,key:ot,ref:at!==void 0?at:null,props:J}}function G(B,ot){return R(B.type,ot,B.props)}function W(B){return typeof B=="object"&&B!==null&&B.$$typeof===o}function lt(B){var ot={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function(J){return ot[J]})}var ht=/\/+/g;function ut(B,ot){return typeof B=="object"&&B!==null&&B.key!=null?lt(""+B.key):ot.toString(36)}function k(B){switch(B.status){case"fulfilled":return B.value;case"rejected":throw B.reason;default:switch(typeof B.status=="string"?B.then(L,L):(B.status="pending",B.then(function(ot){B.status==="pending"&&(B.status="fulfilled",B.value=ot)},function(ot){B.status==="pending"&&(B.status="rejected",B.reason=ot)})),B.status){case"fulfilled":return B.value;case"rejected":throw B.reason}}throw B}function rt(B,ot,J,at,xt){var Nt=typeof B;(Nt==="undefined"||Nt==="boolean")&&(B=null);var At=!1;if(B===null)At=!0;else switch(Nt){case"bigint":case"string":case"number":At=!0;break;case"object":switch(B.$$typeof){case o:case e:At=!0;break;case S:return At=B._init,rt(At(B._payload),ot,J,at,xt)}}if(At)return xt=xt(B),At=at===""?"."+ut(B,0):at,P(xt)?(J="",At!=null&&(J=At.replace(ht,"$&/")+"/"),rt(xt,ot,J,"",function(H){return H})):xt!=null&&(W(xt)&&(xt=G(xt,J+(xt.key==null||B&&B.key===xt.key?"":(""+xt.key).replace(ht,"$&/")+"/")+At)),ot.push(xt)),1;At=0;var Mt=at===""?".":at+":";if(P(B))for(var Wt=0;Wt<B.length;Wt++)at=B[Wt],Nt=Mt+ut(at,Wt),At+=rt(at,ot,J,Nt,xt);else if(Wt=b(B),typeof Wt=="function")for(B=Wt.call(B),Wt=0;!(at=B.next()).done;)at=at.value,Nt=Mt+ut(at,Wt++),At+=rt(at,ot,J,Nt,xt);else if(Nt==="object"){if(typeof B.then=="function")return rt(k(B),ot,J,at,xt);throw ot=String(B),Error("Objects are not valid as a React child (found: "+(ot==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":ot)+"). If you meant to render a collection of children, use an array instead.")}return At}function Q(B,ot,J){if(B==null)return B;var at=[],xt=0;return rt(B,at,"","",function(Nt){return ot.call(J,Nt,xt++)}),at}function vt(B){if(B._status===-1){var ot=B._result,J=ot();J.then(function(at){(B._status===0||B._status===-1)&&(B._status=1,B._result=at,J.status===void 0&&(J.status="fulfilled",J.value=at))},function(at){(B._status===0||B._status===-1)&&(B._status=2,B._result=at,J.status===void 0&&(J.status="rejected",J.reason=at))}),B._status===-1&&(B._status=0,B._result=J)}if(B._status===1)return B._result.default;throw B._result}var q=typeof reportError=="function"?reportError:function(B){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ot=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof B=="object"&&B!==null&&typeof B.message=="string"?String(B.message):String(B),error:B});if(!window.dispatchEvent(ot))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",B);return}console.error(B)};function St(B){var ot=F.T,J={};J.types=ot!==null?ot.types:null,F.T=J;try{var at=B(),xt=F.S;xt!==null&&xt(J,at),typeof at=="object"&&at!==null&&typeof at.then=="function"&&at.then(L,q)}catch(Nt){q(Nt)}finally{ot!==null&&J.types!==null&&(ot.types=J.types),F.T=ot}}function Ot(B){var ot=F.T;if(ot!==null){var J=ot.types;J===null?ot.types=[B]:J.indexOf(B)===-1&&J.push(B)}else St(Ot.bind(null,B))}var Ft={map:Q,forEach:function(B,ot,J){Q(B,function(){ot.apply(this,arguments)},J)},count:function(B){var ot=0;return Q(B,function(){ot++}),ot},toArray:function(B){return Q(B,function(ot){return ot})||[]},only:function(B){if(!W(B))throw Error("React.Children.only expected to receive a single React element child.");return B}};return le.Activity=p,le.Children=Ft,le.Component=U,le.Fragment=a,le.Profiler=u,le.PureComponent=A,le.StrictMode=r,le.Suspense=_,le.ViewTransition=y,le.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=F,le.__COMPILER_RUNTIME={__proto__:null,c:function(B){return F.H.useMemoCache(B)}},le.addTransitionType=Ot,le.cache=function(B){return function(){return B.apply(null,arguments)}},le.cacheSignal=function(){return null},le.cloneElement=function(B,ot,J){if(B==null)throw Error("The argument must be a React element, but you passed "+B+".");var at=x({},B.props),xt=B.key;if(ot!=null)for(Nt in ot.key!==void 0&&(xt=""+ot.key),ot)!D.call(ot,Nt)||Nt==="key"||Nt==="__self"||Nt==="__source"||Nt==="ref"&&ot.ref===void 0||(at[Nt]=ot[Nt]);var Nt=arguments.length-2;if(Nt===1)at.children=J;else if(1<Nt){for(var At=Array(Nt),Mt=0;Mt<Nt;Mt++)At[Mt]=arguments[Mt+2];at.children=At}return R(B.type,xt,at)},le.createContext=function(B){return B={$$typeof:h,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null},B.Provider=B,B.Consumer={$$typeof:f,_context:B},B},le.createElement=function(B,ot,J){var at,xt={},Nt=null;if(ot!=null)for(at in ot.key!==void 0&&(Nt=""+ot.key),ot)D.call(ot,at)&&at!=="key"&&at!=="__self"&&at!=="__source"&&(xt[at]=ot[at]);var At=arguments.length-2;if(At===1)xt.children=J;else if(1<At){for(var Mt=Array(At),Wt=0;Wt<At;Wt++)Mt[Wt]=arguments[Wt+2];xt.children=Mt}if(B&&B.defaultProps)for(at in At=B.defaultProps,At)xt[at]===void 0&&(xt[at]=At[at]);return R(B,Nt,xt)},le.createRef=function(){return{current:null}},le.forwardRef=function(B){return{$$typeof:d,render:B}},le.isValidElement=W,le.lazy=function(B){return{$$typeof:S,_payload:{_status:-1,_result:B},_init:vt}},le.memo=function(B,ot){return{$$typeof:m,type:B,compare:ot===void 0?null:ot}},le.startTransition=St,le.unstable_useCacheRefresh=function(){return F.H.useCacheRefresh()},le.use=function(B){return F.H.use(B)},le.useActionState=function(B,ot,J){return F.H.useActionState(B,ot,J)},le.useCallback=function(B,ot){return F.H.useCallback(B,ot)},le.useContext=function(B){return F.H.useContext(B)},le.useDebugValue=function(){},le.useDeferredValue=function(B,ot){return F.H.useDeferredValue(B,ot)},le.useEffect=function(B,ot){return F.H.useEffect(B,ot)},le.useEffectEvent=function(B){return F.H.useEffectEvent(B)},le.useId=function(){return F.H.useId()},le.useImperativeHandle=function(B,ot,J){return F.H.useImperativeHandle(B,ot,J)},le.useInsertionEffect=function(B,ot){return F.H.useInsertionEffect(B,ot)},le.useLayoutEffect=function(B,ot){return F.H.useLayoutEffect(B,ot)},le.useMemo=function(B,ot){return F.H.useMemo(B,ot)},le.useOptimistic=function(B,ot){return F.H.useOptimistic(B,ot)},le.useReducer=function(B,ot,J){return F.H.useReducer(B,ot,J)},le.useRef=function(B){return F.H.useRef(B)},le.useState=function(B){return F.H.useState(B)},le.useSyncExternalStore=function(B,ot,J){return F.H.useSyncExternalStore(B,ot,J)},le.useTransition=function(){return F.H.useTransition()},le.version="19.3.1",le}var jv;function bp(){return jv||(jv=1,Zh.exports=_M()),Zh.exports}var el=bp();const vM=eS(el);var Kh={exports:{}},jo={},Qh={exports:{}},Jh={};var Zv;function SM(){return Zv||(Zv=1,(function(o){function e(k,rt){var Q=k.length;k.push(rt);t:for(;0<Q;){var vt=Q-1>>>1,q=k[vt];if(0<u(q,rt))k[vt]=rt,k[Q]=q,Q=vt;else break t}}function a(k){return k.length===0?null:k[0]}function r(k){if(k.length===0)return null;var rt=k[0],Q=k.pop();if(Q!==rt){k[0]=Q;t:for(var vt=0,q=k.length,St=q>>>1;vt<St;){var Ot=2*(vt+1)-1,Ft=k[Ot],B=Ot+1,ot=k[B];if(0>u(Ft,Q))B<q&&0>u(ot,Ft)?(k[vt]=ot,k[B]=Q,vt=B):(k[vt]=Ft,k[Ot]=Q,vt=Ot);else if(B<q&&0>u(ot,Q))k[vt]=ot,k[B]=Q,vt=B;else break t}}return rt}function u(k,rt){var Q=k.sortIndex-rt.sortIndex;return Q!==0?Q:k.id-rt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var _=[],m=[],S=1,p=null,y=3,M=!1,b=!1,w=!1,x=!1,v=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function A(k){for(var rt=a(m);rt!==null;){if(rt.callback===null)r(m);else if(rt.startTime<=k)r(m),rt.sortIndex=rt.expirationTime,e(_,rt);else break;rt=a(m)}}function I(k){if(w=!1,A(k),!b)if(a(_)!==null)b=!0,P||(P=!0,W());else{var rt=a(m);rt!==null&&ut(I,rt.startTime-k)}}var P=!1,L=-1,F=5,D=-1;function R(){return x?!0:!(o.unstable_now()-D<F)}function G(){if(x=!1,P){var k=o.unstable_now();D=k;var rt=!0;try{t:{b=!1,w&&(w=!1,U(L),L=-1),M=!0;var Q=y;try{e:{for(A(k),p=a(_);p!==null&&!(p.expirationTime>k&&R());){var vt=p.callback;if(typeof vt=="function"){p.callback=null,y=p.priorityLevel;var q=vt(p.expirationTime<=k);if(k=o.unstable_now(),typeof q=="function"){p.callback=q,A(k),rt=!0;break e}p===a(_)&&r(_),A(k)}else r(_);p=a(_)}if(p!==null)rt=!0;else{var St=a(m);St!==null&&ut(I,St.startTime-k),rt=!1}}break t}finally{p=null,y=Q,M=!1}rt=void 0}}finally{rt?W():P=!1}}}var W;if(typeof N=="function")W=function(){N(G)};else if(typeof MessageChannel<"u"){var lt=new MessageChannel,ht=lt.port2;lt.port1.onmessage=G,W=function(){ht.postMessage(null)}}else W=function(){v(G,0)};function ut(k,rt){L=v(function(){k(o.unstable_now())},rt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(k){k.callback=null},o.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):F=0<k?Math.floor(1e3/k):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(k){switch(y){case 1:case 2:case 3:var rt=3;break;default:rt=y}var Q=y;y=rt;try{return k()}finally{y=Q}},o.unstable_requestPaint=function(){x=!0},o.unstable_runWithPriority=function(k,rt){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var Q=y;y=k;try{return rt()}finally{y=Q}},o.unstable_scheduleCallback=function(k,rt,Q){var vt=o.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?vt+Q:vt):Q=vt,k){case 1:var q=-1;break;case 2:q=250;break;case 5:q=1073741823;break;case 4:q=1e4;break;default:q=5e3}return q=Q+q,k={id:S++,callback:rt,priorityLevel:k,startTime:Q,expirationTime:q,sortIndex:-1},Q>vt?(k.sortIndex=Q,e(m,k),a(_)===null&&k===a(m)&&(w?(U(L),L=-1):w=!0,ut(I,Q-vt))):(k.sortIndex=q,e(_,k),b||M||(b=!0,P||(P=!0,W()))),k},o.unstable_shouldYield=R,o.unstable_wrapCallback=function(k){var rt=y;return function(){var Q=y;y=rt;try{return k.apply(this,arguments)}finally{y=Q}}}})(Jh)),Jh}var Kv;function yM(){return Kv||(Kv=1,Qh.exports=SM()),Qh.exports}var $h={exports:{}},Cn={};var Qv;function xM(){if(Qv)return Cn;Qv=1;var o=bp();function e(S){var p="https://react.dev/errors/"+S;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)p+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+S+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var r={d:{f:a,r:function(){throw Error(e(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(S,p,y){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===h?h:""+M,children:S,containerInfo:p,implementation:y}}var _=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(S,p){if(S==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Cn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Cn.browser=function(S){return{$$typeof:f,_reason:S}},Cn.createPortal=function(S,p){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(e(299));return d(S,p,null,y)},Cn.flushSync=function(S){var p=_.T,y=r.p;try{if(_.T=null,r.p=2,S)return S()}finally{_.T=p,r.p=y,r.d.f()}},Cn.preconnect=function(S,p){typeof S=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,r.d.C(S,p))},Cn.prefetchDNS=function(S){typeof S=="string"&&r.d.D(S)},Cn.preinit=function(S,p){if(typeof S=="string"&&p&&typeof p.as=="string"){var y=p.as,M=m(y,p.crossOrigin),b=typeof p.integrity=="string"?p.integrity:void 0,w=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;y==="style"?r.d.S(S,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:M,integrity:b,fetchPriority:w}):y==="script"&&r.d.X(S,{crossOrigin:M,integrity:b,fetchPriority:w,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Cn.preinitModule=function(S,p){if(typeof S=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var y=m(p.as,p.crossOrigin);r.d.M(S,{crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}}else p==null&&r.d.M(S)},Cn.preload=function(S,p){if(typeof S=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var y=p.as,M=m(y,p.crossOrigin);r.d.L(S,y,{crossOrigin:M,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Cn.preloadModule=function(S,p){if(typeof S=="string")if(p){var y=m(p.as,p.crossOrigin);r.d.m(S,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:y,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0})}else r.d.m(S)},Cn.requestFormReset=function(S){r.d.r(S)},Cn.unstable_batchedUpdates=function(S,p){return S(p)},Cn.useFormState=function(S,p,y){return _.H.useFormState(S,p,y)},Cn.useFormStatus=function(){return _.H.useHostTransitionStatus()},Cn.version="19.3.1",Cn}var Jv;function MM(){if(Jv)return $h.exports;Jv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),$h.exports=xM(),$h.exports}var $v;function EM(){if($v)return jo;$v=1;var o=yM(),e=bp(),a=MM();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)n+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,i=n;i&&!i.alternate;)n=i,(n.flags&4098)!==0&&(t=n.return),i=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function _(t){if(f(t)!==t)throw Error(r(188))}function m(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var i=t,s=n;;){var l=i.return;if(l===null)break;var c=l.alternate;if(c===null){if(s=l.return,s!==null){i=s;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===i)return _(l),t;if(c===s)return _(l),n;c=c.sibling}throw Error(r(188))}if(i.return!==s.return)i=l,s=c;else{for(var g=!1,E=l.child;E;){if(E===i){g=!0,i=l,s=c;break}if(E===s){g=!0,s=l,i=c;break}E=E.sibling}if(!g){for(E=c.child;E;){if(E===i){g=!0,i=c,s=l;break}if(E===s){g=!0,s=c,i=l;break}E=E.sibling}if(!g)throw Error(r(189))}}if(i.alternate!==s)throw Error(r(190))}if(i.tag!==3)throw Error(r(188));return i.stateNode.current===i?t:n}function S(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=S(t),n!==null)return n;t=t.sibling}return null}function p(t,n,i,s,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,s,l,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&p(t.child,n,i,s,l,c))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function b(t){var n=[null,null],i=y(t);return i===null||w(n,t,i.child,{foundSelf:!1}),n}function w(t,n,i,s){for(;i!==null;){if(i===n)s.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(s.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&w(t,n,i.child,s))return!0;i=i.sibling}return!1}function x(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var v=null,U=null;function N(t,n,i){return t===i?!0:t===n?(v=t,!0):!1}function A(t,n,i){return t===i?(U=t,!1):t===n?(U!==null&&(v=t),!0):!1}function I(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function P(t,n,i){for(var s=0,l=t;l;l=i(l))s++;l=0;for(var c=n;c;c=i(c))l++;for(;0<s-l;)t=i(t),s--;for(;0<l-s;)n=i(n),l--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=i(t),n=i(n)}return null}var L=Object.assign,F=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),W=Symbol.for("react.strict_mode"),lt=Symbol.for("react.profiler"),ht=Symbol.for("react.consumer"),ut=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),rt=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),vt=Symbol.for("react.memo"),q=Symbol.for("react.lazy"),St=Symbol.for("react.activity"),Ot=Symbol.for("react.legacy_hidden"),Ft=Symbol.for("react.memo_cache_sentinel"),B=Symbol.for("react.view_transition"),ot=Symbol.for("react.recoverable"),J=Symbol.iterator;function at(t){return t===null||typeof t!="object"?null:(t=J&&t[J]||t["@@iterator"],typeof t=="function"?t:null)}var xt=Symbol.for("react.client.reference");function Nt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===xt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case G:return"Fragment";case lt:return"Profiler";case W:return"StrictMode";case rt:return"Suspense";case Q:return"SuspenseList";case St:return"Activity";case B:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case R:return"Portal";case ut:return t.displayName||"Context";case ht:return(t._context.displayName||"Context")+".Consumer";case k:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case vt:return n=t.displayName||null,n!==null?n:Nt(t.type)||"Memo";case q:n=t._payload,t=t._init;try{return Nt(t(n))}catch{}}return null}var At=Array.isArray,Mt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Wt=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,H={pending:!1,data:null,method:null,action:null},Fe=[],re=-1;function Jt(t){return{current:t}}function Lt(t){0>re||(t.current=Fe[re],Fe[re]=null,re--)}function ae(t,n){re++,Fe[re]=t.current,t.current=n}var Gt=Jt(null),oe=Jt(null),ke=Jt(null),Ye=Jt(null);function O(t,n){switch(ae(ke,n),ae(oe,t),ae(Gt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?tv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=tv(n),t=ev(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Lt(Gt),ae(Gt,t)}function T(){Lt(Gt),Lt(oe),Lt(ke)}function it(t){var n=t.memoizedState;n!==null&&(Cr._currentValue=n.memoizedState,ae(Ye,t)),n=Gt.current;var i=ev(n,t.type);n!==i&&(ae(oe,t),ae(Gt,i))}function mt(t){oe.current===t&&(Lt(Gt),Lt(oe)),Ye.current===t&&(Lt(Ye),Cr._currentValue=H)}var yt,dt;function kt(t){if(yt===void 0)try{throw Error()}catch(i){var n=i.stack.trim().match(/\n( *(at )?)/);yt=n&&n[1]||"",dt=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+yt+t+dt}var Ct=!1;function Zt(t,n){if(!t||Ct)return"";Ct=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var gt=function(){throw Error()};if(Object.defineProperty(gt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(gt,[])}catch(Ut){var Y=Ut}Reflect.construct(t,[],gt)}else{try{gt.call()}catch(Ut){Y=Ut}gt=!1;try{var nt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),gt=!0,new t}finally{gt&&(nt!==void 0?Object.defineProperty(t.prototype,"props",nt):delete t.prototype.props)}}}else{try{throw Error()}catch(Ut){Y=Ut}(gt=t())&&typeof gt.catch=="function"&&gt.catch(function(){})}}catch(Ut){if(Ut&&Y&&typeof Ut.stack=="string")return[Ut.stack,Y.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=s.DetermineComponentFrameRoot(),g=c[0],E=c[1];if(g&&E){var z=g.split(`
`),Z=E.split(`
`);for(l=s=0;s<z.length&&!z[s].includes("DetermineComponentFrameRoot");)s++;for(;l<Z.length&&!Z[l].includes("DetermineComponentFrameRoot");)l++;if(s===z.length||l===Z.length)for(s=z.length-1,l=Z.length-1;1<=s&&0<=l&&z[s]!==Z[l];)l--;for(;1<=s&&0<=l;s--,l--)if(z[s]!==Z[l]){if(s!==1||l!==1)do if(s--,l--,0>l||z[s]!==Z[l]){var st=`
`+z[s].replace(" at new "," at ");return t.displayName&&st.includes("<anonymous>")&&(st=st.replace("<anonymous>",t.displayName)),st}while(1<=s&&0<=l);break}}}finally{Ct=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?kt(i):""}function Qt(t,n){switch(t.tag){case 26:case 27:case 5:return kt(t.type);case 16:return kt("Lazy");case 13:return t.child!==n&&n!==null?kt("Suspense Fallback"):kt("Suspense");case 19:return kt("SuspenseList");case 0:case 15:return Zt(t.type,!1);case 11:return Zt(t.type.render,!1);case 1:return Zt(t.type,!0);case 31:return kt("Activity");case 30:return kt("ViewTransition");default:return""}}function bt(t){try{var n="",i=null;do n+=Qt(t,i),i=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var Pt=Object.prototype.hasOwnProperty,ie=o.unstable_scheduleCallback,Kt=o.unstable_cancelCallback,zt=o.unstable_shouldYield,ce=o.unstable_requestPaint,X=o.unstable_now,Rt=o.unstable_getCurrentPriorityLevel,Dt=o.unstable_ImmediatePriority,Xt=o.unstable_UserBlockingPriority,Et=o.unstable_NormalPriority,_t=o.unstable_LowPriority,jt=o.unstable_IdlePriority,ue=o.log,He=o.unstable_setDisableYieldValue,ye=null,Je=null;function dn(t){if(typeof ue=="function"&&He(t),Je&&typeof Je.setStrictMode=="function")try{Je.setStrictMode(ye,t)}catch{}}var wn=Math.clz32?Math.clz32:pl,Ki=Math.log,no=Math.LN2;function pl(t){return t>>>=0,t===0?32:31-(Ki(t)/no|0)|0}var rs=256,Qi=262144,os=4194304;function li(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ls(t,n,i){var s=t.pendingLanes;if(s===0)return 0;var l=0,c=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var E=s&134217727;return E!==0?(s=E&~c,s!==0?l=li(s):(g&=E,g!==0?l=li(g):i||(i=E&~t,i!==0&&(l=li(i))))):(E=s&~c,E!==0?l=li(E):g!==0?l=li(g):i||(i=s&~t,i!==0&&(l=li(i)))),l===0?0:n!==0&&n!==l&&(n&c)===0&&(c=l&-l,i=n&-n,c>=i||c===32&&(i&4194048)!==0)?n:l}function xa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function ml(t,n){(n&8)!==0&&(n|=n&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=n;0<i;){var s=31-wn(i),l=1<<s;n|=t[s],i&=~l}return n}function xc(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gl(){var t=os;return os<<=1,(os&62914560)===0&&(os=4194304),t}function io(t){for(var n=[],i=0;31>i;i++)n.push(t);return n}function us(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Mc(t,n,i,s,l,c){var g=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var E=t.entanglements,z=t.expirationTimes,Z=t.hiddenUpdates;for(i=g&~i;0<i;){var st=31-wn(i),gt=1<<st;E[st]=0,z[st]=-1;var Y=Z[st];if(Y!==null)for(Z[st]=null,st=0;st<Y.length;st++){var nt=Y[st];nt!==null&&(nt.lane&=-536870913)}i&=~gt}s!==0&&C(t,s,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(g&~n))}function C(t,n,i){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-wn(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|i&261930}function $(t,n){var i=t.entangledLanes|=n;for(t=t.entanglements;i;){var s=31-wn(i),l=1<<s;l&n|t[s]&n&&(t[s]|=n),i&=~l}}function ct(t,n){var i=n&-n;return i=(i&42)!==0?1:ft(i),(i&(t.suspendedLanes|n))!==0?0:i}function ft(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function tt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Tt(){var t=Wt.p;return t!==0?t:(t=window.event,t===void 0?32:Bv(t.type))}function It(t,n){var i=Wt.p;try{return Wt.p=t,n()}finally{Wt.p=i}}var Ht=Math.random().toString(36).slice(2),wt="__reactFiber$"+Ht,qt="__reactProps$"+Ht,ne="__reactContainer$"+Ht,te="__reactEvents$"+Ht,_e="__reactListeners$"+Ht,Oe="__reactHandles$"+Ht,Ke="__reactResources$"+Ht,Ne="__reactMarker$"+Ht,Ae="__reactLoad$"+Ht;function ee(t){delete t[wt],delete t[qt],delete t[_e],delete t[Oe]}function Ue(t){var n;if(n=t[wt])return n;for(var i=t.parentNode;i;){if(n=i[ne]||i[wt]){if(i=n.alternate,n.child!==null||i!==null&&i.child!==null)for(t=vv(t);t!==null;){if(i=t[wt])return i;t=vv(t)}return n}t=i,i=t.parentNode}return null}function me(t){if(t=t[wt]||t[ne]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function pn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function Kn(t){var n=t[Ke];return n||(n=t[Ke]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Re(t){t[Ne]=!0}function Ma(t){t[Ae]=void 0}var We=new Set,On={};function on(t,n){en(t,n),en(t+"Capture",n)}function en(t,n){for(On[t]=n,t=0;t<n.length;t++)We.add(n[t])}var Dn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),qs={},Li={};function OS(t){return Pt.call(Li,t)?!0:Pt.call(qs,t)?!1:Dn.test(t)?Li[t]=!0:(qs[t]=!0,!1)}var Ce=!1;function Hp(){var t=Ce;return Ce=!1,t}function _l(t,n,i){if(OS(n))if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,i)}}function vl(t,n,i){if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,i)}}function Ji(t,n,i,s){if(s===null)t.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(n,i,s)}}function Qn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Gp(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function PS(t,n,i){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,c=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(g){i=""+g,c.call(this,g)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return i},setValue:function(g){i=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Ec(t){if(!t._valueTracker){var n=Gp(t)?"checked":"value";t._valueTracker=PS(t,n,""+t[n])}}function Vp(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var i=n.getValue(),s="";return t&&(s=Gp(t)?t.checked?"true":"false":t.value),t=s,t!==i?(n.setValue(t),!0):!1}var zS=/[\n"\\]/g;function ui(t){return t.replace(zS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Tc(t,n,i,s,l,c,g,E){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Qn(n)):t.value!==""+Qn(n)&&(t.value=""+Qn(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?bc(t,Qn(t.value)):bc(t,Qn(n)):i!=null?bc(t,Qn(i)):s!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+Qn(E):t.removeAttribute("name")}function Xp(t,n,i,s,l,c,g,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||i!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){Ec(t);return}i=i!=null?""+Qn(i):"",n=n!=null?""+Qn(n):i,E||n===t.value||(t.value=n),t.defaultValue=n}s=s??l,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=E?t.checked:!!s,t.defaultChecked=!!s,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),Ec(t)}function bc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function Ys(t,n,i,s){if(t=t.options,n){n={};for(var l=0;l<i.length;l++)n["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=n.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&s&&(t[i].defaultSelected=!0)}else{for(i=""+Qn(i),n=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,s&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function kp(t,n,i){if(n!=null&&(n=""+Qn(n),n!==t.value&&(t.value=n),i==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=i!=null?""+Qn(i):""}function qp(t,n,i,s){if(n==null){if(s!=null){if(i!=null)throw Error(r(92));if(At(s)){if(1<s.length)throw Error(r(93));s=s[0]}i=s}i==null&&(i=""),n=i}i=Qn(n),t.defaultValue=i,s=t.textContent,s===i&&s!==""&&s!==null&&(t.value=s),Ec(t)}function Ws(t,n){if(n){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=n;return}}t.textContent=n}var IS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Yp(t,n,i){var s=n.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,i):typeof i!="number"||i===0||IS.has(n)?n==="float"?t.cssFloat=i:t[n]=(""+i).trim():t[n]=i+"px"}function Wp(t,n,i){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,i!=null){for(var s in i)!i.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",Ce=!0);for(var l in n)s=n[l],n.hasOwnProperty(l)&&i[l]!==s&&(Yp(t,l,s),Ce=!0)}else for(var c in n)n.hasOwnProperty(c)&&Yp(t,c,n[c])}function Ac(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var BS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),FS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Sl(t){return FS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Oi(){}var Rc=null;function Cc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var js=null,Zs=null;function jp(t){var n=me(t);if(n&&(t=n.stateNode)){var i=t[qt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Tc(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),n=i.name,i.type==="radio"&&n!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+ui(""+n)+'"][type="radio"]'),n=0;n<i.length;n++){var s=i[n];if(s!==t&&s.form===t.form){var l=s[qt]||null;if(!l)throw Error(r(90));Tc(s,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<i.length;n++)s=i[n],s.form===t.form&&Vp(s)}break t;case"textarea":kp(t,i.value,i.defaultValue);break t;case"select":n=i.value,n!=null&&Ys(t,!!i.multiple,n,!1)}}}var wc=!1;function Zp(t,n,i){if(wc)return t(n,i);wc=!0;try{var s=t(n);return s}finally{if(wc=!1,(js!==null||Zs!==null)&&(Su(),js&&(n=js,t=Zs,Zs=js=null,jp(n),t)))for(n=0;n<t.length;n++)jp(t[n])}}function ao(t,n){var i=t.stateNode;if(i===null)return null;var s=i[qt]||null;if(s===null)return null;i=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(r(231,n,typeof i));return i}var $i=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Dc=!1;if($i)try{var so={};Object.defineProperty(so,"passive",{get:function(){Dc=!0}}),window.addEventListener("test",so,so),window.removeEventListener("test",so,so)}catch{Dc=!1}var Ea=null,Nc=null,yl=null;function Kp(){if(yl)return yl;var t,n=Nc,i=n.length,s,l="value"in Ea?Ea.value:Ea.textContent,c=l.length;for(t=0;t<i&&n[t]===l[t];t++);var g=i-t;for(s=1;s<=g&&n[i-s]===l[c-s];s++);return yl=l.slice(t,1<s?1-s:void 0)}function xl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Ml(){return!0}function Qp(){return!1}function Pn(t){function n(i,s,l,c,g){this._reactName=i,this._targetInst=l,this.type=s,this.nativeEvent=c,this.target=g,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(i=t[E],this[E]=i?i(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Ml:Qp,this.isPropagationStopped=Qp,this}return L(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=Ml)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=Ml)},persist:function(){},isPersistent:Ml}),n}var Ta={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},El=Pn(Ta),ro=L({},Ta,{view:0,detail:0}),HS=Pn(ro),Uc,Lc,oo,Tl=L({},ro,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Pc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==oo&&(oo&&t.type==="mousemove"?(Uc=t.screenX-oo.screenX,Lc=t.screenY-oo.screenY):Lc=Uc=0,oo=t),Uc)},movementY:function(t){return"movementY"in t?t.movementY:Lc}}),Jp=Pn(Tl),GS=L({},Tl,{dataTransfer:0}),VS=Pn(GS),XS=L({},ro,{relatedTarget:0}),Oc=Pn(XS),kS=L({},Ta,{animationName:0,elapsedTime:0,pseudoElement:0}),qS=Pn(kS),YS=L({},Ta,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),WS=Pn(YS),jS=L({},Ta,{data:0}),$p=Pn(jS),ZS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},KS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},QS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function JS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=QS[t])?!!n[t]:!1}function Pc(){return JS}var $S=L({},ro,{key:function(t){if(t.key){var n=ZS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=xl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?KS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Pc,charCode:function(t){return t.type==="keypress"?xl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?xl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ty=Pn($S),ey=L({},Tl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),tm=Pn(ey),ny=L({},Ta,{submitter:0}),iy=Pn(ny),ay=L({},ro,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Pc}),sy=Pn(ay),ry=L({},Ta,{propertyName:0,elapsedTime:0,pseudoElement:0}),oy=Pn(ry),ly=L({},Tl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),uy=Pn(ly),cy=L({},Ta,{newState:0,oldState:0,source:0}),fy=Pn(cy),hy=[9,13,27,32],zc=$i&&"CompositionEvent"in window,lo=null;$i&&"documentMode"in document&&(lo=document.documentMode);var dy=$i&&"TextEvent"in window&&!lo,em=$i&&(!zc||lo&&8<lo&&11>=lo),nm=" ",im=!1;function am(t,n){switch(t){case"keyup":return hy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function sm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ks=!1;function py(t,n){switch(t){case"compositionend":return sm(n);case"keypress":return n.which!==32?null:(im=!0,nm);case"textInput":return t=n.data,t===nm&&im?null:t;default:return null}}function my(t,n){if(Ks)return t==="compositionend"||!zc&&am(t,n)?(t=Kp(),yl=Nc=Ea=null,Ks=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return em&&n.locale!=="ko"?null:n.data;default:return null}}var gy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function rm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!gy[t.type]:n==="textarea"}function om(t,n,i,s){js?Zs?Zs.push(s):Zs=[s]:js=s,n=bu(n,"onChange"),0<n.length&&(i=new El("onChange","change",null,i,s),t.push({event:i,listeners:n}))}var uo=null,co=null;function _y(t){j_(t,0)}function bl(t){var n=pn(t);if(Vp(n))return t}function lm(t,n){if(t==="change")return n}var um=!1;if($i){var Ic;if($i){var Bc="oninput"in document;if(!Bc){var cm=document.createElement("div");cm.setAttribute("oninput","return;"),Bc=typeof cm.oninput=="function"}Ic=Bc}else Ic=!1;um=Ic&&(!document.documentMode||9<document.documentMode)}function fm(){uo&&(uo.detachEvent("onpropertychange",hm),co=uo=null)}function hm(t){if(t.propertyName==="value"&&bl(co)){var n=[];om(n,co,t,Cc(t)),Zp(_y,n)}}function vy(t,n,i){t==="focusin"?(fm(),uo=n,co=i,uo.attachEvent("onpropertychange",hm)):t==="focusout"&&fm()}function Sy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return bl(co)}function yy(t,n){if(t==="click")return bl(n)}function xy(t,n){if(t==="input"||t==="change")return bl(n)}function My(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var Jn=typeof Object.is=="function"?Object.is:My;function fo(t,n){if(Jn(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var i=Object.keys(t),s=Object.keys(n);if(i.length!==s.length)return!1;for(s=0;s<i.length;s++){var l=i[s];if(!Pt.call(n,l)||!Jn(t[l],n[l]))return!1}return!0}function Fc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function dm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function pm(t,n){var i=dm(t);t=0;for(var s;i;){if(i.nodeType===3){if(s=t+i.textContent.length,t<=n&&s>=n)return{node:i,offset:n-t};t=s}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=dm(i)}}function mm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?mm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function gm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Fc(t.document);n instanceof t.HTMLIFrameElement;){try{var i=typeof n.contentWindow.location.href=="string"}catch{i=!1}if(i)t=n.contentWindow;else break;n=Fc(t.document)}return n}function Hc(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Ey=$i&&"documentMode"in document&&11>=document.documentMode,Qs=null,Gc=null,ho=null,Vc=!1;function _m(t,n,i){var s=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Vc||Qs==null||Qs!==Fc(s)||(s=Qs,"selectionStart"in s&&Hc(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),ho&&fo(ho,s)||(ho=s,s=bu(Gc,"onSelect"),0<s.length&&(n=new El("onSelect","select",null,n,i),t.push({event:n,listeners:s}),n.target=Qs)))}function cs(t,n){var i={};return i[t.toLowerCase()]=n.toLowerCase(),i["Webkit"+t]="webkit"+n,i["Moz"+t]="moz"+n,i}var Js={animationend:cs("Animation","AnimationEnd"),animationiteration:cs("Animation","AnimationIteration"),animationstart:cs("Animation","AnimationStart"),transitionrun:cs("Transition","TransitionRun"),transitionstart:cs("Transition","TransitionStart"),transitioncancel:cs("Transition","TransitionCancel"),transitionend:cs("Transition","TransitionEnd")},Xc={},vm={};$i&&(vm=document.createElement("div").style,"AnimationEvent"in window||(delete Js.animationend.animation,delete Js.animationiteration.animation,delete Js.animationstart.animation),"TransitionEvent"in window||delete Js.transitionend.transition);function fs(t){if(Xc[t])return Xc[t];if(!Js[t])return t;var n=Js[t],i;for(i in n)if(n.hasOwnProperty(i)&&i in vm)return Xc[t]=n[i];return t}var Sm=fs("animationend"),ym=fs("animationiteration"),xm=fs("animationstart"),Ty=fs("transitionrun"),by=fs("transitionstart"),Ay=fs("transitioncancel"),Mm=fs("transitionend"),Em=new Map,kc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");kc.push("scrollEnd");function yi(t,n){Em.set(t,n),on(n,[t])}var Ry=0;function ta(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ti.identifierPrefix;var i=Ry++;return t="_"+t+"t_"+i.toString(32)+"_",n.autoName=t}function Tm(t){if(t==null||typeof t=="string")return t;var n=null,i=vr;if(i!==null)for(var s=0;s<i.length;s++){var l=t[i[s]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function ea(t,n){return t=Tm(t),n=Tm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Al=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ci=[],$s=0,qc=0;function Rl(){for(var t=$s,n=qc=$s=0;n<t;){var i=ci[n];ci[n++]=null;var s=ci[n];ci[n++]=null;var l=ci[n];ci[n++]=null;var c=ci[n];if(ci[n++]=null,s!==null&&l!==null){var g=s.pending;g===null?l.next=l:(l.next=g.next,g.next=l),s.pending=l}c!==0&&bm(i,l,c)}}function Cl(t,n,i,s){ci[$s++]=t,ci[$s++]=n,ci[$s++]=i,ci[$s++]=s,qc|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function Yc(t,n,i,s){return Cl(t,n,i,s),wl(t)}function hs(t,n){return Cl(t,null,null,n),wl(t)}function bm(t,n,i){t.lanes|=i;var s=t.alternate;s!==null&&(s.lanes|=i);for(var l=!1,c=t.return;c!==null;)c.childLanes|=i,s=c.alternate,s!==null&&(s.childLanes|=i),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&n!==null&&(l=31-wn(i),t=c.hiddenUpdates,s=t[l],s===null?t[l]=[n]:s.push(n),n.lane=i|536870912),c):null}function wl(t){if(50<Po)throw Po=0,vu=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var tr={};function Cy(t,n,i,s){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Gn(t,n,i,s){return new Cy(t,n,i,s)}function Wc(t){return t=t.prototype,!(!t||!t.isReactComponent)}function na(t,n){var i=t.alternate;return i===null?(i=Gn(t.tag,n,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=n,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,n=t.dependencies,i.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function Am(t,n){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,n=i.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Dl(t,n,i,s,l,c){var g=0;if(s=t,typeof s=="function")Wc(s)&&(g=1);else if(typeof s=="string")g=nM(t,i,Gt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case St:return t=Gn(31,i,n,l),t.elementType=St,t.lanes=c,t;case G:return ds(i.children,l,c,n);case W:g=8,l|=24;break;case lt:return t=Gn(12,i,n,l|2),t.elementType=lt,t.lanes=c,t;case rt:return t=Gn(13,i,n,l),t.elementType=rt,t.lanes=c,t;case Q:return t=Gn(19,i,n,l),t.elementType=Q,t.lanes=c,t;case Ot:case B:return t=l|32,t=Gn(30,i,n,t),t.elementType=B,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case ut:g=10;break t;case ht:g=9;break t;case k:g=11;break t;case vt:g=14;break t;case q:g=16,s=null;break t}g=29,i=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Gn(g,i,n,l),n.elementType=t,n.type=s,n.lanes=c,n}function ds(t,n,i,s){return t=Gn(7,t,s,n),t.lanes=i,t}function jc(t,n,i){return t=Gn(6,t,null,n),t.lanes=i,t}function Rm(t){var n=Gn(18,null,null,0);return n.stateNode=t,n}function Zc(t,n,i){return n=Gn(4,t.children!==null?t.children:[],t.key,n),n.lanes=i,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Cm=new WeakMap;function fi(t,n){if(typeof t=="object"&&t!==null){var i=Cm.get(t);return i!==void 0?i:(n={value:t,source:n,stack:bt(n)},Cm.set(t,n),n)}return{value:t,source:n,stack:bt(n)}}var er=[],nr=0,Nl=null,po=0,hi=[],di=0,ba=null,Pi=1,zi="";function ia(t,n){er[nr++]=po,er[nr++]=Nl,Nl=t,po=n}function wm(t,n,i){hi[di++]=Pi,hi[di++]=zi,hi[di++]=ba,ba=t;var s=Pi;t=zi;var l=32-wn(s)-1;s&=~(1<<l),i+=1;var c=32-wn(n)+l;if(30<c){var g=l-l%5;c=(s&(1<<g)-1).toString(32),s>>=g,l-=g,Pi=1<<32-wn(n)+l|i<<l|s,zi=c+t}else Pi=1<<c|i<<l|s,zi=t}function Ul(t){t.return!==null&&(ia(t,1),wm(t,1,0))}function Kc(t){for(;t===Nl;)Nl=er[--nr],er[nr]=null,po=er[--nr],er[nr]=null;for(;t===ba;)ba=hi[--di],hi[di]=null,zi=hi[--di],hi[di]=null,Pi=hi[--di],hi[di]=null}function Dm(t,n){hi[di++]=Pi,hi[di++]=zi,hi[di++]=ba,Pi=n.id,zi=n.overflow,ba=t}var Sn=null,je=null,ge=!1,Aa=null,pi=!1,Qc=Error(r(519));function Ra(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw mo(fi(n,t)),Qc}function Nm(t){var n=t.stateNode,i=t.type,s=t.memoizedProps;switch(n[wt]=t,n[qt]=s,i){case"dialog":Se("cancel",n),Se("close",n);break;case"iframe":case"object":case"embed":Se("load",n);break;case"video":case"audio":for(i=0;i<Io.length;i++)Se(Io[i],n);break;case"source":Se("error",n);break;case"img":case"image":case"link":Se("error",n),Se("load",n);break;case"details":Se("toggle",n);break;case"input":Se("invalid",n),Xp(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Se("invalid",n);break;case"textarea":Se("invalid",n),qp(n,s.value,s.defaultValue,s.children)}i=s.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||n.textContent===""+i||s.suppressHydrationWarning===!0||J_(n.textContent,i)?(s.popover!=null&&(Se("beforetoggle",n),Se("toggle",n)),s.onScroll!=null&&Se("scroll",n),s.onScrollEnd!=null&&Se("scrollend",n),s.onClick!=null&&(n.onclick=Oi),n=!0):n=!1,n||Ra(t,!0)}function Ll(t){for(Sn=t.return;Sn;)switch(Sn.tag){case 5:case 31:case 13:pi=!1;return;case 27:case 3:pi=!0;return;default:Sn=Sn.return}}function ir(t){if(t!==Sn)return!1;if(!ge)return Ll(t),ge=!0,!1;var n=t.tag,i;if((i=n!==3&&n!==27)&&((i=n===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Ch(t.type,t.memoizedProps)),i=!i),i&&je&&Ra(t),Ll(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));je=_v(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));je=_v(t)}else n===27?(n=je,Xa(t.type)?(t=Ih,Ih=null,je=t):je=n):je=Sn?gi(t.stateNode.nextSibling):null;return!0}function ps(){je=Sn=null,ge=!1}function Jc(){var t=Aa;return t!==null&&(kn===null?kn=t:kn.push.apply(kn,t),Aa=null),t}function mo(t){Aa===null?Aa=[t]:Aa.push(t)}var $c=Jt(null),ms=null,aa=null;function Ca(t,n,i){ae($c,n._currentValue),n._currentValue=i}function sa(t){t._currentValue=$c.current,Lt($c)}function Ol(t,n,i){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===i)break;t=t.return}}function tf(t,n,i,s){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var g=l.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=l;for(var z=0;z<n.length;z++)if(E.context===n[z]){c.lanes|=i,E=c.alternate,E!==null&&(E.lanes|=i),Ol(c.return,i,t),s||(g=null);break t}c=E.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(r(341));g.lanes|=i,c=g.alternate,c!==null&&(c.lanes|=i),Ol(g,i,t),g=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,g=l.alternate,g!==null&&(g.lanes|=i),Ol(l.return,i,t),g=l.child,g=g!==null?g.sibling:null):g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===t){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function gs(t,n,i,s){t=null;for(var l=n,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(r(387));if(g=g.memoizedProps,g!==null){var E=l.type;Jn(l.pendingProps.value,g.value)||(t!==null?t.push(E):t=[E])}}else if(l===Ye.current){if(g=l.alternate,g===null)throw Error(r(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Cr):t=[Cr])}l=l.return}return t!==null&&tf(n,t,i,s),n.flags|=262144,t!==null}function Pl(t){for(t=t.firstContext;t!==null;){if(!Jn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function _s(t){ms=t,aa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function En(t){return Um(ms,t)}function zl(t,n){return ms===null&&_s(t),Um(t,n)}function Um(t,n){var i=n._currentValue;if(n={context:n,memoizedValue:i,next:null},aa===null){if(t===null)throw Error(r(308));aa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else aa=aa.next=n;return i}var wy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(i,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(i){return i()})}},Dy=o.unstable_scheduleCallback,Ny=o.unstable_NormalPriority,ln={$$typeof:ut,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ef(){return{controller:new wy,data:new Map,refCount:0}}function go(t){t.refCount--,t.refCount===0&&Dy(Ny,function(){t.controller.abort()})}function Lm(t,n){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];i.indexOf(s)===-1&&i.push(s)}}}var _o=null;function Uy(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var vo=null,nf=0,vs=0,ar=null;function Ly(t,n){if(vo===null){var i=vo=[];nf=0,vs=Sh(),ar={status:"pending",value:void 0,then:function(s){i.push(s)}}}return nf++,n.then(Om,Om),n}function Om(){if(--nf===0&&(_o=null,vo!==null)){ar!==null&&(ar.status="fulfilled");var t=vo;vo=null,vs=0,ar=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function Oy(t,n){var i=[],s={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var l=0;l<i.length;l++)(0,i[l])(n)},function(l){for(s.status="rejected",s.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),s}var Pm=Mt.S;Mt.S=function(t,n){if(R_=X(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Ly(t,n),_o!==null)for(var i=Mr;i!==null;)Lm(i,_o),i=i.next;if(i=t.types,i!==null){for(var s=Mr;s!==null;)Lm(s,i),s=s.next;if(vs!==0){s=_o,s===null&&(s=_o=[]);for(var l=0;l<i.length;l++){var c=i[l];s.indexOf(c)===-1&&s.push(c)}}}Pm!==null&&Pm(t,n)};var Ss=Jt(null);function af(){var t=Ss.current;return t!==null?t:qe.pooledCache}function Il(t,n){n===null?ae(Ss,Ss.current):ae(Ss,n.pool)}function zm(){var t=af();return t===null?null:{parent:ln._currentValue,pool:t}}var sr=Error(r(460)),sf=Error(r(474)),Bl=Error(r(542)),Fl={then:function(){}};function Im(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Bm(t,n,i){switch(i=t[i],i===void 0?t.push(n):i!==n&&(n.then(Oi,Oi),n=i),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Hm(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Oi,Oi);else{if(t=qe,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=s}},function(s){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Hm(t),t}throw xs=n,sr}}function ys(t){try{var n=t._init;return n(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(xs=i,sr):i}}var xs=null;function Fm(){if(xs===null)throw Error(r(459));var t=xs;return xs=null,t}function Hm(t){if(t===sr||t===Bl)throw Error(r(483))}var rr=null,So=0;function Hl(t){var n=So;return So+=1,rr===null&&(rr=[]),Bm(rr,t,n)}function wa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Gl(t,n){throw n.$$typeof===F?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Gm(t){function n(j,V){if(t){var et=j.deletions;et===null?(j.deletions=[V],j.flags|=16):et.push(V)}}function i(j,V){if(!t)return null;for(;V!==null;)n(j,V),V=V.sibling;return null}function s(j){for(var V=new Map;j!==null;)j.key===null?V.set(j.index,j):V.set(j.key,j),j=j.sibling;return V}function l(j,V){return j=na(j,V),j.index=0,j.sibling=null,j}function c(j,V,et){return j.index=et,t?(et=j.alternate,et!==null?(et=et.index,et<V?(j.flags|=2,V):et):(j.flags|=134217730,V)):(j.flags|=1048576,V)}function g(j){return t&&j.alternate===null&&(j.flags|=134217730),j}function E(j,V,et,pt){return V===null||V.tag!==6?(V=jc(et,j.mode,pt),V.return=j,V):(V=l(V,et),V.return=j,V)}function z(j,V,et,pt){var Vt=et.type;return Vt===G?(j=st(j,V,et.props.children,pt,et.key),wa(j,et),j):V!==null&&(V.elementType===Vt||typeof Vt=="object"&&Vt!==null&&Vt.$$typeof===q&&ys(Vt)===V.type)?(V=l(V,et.props),wa(V,et),V.return=j,V):(V=Dl(et.type,et.key,et.props,null,j.mode,pt),wa(V,et),V.return=j,V)}function Z(j,V,et,pt){return V===null||V.tag!==4||V.stateNode.containerInfo!==et.containerInfo||V.stateNode.implementation!==et.implementation?(V=Zc(et,j.mode,pt),V.return=j,V):(V=l(V,et.children||[]),V.return=j,V)}function st(j,V,et,pt,Vt){return V===null||V.tag!==7?(V=ds(et,j.mode,pt,Vt),V.return=j,V):(V=l(V,et),V.return=j,V)}function gt(j,V,et){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=jc(""+V,j.mode,et),V.return=j,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case D:return et=Dl(V.type,V.key,V.props,null,j.mode,et),wa(et,V),et.return=j,et;case R:return V=Zc(V,j.mode,et),V.return=j,V;case q:return V=ys(V),gt(j,V,et)}if(At(V)||at(V))return V=ds(V,j.mode,et,null),V.return=j,V;if(typeof V.then=="function")return gt(j,Hl(V),et);if(V.$$typeof===ut)return gt(j,zl(j,V),et);Gl(j,V)}return null}function Y(j,V,et,pt){var Vt=V!==null?V.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return Vt!==null?null:E(j,V,""+et,pt);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case D:return et.key===Vt?z(j,V,et,pt):null;case R:return et.key===Vt?Z(j,V,et,pt):null;case q:return et=ys(et),Y(j,V,et,pt)}if(At(et)||at(et))return Vt!==null?null:st(j,V,et,pt,null);if(typeof et.then=="function")return Y(j,V,Hl(et),pt);if(et.$$typeof===ut)return Y(j,V,zl(j,et),pt);Gl(j,et)}return null}function nt(j,V,et,pt,Vt){if(typeof pt=="string"&&pt!==""||typeof pt=="number"||typeof pt=="bigint")return j=j.get(et)||null,E(V,j,""+pt,Vt);if(typeof pt=="object"&&pt!==null){switch(pt.$$typeof){case D:return j=j.get(pt.key===null?et:pt.key)||null,z(V,j,pt,Vt);case R:return j=j.get(pt.key===null?et:pt.key)||null,Z(V,j,pt,Vt);case q:return pt=ys(pt),nt(j,V,et,pt,Vt)}if(At(pt)||at(pt))return j=j.get(et)||null,st(V,j,pt,Vt,null);if(typeof pt.then=="function")return nt(j,V,et,Hl(pt),Vt);if(pt.$$typeof===ut)return nt(j,V,et,zl(V,pt),Vt);Gl(V,pt)}return null}function Ut(j,V,et,pt){for(var Vt=null,Me=null,$t=V,se=V=0,fn=null;$t!==null&&se<et.length;se++){$t.index>se?(fn=$t,$t=null):fn=$t.sibling;var be=Y(j,$t,et[se],pt);if(be===null){$t===null&&($t=fn);break}t&&$t&&be.alternate===null&&n(j,$t),V=c(be,V,se),Me===null?Vt=be:Me.sibling=be,Me=be,$t=fn}if(se===et.length)return i(j,$t),ge&&ia(j,se),Vt;if($t===null){for(;se<et.length;se++)$t=gt(j,et[se],pt),$t!==null&&(V=c($t,V,se),Me===null?Vt=$t:Me.sibling=$t,Me=$t);return ge&&ia(j,se),Vt}for($t=s($t);se<et.length;se++)fn=nt($t,j,se,et[se],pt),fn!==null&&(t&&(be=fn.alternate,be!==null&&$t.delete(be.key===null?se:be.key)),V=c(fn,V,se),Me===null?Vt=fn:Me.sibling=fn,Me=fn);return t&&$t.forEach(function(ja){return n(j,ja)}),ge&&ia(j,se),Vt}function Yt(j,V,et,pt){if(et==null)throw Error(r(151));for(var Vt=null,Me=null,$t=V,se=V=0,fn=null,be=et.next();$t!==null&&!be.done;se++,be=et.next()){$t.index>se?(fn=$t,$t=null):fn=$t.sibling;var ja=Y(j,$t,be.value,pt);if(ja===null){$t===null&&($t=fn);break}t&&$t&&ja.alternate===null&&n(j,$t),V=c(ja,V,se),Me===null?Vt=ja:Me.sibling=ja,Me=ja,$t=fn}if(be.done)return i(j,$t),ge&&ia(j,se),Vt;if($t===null){for(;!be.done;se++,be=et.next())be=gt(j,be.value,pt),be!==null&&(V=c(be,V,se),Me===null?Vt=be:Me.sibling=be,Me=be);return ge&&ia(j,se),Vt}for($t=s($t);!be.done;se++,be=et.next())be=nt($t,j,se,be.value,pt),be!==null&&(t&&(fn=be.alternate,fn!==null&&$t.delete(fn.key===null?se:fn.key)),V=c(be,V,se),Me===null?Vt=be:Me.sibling=be,Me=be);return t&&$t.forEach(function(pM){return n(j,pM)}),ge&&ia(j,se),Vt}function he(j,V,et,pt){if(typeof et=="object"&&et!==null&&et.type===G&&et.key===null&&et.props.ref===void 0&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case D:t:{for(var Vt=et.key;V!==null;){if(V.key===Vt){if(Vt=et.type,Vt===G){if(V.tag===7){i(j,V.sibling),pt=l(V,et.props.children),wa(pt,et),pt.return=j,j=pt;break t}}else if(V.elementType===Vt||typeof Vt=="object"&&Vt!==null&&Vt.$$typeof===q&&ys(Vt)===V.type){i(j,V.sibling),pt=l(V,et.props),wa(pt,et),pt.return=j,j=pt;break t}i(j,V);break}else n(j,V);V=V.sibling}et.type===G?(pt=ds(et.props.children,j.mode,pt,et.key),wa(pt,et),pt.return=j,j=pt):(pt=Dl(et.type,et.key,et.props,null,j.mode,pt),wa(pt,et),pt.return=j,j=pt)}return g(j);case R:t:{for(Vt=et.key;V!==null;){if(V.key===Vt)if(V.tag===4&&V.stateNode.containerInfo===et.containerInfo&&V.stateNode.implementation===et.implementation){i(j,V.sibling),pt=l(V,et.children||[]),pt.return=j,j=pt;break t}else{i(j,V);break}else n(j,V);V=V.sibling}pt=Zc(et,j.mode,pt),pt.return=j,j=pt}return g(j);case q:return et=ys(et),he(j,V,et,pt)}if(At(et))return Ut(j,V,et,pt);if(at(et)){if(Vt=at(et),typeof Vt!="function")throw Error(r(150));return et=Vt.call(et),Yt(j,V,et,pt)}if(typeof et.then=="function")return he(j,V,Hl(et),pt);if(et.$$typeof===ut)return he(j,V,zl(j,et),pt);Gl(j,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,V!==null&&V.tag===6?(i(j,V.sibling),pt=l(V,et),pt.return=j,j=pt):(i(j,V),pt=jc(et,j.mode,pt),pt.return=j,j=pt),g(j)):i(j,V)}return function(j,V,et,pt){try{So=0;var Vt=he(j,V,et,pt);return rr=null,Vt}catch($t){if($t===sr||$t===Bl)throw $t;var Me=Gn(29,$t,null,j.mode);return Me.lanes=pt,Me.return=j,Me}}}var Ms=Gm(!0),Vm=Gm(!1),Da=!1;function rf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function of(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Na(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ua(t,n,i){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Le&2)!==0){var l=s.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),s.pending=n,n=wl(t),bm(t,null,i),n}return Cl(t,s,n,i),wl(t)}function yo(t,n,i){if(n=n.updateQueue,n!==null&&(n=n.shared,(i&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,i|=s,n.lanes=i,$(t,i)}}function lf(t,n){var i=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,i===s)){var l=null,c=null;if(i=i.firstBaseUpdate,i!==null){do{var g={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};c===null?l=c=g:c=c.next=g,i=i.next}while(i!==null);c===null?l=c=n:c=c.next=n}else l=c=n;i={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:s.shared,callbacks:s.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=n:t.next=n,i.lastBaseUpdate=n}var uf=!1;function xo(){if(uf){var t=ar;if(t!==null)throw t}}function Mo(t,n,i,s){uf=!1;var l=t.updateQueue;Da=!1;var c=l.firstBaseUpdate,g=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var z=E,Z=z.next;z.next=null,g===null?c=Z:g.next=Z,g=z;var st=t.alternate;st!==null&&(st=st.updateQueue,E=st.lastBaseUpdate,E!==g&&(E===null?st.firstBaseUpdate=Z:E.next=Z,st.lastBaseUpdate=z))}if(c!==null){var gt=l.baseState;g=0,st=Z=z=null,E=c;do{var Y=E.lane&-536870913,nt=Y!==E.lane;if(nt?(xe&Y)===Y:(s&Y)===Y){Y!==0&&Y===vs&&(uf=!0),st!==null&&(st=st.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Ut=t,Yt=E;Y=n;var he=i;switch(Yt.tag){case 1:if(Ut=Yt.payload,typeof Ut=="function"){gt=Ut.call(he,gt,Y);break t}gt=Ut;break t;case 3:Ut.flags=Ut.flags&-65537|128;case 0:if(Ut=Yt.payload,Y=typeof Ut=="function"?Ut.call(he,gt,Y):Ut,Y==null)break t;gt=L({},gt,Y);break t;case 2:Da=!0}}Y=E.callback,Y!==null&&(t.flags|=64,nt&&(t.flags|=8192),nt=l.callbacks,nt===null?l.callbacks=[Y]:nt.push(Y))}else nt={lane:Y,tag:E.tag,payload:E.payload,callback:E.callback,next:null},st===null?(Z=st=nt,z=gt):st=st.next=nt,g|=Y;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;nt=E,E=nt.next,nt.next=null,l.lastBaseUpdate=nt,l.shared.pending=null}}while(!0);st===null&&(z=gt),l.baseState=z,l.firstBaseUpdate=Z,l.lastBaseUpdate=st,c===null&&(l.shared.lanes=0),Fa|=g,t.lanes=g,t.memoizedState=gt}}function Xm(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function km(t,n){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)Xm(i[t],n)}var La=Jt(null),Vl=Jt(0);function qm(t,n){t=ca,ae(Vl,t),ae(La,n),ca=t|n.baseLanes}function cf(){ae(Vl,ca),ae(La,La.current)}function ff(){ca=Vl.current,Lt(La),Lt(Vl)}var Tn=Jt(null),Nn=null;function Oa(t){var n=t.alternate;ae(bn,bn.current&1),ae(Tn,t),Nn===null&&(n===null||La.current!==null||n.memoizedState!==null)&&(Nn=t)}function hf(t){ae(bn,bn.current),ae(Tn,t),Nn===null&&(Nn=t)}function Ym(t){t.tag===22?(ae(bn,bn.current),ae(Tn,t),Nn===null&&(Nn=t)):Pa()}function Pa(){ae(bn,bn.current),ae(Tn,Tn.current)}function $n(t){Lt(Tn),Nn===t&&(Nn=null),Lt(bn)}var bn=Jt(0);function Eo(t,n){ae(Tn,Tn.current),ae(bn,n)}function df(t){Lt(bn),Lt(Tn),Nn===t&&(Nn=null)}function Xl(t){for(var n=t;n!==null;){if(n.tag===13){var i=n.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||Ph(i)||zh(i)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ra=0,fe=null,Ge=null,un=null,kl=!1,or=!1,Es=!1,ql=0,To=0,lr=null,Py=0;function nn(){throw Error(r(321))}function pf(t,n){if(n===null)return!1;for(var i=0;i<n.length&&i<t.length;i++)if(!Jn(t[i],n[i]))return!1;return!0}function mf(t,n,i,s,l,c){return ra=c,fe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Mt.H=t===null||t.memoizedState===null?wg:Dg,Es=!1,c=i(s,l),Es=!1,or&&(c=jm(n,i,s,l)),Wm(t),c}function Wm(t){Mt.H=Jl;var n=Ge!==null&&Ge.next!==null;if(ra=0,un=Ge=fe=null,kl=!1,To=0,lr=null,n)throw Error(r(300));t===null||cn||(t=t.dependencies,t!==null&&Pl(t)&&(cn=!0))}function jm(t,n,i,s){fe=t;var l=0;do{if(or&&(lr=null),To=0,or=!1,25<=l)throw Error(r(301));if(l+=1,un=Ge=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Mt.H=Xy,c=n(i,s)}while(or);return c}function zy(){var t=Mt.H,n=t.useState()[0];return n=typeof n.then=="function"?bo(n):n,t=t.useState()[0],(Ge!==null?Ge.memoizedState:null)!==t&&(fe.flags|=1024),n}function gf(){var t=ql!==0;return ql=0,t}function _f(t,n,i){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~i}function vf(t){if(kl){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}kl=!1}ra=0,un=Ge=fe=null,or=!1,To=ql=0,lr=null}function zn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?fe.memoizedState=un=t:un=un.next=t,un}function rn(){if(Ge===null){var t=fe.alternate;t=t!==null?t.memoizedState:null}else t=Ge.next;var n=un===null?fe.memoizedState:un.next;if(n!==null)un=n,Ge=t;else{if(t===null)throw fe.alternate===null?Error(r(467)):Error(r(310));Ge=t,t={memoizedState:Ge.memoizedState,baseState:Ge.baseState,baseQueue:Ge.baseQueue,queue:Ge.queue,next:null},un===null?fe.memoizedState=un=t:un=un.next=t}return un}function Yl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function bo(t){var n=To;return To+=1,lr===null&&(lr=[]),t=Bm(lr,t,n),n=fe,(un===null?n.memoizedState:un.next)===null&&(n=n.alternate,Mt.H=n===null||n.memoizedState===null?wg:Dg),t}function Wl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return bo(t);if(t.$$typeof===ot)return;if(t.$$typeof===ut)return En(t)}throw Error(r(438,String(t)))}function Sf(t){var n=null,i=fe.updateQueue;if(i!==null&&(n=i.memoCache),n==null){var s=fe.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),i===null&&(i=Yl(),fe.updateQueue=i),i.memoCache=n,i=n.data[n.index],i===void 0)for(i=n.data[n.index]=Array(t),s=0;s<t;s++)i[s]=Ft;return n.index++,i}function oa(t,n){return typeof n=="function"?n(t):n}function jl(t){var n=rn();return yf(n,Ge,t)}function yf(t,n,i){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=i;var l=t.baseQueue,c=s.pending;if(c!==null){if(l!==null){var g=l.next;l.next=c.next,c.next=g}n.baseQueue=l=c,s.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{n=l.next;var E=g=null,z=null,Z=n,st=!1;do{var gt=Z.lane&-536870913;if(gt!==Z.lane?(xe&gt)===gt:(ra&gt)===gt){var Y=Z.revertLane;if(Y===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null}),gt===vs&&(st=!0);else if((ra&Y)===Y){Z=Z.next,Y===vs&&(st=!0);continue}else gt={lane:0,revertLane:Z.revertLane,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},z===null?(E=z=gt,g=c):z=z.next=gt,fe.lanes|=Y,Fa|=Y;gt=Z.action,Es&&i(c,gt),c=Z.hasEagerState?Z.eagerState:i(c,gt)}else Y={lane:gt,revertLane:Z.revertLane,gesture:Z.gesture,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},z===null?(E=z=Y,g=c):z=z.next=Y,fe.lanes|=gt,Fa|=gt;Z=Z.next}while(Z!==null&&Z!==n);if(z===null?g=c:z.next=E,!Jn(c,t.memoizedState)&&(cn=!0,st&&(i=ar,i!==null)))throw i;t.memoizedState=c,t.baseState=g,t.baseQueue=z,s.lastRenderedState=c}return l===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function xf(t){var n=rn(),i=n.queue;if(i===null)throw Error(r(311));i.lastRenderedReducer=t;var s=i.dispatch,l=i.pending,c=n.memoizedState;if(l!==null){i.pending=null;var g=l=l.next;do c=t(c,g.action),g=g.next;while(g!==l);Jn(c,n.memoizedState)||(cn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),i.lastRenderedState=c}return[c,s]}function Zm(t,n,i){var s=fe,l=rn(),c=ge;if(c){if(i===void 0)throw Error(r(407));i=i()}else i=n();var g=!Jn((Ge||l).memoizedState,i);if(g&&(l.memoizedState=i,cn=!0),l=l.queue,Tf(Jm.bind(null,s,l,t),[t]),t=l.getSnapshot!==n||g||un!==null&&(un.memoizedState.tag&1)!==0,ur(t?9:8,{destroy:void 0},Qm.bind(null,s,l,i,n),null),t){if(s.flags|=2048,qe===null)throw Error(r(349));c||(ra&127)!==0||Km(s,n,i)}return i}function Km(t,n,i){t.flags|=16384,t={getSnapshot:n,value:i},n=fe.updateQueue,n===null?(n=Yl(),fe.updateQueue=n,n.stores=[t]):(i=n.stores,i===null?n.stores=[t]:i.push(t))}function Qm(t,n,i,s){n.value=i,n.getSnapshot=s,$m(n)&&tg(t)}function Jm(t,n,i){return i(function(){$m(n)&&tg(t)})}function $m(t){var n=t.getSnapshot;t=t.value;try{var i=n();return!Jn(t,i)}catch{return!0}}function tg(t){var n=hs(t,2);n!==null&&qn(n,t,2)}function Mf(t){var n=zn();if(typeof t=="function"){var i=t;if(t=i(),Es){dn(!0);try{i()}finally{dn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:t},n}function eg(t,n,i,s){return t.baseState=i,yf(t,Ge,typeof s=="function"?s:oa)}function Iy(t,n,i,s,l){if(Ql(t))throw Error(r(485));if(t=n.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){c.listeners.push(g)}};Mt.T!==null?i(!0):c.isTransition=!1,s(c),i=n.pending,i===null?(c.next=n.pending=c,ng(n,c)):(c.next=i.next,n.pending=i.next=c)}}function ng(t,n){var i=n.action,s=n.payload,l=t.state;if(n.isTransition){var c=Mt.T,g={};g.types=c!==null?c.types:null,Mt.T=g;try{var E=i(l,s),z=Mt.S;z!==null&&z(g,E),ig(t,n,E)}catch(Z){Ef(t,n,Z)}finally{c!==null&&g.types!==null&&(c.types=g.types),Mt.T=c}}else try{c=i(l,s),ig(t,n,c)}catch(Z){Ef(t,n,Z)}}function ig(t,n,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(s){ag(t,n,s)},function(s){return Ef(t,n,s)}):ag(t,n,i)}function ag(t,n,i){n.status="fulfilled",n.value=i,sg(n),t.state=i,n=t.pending,n!==null&&(i=n.next,i===n?t.pending=null:(i=i.next,n.next=i,ng(t,i)))}function Ef(t,n,i){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=i,sg(n),n=n.next;while(n!==s)}t.action=null}function sg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function rg(t,n){return n}function og(t,n){if(ge){var i=qe.formState;if(i!==null){t:{var s=fe;if(ge){if(je){e:{for(var l=je,c=pi;l.nodeType!==8;){if(!c){l=null;break e}if(l=gi(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){je=gi(l.nextSibling),s=l.data==="F!";break t}}Ra(s)}s=!1}s&&(n=i[0])}}return i=zn(),i.memoizedState=i.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:rg,lastRenderedState:n},i.queue=s,i=Ag.bind(null,fe,s),s.dispatch=i,s=Mf(!1),c=wf.bind(null,fe,!1,s.queue),s=zn(),l={state:n,dispatch:null,action:t,pending:null},s.queue=l,i=Iy.bind(null,fe,l,c,i),l.dispatch=i,s.memoizedState=t,[n,i,!1]}function lg(t){var n=rn();return ug(n,Ge,t)}function ug(t,n,i){if(n=yf(t,n,rg)[0],t=jl(oa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=bo(n)}catch(g){throw g===sr?Bl:g}else s=n;n=rn();var l=n.queue,c=l.dispatch;return i!==n.memoizedState&&(fe.flags|=2048,ur(9,{destroy:void 0},By.bind(null,l,i),null)),[s,c,t]}function By(t,n){t.action=n}function cg(t){var n=rn(),i=Ge;if(i!==null)return ug(n,i,t);rn(),n=n.memoizedState,i=rn();var s=i.queue.dispatch;return i.memoizedState=t,[n,s,!1]}function ur(t,n,i,s){return t={tag:t,create:i,deps:s,inst:n,next:null},n=fe.updateQueue,n===null&&(n=Yl(),fe.updateQueue=n),i=n.lastEffect,i===null?n.lastEffect=t.next=t:(s=i.next,i.next=t,t.next=s,n.lastEffect=t),t}function fg(){return rn().memoizedState}function Zl(t,n,i,s){var l=zn();fe.flags|=t,l.memoizedState=ur(1|n,{destroy:void 0},i,s===void 0?null:s)}function Kl(t,n,i,s){var l=rn();s=s===void 0?null:s;var c=l.memoizedState.inst;Ge!==null&&s!==null&&pf(s,Ge.memoizedState.deps)?l.memoizedState=ur(n,c,i,s):(fe.flags|=t,l.memoizedState=ur(1|n,c,i,s))}function hg(t,n){Zl(8390656,8,t,n)}function Tf(t,n){Kl(2048,8,t,n)}function Fy(t){fe.flags|=4;var n=fe.updateQueue;if(n===null)n=Yl(),fe.updateQueue=n,n.events=[t];else{var i=n.events;i===null?n.events=[t]:i.push(t)}}function dg(t){var n=rn().memoizedState;return Fy({ref:n,nextImpl:t}),function(){if((Le&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function pg(t,n){return Kl(4,2,t,n)}function mg(t,n){return Kl(4,4,t,n)}function gg(t,n){if(typeof n=="function"){t=t();var i=n(t);return function(){typeof i=="function"?i():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function _g(t,n,i){i=i!=null?i.concat([t]):null,Kl(4,4,gg.bind(null,n,t),i)}function bf(){}function vg(t,n){var i=rn();n=n===void 0?null:n;var s=i.memoizedState;return n!==null&&pf(n,s[1])?s[0]:(i.memoizedState=[t,n],t)}function Sg(t,n){var i=rn();n=n===void 0?null:n;var s=i.memoizedState;if(n!==null&&pf(n,s[1]))return s[0];if(s=t(),Es){dn(!0);try{t()}finally{dn(!1)}}return i.memoizedState=[s,n],s}function Af(t,n,i){return i===void 0||(ra&1073741824)!==0&&(xe&261930)===0?t.memoizedState=n:(t.memoizedState=i,t=w_(),fe.lanes|=t,Fa|=t,i)}function yg(t,n,i,s){return Jn(i,n)?i:La.current!==null?(t=Af(t,i,s),Jn(t,n)||(cn=!0),t):(ra&106)===0||(ra&1073741824)!==0&&(xe&261930)===0?(cn=!0,t.memoizedState=i):(t=w_(),fe.lanes|=t,Fa|=t,n)}function xg(t,n,i,s,l){var c=Wt.p;Wt.p=c!==0&&8>c?c:8;var g=Mt.T,E={};E.types=g!==null?g.types:null,Mt.T=E,wf(t,!1,n,i);try{var z=l(),Z=Mt.S;if(Z!==null&&Z(E,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var st=Oy(z,s);Ao(t,n,st,ii(t))}else Ao(t,n,s,ii(t))}catch(gt){Ao(t,n,{then:function(){},status:"rejected",reason:gt},ii())}finally{Wt.p=c,g!==null&&E.types!==null&&(g.types=E.types),Mt.T=g}}function Hy(){}function Rf(t,n,i,s){if(t.tag!==5)throw Error(r(476));var l=Mg(t).queue;xg(t,l,n,H,i===null?Hy:function(){return Eg(t),i(s)})}function Mg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:H,baseState:H,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:H},next:null};var i={};return n.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:oa,lastRenderedState:i},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Eg(t){var n=Mg(t);n.next===null&&(n=t.alternate.memoizedState),Ao(t,n.next.queue,{},ii())}function Cf(){return En(Cr)}function Tg(){return rn().memoizedState}function bg(){return rn().memoizedState}function Gy(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var i=ii();t=Na(i);var s=Ua(n,t,i);s!==null&&(qn(s,n,i),yo(s,n,i)),n={cache:ef()},t.payload=n;return}n=n.return}}function Vy(t,n,i){var s=ii();i={lane:s,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Ql(t)?Rg(n,i):(i=Yc(t,n,i,s),i!==null&&(qn(i,t,s),Cg(i,n,s)))}function Ag(t,n,i){var s=ii();Ao(t,n,i,s)}function Ao(t,n,i,s){var l={lane:s,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(Ql(t))Rg(n,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var g=n.lastRenderedState,E=c(g,i);if(l.hasEagerState=!0,l.eagerState=E,Jn(E,g))return Cl(t,n,l,0),qe===null&&Rl(),!1}catch{}if(i=Yc(t,n,l,s),i!==null)return qn(i,t,s),Cg(i,n,s),!0}return!1}function wf(t,n,i,s){if(s={lane:2,revertLane:Sh(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},Ql(t)){if(n)throw Error(r(479))}else n=Yc(t,i,s,2),n!==null&&qn(n,t,2)}function Ql(t){var n=t.alternate;return t===fe||n!==null&&n===fe}function Rg(t,n){or=kl=!0;var i=t.pending;i===null?n.next=n:(n.next=i.next,i.next=n),t.pending=n}function Cg(t,n,i){if((i&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,i|=s,n.lanes=i,$(t,i)}}var Jl={readContext:En,use:Wl,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useLayoutEffect:nn,useInsertionEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useSyncExternalStore:nn,useId:nn,useHostTransitionStatus:nn,useFormState:nn,useActionState:nn,useOptimistic:nn,useMemoCache:nn,useCacheRefresh:nn,useEffectEvent:nn},wg={readContext:En,use:Wl,useCallback:function(t,n){return zn().memoizedState=[t,n===void 0?null:n],t},useContext:En,useEffect:hg,useImperativeHandle:function(t,n,i){i=i!=null?i.concat([t]):null,Zl(4194308,4,gg.bind(null,n,t),i)},useLayoutEffect:function(t,n){return Zl(4194308,4,t,n)},useInsertionEffect:function(t,n){Zl(4,2,t,n)},useMemo:function(t,n){var i=zn();n=n===void 0?null:n;var s=t();if(Es){dn(!0);try{t()}finally{dn(!1)}}return i.memoizedState=[s,n],s},useReducer:function(t,n,i){var s=zn();if(i!==void 0){var l=i(n);if(Es){dn(!0);try{i(n)}finally{dn(!1)}}}else l=n;return s.memoizedState=s.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},s.queue=t,t=t.dispatch=Vy.bind(null,fe,t),[s.memoizedState,t]},useRef:function(t){var n=zn();return t={current:t},n.memoizedState=t},useState:function(t){t=Mf(t);var n=t.queue,i=Ag.bind(null,fe,n);return n.dispatch=i,[t.memoizedState,i]},useDebugValue:bf,useDeferredValue:function(t,n){var i=zn();return Af(i,t,n)},useTransition:function(){var t=Mf(!1);return t=xg.bind(null,fe,t.queue,!0,!1),zn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,i){var s=fe,l=zn();if(ge){if(i===void 0)throw Error(r(407));i=i()}else{if(i=n(),qe===null)throw Error(r(349));(xe&127)!==0||Km(s,n,i)}l.memoizedState=i;var c={value:i,getSnapshot:n};return l.queue=c,hg(Jm.bind(null,s,c,t),[t]),s.flags|=2048,ur(9,{destroy:void 0},Qm.bind(null,s,c,i,n),null),i},useId:function(){var t=zn(),n=qe.identifierPrefix;if(ge){var i=zi,s=Pi;i=(s&~(1<<32-wn(s)-1)).toString(32)+i,n="_"+n+"R_"+i,i=ql++,0<i&&(n+="H"+i.toString(32)),n+="_"}else i=Py++,n="_"+n+"r_"+i.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Cf,useFormState:og,useActionState:og,useOptimistic:function(t){var n=zn();n.memoizedState=n.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=i,n=wf.bind(null,fe,!0,i),i.dispatch=n,[t,n]},useMemoCache:Sf,useCacheRefresh:function(){return zn().memoizedState=Gy.bind(null,fe)},useEffectEvent:function(t){var n=zn(),i={impl:t};return n.memoizedState=i,function(){if((Le&2)!==0)throw Error(r(440));return i.impl.apply(void 0,arguments)}}},Dg={readContext:En,use:Wl,useCallback:vg,useContext:En,useEffect:Tf,useImperativeHandle:_g,useInsertionEffect:pg,useLayoutEffect:mg,useMemo:Sg,useReducer:jl,useRef:fg,useState:function(){return jl(oa)},useDebugValue:bf,useDeferredValue:function(t,n){var i=rn();return yg(i,Ge.memoizedState,t,n)},useTransition:function(){var t=jl(oa)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:bo(t),n]},useSyncExternalStore:Zm,useId:Tg,useHostTransitionStatus:Cf,useFormState:lg,useActionState:lg,useOptimistic:function(t,n){var i=rn();return eg(i,Ge,t,n)},useMemoCache:Sf,useCacheRefresh:bg,useEffectEvent:dg},Xy={readContext:En,use:Wl,useCallback:vg,useContext:En,useEffect:Tf,useImperativeHandle:_g,useInsertionEffect:pg,useLayoutEffect:mg,useMemo:Sg,useReducer:xf,useRef:fg,useState:function(){return xf(oa)},useDebugValue:bf,useDeferredValue:function(t,n){var i=rn();return Ge===null?Af(i,t,n):yg(i,Ge.memoizedState,t,n)},useTransition:function(){var t=xf(oa)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:bo(t),n]},useSyncExternalStore:Zm,useId:Tg,useHostTransitionStatus:Cf,useFormState:cg,useActionState:cg,useOptimistic:function(t,n){var i=rn();return Ge!==null?eg(i,Ge,t,n):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:Sf,useCacheRefresh:bg,useEffectEvent:dg};function Df(t,n,i,s){n=t.memoizedState,i=i(s,n),i=i==null?n:L({},n,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var Nf={enqueueSetState:function(t,n,i){t=t._reactInternals;var s=ii(),l=Na(s);l.payload=n,i!=null&&(l.callback=i),n=Ua(t,l,s),n!==null&&(qn(n,t,s),yo(n,t,s))},enqueueReplaceState:function(t,n,i){t=t._reactInternals;var s=ii(),l=Na(s);l.tag=1,l.payload=n,i!=null&&(l.callback=i),n=Ua(t,l,s),n!==null&&(qn(n,t,s),yo(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var i=ii(),s=Na(i);s.tag=2,n!=null&&(s.callback=n),n=Ua(t,s,i),n!==null&&(qn(n,t,i),yo(n,t,i))}};function Ng(t,n,i,s,l,c,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,c,g):n.prototype&&n.prototype.isPureReactComponent?!fo(i,s)||!fo(l,c):!0}function Ug(t,n,i,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(i,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(i,s),n.state!==t&&Nf.enqueueReplaceState(n,n.state,null)}function Ts(t,n){var i=n;if("ref"in n){i={};for(var s in n)s!=="ref"&&(i[s]=n[s])}if(t=t.defaultProps){i===n&&(i=L({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function Lg(t){Al(t)}function Og(t){console.error(t)}function Pg(t){Al(t)}function $l(t,n){try{var i=t.onUncaughtError;i(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function zg(t,n,i){try{var s=t.onCaughtError;s(i.value,{componentStack:i.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Uf(t,n,i){return i=Na(i),i.tag=3,i.payload={element:null},i.callback=function(){$l(t,n)},i}function Ig(t){return t=Na(t),t.tag=3,t}function Bg(t,n,i,s){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var c=s.value;t.payload=function(){return l(c)},t.callback=function(){zg(n,i,s)}}var g=i.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){zg(n,i,s),typeof l!="function"&&(Ha===null?Ha=new Set([this]):Ha.add(this));var E=s.stack;this.componentDidCatch(s.value,{componentStack:E!==null?E:""})})}function ky(t,n,i,s,l){if(i.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=i.alternate,n!==null&&gs(n,i,l,!0),i=Tn.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Nn===null?yu():i.alternate===null&&an===0&&(an=3),i.flags&=-257,i.flags|=65536,i.lanes=l,s===Fl?i.flags|=16384:(n=i.updateQueue,n===null?i.updateQueue=new Set([s]):n.add(s),gh(t,s,l)),!1;case 22:return i.flags|=65536,s===Fl?i.flags|=16384:(n=i.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},i.updateQueue=n):(i=n.retryQueue,i===null?n.retryQueue=new Set([s]):i.add(s)),gh(t,s,l)),!1}throw Error(r(435,i.tag))}return gh(t,s,l),yu(),!1}if(ge)return n=Tn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,s!==Qc&&(t=Error(r(422),{cause:s}),mo(fi(t,i)))):(s!==Qc&&(n=Error(r(423),{cause:s}),mo(fi(n,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,s=fi(s,i),l=Uf(t.stateNode,s,l),lf(t,l),an!==4&&(an=2)),!1;var c=Error(r(520),{cause:s});if(c=fi(c,i),Oo===null?Oo=[c]:Oo.push(c),an!==4&&(an=2),n===null)return!0;s=fi(s,i),i=n;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=Uf(i.stateNode,s,t),lf(i,t),!1;case 1:if(n=i.type,c=i.stateNode,(i.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(Ha===null||!Ha.has(c))))return i.flags|=65536,l&=-l,i.lanes|=l,l=Ig(l),Bg(l,t,i,s),lf(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Lf=Error(r(461)),cn=!1;function mn(t,n,i,s){n.child=t===null?Vm(n,null,i,s):Ms(n,t.child,i,s)}function Fg(t,n,i,s,l){i=i.render;var c=n.ref;if("ref"in s){var g={};for(var E in s)E!=="ref"&&(g[E]=s[E])}else g=s;return _s(n),s=mf(t,n,i,g,c,l),E=gf(),t!==null&&!cn?(_f(t,n,l),la(t,n,l)):(ge&&E&&Ul(n),n.flags|=1,mn(t,n,s,l),n.child)}function Hg(t,n,i,s,l){if(t===null){var c=i.type;return typeof c=="function"&&!Wc(c)&&c.defaultProps===void 0&&i.compare===null?(n.tag=15,n.type=c,Gg(t,n,c,s,l)):(t=Dl(i.type,null,s,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!Gf(t,l)){var g=c.memoizedProps;if(i=i.compare,i=i!==null?i:fo,i(g,s)&&t.ref===n.ref)return la(t,n,l)}return n.flags|=1,t=na(c,s),t.ref=n.ref,t.return=n,n.child=t}function Gg(t,n,i,s,l){if(t!==null){var c=t.memoizedProps;if(fo(c,s)&&t.ref===n.ref)if(cn=!1,n.pendingProps=s=c,Gf(t,l))(t.flags&131072)!==0&&(cn=!0);else return n.lanes=t.lanes,la(t,n,l)}return Of(t,n,i,s,l)}function Vg(t,n,i,s){var l=s.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|i:i,t!==null){for(s=n.child=t.child,l=0;s!==null;)l=l|s.lanes|s.childLanes,s=s.sibling;s=l&~c}else s=0,n.child=null;return Xg(t,n,c,i,s)}if((i&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Il(n,c!==null?c.cachePool:null),c!==null?qm(n,c):cf(),Ym(n);else return s=n.lanes=536870912,Xg(t,n,c!==null?c.baseLanes|i:i,i,s)}else c!==null?(Il(n,c.cachePool),qm(n,c),Pa(),n.memoizedState=null):(t!==null&&Il(n,null),cf(),Pa());return mn(t,n,l,i),n.child}function Ro(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Xg(t,n,i,s,l){var c=af();return c=c===null?null:{parent:ln._currentValue,pool:c},n.memoizedState={baseLanes:i,cachePool:c},t!==null&&Il(n,null),cf(),Ym(n),t!==null&&gs(t,n,s,!0),n.childLanes=l,null}function tu(t,n){return n=eu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function kg(t,n,i){return Ms(n,t.child,null,i),t=tu(n,n.pendingProps),t.flags|=2,$n(n),n.memoizedState=null,t}function qy(t,n,i){var s=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ge){if(s.mode==="hidden")return t=tu(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Ro(null,t);if(hf(n),(t=je)?(t=gv(t,pi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ba!==null?{id:Pi,overflow:zi}:null,retryLane:536870912,hydrationErrors:null},i=Rm(t),i.return=n,n.child=i,Sn=n,je=null)):t=null,t===null)throw Ra(n);return n.lanes=536870912,null}return tu(n,s)}var c=t.memoizedState;if(c!==null){var g=c.dehydrated;if(hf(n),l)if(n.flags&256)n.flags&=-257,n=kg(t,n,i);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(cn||gs(t,n,i,!1),l=(i&t.childLanes)!==0,cn||l){if(La.current===null){if(s=qe,s!==null&&(g=ct(s,i),g!==0&&g!==c.retryLane))throw c.retryLane=g,hs(t,g),qn(s,t,g),Lf;yu()}n=kg(t,n,i)}else t=c.treeContext,je=gi(g.nextSibling),Sn=n,ge=!0,Aa=null,pi=!1,t!==null&&Dm(n,t),n=tu(n,s),n.flags|=134221824;return n}return t=na(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function cr(t,n){var i=n.ref;if(i===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(r(284));(t===null||t.ref!==i)&&(n.flags|=4194816)}}function Of(t,n,i,s,l){return _s(n),i=mf(t,n,i,s,void 0,l),s=gf(),t!==null&&!cn?(_f(t,n,l),la(t,n,l)):(ge&&s&&Ul(n),n.flags|=1,mn(t,n,i,l),n.child)}function qg(t,n,i,s,l,c){return _s(n),n.updateQueue=null,i=jm(n,s,i,l),Wm(t),s=gf(),t!==null&&!cn?(_f(t,n,c),la(t,n,c)):(ge&&s&&Ul(n),n.flags|=1,mn(t,n,i,c),n.child)}function Yg(t,n,i,s,l){if(_s(n),n.stateNode===null){var c=tr,g=i.contextType;typeof g=="object"&&g!==null&&(c=En(g)),c=new i(s,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Nf,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=s,c.state=n.memoizedState,c.refs={},rf(n),g=i.contextType,c.context=typeof g=="object"&&g!==null?En(g):tr,c.state=n.memoizedState,g=i.getDerivedStateFromProps,typeof g=="function"&&(Df(n,i,g,s),c.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(g=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),g!==c.state&&Nf.enqueueReplaceState(c,c.state,null),Mo(n,s,c,l),xo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){c=n.stateNode;var E=n.memoizedProps,z=Ts(i,E);c.props=z;var Z=c.context,st=i.contextType;g=tr,typeof st=="object"&&st!==null&&(g=En(st));var gt=i.getDerivedStateFromProps;st=typeof gt=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,st||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||Z!==g)&&Ug(n,c,s,g),Da=!1;var Y=n.memoizedState;c.state=Y,Mo(n,s,c,l),xo(),Z=n.memoizedState,E||Y!==Z||Da?(typeof gt=="function"&&(Df(n,i,gt,s),Z=n.memoizedState),(z=Da||Ng(n,i,z,s,Y,Z,g))?(st||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=Z),c.props=s,c.state=Z,c.context=g,s=z):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{c=n.stateNode,of(t,n),g=n.memoizedProps,st=Ts(i,g),c.props=st,gt=n.pendingProps,Y=c.context,Z=i.contextType,z=tr,typeof Z=="object"&&Z!==null&&(z=En(Z)),E=i.getDerivedStateFromProps,(Z=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(g!==gt||Y!==z)&&Ug(n,c,s,z),Da=!1,Y=n.memoizedState,c.state=Y,Mo(n,s,c,l),xo();var nt=n.memoizedState;g!==gt||Y!==nt||Da||t!==null&&t.dependencies!==null&&Pl(t.dependencies)?(typeof E=="function"&&(Df(n,i,E,s),nt=n.memoizedState),(st=Da||Ng(n,i,st,s,Y,nt,z)||t!==null&&t.dependencies!==null&&Pl(t.dependencies))?(Z||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(s,nt,z),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(s,nt,z)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=nt),c.props=s,c.state=nt,c.context=z,s=st):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),s=!1)}return c=s,cr(t,n),s=(n.flags&128)!==0,c||s?(c=n.stateNode,i=s&&typeof i.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&s?(n.child=Ms(n,t.child,null,l),n.child=Ms(n,null,i,l)):mn(t,n,i,l),n.memoizedState=c.state,t=n.child):t=la(t,n,l),t}function Wg(t,n,i,s){return ps(),n.flags|=256,mn(t,n,i,s),n.child}var Pf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function zf(t){return{baseLanes:t,cachePool:zm()}}function If(t,n,i){return t=t!==null?t.childLanes&~i:0,n&&(t|=ni),t}function jg(t,n,i){var s=n.pendingProps,l=!1,c=(n.flags&128)!==0,g;if((g=c)||(g=t!==null&&t.memoizedState===null?!1:(bn.current&2)!==0),g&&(l=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(ge){if(l?Oa(n):Pa(),(t=je)?(t=gv(t,pi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ba!==null?{id:Pi,overflow:zi}:null,retryLane:536870912,hydrationErrors:null},i=Rm(t),i.return=n,n.child=i,Sn=n,je=null)):t=null,t===null)throw Ra(n);return zh(t)?n.lanes=32:n.lanes=536870912,null}return c=s.children,s=s.fallback,l?(Pa(),l=n.mode,c=eu({mode:"hidden",children:c},l),s=ds(s,l,i,null),c.return=n,s.return=n,c.sibling=s,n.child=c,s=n.child,s.memoizedState=zf(i),s.childLanes=If(t,g,i),n.memoizedState=Pf,Ro(null,s)):(Oa(n),Bf(n,c))}var E=t.memoizedState;if(E!==null){var z=E.dehydrated;if(z!==null)return Yy(t,n,c,g,s,z,E,i)}return l?(Pa(),l=s.fallback,c=n.mode,E=t.child,z=E.sibling,s=na(E,{mode:"hidden",children:s.children}),s.subtreeFlags=E.subtreeFlags&1206910976,z!==null?l=na(z,l):(l=ds(l,c,i,null),l.flags|=2),l.return=n,s.return=n,s.sibling=l,n.child=s,Ro(null,s),s=n.child,l=t.child.memoizedState,l===null?l=zf(i):(c=l.cachePool,c!==null?(E=ln._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=zm(),l={baseLanes:l.baseLanes|i,cachePool:c}),s.memoizedState=l,s.childLanes=If(t,g,i),n.memoizedState=Pf,Ro(t.child,s)):(Oa(n),i=t.child,t=i.sibling,i=na(i,{mode:"visible",children:s.children}),i.return=n,i.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=i,n.memoizedState=null,i)}function Bf(t,n){return n=eu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function eu(t,n){return t=Gn(22,t,null,n),t.lanes=0,t}function nu(t,n,i){return Ms(n,t.child,null,i),t=Bf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Yy(t,n,i,s,l,c,g,E){if(i)return n.flags&256?(Oa(n),n.flags&=-257,nu(t,n,E)):n.memoizedState!==null?(Pa(),n.child=t.child,n.flags|=128,null):(Pa(),c=l.fallback,g=n.mode,l=eu({mode:"visible",children:l.children},g),c=ds(c,g,E,null),c.flags|=2,l.return=n,c.return=n,l.sibling=c,n.child=l,Ms(n,t.child,null,E),l=n.child,l.memoizedState=zf(E),l.childLanes=If(t,s,E),n.memoizedState=Pf,Ro(null,l));if(Oa(n),zh(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var z=s.dgst;return s=z,s!==""&&(l=Error(r(419)),l.stack="",l.digest=s,mo({value:l,source:null,stack:null})),nu(t,n,E)}if(cn||gs(t,n,E,!1),s=(E&t.childLanes)!==0,cn||s){if(La.current!==null)return nu(t,n,E);if(s=qe,s!==null&&(l=ct(s,E),l!==0&&l!==g.retryLane))throw g.retryLane=l,hs(t,l),qn(s,t,l),Lf;return Ph(c)||yu(),nu(t,n,E)}return Ph(c)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,je=gi(c.nextSibling),Sn=n,ge=!0,Aa=null,pi=!1,t!==null&&Dm(n,t),n=Bf(n,l.children),n.flags|=134221824,n)}function Zg(t,n,i){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),Ol(t.return,n,i)}function Kg(t){for(var n=null;t!==null;){var i=t.alternate;i!==null&&Xl(i)===null&&(n=t),t=t.sibling}return n}function iu(t,n,i,s,l,c){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:i,tailMode:l,treeForkCount:c}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=s,g.tail=i,g.tailMode=l,g.treeForkCount=c)}function Ff(t){var n=t.child;for(t.child=null;n!==null;){var i=n.sibling;n.sibling=t.child,t.child=n,n=i}}function Hf(t,n,i){var s=n.pendingProps,l=s.revealOrder,c=s.tail;s=s.children;var g=bn.current;if(n.flags&128)return Eo(n,g),null;var E=(g&2)!==0;if(E?(g=g&1|2,n.flags|=128):g&=1,Eo(n,g),l==="backwards"&&t!==null?(Ff(t),mn(t,n,s,i),Ff(t)):mn(t,n,s,i),s=ge?po:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Zg(t,i,n);else if(t.tag===19)Zg(t,i,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=Kg(n.child),i===null?(l=n.child,n.child=null):(l=i.sibling,i.sibling=null,Ff(n)),iu(n,!0,l,null,c,s);break;case"unstable_legacy-backwards":for(i=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&Xl(t)===null){n.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}iu(n,!0,i,null,c,s);break;case"together":iu(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:i=Kg(n.child),i===null?(l=n.child,n.child=null):(l=i.sibling,i.sibling=null),iu(n,!1,l,i,c,s)}return n.child}function Qg(t,n,i){var s=n.pendingProps;return Ca(n,n.type,s.value),mn(t,n,s.children,i),n.child}function la(t,n,i){if(t!==null&&(n.dependencies=t.dependencies),Fa|=n.lanes,(i&n.childLanes)===0)if(t!==null){if(gs(t,n,i,!1),(i&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,i=na(t,t.pendingProps),n.child=i,i.return=n;t.sibling!==null;)t=t.sibling,i=i.sibling=na(t,t.pendingProps),i.return=n;i.sibling=null}return n.child}function Gf(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Pl(t)))}function Wy(t,n,i){switch(n.tag){case 3:O(n,n.stateNode.containerInfo),Ca(n,ln,t.memoizedState.cache),ps();break;case 27:case 5:it(n);break;case 4:O(n,n.stateNode.containerInfo);break;case 10:Ca(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,hf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Oa(n),n.flags|=128,null;s=gs(t,n,i,!1);var l=n.child.childLanes;return s||(i&l)!==0?jg(t,n,i):(Oa(n),t=la(t,n,i),t!==null?t.sibling:null)}Oa(n);break;case 19:if(n.flags&128)return Hf(t,n,i);if(l=(t.flags&128)!==0,s=(i&n.childLanes)!==0,s||(gs(t,n,i,!1),s=(i&n.childLanes)!==0),l){if(s)return Hf(t,n,i);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Eo(n,bn.current),s)break;return null;case 22:return n.lanes=0,Vg(t,n,i,n.pendingProps);case 24:Ca(n,ln,t.memoizedState.cache)}return la(t,n,i)}function Jg(t,n,i){if(t!==null)if(t.memoizedProps!==n.pendingProps)cn=!0;else{if(!Gf(t,i)&&(n.flags&128)===0)return cn=!1,Wy(t,n,i);cn=(t.flags&131072)!==0}else cn=!1,ge&&(n.flags&1048576)!==0&&wm(n,po,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=ys(n.elementType),n.type=t,typeof t=="function")Wc(t)?(s=Ts(t,s),n.tag=1,n=Yg(null,n,t,s,i)):(n.tag=0,n=Of(null,n,t,s,i));else{if(t!=null){var l=t.$$typeof;if(l===k){n.tag=11,n=Fg(null,n,t,s,i);break t}else if(l===vt){n.tag=14,n=Hg(null,n,t,s,i);break t}else if(l===ut){n.tag=10,n.type=t,n=Qg(null,n,i);break t}}throw n=Nt(t)||t,Error(r(306,n,""))}}return n;case 0:return Of(t,n,n.type,n.pendingProps,i);case 1:return s=n.type,l=Ts(s,n.pendingProps),Yg(t,n,s,l,i);case 3:t:{if(O(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var c=n.memoizedState;l=c.element,of(t,n),Mo(n,s,null,i);var g=n.memoizedState;if(s=g.cache,Ca(n,ln,s),s!==c.cache&&tf(n,[ln],i,!0),xo(),s=g.element,c.isDehydrated)if(c={element:s,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=Wg(t,n,s,i);break t}else if(s!==l){l=fi(Error(r(424)),n),mo(l),n=Wg(t,n,s,i);break t}else for(t=n.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,je=gi(t.firstChild),Sn=n,ge=!0,Aa=null,pi=!0,i=Vm(n,null,s,i),n.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling;else{if(ps(),s===l){n=la(t,n,i);break t}mn(t,n,s,i)}n=n.child}return n;case 26:return cr(t,n),t===null?(i=Ev(n.type,null,n.pendingProps,null))?n.memoizedState=i:ge||(n.stateNode=nv(n.type,n.pendingProps,ke.current,n)):n.memoizedState=Ev(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return it(n),t===null&&ge&&(s=n.stateNode=Sv(n.type,n.pendingProps,ke.current),Sn=n,pi=!0,l=je,Xa(n.type)?(Ih=l,je=gi(s.firstChild)):je=l),mn(t,n,n.pendingProps.children,i),cr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ge&&((l=s=je)&&(s=Gx(s,n.type,n.pendingProps,pi),s!==null?(n.stateNode=s,Sn=n,je=gi(s.firstChild),pi=!1,l=!0):l=!1),l||Ra(n)),it(n),l=n.type,c=n.pendingProps,g=t!==null?t.memoizedProps:null,s=c.children,Ch(l,c)?s=null:g!==null&&Ch(l,g)&&(n.flags|=32),n.memoizedState!==null&&(l=mf(t,n,zy,null,null,i),Cr._currentValue=l),cr(t,n),mn(t,n,s,i),n.child;case 6:return t===null&&ge&&((t=i=je)&&(i=Vx(i,n.pendingProps,pi),i!==null?(n.stateNode=i,Sn=n,je=null,t=!0):t=!1),t||Ra(n)),null;case 13:return jg(t,n,i);case 4:return O(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Ms(n,null,s,i):mn(t,n,s,i),n.child;case 11:return Fg(t,n,n.type,n.pendingProps,i);case 7:return s=n.pendingProps,cr(t,n),mn(t,n,s,i),n.child;case 8:return mn(t,n,n.pendingProps.children,i),n.child;case 12:return mn(t,n,n.pendingProps.children,i),n.child;case 10:return Qg(t,n,i);case 9:return l=n.type._context,s=n.pendingProps.children,_s(n),l=En(l),s=s(l),n.flags|=1,mn(t,n,s,i),n.child;case 14:return Hg(t,n,n.type,n.pendingProps,i);case 15:return Gg(t,n,n.type,n.pendingProps,i);case 19:return Hf(t,n,i);case 31:return qy(t,n,i);case 22:return Vg(t,n,i,n.pendingProps);case 24:return _s(n),s=En(ln),t===null?(l=af(),l===null&&(l=qe,c=ef(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=i),l=c),n.memoizedState={parent:s,cache:l},rf(n),Ca(n,ln,l)):((t.lanes&i)!==0&&(of(t,n),Mo(n,null,null,i),xo()),l=t.memoizedState,c=n.memoizedState,l.parent!==s?(l={parent:s,cache:s},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Ca(n,ln,s)):(s=c.cache,Ca(n,ln,s),s!==l.cache&&tf(n,[ln],i,!0))),mn(t,n,n.pendingProps.children,i),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:ge&&Ul(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:cr(t,n),mn(t,n,s.children,i),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function ua(t){t.flags|=4}function Vf(t,n,i,s,l){var c;if((c=(t.mode&32)!==0)&&(c=i===null?Rv(n,s):Rv(n,s)&&(s.src!==i.src||s.srcSet!==i.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(L_())t.flags|=8192;else throw xs=Fl,sf}else t.flags&=-16777217}function $g(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Cv(n))if(L_())t.flags|=8192;else throw xs=Fl,sf}function au(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?gl():536870912,t.lanes|=n,mr|=n)}function Co(t,n){if(!ge)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,s=null;i!==null;)i.alternate!==null&&(s=i),i=i.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t.tail=null:i.sibling=null}}function Ze(t){var n=t.alternate!==null&&t.alternate.child===t.child,i=0,s=0;if(n)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,s|=l.subtreeFlags&1206910976,s|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=s,t.childLanes=i,n}function jy(t,n,i){var s=n.pendingProps;switch(Kc(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ze(n),null;case 1:return Ze(n),null;case 3:return i=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),sa(ln),T(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(ir(n)?ua(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Jc())),Ze(n),null;case 26:var l=n.type,c=n.memoizedState;return t===null?(ua(n),c!==null?(Ze(n),$g(n,c)):(Ze(n),Vf(n,l,null,s,i))):c?c!==t.memoizedState?(ua(n),Ze(n),$g(n,c)):(Ze(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&ua(n),Ze(n),Vf(n,l,t,s,i)),null;case 27:if(mt(n),i=ke.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ua(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Ze(n),n.subtreeFlags&=-33554433,null}t=Gt.current,ir(n)?Nm(n):(t=Sv(l,s,i),n.stateNode=t,ua(n))}return Ze(n),n.subtreeFlags&=-33554433,null;case 5:if(mt(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ua(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Ze(n),n.subtreeFlags&=-33554433,null}if(c=Gt.current,ir(n))Nm(n);else{var g=Fo(ke.current);switch(c){case 1:c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=g.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof s.is=="string"?g.createElement("select",{is:s.is}):g.createElement("select"),s.multiple?c.multiple=!0:s.size&&(c.size=s.size);break;default:c=typeof s.is=="string"?g.createElement(l,{is:s.is}):g.createElement(l)}}c[wt]=n,c[qt]=s;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)c.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=c;t:switch(Rn(c,l,s),l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&ua(n)}}return Ze(n),n.subtreeFlags&=-33554433,Vf(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,i),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&ua(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=ke.current,ir(n)){if(t=n.stateNode,i=n.memoizedProps,s=null,l=Sn,l!==null)switch(l.tag){case 27:case 5:s=l.memoizedProps}t[wt]=n,t=!!(t.nodeValue===i||s!==null&&s.suppressHydrationWarning===!0||J_(t.nodeValue,i)),t||Ra(n,!0)}else t=Fo(t).createTextNode(s),t[wt]=n,n.stateNode=t}return Ze(n),null;case 31:if(i=n.memoizedState,t===null||t.memoizedState!==null){if(s=ir(n),i!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[wt]=n}else ps(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ze(n),t=!1}else i=Jc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return n.flags&256?($n(n),n):($n(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Ze(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=ir(n),s!==null&&s.dehydrated!==null){if(t===null){if(!l)throw Error(r(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[wt]=n}else ps(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ze(n),l=!1}else l=Jc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?($n(n),n):($n(n),null)}return $n(n),(n.flags&128)!==0?(n.lanes=i,n):(i=s!==null,t=t!==null&&t.memoizedState!==null,i&&(s=n.child,l=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(l=s.alternate.memoizedState.cachePool.pool),c=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(c=s.memoizedState.cachePool.pool),c!==l&&(s.flags|=2048)),i!==t&&i&&(n.child.flags|=8192),au(n,n.updateQueue),Ze(n),null);case 4:return T(),t===null&&Eh(n.stateNode.containerInfo),n.flags|=67108864,Ze(n),null;case 10:return sa(n.type),Ze(n),null;case 19:if(df(n),s=n.memoizedState,s===null)return Ze(n),null;if(l=(n.flags&128)!==0,c=s.rendering,c===null)if(l)Co(s,!1);else{if(an!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=Xl(t),c!==null){for(n.flags|=128,Co(s,!1),t=c.updateQueue,n.updateQueue=t,au(n,t),n.subtreeFlags=0,t=i,i=n.child;i!==null;)Am(i,t),i=i.sibling;return Eo(n,bn.current&1|2),ge&&ia(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&X()>gu&&(n.flags|=128,l=!0,Co(s,!1),n.lanes=4194304)}else{if(!l)if(t=Xl(c),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,au(n,t),Co(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!c.alternate&&!ge)return Ze(n),null}else 2*X()-s.renderingStartTime>gu&&i!==536870912&&(n.flags|=128,l=!0,Co(s,!1),n.lanes=4194304);s.isBackwards?(c.sibling=n.child,n.child=c):(t=s.last,t!==null?t.sibling=c:n.child=c,s.last=c)}if(s.tail!==null){t=s.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=X(),t.sibling=null,c=bn.current,c=l?c&1|2:c&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!i||ge?Eo(n,c):(i=c,ae(Tn,n),ae(bn,i),Nn===null&&(Nn=n)),ge&&ia(n,s.treeForkCount),t}return Ze(n),null;case 22:case 23:return $n(n),ff(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(i&536870912)!==0&&(n.flags&128)===0&&(Ze(n),n.subtreeFlags&6&&(n.flags|=8192)):Ze(n),i=n.updateQueue,i!==null&&au(n,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==i&&(n.flags|=2048),t!==null&&Lt(Ss),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),n.memoizedState.cache!==i&&(n.flags|=2048),sa(ln),Ze(n),null;case 25:return null;case 30:return n.flags|=33554432,Ze(n),null}throw Error(r(156,n.tag))}function Zy(t,n){switch(Kc(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return sa(ln),T(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return mt(n),null;case 31:if(n.memoizedState!==null){if($n(n),n.alternate===null)throw Error(r(340));ps()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if($n(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));ps()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return df(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return T(),null;case 10:return sa(n.type),null;case 22:case 23:return $n(n),ff(),t!==null&&Lt(Ss),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return sa(ln),null;case 25:return null;default:return null}}function t_(t,n){switch(Kc(n),n.tag){case 3:sa(ln),T();break;case 26:case 27:case 5:mt(n);break;case 4:T();break;case 31:n.memoizedState!==null&&$n(n);break;case 13:$n(n);break;case 19:df(n);break;case 10:sa(n.type);break;case 22:case 23:$n(n),ff(),t!==null&&Lt(Ss);break;case 24:sa(ln)}}function wo(t,n){try{var i=n.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var l=s.next;i=l;do{if((i.tag&t)===t){s=void 0;var c=i.create,g=i.inst;s=c(),g.destroy=s}i=i.next}while(i!==l)}}catch(E){Ie(n,n.return,E)}}function za(t,n,i){try{var s=n.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var c=l.next;s=c;do{if((s.tag&t)===t){var g=s.inst,E=g.destroy;if(E!==void 0){g.destroy=void 0,l=n;var z=i,Z=E;try{Z()}catch(st){Ie(l,z,st)}}}s=s.next}while(s!==c)}}catch(st){Ie(n,n.return,st)}}function e_(t){var n=t.updateQueue;if(n!==null){var i=t.stateNode;try{km(n,i)}catch(s){Ie(t,t.return,s)}}}function n_(t,n,i){i.props=Ts(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(s){Ie(t,n,s)}}function Ii(t,n){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var l=t.stateNode,c=ta(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=uv(c)),s=l.ref;break;case 7:if(t.stateNode===null){var g=new ai(t);p(t.child,!1,Fx,g,void 0,void 0),t.stateNode=g}s=t.stateNode;break;default:s=t.stateNode}typeof i=="function"?t.refCleanup=i(s):i.current=s}}catch(E){Ie(t,n,E)}}function An(t,n){var i=t.ref,s=t.refCleanup;if(i!==null)if(typeof s=="function")try{s()}catch(l){Ie(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){Ie(t,n,l)}else i.current=null}function su(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var i=0;i<n.length;i++)mv(t.stateNode,n[i])}function i_(t){for(var n=t.return;n!==null&&(kf(n)&&mv(t.stateNode,n.stateNode),!Xf(n));)n=n.return}function Do(t){for(var n=t.return;n!==null&&(kf(n)&&Hx(t.stateNode,n.stateNode),!Xf(n));)n=n.return}function Xf(t){return t.tag===5||t.tag===3||t.tag===27}function kf(t){return t&&t.tag===7&&t.stateNode!==null}function qf(t){var n=t.type,i=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":i.autoFocus&&s.focus();break t;case"img":i.src?s.src=i.src:i.srcSet&&(s.srcset=i.srcSet)}}catch(l){Ie(t,t.return,l)}}function Yf(t,n,i){try{var s=t.stateNode;xx(s,t.type,i,n),s[qt]=n}catch(l){Ie(t,t.return,l)}}function a_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Xa(t.type)||t.tag===4}function Wf(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||a_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Xa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function jf(t,n,i,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,n):(n=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,n.appendChild(l),i=i._reactRootContainer,i!=null||n.onclick!==null||(n.onclick=Oi)),su(t,s),Ce=!0;else if(l!==4&&(l===27&&(su(t,s),s=null,Xa(t.type)&&(i=t.stateNode,n=null)),t=t.child,t!==null))for(jf(t,n,i,s),t=t.sibling;t!==null;)jf(t,n,i,s),t=t.sibling}function ru(t,n,i,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?i.insertBefore(l,n):i.appendChild(l),su(t,s),Ce=!0;else if(l!==4&&(l===27&&(su(t,s),s=null,Xa(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(ru(t,n,i,s),t=t.sibling;t!==null;)ru(t,n,i,s),t=t.sibling}function s_(t){var n=t.stateNode,i=t.memoizedProps;try{for(var s=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Rn(n,s,i),n[wt]=t,n[qt]=i}catch(c){Ie(t,t.return,c)}}var ou=!1,ti=null;function r_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(ou=!0)}var Bi=null;function o_(){var t=Bi;return Bi=null,t}var Vn=0;function fr(t,n,i,s,l){return Vn=0,l_(t.child,n,i,s,l)}function l_(t,n,i,s,l){for(var c=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(s!==null){var E=Nh(g);s.push(E),E.view&&(c=!0)}else c||Nh(g).view&&(c=!0);ou=!0,ov(g,Vn===0?n:n+"_"+Vn,i),Vn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||l_(t.child,n,i,s,l)&&(c=!0));t=t.sibling}return c}function Fi(t,n){for(;t!==null;)t.tag===5?lv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Fi(t.child,n)),t=t.sibling}function lu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(lu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var i=n.name;n=ea(n.default,n.share),n!=="none"&&(fr(t,i,n,null,!1)||Fi(t.child,!1))}t=t.sibling}}function Zf(t,n){if(t.tag===30){var i=t.stateNode,s=t.memoizedProps,l=ta(s,i),c=ea(s.default,i.paired?s.share:s.enter);c!=="none"?fr(t,l,c,null,!1)?(lu(t),i.paired||n||Sr(t,s.onEnter)):Fi(t.child,!1):lu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Zf(t,n),t=t.sibling;else lu(t)}function Kf(t){if(ti!==null&&ti.size!==0){var n=ti;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,s=i.name;if(s!=null&&s!=="auto"){var l=n.get(s);if(l!==void 0){var c=ea(i.default,i.share);if(c!=="none"&&(fr(t,s,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Sr(t,i.onShare)):Fi(t.child,!1)),n.delete(s),n.size===0)break}}}Kf(t)}t=t.sibling}}}function Qf(t){if(t.tag===30){var n=t.memoizedProps,i=ta(n,t.stateNode),s=ti!==null?ti.get(i):void 0,l=ea(n.default,s!==void 0?n.share:n.exit);l!=="none"&&(fr(t,i,l,null,!1)?s!==void 0?(l=t.stateNode,s.paired=l,l.paired=s,ti.delete(i),Sr(t,n.onShare)):Sr(t,n.onExit):Fi(t.child,!1)),ti!==null&&Kf(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Qf(t),t=t.sibling;else ti!==null&&Kf(t)}function u_(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,i=ta(n,t.stateNode);n=ea(n.default,n.update),t.flags&=-5,n!=="none"&&fr(t,i,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&u_(t);t=t.sibling}}function Jf(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Fi(t.child,!1))}Jf(t)}t=t.sibling}}function uu(t){if(t.tag===30)t.stateNode.paired=null,Fi(t.child,!1),Jf(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)uu(t),t=t.sibling;else Jf(t)}function c_(t){for(t=t.child;t!==null;)t.tag===30?Fi(t.child,!1):(t.subtreeFlags&33554432)!==0&&c_(t),t=t.sibling}function $f(t,n,i,s,l,c,g){for(var E=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(c!==null&&Vn<c.length){var Z=c[Vn],st=Nh(z);(Z.view||st.view)&&(E=!0);var gt;if(gt=(t.flags&4)===0)if(st.clip)gt=!0;else{gt=Z.rect;var Y=st.rect;gt=gt.y!==Y.y||gt.x!==Y.x||gt.height!==Y.height||gt.width!==Y.width}gt&&(t.flags|=4),st.abs?st=!Z.abs:(Z=Z.rect,st=st.rect,st=Z.height!==st.height||Z.width!==st.width),st&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&ov(z,Vn===0?i:i+"_"+Vn,l),E&&(t.flags&4)!==0||(Bi===null&&(Bi=[]),Bi.push(z,Vn===0?s:s+"_"+Vn,n.memoizedProps)),Vn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:$f(t,n.child,i,s,l,c,g)&&(E=!0));n=n.sibling}return E}function f_(t,n){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,s=t.stateNode,l=ta(i,s),c=ea(i.default,i.update),g;g=t.memoizedState,t.memoizedState=null,s=t;var E=t.child;Vn=0,l=$f(s,E,l,l,c,g,!1),(t.flags&4)!==0&&l&&Sr(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&f_(t);t=t.sibling}}var yn=!1,Pe=!1,Hi=!1,th=!1,h_=typeof WeakSet=="function"?WeakSet:Set,xn=null,Gi=!1,No=!1,cu=!1,eh=!1;function Ky(t,n,i){if(t=t.containerInfo,Ah=wr,t=gm(t),Hc(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var c=l.anchorOffset,g=l.focusNode;l=l.focusOffset;try{s.nodeType,g.nodeType}catch{s=null;break t}var E=0,z=-1,Z=-1,st=0,gt=0,Y=t,nt=null;e:for(;;){for(var Ut;Y!==s||c!==0&&Y.nodeType!==3||(z=E+c),Y!==g||l!==0&&Y.nodeType!==3||(Z=E+l),Y.nodeType===3&&(E+=Y.nodeValue.length),(Ut=Y.firstChild)!==null;)nt=Y,Y=Ut;for(;;){if(Y===t)break e;if(nt===s&&++st===c&&(z=E),nt===g&&++gt===l&&(Z=E),(Ut=Y.nextSibling)!==null)break;Y=nt,nt=Y.parentNode}Y=Ut}s=z===-1||Z===-1?null:{start:z,end:Z}}else s=null}s=s||{start:0,end:0}}else s=null;for(Rh={focusedElem:t,selectionRange:s},wr=!1,i=(i&335544064)===i,xn=n,n=i?9270:1024;xn!==null;){if(t=xn,i&&(s=t.deletions,s!==null))for(c=0;c<s.length;c++)i&&Qf(s[c]);if(t.alternate===null&&(t.flags&2)!==0)i&&r_(t),fu(i);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&i&&Qf(s),fu(i);continue}else if(s!==null&&s.memoizedState!==null){i&&r_(t),fu(i);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,xn=s):(i&&u_(t),fu(i))}}ti=null}function fu(t){for(;xn!==null;){var n=xn,i=t,s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&s!==null){i=void 0,l=s.memoizedProps,s=s.memoizedState;var c=n.stateNode;try{var g=Ts(n.type,l);i=c.getSnapshotBeforeUpdate(g,s),c.__reactInternalSnapshotBeforeUpdate=i}catch(E){Ie(n,n.return,E)}}break;case 3:if((l&1024)!==0){if(s=n.stateNode.containerInfo,i=s.nodeType,i===9)Oh(s);else if(i===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":Oh(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&s!==null&&(i=ta(s.memoizedProps,s.stateNode),l=n.memoizedProps,l=ea(l.default,l.update),l!=="none"&&fr(s,i,l,s.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,xn=s;break}xn=n.return}}function d_(t,n,i){var s=i.flags;switch(i.tag){case 0:case 11:case 15:Vi(t,i),s&4&&wo(5,i);break;case 1:if(Vi(t,i),s&4)if(t=i.stateNode,n===null)try{t.componentDidMount()}catch(g){Ie(i,i.return,g)}else{var l=Ts(i.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){Ie(i,i.return,g)}}s&64&&e_(i),s&512&&Ii(i,i.return);break;case 3:if(Vi(t,i),s&64&&(t=i.updateQueue,t!==null)){if(n=null,i.child!==null)switch(i.child.tag){case 27:case 5:n=i.child.stateNode;break;case 1:n=i.child.stateNode}try{km(t,n)}catch(g){Ie(i,i.return,g)}}break;case 27:n===null&&s&4&&s_(i);case 26:case 5:Vi(t,i),n===null&&s&4&&qf(i),s&512&&Ii(i,i.return);break;case 12:Vi(t,i);break;case 31:Vi(t,i),s&4&&__(t,i);break;case 13:Vi(t,i),s&4&&v_(t,i),s&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=lx.bind(null,i),Xx(t,i))));break;case 22:if(s=i.memoizedState!==null||yn,!s){var c=n!==null&&n.memoizedState!==null||Pe;n=yn,l=Pe,yn=s,(Pe=c)&&!l?(s=2,(i.subtreeFlags&8772)!==0&&(s|=1),Ei(t,i,s)):Vi(t,i),yn=n,Pe=l}break;case 30:Vi(t,i),s&512&&Ii(i,i.return);break;case 7:s&512&&Ii(i,i.return);default:Vi(t,i)}}function nh(t,n){for(t=t.child;t!==null;)p_(t,n),t=t.sibling}function p_(t,n){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(n){var s=i.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,g=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(z){Ie(t,t.return,z)}ih(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ce=!0}catch(z){Ie(t,t.return,z)}break;case 18:try{var E=t.stateNode;n?rv(E,!0):rv(t.stateNode,!1)}catch(z){Ie(t,t.return,z)}break;case 22:case 23:t.memoizedState===null&&nh(t,n);break;default:nh(t,n)}}function ih(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,s=n;switch(i.tag){case 4:p_(i,s);break t;case 22:i.memoizedState===null&&ih(i,s);break t;default:ih(i,s)}}t=t.sibling}}function m_(t){var n=t.alternate;n!==null&&(t.alternate=null,m_(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ee(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Qe=null,Xn=!1;function xi(t,n,i){for(i=i.child;i!==null;)g_(t,n,i),i=i.sibling}function g_(t,n,i){if(Je&&typeof Je.onCommitFiberUnmount=="function")try{Je.onCommitFiberUnmount(ye,i)}catch{}switch(i.tag){case 26:Pe||An(i,n),xi(t,n,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!Pe&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Pe||An(i,n),Do(i);var s=Qe,l=Xn;Xa(i.type)&&(Qe=i.stateNode,Xn=!1),xi(t,n,i),yv(i.stateNode,i.type,i.memoizedProps),Qe=s,Xn=l;break;case 5:Pe||An(i,n),Do(i);case 6:if(i.tag===6&&Do(i),s=Qe,l=Xn,Qe=null,xi(t,n,i),Qe=s,Xn=l,Qe!==null)if(Xn)try{(Qe.nodeType===9?Qe.body:Qe.nodeName==="HTML"?Qe.ownerDocument.body:Qe).removeChild(i.stateNode),Ce=!0}catch(c){Ie(i,n,c)}else try{Qe.removeChild(i.stateNode),Ce=!0}catch(c){Ie(i,n,c)}break;case 18:Qe!==null&&(Xn?(t=Qe,sv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),Dr(t)):sv(Qe,i.stateNode));break;case 4:s=Qe,l=Xn,Qe=i.stateNode.containerInfo,Xn=!0,xi(t,n,i),Qe=s,Xn=l;break;case 0:case 11:case 14:case 15:za(2,i,n),Pe||za(4,i,n),xi(t,n,i);break;case 1:Pe||(An(i,n),s=i.stateNode,typeof s.componentWillUnmount=="function"&&n_(i,n,s)),xi(t,n,i);break;case 21:xi(t,n,i);break;case 22:Pe=(s=Pe)||i.memoizedState!==null,xi(t,n,i),Pe=s;break;case 30:An(i,n),xi(t,n,i);break;case 7:Pe||An(i,n),xi(t,n,i);break;default:xi(t,n,i)}}function __(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Dr(t)}catch(i){Ie(n,n.return,i)}}}function v_(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Dr(t)}catch(i){Ie(n,n.return,i)}}function Qy(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new h_),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new h_),n;default:throw Error(r(435,t.tag))}}function hu(t,n){var i=Qy(t);n.forEach(function(s){if(!i.has(s)){i.add(s);var l=ux.bind(null,t,s);s.then(l,l)}})}function In(t,n,i){var s=n.deletions;if(s!==null)for(var l=0;l<s.length;l++){var c=s[l],g=t,E=n,z=E;t:for(;z!==null;){switch(z.tag){case 27:if(Xa(z.type)){Qe=z.stateNode,Xn=!1;break t}break;case 5:Qe=z.stateNode,Xn=!1;break t;case 3:case 4:Qe=z.stateNode.containerInfo,Xn=!0;break t}z=z.return}if(Qe===null)throw Error(r(160));g_(g,E,c),Qe=null,Xn=!1,g=c.alternate,g!==null&&(g.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)S_(n,t,i),n=n.sibling}var Mi=null;function S_(t,n,i){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var c=0;c<s.length;c++){var g=s[c];g.ref.impl=g.nextImpl}In(n,t,i),Bn(t),l&4&&(za(3,t,t.return),wo(3,t),za(5,t,t.return));break;case 1:In(n,t,i),Bn(t),l&512&&(Pe||s===null||An(s,s.return)),l&64&&yn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?n:i.concat(n))));break;case 26:if(c=Mi,In(n,t,i),Bn(t),l&512&&(Pe||s===null||An(s,s.return)),l&4)if(l=s!==null?s.memoizedState:null,i=t.memoizedState,s===null)if(i===null)if(t.stateNode===null)if(yn)t.stateNode=nv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,i=t.memoizedProps,l=c.ownerDocument||c;e:switch(n){case"title":s=l.getElementsByTagName("title")[0],(!s||s[Ne]||s[wt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(n),l.head.insertBefore(s,l.querySelector("head > title"))),Rn(s,n,i),s[wt]=t,Re(s),n=s;break t;case"link":if(c=Av("link","href",l).get(n+(i.href||""))){for(g=0;g<c.length;g++)if(s=c[g],s.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&s.getAttribute("rel")===(i.rel==null?null:i.rel)&&s.getAttribute("title")===(i.title==null?null:i.title)&&s.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){c.splice(g,1);break e}}s=l.createElement(n),Rn(s,n,i),l.head.appendChild(s);break;case"meta":if(c=Av("meta","content",l).get(n+(i.content||""))){for(g=0;g<c.length;g++)if(s=c[g],s.getAttribute("content")===(i.content==null?null:""+i.content)&&s.getAttribute("name")===(i.name==null?null:i.name)&&s.getAttribute("property")===(i.property==null?null:i.property)&&s.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&s.getAttribute("charset")===(i.charSet==null?null:i.charSet)){c.splice(g,1);break e}}s=l.createElement(n),Rn(s,n,i),l.head.appendChild(s);break;default:throw Error(r(468,n))}s[wt]=t,Re(s),n=s}t.stateNode=n}else yn||Gh(c,t.type,t.stateNode);else t.stateNode=bv(c,i,t.memoizedProps);else l!==i?(l===null?(n=s.stateNode,n===null||Pe||n.parentNode.removeChild(n)):l.count--,i===null?yn||Gh(c,t.type,t.stateNode):bv(c,i,t.memoizedProps)):i===null&&t.stateNode!==null&&Yf(t,t.memoizedProps,s.memoizedProps);break;case 27:In(n,t,i),Bn(t),l&512&&(Pe||s===null||An(s,s.return)),s!==null&&l&4&&Yf(t,t.memoizedProps,s.memoizedProps);break;case 5:if(c=Hi,Hi=!1,In(n,t,i),Hi=c,Bn(t),l&512&&(Pe||s===null||An(s,s.return)),t.flags&32){n=t.stateNode;try{Ws(n,""),Ce=!0}catch(st){Ie(t,t.return,st)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,Yf(t,n,s!==null?s.memoizedProps:n)),l&1024&&(th=!0);break;case 6:if(In(n,t,i),Bn(t),l&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,i=t.stateNode;try{i.nodeValue=n,Ce=!0}catch(st){Ie(t,t.return,st)}}break;case 3:if(Ce=!1,Ru=null,c=Mi,Mi=Ho(n.containerInfo),In(n,t,i),Mi=c,Bn(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{Dr(n.containerInfo)}catch(st){Ie(t,t.return,st)}th&&(th=!1,y_(t)),Ce=!1;break;case 4:l=Hi,Hi=yn,s=Hp(),c=Mi,Mi=Ho(t.stateNode.containerInfo),In(n,t,i),Bn(t),Mi=c,Ce&&No&&(cu=!0),Ce=s,Hi=l;break;case 12:In(n,t,i),Bn(t);break;case 31:In(n,t,i),Bn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,hu(t,n)));break;case 13:In(n,t,i),Bn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(mu=X()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,hu(t,n)));break;case 22:c=t.memoizedState!==null,g=s!==null&&s.memoizedState!==null;var E=yn,z=Pe,Z=Hi;yn=E||c,Hi=Z||c,Pe=z||g,In(n,t,i),Pe=z,Hi=Z,yn=E,Bn(t),l&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||s===null||g||yn||Pe||(n=g||Pe,i=yn,s=Pe,yn=c||yn,Pe=n,Ia(t,2),yn=i,Pe=s),!c&&Hi||nh(t,c)),l&4&&(n=t.updateQueue,n!==null&&(i=n.retryQueue,i!==null&&(n.retryQueue=null,hu(t,i))));break;case 19:In(n,t,i),Bn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,hu(t,n)));break;case 30:l&512&&(Pe||s===null||An(s,s.return)),l=Hp(),c=No,g=(i&335544064)===i,E=t.memoizedProps,No=g&&ea(E.default,E.update)!=="none",In(n,t,i),Bn(t),g&&s!==null&&Ce&&(t.flags|=4),No=c,Ce=l;break;case 21:break;case 7:l&512&&(Pe||s===null||An(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:In(n,t,i),Bn(t)}}function Bn(t){var n=t.flags;if(n&2){try{for(var i,s=t.return;s!==null;){if(a_(s)){i=s;break}s=s.return}s=null;for(var l=t.return;l!==null;){if(kf(l)){var c=l.stateNode;s===null?s=[c]:s.push(c)}if(Xf(l))break;l=l.return}var g=s;if(i==null)throw Error(r(160));switch(i.tag){case 27:var E=i.stateNode,z=Wf(t);ru(t,z,E,g);break;case 5:var Z=i.stateNode;i.flags&32&&(Ws(Z,""),i.flags&=-33);var st=Wf(t);ru(t,st,Z,g);break;case 3:case 4:var gt=i.stateNode.containerInfo,Y=Wf(t);jf(t,Y,gt,g);break;default:throw Error(r(161))}}catch(nt){Ie(t,t.return,nt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function y_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;y_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,wr=!0,n.reset(),wr=!1),t=t.sibling}}function hr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)x_(n,t),n=n.sibling;else f_(n)}function x_(t,n){var i=t.alternate;if(i===null)Zf(t,!1);else switch(t.tag){case 3:if(eh=Gi=!1,o_(),hr(n,t),!Gi&&!cu){if(t=Bi,t!==null)for(var s=0;s<t.length;s+=3){i=t[s];var l=t[s+1];lv(i,t[s+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),eh=!0}Bi=null;break;case 5:hr(n,t);break;case 4:s=Gi,Gi=!1,hr(n,t),Gi&&(cu=!0),Gi=s;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?Zf(t,!1):hr(n,t));break;case 30:s=Gi,l=o_(),Gi=!1,hr(n,t),Gi&&(t.flags|=4);var c=t.memoizedProps,g=t.stateNode;n=ta(c,g),g=ta(i.memoizedProps,g);var E=ea(c.default,c.update);E==="none"?n=!1:(c=i.memoizedState,i.memoizedState=null,i=t.child,Vn=0,n=$f(t,i,n,g,E,c,!0),Vn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Sr(t,t.memoizedProps.onUpdate),Bi=l):l!==null&&(l.push.apply(l,Bi),Bi=l),Gi=(t.flags&32)!==0?!0:s;break;default:hr(n,t)}}function Vi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)d_(t,n.alternate,n),n=n.sibling}function Ia(t,n){for(t=t.child;t!==null;){var i=t,s=n;switch(i.tag){case 0:case 11:case 14:case 15:za(4,i,i.return),Ia(i,s);break;case 1:An(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&n_(i,i.return,l),Ia(i,s);break;case 27:(s&2)!==0&&yv(i.stateNode,i.type,i.memoizedProps);case 5:An(i,i.return),i.tag!==5&&i.tag!==27||Do(i),Ia(i,s);break;case 6:Do(i);break;case 26:An(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||Pe||l.parentNode.removeChild(l),Ia(i,s);break;case 22:i.memoizedState===null&&Ia(i,s);break;case 30:An(i,i.return),Ia(i,s);break;case 7:An(i,i.return);default:Ia(i,s)}t=t.sibling}}function Ei(t,n,i){for(i=(n.subtreeFlags&8772)!==0?i:i&-2,n=n.child;n!==null;){var s=n.alternate,l=t,c=n,g=c.flags,E=(i&1)!==0;switch(c.tag){case 0:case 11:case 15:Ei(l,c,i),wo(4,c);break;case 1:if(Ei(l,c,i),s=c,l=s.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(st){Ie(s,s.return,st)}if(s=c,l=s.updateQueue,l!==null){var z=s.stateNode;try{var Z=l.shared.hiddenCallbacks;if(Z!==null)for(l.shared.hiddenCallbacks=null,l=0;l<Z.length;l++)Xm(Z[l],z)}catch(st){Ie(s,s.return,st)}}E&&g&64&&e_(c),Ii(c,c.return);break;case 27:(i&2)!==0&&s_(c);case 5:c.tag!==5&&c.tag!==27||i_(c),Ei(l,c,i),E&&s===null&&g&4&&qf(c),Ii(c,c.return);break;case 6:i_(c);break;case 26:z=c.stateNode,c.memoizedState!==null||z===null||yn||Gh(Ho(z.ownerDocument),c.type,z),Ei(l,c,i),E&&s===null&&g&4&&qf(c),Ii(c,c.return);break;case 12:Ei(l,c,i);break;case 31:Ei(l,c,i),E&&g&4&&__(l,c);break;case 13:Ei(l,c,i),E&&g&4&&v_(l,c);break;case 22:c.memoizedState===null&&Ei(l,c,i),Ii(c,c.return);break;case 30:Ei(l,c,i),Ii(c,c.return);break;case 7:Ii(c,c.return);default:Ei(l,c,i)}n=n.sibling}}function ah(t,n){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&go(i))}function sh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&go(t))}function mi(t,n,i,s){var l=(i&335544064)===i;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)M_(t,n,i,s),n=n.sibling;else l&&c_(n)}function M_(t,n,i,s){var l=(i&335544064)===i;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&uu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:mi(t,n,i,s),c&2048&&wo(9,n);break;case 1:mi(t,n,i,s);break;case 3:mi(t,n,i,s),l&&eh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&go(c)));break;case 12:if(c&2048){mi(t,n,i,s),c=n.stateNode;try{var g=n.memoizedProps,E=g.id,z=g.onPostCommit;typeof z=="function"&&z(E,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(Z){Ie(n,n.return,Z)}}else mi(t,n,i,s);break;case 31:mi(t,n,i,s);break;case 13:mi(t,n,i,s);break;case 23:break;case 22:g=n.stateNode,E=n.alternate,n.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&uu(E),g._visibility&2?mi(t,n,i,s):Uo(t,n)):(l&&E!==null&&E.memoizedState!==null&&uu(n),g._visibility&2?mi(t,n,i,s):(g._visibility|=2,dr(t,n,i,s,(n.subtreeFlags&10256)!==0||!1))),c&2048&&ah(E,n);break;case 24:mi(t,n,i,s),c&2048&&sh(n.alternate,n);break;case 30:l&&(c=n.alternate,c!==null&&(Fi(c.child,!0),Fi(n.child,!0))),mi(t,n,i,s);break;default:mi(t,n,i,s)}}function dr(t,n,i,s,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,g=n,E=i,z=s,Z=g.flags;switch(g.tag){case 0:case 11:case 15:dr(c,g,E,z,l),wo(8,g);break;case 23:break;case 22:var st=g.stateNode;g.memoizedState!==null?st._visibility&2?dr(c,g,E,z,l):Uo(c,g):(st._visibility|=2,dr(c,g,E,z,l)),l&&Z&2048&&ah(g.alternate,g);break;case 24:dr(c,g,E,z,l),l&&Z&2048&&sh(g.alternate,g);break;default:dr(c,g,E,z,l)}n=n.sibling}}function Uo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var i=t,s=n,l=s.flags;switch(s.tag){case 22:Uo(i,s),l&2048&&ah(s.alternate,s);break;case 24:Uo(i,s),l&2048&&sh(s.alternate,s);break;default:Uo(i,s)}n=n.sibling}}var bs=8192;function As(t,n,i){if(t.subtreeFlags&bs)for(t=t.child;t!==null;)E_(t,n,i),t=t.sibling}function E_(t,n,i){switch(t.tag){case 26:As(t,n,i),t.flags&bs&&(t.memoizedState!==null?iM(i,Mi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Dv(i,t)));break;case 5:As(t,n,i),t.flags&bs&&(t=t.stateNode,(n&335544128)===n&&Dv(i,t));break;case 3:case 4:var s=Mi;Mi=Ho(t.stateNode.containerInfo),As(t,n,i),Mi=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=bs,bs=16777216,As(t,n,i),bs=s):As(t,n,i));break;case 30:if((t.flags&bs)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var l=t.stateNode;l.paired=null,ti===null&&(ti=new Map),ti.set(s,l)}As(t,n,i);break;default:As(t,n,i)}}function T_(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Lo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];xn=s,A_(s,t)}T_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)b_(t),t=t.sibling}function b_(t){switch(t.tag){case 0:case 11:case 15:Lo(t),t.flags&2048&&za(9,t,t.return);break;case 3:Lo(t);break;case 12:Lo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,du(t)):Lo(t);break;default:Lo(t)}}function du(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];xn=s,A_(s,t)}T_(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:za(8,n,n.return),du(n);break;case 22:i=n.stateNode,i._visibility&2&&(i._visibility&=-3,du(n));break;default:du(n)}t=t.sibling}}function A_(t,n){for(;xn!==null;){var i=xn;switch(i.tag){case 0:case 11:case 15:za(8,i,n);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var s=i.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:go(i.memoizedState.cache)}if(s=i.child,s!==null)s.return=i,xn=s;else t:for(i=t;xn!==null;){s=xn;var l=s.sibling,c=s.return;if(m_(s),s===i){xn=null;break t}if(l!==null){l.return=c,xn=l;break t}xn=c}}}var Jy={getCacheForType:function(t){var n=En(ln),i=n.data.get(t);return i===void 0&&(i=t(),n.data.set(t,i)),i},cacheSignal:function(){return En(ln).controller.signal}},$y=typeof WeakMap=="function"?WeakMap:Map,Le=0,qe=null,ve=null,xe=0,ze=0,ei=null,Ba=!1,pr=!1,rh=!1,ca=0,an=0,Fa=0,Rs=0,pu=0,ni=0,mr=0,Oo=null,kn=null,oh=!1,mu=0,R_=0,gu=1/0,_u=null,Ha=null,$e=0,Ti=null,Cs=null,Xi=0,lh=0,uh=null,C_=null,gr=null,_r=null,vr=null,Po=0,vu=null;function ii(){return(Le&2)!==0&&xe!==0?xe&-xe:Mt.T!==null?Sh():Tt()}function w_(){if(ni===0)if((xe&536870912)===0||ge){var t=Qi;Qi<<=1,(Qi&3932160)===0&&(Qi=262144),ni=t}else ni=536870912;return t=Tn.current,t!==null&&(t.flags|=32),ni}function Sr(t,n){if(n!=null){var i=t.stateNode,s=i.ref;s===null&&(s=i.ref=uv(ta(t.memoizedProps,i))),_r===null&&(_r=[]),_r.push(n.bind(null,s))}}function qn(t,n,i){(t===qe&&(ze===2||ze===9)||t.cancelPendingCommit!==null)&&(yr(t,0),Ga(t,xe,ni,!1)),us(t,i),((Le&2)===0||t!==qe)&&(t===qe&&((Le&2)===0&&(Rs|=i),an===4&&Ga(t,xe,ni,!1)),ki(t))}function D_(t,n,i){if((Le&6)!==0)throw Error(r(327));var s=!i&&(n&127)===0&&(n&t.expiredLanes)===0||xa(t,n),l=s?nx(t,n):fh(t,n,!0),c=s;do{if(l===0){pr&&!s&&Ga(t,n,0,!1);break}else{if(i=t.current.alternate,c&&!tx(i)){l=fh(t,n,!1),c=!1;continue}if(l===2){if(c=n,t.errorRecoveryDisabledLanes&c)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var E=t;l=Oo;var z=E.current.memoizedState.isDehydrated;if(z&&(yr(E,g).flags|=256),g=fh(E,g,!1),g!==2&&g!==6){if(rh&&!z){E.errorRecoveryDisabledLanes|=c,Rs|=c,l=4;break t}c=kn,kn=l,c!==null&&(kn===null?kn=c:kn.push.apply(kn,c))}l=g}if(c=!1,l!==2)continue}}if(l===1){yr(t,0),Ga(t,n,0,!0);break}t:{switch(s=t,c=l,c){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ga(s,n,ni,!Ba);break t;case 2:kn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(l=mu+300-X(),10<l)){if(Ga(s,n,ni,!Ba),ls(s,0,!0)!==0)break t;Xi=n,s.timeoutHandle=Dh(N_.bind(null,s,i,kn,_u,oh,n,ni,Rs,mr,Ba,c,"Throttled",-0,0),l);break t}N_(s,i,kn,_u,oh,n,ni,Rs,mr,Ba,c,null,-0,0)}}break}while(!0);ki(t)}function N_(t,n,i,s,l,c,g,E,z,Z,st,gt,Y,nt){t.timeoutHandle=-1;var Ut=n.subtreeFlags,Yt=(c&335544064)===c;if(gt=null,(Yt||Ut&8192||(Ut&16785408)===16785408)&&(gt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Oi},ti=null,E_(n,c,gt),Yt&&(Ut=gt,Yt=t.containerInfo,Yt=(Yt.nodeType===9?Yt:Yt.ownerDocument).__reactViewTransition,Yt!=null&&(Ut.count++,Ut.waitingForViewTransition=!0,Ut=Xo.bind(Ut),Yt.finished.then(Ut,Ut))),Ut=(c&62914560)===c?mu-X():(c&4194048)===c?R_-X():0,Ut=aM(gt,Ut),Ut!==null)){Xi=c,t.cancelPendingCommit=Ut(F_.bind(null,t,n,c,i,s,l,g,E,z,Z,st,gt,null,Y,nt)),Ga(t,c,g,!Z);return}F_(t,n,c,i,s,l,g,E,z,Z,st,gt)}function tx(t){for(var n=t;;){var i=n.tag;if((i===0||i===11||i===15)&&n.flags&16384&&(i=n.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var s=0;s<i.length;s++){var l=i[s],c=l.getSnapshot;l=l.value;try{if(!Jn(c(),l))return!1}catch{return!1}}if(i=n.child,n.subtreeFlags&16384&&i!==null)i.return=n,n=i;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ga(t,n,i,s){n=ml(t,n),n&=~pu,n&=~Rs,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var l=n;0<l;){var c=31-wn(l),g=1<<c;s[c]=-1,l&=~g}i!==0&&C(t,i,n)}function Su(){return(Le&6)===0?(zo(0),!1):!0}function ch(){if(ve!==null){if(ze===0)var t=ve.return;else t=ve,aa=ms=null,vf(t),rr=null,So=0,t=ve;for(;t!==null;)t_(t.alternate,t),t=t.return;ve=null}}function yr(t,n){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,Tx(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),Xi=0,ch(),qe=t,ve=i=na(t.current,null),xe=n,ze=0,ei=null,Ba=!1,pr=xa(t,n),rh=!1,mr=ni=pu=Rs=Fa=an=0,kn=Oo=null,oh=!1,ca=ml(t,n),Rl(),i}function U_(t,n){fe=null,Mt.H=Jl,n===sr||n===Bl?(n=Fm(),ze=3):n===sf?(n=Fm(),ze=4):ze=n===Lf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ei=n,ve===null&&(an=1,$l(t,fi(n,t.current)))}function L_(){var t=Tn.current;return t===null?!0:(xe&4194048)===xe?Nn===null:(xe&62914560)===xe||(xe&536870912)!==0?t===Nn:!1}function O_(){var t=Mt.H;return Mt.H=Jl,t===null?Jl:t}function P_(){var t=Mt.A;return Mt.A=Jy,t}function yu(){an=4,Ba||(xe&4194048)!==xe&&Tn.current!==null||(pr=!0),(Fa&134217727)===0&&(Rs&134217727)===0||qe===null||Ga(qe,xe,ni,!1)}function fh(t,n,i){var s=Le;Le|=2;var l=O_(),c=P_();(qe!==t||xe!==n)&&(_u=null,yr(t,n)),n=!1;var g=an;t:do try{if(ze!==0&&ve!==null){var E=ve,z=ei;switch(ze){case 8:ch(),g=6;break t;case 3:case 2:case 9:case 6:Tn.current===null&&(n=!0);var Z=ze;if(ze=0,ei=null,xr(t,E,z,Z),i&&pr){g=0;break t}break;default:Z=ze,ze=0,ei=null,xr(t,E,z,Z)}}ex(),g=an;break}catch(st){U_(t,st)}while(!0);return n&&t.shellSuspendCounter++,aa=ms=null,Le=s,Mt.H=l,Mt.A=c,ve===null&&(qe=null,xe=0,Rl()),g}function ex(){for(;ve!==null;)z_(ve)}function nx(t,n){var i=Le;Le|=2;var s=O_(),l=P_();qe!==t||xe!==n?(_u=null,gu=X()+500,yr(t,n)):pr=xa(t,n);t:do try{if(ze!==0&&ve!==null){n=ve;var c=ei;e:switch(ze){case 1:ze=0,ei=null,xr(t,n,c,1);break;case 2:case 9:if(Im(c)){ze=0,ei=null,I_(n);break}n=function(){ze!==2&&ze!==9||qe!==t||(ze=7),ki(t)},c.then(n,n);break t;case 3:ze=7;break t;case 4:ze=5;break t;case 7:Im(c)?(ze=0,ei=null,I_(n)):(ze=0,ei=null,xr(t,n,c,7));break;case 5:var g=null;switch(ve.tag){case 26:g=ve.memoizedState;case 5:case 27:var E=ve;if(g?Cv(g):E.stateNode.complete){ze=0,ei=null;var z=E.sibling;if(z!==null)ve=z;else{var Z=E.return;Z!==null?(ve=Z,xu(Z)):ve=null}break e}}ze=0,ei=null,xr(t,n,c,5);break;case 6:ze=0,ei=null,xr(t,n,c,6);break;case 8:ch(),an=6;break t;default:throw Error(r(462))}}ix();break}catch(st){U_(t,st)}while(!0);return aa=ms=null,Mt.H=s,Mt.A=l,Le=i,ve!==null?0:(qe=null,xe=0,Rl(),an)}function ix(){for(;ve!==null&&!zt();)z_(ve)}function z_(t){var n=Jg(t.alternate,t,ca);t.memoizedProps=t.pendingProps,n===null?xu(t):ve=n}function I_(t){var n=t,i=n.alternate;switch(n.tag){case 15:case 0:n=qg(i,n,n.pendingProps,n.type,void 0,xe);break;case 11:n=qg(i,n,n.pendingProps,n.type.render,n.ref,xe);break;case 5:vf(n);var s=n;s===Sn&&(ge?(Ll(s),s.tag===5&&s.stateNode!=null&&(je=s.stateNode)):(Ll(s),ge=!0));default:t_(i,n),n=ve=Am(n,ca),n=Jg(i,n,ca)}t.memoizedProps=t.pendingProps,n===null?xu(t):ve=n}function xr(t,n,i,s){aa=ms=null,vf(n),rr=null,So=0;var l=n.return;try{if(ky(t,l,n,i,xe)){an=1,$l(t,fi(i,t.current)),ve=null;return}}catch(c){if(l!==null)throw ve=l,c;an=1,$l(t,fi(i,t.current)),ve=null;return}n.flags&32768?(ge||s===1?t=!0:pr||(xe&536870912)!==0?t=!1:(Ba=t=!0,(s===2||s===9||s===3||s===6)&&(s=Tn.current,s!==null&&s.tag===13&&(s.flags|=16384))),B_(n,t)):xu(n)}function xu(t){var n=t;do{if((n.flags&32768)!==0){B_(n,Ba);return}t=n.return;var i=jy(n.alternate,n,ca);if(i!==null){ve=i;return}if(n=n.sibling,n!==null){ve=n;return}ve=n=t}while(n!==null);an===0&&(an=5)}function B_(t,n){do{var i=Zy(t.alternate,t);if(i!==null){i.flags&=32767,ve=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!n&&(t=t.sibling,t!==null)){ve=t;return}ve=t=i}while(t!==null);an=6,ve=null}function F_(t,n,i,s,l,c,g,E,z,Z,st,gt){t.cancelPendingCommit=null;do Mu();while($e!==0);if((Le&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===qe&&(ve=qe=null,xe=0),Cs=n,Ti=t,Xi=i,uh=l,C_=s,ax(t,n,i,g,E,z,gt)}}function ax(t,n,i,s,l,c,g){var E=n.lanes|n.childLanes;if(lh=E,E|=qc,Mc(t,i,E,s,l,c),_r=null,(i&335544064)===i?(vr=Uy(t),s=10262):(vr=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,cx(Et,function(){return mh(),null})):(t.callbackNode=null,t.callbackPriority=0),ou=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=Mt.T,Mt.T=null,l=Wt.p,Wt.p=2,c=Le,Le|=4;try{Ky(t,n,i)}finally{Le=c,Wt.p=l,Mt.T=s}}$e=1,ou?gr=Dx(g,t.containerInfo,vr,hh,dh,rx,ph,mh,sx):(hh(),dh(),ph())}function sx(t){if($e!==0){var n=Ti.onRecoverableError;n(t,{componentStack:null})}}function rx(){$e===3&&($e=0,x_(Cs,Ti),$e=4)}function hh(){if($e===1){$e=0;var t=Ti,n=Cs,i=Xi,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=Mt.T,Mt.T=null;var l=Wt.p;Wt.p=2;var c=Le;Le|=4;try{No=cu=!1,S_(n,t,i),i=Rh;var g=gm(t.containerInfo),E=i.focusedElem,z=i.selectionRange;if(g!==E&&E&&E.ownerDocument&&mm(E.ownerDocument.documentElement,E)){if(z!==null&&Hc(E)){var Z=z.start,st=z.end;if(st===void 0&&(st=Z),"selectionStart"in E)E.selectionStart=Z,E.selectionEnd=Math.min(st,E.value.length);else{var gt=E.ownerDocument||document,Y=gt&&gt.defaultView||window;if(Y.getSelection){var nt=Y.getSelection(),Ut=E.textContent.length,Yt=Math.min(z.start,Ut),he=z.end===void 0?Yt:Math.min(z.end,Ut);!nt.extend&&Yt>he&&(g=he,he=Yt,Yt=g);var j=pm(E,Yt),V=pm(E,he);if(j&&V&&(nt.rangeCount!==1||nt.anchorNode!==j.node||nt.anchorOffset!==j.offset||nt.focusNode!==V.node||nt.focusOffset!==V.offset)){var et=gt.createRange();et.setStart(j.node,j.offset),nt.removeAllRanges(),Yt>he?(nt.addRange(et),nt.extend(V.node,V.offset)):(et.setEnd(V.node,V.offset),nt.addRange(et))}}}}for(gt=[],nt=E;nt=nt.parentNode;)nt.nodeType===1&&gt.push({element:nt,left:nt.scrollLeft,top:nt.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<gt.length;E++){var pt=gt[E];pt.element.scrollLeft=pt.left,pt.element.scrollTop=pt.top}}wr=!!Ah,Rh=Ah=null}finally{Le=c,Wt.p=l,Mt.T=s}}t.current=n,$e=2}}function dh(){if($e===2){$e=0;var t=Ti,n=Cs,i=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||i){i=Mt.T,Mt.T=null;var s=Wt.p;Wt.p=2;var l=Le;Le|=4;try{d_(t,n.alternate,n)}finally{Le=l,Wt.p=s,Mt.T=i}}$e=3}}function ph(){if($e===4||$e===3){$e=0;var t=gr;gr=null,ce();var n=Ti,i=Cs,s=Xi,l=C_,c=(s&335544064)===s?10262:10256;if((i.subtreeFlags&c)!==0||(i.flags&c)!==0?$e=5:($e=0,Cs=Ti=null,H_(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(Ha=null),tt(s),i=i.stateNode,Je&&typeof Je.onCommitFiberRoot=="function")try{Je.onCommitFiberRoot(ye,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Mt.T,c=Wt.p,Wt.p=2,Mt.T=null;try{for(var g=n.onRecoverableError,E=0;E<l.length;E++){var z=l[E];g(z.value,{componentStack:z.stack})}}finally{Mt.T=i,Wt.p=c}}if(l=_r,g=vr,vr=null,l!==null&&(_r=null,g===null&&(g=[]),t!==null))for(z=0;z<l.length;z++)i=(0,l[z])(g),i!==void 0&&t.finished.finally(i);(Xi&3)!==0&&Mu(),ki(n),c=n.pendingLanes,(s&261930)!==0&&(c&42)!==0?n===vu?Po++:(Po=0,vu=n):(Po=0,vu=null),zo(0)}}function H_(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,go(n)))}function Mu(){return gr!==null&&(gr.skipTransition(),gr=null),hh(),dh(),ph(),mh()}function mh(){if($e!==5)return!1;var t=Ti,n=lh;lh=0;var i=tt(Xi),s=Mt.T,l=Wt.p;try{Wt.p=32>i?32:i,Mt.T=null,i=uh,uh=null;var c=Ti,g=Xi;if($e=0,Cs=Ti=null,Xi=0,(Le&6)!==0)throw Error(r(331));var E=Le;if(Le|=4,b_(c.current),M_(c,c.current,g,i),Le=E,zo(0,!1),Je&&typeof Je.onPostCommitFiberRoot=="function")try{Je.onPostCommitFiberRoot(ye,c)}catch{}return!0}finally{Wt.p=l,Mt.T=s,H_(t,n)}}function G_(t,n,i){n=fi(i,n),n=Uf(t.stateNode,n,2),t=Ua(t,n,2),t!==null&&(us(t,2),ki(t))}function Ie(t,n,i){if(t.tag===3)G_(t,t,i);else for(;n!==null;){if(n.tag===3){G_(n,t,i);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Ha===null||!Ha.has(s))){t=fi(i,t),i=Ig(2),s=Ua(n,i,2),s!==null&&(Bg(i,s,n,t),us(s,2),ki(s));break}}n=n.return}}function gh(t,n,i){var s=t.pingCache;if(s===null){s=t.pingCache=new $y;var l=new Set;s.set(n,l)}else l=s.get(n),l===void 0&&(l=new Set,s.set(n,l));l.has(i)||(rh=!0,l.add(i),t=ox.bind(null,t,n,i),n.then(t,t))}function ox(t,n,i){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,qe===t&&(xe&i)===i&&((an===4||an===3&&(xe&62914560)===xe&&300>X()-mu)&&(Le&2)===0?yr(t,0):pu|=i,mr===xe&&(mr=0)),ki(t)}function V_(t,n){n===0&&(n=gl()),t=hs(t,n),t!==null&&(us(t,n),ki(t))}function lx(t){var n=t.memoizedState,i=0;n!==null&&(i=n.retryLane),V_(t,i)}function ux(t,n){var i=0;switch(t.tag){case 31:case 13:var s=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),V_(t,i)}function cx(t,n){return ie(t,n)}var Mr=null,Er=null,_h=!1,Eu=!1,vh=!1,Va=0;function ki(t){t!==Er&&t.next===null&&(Er===null?Mr=Er=t:Er=Er.next=t),Eu=!0,_h||(_h=!0,hx())}function zo(t,n){if(!vh&&Eu){vh=!0;do for(var i=!1,s=Mr;s!==null;){if(t!==0){var l=s.pendingLanes;if(l===0)var c=0;else{var g=s.suspendedLanes,E=s.pingedLanes;c=(1<<31-wn(42|t)+1)-1,c&=l&~(g&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(i=!0,Y_(s,c))}else c=xe,c=ls(s,s===qe?c:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(c&3)===0||xa(s,c)||(i=!0,Y_(s,c));s=s.next}while(i);vh=!1}}function fx(){X_()}function X_(){Eu=_h=!1;var t=0;Va!==0&&Ex()&&(t=Va);for(var n=X(),i=null,s=Mr;s!==null;){var l=s.next,c=k_(s,n);c===0?(s.next=null,i===null?Mr=l:i.next=l,l===null&&(Er=i)):(i=s,(t!==0||(c&3)!==0)&&(Eu=!0)),s=l}$e!==0&&$e!==5||zo(t),Va!==0&&(Va=0)}function k_(t,n){for(var i=t.suspendedLanes,s=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var g=31-wn(c),E=1<<g,z=l[g];z===-1?((E&i)===0||(E&s)!==0)&&(l[g]=xc(E,n)):z<=n&&(t.expiredLanes|=E),c&=~E}if(n=qe,i=xe,i=ls(t,t===n?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,i===0||t===n&&(ze===2||ze===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&Kt(s),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||xa(t,i)){if(n=i&-i,n===t.callbackPriority)return n;switch(s!==null&&Kt(s),tt(i)){case 2:case 8:i=Xt;break;case 32:i=Et;break;case 268435456:i=jt;break;default:i=Et}return s=q_.bind(null,t),i=ie(i,s),t.callbackPriority=n,t.callbackNode=i,n}return s!==null&&s!==null&&Kt(s),t.callbackPriority=2,t.callbackNode=null,2}function q_(t,n){if($e!==0&&$e!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(Mu()&&t.callbackNode!==i)return null;var s=xe;return s=ls(t,t===qe?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(D_(t,s,n),k_(t,X()),t.callbackNode!=null&&t.callbackNode===i?q_.bind(null,t):null)}function Y_(t,n){if(Mu())return null;D_(t,n,!0)}function hx(){bx(function(){(Le&6)!==0?ie(Dt,fx):X_()})}function Sh(){if(Va===0){var t=vs;t===0&&(t=rs,rs<<=1,(rs&261888)===0&&(rs=256)),Va=t}return Va}function W_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Sl(t)}function dx(t,n,i,s,l){if(n==="submit"&&i&&i.stateNode===l){var c=W_((l[qt]||null).action),g=s.submitter;g&&(n=(n=g[qt]||null)?W_(n.formAction):g.getAttribute("formAction"),n!==null&&(c=n,g=null));var E=new El("action","action",null,s,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Va!==0){var z=new FormData(l,g);Rf(i,{pending:!0,data:z,method:l.method,action:c},null,z)}}else typeof c=="function"&&(E.preventDefault(),z=new FormData(l,g),Rf(i,{pending:!0,data:z,method:l.method,action:c},c,z))},currentTarget:l}]})}}for(var yh=0;yh<kc.length;yh++){var xh=kc[yh],px=xh.toLowerCase(),mx=xh[0].toUpperCase()+xh.slice(1);yi(px,"on"+mx)}yi(Sm,"onAnimationEnd"),yi(ym,"onAnimationIteration"),yi(xm,"onAnimationStart"),yi("dblclick","onDoubleClick"),yi("focusin","onFocus"),yi("focusout","onBlur"),yi(Ty,"onTransitionRun"),yi(by,"onTransitionStart"),yi(Ay,"onTransitionCancel"),yi(Mm,"onTransitionEnd"),en("onMouseEnter",["mouseout","mouseover"]),en("onMouseLeave",["mouseout","mouseover"]),en("onPointerEnter",["pointerout","pointerover"]),en("onPointerLeave",["pointerout","pointerover"]),on("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),on("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),on("onBeforeInput",["compositionend","keypress","textInput","paste"]),on("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),on("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),on("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Io="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),gx=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Io));function j_(t,n){n=(n&4)!==0;for(var i=0;i<t.length;i++){var s=t[i],l=s.event;s=s.listeners;t:{var c=void 0;if(n)for(var g=s.length-1;0<=g;g--){var E=s[g],z=E.instance,Z=E.currentTarget;if(E=E.listener,z!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=Z;try{c(l)}catch(st){Al(st)}l.currentTarget=null,c=z}else for(g=0;g<s.length;g++){if(E=s[g],z=E.instance,Z=E.currentTarget,E=E.listener,z!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=Z;try{c(l)}catch(st){Al(st)}l.currentTarget=null,c=z}}}}function Se(t,n){var i=n[te];i===void 0&&(i=n[te]=new Set);var s=t+"__bubble";i.has(s)||(Z_(n,t,2,!1),i.add(s))}function Mh(t,n,i){var s=0;n&&(s|=4),Z_(i,t,s,n)}var Tu="_reactListening"+Math.random().toString(36).slice(2);function Eh(t){if(!t[Tu]){t[Tu]=!0,We.forEach(function(i){i!=="selectionchange"&&(gx.has(i)||Mh(i,!1,t),Mh(i,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Tu]||(n[Tu]=!0,Mh("selectionchange",!1,n))}}function Z_(t,n,i,s){switch(Bv(n)){case 2:var l=lM;break;case 8:l=uM;break;default:l=Xh}i=l.bind(null,n,i,t),l=void 0,!Dc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),s?l!==void 0?t.addEventListener(n,i,{capture:!0,passive:l}):t.addEventListener(n,i,!0):l!==void 0?t.addEventListener(n,i,{passive:l}):t.addEventListener(n,i,!1)}function Th(t,n,i,s,l){var c=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var g=s.tag;if(g===3||g===4){var E=s.stateNode.containerInfo;if(E===l)break;if(g===4)for(g=s.return;g!==null;){var z=g.tag;if((z===3||z===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;E!==null;){if(g=Ue(E),g===null)return;if(z=g.tag,z===5||z===6||z===26||z===27){s=c=g;continue t}E=E.parentNode}}s=s.return}Zp(function(){var Z=c,st=Cc(i),gt=[];t:{var Y=Em.get(t);if(Y!==void 0){var nt=El,Ut=t;switch(t){case"keypress":if(xl(i)===0)break t;case"keydown":case"keyup":nt=ty;break;case"focusin":Ut="focus",nt=Oc;break;case"focusout":Ut="blur",nt=Oc;break;case"beforeblur":case"afterblur":nt=Oc;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":nt=Jp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":nt=VS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":nt=sy;break;case Sm:case ym:case xm:nt=qS;break;case Mm:nt=oy;break;case"scroll":case"scrollend":nt=HS;break;case"wheel":nt=uy;break;case"copy":case"cut":case"paste":nt=WS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":nt=tm;break;case"submit":nt=iy;break;case"toggle":case"beforetoggle":nt=fy}var Yt=(n&4)!==0,he=!Yt&&(t==="scroll"||t==="scrollend"),j=Yt?Y!==null?Y+"Capture":null:Y;Yt=[];for(var V=Z,et;V!==null;){var pt=V;if(et=pt.stateNode,pt=pt.tag,pt!==5&&pt!==26&&pt!==27||et===null||j===null||(pt=ao(V,j),pt!=null&&Yt.push(Bo(V,pt,et))),he)break;V=V.return}0<Yt.length&&(Y=new nt(Y,Ut,null,i,st),gt.push({event:Y,listeners:Yt}))}}if((n&7)===0){t:{if(nt=t==="mouseover"||t==="pointerover",Y=t==="mouseout"||t==="pointerout",nt&&i!==Rc&&(Ut=i.relatedTarget||i.fromElement)&&(Ue(Ut)||Ut[ne]))break t;(Y||nt)&&(Ut=st.window===st?st:(nt=st.ownerDocument)?nt.defaultView||nt.parentWindow:window,Y?(nt=i.relatedTarget||i.toElement,Y=Z,nt=nt?Ue(nt):null,nt!==null&&(he=f(nt),Yt=nt.tag,nt!==he||Yt!==5&&Yt!==27&&Yt!==6)&&(nt=null)):(Y=null,nt=Z),Y!==nt&&(Yt=Jp,pt="onMouseLeave",j="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(Yt=tm,pt="onPointerLeave",j="onPointerEnter",V="pointer"),he=Y==null?Ut:pn(Y),et=nt==null?Ut:pn(nt),Ut=new Yt(pt,V+"leave",Y,i,st),Ut.target=he,Ut.relatedTarget=et,pt=null,Ue(st)===Z&&(Yt=new Yt(j,V+"enter",nt,i,st),Yt.target=et,Yt.relatedTarget=he,pt=Yt),he=pt,Yt=Y&&nt?P(Y,nt,_x):null,Y!==null&&K_(gt,Ut,Y,Yt,!1),nt!==null&&he!==null&&K_(gt,he,nt,Yt,!0)))}t:{if(Y=Z?pn(Z):window,nt=Y.nodeName&&Y.nodeName.toLowerCase(),nt==="select"||nt==="input"&&Y.type==="file")var Vt=lm;else if(rm(Y))if(um)Vt=xy;else{Vt=Sy;var Me=vy}else nt=Y.nodeName,!nt||nt.toLowerCase()!=="input"||Y.type!=="checkbox"&&Y.type!=="radio"?Z&&Ac(Z.elementType)&&(Vt=lm):Vt=yy;if(Vt&&(Vt=Vt(t,Z))){om(gt,Vt,i,st);break t}Me&&Me(t,Y,Z)}switch(Me=Z?pn(Z):window,t){case"focusin":(rm(Me)||Me.contentEditable==="true")&&(Qs=Me,Gc=Z,ho=null);break;case"focusout":ho=Gc=Qs=null;break;case"mousedown":Vc=!0;break;case"contextmenu":case"mouseup":case"dragend":Vc=!1,_m(gt,i,st);break;case"selectionchange":if(Ey)break;case"keydown":case"keyup":_m(gt,i,st)}var $t;if(zc)t:{switch(t){case"compositionstart":var se="onCompositionStart";break t;case"compositionend":se="onCompositionEnd";break t;case"compositionupdate":se="onCompositionUpdate";break t}se=void 0}else Ks?am(t,i)&&(se="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(se="onCompositionStart");se&&(em&&i.locale!=="ko"&&(Ks||se!=="onCompositionStart"?se==="onCompositionEnd"&&Ks&&($t=Kp()):(Ea=st,Nc="value"in Ea?Ea.value:Ea.textContent,Ks=!0)),Me=bu(Z,se),0<Me.length&&(se=new $p(se,t,null,i,st),gt.push({event:se,listeners:Me}),$t?se.data=$t:($t=sm(i),$t!==null&&(se.data=$t)))),($t=dy?py(t,i):my(t,i))&&(se=bu(Z,"onBeforeInput"),0<se.length&&(Me=new $p("onBeforeInput","beforeinput",null,i,st),gt.push({event:Me,listeners:se}),Me.data=$t)),dx(gt,t,Z,i,st)}j_(gt,n)})}function Bo(t,n,i){return{instance:t,listener:n,currentTarget:i}}function bu(t,n){for(var i=n+"Capture",s=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=ao(t,i),l!=null&&s.unshift(Bo(t,l,c)),l=ao(t,n),l!=null&&s.push(Bo(t,l,c))),t.tag===3)return s;t=t.return}return[]}function _x(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function K_(t,n,i,s,l){for(var c=n._reactName,g=[];i!==null&&i!==s;){var E=i,z=E.alternate,Z=E.stateNode;if(E=E.tag,z!==null&&z===s)break;E!==5&&E!==26&&E!==27||Z===null||(z=Z,l?(Z=ao(i,c),Z!=null&&g.unshift(Bo(i,Z,z))):l||(Z=ao(i,c),Z!=null&&g.push(Bo(i,Z,z)))),i=i.return}g.length!==0&&t.push({event:n,listeners:g})}var vx=/\r\n?/g,Sx=/\u0000|\uFFFD/g;function Q_(t){return(typeof t=="string"?t:""+t).replace(vx,`
`).replace(Sx,"")}function J_(t,n){return n=Q_(n),Q_(t)===n}function Be(t,n,i,s,l,c){switch(i){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||Ws(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&Ws(t,""+s);else return;break;case"className":vl(t,"class",s);break;case"tabIndex":vl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":vl(t,i,s);break;case"style":Wp(t,s,c);return;case"data":if(n!=="object"){vl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||i!=="href")){t.removeAttribute(i);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(i);break}s=Sl(s),t.setAttribute(i,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(i==="formAction"?(n!=="input"&&Be(t,n,"name",l.name,l,null),Be(t,n,"formEncType",l.formEncType,l,null),Be(t,n,"formMethod",l.formMethod,l,null),Be(t,n,"formTarget",l.formTarget,l,null)):(Be(t,n,"encType",l.encType,l,null),Be(t,n,"method",l.method,l,null),Be(t,n,"target",l.target,l,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(i);break}s=Sl(s),t.setAttribute(i,s);break;case"onClick":s!=null&&(t.onclick=Oi);return;case"onScroll":s!=null&&Se("scroll",t);return;case"onScrollEnd":s!=null&&Se("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(i=s.__html,i!=null){if(l.children!=null)throw Error(r(60));c?.__html!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}i=Sl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(i,s):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":s===!0?t.setAttribute(i,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(i,s):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(i,s):t.removeAttribute(i);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(i):t.setAttribute(i,s);break;case"popover":Se("beforetoggle",t),Se("toggle",t),_l(t,"popover",s);break;case"xlinkActuate":Ji(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":Ji(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":Ji(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":Ji(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":Ji(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":Ji(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":Ji(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":Ji(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":Ji(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":_l(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=BS.get(i)||i,_l(t,i,s);else return}Ce=!0}function bh(t,n,i,s,l,c){switch(i){case"style":Wp(t,s,c);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(i=s.__html,i!=null){if(l.children!=null)throw Error(r(60));c?.__html!==i&&(t.innerHTML=i)}}break;case"children":if(typeof s=="string")Ws(t,s);else if(typeof s=="number"||typeof s=="bigint")Ws(t,""+s);else return;break;case"onScroll":s!=null&&Se("scroll",t);return;case"onScrollEnd":s!=null&&Se("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Oi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!On.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),c=i.slice(2,l?i.length-7:void 0),n=t[qt]||null,n=n!=null?n[i]:null,typeof n=="function"&&t.removeEventListener(c,n,l),typeof s=="function")){typeof n!="function"&&n!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(c,s,l);break t}Ce=!0,i in t?t[i]=s:s===!0?t.setAttribute(i,""):_l(t,i,s)}return}Ce=!0}function Rn(t,n,i){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Se("error",t),Se("load",t);var s=!1,l=!1,c;for(c in i)if(i.hasOwnProperty(c)){var g=i[c];if(g!=null)switch(c){case"src":s=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Be(t,n,c,g,i,null)}}l&&Be(t,n,"srcSet",i.srcSet,i,null),s&&Be(t,n,"src",i.src,i,null);return;case"input":Se("invalid",t);var E=c=g=l=null,z=null,Z=null;for(s in i)if(i.hasOwnProperty(s)){var st=i[s];if(st!=null)switch(s){case"name":l=st;break;case"type":g=st;break;case"checked":z=st;break;case"defaultChecked":Z=st;break;case"value":c=st;break;case"defaultValue":E=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(r(137,n));break;default:Be(t,n,s,st,i,null)}}Xp(t,c,E,z,Z,g,l,!1);return;case"select":Se("invalid",t),s=g=c=null;for(l in i)if(i.hasOwnProperty(l)&&(E=i[l],E!=null))switch(l){case"value":c=E;break;case"defaultValue":g=E;break;case"multiple":s=E;default:Be(t,n,l,E,i,null)}n=c,i=g,t.multiple=!!s,n!=null?Ys(t,!!s,n,!1):i!=null&&Ys(t,!!s,i,!0);return;case"textarea":Se("invalid",t),c=l=s=null;for(g in i)if(i.hasOwnProperty(g)&&(E=i[g],E!=null))switch(g){case"value":s=E;break;case"defaultValue":l=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(r(91));break;default:Be(t,n,g,E,i,null)}qp(t,s,l,c);return;case"option":for(z in i)i.hasOwnProperty(z)&&(s=i[z],s!=null)&&(z==="selected"?t.selected=s&&typeof s!="function"&&typeof s!="symbol":Be(t,n,z,s,i,null));return;case"dialog":Se("beforetoggle",t),Se("toggle",t),Se("cancel",t),Se("close",t);break;case"iframe":case"object":Se("load",t);break;case"video":case"audio":for(s=0;s<Io.length;s++)Se(Io[s],t);break;case"image":Se("error",t),Se("load",t);break;case"details":Se("toggle",t);break;case"embed":case"source":case"link":Se("error",t),Se("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Z in i)if(i.hasOwnProperty(Z)&&(s=i[Z],s!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Be(t,n,Z,s,i,null)}return;default:if(Ac(n)){for(st in i)i.hasOwnProperty(st)&&(s=i[st],s!==void 0&&bh(t,n,st,s,i,void 0));return}}for(E in i)i.hasOwnProperty(E)&&(s=i[E],s!=null&&Be(t,n,E,s,i,null))}var yx={};function xx(t,n,i,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,g=null,E=null,z=null,Z=null,st=null;for(nt in i){var gt=i[nt];if(i.hasOwnProperty(nt)&&gt!=null)switch(nt){case"checked":break;case"value":break;case"defaultValue":z=gt;default:s.hasOwnProperty(nt)||Be(t,n,nt,null,s,gt)}}for(var Y in s){var nt=s[Y];if(gt=i[Y],s.hasOwnProperty(Y)&&(nt!=null||gt!=null))switch(Y){case"type":nt!==gt&&(Ce=!0),c=nt;break;case"name":nt!==gt&&(Ce=!0),l=nt;break;case"checked":nt!==gt&&(Ce=!0),Z=nt;break;case"defaultChecked":nt!==gt&&(Ce=!0),st=nt;break;case"value":nt!==gt&&(Ce=!0),g=nt;break;case"defaultValue":nt!==gt&&(Ce=!0),E=nt;break;case"children":case"dangerouslySetInnerHTML":if(nt!=null)throw Error(r(137,n));break;default:nt!==gt&&Be(t,n,Y,nt,s,gt)}}Tc(t,g,E,z,Z,st,c,l);return;case"select":nt=g=E=Y=null;for(c in i)if(z=i[c],i.hasOwnProperty(c)&&z!=null)switch(c){case"value":break;case"multiple":nt=z;default:s.hasOwnProperty(c)||Be(t,n,c,null,s,z)}for(l in s)if(c=s[l],z=i[l],s.hasOwnProperty(l)&&(c!=null||z!=null))switch(l){case"value":c!==z&&(Ce=!0),Y=c;break;case"defaultValue":c!==z&&(Ce=!0),E=c;break;case"multiple":c!==z&&(Ce=!0),g=c;default:c!==z&&Be(t,n,l,c,s,z)}n=E,i=g,s=nt,Y!=null?Ys(t,!!i,Y,!1):!!s!=!!i&&(n!=null?Ys(t,!!i,n,!0):Ys(t,!!i,i?[]:"",!1));return;case"textarea":nt=Y=null;for(E in i)if(l=i[E],i.hasOwnProperty(E)&&l!=null&&!s.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Be(t,n,E,null,s,l)}for(g in s)if(l=s[g],c=i[g],s.hasOwnProperty(g)&&(l!=null||c!=null))switch(g){case"value":l!==c&&(Ce=!0),Y=l;break;case"defaultValue":l!==c&&(Ce=!0),nt=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==c&&Be(t,n,g,l,s,c)}kp(t,Y,nt);return;case"option":for(var Ut in i)Y=i[Ut],i.hasOwnProperty(Ut)&&Y!=null&&!s.hasOwnProperty(Ut)&&(Ut==="selected"?t.selected=!1:Be(t,n,Ut,null,s,Y));for(z in s)Y=s[z],nt=i[z],s.hasOwnProperty(z)&&Y!==nt&&(Y!=null||nt!=null)&&(z==="selected"?(Y!==nt&&(Ce=!0),t.selected=Y&&typeof Y!="function"&&typeof Y!="symbol"):Be(t,n,z,Y,s,nt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Yt in i)Y=i[Yt],i.hasOwnProperty(Yt)&&Y!=null&&!s.hasOwnProperty(Yt)&&Be(t,n,Yt,null,s,Y);for(Z in s)if(Y=s[Z],nt=i[Z],s.hasOwnProperty(Z)&&Y!==nt&&(Y!=null||nt!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(r(137,n));break;default:Be(t,n,Z,Y,s,nt)}return;default:if(Ac(n)){for(var he in i)Y=i[he],i.hasOwnProperty(he)&&Y!==void 0&&!s.hasOwnProperty(he)&&bh(t,n,he,void 0,s,Y);for(st in s)Y=s[st],nt=i[st],!s.hasOwnProperty(st)||Y===nt||Y===void 0&&nt===void 0||bh(t,n,st,Y,s,nt);return}}for(var j in i)Y=i[j],i.hasOwnProperty(j)&&Y!=null&&!s.hasOwnProperty(j)&&Be(t,n,j,null,s,Y);for(gt in s)Y=s[gt],nt=i[gt],!s.hasOwnProperty(gt)||Y===nt||Y==null&&nt==null||Be(t,n,gt,Y,s,nt)}function $_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Mx(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,i=performance.getEntriesByType("resource"),s=0;s<i.length;s++){var l=i[s],c=l.transferSize,g=l.initiatorType,E=l.duration;if(c&&E&&$_(g)){for(g=0,E=l.responseEnd,s+=1;s<i.length;s++){var z=i[s],Z=z.startTime;if(Z>E)break;var st=z.transferSize,gt=z.initiatorType;st&&$_(gt)&&(z=z.responseEnd,g+=st*(z<E?1:(E-Z)/(z-Z)))}if(--s,n+=8*(c+g)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Ah=null,Rh=null;function Fo(t){return t.nodeType===9?t:t.ownerDocument}function tv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function ev(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function nv(t,n,i,s){return i=Fo(i).createElement(t),i[wt]=s,i[qt]=n,Rn(i,t,n),Re(i),i}function Ch(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var wh=null;function Ex(){var t=window.event;return t&&t.type==="popstate"?t===wh?!1:(wh=t,!0):(wh=null,!1)}var Dh=typeof setTimeout=="function"?setTimeout:void 0,Tx=typeof clearTimeout=="function"?clearTimeout:void 0,iv=typeof Promise=="function"?Promise:void 0,av=typeof requestAnimationFrame=="function"?requestAnimationFrame:Dh,bx=typeof queueMicrotask=="function"?queueMicrotask:typeof iv<"u"?function(t){return iv.resolve(null).then(t).catch(Ax)}:Dh;function Ax(t){setTimeout(function(){throw t})}function Xa(t){return t==="head"}function sv(t,n){var i=n,s=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(s===0){t.removeChild(l),Dr(n);return}s--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")s++;else if(i==="html")Bh(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,Bh(i);for(var c=i.firstChild;c;){var g=c.nextSibling,E=c.nodeName;c[Ne]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||i.removeChild(c),c=g}}else i==="body"&&Bh(t.ownerDocument.body);i=l}while(i);Dr(n)}function rv(t,n){var i=t;t=0;do{var s=i.nextSibling;if(i.nodeType===1?n?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(n?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),s&&s.nodeType===8)if(i=s.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=s}while(i)}function ov(t,n,i){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var l=s=0;l<n.length;l++){var c=n[l];0<c.width&&0<c.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function lv(t,n){t=t.style,n=n.style;var i=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(i=n.display,t.display=i==null||typeof i=="boolean"?"":i,i=n.margin,i!=null?t.margin=i:(i=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Rx(t,n,i){return i=i.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function Nh(t){var n=t.getBoundingClientRect(),i=getComputedStyle(t);return Rx(n,i,t)}function Cx(t){return t.documentElement.clientHeight}function wx(t){this.addEventListener("load",t),this.addEventListener("error",t)}function Dx(t,n,i,s,l,c,g,E,z){var Z=n.nodeType===9?n:n.ownerDocument;try{var st=Z.startViewTransition({update:function(){var Y=Z.defaultView,nt=Y.navigation&&Y.navigation.transition,Ut=Z.fonts.status;s();var Yt=[];if(Ut==="loaded"&&(Cx(Z),Z.fonts.status==="loading"&&Yt.push(Z.fonts.ready)),Ut=Yt.length,t!==null)for(var he=t.suspenseyImages,j=0,V=0;V<he.length;V++){var et=he[V];if(!et.complete){var pt=et.getBoundingClientRect();if(0<pt.bottom&&0<pt.right&&pt.top<Y.innerHeight&&pt.left<Y.innerWidth){if(j+=wv(et),j>Cu){Yt.length=Ut;break}et=new Promise(wx.bind(et)),Yt.push(et)}}}if(0<Yt.length)return Y=Promise.race([Promise.all(Yt),new Promise(function(Vt){return setTimeout(Vt,500)})]).then(l,l),(nt?Promise.allSettled([nt.finished,Y]):Y).then(c,c);if(l(),nt)return nt.finished.then(c,c);c()},types:i});Z.__reactViewTransition=st;var gt=[];return st.ready.then(function(){for(var Y=Z.documentElement.getAnimations({subtree:!0}),nt=0;nt<Y.length;nt++){var Ut=Y[nt],Yt=Ut.effect,he=Yt.pseudoElement;if(he!=null&&he.startsWith("::view-transition")){gt.push(Ut),Ut=Yt.getKeyframes();for(var j=he=void 0,V=!0,et=0;et<Ut.length;et++){var pt=Ut[et],Vt=pt.width;if(he===void 0)he=Vt;else if(he!==Vt){V=!1;break}if(Vt=pt.height,j===void 0)j=Vt;else if(j!==Vt){V=!1;break}delete pt.width,delete pt.height,pt.transform==="none"&&delete pt.transform}V&&he!==void 0&&j!==void 0&&(Yt.setKeyframes(Ut),V=getComputedStyle(Yt.target,Yt.pseudoElement),V.width!==he||V.height!==j)&&(V=Ut[0],V.width=he,V.height=j,V=Ut[Ut.length-1],V.width=he,V.height=j,Yt.setKeyframes(Ut))}}g()},function(Y){Z.__reactViewTransition===st&&(Z.__reactViewTransition=null);try{typeof Y=="object"&&Y!==null&&Y.name==="InvalidStateError"&&(Y.message==="View transition was skipped because document visibility state is hidden."||Y.message==="Skipping view transition because document visibility state has become hidden."||Y.message==="Skipping view transition because viewport size changed."||Y.message==="Transition was aborted because of invalid state")&&(Y=null),Y!==null&&z(Y)}finally{s(),l(),g()}}),st.finished.finally(function(){for(var Y=0;Y<gt.length;Y++)gt[Y].cancel();Z.__reactViewTransition===st&&(Z.__reactViewTransition=null),E()}),st}catch{return s(),l(),g(),null}}function ws(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}ws.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:L({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},ws.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,i=t.getAnimations({subtree:!0}),s=[],l=0;l<i.length;l++){var c=i[l].effect;c!==null&&c.target===t&&c.pseudoElement===n&&s.push(i[l])}return s},ws.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function uv(t){return{name:t,group:new ws("group",t),imagePair:new ws("image-pair",t),old:new ws("old",t),new:new ws("new",t)}}function ai(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ai.prototype.addEventListener=function(t,n,i){var s=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(s=i.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(fv(c,t,n,i)===-1){var g=this,E=n;i!=null&&typeof i!="boolean"&&i.once===!0&&(E=function(z){g.removeEventListener(t,n,i),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),s!==null&&(l=g.removeEventListener.bind(g,t,n,i),s.addEventListener("abort",l,{once:!0}),l=s.removeEventListener.bind(s,"abort",l)),s=Tr(i),c.push({type:t,listener:n,optionsOrUseCapture:i,attachedListener:E,cleanup:l}),p(this._fragmentFiber.child,!1,Nx,t,E,s)}this._eventListeners=c}};function Nx(t,n,i,s){return x(t).addEventListener(n,i,s),!1}ai.prototype.removeEventListener=function(t,n,i){var s=this._eventListeners;if(s!==null&&(n=fv(s,t,n,i),n!==-1)){var l=s[n];i=l.attachedListener;var c=l.cleanup;l=Tr(l.optionsOrUseCapture),p(this._fragmentFiber.child,!1,Ux,t,i,l),s.splice(n,1),c!==null&&c()}};function Ux(t,n,i,s){return x(t).removeEventListener(n,i,s),!1}function Tr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function cv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function fv(t,n,i,s){if(t.length===0)return-1;s=cv(s);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===n&&c.listener===i&&cv(c.optionsOrUseCapture)===s)return l}return-1}ai.prototype.dispatchEvent=function(t){var n=y(this._fragmentFiber);if(n===null)return!0;n=x(n);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var c=i[l];s.addEventListener(c.type,c.attachedListener,Tr(c.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),i)for(l=0;l<i.length;l++)c=i[l],s.removeEventListener(c.type,c.attachedListener,Tr(c.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},ai.prototype.focus=function(t){p(this._fragmentFiber.child,!0,hv,t,void 0,void 0)};function hv(t,n){return t.tag===6?!1:(t=x(t),kx(t,n))}ai.prototype.focusLast=function(t){var n=[];p(this._fragmentFiber.child,!0,Uh,n,void 0,void 0);for(var i=n.length-1;0<=i&&!hv(n[i],t);i--);};function Uh(t,n){return n.push(t),!1}ai.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=x(t),t=Fo(t).activeElement,t!==null&&p(this._fragmentFiber.child,!1,Lx,t,void 0,void 0))};function Lx(t,n){return t.tag===6?!1:(t=x(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ai.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),p(this._fragmentFiber.child,!1,Ox,t,void 0,void 0)};function Ox(t,n){return t.tag===6||(t=x(t),n.observe(t)),!1}ai.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),p(this._fragmentFiber.child,!1,Px,t,void 0,void 0);for(var i=n=0;i<bi.length;i++){var s=bi[i];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):bi[n++]=s}bi.length=n}};function Px(t,n){return t.tag===6||(t=x(t),n.unobserve(t)),!1}var bi=[],Lh=!1;function zx(t,n,i){bi.push({fragmentInstance:t,observer:n,instance:i}),Lh||(Lh=!0,qx(function(){Lh=!1;var s=bi;bi=[];for(var l=0;l<s.length;l++){var c=s[l];c.observer.unobserve(c.instance)}}))}ai.prototype.getClientRects=function(){var t=[];return p(this._fragmentFiber.child,!1,Ix,t,void 0,void 0),t};function Ix(t,n){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),n.push.apply(n,i.getClientRects())}else t=x(t),n.push.apply(n,t.getClientRects());return!1}ai.prototype.getRootNode=function(t){var n=y(this._fragmentFiber);return n===null?this:x(n).getRootNode(t)},ai.prototype.compareDocumentPosition=function(t){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];p(this._fragmentFiber.child,!1,Uh,i,void 0,void 0);var s=x(n);if(i.length===0){if(i=s,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(i=n)}n=this._fragmentFiber;var l=s=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=b(n)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=x(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=x(i[0]),l=x(i[i.length-1]);var c=M(this._fragmentFiber)?n.parentElement:s;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),E=l.compareDocumentPosition(t),z=g&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=s&&c&&g&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||c&&l===t||z||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Bx(n,this._fragmentFiber,i[0],i[i.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Bx(t,n,i,s,l){var c=Ue(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){i=!0;break t}c=c.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=n,n=y(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===i)&&(n=P(i,c,I),n===null?n=!1:(p(n,!0,N,c,i),c=v,v=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===s)&&(n=P(s,c,I),n===null?n=!1:(p(n,!0,A,c,s),c=v,U=v=null,n=c!==null)),n):!1}function dv(t,n){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ai.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];p(this._fragmentFiber.child,!1,Uh,n,void 0,void 0);var i=t!==!1;if(n.length===0){var s=b(this._fragmentFiber);if(s=i?s[1]||s[0]||y(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=x(s),dv(t,i);return}if(s=x(s),s.nodeType!==9){if(s.nodeType===11){i="host"in s?s.host:null,i!==null&&i.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=i?n.length-1:0;s!==(i?-1:n.length);){var l=n[s];l.tag===6?(l=x(l),dv(l,i)):x(l).scrollIntoView(t),s+=i?-1:1}};function Fx(t,n){return t=x(t),pv(t,n),!1}function pv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function mv(t,n){var i=n._eventListeners;if(i!==null)for(var s=0;s<i.length;s++){var l=i[s];t.addEventListener(l.type,l.attachedListener,Tr(l.optionsOrUseCapture))}t.nodeType!==3&&(i=n._observers,i!==null&&i.forEach(function(c){for(var g=0,E=0;E<bi.length;E++){var z=bi[E];(z.fragmentInstance!==n||z.observer!==c||z.instance!==t)&&(bi[g++]=z)}bi.length=g,c.observe(t)}),pv(t,n))}function Hx(t,n){var i=n._eventListeners;if(i!==null)for(var s=0;s<i.length;s++){var l=i[s];t.removeEventListener(l.type,l.attachedListener,Tr(l.optionsOrUseCapture))}t.nodeType!==3&&(i=n._observers,i!==null&&i.forEach(function(c){typeof c.rootMargin=="string"?zx(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Oh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var i=n;switch(n=n.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":Oh(i),ee(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function Gx(t,n,i,s){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Ne])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=gi(t.nextSibling),t===null)break}return null}function Vx(t,n,i){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=gi(t.nextSibling),t===null))return null;return t}function gv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=gi(t.nextSibling),t===null))return null;return t}function Ph(t){return t.data==="$?"||t.data==="$~"}function zh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Xx(t,n){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||i.readyState!=="loading")n();else{var s=function(){n(),i.removeEventListener("DOMContentLoaded",s)};i.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function gi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Ih=null;function _v(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(n===0)return gi(t.nextSibling);n--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||n++}t=t.nextSibling}return null}function vv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(n===0)return t;n--}else i!=="/$"&&i!=="/&"||n++}t=t.previousSibling}return null}function kx(t,n){function i(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return s}function qx(t){av(function(){av(function(n){return t(n)})})}function Sv(t,n,i){switch(n=Fo(i),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function yv(t,n,i){for(var s in i){var l=i[s];i.hasOwnProperty(s)&&l!=null&&Be(t,n,s,null,yx,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Oi&&(t.onclick=null),ee(t)}function Bh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ee(t)}var _i=new Map,xv=new Set;function Ho(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var fa=Wt.d;Wt.d={f:Yx,r:Wx,D:jx,C:Zx,L:Kx,m:Qx,X:$x,S:Jx,M:tM};function Yx(){var t=fa.f(),n=Su();return t||n}function Wx(t){var n=me(t);n!==null&&n.tag===5&&n.type==="form"?Eg(n):fa.r(t)}var br=typeof document>"u"?null:document;function Mv(t,n,i){var s=br;if(s&&typeof n=="string"&&n){var l=ui(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),xv.has(l)||(xv.add(l),t={rel:t,crossOrigin:i,href:n},s.querySelector(l)===null&&(n=s.createElement("link"),Rn(n,"link",t),Re(n),s.head.appendChild(n)))}}function jx(t){fa.D(t),Mv("dns-prefetch",t,null)}function Zx(t,n){fa.C(t,n),Mv("preconnect",t,n)}function Kx(t,n,i){fa.L(t,n,i);var s=br;if(s&&t&&n){var l='link[rel="preload"][as="'+ui(n)+'"]';n==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+ui(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+ui(i.imageSizes)+'"]')):l+='[href="'+ui(t)+'"]';var c=l;switch(n){case"style":c=Ar(t);break;case"script":c=Rr(t)}if(!(_i.has(c)||(t=L({rel:"preload",href:n==="image"&&i&&i.imageSrcSet?void 0:t,as:n},i),_i.set(c,t),s.querySelector(l)!==null||n==="style"&&s.querySelector(Go(c))||n==="script"&&s.querySelector(Vo(c))))){var g=s.createElement("link");Rn(g,"link",t),n==="style"&&(g[Ae]=!0,g.onload=g.onerror=function(){Ma(g)}),Re(g),s.head.appendChild(g)}}}function Qx(t,n){fa.m(t,n);var i=br;if(i&&t){var s=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+ui(s)+'"][href="'+ui(t)+'"]',c=l;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Rr(t)}if(!_i.has(c)&&(t=L({rel:"modulepreload",href:t},n),_i.set(c,t),i.querySelector(l)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(Vo(c)))return}s=i.createElement("link"),Rn(s,"link",t),Re(s),i.head.appendChild(s)}}}function Jx(t,n,i){fa.S(t,n,i);var s=br;if(s&&t){var l=Kn(s).hoistableStyles,c=Ar(t);n=n||"default";var g=l.get(c);if(!g){var E={loading:0,preload:null};if(g=s.querySelector(Go(c)))E.loading=5;else{t=L({rel:"stylesheet",href:t,"data-precedence":n},i),(i=_i.get(c))&&Fh(t,i);var z=g=s.createElement("link");Re(z),Rn(z,"link",t),z._p=new Promise(function(Z,st){z.onload=Z,z.onerror=st}),z.addEventListener("load",function(){E.loading|=1}),z.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Au(g,n,s)}g={type:"stylesheet",instance:g,count:1,state:E},l.set(c,g)}}}function $x(t,n){fa.X(t,n);var i=br;if(i&&t){var s=Kn(i).hoistableScripts,l=Rr(t),c=s.get(l);c||(c=i.querySelector(Vo(l)),c||(t=L({src:t,async:!0},n),(n=_i.get(l))&&Hh(t,n),c=i.createElement("script"),Re(c),Rn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function tM(t,n){fa.M(t,n);var i=br;if(i&&t){var s=Kn(i).hoistableScripts,l=Rr(t),c=s.get(l);c||(c=i.querySelector(Vo(l)),c||(t=L({src:t,async:!0,type:"module"},n),(n=_i.get(l))&&Hh(t,n),c=i.createElement("script"),Re(c),Rn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function Ev(t,n,i,s){var l=(l=ke.current)?Ho(l):null;if(!l)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Ar(i.href),n=Kn(l).hoistableStyles,s=n.get(i),s||(s={type:"style",instance:null,count:0,state:null},n.set(i,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=Ar(i.href);var c=Kn(l).hoistableStyles,g=c.get(t);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,g),(c=l.querySelector(Go(t)))?c._p||(g.instance=c,g.state.loading=5):(c=_i.get(t),c||(c={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},_i.set(t,c)),eM(l,t,c,g.state))),n&&s===null)throw Error(r(528,""));return g}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=i.async,i=i.src,typeof i=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(i=Rr(i),n=Kn(l).hoistableScripts,s=n.get(i),s||(s={type:"script",instance:null,count:0,state:null},n.set(i,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Ar(t){return'href="'+ui(t)+'"'}function Go(t){return'link[rel="stylesheet"]['+t+"]"}function Tv(t){return L({},t,{"data-precedence":t.precedence,precedence:null})}function eM(t,n,i,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ae]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Ae]=!0,n.onload=n.onerror=Ma.bind(null,n),Rn(n,"link",i),Re(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Rr(t){return'[src="'+ui(t)+'"]'}function Vo(t){return"script[async]"+t}function bv(t,n,i){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+ui(i.href)+'"]');if(s)return n.instance=s,Re(s),s;var l=L({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),Re(s),Rn(s,"style",l),Au(s,i.precedence,t),n.instance=s;case"stylesheet":l=Ar(i.href);var c=t.querySelector(Go(l));if(c)return n.state.loading|=4,n.instance=c,Re(c),c;s=Tv(i),(l=_i.get(l))&&Fh(s,l),c=(t.ownerDocument||t).createElement("link"),Re(c);var g=c;return g._p=new Promise(function(E,z){g.onload=E,g.onerror=z}),Rn(c,"link",s),n.state.loading|=4,Au(c,i.precedence,t),n.instance=c;case"script":return c=Rr(i.src),(l=t.querySelector(Vo(c)))?(n.instance=l,Re(l),l):(s=i,(l=_i.get(c))&&(s=L({},i),Hh(s,l)),t=t.ownerDocument||t,l=t.createElement("script"),Re(l),Rn(l,"link",s),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Au(s,i.precedence,t));return n.instance}function Au(t,n,i){for(var s=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=s.length?s[s.length-1]:null,c=l,g=0;g<s.length;g++){var E=s[g];if(E.dataset.precedence===n)c=E;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=i.nodeType===9?i.head:i,n.insertBefore(t,n.firstChild))}function Fh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Hh(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Ru=null;function Av(t,n,i){if(Ru===null){var s=new Map,l=Ru=new Map;l.set(i,s)}else l=Ru,s=l.get(i),s||(s=new Map,l.set(i,s));if(s.has(t))return s;for(s.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var c=i[l];if(!(c[Ne]||c[wt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var g=c.getAttribute(n)||"";g=t+g;var E=s.get(g);E?E.push(c):s.set(g,[c])}}return s}function Gh(t,n,i){t=t.ownerDocument||t,t.head.insertBefore(i,n==="title"?t.querySelector("head > title"):null)}function nM(t,n,i){if(i===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(t=n.disabled,typeof n.precedence=="string"&&t==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Rv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Cv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function wv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Dv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=wv(n),t.suspenseyImages.push(n)),t=sM.bind(t),n.decode().then(t,t))}function iM(t,n,i,s){if(i.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Ar(s.href),c=n.querySelector(Go(l));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Xo.bind(t),n.then(t,t)),i.state.loading|=4,i.instance=c,Re(c);return}c=n.ownerDocument||n,s=Tv(s),(l=_i.get(l))&&Fh(s,l),c=c.createElement("link"),Re(c);var g=c;g._p=new Promise(function(E,z){g.onload=E,g.onerror=z}),Rn(c,"link",s),i.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,n),(n=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=Xo.bind(t),n.addEventListener("load",i),n.addEventListener("error",i))}}var Cu=0;function aM(t,n){return t.stylesheets&&t.count===0&&Du(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var s=setTimeout(function(){if(t.stylesheets&&Du(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&Cu===0&&(Cu=62500*Mx());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Du(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Cu?50:800)+n);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(l)}}:null}function Nv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Du(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function Xo(){this.count--,Nv(this)}function sM(){this.imgCount--,Nv(this)}var wu=null;function Du(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,wu=new Map,n.forEach(rM,t),wu=null,Xo.call(t))}function rM(t,n){if(!(n.state.loading&4)){var i=wu.get(t);if(i)var s=i.get(null);else{i=new Map,wu.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var g=l[c];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(i.set(g.dataset.precedence,g),s=g)}s&&i.set(null,s)}l=n.instance,g=l.getAttribute("data-precedence"),c=i.get(g)||s,c===s&&i.set(null,l),i.set(g,l),this.count++,s=Xo.bind(this),l.addEventListener("load",s),l.addEventListener("error",s),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Cr={$$typeof:ut,Provider:null,Consumer:null,_currentValue:H,_currentValue2:H,_threadCount:0};function oM(t,n,i,s,l,c,g,E,z){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=io(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=io(0),this.hiddenUpdates=io(null),this.identifierPrefix=s,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function Uv(t,n,i,s,l,c,g,E,z,Z,st,gt){return t=new oM(t,n,i,g,z,Z,st,gt,E),n=1,c===!0&&(n|=24),c=Gn(3,null,null,n),t.current=c,c.stateNode=t,n=ef(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:s,isDehydrated:i,cache:n},rf(c),t}function Lv(t){return t?(t=tr,t):tr}function Ov(t,n,i,s,l,c){l=Lv(l),s.context===null?s.context=l:s.pendingContext=l,s=Na(n),s.payload={element:i},c=c===void 0?null:c,c!==null&&(s.callback=c),i=Ua(t,s,n),i!==null&&(qn(i,t,n),yo(i,t,n))}function Pv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<n?i:n}}function Vh(t,n){Pv(t,n),(t=t.alternate)&&Pv(t,n)}function zv(t){if(t.tag===13||t.tag===31){var n=hs(t,67108864);n!==null&&qn(n,t,67108864),Vh(t,67108864)}}function Iv(t){if(t.tag===13||t.tag===31){var n=ii();n=ft(n);var i=hs(t,n);i!==null&&qn(i,t,n),Vh(t,n)}}var wr=!0;function lM(t,n,i,s){var l=Mt.T;Mt.T=null;var c=Wt.p;try{Wt.p=2,Xh(t,n,i,s)}finally{Wt.p=c,Mt.T=l}}function uM(t,n,i,s){var l=Mt.T;Mt.T=null;var c=Wt.p;try{Wt.p=8,Xh(t,n,i,s)}finally{Wt.p=c,Mt.T=l}}function Xh(t,n,i,s){if(wr){var l=kh(s);if(l===null)Th(t,n,s,Nu,i),Fv(t,s);else if(fM(l,t,n,i,s))s.stopPropagation();else if(Fv(t,s),n&4&&-1<cM.indexOf(t)){for(;l!==null;){var c=me(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var g=li(c.pendingLanes);if(g!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;g;){var z=1<<31-wn(g);E.entanglements[1]|=z,g&=~z}ki(c),(Le&6)===0&&(gu=X()+500,zo(0))}}break;case 31:case 13:E=hs(c,2),E!==null&&qn(E,c,2),Su(),Vh(c,2)}if(c=kh(s),c===null&&Th(t,n,s,Nu,i),c===l)break;l=c}l!==null&&s.stopPropagation()}else Th(t,n,s,null,i)}}function kh(t){return t=Cc(t),qh(t)}var Nu=null;function qh(t){if(Nu=null,t=Ue(t),t!==null){var n=f(t);if(n===null)t=null;else{var i=n.tag;if(i===13){if(t=h(n),t!==null)return t;t=null}else if(i===31){if(t=d(n),t!==null)return t;t=null}else if(i===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Nu=t,null}function Bv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Rt()){case Dt:return 2;case Xt:return 8;case Et:case _t:return 32;case jt:return 268435456;default:return 32}default:return 32}}var Yh=!1,ka=null,qa=null,Ya=null,ko=new Map,qo=new Map,Wa=[],cM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Fv(t,n){switch(t){case"focusin":case"focusout":ka=null;break;case"dragenter":case"dragleave":qa=null;break;case"mouseover":case"mouseout":Ya=null;break;case"pointerover":case"pointerout":ko.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":qo.delete(n.pointerId)}}function Yo(t,n,i,s,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:i,eventSystemFlags:s,nativeEvent:c,targetContainers:[l]},n!==null&&(n=me(n),n!==null&&zv(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function fM(t,n,i,s,l){switch(n){case"focusin":return ka=Yo(ka,t,n,i,s,l),!0;case"dragenter":return qa=Yo(qa,t,n,i,s,l),!0;case"mouseover":return Ya=Yo(Ya,t,n,i,s,l),!0;case"pointerover":var c=l.pointerId;return ko.set(c,Yo(ko.get(c)||null,t,n,i,s,l)),!0;case"gotpointercapture":return c=l.pointerId,qo.set(c,Yo(qo.get(c)||null,t,n,i,s,l)),!0}return!1}function Hv(t){var n=Ue(t.target);if(n!==null){var i=f(n);if(i!==null){if(n=i.tag,n===13){if(n=h(i),n!==null){t.blockedOn=n,It(t.priority,function(){Iv(i)});return}}else if(n===31){if(n=d(i),n!==null){t.blockedOn=n,It(t.priority,function(){Iv(i)});return}}else if(n===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Uu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var i=kh(t.nativeEvent);if(i===null){i=t.nativeEvent;var s=new i.constructor(i.type,i);Rc=s,i.target.dispatchEvent(s),Rc=null}else return n=me(i),n!==null&&zv(n),t.blockedOn=i,!1;n.shift()}return!0}function Gv(t,n,i){Uu(t)&&i.delete(n)}function hM(){Yh=!1,ka!==null&&Uu(ka)&&(ka=null),qa!==null&&Uu(qa)&&(qa=null),Ya!==null&&Uu(Ya)&&(Ya=null),ko.forEach(Gv),qo.forEach(Gv)}function Lu(t,n){t.blockedOn===n&&(t.blockedOn=null,Yh||(Yh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,hM)))}var Ou=null;function Vv(t){Ou!==t&&(Ou=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Ou===t&&(Ou=null);for(var n=0;n<t.length;n+=3){var i=t[n],s=t[n+1],l=t[n+2];if(typeof s!="function"){if(qh(s||i)===null)continue;break}var c=me(i);c!==null&&(t.splice(n,3),n-=3,Rf(c,{pending:!0,data:l,method:i.method,action:s},s,l))}}))}function Dr(t){function n(z){return Lu(z,t)}ka!==null&&Lu(ka,t),qa!==null&&Lu(qa,t),Ya!==null&&Lu(Ya,t),ko.forEach(n),qo.forEach(n);for(var i=0;i<Wa.length;i++){var s=Wa[i];s.blockedOn===t&&(s.blockedOn=null)}for(;0<Wa.length&&(i=Wa[0],i.blockedOn===null);)Hv(i),i.blockedOn===null&&Wa.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(s=0;s<i.length;s+=3){var l=i[s],c=i[s+1],g=l[qt]||null;if(typeof c=="function")g||Vv(i);else if(g){var E=null;if(c&&c.hasAttribute("formAction")){if(l=c,g=c[qt]||null)E=g.formAction;else if(qh(l)!==null)continue}else E=g.action;typeof E=="function"?i[s+1]=E:(i.splice(s,3),s-=3),Vv(i)}}}function Xv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),s||setTimeout(i,20)}function i(){if(!s&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(i,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function Wh(t){this._internalRoot=t}Pu.prototype.render=Wh.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var i=n.current,s=ii();Ov(i,s,t,n,null,null)},Pu.prototype.unmount=Wh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Ov(t.current,2,null,t,null,null),Su(),n[ne]=null}};function Pu(t){this._internalRoot=t}Pu.prototype.unstable_scheduleHydration=function(t){if(t){var n=Tt();t={blockedOn:null,target:t,priority:n};for(var i=0;i<Wa.length&&n!==0&&n<Wa[i].priority;i++);Wa.splice(i,0,t),i===0&&Hv(t)}};var kv=e.version;if(kv!=="19.3.1")throw Error(r(527,kv,"19.3.1"));Wt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=m(n),t=t!==null?S(t):null,t=t===null?null:t.stateNode,t};var dM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Mt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var zu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zu.isDisabled&&zu.supportsFiber)try{ye=zu.inject(dM),Je=zu}catch{}}return jo.createRoot=function(t,n){if(!u(t))throw Error(r(299));var i=!1,s="",l=Lg,c=Og,g=Pg;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=Uv(t,1,!1,null,null,i,s,null,l,c,g,Xv),t[ne]=n.current,Eh(t),new Wh(n)},jo.hydrateRoot=function(t,n,i){if(!u(t))throw Error(r(299));var s=!1,l="",c=Lg,g=Og,E=Pg,z=null;return i!=null&&(i.unstable_strictMode===!0&&(s=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(c=i.onUncaughtError),i.onCaughtError!==void 0&&(g=i.onCaughtError),i.onRecoverableError!==void 0&&(E=i.onRecoverableError),i.formState!==void 0&&(z=i.formState)),n=Uv(t,1,!0,n,i??null,s,l,z,c,g,E,Xv),n.context=Lv(null),i=n.current,s=ii(),s=ft(s),l=Na(s),l.callback=null,Ua(i,l,s),i=s,n.current.lanes=i,us(n,i),ki(n),t[ne]=n.current,Eh(t),new Pu(n)},jo.version="19.3.1",jo}var t0;function TM(){if(t0)return Kh.exports;t0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Kh.exports=EM(),Kh.exports}var bM=TM();const AM=eS(bM),Iu={navHome:"ہوم",navAbout:"تعارف",navServices:"خدمات",navExp:"تجربہ",navSkills:"مہارتیں",navProj:"پراجیکٹس",navContact:"رابطہ",navHire:"مجھے ہائر کریں",status:"انٹرن شپ اور ملازمت کے لیے دستیاب",h1a:"السلام علیکم، میں",h1c:"ہوں",h1b:"فارم ڈی اسٹوڈنٹ",roleLead:"میں",heroSub:"ادویات کے محفوظ استعمال، مریضوں کی واضح کونسلنگ اور شواہد پر مبنی ڈرگ انفارمیشن میں صحت کی ٹیموں کا ساتھ دینا میرا مقصد ہے۔ میں ایسی ہسپتال، فارما یا کمیونٹی فارمیسی ٹیم کی تلاش میں ہوں جس کے ساتھ آگے بڑھ سکوں۔",btnHire:"مجھے ہائر کریں",btnCv:"سی وی ڈاؤن لوڈ کریں",btnWa:"واٹس ایپ",chip1:"کلینیکل فارمیسی",chip2:"مریضوں کی دیکھ بھال",st1:"تعلیمی سال",st2:"مریضوں کی کونسلنگ",st3:"کلینیکل روٹیشنز",st4:"سرٹیفکیٹس",abEyebrow:"تعارف",abTitle:'ٹیمیں مجھے <span class="grad">کیوں ہائر کریں</span>',abText:"فارم ڈی کے ساتھ ساتھ مجھے ہسپتال اور کمیونٹی فارمیسی میں عملی تربیت کا تجربہ حاصل ہے۔ پیچیدہ ادویاتی معلومات کو آسان مشورے میں بدلنا مجھے پسند ہے، اور ادویات کی حفاظت میرے لیے بہت اہم ہے۔",r1t:"مریض پہلے",r1d:"واضح اور ہمدردانہ مشورہ جس پر مریض عمل کر سکیں۔",r2t:"حفاظت کا خیال",r2d:"ادویات کے باہمی ردعمل، خوراک اور ADR رپورٹنگ میں احتیاط۔",r3t:"شواہد پر مبنی",r3d:"فیصلے گائیڈ لائنز اور تحقیق کی بنیاد پر۔",r4t:"تیزی سے سیکھنا",r4d:"نئے سسٹمز، ٹولز اور طریقۂ کار جلد سیکھنے کی صلاحیت۔",svEyebrow:"میں کیا پیش کرتا ہوں",svTitle:"میں آپ کی ٹیم کی کیسے مدد کر سکتا ہوں",s1t:"مریضوں کی کونسلنگ",s1d:"خوراک، وقت، مضر اثرات اور ذخیرہ کرنے کا طریقہ آسان زبان میں سمجھانا۔",s2t:"ڈرگ انفارمیشن",s2d:"Lexicomp، Medscape اور PubMed سے فوری اور حوالہ جات کے ساتھ جوابات۔",s3t:"فارماکووجیلنس",s3d:"ادویات کے مضر اثرات اور غلطیوں کی نشاندہی اور رپورٹنگ۔",s4t:"میڈیکیشن ری کنسلی ایشن",s4d:"نسخوں میں تکرار، ادویات کے باہمی ردعمل اور خوراک کی غلطیوں کی جانچ۔",s5t:"ڈسپنسنگ اور انوینٹری",s5d:"درست ڈسپنسنگ، اسٹاک کنٹرول اور ایکسپائری کی نگرانی۔",s6t:"تحقیق اور ڈیٹا",s6d:"سروے، ڈیٹا انٹری اور SPSS و ایکسل میں تجزیہ۔",exEyebrow:"تجربہ اور تعلیم",exTitle:"اب تک کا میرا سفر",e1date:"گرمیاں 2025",e1t:"ہسپتال فارمیسی انٹرن",e1d:"ڈسپنسنگ، نسخوں کی جانچ، انوینٹری کنٹرول اور میڈیکیشن ری کنسلی ایشن۔",e2t:"کلینیکل روٹیشن: میڈیسن وارڈ",e2d:"وارڈ راؤنڈز، مریضوں کے چارٹ کا جائزہ اور نگرانی میں علاج کی تجاویز۔",e3t:"کمیونٹی فارمیسی ٹرینی",e3d:"مریضوں کو OTC ادویات، خوراک اور ذخیرہ کرنے کے بارے میں مشورہ دیا؛ نسخے سنبھالے۔",e4date:"2022 – حال",e4t:"ڈاکٹر آف فارمیسی (فارم ڈی)",e4d:"فارماکولوجی، فارماسیوٹکس، کلینیکل فارمیسی، فارماکو تھراپیوٹکس، فارمیسی پریکٹس اور بائیو سٹیٹسٹکس۔",skEyebrow:"مہارتیں",skTitle:"ٹولز اور خوبیاں",k1:"کلینیکل فارمیسی",k2:"فارماکولوجی",k3:"مریضوں کی کونسلنگ",k4:"ڈرگ انفارمیشن",k5:"تحقیق اور بائیو سٹیٹسٹکس",skComp:"صلاحیتیں",prEyebrow:"پراجیکٹس اور تحقیق",prTitle:"وہ کام جن پر مجھے فخر ہے",chipR:"تحقیق",chipC:"کیس اسٹڈی",chipM:"کمیونٹی",p1t:"اینٹی بائیوٹک کے استعمال کی آگاہی کا سروے",p1d:"جامعہ کے طلبہ میں اینٹی بائیوٹکس کے غلط استعمال پر مطالعہ؛ طلبہ سمپوزیم میں پیش کیا گیا۔",p2t:"ہائی بلڈ پریشر تھراپی کا جائزہ",p2d:"علاج کے منصوبوں کو گائیڈ لائنز سے جانچا اور خوراک و دوا بہتر بنانے کی تجاویز دیں۔",p3t:"ذیابیطس آگاہی کیمپ",p3d:"مقامی کمیونٹی میں 200+ شرکاء کے لیے گلوکوز ٹیسٹ اور کونسلنگ کا انعقاد۔",view:"تفصیل دیکھیں",ceEyebrow:"سرٹیفکیشنز",ceTitle:"کورسز اور کامیابیاں",ctEyebrow:"آئیے مل کر کام کریں",ctTitle:'کیا آپ اپنی ٹیم میں ایک <span class="grad">فارم ڈی</span> شامل کرنا چاہتے ہیں؟',ctText:"انٹرن شپ، ٹرینی یا جونیئر رول کے لیے ہائرنگ کر رہے ہیں؟ مجھے پیغام بھیجیں، 24 گھنٹوں کے اندر جواب دیا جائے گا۔",phName:"آپ کا نام / کمپنی",phEmail:"آپ کی ای میل",phMsg:"رول کے بارے میں بتائیں",btnSend:"پیغام بھیجیں"},RM=["Pharm D Student","Future Clinical Pharmacist","Patient Care Advocate","Research Enthusiast"],CM=["فارم ڈی اسٹوڈنٹ ہوں","کلینیکل فارماسسٹ بننے کی راہ پر ہوں","مریضوں کی بہتر دیکھ بھال کے لیے پرعزم ہوں","تحقیق کے لیے پرجوش ہوں"],wM="آپ کا نام | فارم ڈی اسٹوڈنٹ · ہائرنگ کے لیے دستیاب";const Ap="180",DM=0,e0=1,NM=2,nS=1,UM=2,_a=3,as=0,Wn=1,va=2,ns=0,Yr=1,n0=2,i0=3,a0=4,LM=5,Bs=100,OM=101,PM=102,zM=103,IM=104,BM=200,FM=201,HM=202,GM=203,Pd=204,zd=205,VM=206,XM=207,kM=208,qM=209,YM=210,WM=211,jM=212,ZM=213,KM=214,Id=0,Bd=1,Fd=2,jr=3,Hd=4,Gd=5,Vd=6,Xd=7,iS=0,QM=1,JM=2,is=0,$M=1,tE=2,eE=3,nE=4,iE=5,aE=6,sE=7,aS=300,Zr=301,Kr=302,kd=303,qd=304,_c=306,Yd=1e3,Hs=1001,Wd=1002,Ni=1003,rE=1004,Bu=1005,Yi=1006,td=1007,Gs=1008,ji=1009,sS=1010,rS=1011,al=1012,Rp=1013,Xs=1014,Sa=1015,ul=1016,Cp=1017,wp=1018,sl=1020,oS=35902,lS=35899,uS=1021,cS=1022,Di=1023,rl=1026,ol=1027,fS=1028,Dp=1029,hS=1030,Np=1031,Up=1033,oc=33776,lc=33777,uc=33778,cc=33779,jd=35840,Zd=35841,Kd=35842,Qd=35843,Jd=36196,$d=37492,tp=37496,ep=37808,np=37809,ip=37810,ap=37811,sp=37812,rp=37813,op=37814,lp=37815,up=37816,cp=37817,fp=37818,hp=37819,dp=37820,pp=37821,mp=36492,gp=36494,_p=36495,vp=36283,Sp=36284,yp=36285,xp=36286,oE=3200,lE=3201,dS=0,uE=1,es="",Si="srgb",Qr="srgb-linear",hc="linear",Ve="srgb",Nr=7680,s0=519,cE=512,fE=513,hE=514,pS=515,dE=516,pE=517,mE=518,gE=519,r0=35044,o0="300 es",Wi=2e3,dc=2001;class $r{addEventListener(e,a){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(a)===-1&&r[e].push(a)}hasEventListener(e,a){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(a)!==-1}removeEventListener(e,a){const r=this._listeners;if(r===void 0)return;const u=r[e];if(u!==void 0){const f=u.indexOf(a);f!==-1&&u.splice(f,1)}}dispatchEvent(e){const a=this._listeners;if(a===void 0)return;const r=a[e.type];if(r!==void 0){e.target=this;const u=r.slice(0);for(let f=0,h=u.length;f<h;f++)u[f].call(this,e);e.target=null}}}const Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ed=Math.PI/180,Mp=180/Math.PI;function cl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Un[o&255]+Un[o>>8&255]+Un[o>>16&255]+Un[o>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[a&63|128]+Un[a>>8&255]+"-"+Un[a>>16&255]+Un[a>>24&255]+Un[r&255]+Un[r>>8&255]+Un[r>>16&255]+Un[r>>24&255]).toLowerCase()}function Te(o,e,a){return Math.max(e,Math.min(a,o))}function _E(o,e){return(o%e+e)%e}function nd(o,e,a){return(1-a)*o+a*e}function Zo(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Yn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Ee{constructor(e=0,a=0){Ee.prototype.isVector2=!0,this.x=e,this.y=a}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,a){return this.x=e,this.y=a,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const a=this.x,r=this.y,u=e.elements;return this.x=u[0]*a+u[3]*r+u[6],this.y=u[1]*a+u[4]*r+u[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,a){return this.x=Te(this.x,e.x,a.x),this.y=Te(this.y,e.y,a.y),this}clampScalar(e,a){return this.x=Te(this.x,e,a),this.y=Te(this.y,e,a),this}clampLength(e,a){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Te(r,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;const r=this.dot(e)/a;return Math.acos(Te(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const a=this.x-e.x,r=this.y-e.y;return a*a+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this}lerpVectors(e,a,r){return this.x=e.x+(a.x-e.x)*r,this.y=e.y+(a.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this}rotateAround(e,a){const r=Math.cos(a),u=Math.sin(a),f=this.x-e.x,h=this.y-e.y;return this.x=f*r-h*u+e.x,this.y=f*u+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fl{constructor(e=0,a=0,r=0,u=1){this.isQuaternion=!0,this._x=e,this._y=a,this._z=r,this._w=u}static slerpFlat(e,a,r,u,f,h,d){let _=r[u+0],m=r[u+1],S=r[u+2],p=r[u+3];const y=f[h+0],M=f[h+1],b=f[h+2],w=f[h+3];if(d===0){e[a+0]=_,e[a+1]=m,e[a+2]=S,e[a+3]=p;return}if(d===1){e[a+0]=y,e[a+1]=M,e[a+2]=b,e[a+3]=w;return}if(p!==w||_!==y||m!==M||S!==b){let x=1-d;const v=_*y+m*M+S*b+p*w,U=v>=0?1:-1,N=1-v*v;if(N>Number.EPSILON){const I=Math.sqrt(N),P=Math.atan2(I,v*U);x=Math.sin(x*P)/I,d=Math.sin(d*P)/I}const A=d*U;if(_=_*x+y*A,m=m*x+M*A,S=S*x+b*A,p=p*x+w*A,x===1-d){const I=1/Math.sqrt(_*_+m*m+S*S+p*p);_*=I,m*=I,S*=I,p*=I}}e[a]=_,e[a+1]=m,e[a+2]=S,e[a+3]=p}static multiplyQuaternionsFlat(e,a,r,u,f,h){const d=r[u],_=r[u+1],m=r[u+2],S=r[u+3],p=f[h],y=f[h+1],M=f[h+2],b=f[h+3];return e[a]=d*b+S*p+_*M-m*y,e[a+1]=_*b+S*y+m*p-d*M,e[a+2]=m*b+S*M+d*y-_*p,e[a+3]=S*b-d*p-_*y-m*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,a,r,u){return this._x=e,this._y=a,this._z=r,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,a=!0){const r=e._x,u=e._y,f=e._z,h=e._order,d=Math.cos,_=Math.sin,m=d(r/2),S=d(u/2),p=d(f/2),y=_(r/2),M=_(u/2),b=_(f/2);switch(h){case"XYZ":this._x=y*S*p+m*M*b,this._y=m*M*p-y*S*b,this._z=m*S*b+y*M*p,this._w=m*S*p-y*M*b;break;case"YXZ":this._x=y*S*p+m*M*b,this._y=m*M*p-y*S*b,this._z=m*S*b-y*M*p,this._w=m*S*p+y*M*b;break;case"ZXY":this._x=y*S*p-m*M*b,this._y=m*M*p+y*S*b,this._z=m*S*b+y*M*p,this._w=m*S*p-y*M*b;break;case"ZYX":this._x=y*S*p-m*M*b,this._y=m*M*p+y*S*b,this._z=m*S*b-y*M*p,this._w=m*S*p+y*M*b;break;case"YZX":this._x=y*S*p+m*M*b,this._y=m*M*p+y*S*b,this._z=m*S*b-y*M*p,this._w=m*S*p-y*M*b;break;case"XZY":this._x=y*S*p-m*M*b,this._y=m*M*p-y*S*b,this._z=m*S*b+y*M*p,this._w=m*S*p+y*M*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,a){const r=a/2,u=Math.sin(r);return this._x=e.x*u,this._y=e.y*u,this._z=e.z*u,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const a=e.elements,r=a[0],u=a[4],f=a[8],h=a[1],d=a[5],_=a[9],m=a[2],S=a[6],p=a[10],y=r+d+p;if(y>0){const M=.5/Math.sqrt(y+1);this._w=.25/M,this._x=(S-_)*M,this._y=(f-m)*M,this._z=(h-u)*M}else if(r>d&&r>p){const M=2*Math.sqrt(1+r-d-p);this._w=(S-_)/M,this._x=.25*M,this._y=(u+h)/M,this._z=(f+m)/M}else if(d>p){const M=2*Math.sqrt(1+d-r-p);this._w=(f-m)/M,this._x=(u+h)/M,this._y=.25*M,this._z=(_+S)/M}else{const M=2*Math.sqrt(1+p-r-d);this._w=(h-u)/M,this._x=(f+m)/M,this._y=(_+S)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,a){let r=e.dot(a)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*a.z-e.z*a.y,this._y=e.z*a.x-e.x*a.z,this._z=e.x*a.y-e.y*a.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Te(this.dot(e),-1,1)))}rotateTowards(e,a){const r=this.angleTo(e);if(r===0)return this;const u=Math.min(1,a/r);return this.slerp(e,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,a){const r=e._x,u=e._y,f=e._z,h=e._w,d=a._x,_=a._y,m=a._z,S=a._w;return this._x=r*S+h*d+u*m-f*_,this._y=u*S+h*_+f*d-r*m,this._z=f*S+h*m+r*_-u*d,this._w=h*S-r*d-u*_-f*m,this._onChangeCallback(),this}slerp(e,a){if(a===0)return this;if(a===1)return this.copy(e);const r=this._x,u=this._y,f=this._z,h=this._w;let d=h*e._w+r*e._x+u*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=u,this._z=f,this;const _=1-d*d;if(_<=Number.EPSILON){const M=1-a;return this._w=M*h+a*this._w,this._x=M*r+a*this._x,this._y=M*u+a*this._y,this._z=M*f+a*this._z,this.normalize(),this}const m=Math.sqrt(_),S=Math.atan2(m,d),p=Math.sin((1-a)*S)/m,y=Math.sin(a*S)/m;return this._w=h*p+this._w*y,this._x=r*p+this._x*y,this._y=u*p+this._y*y,this._z=f*p+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,a,r){return this.copy(e).slerp(a,r)}random(){const e=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),r=Math.random(),u=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(u*Math.sin(e),u*Math.cos(e),f*Math.sin(a),f*Math.cos(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,a=0){return this._x=e[a],this._y=e[a+1],this._z=e[a+2],this._w=e[a+3],this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._w,e}fromBufferAttribute(e,a){return this._x=e.getX(a),this._y=e.getY(a),this._z=e.getZ(a),this._w=e.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class K{constructor(e=0,a=0,r=0){K.prototype.isVector3=!0,this.x=e,this.y=a,this.z=r}set(e,a,r){return r===void 0&&(r=this.z),this.x=e,this.y=a,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,a){return this.x=e.x*a.x,this.y=e.y*a.y,this.z=e.z*a.z,this}applyEuler(e){return this.applyQuaternion(l0.setFromEuler(e))}applyAxisAngle(e,a){return this.applyQuaternion(l0.setFromAxisAngle(e,a))}applyMatrix3(e){const a=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*a+f[3]*r+f[6]*u,this.y=f[1]*a+f[4]*r+f[7]*u,this.z=f[2]*a+f[5]*r+f[8]*u,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const a=this.x,r=this.y,u=this.z,f=e.elements,h=1/(f[3]*a+f[7]*r+f[11]*u+f[15]);return this.x=(f[0]*a+f[4]*r+f[8]*u+f[12])*h,this.y=(f[1]*a+f[5]*r+f[9]*u+f[13])*h,this.z=(f[2]*a+f[6]*r+f[10]*u+f[14])*h,this}applyQuaternion(e){const a=this.x,r=this.y,u=this.z,f=e.x,h=e.y,d=e.z,_=e.w,m=2*(h*u-d*r),S=2*(d*a-f*u),p=2*(f*r-h*a);return this.x=a+_*m+h*p-d*S,this.y=r+_*S+d*m-f*p,this.z=u+_*p+f*S-h*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const a=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*a+f[4]*r+f[8]*u,this.y=f[1]*a+f[5]*r+f[9]*u,this.z=f[2]*a+f[6]*r+f[10]*u,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,a){return this.x=Te(this.x,e.x,a.x),this.y=Te(this.y,e.y,a.y),this.z=Te(this.z,e.z,a.z),this}clampScalar(e,a){return this.x=Te(this.x,e,a),this.y=Te(this.y,e,a),this.z=Te(this.z,e,a),this}clampLength(e,a){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Te(r,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this}lerpVectors(e,a,r){return this.x=e.x+(a.x-e.x)*r,this.y=e.y+(a.y-e.y)*r,this.z=e.z+(a.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,a){const r=e.x,u=e.y,f=e.z,h=a.x,d=a.y,_=a.z;return this.x=u*_-f*d,this.y=f*h-r*_,this.z=r*d-u*h,this}projectOnVector(e){const a=e.lengthSq();if(a===0)return this.set(0,0,0);const r=e.dot(this)/a;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return id.copy(this).projectOnVector(e),this.sub(id)}reflect(e){return this.sub(id.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;const r=this.dot(e)/a;return Math.acos(Te(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const a=this.x-e.x,r=this.y-e.y,u=this.z-e.z;return a*a+r*r+u*u}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,a,r){const u=Math.sin(a)*e;return this.x=u*Math.sin(r),this.y=Math.cos(a)*e,this.z=u*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,a,r){return this.x=e*Math.sin(a),this.y=r,this.z=e*Math.cos(a),this}setFromMatrixPosition(e){const a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(e){const a=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),u=this.setFromMatrixColumn(e,2).length();return this.x=a,this.y=r,this.z=u,this}setFromMatrixColumn(e,a){return this.fromArray(e.elements,a*4)}setFromMatrix3Column(e,a){return this.fromArray(e.elements,a*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,a=Math.random()*2-1,r=Math.sqrt(1-a*a);return this.x=r*Math.cos(e),this.y=a,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const id=new K,l0=new fl;class de{constructor(e,a,r,u,f,h,d,_,m){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,a,r,u,f,h,d,_,m)}set(e,a,r,u,f,h,d,_,m){const S=this.elements;return S[0]=e,S[1]=u,S[2]=d,S[3]=a,S[4]=f,S[5]=_,S[6]=r,S[7]=h,S[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const a=this.elements,r=e.elements;return a[0]=r[0],a[1]=r[1],a[2]=r[2],a[3]=r[3],a[4]=r[4],a[5]=r[5],a[6]=r[6],a[7]=r[7],a[8]=r[8],this}extractBasis(e,a,r){return e.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const a=e.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){const r=e.elements,u=a.elements,f=this.elements,h=r[0],d=r[3],_=r[6],m=r[1],S=r[4],p=r[7],y=r[2],M=r[5],b=r[8],w=u[0],x=u[3],v=u[6],U=u[1],N=u[4],A=u[7],I=u[2],P=u[5],L=u[8];return f[0]=h*w+d*U+_*I,f[3]=h*x+d*N+_*P,f[6]=h*v+d*A+_*L,f[1]=m*w+S*U+p*I,f[4]=m*x+S*N+p*P,f[7]=m*v+S*A+p*L,f[2]=y*w+M*U+b*I,f[5]=y*x+M*N+b*P,f[8]=y*v+M*A+b*L,this}multiplyScalar(e){const a=this.elements;return a[0]*=e,a[3]*=e,a[6]*=e,a[1]*=e,a[4]*=e,a[7]*=e,a[2]*=e,a[5]*=e,a[8]*=e,this}determinant(){const e=this.elements,a=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],_=e[6],m=e[7],S=e[8];return a*h*S-a*d*m-r*f*S+r*d*_+u*f*m-u*h*_}invert(){const e=this.elements,a=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],_=e[6],m=e[7],S=e[8],p=S*h-d*m,y=d*_-S*f,M=m*f-h*_,b=a*p+r*y+u*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/b;return e[0]=p*w,e[1]=(u*m-S*r)*w,e[2]=(d*r-u*h)*w,e[3]=y*w,e[4]=(S*a-u*_)*w,e[5]=(u*f-d*a)*w,e[6]=M*w,e[7]=(r*_-m*a)*w,e[8]=(h*a-r*f)*w,this}transpose(){let e;const a=this.elements;return e=a[1],a[1]=a[3],a[3]=e,e=a[2],a[2]=a[6],a[6]=e,e=a[5],a[5]=a[7],a[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const a=this.elements;return e[0]=a[0],e[1]=a[3],e[2]=a[6],e[3]=a[1],e[4]=a[4],e[5]=a[7],e[6]=a[2],e[7]=a[5],e[8]=a[8],this}setUvTransform(e,a,r,u,f,h,d){const _=Math.cos(f),m=Math.sin(f);return this.set(r*_,r*m,-r*(_*h+m*d)+h+e,-u*m,u*_,-u*(-m*h+_*d)+d+a,0,0,1),this}scale(e,a){return this.premultiply(ad.makeScale(e,a)),this}rotate(e){return this.premultiply(ad.makeRotation(-e)),this}translate(e,a){return this.premultiply(ad.makeTranslation(e,a)),this}makeTranslation(e,a){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,a,0,0,1),this}makeRotation(e){const a=Math.cos(e),r=Math.sin(e);return this.set(a,-r,0,r,a,0,0,0,1),this}makeScale(e,a){return this.set(e,0,0,0,a,0,0,0,1),this}equals(e){const a=this.elements,r=e.elements;for(let u=0;u<9;u++)if(a[u]!==r[u])return!1;return!0}fromArray(e,a=0){for(let r=0;r<9;r++)this.elements[r]=e[r+a];return this}toArray(e=[],a=0){const r=this.elements;return e[a]=r[0],e[a+1]=r[1],e[a+2]=r[2],e[a+3]=r[3],e[a+4]=r[4],e[a+5]=r[5],e[a+6]=r[6],e[a+7]=r[7],e[a+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ad=new de;function mS(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function pc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function vE(){const o=pc("canvas");return o.style.display="block",o}const u0={};function ll(o){o in u0||(u0[o]=!0,console.warn(o))}function SE(o,e,a){return new Promise(function(r,u){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:r()}}setTimeout(f,a)})}const c0=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),f0=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yE(){const o={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(u,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===Ve&&(u.r=ya(u.r),u.g=ya(u.g),u.b=ya(u.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ve&&(u.r=Wr(u.r),u.g=Wr(u.g),u.b=Wr(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===es?hc:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,h){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(u,f){return ll("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(u,f)},toWorkingColorSpace:function(u,f){return ll("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(u,f)}},e=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[Qr]:{primaries:e,whitePoint:r,transfer:hc,toXYZ:c0,fromXYZ:f0,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:Si},outputColorSpaceConfig:{drawingBufferColorSpace:Si}},[Si]:{primaries:e,whitePoint:r,transfer:Ve,toXYZ:c0,fromXYZ:f0,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:Si}}}),o}const we=yE();function ya(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Wr(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Ur;class xE{static getDataURL(e,a="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Ur===void 0&&(Ur=pc("canvas")),Ur.width=e.width,Ur.height=e.height;const u=Ur.getContext("2d");e instanceof ImageData?u.putImageData(e,0,0):u.drawImage(e,0,0,e.width,e.height),r=Ur}return r.toDataURL(a)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const a=pc("canvas");a.width=e.width,a.height=e.height;const r=a.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const u=r.getImageData(0,0,e.width,e.height),f=u.data;for(let h=0;h<f.length;h++)f[h]=ya(f[h]/255)*255;return r.putImageData(u,0,0),a}else if(e.data){const a=e.data.slice(0);for(let r=0;r<a.length;r++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[r]=Math.floor(ya(a[r]/255)*255):a[r]=ya(a[r]);return{data:a,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ME=0;class Lp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ME++}),this.uuid=cl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?e.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?e.set(a.displayHeight,a.displayWidth,0):a!==null?e.set(a.width,a.height,a.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const a=e===void 0||typeof e=="string";if(!a&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let h=0,d=u.length;h<d;h++)u[h].isDataTexture?f.push(sd(u[h].image)):f.push(sd(u[h]))}else f=sd(u);r.url=f}return a||(e.images[this.uuid]=r),r}}function sd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?xE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let EE=0;const rd=new K;class jn extends $r{constructor(e=jn.DEFAULT_IMAGE,a=jn.DEFAULT_MAPPING,r=Hs,u=Hs,f=Yi,h=Gs,d=Di,_=ji,m=jn.DEFAULT_ANISOTROPY,S=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:EE++}),this.uuid=cl(),this.name="",this.source=new Lp(e),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=r,this.wrapT=u,this.magFilter=f,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=_,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=S,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rd).x}get height(){return this.source.getSize(rd).y}get depth(){return this.source.getSize(rd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const a in e){const r=e[a];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}u&&r&&u.isVector2&&r.isVector2||u&&r&&u.isVector3&&r.isVector3||u&&r&&u.isMatrix3&&r.isMatrix3?u.copy(r):this[a]=r}}toJSON(e){const a=e===void 0||typeof e=="string";if(!a&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),a||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==aS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yd:e.x=e.x-Math.floor(e.x);break;case Hs:e.x=e.x<0?0:1;break;case Wd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yd:e.y=e.y-Math.floor(e.y);break;case Hs:e.y=e.y<0?0:1;break;case Wd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=aS;jn.DEFAULT_ANISOTROPY=1;class Xe{constructor(e=0,a=0,r=0,u=1){Xe.prototype.isVector4=!0,this.x=e,this.y=a,this.z=r,this.w=u}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,a,r,u){return this.x=e,this.y=a,this.z=r,this.w=u,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this.w=e.w+a.w,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this.w+=e.w*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this.w=e.w-a.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const a=this.x,r=this.y,u=this.z,f=this.w,h=e.elements;return this.x=h[0]*a+h[4]*r+h[8]*u+h[12]*f,this.y=h[1]*a+h[5]*r+h[9]*u+h[13]*f,this.z=h[2]*a+h[6]*r+h[10]*u+h[14]*f,this.w=h[3]*a+h[7]*r+h[11]*u+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const a=Math.sqrt(1-e.w*e.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let a,r,u,f;const _=e.elements,m=_[0],S=_[4],p=_[8],y=_[1],M=_[5],b=_[9],w=_[2],x=_[6],v=_[10];if(Math.abs(S-y)<.01&&Math.abs(p-w)<.01&&Math.abs(b-x)<.01){if(Math.abs(S+y)<.1&&Math.abs(p+w)<.1&&Math.abs(b+x)<.1&&Math.abs(m+M+v-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const N=(m+1)/2,A=(M+1)/2,I=(v+1)/2,P=(S+y)/4,L=(p+w)/4,F=(b+x)/4;return N>A&&N>I?N<.01?(r=0,u=.707106781,f=.707106781):(r=Math.sqrt(N),u=P/r,f=L/r):A>I?A<.01?(r=.707106781,u=0,f=.707106781):(u=Math.sqrt(A),r=P/u,f=F/u):I<.01?(r=.707106781,u=.707106781,f=0):(f=Math.sqrt(I),r=L/f,u=F/f),this.set(r,u,f,a),this}let U=Math.sqrt((x-b)*(x-b)+(p-w)*(p-w)+(y-S)*(y-S));return Math.abs(U)<.001&&(U=1),this.x=(x-b)/U,this.y=(p-w)/U,this.z=(y-S)/U,this.w=Math.acos((m+M+v-1)/2),this}setFromMatrixPosition(e){const a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,a){return this.x=Te(this.x,e.x,a.x),this.y=Te(this.y,e.y,a.y),this.z=Te(this.z,e.z,a.z),this.w=Te(this.w,e.w,a.w),this}clampScalar(e,a){return this.x=Te(this.x,e,a),this.y=Te(this.y,e,a),this.z=Te(this.z,e,a),this.w=Te(this.w,e,a),this}clampLength(e,a){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Te(r,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this.w+=(e.w-this.w)*a,this}lerpVectors(e,a,r){return this.x=e.x+(a.x-e.x)*r,this.y=e.y+(a.y-e.y)*r,this.z=e.z+(a.z-e.z)*r,this.w=e.w+(a.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this.w=e[a+3],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e[a+3]=this.w,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this.w=e.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class TE extends $r{constructor(e=1,a=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=a,this.depth=r.depth,this.scissor=new Xe(0,0,e,a),this.scissorTest=!1,this.viewport=new Xe(0,0,e,a);const u={width:e,height:a,depth:r.depth},f=new jn(u);this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){const a={minFilter:Yi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(a.mapping=e.mapping),e.wrapS!==void 0&&(a.wrapS=e.wrapS),e.wrapT!==void 0&&(a.wrapT=e.wrapT),e.wrapR!==void 0&&(a.wrapR=e.wrapR),e.magFilter!==void 0&&(a.magFilter=e.magFilter),e.minFilter!==void 0&&(a.minFilter=e.minFilter),e.format!==void 0&&(a.format=e.format),e.type!==void 0&&(a.type=e.type),e.anisotropy!==void 0&&(a.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(a.colorSpace=e.colorSpace),e.flipY!==void 0&&(a.flipY=e.flipY),e.generateMipmaps!==void 0&&(a.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(a.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(a)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,a,r=1){if(this.width!==e||this.height!==a||this.depth!==r){this.width=e,this.height=a,this.depth=r;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=e,this.textures[u].image.height=a,this.textures[u].image.depth=r,this.textures[u].isArrayTexture=this.textures[u].image.depth>1;this.dispose()}this.viewport.set(0,0,e,a),this.scissor.set(0,0,e,a)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,r=e.textures.length;a<r;a++){this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;const u=Object.assign({},e.textures[a].image);this.textures[a].source=new Lp(u)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ks extends TE{constructor(e=1,a=1,r={}){super(e,a,r),this.isWebGLRenderTarget=!0}}class gS extends jn{constructor(e=null,a=1,r=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:a,height:r,depth:u},this.magFilter=Ni,this.minFilter=Ni,this.wrapR=Hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class bE extends jn{constructor(e=null,a=1,r=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:a,height:r,depth:u},this.magFilter=Ni,this.minFilter=Ni,this.wrapR=Hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hl{constructor(e=new K(1/0,1/0,1/0),a=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=a}set(e,a){return this.min.copy(e),this.max.copy(a),this}setFromArray(e){this.makeEmpty();for(let a=0,r=e.length;a<r;a+=3)this.expandByPoint(Ai.fromArray(e,a));return this}setFromBufferAttribute(e){this.makeEmpty();for(let a=0,r=e.count;a<r;a++)this.expandByPoint(Ai.fromBufferAttribute(e,a));return this}setFromPoints(e){this.makeEmpty();for(let a=0,r=e.length;a<r;a++)this.expandByPoint(e[a]);return this}setFromCenterAndSize(e,a){const r=Ai.copy(a).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,a=!1){return this.makeEmpty(),this.expandByObject(e,a)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,a=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(a===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Ai):Ai.fromBufferAttribute(f,h),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fu.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Fu.copy(r.boundingBox)),Fu.applyMatrix4(e.matrixWorld),this.union(Fu)}const u=e.children;for(let f=0,h=u.length;f<h;f++)this.expandByObject(u[f],a);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,a){return a.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let a,r;return e.normal.x>0?(a=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(a=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(a+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(a+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(a+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(a+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),a<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ko),Hu.subVectors(this.max,Ko),Lr.subVectors(e.a,Ko),Or.subVectors(e.b,Ko),Pr.subVectors(e.c,Ko),Za.subVectors(Or,Lr),Ka.subVectors(Pr,Or),Ds.subVectors(Lr,Pr);let a=[0,-Za.z,Za.y,0,-Ka.z,Ka.y,0,-Ds.z,Ds.y,Za.z,0,-Za.x,Ka.z,0,-Ka.x,Ds.z,0,-Ds.x,-Za.y,Za.x,0,-Ka.y,Ka.x,0,-Ds.y,Ds.x,0];return!od(a,Lr,Or,Pr,Hu)||(a=[1,0,0,0,1,0,0,0,1],!od(a,Lr,Or,Pr,Hu))?!1:(Gu.crossVectors(Za,Ka),a=[Gu.x,Gu.y,Gu.z],od(a,Lr,Or,Pr,Hu))}clampPoint(e,a){return a.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ha[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ha[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ha[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ha[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ha[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ha[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ha[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ha[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ha),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ha=[new K,new K,new K,new K,new K,new K,new K,new K],Ai=new K,Fu=new hl,Lr=new K,Or=new K,Pr=new K,Za=new K,Ka=new K,Ds=new K,Ko=new K,Hu=new K,Gu=new K,Ns=new K;function od(o,e,a,r,u){for(let f=0,h=o.length-3;f<=h;f+=3){Ns.fromArray(o,f);const d=u.x*Math.abs(Ns.x)+u.y*Math.abs(Ns.y)+u.z*Math.abs(Ns.z),_=e.dot(Ns),m=a.dot(Ns),S=r.dot(Ns);if(Math.max(-Math.max(_,m,S),Math.min(_,m,S))>d)return!1}return!0}const AE=new hl,Qo=new K,ld=new K;class vc{constructor(e=new K,a=-1){this.isSphere=!0,this.center=e,this.radius=a}set(e,a){return this.center.copy(e),this.radius=a,this}setFromPoints(e,a){const r=this.center;a!==void 0?r.copy(a):AE.setFromPoints(e).getCenter(r);let u=0;for(let f=0,h=e.length;f<h;f++)u=Math.max(u,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(u),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const a=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=a*a}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,a){const r=this.center.distanceToSquared(e);return a.copy(e),r>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qo.subVectors(e,this.center);const a=Qo.lengthSq();if(a>this.radius*this.radius){const r=Math.sqrt(a),u=(r-this.radius)*.5;this.center.addScaledVector(Qo,u/r),this.radius+=u}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ld.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qo.copy(e.center).add(ld)),this.expandByPoint(Qo.copy(e.center).sub(ld))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const da=new K,ud=new K,Vu=new K,Qa=new K,cd=new K,Xu=new K,fd=new K;class _S{constructor(e=new K,a=new K(0,0,-1)){this.origin=e,this.direction=a}set(e,a){return this.origin.copy(e),this.direction.copy(a),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,a){return a.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,da)),this}closestPointToPoint(e,a){a.subVectors(e,this.origin);const r=a.dot(this.direction);return r<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const a=da.subVectors(e,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(e):(da.copy(this.origin).addScaledVector(this.direction,a),da.distanceToSquared(e))}distanceSqToSegment(e,a,r,u){ud.copy(e).add(a).multiplyScalar(.5),Vu.copy(a).sub(e).normalize(),Qa.copy(this.origin).sub(ud);const f=e.distanceTo(a)*.5,h=-this.direction.dot(Vu),d=Qa.dot(this.direction),_=-Qa.dot(Vu),m=Qa.lengthSq(),S=Math.abs(1-h*h);let p,y,M,b;if(S>0)if(p=h*_-d,y=h*d-_,b=f*S,p>=0)if(y>=-b)if(y<=b){const w=1/S;p*=w,y*=w,M=p*(p+h*y+2*d)+y*(h*p+y+2*_)+m}else y=f,p=Math.max(0,-(h*y+d)),M=-p*p+y*(y+2*_)+m;else y=-f,p=Math.max(0,-(h*y+d)),M=-p*p+y*(y+2*_)+m;else y<=-b?(p=Math.max(0,-(-h*f+d)),y=p>0?-f:Math.min(Math.max(-f,-_),f),M=-p*p+y*(y+2*_)+m):y<=b?(p=0,y=Math.min(Math.max(-f,-_),f),M=y*(y+2*_)+m):(p=Math.max(0,-(h*f+d)),y=p>0?f:Math.min(Math.max(-f,-_),f),M=-p*p+y*(y+2*_)+m);else y=h>0?-f:f,p=Math.max(0,-(h*y+d)),M=-p*p+y*(y+2*_)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,p),u&&u.copy(ud).addScaledVector(Vu,y),M}intersectSphere(e,a){da.subVectors(e.center,this.origin);const r=da.dot(this.direction),u=da.dot(da)-r*r,f=e.radius*e.radius;if(u>f)return null;const h=Math.sqrt(f-u),d=r-h,_=r+h;return _<0?null:d<0?this.at(_,a):this.at(d,a)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const a=e.normal.dot(this.direction);if(a===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/a;return r>=0?r:null}intersectPlane(e,a){const r=this.distanceToPlane(e);return r===null?null:this.at(r,a)}intersectsPlane(e){const a=e.distanceToPoint(this.origin);return a===0||e.normal.dot(this.direction)*a<0}intersectBox(e,a){let r,u,f,h,d,_;const m=1/this.direction.x,S=1/this.direction.y,p=1/this.direction.z,y=this.origin;return m>=0?(r=(e.min.x-y.x)*m,u=(e.max.x-y.x)*m):(r=(e.max.x-y.x)*m,u=(e.min.x-y.x)*m),S>=0?(f=(e.min.y-y.y)*S,h=(e.max.y-y.y)*S):(f=(e.max.y-y.y)*S,h=(e.min.y-y.y)*S),r>h||f>u||((f>r||isNaN(r))&&(r=f),(h<u||isNaN(u))&&(u=h),p>=0?(d=(e.min.z-y.z)*p,_=(e.max.z-y.z)*p):(d=(e.max.z-y.z)*p,_=(e.min.z-y.z)*p),r>_||d>u)||((d>r||r!==r)&&(r=d),(_<u||u!==u)&&(u=_),u<0)?null:this.at(r>=0?r:u,a)}intersectsBox(e){return this.intersectBox(e,da)!==null}intersectTriangle(e,a,r,u,f){cd.subVectors(a,e),Xu.subVectors(r,e),fd.crossVectors(cd,Xu);let h=this.direction.dot(fd),d;if(h>0){if(u)return null;d=1}else if(h<0)d=-1,h=-h;else return null;Qa.subVectors(this.origin,e);const _=d*this.direction.dot(Xu.crossVectors(Qa,Xu));if(_<0)return null;const m=d*this.direction.dot(cd.cross(Qa));if(m<0||_+m>h)return null;const S=-d*Qa.dot(fd);return S<0?null:this.at(S/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tn{constructor(e,a,r,u,f,h,d,_,m,S,p,y,M,b,w,x){tn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,a,r,u,f,h,d,_,m,S,p,y,M,b,w,x)}set(e,a,r,u,f,h,d,_,m,S,p,y,M,b,w,x){const v=this.elements;return v[0]=e,v[4]=a,v[8]=r,v[12]=u,v[1]=f,v[5]=h,v[9]=d,v[13]=_,v[2]=m,v[6]=S,v[10]=p,v[14]=y,v[3]=M,v[7]=b,v[11]=w,v[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tn().fromArray(this.elements)}copy(e){const a=this.elements,r=e.elements;return a[0]=r[0],a[1]=r[1],a[2]=r[2],a[3]=r[3],a[4]=r[4],a[5]=r[5],a[6]=r[6],a[7]=r[7],a[8]=r[8],a[9]=r[9],a[10]=r[10],a[11]=r[11],a[12]=r[12],a[13]=r[13],a[14]=r[14],a[15]=r[15],this}copyPosition(e){const a=this.elements,r=e.elements;return a[12]=r[12],a[13]=r[13],a[14]=r[14],this}setFromMatrix3(e){const a=e.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(e,a,r){return e.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,a,r){return this.set(e.x,a.x,r.x,0,e.y,a.y,r.y,0,e.z,a.z,r.z,0,0,0,0,1),this}extractRotation(e){const a=this.elements,r=e.elements,u=1/zr.setFromMatrixColumn(e,0).length(),f=1/zr.setFromMatrixColumn(e,1).length(),h=1/zr.setFromMatrixColumn(e,2).length();return a[0]=r[0]*u,a[1]=r[1]*u,a[2]=r[2]*u,a[3]=0,a[4]=r[4]*f,a[5]=r[5]*f,a[6]=r[6]*f,a[7]=0,a[8]=r[8]*h,a[9]=r[9]*h,a[10]=r[10]*h,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(e){const a=this.elements,r=e.x,u=e.y,f=e.z,h=Math.cos(r),d=Math.sin(r),_=Math.cos(u),m=Math.sin(u),S=Math.cos(f),p=Math.sin(f);if(e.order==="XYZ"){const y=h*S,M=h*p,b=d*S,w=d*p;a[0]=_*S,a[4]=-_*p,a[8]=m,a[1]=M+b*m,a[5]=y-w*m,a[9]=-d*_,a[2]=w-y*m,a[6]=b+M*m,a[10]=h*_}else if(e.order==="YXZ"){const y=_*S,M=_*p,b=m*S,w=m*p;a[0]=y+w*d,a[4]=b*d-M,a[8]=h*m,a[1]=h*p,a[5]=h*S,a[9]=-d,a[2]=M*d-b,a[6]=w+y*d,a[10]=h*_}else if(e.order==="ZXY"){const y=_*S,M=_*p,b=m*S,w=m*p;a[0]=y-w*d,a[4]=-h*p,a[8]=b+M*d,a[1]=M+b*d,a[5]=h*S,a[9]=w-y*d,a[2]=-h*m,a[6]=d,a[10]=h*_}else if(e.order==="ZYX"){const y=h*S,M=h*p,b=d*S,w=d*p;a[0]=_*S,a[4]=b*m-M,a[8]=y*m+w,a[1]=_*p,a[5]=w*m+y,a[9]=M*m-b,a[2]=-m,a[6]=d*_,a[10]=h*_}else if(e.order==="YZX"){const y=h*_,M=h*m,b=d*_,w=d*m;a[0]=_*S,a[4]=w-y*p,a[8]=b*p+M,a[1]=p,a[5]=h*S,a[9]=-d*S,a[2]=-m*S,a[6]=M*p+b,a[10]=y-w*p}else if(e.order==="XZY"){const y=h*_,M=h*m,b=d*_,w=d*m;a[0]=_*S,a[4]=-p,a[8]=m*S,a[1]=y*p+w,a[5]=h*S,a[9]=M*p-b,a[2]=b*p-M,a[6]=d*S,a[10]=w*p+y}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(e){return this.compose(RE,e,CE)}lookAt(e,a,r){const u=this.elements;return si.subVectors(e,a),si.lengthSq()===0&&(si.z=1),si.normalize(),Ja.crossVectors(r,si),Ja.lengthSq()===0&&(Math.abs(r.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Ja.crossVectors(r,si)),Ja.normalize(),ku.crossVectors(si,Ja),u[0]=Ja.x,u[4]=ku.x,u[8]=si.x,u[1]=Ja.y,u[5]=ku.y,u[9]=si.y,u[2]=Ja.z,u[6]=ku.z,u[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){const r=e.elements,u=a.elements,f=this.elements,h=r[0],d=r[4],_=r[8],m=r[12],S=r[1],p=r[5],y=r[9],M=r[13],b=r[2],w=r[6],x=r[10],v=r[14],U=r[3],N=r[7],A=r[11],I=r[15],P=u[0],L=u[4],F=u[8],D=u[12],R=u[1],G=u[5],W=u[9],lt=u[13],ht=u[2],ut=u[6],k=u[10],rt=u[14],Q=u[3],vt=u[7],q=u[11],St=u[15];return f[0]=h*P+d*R+_*ht+m*Q,f[4]=h*L+d*G+_*ut+m*vt,f[8]=h*F+d*W+_*k+m*q,f[12]=h*D+d*lt+_*rt+m*St,f[1]=S*P+p*R+y*ht+M*Q,f[5]=S*L+p*G+y*ut+M*vt,f[9]=S*F+p*W+y*k+M*q,f[13]=S*D+p*lt+y*rt+M*St,f[2]=b*P+w*R+x*ht+v*Q,f[6]=b*L+w*G+x*ut+v*vt,f[10]=b*F+w*W+x*k+v*q,f[14]=b*D+w*lt+x*rt+v*St,f[3]=U*P+N*R+A*ht+I*Q,f[7]=U*L+N*G+A*ut+I*vt,f[11]=U*F+N*W+A*k+I*q,f[15]=U*D+N*lt+A*rt+I*St,this}multiplyScalar(e){const a=this.elements;return a[0]*=e,a[4]*=e,a[8]*=e,a[12]*=e,a[1]*=e,a[5]*=e,a[9]*=e,a[13]*=e,a[2]*=e,a[6]*=e,a[10]*=e,a[14]*=e,a[3]*=e,a[7]*=e,a[11]*=e,a[15]*=e,this}determinant(){const e=this.elements,a=e[0],r=e[4],u=e[8],f=e[12],h=e[1],d=e[5],_=e[9],m=e[13],S=e[2],p=e[6],y=e[10],M=e[14],b=e[3],w=e[7],x=e[11],v=e[15];return b*(+f*_*p-u*m*p-f*d*y+r*m*y+u*d*M-r*_*M)+w*(+a*_*M-a*m*y+f*h*y-u*h*M+u*m*S-f*_*S)+x*(+a*m*p-a*d*M-f*h*p+r*h*M+f*d*S-r*m*S)+v*(-u*d*S-a*_*p+a*d*y+u*h*p-r*h*y+r*_*S)}transpose(){const e=this.elements;let a;return a=e[1],e[1]=e[4],e[4]=a,a=e[2],e[2]=e[8],e[8]=a,a=e[6],e[6]=e[9],e[9]=a,a=e[3],e[3]=e[12],e[12]=a,a=e[7],e[7]=e[13],e[13]=a,a=e[11],e[11]=e[14],e[14]=a,this}setPosition(e,a,r){const u=this.elements;return e.isVector3?(u[12]=e.x,u[13]=e.y,u[14]=e.z):(u[12]=e,u[13]=a,u[14]=r),this}invert(){const e=this.elements,a=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],_=e[6],m=e[7],S=e[8],p=e[9],y=e[10],M=e[11],b=e[12],w=e[13],x=e[14],v=e[15],U=p*x*m-w*y*m+w*_*M-d*x*M-p*_*v+d*y*v,N=b*y*m-S*x*m-b*_*M+h*x*M+S*_*v-h*y*v,A=S*w*m-b*p*m+b*d*M-h*w*M-S*d*v+h*p*v,I=b*p*_-S*w*_-b*d*y+h*w*y+S*d*x-h*p*x,P=a*U+r*N+u*A+f*I;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/P;return e[0]=U*L,e[1]=(w*y*f-p*x*f-w*u*M+r*x*M+p*u*v-r*y*v)*L,e[2]=(d*x*f-w*_*f+w*u*m-r*x*m-d*u*v+r*_*v)*L,e[3]=(p*_*f-d*y*f-p*u*m+r*y*m+d*u*M-r*_*M)*L,e[4]=N*L,e[5]=(S*x*f-b*y*f+b*u*M-a*x*M-S*u*v+a*y*v)*L,e[6]=(b*_*f-h*x*f-b*u*m+a*x*m+h*u*v-a*_*v)*L,e[7]=(h*y*f-S*_*f+S*u*m-a*y*m-h*u*M+a*_*M)*L,e[8]=A*L,e[9]=(b*p*f-S*w*f-b*r*M+a*w*M+S*r*v-a*p*v)*L,e[10]=(h*w*f-b*d*f+b*r*m-a*w*m-h*r*v+a*d*v)*L,e[11]=(S*d*f-h*p*f-S*r*m+a*p*m+h*r*M-a*d*M)*L,e[12]=I*L,e[13]=(S*w*u-b*p*u+b*r*y-a*w*y-S*r*x+a*p*x)*L,e[14]=(b*d*u-h*w*u-b*r*_+a*w*_+h*r*x-a*d*x)*L,e[15]=(h*p*u-S*d*u+S*r*_-a*p*_-h*r*y+a*d*y)*L,this}scale(e){const a=this.elements,r=e.x,u=e.y,f=e.z;return a[0]*=r,a[4]*=u,a[8]*=f,a[1]*=r,a[5]*=u,a[9]*=f,a[2]*=r,a[6]*=u,a[10]*=f,a[3]*=r,a[7]*=u,a[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],u=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(a,r,u))}makeTranslation(e,a,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,a,0,0,1,r,0,0,0,1),this}makeRotationX(e){const a=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,a,-r,0,0,r,a,0,0,0,0,1),this}makeRotationY(e){const a=Math.cos(e),r=Math.sin(e);return this.set(a,0,r,0,0,1,0,0,-r,0,a,0,0,0,0,1),this}makeRotationZ(e){const a=Math.cos(e),r=Math.sin(e);return this.set(a,-r,0,0,r,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,a){const r=Math.cos(a),u=Math.sin(a),f=1-r,h=e.x,d=e.y,_=e.z,m=f*h,S=f*d;return this.set(m*h+r,m*d-u*_,m*_+u*d,0,m*d+u*_,S*d+r,S*_-u*h,0,m*_-u*d,S*_+u*h,f*_*_+r,0,0,0,0,1),this}makeScale(e,a,r){return this.set(e,0,0,0,0,a,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,a,r,u,f,h){return this.set(1,r,f,0,e,1,h,0,a,u,1,0,0,0,0,1),this}compose(e,a,r){const u=this.elements,f=a._x,h=a._y,d=a._z,_=a._w,m=f+f,S=h+h,p=d+d,y=f*m,M=f*S,b=f*p,w=h*S,x=h*p,v=d*p,U=_*m,N=_*S,A=_*p,I=r.x,P=r.y,L=r.z;return u[0]=(1-(w+v))*I,u[1]=(M+A)*I,u[2]=(b-N)*I,u[3]=0,u[4]=(M-A)*P,u[5]=(1-(y+v))*P,u[6]=(x+U)*P,u[7]=0,u[8]=(b+N)*L,u[9]=(x-U)*L,u[10]=(1-(y+w))*L,u[11]=0,u[12]=e.x,u[13]=e.y,u[14]=e.z,u[15]=1,this}decompose(e,a,r){const u=this.elements;let f=zr.set(u[0],u[1],u[2]).length();const h=zr.set(u[4],u[5],u[6]).length(),d=zr.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),e.x=u[12],e.y=u[13],e.z=u[14],Ri.copy(this);const m=1/f,S=1/h,p=1/d;return Ri.elements[0]*=m,Ri.elements[1]*=m,Ri.elements[2]*=m,Ri.elements[4]*=S,Ri.elements[5]*=S,Ri.elements[6]*=S,Ri.elements[8]*=p,Ri.elements[9]*=p,Ri.elements[10]*=p,a.setFromRotationMatrix(Ri),r.x=f,r.y=h,r.z=d,this}makePerspective(e,a,r,u,f,h,d=Wi,_=!1){const m=this.elements,S=2*f/(a-e),p=2*f/(r-u),y=(a+e)/(a-e),M=(r+u)/(r-u);let b,w;if(_)b=f/(h-f),w=h*f/(h-f);else if(d===Wi)b=-(h+f)/(h-f),w=-2*h*f/(h-f);else if(d===dc)b=-h/(h-f),w=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=S,m[4]=0,m[8]=y,m[12]=0,m[1]=0,m[5]=p,m[9]=M,m[13]=0,m[2]=0,m[6]=0,m[10]=b,m[14]=w,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,a,r,u,f,h,d=Wi,_=!1){const m=this.elements,S=2/(a-e),p=2/(r-u),y=-(a+e)/(a-e),M=-(r+u)/(r-u);let b,w;if(_)b=1/(h-f),w=h/(h-f);else if(d===Wi)b=-2/(h-f),w=-(h+f)/(h-f);else if(d===dc)b=-1/(h-f),w=-f/(h-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=S,m[4]=0,m[8]=0,m[12]=y,m[1]=0,m[5]=p,m[9]=0,m[13]=M,m[2]=0,m[6]=0,m[10]=b,m[14]=w,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const a=this.elements,r=e.elements;for(let u=0;u<16;u++)if(a[u]!==r[u])return!1;return!0}fromArray(e,a=0){for(let r=0;r<16;r++)this.elements[r]=e[r+a];return this}toArray(e=[],a=0){const r=this.elements;return e[a]=r[0],e[a+1]=r[1],e[a+2]=r[2],e[a+3]=r[3],e[a+4]=r[4],e[a+5]=r[5],e[a+6]=r[6],e[a+7]=r[7],e[a+8]=r[8],e[a+9]=r[9],e[a+10]=r[10],e[a+11]=r[11],e[a+12]=r[12],e[a+13]=r[13],e[a+14]=r[14],e[a+15]=r[15],e}}const zr=new K,Ri=new tn,RE=new K(0,0,0),CE=new K(1,1,1),Ja=new K,ku=new K,si=new K,h0=new tn,d0=new fl;class Zi{constructor(e=0,a=0,r=0,u=Zi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=a,this._z=r,this._order=u}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,a,r,u=this._order){return this._x=e,this._y=a,this._z=r,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,a=this._order,r=!0){const u=e.elements,f=u[0],h=u[4],d=u[8],_=u[1],m=u[5],S=u[9],p=u[2],y=u[6],M=u[10];switch(a){case"XYZ":this._y=Math.asin(Te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-S,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(_,m)):(this._y=Math.atan2(-p,f),this._z=0);break;case"ZXY":this._x=Math.asin(Te(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-p,M),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(_,f));break;case"ZYX":this._y=Math.asin(-Te(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(y,M),this._z=Math.atan2(_,f)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Te(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(-S,m),this._y=Math.atan2(-p,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-S,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,a,r){return h0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(h0,a,r)}setFromVector3(e,a=this._order){return this.set(e.x,e.y,e.z,a)}reorder(e){return d0.setFromEuler(this),this.setFromQuaternion(d0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zi.DEFAULT_ORDER="XYZ";class vS{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let wE=0;const p0=new K,Ir=new fl,pa=new tn,qu=new K,Jo=new K,DE=new K,NE=new fl,m0=new K(1,0,0),g0=new K(0,1,0),_0=new K(0,0,1),v0={type:"added"},UE={type:"removed"},Br={type:"childadded",child:null},hd={type:"childremoved",child:null};class Hn extends $r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wE++}),this.uuid=cl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Hn.DEFAULT_UP.clone();const e=new K,a=new Zi,r=new fl,u=new K(1,1,1);function f(){r.setFromEuler(a,!1)}function h(){a.setFromQuaternion(r,void 0,!1)}a._onChange(f),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new tn},normalMatrix:{value:new de}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=Hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,a){this.quaternion.setFromAxisAngle(e,a)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,a){return Ir.setFromAxisAngle(e,a),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(e,a){return Ir.setFromAxisAngle(e,a),this.quaternion.premultiply(Ir),this}rotateX(e){return this.rotateOnAxis(m0,e)}rotateY(e){return this.rotateOnAxis(g0,e)}rotateZ(e){return this.rotateOnAxis(_0,e)}translateOnAxis(e,a){return p0.copy(e).applyQuaternion(this.quaternion),this.position.add(p0.multiplyScalar(a)),this}translateX(e){return this.translateOnAxis(m0,e)}translateY(e){return this.translateOnAxis(g0,e)}translateZ(e){return this.translateOnAxis(_0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pa.copy(this.matrixWorld).invert())}lookAt(e,a,r){e.isVector3?qu.copy(e):qu.set(e,a,r);const u=this.parent;this.updateWorldMatrix(!0,!1),Jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pa.lookAt(Jo,qu,this.up):pa.lookAt(qu,Jo,this.up),this.quaternion.setFromRotationMatrix(pa),u&&(pa.extractRotation(u.matrixWorld),Ir.setFromRotationMatrix(pa),this.quaternion.premultiply(Ir.invert()))}add(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(v0),Br.child=e,this.dispatchEvent(Br),Br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const a=this.children.indexOf(e);return a!==-1&&(e.parent=null,this.children.splice(a,1),e.dispatchEvent(UE),hd.child=e,this.dispatchEvent(hd),hd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pa.multiply(e.parent.matrixWorld)),e.applyMatrix4(pa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(v0),Br.child=e,this.dispatchEvent(Br),Br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,a){if(this[e]===a)return this;for(let r=0,u=this.children.length;r<u;r++){const h=this.children[r].getObjectByProperty(e,a);if(h!==void 0)return h}}getObjectsByProperty(e,a,r=[]){this[e]===a&&r.push(this);const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].getObjectsByProperty(e,a,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,e,DE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,NE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return e.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(e){e(this);const a=this.children;for(let r=0,u=a.length;r<u;r++)a[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const a=this.children;for(let r=0,u=a.length;r<u;r++)a[r].traverseVisible(e)}traverseAncestors(e){const a=this.parent;a!==null&&(e(a),a.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const a=this.children;for(let r=0,u=a.length;r<u;r++)a[r].updateMatrixWorld(e)}updateWorldMatrix(e,a){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(e){const a=e===void 0||typeof e=="string",r={};a&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(d=>({...d})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(e),u.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(d,_){return d[_.uuid]===void 0&&(d[_.uuid]=_.toJSON(e)),_.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const _=d.shapes;if(Array.isArray(_))for(let m=0,S=_.length;m<S;m++){const p=_[m];f(e.shapes,p)}else f(e.shapes,_)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let _=0,m=this.material.length;_<m;_++)d.push(f(e.materials,this.material[_]));u.material=d}else u.material=f(e.materials,this.material);if(this.children.length>0){u.children=[];for(let d=0;d<this.children.length;d++)u.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){u.animations=[];for(let d=0;d<this.animations.length;d++){const _=this.animations[d];u.animations.push(f(e.animations,_))}}if(a){const d=h(e.geometries),_=h(e.materials),m=h(e.textures),S=h(e.images),p=h(e.shapes),y=h(e.skeletons),M=h(e.animations),b=h(e.nodes);d.length>0&&(r.geometries=d),_.length>0&&(r.materials=_),m.length>0&&(r.textures=m),S.length>0&&(r.images=S),p.length>0&&(r.shapes=p),y.length>0&&(r.skeletons=y),M.length>0&&(r.animations=M),b.length>0&&(r.nodes=b)}return r.object=u,r;function h(d){const _=[];for(const m in d){const S=d[m];delete S.metadata,_.push(S)}return _}}clone(e){return new this.constructor().copy(this,e)}copy(e,a=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),a===!0)for(let r=0;r<e.children.length;r++){const u=e.children[r];this.add(u.clone())}return this}}Hn.DEFAULT_UP=new K(0,1,0);Hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ci=new K,ma=new K,dd=new K,ga=new K,Fr=new K,Hr=new K,S0=new K,pd=new K,md=new K,gd=new K,_d=new Xe,vd=new Xe,Sd=new Xe;class wi{constructor(e=new K,a=new K,r=new K){this.a=e,this.b=a,this.c=r}static getNormal(e,a,r,u){u.subVectors(r,a),Ci.subVectors(e,a),u.cross(Ci);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(e,a,r,u,f){Ci.subVectors(u,a),ma.subVectors(r,a),dd.subVectors(e,a);const h=Ci.dot(Ci),d=Ci.dot(ma),_=Ci.dot(dd),m=ma.dot(ma),S=ma.dot(dd),p=h*m-d*d;if(p===0)return f.set(0,0,0),null;const y=1/p,M=(m*_-d*S)*y,b=(h*S-d*_)*y;return f.set(1-M-b,b,M)}static containsPoint(e,a,r,u){return this.getBarycoord(e,a,r,u,ga)===null?!1:ga.x>=0&&ga.y>=0&&ga.x+ga.y<=1}static getInterpolation(e,a,r,u,f,h,d,_){return this.getBarycoord(e,a,r,u,ga)===null?(_.x=0,_.y=0,"z"in _&&(_.z=0),"w"in _&&(_.w=0),null):(_.setScalar(0),_.addScaledVector(f,ga.x),_.addScaledVector(h,ga.y),_.addScaledVector(d,ga.z),_)}static getInterpolatedAttribute(e,a,r,u,f,h){return _d.setScalar(0),vd.setScalar(0),Sd.setScalar(0),_d.fromBufferAttribute(e,a),vd.fromBufferAttribute(e,r),Sd.fromBufferAttribute(e,u),h.setScalar(0),h.addScaledVector(_d,f.x),h.addScaledVector(vd,f.y),h.addScaledVector(Sd,f.z),h}static isFrontFacing(e,a,r,u){return Ci.subVectors(r,a),ma.subVectors(e,a),Ci.cross(ma).dot(u)<0}set(e,a,r){return this.a.copy(e),this.b.copy(a),this.c.copy(r),this}setFromPointsAndIndices(e,a,r,u){return this.a.copy(e[a]),this.b.copy(e[r]),this.c.copy(e[u]),this}setFromAttributeAndIndices(e,a,r,u){return this.a.fromBufferAttribute(e,a),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,u),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),ma.subVectors(this.a,this.b),Ci.cross(ma).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,a){return wi.getBarycoord(e,this.a,this.b,this.c,a)}getInterpolation(e,a,r,u,f){return wi.getInterpolation(e,this.a,this.b,this.c,a,r,u,f)}containsPoint(e){return wi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,a){const r=this.a,u=this.b,f=this.c;let h,d;Fr.subVectors(u,r),Hr.subVectors(f,r),pd.subVectors(e,r);const _=Fr.dot(pd),m=Hr.dot(pd);if(_<=0&&m<=0)return a.copy(r);md.subVectors(e,u);const S=Fr.dot(md),p=Hr.dot(md);if(S>=0&&p<=S)return a.copy(u);const y=_*p-S*m;if(y<=0&&_>=0&&S<=0)return h=_/(_-S),a.copy(r).addScaledVector(Fr,h);gd.subVectors(e,f);const M=Fr.dot(gd),b=Hr.dot(gd);if(b>=0&&M<=b)return a.copy(f);const w=M*m-_*b;if(w<=0&&m>=0&&b<=0)return d=m/(m-b),a.copy(r).addScaledVector(Hr,d);const x=S*b-M*p;if(x<=0&&p-S>=0&&M-b>=0)return S0.subVectors(f,u),d=(p-S)/(p-S+(M-b)),a.copy(u).addScaledVector(S0,d);const v=1/(x+w+y);return h=w*v,d=y*v,a.copy(r).addScaledVector(Fr,h).addScaledVector(Hr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const SS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$a={h:0,s:0,l:0},Yu={h:0,s:0,l:0};function yd(o,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(e-o)*6*a:a<1/2?e:a<2/3?o+(e-o)*6*(2/3-a):o}class De{constructor(e,a,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,a,r)}set(e,a,r){if(a===void 0&&r===void 0){const u=e;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(e,a,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,a=Si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,we.colorSpaceToWorking(this,a),this}setRGB(e,a,r,u=we.workingColorSpace){return this.r=e,this.g=a,this.b=r,we.colorSpaceToWorking(this,u),this}setHSL(e,a,r,u=we.workingColorSpace){if(e=_E(e,1),a=Te(a,0,1),r=Te(r,0,1),a===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+a):r+a-r*a,h=2*r-f;this.r=yd(h,f,e+1/3),this.g=yd(h,f,e),this.b=yd(h,f,e-1/3)}return we.colorSpaceToWorking(this,u),this}setStyle(e,a=Si){function r(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=u[1],d=u[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=u[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(h===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,a);return this}setColorName(e,a=Si){const r=SS[e.toLowerCase()];return r!==void 0?this.setHex(r,a):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ya(e.r),this.g=ya(e.g),this.b=ya(e.b),this}copyLinearToSRGB(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Si){return we.workingToColorSpace(Ln.copy(this),e),Math.round(Te(Ln.r*255,0,255))*65536+Math.round(Te(Ln.g*255,0,255))*256+Math.round(Te(Ln.b*255,0,255))}getHexString(e=Si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,a=we.workingColorSpace){we.workingToColorSpace(Ln.copy(this),a);const r=Ln.r,u=Ln.g,f=Ln.b,h=Math.max(r,u,f),d=Math.min(r,u,f);let _,m;const S=(d+h)/2;if(d===h)_=0,m=0;else{const p=h-d;switch(m=S<=.5?p/(h+d):p/(2-h-d),h){case r:_=(u-f)/p+(u<f?6:0);break;case u:_=(f-r)/p+2;break;case f:_=(r-u)/p+4;break}_/=6}return e.h=_,e.s=m,e.l=S,e}getRGB(e,a=we.workingColorSpace){return we.workingToColorSpace(Ln.copy(this),a),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=Si){we.workingToColorSpace(Ln.copy(this),e);const a=Ln.r,r=Ln.g,u=Ln.b;return e!==Si?`color(${e} ${a.toFixed(3)} ${r.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(r*255)},${Math.round(u*255)})`}offsetHSL(e,a,r){return this.getHSL($a),this.setHSL($a.h+e,$a.s+a,$a.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,a){return this.r=e.r+a.r,this.g=e.g+a.g,this.b=e.b+a.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,a){return this.r+=(e.r-this.r)*a,this.g+=(e.g-this.g)*a,this.b+=(e.b-this.b)*a,this}lerpColors(e,a,r){return this.r=e.r+(a.r-e.r)*r,this.g=e.g+(a.g-e.g)*r,this.b=e.b+(a.b-e.b)*r,this}lerpHSL(e,a){this.getHSL($a),e.getHSL(Yu);const r=nd($a.h,Yu.h,a),u=nd($a.s,Yu.s,a),f=nd($a.l,Yu.l,a);return this.setHSL(r,u,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const a=this.r,r=this.g,u=this.b,f=e.elements;return this.r=f[0]*a+f[3]*r+f[6]*u,this.g=f[1]*a+f[4]*r+f[7]*u,this.b=f[2]*a+f[5]*r+f[8]*u,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,a=0){return this.r=e[a],this.g=e[a+1],this.b=e[a+2],this}toArray(e=[],a=0){return e[a]=this.r,e[a+1]=this.g,e[a+2]=this.b,e}fromBufferAttribute(e,a){return this.r=e.getX(a),this.g=e.getY(a),this.b=e.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new De;De.NAMES=SS;let LE=0;class to extends $r{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:LE++}),this.uuid=cl(),this.name="",this.type="Material",this.blending=Yr,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pd,this.blendDst=zd,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=s0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nr,this.stencilZFail=Nr,this.stencilZPass=Nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const a in e){const r=e[a];if(r===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(r):u&&u.isVector3&&r&&r.isVector3?u.copy(r):this[a]=r}}toJSON(e){const a=e===void 0||typeof e=="string";a&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Yr&&(r.blending=this.blending),this.side!==as&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Pd&&(r.blendSrc=this.blendSrc),this.blendDst!==zd&&(r.blendDst=this.blendDst),this.blendEquation!==Bs&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==jr&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==s0&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Nr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Nr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Nr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function u(f){const h=[];for(const d in f){const _=f[d];delete _.metadata,h.push(_)}return h}if(a){const f=u(e.textures),h=u(e.images);f.length>0&&(r.textures=f),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const a=e.clippingPlanes;let r=null;if(a!==null){const u=a.length;r=new Array(u);for(let f=0;f!==u;++f)r[f]=a[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class il extends to{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=iS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hn=new K,Wu=new Ee;let OE=0;class Ui{constructor(e,a,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:OE++}),this.name="",this.array=e,this.itemSize=a,this.count=e!==void 0?e.length/a:0,this.normalized=r,this.usage=r0,this.updateRanges=[],this.gpuType=Sa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,a,r){e*=this.itemSize,r*=a.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[e+u]=a.array[r+u];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let a=0,r=this.count;a<r;a++)Wu.fromBufferAttribute(this,a),Wu.applyMatrix3(e),this.setXY(a,Wu.x,Wu.y);else if(this.itemSize===3)for(let a=0,r=this.count;a<r;a++)hn.fromBufferAttribute(this,a),hn.applyMatrix3(e),this.setXYZ(a,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let a=0,r=this.count;a<r;a++)hn.fromBufferAttribute(this,a),hn.applyMatrix4(e),this.setXYZ(a,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let a=0,r=this.count;a<r;a++)hn.fromBufferAttribute(this,a),hn.applyNormalMatrix(e),this.setXYZ(a,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let a=0,r=this.count;a<r;a++)hn.fromBufferAttribute(this,a),hn.transformDirection(e),this.setXYZ(a,hn.x,hn.y,hn.z);return this}set(e,a=0){return this.array.set(e,a),this}getComponent(e,a){let r=this.array[e*this.itemSize+a];return this.normalized&&(r=Zo(r,this.array)),r}setComponent(e,a,r){return this.normalized&&(r=Yn(r,this.array)),this.array[e*this.itemSize+a]=r,this}getX(e){let a=this.array[e*this.itemSize];return this.normalized&&(a=Zo(a,this.array)),a}setX(e,a){return this.normalized&&(a=Yn(a,this.array)),this.array[e*this.itemSize]=a,this}getY(e){let a=this.array[e*this.itemSize+1];return this.normalized&&(a=Zo(a,this.array)),a}setY(e,a){return this.normalized&&(a=Yn(a,this.array)),this.array[e*this.itemSize+1]=a,this}getZ(e){let a=this.array[e*this.itemSize+2];return this.normalized&&(a=Zo(a,this.array)),a}setZ(e,a){return this.normalized&&(a=Yn(a,this.array)),this.array[e*this.itemSize+2]=a,this}getW(e){let a=this.array[e*this.itemSize+3];return this.normalized&&(a=Zo(a,this.array)),a}setW(e,a){return this.normalized&&(a=Yn(a,this.array)),this.array[e*this.itemSize+3]=a,this}setXY(e,a,r){return e*=this.itemSize,this.normalized&&(a=Yn(a,this.array),r=Yn(r,this.array)),this.array[e+0]=a,this.array[e+1]=r,this}setXYZ(e,a,r,u){return e*=this.itemSize,this.normalized&&(a=Yn(a,this.array),r=Yn(r,this.array),u=Yn(u,this.array)),this.array[e+0]=a,this.array[e+1]=r,this.array[e+2]=u,this}setXYZW(e,a,r,u,f){return e*=this.itemSize,this.normalized&&(a=Yn(a,this.array),r=Yn(r,this.array),u=Yn(u,this.array),f=Yn(f,this.array)),this.array[e+0]=a,this.array[e+1]=r,this.array[e+2]=u,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==r0&&(e.usage=this.usage),e}}class yS extends Ui{constructor(e,a,r){super(new Uint16Array(e),a,r)}}class xS extends Ui{constructor(e,a,r){super(new Uint32Array(e),a,r)}}class sn extends Ui{constructor(e,a,r){super(new Float32Array(e),a,r)}}let PE=0;const vi=new tn,xd=new Hn,Gr=new K,ri=new hl,$o=new hl,Mn=new K;class Zn extends $r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:PE++}),this.uuid=cl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mS(e)?xS:yS)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,a){return this.attributes[e]=a,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,a,r=0){this.groups.push({start:e,count:a,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,a){this.drawRange.start=e,this.drawRange.count=a}applyMatrix4(e){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(e),a.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new de().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(e),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,a,r){return vi.makeTranslation(e,a,r),this.applyMatrix4(vi),this}scale(e,a,r){return vi.makeScale(e,a,r),this.applyMatrix4(vi),this}lookAt(e){return xd.lookAt(e),xd.updateMatrix(),this.applyMatrix4(xd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){const a=this.getAttribute("position");if(a===void 0){const r=[];for(let u=0,f=e.length;u<f;u++){const h=e[u];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new sn(r,3))}else{const r=Math.min(e.length,a.count);for(let u=0;u<r;u++){const f=e[u];a.setXYZ(u,f.x,f.y,f.z||0)}e.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hl);const e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),a)for(let r=0,u=a.length;r<u;r++){const f=a[r];ri.setFromBufferAttribute(f),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vc);const e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){const r=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),a)for(let f=0,h=a.length;f<h;f++){const d=a[f];$o.setFromBufferAttribute(d),this.morphTargetsRelative?(Mn.addVectors(ri.min,$o.min),ri.expandByPoint(Mn),Mn.addVectors(ri.max,$o.max),ri.expandByPoint(Mn)):(ri.expandByPoint($o.min),ri.expandByPoint($o.max))}ri.getCenter(r);let u=0;for(let f=0,h=e.count;f<h;f++)Mn.fromBufferAttribute(e,f),u=Math.max(u,r.distanceToSquared(Mn));if(a)for(let f=0,h=a.length;f<h;f++){const d=a[f],_=this.morphTargetsRelative;for(let m=0,S=d.count;m<S;m++)Mn.fromBufferAttribute(d,m),_&&(Gr.fromBufferAttribute(e,m),Mn.add(Gr)),u=Math.max(u,r.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,a=this.attributes;if(e===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=a.position,u=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ui(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],_=[];for(let F=0;F<r.count;F++)d[F]=new K,_[F]=new K;const m=new K,S=new K,p=new K,y=new Ee,M=new Ee,b=new Ee,w=new K,x=new K;function v(F,D,R){m.fromBufferAttribute(r,F),S.fromBufferAttribute(r,D),p.fromBufferAttribute(r,R),y.fromBufferAttribute(f,F),M.fromBufferAttribute(f,D),b.fromBufferAttribute(f,R),S.sub(m),p.sub(m),M.sub(y),b.sub(y);const G=1/(M.x*b.y-b.x*M.y);isFinite(G)&&(w.copy(S).multiplyScalar(b.y).addScaledVector(p,-M.y).multiplyScalar(G),x.copy(p).multiplyScalar(M.x).addScaledVector(S,-b.x).multiplyScalar(G),d[F].add(w),d[D].add(w),d[R].add(w),_[F].add(x),_[D].add(x),_[R].add(x))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let F=0,D=U.length;F<D;++F){const R=U[F],G=R.start,W=R.count;for(let lt=G,ht=G+W;lt<ht;lt+=3)v(e.getX(lt+0),e.getX(lt+1),e.getX(lt+2))}const N=new K,A=new K,I=new K,P=new K;function L(F){I.fromBufferAttribute(u,F),P.copy(I);const D=d[F];N.copy(D),N.sub(I.multiplyScalar(I.dot(D))).normalize(),A.crossVectors(P,D);const G=A.dot(_[F])<0?-1:1;h.setXYZW(F,N.x,N.y,N.z,G)}for(let F=0,D=U.length;F<D;++F){const R=U[F],G=R.start,W=R.count;for(let lt=G,ht=G+W;lt<ht;lt+=3)L(e.getX(lt+0)),L(e.getX(lt+1)),L(e.getX(lt+2))}}computeVertexNormals(){const e=this.index,a=this.getAttribute("position");if(a!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ui(new Float32Array(a.count*3),3),this.setAttribute("normal",r);else for(let y=0,M=r.count;y<M;y++)r.setXYZ(y,0,0,0);const u=new K,f=new K,h=new K,d=new K,_=new K,m=new K,S=new K,p=new K;if(e)for(let y=0,M=e.count;y<M;y+=3){const b=e.getX(y+0),w=e.getX(y+1),x=e.getX(y+2);u.fromBufferAttribute(a,b),f.fromBufferAttribute(a,w),h.fromBufferAttribute(a,x),S.subVectors(h,f),p.subVectors(u,f),S.cross(p),d.fromBufferAttribute(r,b),_.fromBufferAttribute(r,w),m.fromBufferAttribute(r,x),d.add(S),_.add(S),m.add(S),r.setXYZ(b,d.x,d.y,d.z),r.setXYZ(w,_.x,_.y,_.z),r.setXYZ(x,m.x,m.y,m.z)}else for(let y=0,M=a.count;y<M;y+=3)u.fromBufferAttribute(a,y+0),f.fromBufferAttribute(a,y+1),h.fromBufferAttribute(a,y+2),S.subVectors(h,f),p.subVectors(u,f),S.cross(p),r.setXYZ(y+0,S.x,S.y,S.z),r.setXYZ(y+1,S.x,S.y,S.z),r.setXYZ(y+2,S.x,S.y,S.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let a=0,r=e.count;a<r;a++)Mn.fromBufferAttribute(e,a),Mn.normalize(),e.setXYZ(a,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(d,_){const m=d.array,S=d.itemSize,p=d.normalized,y=new m.constructor(_.length*S);let M=0,b=0;for(let w=0,x=_.length;w<x;w++){d.isInterleavedBufferAttribute?M=_[w]*d.data.stride+d.offset:M=_[w]*S;for(let v=0;v<S;v++)y[b++]=m[M++]}return new Ui(y,S,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new Zn,r=this.index.array,u=this.attributes;for(const d in u){const _=u[d],m=e(_,r);a.setAttribute(d,m)}const f=this.morphAttributes;for(const d in f){const _=[],m=f[d];for(let S=0,p=m.length;S<p;S++){const y=m[S],M=e(y,r);_.push(M)}a.morphAttributes[d]=_}a.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,_=h.length;d<_;d++){const m=h[d];a.addGroup(m.start,m.count,m.materialIndex)}return a}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const _=this.parameters;for(const m in _)_[m]!==void 0&&(e[m]=_[m]);return e}e.data={attributes:{}};const a=this.index;a!==null&&(e.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const r=this.attributes;for(const _ in r){const m=r[_];e.data.attributes[_]=m.toJSON(e.data)}const u={};let f=!1;for(const _ in this.morphAttributes){const m=this.morphAttributes[_],S=[];for(let p=0,y=m.length;p<y;p++){const M=m[p];S.push(M.toJSON(e.data))}S.length>0&&(u[_]=S,f=!0)}f&&(e.data.morphAttributes=u,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const u=e.attributes;for(const m in u){const S=u[m];this.setAttribute(m,S.clone(a))}const f=e.morphAttributes;for(const m in f){const S=[],p=f[m];for(let y=0,M=p.length;y<M;y++)S.push(p[y].clone(a));this.morphAttributes[m]=S}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let m=0,S=h.length;m<S;m++){const p=h[m];this.addGroup(p.start,p.count,p.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const _=e.boundingSphere;return _!==null&&(this.boundingSphere=_.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const y0=new tn,Us=new _S,ju=new vc,x0=new K,Zu=new K,Ku=new K,Qu=new K,Md=new K,Ju=new K,M0=new K,$u=new K;class gn extends Hn{constructor(e=new Zn,a=new il){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,r=Object.keys(a);if(r.length>0){const u=a[r[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,a){const r=this.geometry,u=r.attributes.position,f=r.morphAttributes.position,h=r.morphTargetsRelative;a.fromBufferAttribute(u,e);const d=this.morphTargetInfluences;if(f&&d){Ju.set(0,0,0);for(let _=0,m=f.length;_<m;_++){const S=d[_],p=f[_];S!==0&&(Md.fromBufferAttribute(p,e),h?Ju.addScaledVector(Md,S):Ju.addScaledVector(Md.sub(a),S))}a.add(Ju)}return a}raycast(e,a){const r=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ju.copy(r.boundingSphere),ju.applyMatrix4(f),Us.copy(e.ray).recast(e.near),!(ju.containsPoint(Us.origin)===!1&&(Us.intersectSphere(ju,x0)===null||Us.origin.distanceToSquared(x0)>(e.far-e.near)**2))&&(y0.copy(f).invert(),Us.copy(e.ray).applyMatrix4(y0),!(r.boundingBox!==null&&Us.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,a,Us)))}_computeIntersections(e,a,r){let u;const f=this.geometry,h=this.material,d=f.index,_=f.attributes.position,m=f.attributes.uv,S=f.attributes.uv1,p=f.attributes.normal,y=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,w=y.length;b<w;b++){const x=y[b],v=h[x.materialIndex],U=Math.max(x.start,M.start),N=Math.min(d.count,Math.min(x.start+x.count,M.start+M.count));for(let A=U,I=N;A<I;A+=3){const P=d.getX(A),L=d.getX(A+1),F=d.getX(A+2);u=tc(this,v,e,r,m,S,p,P,L,F),u&&(u.faceIndex=Math.floor(A/3),u.face.materialIndex=x.materialIndex,a.push(u))}}else{const b=Math.max(0,M.start),w=Math.min(d.count,M.start+M.count);for(let x=b,v=w;x<v;x+=3){const U=d.getX(x),N=d.getX(x+1),A=d.getX(x+2);u=tc(this,h,e,r,m,S,p,U,N,A),u&&(u.faceIndex=Math.floor(x/3),a.push(u))}}else if(_!==void 0)if(Array.isArray(h))for(let b=0,w=y.length;b<w;b++){const x=y[b],v=h[x.materialIndex],U=Math.max(x.start,M.start),N=Math.min(_.count,Math.min(x.start+x.count,M.start+M.count));for(let A=U,I=N;A<I;A+=3){const P=A,L=A+1,F=A+2;u=tc(this,v,e,r,m,S,p,P,L,F),u&&(u.faceIndex=Math.floor(A/3),u.face.materialIndex=x.materialIndex,a.push(u))}}else{const b=Math.max(0,M.start),w=Math.min(_.count,M.start+M.count);for(let x=b,v=w;x<v;x+=3){const U=x,N=x+1,A=x+2;u=tc(this,h,e,r,m,S,p,U,N,A),u&&(u.faceIndex=Math.floor(x/3),a.push(u))}}}}function zE(o,e,a,r,u,f,h,d){let _;if(e.side===Wn?_=r.intersectTriangle(h,f,u,!0,d):_=r.intersectTriangle(u,f,h,e.side===as,d),_===null)return null;$u.copy(d),$u.applyMatrix4(o.matrixWorld);const m=a.ray.origin.distanceTo($u);return m<a.near||m>a.far?null:{distance:m,point:$u.clone(),object:o}}function tc(o,e,a,r,u,f,h,d,_,m){o.getVertexPosition(d,Zu),o.getVertexPosition(_,Ku),o.getVertexPosition(m,Qu);const S=zE(o,e,a,r,Zu,Ku,Qu,M0);if(S){const p=new K;wi.getBarycoord(M0,Zu,Ku,Qu,p),u&&(S.uv=wi.getInterpolatedAttribute(u,d,_,m,p,new Ee)),f&&(S.uv1=wi.getInterpolatedAttribute(f,d,_,m,p,new Ee)),h&&(S.normal=wi.getInterpolatedAttribute(h,d,_,m,p,new K),S.normal.dot(r.direction)>0&&S.normal.multiplyScalar(-1));const y={a:d,b:_,c:m,normal:new K,materialIndex:0};wi.getNormal(Zu,Ku,Qu,y.normal),S.face=y,S.barycoord=p}return S}class dl extends Zn{constructor(e=1,a=1,r=1,u=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:a,depth:r,widthSegments:u,heightSegments:f,depthSegments:h};const d=this;u=Math.floor(u),f=Math.floor(f),h=Math.floor(h);const _=[],m=[],S=[],p=[];let y=0,M=0;b("z","y","x",-1,-1,r,a,e,h,f,0),b("z","y","x",1,-1,r,a,-e,h,f,1),b("x","z","y",1,1,e,r,a,u,h,2),b("x","z","y",1,-1,e,r,-a,u,h,3),b("x","y","z",1,-1,e,a,r,u,f,4),b("x","y","z",-1,-1,e,a,-r,u,f,5),this.setIndex(_),this.setAttribute("position",new sn(m,3)),this.setAttribute("normal",new sn(S,3)),this.setAttribute("uv",new sn(p,2));function b(w,x,v,U,N,A,I,P,L,F,D){const R=A/L,G=I/F,W=A/2,lt=I/2,ht=P/2,ut=L+1,k=F+1;let rt=0,Q=0;const vt=new K;for(let q=0;q<k;q++){const St=q*G-lt;for(let Ot=0;Ot<ut;Ot++){const Ft=Ot*R-W;vt[w]=Ft*U,vt[x]=St*N,vt[v]=ht,m.push(vt.x,vt.y,vt.z),vt[w]=0,vt[x]=0,vt[v]=P>0?1:-1,S.push(vt.x,vt.y,vt.z),p.push(Ot/L),p.push(1-q/F),rt+=1}}for(let q=0;q<F;q++)for(let St=0;St<L;St++){const Ot=y+St+ut*q,Ft=y+St+ut*(q+1),B=y+(St+1)+ut*(q+1),ot=y+(St+1)+ut*q;_.push(Ot,Ft,ot),_.push(Ft,B,ot),Q+=6}d.addGroup(M,Q,D),M+=Q,y+=rt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Jr(o){const e={};for(const a in o){e[a]={};for(const r in o[a]){const u=o[a][r];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[a][r]=null):e[a][r]=u.clone():Array.isArray(u)?e[a][r]=u.slice():e[a][r]=u}}return e}function Fn(o){const e={};for(let a=0;a<o.length;a++){const r=Jr(o[a]);for(const u in r)e[u]=r[u]}return e}function IE(o){const e=[];for(let a=0;a<o.length;a++)e.push(o[a].clone());return e}function MS(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:we.workingColorSpace}const BE={clone:Jr,merge:Fn};var FE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,HE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ss extends to{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=FE,this.fragmentShader=HE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Jr(e.uniforms),this.uniformsGroups=IE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const a=super.toJSON(e);a.glslVersion=this.glslVersion,a.uniforms={};for(const u in this.uniforms){const h=this.uniforms[u].value;h&&h.isTexture?a.uniforms[u]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?a.uniforms[u]={type:"c",value:h.getHex()}:h&&h.isVector2?a.uniforms[u]={type:"v2",value:h.toArray()}:h&&h.isVector3?a.uniforms[u]={type:"v3",value:h.toArray()}:h&&h.isVector4?a.uniforms[u]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?a.uniforms[u]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?a.uniforms[u]={type:"m4",value:h.toArray()}:a.uniforms[u]={value:h}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const r={};for(const u in this.extensions)this.extensions[u]===!0&&(r[u]=!0);return Object.keys(r).length>0&&(a.extensions=r),a}}class ES extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,a){return super.copy(e,a),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,a){super.updateWorldMatrix(e,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ts=new K,E0=new Ee,T0=new Ee;class oi extends ES{constructor(e=50,a=1,r=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=u,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const a=.5*this.getFilmHeight()/e;this.fov=Mp*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ed*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mp*2*Math.atan(Math.tan(ed*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,a,r){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(ts.x,ts.y).multiplyScalar(-e/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ts.x,ts.y).multiplyScalar(-e/ts.z)}getViewSize(e,a){return this.getViewBounds(e,E0,T0),a.subVectors(T0,E0)}setViewOffset(e,a,r,u,f,h){this.aspect=e/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let a=e*Math.tan(ed*.5*this.fov)/this.zoom,r=2*a,u=this.aspect*r,f=-.5*u;const h=this.view;if(this.view!==null&&this.view.enabled){const _=h.fullWidth,m=h.fullHeight;f+=h.offsetX*u/_,a-=h.offsetY*r/m,u*=h.width/_,r*=h.height/m}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,a,a-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const a=super.toJSON(e);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const Vr=-90,Xr=1;class GE extends Hn{constructor(e,a,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new oi(Vr,Xr,e,a);u.layers=this.layers,this.add(u);const f=new oi(Vr,Xr,e,a);f.layers=this.layers,this.add(f);const h=new oi(Vr,Xr,e,a);h.layers=this.layers,this.add(h);const d=new oi(Vr,Xr,e,a);d.layers=this.layers,this.add(d);const _=new oi(Vr,Xr,e,a);_.layers=this.layers,this.add(_);const m=new oi(Vr,Xr,e,a);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,a=this.children.concat(),[r,u,f,h,d,_]=a;for(const m of a)this.remove(m);if(e===Wi)r.up.set(0,1,0),r.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),_.up.set(0,1,0),_.lookAt(0,0,-1);else if(e===dc)r.up.set(0,-1,0),r.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),_.up.set(0,-1,0),_.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of a)this.add(m),m.updateMatrixWorld()}update(e,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:u}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,_,m,S]=this.children,p=e.getRenderTarget(),y=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,u),e.render(a,f),e.setRenderTarget(r,1,u),e.render(a,h),e.setRenderTarget(r,2,u),e.render(a,d),e.setRenderTarget(r,3,u),e.render(a,_),e.setRenderTarget(r,4,u),e.render(a,m),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,u),e.render(a,S),e.setRenderTarget(p,y,M),e.xr.enabled=b,r.texture.needsPMREMUpdate=!0}}class TS extends jn{constructor(e=[],a=Zr,r,u,f,h,d,_,m,S){super(e,a,r,u,f,h,d,_,m,S),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class VE extends ks{constructor(e=1,a={}){super(e,e,a),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},u=[r,r,r,r,r,r];this.texture=new TS(u),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new dl(5,5,5),f=new ss({name:"CubemapFromEquirect",uniforms:Jr(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Wn,blending:ns});f.uniforms.tEquirect.value=a;const h=new gn(u,f),d=a.minFilter;return a.minFilter===Gs&&(a.minFilter=Yi),new GE(1,10,this).update(e,h),a.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,a=!0,r=!0,u=!0){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(a,r,u);e.setRenderTarget(f)}}class Vs extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const XE={type:"move"};class Ed{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const a=this._hand;if(a)for(const r of e.hand.values())this._getHandJoint(a,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,a,r){let u=null,f=null,h=null;const d=this._targetRay,_=this._grip,m=this._hand;if(e&&a.session.visibilityState!=="visible-blurred"){if(m&&e.hand){h=!0;for(const w of e.hand.values()){const x=a.getJointPose(w,r),v=this._getHandJoint(m,w);x!==null&&(v.matrix.fromArray(x.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=x.radius),v.visible=x!==null}const S=m.joints["index-finger-tip"],p=m.joints["thumb-tip"],y=S.position.distanceTo(p.position),M=.02,b=.005;m.inputState.pinching&&y>M+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&y<=M-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else _!==null&&e.gripSpace&&(f=a.getPose(e.gripSpace,r),f!==null&&(_.matrix.fromArray(f.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,f.linearVelocity?(_.hasLinearVelocity=!0,_.linearVelocity.copy(f.linearVelocity)):_.hasLinearVelocity=!1,f.angularVelocity?(_.hasAngularVelocity=!0,_.angularVelocity.copy(f.angularVelocity)):_.hasAngularVelocity=!1));d!==null&&(u=a.getPose(e.targetRaySpace,r),u===null&&f!==null&&(u=f),u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,u.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(u.linearVelocity)):d.hasLinearVelocity=!1,u.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(u.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(XE)))}return d!==null&&(d.visible=u!==null),_!==null&&(_.visible=f!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(e,a){if(e.joints[a.jointName]===void 0){const r=new Vs;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[a.jointName]=r,e.add(r)}return e.joints[a.jointName]}}class kE extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,a){return super.copy(e,a),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const a=super.toJSON(e);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}const Td=new K,qE=new K,YE=new de;class zs{constructor(e=new K(1,0,0),a=0){this.isPlane=!0,this.normal=e,this.constant=a}set(e,a){return this.normal.copy(e),this.constant=a,this}setComponents(e,a,r,u){return this.normal.set(e,a,r),this.constant=u,this}setFromNormalAndCoplanarPoint(e,a){return this.normal.copy(e),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(e,a,r){const u=Td.subVectors(r,a).cross(qE.subVectors(e,a)).normalize();return this.setFromNormalAndCoplanarPoint(u,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,a){return a.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,a){const r=e.delta(Td),u=this.normal.dot(r);if(u===0)return this.distanceToPoint(e.start)===0?a.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:a.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const a=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return a<0&&r>0||r<0&&a>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,a){const r=a||YE.getNormalMatrix(e),u=this.coplanarPoint(Td).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-u.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ls=new vc,WE=new Ee(.5,.5),ec=new K;class Op{constructor(e=new zs,a=new zs,r=new zs,u=new zs,f=new zs,h=new zs){this.planes=[e,a,r,u,f,h]}set(e,a,r,u,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(a),d[2].copy(r),d[3].copy(u),d[4].copy(f),d[5].copy(h),this}copy(e){const a=this.planes;for(let r=0;r<6;r++)a[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,a=Wi,r=!1){const u=this.planes,f=e.elements,h=f[0],d=f[1],_=f[2],m=f[3],S=f[4],p=f[5],y=f[6],M=f[7],b=f[8],w=f[9],x=f[10],v=f[11],U=f[12],N=f[13],A=f[14],I=f[15];if(u[0].setComponents(m-h,M-S,v-b,I-U).normalize(),u[1].setComponents(m+h,M+S,v+b,I+U).normalize(),u[2].setComponents(m+d,M+p,v+w,I+N).normalize(),u[3].setComponents(m-d,M-p,v-w,I-N).normalize(),r)u[4].setComponents(_,y,x,A).normalize(),u[5].setComponents(m-_,M-y,v-x,I-A).normalize();else if(u[4].setComponents(m-_,M-y,v-x,I-A).normalize(),a===Wi)u[5].setComponents(m+_,M+y,v+x,I+A).normalize();else if(a===dc)u[5].setComponents(_,y,x,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const a=e.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Ls.copy(a.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);const a=WE.distanceTo(e.center);return Ls.radius=.7071067811865476+a,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){const a=this.planes,r=e.center,u=-e.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(r)<u)return!1;return!0}intersectsBox(e){const a=this.planes;for(let r=0;r<6;r++){const u=a[r];if(ec.x=u.normal.x>0?e.max.x:e.min.x,ec.y=u.normal.y>0?e.max.y:e.min.y,ec.z=u.normal.z>0?e.max.z:e.min.z,u.distanceToPoint(ec)<0)return!1}return!0}containsPoint(e){const a=this.planes;for(let r=0;r<6;r++)if(a[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class bS extends to{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const b0=new tn,Ep=new _S,nc=new vc,ic=new K;class jE extends Hn{constructor(e=new Zn,a=new bS){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,a){const r=this.geometry,u=this.matrixWorld,f=e.params.Points.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),nc.copy(r.boundingSphere),nc.applyMatrix4(u),nc.radius+=f,e.ray.intersectsSphere(nc)===!1)return;b0.copy(u).invert(),Ep.copy(e.ray).applyMatrix4(b0);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),_=d*d,m=r.index,p=r.attributes.position;if(m!==null){const y=Math.max(0,h.start),M=Math.min(m.count,h.start+h.count);for(let b=y,w=M;b<w;b++){const x=m.getX(b);ic.fromBufferAttribute(p,x),A0(ic,x,_,u,e,a,this)}}else{const y=Math.max(0,h.start),M=Math.min(p.count,h.start+h.count);for(let b=y,w=M;b<w;b++)ic.fromBufferAttribute(p,b),A0(ic,b,_,u,e,a,this)}}updateMorphTargets(){const a=this.geometry.morphAttributes,r=Object.keys(a);if(r.length>0){const u=a[r[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function A0(o,e,a,r,u,f,h){const d=Ep.distanceSqToPoint(o);if(d<a){const _=new K;Ep.closestPointToPoint(o,_),_.applyMatrix4(r);const m=u.ray.origin.distanceTo(_);if(m<u.near||m>u.far)return;f.push({distance:m,distanceToRay:Math.sqrt(d),point:_,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class AS extends jn{constructor(e,a,r=Xs,u,f,h,d=Ni,_=Ni,m,S=rl,p=1){if(S!==rl&&S!==ol)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const y={width:e,height:a,depth:p};super(y,u,f,h,d,_,S,r,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const a=super.toJSON(e);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class RS extends jn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class mc extends Zn{constructor(e=1,a=1,r=1,u=32,f=1,h=!1,d=0,_=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:a,height:r,radialSegments:u,heightSegments:f,openEnded:h,thetaStart:d,thetaLength:_};const m=this;u=Math.floor(u),f=Math.floor(f);const S=[],p=[],y=[],M=[];let b=0;const w=[],x=r/2;let v=0;U(),h===!1&&(e>0&&N(!0),a>0&&N(!1)),this.setIndex(S),this.setAttribute("position",new sn(p,3)),this.setAttribute("normal",new sn(y,3)),this.setAttribute("uv",new sn(M,2));function U(){const A=new K,I=new K;let P=0;const L=(a-e)/r;for(let F=0;F<=f;F++){const D=[],R=F/f,G=R*(a-e)+e;for(let W=0;W<=u;W++){const lt=W/u,ht=lt*_+d,ut=Math.sin(ht),k=Math.cos(ht);I.x=G*ut,I.y=-R*r+x,I.z=G*k,p.push(I.x,I.y,I.z),A.set(ut,L,k).normalize(),y.push(A.x,A.y,A.z),M.push(lt,1-R),D.push(b++)}w.push(D)}for(let F=0;F<u;F++)for(let D=0;D<f;D++){const R=w[D][F],G=w[D+1][F],W=w[D+1][F+1],lt=w[D][F+1];(e>0||D!==0)&&(S.push(R,G,lt),P+=3),(a>0||D!==f-1)&&(S.push(G,W,lt),P+=3)}m.addGroup(v,P,0),v+=P}function N(A){const I=b,P=new Ee,L=new K;let F=0;const D=A===!0?e:a,R=A===!0?1:-1;for(let W=1;W<=u;W++)p.push(0,x*R,0),y.push(0,R,0),M.push(.5,.5),b++;const G=b;for(let W=0;W<=u;W++){const ht=W/u*_+d,ut=Math.cos(ht),k=Math.sin(ht);L.x=D*k,L.y=x*R,L.z=D*ut,p.push(L.x,L.y,L.z),y.push(0,R,0),P.x=ut*.5+.5,P.y=k*.5*R+.5,M.push(P.x,P.y),b++}for(let W=0;W<u;W++){const lt=I+W,ht=G+W;A===!0?S.push(ht,ht+1,lt):S.push(ht+1,ht,lt),F+=3}m.addGroup(v,F,A===!0?1:2),v+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Pp extends Zn{constructor(e=[],a=[],r=1,u=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:a,radius:r,detail:u};const f=[],h=[];d(u),m(r),S(),this.setAttribute("position",new sn(f,3)),this.setAttribute("normal",new sn(f.slice(),3)),this.setAttribute("uv",new sn(h,2)),u===0?this.computeVertexNormals():this.normalizeNormals();function d(U){const N=new K,A=new K,I=new K;for(let P=0;P<a.length;P+=3)M(a[P+0],N),M(a[P+1],A),M(a[P+2],I),_(N,A,I,U)}function _(U,N,A,I){const P=I+1,L=[];for(let F=0;F<=P;F++){L[F]=[];const D=U.clone().lerp(A,F/P),R=N.clone().lerp(A,F/P),G=P-F;for(let W=0;W<=G;W++)W===0&&F===P?L[F][W]=D:L[F][W]=D.clone().lerp(R,W/G)}for(let F=0;F<P;F++)for(let D=0;D<2*(P-F)-1;D++){const R=Math.floor(D/2);D%2===0?(y(L[F][R+1]),y(L[F+1][R]),y(L[F][R])):(y(L[F][R+1]),y(L[F+1][R+1]),y(L[F+1][R]))}}function m(U){const N=new K;for(let A=0;A<f.length;A+=3)N.x=f[A+0],N.y=f[A+1],N.z=f[A+2],N.normalize().multiplyScalar(U),f[A+0]=N.x,f[A+1]=N.y,f[A+2]=N.z}function S(){const U=new K;for(let N=0;N<f.length;N+=3){U.x=f[N+0],U.y=f[N+1],U.z=f[N+2];const A=x(U)/2/Math.PI+.5,I=v(U)/Math.PI+.5;h.push(A,1-I)}b(),p()}function p(){for(let U=0;U<h.length;U+=6){const N=h[U+0],A=h[U+2],I=h[U+4],P=Math.max(N,A,I),L=Math.min(N,A,I);P>.9&&L<.1&&(N<.2&&(h[U+0]+=1),A<.2&&(h[U+2]+=1),I<.2&&(h[U+4]+=1))}}function y(U){f.push(U.x,U.y,U.z)}function M(U,N){const A=U*3;N.x=e[A+0],N.y=e[A+1],N.z=e[A+2]}function b(){const U=new K,N=new K,A=new K,I=new K,P=new Ee,L=new Ee,F=new Ee;for(let D=0,R=0;D<f.length;D+=9,R+=6){U.set(f[D+0],f[D+1],f[D+2]),N.set(f[D+3],f[D+4],f[D+5]),A.set(f[D+6],f[D+7],f[D+8]),P.set(h[R+0],h[R+1]),L.set(h[R+2],h[R+3]),F.set(h[R+4],h[R+5]),I.copy(U).add(N).add(A).divideScalar(3);const G=x(I);w(P,R+0,U,G),w(L,R+2,N,G),w(F,R+4,A,G)}}function w(U,N,A,I){I<0&&U.x===1&&(h[N]=U.x-1),A.x===0&&A.z===0&&(h[N]=I/2/Math.PI+.5)}function x(U){return Math.atan2(U.z,-U.x)}function v(U){return Math.atan2(-U.y,Math.sqrt(U.x*U.x+U.z*U.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pp(e.vertices,e.indices,e.radius,e.details)}}class zp extends Pp{constructor(e=1,a=0){const r=(1+Math.sqrt(5))/2,u=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],f=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(u,f,e,a),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:a}}static fromJSON(e){return new zp(e.radius,e.detail)}}class Sc extends Zn{constructor(e=1,a=1,r=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:a,widthSegments:r,heightSegments:u};const f=e/2,h=a/2,d=Math.floor(r),_=Math.floor(u),m=d+1,S=_+1,p=e/d,y=a/_,M=[],b=[],w=[],x=[];for(let v=0;v<S;v++){const U=v*y-h;for(let N=0;N<m;N++){const A=N*p-f;b.push(A,-U,0),w.push(0,0,1),x.push(N/d),x.push(1-v/_)}}for(let v=0;v<_;v++)for(let U=0;U<d;U++){const N=U+m*v,A=U+m*(v+1),I=U+1+m*(v+1),P=U+1+m*v;M.push(N,A,P),M.push(A,I,P)}this.setIndex(M),this.setAttribute("position",new sn(b,3)),this.setAttribute("normal",new sn(w,3)),this.setAttribute("uv",new sn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sc(e.width,e.height,e.widthSegments,e.heightSegments)}}class gc extends Zn{constructor(e=1,a=32,r=16,u=0,f=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:a,heightSegments:r,phiStart:u,phiLength:f,thetaStart:h,thetaLength:d},a=Math.max(3,Math.floor(a)),r=Math.max(2,Math.floor(r));const _=Math.min(h+d,Math.PI);let m=0;const S=[],p=new K,y=new K,M=[],b=[],w=[],x=[];for(let v=0;v<=r;v++){const U=[],N=v/r;let A=0;v===0&&h===0?A=.5/a:v===r&&_===Math.PI&&(A=-.5/a);for(let I=0;I<=a;I++){const P=I/a;p.x=-e*Math.cos(u+P*f)*Math.sin(h+N*d),p.y=e*Math.cos(h+N*d),p.z=e*Math.sin(u+P*f)*Math.sin(h+N*d),b.push(p.x,p.y,p.z),y.copy(p).normalize(),w.push(y.x,y.y,y.z),x.push(P+A,1-N),U.push(m++)}S.push(U)}for(let v=0;v<r;v++)for(let U=0;U<a;U++){const N=S[v][U+1],A=S[v][U],I=S[v+1][U],P=S[v+1][U+1];(v!==0||h>0)&&M.push(N,A,P),(v!==r-1||_<Math.PI)&&M.push(A,I,P)}this.setIndex(M),this.setAttribute("position",new sn(b,3)),this.setAttribute("normal",new sn(w,3)),this.setAttribute("uv",new sn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ip extends Zn{constructor(e=1,a=.4,r=12,u=48,f=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:a,radialSegments:r,tubularSegments:u,arc:f},r=Math.floor(r),u=Math.floor(u);const h=[],d=[],_=[],m=[],S=new K,p=new K,y=new K;for(let M=0;M<=r;M++)for(let b=0;b<=u;b++){const w=b/u*f,x=M/r*Math.PI*2;p.x=(e+a*Math.cos(x))*Math.cos(w),p.y=(e+a*Math.cos(x))*Math.sin(w),p.z=a*Math.sin(x),d.push(p.x,p.y,p.z),S.x=e*Math.cos(w),S.y=e*Math.sin(w),y.subVectors(p,S).normalize(),_.push(y.x,y.y,y.z),m.push(b/u),m.push(M/r)}for(let M=1;M<=r;M++)for(let b=1;b<=u;b++){const w=(u+1)*M+b-1,x=(u+1)*(M-1)+b-1,v=(u+1)*(M-1)+b,U=(u+1)*M+b;h.push(w,x,U),h.push(x,v,U)}this.setIndex(h),this.setAttribute("position",new sn(d,3)),this.setAttribute("normal",new sn(_,3)),this.setAttribute("uv",new sn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ip(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Bp extends Zn{constructor(e=1,a=.4,r=64,u=8,f=2,h=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:a,tubularSegments:r,radialSegments:u,p:f,q:h},r=Math.floor(r),u=Math.floor(u);const d=[],_=[],m=[],S=[],p=new K,y=new K,M=new K,b=new K,w=new K,x=new K,v=new K;for(let N=0;N<=r;++N){const A=N/r*f*Math.PI*2;U(A,f,h,e,M),U(A+.01,f,h,e,b),x.subVectors(b,M),v.addVectors(b,M),w.crossVectors(x,v),v.crossVectors(w,x),w.normalize(),v.normalize();for(let I=0;I<=u;++I){const P=I/u*Math.PI*2,L=-a*Math.cos(P),F=a*Math.sin(P);p.x=M.x+(L*v.x+F*w.x),p.y=M.y+(L*v.y+F*w.y),p.z=M.z+(L*v.z+F*w.z),_.push(p.x,p.y,p.z),y.subVectors(p,M).normalize(),m.push(y.x,y.y,y.z),S.push(N/r),S.push(I/u)}}for(let N=1;N<=r;N++)for(let A=1;A<=u;A++){const I=(u+1)*(N-1)+(A-1),P=(u+1)*N+(A-1),L=(u+1)*N+A,F=(u+1)*(N-1)+A;d.push(I,P,F),d.push(P,L,F)}this.setIndex(d),this.setAttribute("position",new sn(_,3)),this.setAttribute("normal",new sn(m,3)),this.setAttribute("uv",new sn(S,2));function U(N,A,I,P,L){const F=Math.cos(N),D=Math.sin(N),R=I/A*N,G=Math.cos(R);L.x=P*(2+G)*.5*F,L.y=P*(2+G)*D*.5,L.z=P*Math.sin(R)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bp(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}class ZE extends to{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dS,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class KE extends to{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=oE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class QE extends to{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class CS extends Hn{constructor(e,a=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=a}dispose(){}copy(e,a){return super.copy(e,a),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const a=super.toJSON(e);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,this.groundColor!==void 0&&(a.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(a.object.distance=this.distance),this.angle!==void 0&&(a.object.angle=this.angle),this.decay!==void 0&&(a.object.decay=this.decay),this.penumbra!==void 0&&(a.object.penumbra=this.penumbra),this.shadow!==void 0&&(a.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(a.object.target=this.target.uuid),a}}const bd=new tn,R0=new K,C0=new K;class JE{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=ji,this.map=null,this.mapPass=null,this.matrix=new tn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Op,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const a=this.camera,r=this.matrix;R0.setFromMatrixPosition(e.matrixWorld),a.position.copy(R0),C0.setFromMatrixPosition(e.target.matrixWorld),a.lookAt(C0),a.updateMatrixWorld(),bd.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bd,a.coordinateSystem,a.reversedDepth),a.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(bd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const w0=new tn,tl=new K,Ad=new K;class $E extends JE{constructor(){super(new oi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ee(4,2),this._viewportCount=6,this._viewports=[new Xe(2,1,1,1),new Xe(0,1,1,1),new Xe(3,1,1,1),new Xe(1,1,1,1),new Xe(3,0,1,1),new Xe(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(e,a=0){const r=this.camera,u=this.matrix,f=e.distance||r.far;f!==r.far&&(r.far=f,r.updateProjectionMatrix()),tl.setFromMatrixPosition(e.matrixWorld),r.position.copy(tl),Ad.copy(r.position),Ad.add(this._cubeDirections[a]),r.up.copy(this._cubeUps[a]),r.lookAt(Ad),r.updateMatrixWorld(),u.makeTranslation(-tl.x,-tl.y,-tl.z),w0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(w0,r.coordinateSystem,r.reversedDepth)}}class Rd extends CS{constructor(e,a,r=0,u=2){super(e,a),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=u,this.shadow=new $E}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,a){return super.copy(e,a),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class tT extends ES{constructor(e=-1,a=1,r=1,u=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=a,this.top=r,this.bottom=u,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,a,r,u,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=r-e,h=r+e,d=u+a,_=u-a;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,S=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,h=f+m*this.view.width,d-=S*this.view.offsetY,_=d-S*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,_,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const a=super.toJSON(e);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class eT extends CS{constructor(e,a){super(e,a),this.isAmbientLight=!0,this.type="AmbientLight"}}class nT extends oi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class iT{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const a=performance.now();e=(a-this.oldTime)/1e3,this.oldTime=a,this.elapsedTime+=e}return e}}function D0(o,e,a,r){const u=aT(r);switch(a){case uS:return o*e;case fS:return o*e/u.components*u.byteLength;case Dp:return o*e/u.components*u.byteLength;case hS:return o*e*2/u.components*u.byteLength;case Np:return o*e*2/u.components*u.byteLength;case cS:return o*e*3/u.components*u.byteLength;case Di:return o*e*4/u.components*u.byteLength;case Up:return o*e*4/u.components*u.byteLength;case oc:case lc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case uc:case cc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Zd:case Qd:return Math.max(o,16)*Math.max(e,8)/4;case jd:case Kd:return Math.max(o,8)*Math.max(e,8)/2;case Jd:case $d:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case tp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case ep:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case np:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case ip:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case ap:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case sp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case rp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case op:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case lp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case up:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case cp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case fp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case hp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case dp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case pp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case mp:case gp:case _p:return Math.ceil(o/4)*Math.ceil(e/4)*16;case vp:case Sp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case yp:case xp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function aT(o){switch(o){case ji:case sS:return{byteLength:1,components:1};case al:case rS:case ul:return{byteLength:2,components:1};case Cp:case wp:return{byteLength:2,components:4};case Xs:case Rp:case Sa:return{byteLength:4,components:1};case oS:case lS:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ap}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ap);function wS(){let o=null,e=!1,a=null,r=null;function u(f,h){a(f,h),r=o.requestAnimationFrame(u)}return{start:function(){e!==!0&&a!==null&&(r=o.requestAnimationFrame(u),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function sT(o){const e=new WeakMap;function a(d,_){const m=d.array,S=d.usage,p=m.byteLength,y=o.createBuffer();o.bindBuffer(_,y),o.bufferData(_,m,S),d.onUploadCallback();let M;if(m instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)M=o.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=o.SHORT;else if(m instanceof Uint32Array)M=o.UNSIGNED_INT;else if(m instanceof Int32Array)M=o.INT;else if(m instanceof Int8Array)M=o.BYTE;else if(m instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:p}}function r(d,_,m){const S=_.array,p=_.updateRanges;if(o.bindBuffer(m,d),p.length===0)o.bufferSubData(m,0,S);else{p.sort((M,b)=>M.start-b.start);let y=0;for(let M=1;M<p.length;M++){const b=p[y],w=p[M];w.start<=b.start+b.count+1?b.count=Math.max(b.count,w.start+w.count-b.start):(++y,p[y]=w)}p.length=y+1;for(let M=0,b=p.length;M<b;M++){const w=p[M];o.bufferSubData(m,w.start*S.BYTES_PER_ELEMENT,S,w.start,w.count)}_.clearUpdateRanges()}_.onUploadCallback()}function u(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const _=e.get(d);_&&(o.deleteBuffer(_.buffer),e.delete(d))}function h(d,_){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const S=e.get(d);(!S||S.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,a(d,_));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,_),m.version=d.version}}return{get:u,remove:f,update:h}}var rT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,oT=`#ifdef USE_ALPHAHASH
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
#endif`,lT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hT=`#ifdef USE_AOMAP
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
#endif`,dT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pT=`#ifdef USE_BATCHING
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
#endif`,mT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_T=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ST=`#ifdef USE_IRIDESCENCE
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
#endif`,yT=`#ifdef USE_BUMPMAP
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
#endif`,xT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,MT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ET=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,TT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,AT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,RT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,CT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wT=`#define PI 3.141592653589793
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
} // validated`,DT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,NT=`vec3 transformedNormal = objectNormal;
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
#endif`,UT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,LT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,OT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,PT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zT="gl_FragColor = linearToOutputTexel( gl_FragColor );",IT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,BT=`#ifdef USE_ENVMAP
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
#endif`,FT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,HT=`#ifdef USE_ENVMAP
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
#endif`,GT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,VT=`#ifdef USE_ENVMAP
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
#endif`,XT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,YT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,WT=`#ifdef USE_GRADIENTMAP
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
}`,jT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ZT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,KT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,QT=`uniform bool receiveShadow;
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
#endif`,JT=`#ifdef USE_ENVMAP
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
#endif`,$T=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i1=`PhysicalMaterial material;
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
#endif`,a1=`struct PhysicalMaterial {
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
}`,s1=`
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
#endif`,r1=`#if defined( RE_IndirectDiffuse )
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
#endif`,o1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m1=`#if defined( USE_POINTS_UV )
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
#endif`,g1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,y1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x1=`#ifdef USE_MORPHTARGETS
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
#endif`,M1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,C1=`#ifdef USE_NORMALMAP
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
#endif`,w1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,P1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,V1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k1=`float getShadowMask() {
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
}`,q1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y1=`#ifdef USE_SKINNING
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
#endif`,W1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j1=`#ifdef USE_SKINNING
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
#endif`,Z1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$1=`#ifdef USE_TRANSMISSION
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
#endif`,tb=`#ifdef USE_TRANSMISSION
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
#endif`,eb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ab=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rb=`uniform sampler2D t2D;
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
}`,ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ub=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fb=`#include <common>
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
}`,hb=`#if DEPTH_PACKING == 3200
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
}`,db=`#define DISTANCE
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
}`,pb=`#define DISTANCE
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
}`,mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_b=`uniform float scale;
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
}`,vb=`uniform vec3 diffuse;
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
}`,Sb=`#include <common>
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
}`,yb=`uniform vec3 diffuse;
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
}`,xb=`#define LAMBERT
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
}`,Mb=`#define LAMBERT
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
}`,Eb=`#define MATCAP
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
}`,Tb=`#define MATCAP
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
}`,bb=`#define NORMAL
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
}`,Ab=`#define NORMAL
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
}`,Rb=`#define PHONG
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
}`,Cb=`#define PHONG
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
}`,wb=`#define STANDARD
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
}`,Db=`#define STANDARD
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
}`,Nb=`#define TOON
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
}`,Ub=`#define TOON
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
}`,Lb=`uniform float size;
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
}`,Ob=`uniform vec3 diffuse;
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
}`,Pb=`#include <common>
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
}`,zb=`uniform vec3 color;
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
}`,Ib=`uniform float rotation;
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
}`,Bb=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:rT,alphahash_pars_fragment:oT,alphamap_fragment:lT,alphamap_pars_fragment:uT,alphatest_fragment:cT,alphatest_pars_fragment:fT,aomap_fragment:hT,aomap_pars_fragment:dT,batching_pars_vertex:pT,batching_vertex:mT,begin_vertex:gT,beginnormal_vertex:_T,bsdfs:vT,iridescence_fragment:ST,bumpmap_pars_fragment:yT,clipping_planes_fragment:xT,clipping_planes_pars_fragment:MT,clipping_planes_pars_vertex:ET,clipping_planes_vertex:TT,color_fragment:bT,color_pars_fragment:AT,color_pars_vertex:RT,color_vertex:CT,common:wT,cube_uv_reflection_fragment:DT,defaultnormal_vertex:NT,displacementmap_pars_vertex:UT,displacementmap_vertex:LT,emissivemap_fragment:OT,emissivemap_pars_fragment:PT,colorspace_fragment:zT,colorspace_pars_fragment:IT,envmap_fragment:BT,envmap_common_pars_fragment:FT,envmap_pars_fragment:HT,envmap_pars_vertex:GT,envmap_physical_pars_fragment:JT,envmap_vertex:VT,fog_vertex:XT,fog_pars_vertex:kT,fog_fragment:qT,fog_pars_fragment:YT,gradientmap_pars_fragment:WT,lightmap_pars_fragment:jT,lights_lambert_fragment:ZT,lights_lambert_pars_fragment:KT,lights_pars_begin:QT,lights_toon_fragment:$T,lights_toon_pars_fragment:t1,lights_phong_fragment:e1,lights_phong_pars_fragment:n1,lights_physical_fragment:i1,lights_physical_pars_fragment:a1,lights_fragment_begin:s1,lights_fragment_maps:r1,lights_fragment_end:o1,logdepthbuf_fragment:l1,logdepthbuf_pars_fragment:u1,logdepthbuf_pars_vertex:c1,logdepthbuf_vertex:f1,map_fragment:h1,map_pars_fragment:d1,map_particle_fragment:p1,map_particle_pars_fragment:m1,metalnessmap_fragment:g1,metalnessmap_pars_fragment:_1,morphinstance_vertex:v1,morphcolor_vertex:S1,morphnormal_vertex:y1,morphtarget_pars_vertex:x1,morphtarget_vertex:M1,normal_fragment_begin:E1,normal_fragment_maps:T1,normal_pars_fragment:b1,normal_pars_vertex:A1,normal_vertex:R1,normalmap_pars_fragment:C1,clearcoat_normal_fragment_begin:w1,clearcoat_normal_fragment_maps:D1,clearcoat_pars_fragment:N1,iridescence_pars_fragment:U1,opaque_fragment:L1,packing:O1,premultiplied_alpha_fragment:P1,project_vertex:z1,dithering_fragment:I1,dithering_pars_fragment:B1,roughnessmap_fragment:F1,roughnessmap_pars_fragment:H1,shadowmap_pars_fragment:G1,shadowmap_pars_vertex:V1,shadowmap_vertex:X1,shadowmask_pars_fragment:k1,skinbase_vertex:q1,skinning_pars_vertex:Y1,skinning_vertex:W1,skinnormal_vertex:j1,specularmap_fragment:Z1,specularmap_pars_fragment:K1,tonemapping_fragment:Q1,tonemapping_pars_fragment:J1,transmission_fragment:$1,transmission_pars_fragment:tb,uv_pars_fragment:eb,uv_pars_vertex:nb,uv_vertex:ib,worldpos_vertex:ab,background_vert:sb,background_frag:rb,backgroundCube_vert:ob,backgroundCube_frag:lb,cube_vert:ub,cube_frag:cb,depth_vert:fb,depth_frag:hb,distanceRGBA_vert:db,distanceRGBA_frag:pb,equirect_vert:mb,equirect_frag:gb,linedashed_vert:_b,linedashed_frag:vb,meshbasic_vert:Sb,meshbasic_frag:yb,meshlambert_vert:xb,meshlambert_frag:Mb,meshmatcap_vert:Eb,meshmatcap_frag:Tb,meshnormal_vert:bb,meshnormal_frag:Ab,meshphong_vert:Rb,meshphong_frag:Cb,meshphysical_vert:wb,meshphysical_frag:Db,meshtoon_vert:Nb,meshtoon_frag:Ub,points_vert:Lb,points_frag:Ob,shadow_vert:Pb,shadow_frag:zb,sprite_vert:Ib,sprite_frag:Bb},Bt={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},qi={basic:{uniforms:Fn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Fn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new De(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Fn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Fn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Fn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new De(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Fn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Fn([Bt.points,Bt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Fn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Fn([Bt.common,Bt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Fn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Fn([Bt.sprite,Bt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:Fn([Bt.common,Bt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:Fn([Bt.lights,Bt.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};qi.physical={uniforms:Fn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const ac={r:0,b:0,g:0},Os=new Zi,Fb=new tn;function Hb(o,e,a,r,u,f,h){const d=new De(0);let _=f===!0?0:1,m,S,p=null,y=0,M=null;function b(N){let A=N.isScene===!0?N.background:null;return A&&A.isTexture&&(A=(N.backgroundBlurriness>0?a:e).get(A)),A}function w(N){let A=!1;const I=b(N);I===null?v(d,_):I&&I.isColor&&(v(I,1),A=!0);const P=o.xr.getEnvironmentBlendMode();P==="additive"?r.buffers.color.setClear(0,0,0,1,h):P==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||A)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function x(N,A){const I=b(A);I&&(I.isCubeTexture||I.mapping===_c)?(S===void 0&&(S=new gn(new dl(1,1,1),new ss({name:"BackgroundCubeMaterial",uniforms:Jr(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),S.geometry.deleteAttribute("normal"),S.geometry.deleteAttribute("uv"),S.onBeforeRender=function(P,L,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(S.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(S)),Os.copy(A.backgroundRotation),Os.x*=-1,Os.y*=-1,Os.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),S.material.uniforms.envMap.value=I,S.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,S.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,S.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,S.material.uniforms.backgroundRotation.value.setFromMatrix4(Fb.makeRotationFromEuler(Os)),S.material.toneMapped=we.getTransfer(I.colorSpace)!==Ve,(p!==I||y!==I.version||M!==o.toneMapping)&&(S.material.needsUpdate=!0,p=I,y=I.version,M=o.toneMapping),S.layers.enableAll(),N.unshift(S,S.geometry,S.material,0,0,null)):I&&I.isTexture&&(m===void 0&&(m=new gn(new Sc(2,2),new ss({name:"BackgroundMaterial",uniforms:Jr(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(m)),m.material.uniforms.t2D.value=I,m.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,m.material.toneMapped=we.getTransfer(I.colorSpace)!==Ve,I.matrixAutoUpdate===!0&&I.updateMatrix(),m.material.uniforms.uvTransform.value.copy(I.matrix),(p!==I||y!==I.version||M!==o.toneMapping)&&(m.material.needsUpdate=!0,p=I,y=I.version,M=o.toneMapping),m.layers.enableAll(),N.unshift(m,m.geometry,m.material,0,0,null))}function v(N,A){N.getRGB(ac,MS(o)),r.buffers.color.setClear(ac.r,ac.g,ac.b,A,h)}function U(){S!==void 0&&(S.geometry.dispose(),S.material.dispose(),S=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(N,A=1){d.set(N),_=A,v(d,_)},getClearAlpha:function(){return _},setClearAlpha:function(N){_=N,v(d,_)},render:w,addToRenderList:x,dispose:U}}function Gb(o,e){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},u=y(null);let f=u,h=!1;function d(R,G,W,lt,ht){let ut=!1;const k=p(lt,W,G);f!==k&&(f=k,m(f.object)),ut=M(R,lt,W,ht),ut&&b(R,lt,W,ht),ht!==null&&e.update(ht,o.ELEMENT_ARRAY_BUFFER),(ut||h)&&(h=!1,A(R,G,W,lt),ht!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ht).buffer))}function _(){return o.createVertexArray()}function m(R){return o.bindVertexArray(R)}function S(R){return o.deleteVertexArray(R)}function p(R,G,W){const lt=W.wireframe===!0;let ht=r[R.id];ht===void 0&&(ht={},r[R.id]=ht);let ut=ht[G.id];ut===void 0&&(ut={},ht[G.id]=ut);let k=ut[lt];return k===void 0&&(k=y(_()),ut[lt]=k),k}function y(R){const G=[],W=[],lt=[];for(let ht=0;ht<a;ht++)G[ht]=0,W[ht]=0,lt[ht]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:W,attributeDivisors:lt,object:R,attributes:{},index:null}}function M(R,G,W,lt){const ht=f.attributes,ut=G.attributes;let k=0;const rt=W.getAttributes();for(const Q in rt)if(rt[Q].location>=0){const q=ht[Q];let St=ut[Q];if(St===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(St=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(St=R.instanceColor)),q===void 0||q.attribute!==St||St&&q.data!==St.data)return!0;k++}return f.attributesNum!==k||f.index!==lt}function b(R,G,W,lt){const ht={},ut=G.attributes;let k=0;const rt=W.getAttributes();for(const Q in rt)if(rt[Q].location>=0){let q=ut[Q];q===void 0&&(Q==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),Q==="instanceColor"&&R.instanceColor&&(q=R.instanceColor));const St={};St.attribute=q,q&&q.data&&(St.data=q.data),ht[Q]=St,k++}f.attributes=ht,f.attributesNum=k,f.index=lt}function w(){const R=f.newAttributes;for(let G=0,W=R.length;G<W;G++)R[G]=0}function x(R){v(R,0)}function v(R,G){const W=f.newAttributes,lt=f.enabledAttributes,ht=f.attributeDivisors;W[R]=1,lt[R]===0&&(o.enableVertexAttribArray(R),lt[R]=1),ht[R]!==G&&(o.vertexAttribDivisor(R,G),ht[R]=G)}function U(){const R=f.newAttributes,G=f.enabledAttributes;for(let W=0,lt=G.length;W<lt;W++)G[W]!==R[W]&&(o.disableVertexAttribArray(W),G[W]=0)}function N(R,G,W,lt,ht,ut,k){k===!0?o.vertexAttribIPointer(R,G,W,ht,ut):o.vertexAttribPointer(R,G,W,lt,ht,ut)}function A(R,G,W,lt){w();const ht=lt.attributes,ut=W.getAttributes(),k=G.defaultAttributeValues;for(const rt in ut){const Q=ut[rt];if(Q.location>=0){let vt=ht[rt];if(vt===void 0&&(rt==="instanceMatrix"&&R.instanceMatrix&&(vt=R.instanceMatrix),rt==="instanceColor"&&R.instanceColor&&(vt=R.instanceColor)),vt!==void 0){const q=vt.normalized,St=vt.itemSize,Ot=e.get(vt);if(Ot===void 0)continue;const Ft=Ot.buffer,B=Ot.type,ot=Ot.bytesPerElement,J=B===o.INT||B===o.UNSIGNED_INT||vt.gpuType===Rp;if(vt.isInterleavedBufferAttribute){const at=vt.data,xt=at.stride,Nt=vt.offset;if(at.isInstancedInterleavedBuffer){for(let At=0;At<Q.locationSize;At++)v(Q.location+At,at.meshPerAttribute);R.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let At=0;At<Q.locationSize;At++)x(Q.location+At);o.bindBuffer(o.ARRAY_BUFFER,Ft);for(let At=0;At<Q.locationSize;At++)N(Q.location+At,St/Q.locationSize,B,q,xt*ot,(Nt+St/Q.locationSize*At)*ot,J)}else{if(vt.isInstancedBufferAttribute){for(let at=0;at<Q.locationSize;at++)v(Q.location+at,vt.meshPerAttribute);R.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let at=0;at<Q.locationSize;at++)x(Q.location+at);o.bindBuffer(o.ARRAY_BUFFER,Ft);for(let at=0;at<Q.locationSize;at++)N(Q.location+at,St/Q.locationSize,B,q,St*ot,St/Q.locationSize*at*ot,J)}}else if(k!==void 0){const q=k[rt];if(q!==void 0)switch(q.length){case 2:o.vertexAttrib2fv(Q.location,q);break;case 3:o.vertexAttrib3fv(Q.location,q);break;case 4:o.vertexAttrib4fv(Q.location,q);break;default:o.vertexAttrib1fv(Q.location,q)}}}}U()}function I(){F();for(const R in r){const G=r[R];for(const W in G){const lt=G[W];for(const ht in lt)S(lt[ht].object),delete lt[ht];delete G[W]}delete r[R]}}function P(R){if(r[R.id]===void 0)return;const G=r[R.id];for(const W in G){const lt=G[W];for(const ht in lt)S(lt[ht].object),delete lt[ht];delete G[W]}delete r[R.id]}function L(R){for(const G in r){const W=r[G];if(W[R.id]===void 0)continue;const lt=W[R.id];for(const ht in lt)S(lt[ht].object),delete lt[ht];delete W[R.id]}}function F(){D(),h=!0,f!==u&&(f=u,m(f.object))}function D(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:d,reset:F,resetDefaultState:D,dispose:I,releaseStatesOfGeometry:P,releaseStatesOfProgram:L,initAttributes:w,enableAttribute:x,disableUnusedAttributes:U}}function Vb(o,e,a){let r;function u(m){r=m}function f(m,S){o.drawArrays(r,m,S),a.update(S,r,1)}function h(m,S,p){p!==0&&(o.drawArraysInstanced(r,m,S,p),a.update(S,r,p))}function d(m,S,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,S,0,p);let M=0;for(let b=0;b<p;b++)M+=S[b];a.update(M,r,1)}function _(m,S,p,y){if(p===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let b=0;b<m.length;b++)h(m[b],S[b],y[b]);else{M.multiDrawArraysInstancedWEBGL(r,m,0,S,0,y,0,p);let b=0;for(let w=0;w<p;w++)b+=S[w]*y[w];a.update(b,r,1)}}this.setMode=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=_}function Xb(o,e,a,r){let u;function f(){if(u!==void 0)return u;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");u=o.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function h(L){return!(L!==Di&&r.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(L){const F=L===ul&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==ji&&r.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Sa&&!F)}function _(L){if(L==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=a.precision!==void 0?a.precision:"highp";const S=_(m);S!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",S,"instead."),m=S);const p=a.logarithmicDepthBuffer===!0,y=a.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=o.getParameter(o.MAX_TEXTURE_SIZE),x=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),v=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),A=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),I=b>0,P=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:_,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:p,reversedDepthBuffer:y,maxTextures:M,maxVertexTextures:b,maxTextureSize:w,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:U,maxVaryings:N,maxFragmentUniforms:A,vertexTextures:I,maxSamples:P}}function kb(o){const e=this;let a=null,r=0,u=!1,f=!1;const h=new zs,d=new de,_={value:null,needsUpdate:!1};this.uniform=_,this.numPlanes=0,this.numIntersection=0,this.init=function(p,y){const M=p.length!==0||y||r!==0||u;return u=y,r=p.length,M},this.beginShadows=function(){f=!0,S(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(p,y){a=S(p,y,0)},this.setState=function(p,y,M){const b=p.clippingPlanes,w=p.clipIntersection,x=p.clipShadows,v=o.get(p);if(!u||b===null||b.length===0||f&&!x)f?S(null):m();else{const U=f?0:r,N=U*4;let A=v.clippingState||null;_.value=A,A=S(b,y,N,M);for(let I=0;I!==N;++I)A[I]=a[I];v.clippingState=A,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=U}};function m(){_.value!==a&&(_.value=a,_.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function S(p,y,M,b){const w=p!==null?p.length:0;let x=null;if(w!==0){if(x=_.value,b!==!0||x===null){const v=M+w*4,U=y.matrixWorldInverse;d.getNormalMatrix(U),(x===null||x.length<v)&&(x=new Float32Array(v));for(let N=0,A=M;N!==w;++N,A+=4)h.copy(p[N]).applyMatrix4(U,d),h.normal.toArray(x,A),x[A+3]=h.constant}_.value=x,_.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,x}}function qb(o){let e=new WeakMap;function a(h,d){return d===kd?h.mapping=Zr:d===qd&&(h.mapping=Kr),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===kd||d===qd)if(e.has(h)){const _=e.get(h).texture;return a(_,h.mapping)}else{const _=h.image;if(_&&_.height>0){const m=new VE(_.height);return m.fromEquirectangularTexture(o,h),e.set(h,m),h.addEventListener("dispose",u),a(m.texture,h.mapping)}else return null}}return h}function u(h){const d=h.target;d.removeEventListener("dispose",u);const _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}const qr=4,N0=[.125,.215,.35,.446,.526,.582],Fs=20,Cd=new tT,U0=new De;let wd=null,Dd=0,Nd=0,Ud=!1;const Is=(1+Math.sqrt(5))/2,kr=1/Is,L0=[new K(-Is,kr,0),new K(Is,kr,0),new K(-kr,0,Is),new K(kr,0,Is),new K(0,Is,-kr),new K(0,Is,kr),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],Yb=new K;class O0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,a=0,r=.1,u=100,f={}){const{size:h=256,position:d=Yb}=f;wd=this._renderer.getRenderTarget(),Dd=this._renderer.getActiveCubeFace(),Nd=this._renderer.getActiveMipmapLevel(),Ud=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const _=this._allocateTargets();return _.depthBuffer=!0,this._sceneToCubeUV(e,r,u,_,d),a>0&&this._blur(_,0,0,a),this._applyPMREM(_),this._cleanup(_),_}fromEquirectangular(e,a=null){return this._fromTexture(e,a)}fromCubemap(e,a=null){return this._fromTexture(e,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=I0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=z0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wd,Dd,Nd),this._renderer.xr.enabled=Ud,e.scissorTest=!1,sc(e,0,0,e.width,e.height)}_fromTexture(e,a){e.mapping===Zr||e.mapping===Kr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wd=this._renderer.getRenderTarget(),Dd=this._renderer.getActiveCubeFace(),Nd=this._renderer.getActiveMipmapLevel(),Ud=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=a||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,r={magFilter:Yi,minFilter:Yi,generateMipmaps:!1,type:ul,format:Di,colorSpace:Qr,depthBuffer:!1},u=P0(e,a,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=P0(e,a,r);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wb(f)),this._blurMaterial=jb(f,e,a)}return u}_compileMaterial(e){const a=new gn(this._lodPlanes[0],e);this._renderer.compile(a,Cd)}_sceneToCubeUV(e,a,r,u,f){const _=new oi(90,1,a,r),m=[1,-1,1,1,1,1],S=[1,1,1,-1,-1,-1],p=this._renderer,y=p.autoClear,M=p.toneMapping;p.getClearColor(U0),p.toneMapping=is,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(u),p.clearDepth(),p.setRenderTarget(null));const w=new il({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),x=new gn(new dl,w);let v=!1;const U=e.background;U?U.isColor&&(w.color.copy(U),e.background=null,v=!0):(w.color.copy(U0),v=!0);for(let N=0;N<6;N++){const A=N%3;A===0?(_.up.set(0,m[N],0),_.position.set(f.x,f.y,f.z),_.lookAt(f.x+S[N],f.y,f.z)):A===1?(_.up.set(0,0,m[N]),_.position.set(f.x,f.y,f.z),_.lookAt(f.x,f.y+S[N],f.z)):(_.up.set(0,m[N],0),_.position.set(f.x,f.y,f.z),_.lookAt(f.x,f.y,f.z+S[N]));const I=this._cubeSize;sc(u,A*I,N>2?I:0,I,I),p.setRenderTarget(u),v&&p.render(x,_),p.render(e,_)}x.geometry.dispose(),x.material.dispose(),p.toneMapping=M,p.autoClear=y,e.background=U}_textureToCubeUV(e,a){const r=this._renderer,u=e.mapping===Zr||e.mapping===Kr;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=I0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=z0());const f=u?this._cubemapMaterial:this._equirectMaterial,h=new gn(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const _=this._cubeSize;sc(a,0,0,3*_,2*_),r.setRenderTarget(a),r.render(h,Cd)}_applyPMREM(e){const a=this._renderer,r=a.autoClear;a.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=L0[(u-f-1)%L0.length];this._blur(e,f-1,f,h,d)}a.autoClear=r}_blur(e,a,r,u,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,a,r,u,"latitudinal",f),this._halfBlur(h,e,r,r,u,"longitudinal",f)}_halfBlur(e,a,r,u,f,h,d){const _=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const S=3,p=new gn(this._lodPlanes[u],m),y=m.uniforms,M=this._sizeLods[r]-1,b=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Fs-1),w=f/b,x=isFinite(f)?1+Math.floor(S*w):Fs;x>Fs&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Fs}`);const v=[];let U=0;for(let L=0;L<Fs;++L){const F=L/w,D=Math.exp(-F*F/2);v.push(D),L===0?U+=D:L<x&&(U+=2*D)}for(let L=0;L<v.length;L++)v[L]=v[L]/U;y.envMap.value=e.texture,y.samples.value=x,y.weights.value=v,y.latitudinal.value=h==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:N}=this;y.dTheta.value=b,y.mipInt.value=N-r;const A=this._sizeLods[u],I=3*A*(u>N-qr?u-N+qr:0),P=4*(this._cubeSize-A);sc(a,I,P,3*A,2*A),_.setRenderTarget(a),_.render(p,Cd)}}function Wb(o){const e=[],a=[],r=[];let u=o;const f=o-qr+1+N0.length;for(let h=0;h<f;h++){const d=Math.pow(2,u);a.push(d);let _=1/d;h>o-qr?_=N0[h-o+qr-1]:h===0&&(_=0),r.push(_);const m=1/(d-2),S=-m,p=1+m,y=[S,S,p,S,p,p,S,S,p,p,S,p],M=6,b=6,w=3,x=2,v=1,U=new Float32Array(w*b*M),N=new Float32Array(x*b*M),A=new Float32Array(v*b*M);for(let P=0;P<M;P++){const L=P%3*2/3-1,F=P>2?0:-1,D=[L,F,0,L+2/3,F,0,L+2/3,F+1,0,L,F,0,L+2/3,F+1,0,L,F+1,0];U.set(D,w*b*P),N.set(y,x*b*P);const R=[P,P,P,P,P,P];A.set(R,v*b*P)}const I=new Zn;I.setAttribute("position",new Ui(U,w)),I.setAttribute("uv",new Ui(N,x)),I.setAttribute("faceIndex",new Ui(A,v)),e.push(I),u>qr&&u--}return{lodPlanes:e,sizeLods:a,sigmas:r}}function P0(o,e,a){const r=new ks(o,e,a);return r.texture.mapping=_c,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function sc(o,e,a,r,u){o.viewport.set(e,a,r,u),o.scissor.set(e,a,r,u)}function jb(o,e,a){const r=new Float32Array(Fs),u=new K(0,1,0);return new ss({name:"SphericalGaussianBlur",defines:{n:Fs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:Fp(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function z0(){return new ss({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fp(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function I0(){return new ss({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ns,depthTest:!1,depthWrite:!1})}function Fp(){return`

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
	`}function Zb(o){let e=new WeakMap,a=null;function r(d){if(d&&d.isTexture){const _=d.mapping,m=_===kd||_===qd,S=_===Zr||_===Kr;if(m||S){let p=e.get(d);const y=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return a===null&&(a=new O0(o)),p=m?a.fromEquirectangular(d,p):a.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{const M=d.image;return m&&M&&M.height>0||S&&M&&u(M)?(a===null&&(a=new O0(o)),p=m?a.fromEquirectangular(d):a.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",f),p.texture):null}}}return d}function u(d){let _=0;const m=6;for(let S=0;S<m;S++)d[S]!==void 0&&_++;return _===m}function f(d){const _=d.target;_.removeEventListener("dispose",f);const m=e.get(_);m!==void 0&&(e.delete(_),m.dispose())}function h(){e=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:r,dispose:h}}function Kb(o){const e={};function a(r){if(e[r]!==void 0)return e[r];let u;switch(r){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(r)}return e[r]=u,u}return{has:function(r){return a(r)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(r){const u=a(r);return u===null&&ll("THREE.WebGLRenderer: "+r+" extension not supported."),u}}}function Qb(o,e,a,r){const u={},f=new WeakMap;function h(p){const y=p.target;y.index!==null&&e.remove(y.index);for(const b in y.attributes)e.remove(y.attributes[b]);y.removeEventListener("dispose",h),delete u[y.id];const M=f.get(y);M&&(e.remove(M),f.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,a.memory.geometries--}function d(p,y){return u[y.id]===!0||(y.addEventListener("dispose",h),u[y.id]=!0,a.memory.geometries++),y}function _(p){const y=p.attributes;for(const M in y)e.update(y[M],o.ARRAY_BUFFER)}function m(p){const y=[],M=p.index,b=p.attributes.position;let w=0;if(M!==null){const U=M.array;w=M.version;for(let N=0,A=U.length;N<A;N+=3){const I=U[N+0],P=U[N+1],L=U[N+2];y.push(I,P,P,L,L,I)}}else if(b!==void 0){const U=b.array;w=b.version;for(let N=0,A=U.length/3-1;N<A;N+=3){const I=N+0,P=N+1,L=N+2;y.push(I,P,P,L,L,I)}}else return;const x=new(mS(y)?xS:yS)(y,1);x.version=w;const v=f.get(p);v&&e.remove(v),f.set(p,x)}function S(p){const y=f.get(p);if(y){const M=p.index;M!==null&&y.version<M.version&&m(p)}else m(p);return f.get(p)}return{get:d,update:_,getWireframeAttribute:S}}function Jb(o,e,a){let r;function u(y){r=y}let f,h;function d(y){f=y.type,h=y.bytesPerElement}function _(y,M){o.drawElements(r,M,f,y*h),a.update(M,r,1)}function m(y,M,b){b!==0&&(o.drawElementsInstanced(r,M,f,y*h,b),a.update(M,r,b))}function S(y,M,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,f,y,0,b);let x=0;for(let v=0;v<b;v++)x+=M[v];a.update(x,r,1)}function p(y,M,b,w){if(b===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let v=0;v<y.length;v++)m(y[v]/h,M[v],w[v]);else{x.multiDrawElementsInstancedWEBGL(r,M,0,f,y,0,w,0,b);let v=0;for(let U=0;U<b;U++)v+=M[U]*w[U];a.update(v,r,1)}}this.setMode=u,this.setIndex=d,this.render=_,this.renderInstances=m,this.renderMultiDraw=S,this.renderMultiDrawInstances=p}function $b(o){const e={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,h,d){switch(a.calls++,h){case o.TRIANGLES:a.triangles+=d*(f/3);break;case o.LINES:a.lines+=d*(f/2);break;case o.LINE_STRIP:a.lines+=d*(f-1);break;case o.LINE_LOOP:a.lines+=d*f;break;case o.POINTS:a.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function u(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:e,render:a,programs:null,autoReset:!0,reset:u,update:r}}function tA(o,e,a){const r=new WeakMap,u=new Xe;function f(h,d,_){const m=h.morphTargetInfluences,S=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,p=S!==void 0?S.length:0;let y=r.get(d);if(y===void 0||y.count!==p){let R=function(){F.dispose(),r.delete(d),d.removeEventListener("dispose",R)};var M=R;y!==void 0&&y.texture.dispose();const b=d.morphAttributes.position!==void 0,w=d.morphAttributes.normal!==void 0,x=d.morphAttributes.color!==void 0,v=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let A=0;b===!0&&(A=1),w===!0&&(A=2),x===!0&&(A=3);let I=d.attributes.position.count*A,P=1;I>e.maxTextureSize&&(P=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const L=new Float32Array(I*P*4*p),F=new gS(L,I,P,p);F.type=Sa,F.needsUpdate=!0;const D=A*4;for(let G=0;G<p;G++){const W=v[G],lt=U[G],ht=N[G],ut=I*P*4*G;for(let k=0;k<W.count;k++){const rt=k*D;b===!0&&(u.fromBufferAttribute(W,k),L[ut+rt+0]=u.x,L[ut+rt+1]=u.y,L[ut+rt+2]=u.z,L[ut+rt+3]=0),w===!0&&(u.fromBufferAttribute(lt,k),L[ut+rt+4]=u.x,L[ut+rt+5]=u.y,L[ut+rt+6]=u.z,L[ut+rt+7]=0),x===!0&&(u.fromBufferAttribute(ht,k),L[ut+rt+8]=u.x,L[ut+rt+9]=u.y,L[ut+rt+10]=u.z,L[ut+rt+11]=ht.itemSize===4?u.w:1)}}y={count:p,texture:F,size:new Ee(I,P)},r.set(d,y),d.addEventListener("dispose",R)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)_.getUniforms().setValue(o,"morphTexture",h.morphTexture,a);else{let b=0;for(let x=0;x<m.length;x++)b+=m[x];const w=d.morphTargetsRelative?1:1-b;_.getUniforms().setValue(o,"morphTargetBaseInfluence",w),_.getUniforms().setValue(o,"morphTargetInfluences",m)}_.getUniforms().setValue(o,"morphTargetsTexture",y.texture,a),_.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:f}}function eA(o,e,a,r){let u=new WeakMap;function f(_){const m=r.render.frame,S=_.geometry,p=e.get(_,S);if(u.get(p)!==m&&(e.update(p),u.set(p,m)),_.isInstancedMesh&&(_.hasEventListener("dispose",d)===!1&&_.addEventListener("dispose",d),u.get(_)!==m&&(a.update(_.instanceMatrix,o.ARRAY_BUFFER),_.instanceColor!==null&&a.update(_.instanceColor,o.ARRAY_BUFFER),u.set(_,m))),_.isSkinnedMesh){const y=_.skeleton;u.get(y)!==m&&(y.update(),u.set(y,m))}return p}function h(){u=new WeakMap}function d(_){const m=_.target;m.removeEventListener("dispose",d),a.remove(m.instanceMatrix),m.instanceColor!==null&&a.remove(m.instanceColor)}return{update:f,dispose:h}}const DS=new jn,B0=new AS(1,1),NS=new gS,US=new bE,LS=new TS,F0=[],H0=[],G0=new Float32Array(16),V0=new Float32Array(9),X0=new Float32Array(4);function eo(o,e,a){const r=o[0];if(r<=0||r>0)return o;const u=e*a;let f=F0[u];if(f===void 0&&(f=new Float32Array(u),F0[u]=f),e!==0){r.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=a,o[h].toArray(f,d)}return f}function _n(o,e){if(o.length!==e.length)return!1;for(let a=0,r=o.length;a<r;a++)if(o[a]!==e[a])return!1;return!0}function vn(o,e){for(let a=0,r=e.length;a<r;a++)o[a]=e[a]}function yc(o,e){let a=H0[e];a===void 0&&(a=new Int32Array(e),H0[e]=a);for(let r=0;r!==e;++r)a[r]=o.allocateTextureUnit();return a}function nA(o,e){const a=this.cache;a[0]!==e&&(o.uniform1f(this.addr,e),a[0]=e)}function iA(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(_n(a,e))return;o.uniform2fv(this.addr,e),vn(a,e)}}function aA(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else if(e.r!==void 0)(a[0]!==e.r||a[1]!==e.g||a[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),a[0]=e.r,a[1]=e.g,a[2]=e.b);else{if(_n(a,e))return;o.uniform3fv(this.addr,e),vn(a,e)}}function sA(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(_n(a,e))return;o.uniform4fv(this.addr,e),vn(a,e)}}function rA(o,e){const a=this.cache,r=e.elements;if(r===void 0){if(_n(a,e))return;o.uniformMatrix2fv(this.addr,!1,e),vn(a,e)}else{if(_n(a,r))return;X0.set(r),o.uniformMatrix2fv(this.addr,!1,X0),vn(a,r)}}function oA(o,e){const a=this.cache,r=e.elements;if(r===void 0){if(_n(a,e))return;o.uniformMatrix3fv(this.addr,!1,e),vn(a,e)}else{if(_n(a,r))return;V0.set(r),o.uniformMatrix3fv(this.addr,!1,V0),vn(a,r)}}function lA(o,e){const a=this.cache,r=e.elements;if(r===void 0){if(_n(a,e))return;o.uniformMatrix4fv(this.addr,!1,e),vn(a,e)}else{if(_n(a,r))return;G0.set(r),o.uniformMatrix4fv(this.addr,!1,G0),vn(a,r)}}function uA(o,e){const a=this.cache;a[0]!==e&&(o.uniform1i(this.addr,e),a[0]=e)}function cA(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(_n(a,e))return;o.uniform2iv(this.addr,e),vn(a,e)}}function fA(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(_n(a,e))return;o.uniform3iv(this.addr,e),vn(a,e)}}function hA(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(_n(a,e))return;o.uniform4iv(this.addr,e),vn(a,e)}}function dA(o,e){const a=this.cache;a[0]!==e&&(o.uniform1ui(this.addr,e),a[0]=e)}function pA(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(_n(a,e))return;o.uniform2uiv(this.addr,e),vn(a,e)}}function mA(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(_n(a,e))return;o.uniform3uiv(this.addr,e),vn(a,e)}}function gA(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(_n(a,e))return;o.uniform4uiv(this.addr,e),vn(a,e)}}function _A(o,e,a){const r=this.cache,u=a.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(B0.compareFunction=pS,f=B0):f=DS,a.setTexture2D(e||f,u)}function vA(o,e,a){const r=this.cache,u=a.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),a.setTexture3D(e||US,u)}function SA(o,e,a){const r=this.cache,u=a.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),a.setTextureCube(e||LS,u)}function yA(o,e,a){const r=this.cache,u=a.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),a.setTexture2DArray(e||NS,u)}function xA(o){switch(o){case 5126:return nA;case 35664:return iA;case 35665:return aA;case 35666:return sA;case 35674:return rA;case 35675:return oA;case 35676:return lA;case 5124:case 35670:return uA;case 35667:case 35671:return cA;case 35668:case 35672:return fA;case 35669:case 35673:return hA;case 5125:return dA;case 36294:return pA;case 36295:return mA;case 36296:return gA;case 35678:case 36198:case 36298:case 36306:case 35682:return _A;case 35679:case 36299:case 36307:return vA;case 35680:case 36300:case 36308:case 36293:return SA;case 36289:case 36303:case 36311:case 36292:return yA}}function MA(o,e){o.uniform1fv(this.addr,e)}function EA(o,e){const a=eo(e,this.size,2);o.uniform2fv(this.addr,a)}function TA(o,e){const a=eo(e,this.size,3);o.uniform3fv(this.addr,a)}function bA(o,e){const a=eo(e,this.size,4);o.uniform4fv(this.addr,a)}function AA(o,e){const a=eo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function RA(o,e){const a=eo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function CA(o,e){const a=eo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function wA(o,e){o.uniform1iv(this.addr,e)}function DA(o,e){o.uniform2iv(this.addr,e)}function NA(o,e){o.uniform3iv(this.addr,e)}function UA(o,e){o.uniform4iv(this.addr,e)}function LA(o,e){o.uniform1uiv(this.addr,e)}function OA(o,e){o.uniform2uiv(this.addr,e)}function PA(o,e){o.uniform3uiv(this.addr,e)}function zA(o,e){o.uniform4uiv(this.addr,e)}function IA(o,e,a){const r=this.cache,u=e.length,f=yc(a,u);_n(r,f)||(o.uniform1iv(this.addr,f),vn(r,f));for(let h=0;h!==u;++h)a.setTexture2D(e[h]||DS,f[h])}function BA(o,e,a){const r=this.cache,u=e.length,f=yc(a,u);_n(r,f)||(o.uniform1iv(this.addr,f),vn(r,f));for(let h=0;h!==u;++h)a.setTexture3D(e[h]||US,f[h])}function FA(o,e,a){const r=this.cache,u=e.length,f=yc(a,u);_n(r,f)||(o.uniform1iv(this.addr,f),vn(r,f));for(let h=0;h!==u;++h)a.setTextureCube(e[h]||LS,f[h])}function HA(o,e,a){const r=this.cache,u=e.length,f=yc(a,u);_n(r,f)||(o.uniform1iv(this.addr,f),vn(r,f));for(let h=0;h!==u;++h)a.setTexture2DArray(e[h]||NS,f[h])}function GA(o){switch(o){case 5126:return MA;case 35664:return EA;case 35665:return TA;case 35666:return bA;case 35674:return AA;case 35675:return RA;case 35676:return CA;case 5124:case 35670:return wA;case 35667:case 35671:return DA;case 35668:case 35672:return NA;case 35669:case 35673:return UA;case 5125:return LA;case 36294:return OA;case 36295:return PA;case 36296:return zA;case 35678:case 36198:case 36298:case 36306:case 35682:return IA;case 35679:case 36299:case 36307:return BA;case 35680:case 36300:case 36308:case 36293:return FA;case 36289:case 36303:case 36311:case 36292:return HA}}class VA{constructor(e,a,r){this.id=e,this.addr=r,this.cache=[],this.type=a.type,this.setValue=xA(a.type)}}class XA{constructor(e,a,r){this.id=e,this.addr=r,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=GA(a.type)}}class kA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,a,r){const u=this.seq;for(let f=0,h=u.length;f!==h;++f){const d=u[f];d.setValue(e,a[d.id],r)}}}const Ld=/(\w+)(\])?(\[|\.)?/g;function k0(o,e){o.seq.push(e),o.map[e.id]=e}function qA(o,e,a){const r=o.name,u=r.length;for(Ld.lastIndex=0;;){const f=Ld.exec(r),h=Ld.lastIndex;let d=f[1];const _=f[2]==="]",m=f[3];if(_&&(d=d|0),m===void 0||m==="["&&h+2===u){k0(a,m===void 0?new VA(d,o,e):new XA(d,o,e));break}else{let p=a.map[d];p===void 0&&(p=new kA(d),k0(a,p)),a=p}}}class fc{constructor(e,a){this.seq=[],this.map={};const r=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const f=e.getActiveUniform(a,u),h=e.getUniformLocation(a,f.name);qA(f,h,this)}}setValue(e,a,r,u){const f=this.map[a];f!==void 0&&f.setValue(e,r,u)}setOptional(e,a,r){const u=a[r];u!==void 0&&this.setValue(e,r,u)}static upload(e,a,r,u){for(let f=0,h=a.length;f!==h;++f){const d=a[f],_=r[d.id];_.needsUpdate!==!1&&d.setValue(e,_.value,u)}}static seqWithValue(e,a){const r=[];for(let u=0,f=e.length;u!==f;++u){const h=e[u];h.id in a&&r.push(h)}return r}}function q0(o,e,a){const r=o.createShader(e);return o.shaderSource(r,a),o.compileShader(r),r}const YA=37297;let WA=0;function jA(o,e){const a=o.split(`
`),r=[],u=Math.max(e-6,0),f=Math.min(e+6,a.length);for(let h=u;h<f;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${a[h]}`)}return r.join(`
`)}const Y0=new de;function ZA(o){we._getMatrix(Y0,we.workingColorSpace,o);const e=`mat3( ${Y0.elements.map(a=>a.toFixed(4))} )`;switch(we.getTransfer(o)){case hc:return[e,"LinearTransferOETF"];case Ve:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function W0(o,e,a){const r=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(r&&f==="")return"";const h=/ERROR: 0:(\d+)/.exec(f);if(h){const d=parseInt(h[1]);return a.toUpperCase()+`

`+f+`

`+jA(o.getShaderSource(e),d)}else return f}function KA(o,e){const a=ZA(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function QA(o,e){let a;switch(e){case $M:a="Linear";break;case tE:a="Reinhard";break;case eE:a="Cineon";break;case nE:a="ACESFilmic";break;case aE:a="AgX";break;case sE:a="Neutral";break;case iE:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const rc=new K;function JA(){we.getLuminanceCoefficients(rc);const o=rc.x.toFixed(4),e=rc.y.toFixed(4),a=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $A(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nl).join(`
`)}function tR(o){const e=[];for(const a in o){const r=o[a];r!==!1&&e.push("#define "+a+" "+r)}return e.join(`
`)}function eR(o,e){const a={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let u=0;u<r;u++){const f=o.getActiveAttrib(e,u),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),a[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return a}function nl(o){return o!==""}function j0(o,e){const a=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Z0(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const nR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tp(o){return o.replace(nR,aR)}const iR=new Map;function aR(o,e){let a=pe[e];if(a===void 0){const r=iR.get(e);if(r!==void 0)a=pe[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Tp(a)}const sR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function K0(o){return o.replace(sR,rR)}function rR(o,e,a,r){let u="";for(let f=parseInt(e);f<parseInt(a);f++)u+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function Q0(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function oR(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===nS?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===UM?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===_a&&(e="SHADOWMAP_TYPE_VSM"),e}function lR(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Zr:case Kr:e="ENVMAP_TYPE_CUBE";break;case _c:e="ENVMAP_TYPE_CUBE_UV";break}return e}function uR(o){let e="ENVMAP_MODE_REFLECTION";return o.envMap&&o.envMapMode===Kr&&(e="ENVMAP_MODE_REFRACTION"),e}function cR(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case iS:e="ENVMAP_BLENDING_MULTIPLY";break;case QM:e="ENVMAP_BLENDING_MIX";break;case JM:e="ENVMAP_BLENDING_ADD";break}return e}function fR(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const a=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:r,maxMip:a}}function hR(o,e,a,r){const u=o.getContext(),f=a.defines;let h=a.vertexShader,d=a.fragmentShader;const _=oR(a),m=lR(a),S=uR(a),p=cR(a),y=fR(a),M=$A(a),b=tR(f),w=u.createProgram();let x,v,U=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(x=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b].filter(nl).join(`
`),x.length>0&&(x+=`
`),v=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b].filter(nl).join(`
`),v.length>0&&(v+=`
`)):(x=[Q0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+S:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+_:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nl).join(`
`),v=[Q0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+m:"",a.envMap?"#define "+S:"",a.envMap?"#define "+p:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+_:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==is?"#define TONE_MAPPING":"",a.toneMapping!==is?pe.tonemapping_pars_fragment:"",a.toneMapping!==is?QA("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,KA("linearToOutputTexel",a.outputColorSpace),JA(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(nl).join(`
`)),h=Tp(h),h=j0(h,a),h=Z0(h,a),d=Tp(d),d=j0(d,a),d=Z0(d,a),h=K0(h),d=K0(d),a.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,x=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,v=["#define varying in",a.glslVersion===o0?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===o0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const N=U+x+h,A=U+v+d,I=q0(u,u.VERTEX_SHADER,N),P=q0(u,u.FRAGMENT_SHADER,A);u.attachShader(w,I),u.attachShader(w,P),a.index0AttributeName!==void 0?u.bindAttribLocation(w,0,a.index0AttributeName):a.morphTargets===!0&&u.bindAttribLocation(w,0,"position"),u.linkProgram(w);function L(G){if(o.debug.checkShaderErrors){const W=u.getProgramInfoLog(w)||"",lt=u.getShaderInfoLog(I)||"",ht=u.getShaderInfoLog(P)||"",ut=W.trim(),k=lt.trim(),rt=ht.trim();let Q=!0,vt=!0;if(u.getProgramParameter(w,u.LINK_STATUS)===!1)if(Q=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,w,I,P);else{const q=W0(u,I,"vertex"),St=W0(u,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(w,u.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+ut+`
`+q+`
`+St)}else ut!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ut):(k===""||rt==="")&&(vt=!1);vt&&(G.diagnostics={runnable:Q,programLog:ut,vertexShader:{log:k,prefix:x},fragmentShader:{log:rt,prefix:v}})}u.deleteShader(I),u.deleteShader(P),F=new fc(u,w),D=eR(u,w)}let F;this.getUniforms=function(){return F===void 0&&L(this),F};let D;this.getAttributes=function(){return D===void 0&&L(this),D};let R=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=u.getProgramParameter(w,YA)),R},this.destroy=function(){r.releaseStatesOfProgram(this),u.deleteProgram(w),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=WA++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=I,this.fragmentShader=P,this}let dR=0;class pR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const a=e.vertexShader,r=e.fragmentShader,u=this._getShaderStage(a),f=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(u)===!1&&(h.add(u),u.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const a=this.materialCache.get(e);for(const r of a)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const a=this.materialCache;let r=a.get(e);return r===void 0&&(r=new Set,a.set(e,r)),r}_getShaderStage(e){const a=this.shaderCache;let r=a.get(e);return r===void 0&&(r=new mR(e),a.set(e,r)),r}}class mR{constructor(e){this.id=dR++,this.code=e,this.usedTimes=0}}function gR(o,e,a,r,u,f,h){const d=new vS,_=new pR,m=new Set,S=[],p=u.logarithmicDepthBuffer,y=u.vertexTextures;let M=u.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(D){return m.add(D),D===0?"uv":`uv${D}`}function x(D,R,G,W,lt){const ht=W.fog,ut=lt.geometry,k=D.isMeshStandardMaterial?W.environment:null,rt=(D.isMeshStandardMaterial?a:e).get(D.envMap||k),Q=rt&&rt.mapping===_c?rt.image.height:null,vt=b[D.type];D.precision!==null&&(M=u.getMaxPrecision(D.precision),M!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",M,"instead."));const q=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,St=q!==void 0?q.length:0;let Ot=0;ut.morphAttributes.position!==void 0&&(Ot=1),ut.morphAttributes.normal!==void 0&&(Ot=2),ut.morphAttributes.color!==void 0&&(Ot=3);let Ft,B,ot,J;if(vt){const ye=qi[vt];Ft=ye.vertexShader,B=ye.fragmentShader}else Ft=D.vertexShader,B=D.fragmentShader,_.update(D),ot=_.getVertexShaderID(D),J=_.getFragmentShaderID(D);const at=o.getRenderTarget(),xt=o.state.buffers.depth.getReversed(),Nt=lt.isInstancedMesh===!0,At=lt.isBatchedMesh===!0,Mt=!!D.map,Wt=!!D.matcap,H=!!rt,Fe=!!D.aoMap,re=!!D.lightMap,Jt=!!D.bumpMap,Lt=!!D.normalMap,ae=!!D.displacementMap,Gt=!!D.emissiveMap,oe=!!D.metalnessMap,ke=!!D.roughnessMap,Ye=D.anisotropy>0,O=D.clearcoat>0,T=D.dispersion>0,it=D.iridescence>0,mt=D.sheen>0,yt=D.transmission>0,dt=Ye&&!!D.anisotropyMap,kt=O&&!!D.clearcoatMap,Ct=O&&!!D.clearcoatNormalMap,Zt=O&&!!D.clearcoatRoughnessMap,Qt=it&&!!D.iridescenceMap,bt=it&&!!D.iridescenceThicknessMap,Pt=mt&&!!D.sheenColorMap,ie=mt&&!!D.sheenRoughnessMap,Kt=!!D.specularMap,zt=!!D.specularColorMap,ce=!!D.specularIntensityMap,X=yt&&!!D.transmissionMap,Rt=yt&&!!D.thicknessMap,Dt=!!D.gradientMap,Xt=!!D.alphaMap,Et=D.alphaTest>0,_t=!!D.alphaHash,jt=!!D.extensions;let ue=is;D.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(ue=o.toneMapping);const He={shaderID:vt,shaderType:D.type,shaderName:D.name,vertexShader:Ft,fragmentShader:B,defines:D.defines,customVertexShaderID:ot,customFragmentShaderID:J,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:M,batching:At,batchingColor:At&&lt._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&lt.instanceColor!==null,instancingMorph:Nt&&lt.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:at===null?o.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Qr,alphaToCoverage:!!D.alphaToCoverage,map:Mt,matcap:Wt,envMap:H,envMapMode:H&&rt.mapping,envMapCubeUVHeight:Q,aoMap:Fe,lightMap:re,bumpMap:Jt,normalMap:Lt,displacementMap:y&&ae,emissiveMap:Gt,normalMapObjectSpace:Lt&&D.normalMapType===uE,normalMapTangentSpace:Lt&&D.normalMapType===dS,metalnessMap:oe,roughnessMap:ke,anisotropy:Ye,anisotropyMap:dt,clearcoat:O,clearcoatMap:kt,clearcoatNormalMap:Ct,clearcoatRoughnessMap:Zt,dispersion:T,iridescence:it,iridescenceMap:Qt,iridescenceThicknessMap:bt,sheen:mt,sheenColorMap:Pt,sheenRoughnessMap:ie,specularMap:Kt,specularColorMap:zt,specularIntensityMap:ce,transmission:yt,transmissionMap:X,thicknessMap:Rt,gradientMap:Dt,opaque:D.transparent===!1&&D.blending===Yr&&D.alphaToCoverage===!1,alphaMap:Xt,alphaTest:Et,alphaHash:_t,combine:D.combine,mapUv:Mt&&w(D.map.channel),aoMapUv:Fe&&w(D.aoMap.channel),lightMapUv:re&&w(D.lightMap.channel),bumpMapUv:Jt&&w(D.bumpMap.channel),normalMapUv:Lt&&w(D.normalMap.channel),displacementMapUv:ae&&w(D.displacementMap.channel),emissiveMapUv:Gt&&w(D.emissiveMap.channel),metalnessMapUv:oe&&w(D.metalnessMap.channel),roughnessMapUv:ke&&w(D.roughnessMap.channel),anisotropyMapUv:dt&&w(D.anisotropyMap.channel),clearcoatMapUv:kt&&w(D.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&w(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Zt&&w(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Qt&&w(D.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&w(D.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&w(D.sheenColorMap.channel),sheenRoughnessMapUv:ie&&w(D.sheenRoughnessMap.channel),specularMapUv:Kt&&w(D.specularMap.channel),specularColorMapUv:zt&&w(D.specularColorMap.channel),specularIntensityMapUv:ce&&w(D.specularIntensityMap.channel),transmissionMapUv:X&&w(D.transmissionMap.channel),thicknessMapUv:Rt&&w(D.thicknessMap.channel),alphaMapUv:Xt&&w(D.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&(Lt||Ye),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:lt.isPoints===!0&&!!ut.attributes.uv&&(Mt||Xt),fog:!!ht,useFog:D.fog===!0,fogExp2:!!ht&&ht.isFogExp2,flatShading:D.flatShading===!0&&D.wireframe===!1,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:xt,skinning:lt.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Ot,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&G.length>0,shadowMapType:o.shadowMap.type,toneMapping:ue,decodeVideoTexture:Mt&&D.map.isVideoTexture===!0&&we.getTransfer(D.map.colorSpace)===Ve,decodeVideoTextureEmissive:Gt&&D.emissiveMap.isVideoTexture===!0&&we.getTransfer(D.emissiveMap.colorSpace)===Ve,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===va,flipSided:D.side===Wn,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:jt&&D.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&D.extensions.multiDraw===!0||At)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return He.vertexUv1s=m.has(1),He.vertexUv2s=m.has(2),He.vertexUv3s=m.has(3),m.clear(),He}function v(D){const R=[];if(D.shaderID?R.push(D.shaderID):(R.push(D.customVertexShaderID),R.push(D.customFragmentShaderID)),D.defines!==void 0)for(const G in D.defines)R.push(G),R.push(D.defines[G]);return D.isRawShaderMaterial===!1&&(U(R,D),N(R,D),R.push(o.outputColorSpace)),R.push(D.customProgramCacheKey),R.join()}function U(D,R){D.push(R.precision),D.push(R.outputColorSpace),D.push(R.envMapMode),D.push(R.envMapCubeUVHeight),D.push(R.mapUv),D.push(R.alphaMapUv),D.push(R.lightMapUv),D.push(R.aoMapUv),D.push(R.bumpMapUv),D.push(R.normalMapUv),D.push(R.displacementMapUv),D.push(R.emissiveMapUv),D.push(R.metalnessMapUv),D.push(R.roughnessMapUv),D.push(R.anisotropyMapUv),D.push(R.clearcoatMapUv),D.push(R.clearcoatNormalMapUv),D.push(R.clearcoatRoughnessMapUv),D.push(R.iridescenceMapUv),D.push(R.iridescenceThicknessMapUv),D.push(R.sheenColorMapUv),D.push(R.sheenRoughnessMapUv),D.push(R.specularMapUv),D.push(R.specularColorMapUv),D.push(R.specularIntensityMapUv),D.push(R.transmissionMapUv),D.push(R.thicknessMapUv),D.push(R.combine),D.push(R.fogExp2),D.push(R.sizeAttenuation),D.push(R.morphTargetsCount),D.push(R.morphAttributeCount),D.push(R.numDirLights),D.push(R.numPointLights),D.push(R.numSpotLights),D.push(R.numSpotLightMaps),D.push(R.numHemiLights),D.push(R.numRectAreaLights),D.push(R.numDirLightShadows),D.push(R.numPointLightShadows),D.push(R.numSpotLightShadows),D.push(R.numSpotLightShadowsWithMaps),D.push(R.numLightProbes),D.push(R.shadowMapType),D.push(R.toneMapping),D.push(R.numClippingPlanes),D.push(R.numClipIntersection),D.push(R.depthPacking)}function N(D,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),R.gradientMap&&d.enable(22),D.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reversedDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),D.push(d.mask)}function A(D){const R=b[D.type];let G;if(R){const W=qi[R];G=BE.clone(W.uniforms)}else G=D.uniforms;return G}function I(D,R){let G;for(let W=0,lt=S.length;W<lt;W++){const ht=S[W];if(ht.cacheKey===R){G=ht,++G.usedTimes;break}}return G===void 0&&(G=new hR(o,R,D,f),S.push(G)),G}function P(D){if(--D.usedTimes===0){const R=S.indexOf(D);S[R]=S[S.length-1],S.pop(),D.destroy()}}function L(D){_.remove(D)}function F(){_.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:A,acquireProgram:I,releaseProgram:P,releaseShaderCache:L,programs:S,dispose:F}}function _R(){let o=new WeakMap;function e(h){return o.has(h)}function a(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function u(h,d,_){o.get(h)[d]=_}function f(){o=new WeakMap}return{has:e,get:a,remove:r,update:u,dispose:f}}function vR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function J0(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function $0(){const o=[];let e=0;const a=[],r=[],u=[];function f(){e=0,a.length=0,r.length=0,u.length=0}function h(p,y,M,b,w,x){let v=o[e];return v===void 0?(v={id:p.id,object:p,geometry:y,material:M,groupOrder:b,renderOrder:p.renderOrder,z:w,group:x},o[e]=v):(v.id=p.id,v.object=p,v.geometry=y,v.material=M,v.groupOrder=b,v.renderOrder=p.renderOrder,v.z=w,v.group=x),e++,v}function d(p,y,M,b,w,x){const v=h(p,y,M,b,w,x);M.transmission>0?r.push(v):M.transparent===!0?u.push(v):a.push(v)}function _(p,y,M,b,w,x){const v=h(p,y,M,b,w,x);M.transmission>0?r.unshift(v):M.transparent===!0?u.unshift(v):a.unshift(v)}function m(p,y){a.length>1&&a.sort(p||vR),r.length>1&&r.sort(y||J0),u.length>1&&u.sort(y||J0)}function S(){for(let p=e,y=o.length;p<y;p++){const M=o[p];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:a,transmissive:r,transparent:u,init:f,push:d,unshift:_,finish:S,sort:m}}function SR(){let o=new WeakMap;function e(r,u){const f=o.get(r);let h;return f===void 0?(h=new $0,o.set(r,[h])):u>=f.length?(h=new $0,f.push(h)):h=f[u],h}function a(){o=new WeakMap}return{get:e,dispose:a}}function yR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let a;switch(e.type){case"DirectionalLight":a={direction:new K,color:new De};break;case"SpotLight":a={position:new K,direction:new K,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new K,color:new De,distance:0,decay:0};break;case"HemisphereLight":a={direction:new K,skyColor:new De,groundColor:new De};break;case"RectAreaLight":a={color:new De,position:new K,halfWidth:new K,halfHeight:new K};break}return o[e.id]=a,a}}}function xR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let a;switch(e.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=a,a}}}let MR=0;function ER(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function TR(o){const e=new yR,a=xR(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new K);const u=new K,f=new tn,h=new tn;function d(m){let S=0,p=0,y=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let M=0,b=0,w=0,x=0,v=0,U=0,N=0,A=0,I=0,P=0,L=0;m.sort(ER);for(let D=0,R=m.length;D<R;D++){const G=m[D],W=G.color,lt=G.intensity,ht=G.distance,ut=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)S+=W.r*lt,p+=W.g*lt,y+=W.b*lt;else if(G.isLightProbe){for(let k=0;k<9;k++)r.probe[k].addScaledVector(G.sh.coefficients[k],lt);L++}else if(G.isDirectionalLight){const k=e.get(G);if(k.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const rt=G.shadow,Q=a.get(G);Q.shadowIntensity=rt.intensity,Q.shadowBias=rt.bias,Q.shadowNormalBias=rt.normalBias,Q.shadowRadius=rt.radius,Q.shadowMapSize=rt.mapSize,r.directionalShadow[M]=Q,r.directionalShadowMap[M]=ut,r.directionalShadowMatrix[M]=G.shadow.matrix,U++}r.directional[M]=k,M++}else if(G.isSpotLight){const k=e.get(G);k.position.setFromMatrixPosition(G.matrixWorld),k.color.copy(W).multiplyScalar(lt),k.distance=ht,k.coneCos=Math.cos(G.angle),k.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),k.decay=G.decay,r.spot[w]=k;const rt=G.shadow;if(G.map&&(r.spotLightMap[I]=G.map,I++,rt.updateMatrices(G),G.castShadow&&P++),r.spotLightMatrix[w]=rt.matrix,G.castShadow){const Q=a.get(G);Q.shadowIntensity=rt.intensity,Q.shadowBias=rt.bias,Q.shadowNormalBias=rt.normalBias,Q.shadowRadius=rt.radius,Q.shadowMapSize=rt.mapSize,r.spotShadow[w]=Q,r.spotShadowMap[w]=ut,A++}w++}else if(G.isRectAreaLight){const k=e.get(G);k.color.copy(W).multiplyScalar(lt),k.halfWidth.set(G.width*.5,0,0),k.halfHeight.set(0,G.height*.5,0),r.rectArea[x]=k,x++}else if(G.isPointLight){const k=e.get(G);if(k.color.copy(G.color).multiplyScalar(G.intensity),k.distance=G.distance,k.decay=G.decay,G.castShadow){const rt=G.shadow,Q=a.get(G);Q.shadowIntensity=rt.intensity,Q.shadowBias=rt.bias,Q.shadowNormalBias=rt.normalBias,Q.shadowRadius=rt.radius,Q.shadowMapSize=rt.mapSize,Q.shadowCameraNear=rt.camera.near,Q.shadowCameraFar=rt.camera.far,r.pointShadow[b]=Q,r.pointShadowMap[b]=ut,r.pointShadowMatrix[b]=G.shadow.matrix,N++}r.point[b]=k,b++}else if(G.isHemisphereLight){const k=e.get(G);k.skyColor.copy(G.color).multiplyScalar(lt),k.groundColor.copy(G.groundColor).multiplyScalar(lt),r.hemi[v]=k,v++}}x>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Bt.LTC_FLOAT_1,r.rectAreaLTC2=Bt.LTC_FLOAT_2):(r.rectAreaLTC1=Bt.LTC_HALF_1,r.rectAreaLTC2=Bt.LTC_HALF_2)),r.ambient[0]=S,r.ambient[1]=p,r.ambient[2]=y;const F=r.hash;(F.directionalLength!==M||F.pointLength!==b||F.spotLength!==w||F.rectAreaLength!==x||F.hemiLength!==v||F.numDirectionalShadows!==U||F.numPointShadows!==N||F.numSpotShadows!==A||F.numSpotMaps!==I||F.numLightProbes!==L)&&(r.directional.length=M,r.spot.length=w,r.rectArea.length=x,r.point.length=b,r.hemi.length=v,r.directionalShadow.length=U,r.directionalShadowMap.length=U,r.pointShadow.length=N,r.pointShadowMap.length=N,r.spotShadow.length=A,r.spotShadowMap.length=A,r.directionalShadowMatrix.length=U,r.pointShadowMatrix.length=N,r.spotLightMatrix.length=A+I-P,r.spotLightMap.length=I,r.numSpotLightShadowsWithMaps=P,r.numLightProbes=L,F.directionalLength=M,F.pointLength=b,F.spotLength=w,F.rectAreaLength=x,F.hemiLength=v,F.numDirectionalShadows=U,F.numPointShadows=N,F.numSpotShadows=A,F.numSpotMaps=I,F.numLightProbes=L,r.version=MR++)}function _(m,S){let p=0,y=0,M=0,b=0,w=0;const x=S.matrixWorldInverse;for(let v=0,U=m.length;v<U;v++){const N=m[v];if(N.isDirectionalLight){const A=r.directional[p];A.direction.setFromMatrixPosition(N.matrixWorld),u.setFromMatrixPosition(N.target.matrixWorld),A.direction.sub(u),A.direction.transformDirection(x),p++}else if(N.isSpotLight){const A=r.spot[M];A.position.setFromMatrixPosition(N.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(N.matrixWorld),u.setFromMatrixPosition(N.target.matrixWorld),A.direction.sub(u),A.direction.transformDirection(x),M++}else if(N.isRectAreaLight){const A=r.rectArea[b];A.position.setFromMatrixPosition(N.matrixWorld),A.position.applyMatrix4(x),h.identity(),f.copy(N.matrixWorld),f.premultiply(x),h.extractRotation(f),A.halfWidth.set(N.width*.5,0,0),A.halfHeight.set(0,N.height*.5,0),A.halfWidth.applyMatrix4(h),A.halfHeight.applyMatrix4(h),b++}else if(N.isPointLight){const A=r.point[y];A.position.setFromMatrixPosition(N.matrixWorld),A.position.applyMatrix4(x),y++}else if(N.isHemisphereLight){const A=r.hemi[w];A.direction.setFromMatrixPosition(N.matrixWorld),A.direction.transformDirection(x),w++}}}return{setup:d,setupView:_,state:r}}function tS(o){const e=new TR(o),a=[],r=[];function u(S){m.camera=S,a.length=0,r.length=0}function f(S){a.push(S)}function h(S){r.push(S)}function d(){e.setup(a)}function _(S){e.setupView(a,S)}const m={lightsArray:a,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:u,state:m,setupLights:d,setupLightsView:_,pushLight:f,pushShadow:h}}function bR(o){let e=new WeakMap;function a(u,f=0){const h=e.get(u);let d;return h===void 0?(d=new tS(o),e.set(u,[d])):f>=h.length?(d=new tS(o),h.push(d)):d=h[f],d}function r(){e=new WeakMap}return{get:a,dispose:r}}const AR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RR=`uniform sampler2D shadow_pass;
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
}`;function CR(o,e,a){let r=new Op;const u=new Ee,f=new Ee,h=new Xe,d=new KE({depthPacking:lE}),_=new QE,m={},S=a.maxTextureSize,p={[as]:Wn,[Wn]:as,[va]:va},y=new ss({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:AR,fragmentShader:RR}),M=y.clone();M.defines.HORIZONTAL_PASS=1;const b=new Zn;b.setAttribute("position",new Ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new gn(b,y),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nS;let v=this.type;this.render=function(P,L,F){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||P.length===0)return;const D=o.getRenderTarget(),R=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),W=o.state;W.setBlending(ns),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const lt=v!==_a&&this.type===_a,ht=v===_a&&this.type!==_a;for(let ut=0,k=P.length;ut<k;ut++){const rt=P[ut],Q=rt.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;u.copy(Q.mapSize);const vt=Q.getFrameExtents();if(u.multiply(vt),f.copy(Q.mapSize),(u.x>S||u.y>S)&&(u.x>S&&(f.x=Math.floor(S/vt.x),u.x=f.x*vt.x,Q.mapSize.x=f.x),u.y>S&&(f.y=Math.floor(S/vt.y),u.y=f.y*vt.y,Q.mapSize.y=f.y)),Q.map===null||lt===!0||ht===!0){const St=this.type!==_a?{minFilter:Ni,magFilter:Ni}:{};Q.map!==null&&Q.map.dispose(),Q.map=new ks(u.x,u.y,St),Q.map.texture.name=rt.name+".shadowMap",Q.camera.updateProjectionMatrix()}o.setRenderTarget(Q.map),o.clear();const q=Q.getViewportCount();for(let St=0;St<q;St++){const Ot=Q.getViewport(St);h.set(f.x*Ot.x,f.y*Ot.y,f.x*Ot.z,f.y*Ot.w),W.viewport(h),Q.updateMatrices(rt,St),r=Q.getFrustum(),A(L,F,Q.camera,rt,this.type)}Q.isPointLightShadow!==!0&&this.type===_a&&U(Q,F),Q.needsUpdate=!1}v=this.type,x.needsUpdate=!1,o.setRenderTarget(D,R,G)};function U(P,L){const F=e.update(w);y.defines.VSM_SAMPLES!==P.blurSamples&&(y.defines.VSM_SAMPLES=P.blurSamples,M.defines.VSM_SAMPLES=P.blurSamples,y.needsUpdate=!0,M.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new ks(u.x,u.y)),y.uniforms.shadow_pass.value=P.map.texture,y.uniforms.resolution.value=P.mapSize,y.uniforms.radius.value=P.radius,o.setRenderTarget(P.mapPass),o.clear(),o.renderBufferDirect(L,null,F,y,w,null),M.uniforms.shadow_pass.value=P.mapPass.texture,M.uniforms.resolution.value=P.mapSize,M.uniforms.radius.value=P.radius,o.setRenderTarget(P.map),o.clear(),o.renderBufferDirect(L,null,F,M,w,null)}function N(P,L,F,D){let R=null;const G=F.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(G!==void 0)R=G;else if(R=F.isPointLight===!0?_:d,o.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const W=R.uuid,lt=L.uuid;let ht=m[W];ht===void 0&&(ht={},m[W]=ht);let ut=ht[lt];ut===void 0&&(ut=R.clone(),ht[lt]=ut,L.addEventListener("dispose",I)),R=ut}if(R.visible=L.visible,R.wireframe=L.wireframe,D===_a?R.side=L.shadowSide!==null?L.shadowSide:L.side:R.side=L.shadowSide!==null?L.shadowSide:p[L.side],R.alphaMap=L.alphaMap,R.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,R.map=L.map,R.clipShadows=L.clipShadows,R.clippingPlanes=L.clippingPlanes,R.clipIntersection=L.clipIntersection,R.displacementMap=L.displacementMap,R.displacementScale=L.displacementScale,R.displacementBias=L.displacementBias,R.wireframeLinewidth=L.wireframeLinewidth,R.linewidth=L.linewidth,F.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const W=o.properties.get(R);W.light=F}return R}function A(P,L,F,D,R){if(P.visible===!1)return;if(P.layers.test(L.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&R===_a)&&(!P.frustumCulled||r.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,P.matrixWorld);const lt=e.update(P),ht=P.material;if(Array.isArray(ht)){const ut=lt.groups;for(let k=0,rt=ut.length;k<rt;k++){const Q=ut[k],vt=ht[Q.materialIndex];if(vt&&vt.visible){const q=N(P,vt,D,R);P.onBeforeShadow(o,P,L,F,lt,q,Q),o.renderBufferDirect(F,null,lt,q,P,Q),P.onAfterShadow(o,P,L,F,lt,q,Q)}}}else if(ht.visible){const ut=N(P,ht,D,R);P.onBeforeShadow(o,P,L,F,lt,ut,null),o.renderBufferDirect(F,null,lt,ut,P,null),P.onAfterShadow(o,P,L,F,lt,ut,null)}}const W=P.children;for(let lt=0,ht=W.length;lt<ht;lt++)A(W[lt],L,F,D,R)}function I(P){P.target.removeEventListener("dispose",I);for(const F in m){const D=m[F],R=P.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}const wR={[Id]:Bd,[Fd]:Vd,[Hd]:Xd,[jr]:Gd,[Bd]:Id,[Vd]:Fd,[Xd]:Hd,[Gd]:jr};function DR(o,e){function a(){let X=!1;const Rt=new Xe;let Dt=null;const Xt=new Xe(0,0,0,0);return{setMask:function(Et){Dt!==Et&&!X&&(o.colorMask(Et,Et,Et,Et),Dt=Et)},setLocked:function(Et){X=Et},setClear:function(Et,_t,jt,ue,He){He===!0&&(Et*=ue,_t*=ue,jt*=ue),Rt.set(Et,_t,jt,ue),Xt.equals(Rt)===!1&&(o.clearColor(Et,_t,jt,ue),Xt.copy(Rt))},reset:function(){X=!1,Dt=null,Xt.set(-1,0,0,0)}}}function r(){let X=!1,Rt=!1,Dt=null,Xt=null,Et=null;return{setReversed:function(_t){if(Rt!==_t){const jt=e.get("EXT_clip_control");_t?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),Rt=_t;const ue=Et;Et=null,this.setClear(ue)}},getReversed:function(){return Rt},setTest:function(_t){_t?at(o.DEPTH_TEST):xt(o.DEPTH_TEST)},setMask:function(_t){Dt!==_t&&!X&&(o.depthMask(_t),Dt=_t)},setFunc:function(_t){if(Rt&&(_t=wR[_t]),Xt!==_t){switch(_t){case Id:o.depthFunc(o.NEVER);break;case Bd:o.depthFunc(o.ALWAYS);break;case Fd:o.depthFunc(o.LESS);break;case jr:o.depthFunc(o.LEQUAL);break;case Hd:o.depthFunc(o.EQUAL);break;case Gd:o.depthFunc(o.GEQUAL);break;case Vd:o.depthFunc(o.GREATER);break;case Xd:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Xt=_t}},setLocked:function(_t){X=_t},setClear:function(_t){Et!==_t&&(Rt&&(_t=1-_t),o.clearDepth(_t),Et=_t)},reset:function(){X=!1,Dt=null,Xt=null,Et=null,Rt=!1}}}function u(){let X=!1,Rt=null,Dt=null,Xt=null,Et=null,_t=null,jt=null,ue=null,He=null;return{setTest:function(ye){X||(ye?at(o.STENCIL_TEST):xt(o.STENCIL_TEST))},setMask:function(ye){Rt!==ye&&!X&&(o.stencilMask(ye),Rt=ye)},setFunc:function(ye,Je,dn){(Dt!==ye||Xt!==Je||Et!==dn)&&(o.stencilFunc(ye,Je,dn),Dt=ye,Xt=Je,Et=dn)},setOp:function(ye,Je,dn){(_t!==ye||jt!==Je||ue!==dn)&&(o.stencilOp(ye,Je,dn),_t=ye,jt=Je,ue=dn)},setLocked:function(ye){X=ye},setClear:function(ye){He!==ye&&(o.clearStencil(ye),He=ye)},reset:function(){X=!1,Rt=null,Dt=null,Xt=null,Et=null,_t=null,jt=null,ue=null,He=null}}}const f=new a,h=new r,d=new u,_=new WeakMap,m=new WeakMap;let S={},p={},y=new WeakMap,M=[],b=null,w=!1,x=null,v=null,U=null,N=null,A=null,I=null,P=null,L=new De(0,0,0),F=0,D=!1,R=null,G=null,W=null,lt=null,ht=null;const ut=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,rt=0;const Q=o.getParameter(o.VERSION);Q.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(Q)[1]),k=rt>=1):Q.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),k=rt>=2);let vt=null,q={};const St=o.getParameter(o.SCISSOR_BOX),Ot=o.getParameter(o.VIEWPORT),Ft=new Xe().fromArray(St),B=new Xe().fromArray(Ot);function ot(X,Rt,Dt,Xt){const Et=new Uint8Array(4),_t=o.createTexture();o.bindTexture(X,_t),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let jt=0;jt<Dt;jt++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(Rt,0,o.RGBA,1,1,Xt,0,o.RGBA,o.UNSIGNED_BYTE,Et):o.texImage2D(Rt+jt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Et);return _t}const J={};J[o.TEXTURE_2D]=ot(o.TEXTURE_2D,o.TEXTURE_2D,1),J[o.TEXTURE_CUBE_MAP]=ot(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[o.TEXTURE_2D_ARRAY]=ot(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),J[o.TEXTURE_3D]=ot(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),at(o.DEPTH_TEST),h.setFunc(jr),Jt(!1),Lt(e0),at(o.CULL_FACE),Fe(ns);function at(X){S[X]!==!0&&(o.enable(X),S[X]=!0)}function xt(X){S[X]!==!1&&(o.disable(X),S[X]=!1)}function Nt(X,Rt){return p[X]!==Rt?(o.bindFramebuffer(X,Rt),p[X]=Rt,X===o.DRAW_FRAMEBUFFER&&(p[o.FRAMEBUFFER]=Rt),X===o.FRAMEBUFFER&&(p[o.DRAW_FRAMEBUFFER]=Rt),!0):!1}function At(X,Rt){let Dt=M,Xt=!1;if(X){Dt=y.get(Rt),Dt===void 0&&(Dt=[],y.set(Rt,Dt));const Et=X.textures;if(Dt.length!==Et.length||Dt[0]!==o.COLOR_ATTACHMENT0){for(let _t=0,jt=Et.length;_t<jt;_t++)Dt[_t]=o.COLOR_ATTACHMENT0+_t;Dt.length=Et.length,Xt=!0}}else Dt[0]!==o.BACK&&(Dt[0]=o.BACK,Xt=!0);Xt&&o.drawBuffers(Dt)}function Mt(X){return b!==X?(o.useProgram(X),b=X,!0):!1}const Wt={[Bs]:o.FUNC_ADD,[OM]:o.FUNC_SUBTRACT,[PM]:o.FUNC_REVERSE_SUBTRACT};Wt[zM]=o.MIN,Wt[IM]=o.MAX;const H={[BM]:o.ZERO,[FM]:o.ONE,[HM]:o.SRC_COLOR,[Pd]:o.SRC_ALPHA,[YM]:o.SRC_ALPHA_SATURATE,[kM]:o.DST_COLOR,[VM]:o.DST_ALPHA,[GM]:o.ONE_MINUS_SRC_COLOR,[zd]:o.ONE_MINUS_SRC_ALPHA,[qM]:o.ONE_MINUS_DST_COLOR,[XM]:o.ONE_MINUS_DST_ALPHA,[WM]:o.CONSTANT_COLOR,[jM]:o.ONE_MINUS_CONSTANT_COLOR,[ZM]:o.CONSTANT_ALPHA,[KM]:o.ONE_MINUS_CONSTANT_ALPHA};function Fe(X,Rt,Dt,Xt,Et,_t,jt,ue,He,ye){if(X===ns){w===!0&&(xt(o.BLEND),w=!1);return}if(w===!1&&(at(o.BLEND),w=!0),X!==LM){if(X!==x||ye!==D){if((v!==Bs||A!==Bs)&&(o.blendEquation(o.FUNC_ADD),v=Bs,A=Bs),ye)switch(X){case Yr:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case n0:o.blendFunc(o.ONE,o.ONE);break;case i0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case a0:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Yr:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case n0:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case i0:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case a0:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}U=null,N=null,I=null,P=null,L.set(0,0,0),F=0,x=X,D=ye}return}Et=Et||Rt,_t=_t||Dt,jt=jt||Xt,(Rt!==v||Et!==A)&&(o.blendEquationSeparate(Wt[Rt],Wt[Et]),v=Rt,A=Et),(Dt!==U||Xt!==N||_t!==I||jt!==P)&&(o.blendFuncSeparate(H[Dt],H[Xt],H[_t],H[jt]),U=Dt,N=Xt,I=_t,P=jt),(ue.equals(L)===!1||He!==F)&&(o.blendColor(ue.r,ue.g,ue.b,He),L.copy(ue),F=He),x=X,D=!1}function re(X,Rt){X.side===va?xt(o.CULL_FACE):at(o.CULL_FACE);let Dt=X.side===Wn;Rt&&(Dt=!Dt),Jt(Dt),X.blending===Yr&&X.transparent===!1?Fe(ns):Fe(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),h.setFunc(X.depthFunc),h.setTest(X.depthTest),h.setMask(X.depthWrite),f.setMask(X.colorWrite);const Xt=X.stencilWrite;d.setTest(Xt),Xt&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Gt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?at(o.SAMPLE_ALPHA_TO_COVERAGE):xt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(X){R!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),R=X)}function Lt(X){X!==DM?(at(o.CULL_FACE),X!==G&&(X===e0?o.cullFace(o.BACK):X===NM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):xt(o.CULL_FACE),G=X}function ae(X){X!==W&&(k&&o.lineWidth(X),W=X)}function Gt(X,Rt,Dt){X?(at(o.POLYGON_OFFSET_FILL),(lt!==Rt||ht!==Dt)&&(o.polygonOffset(Rt,Dt),lt=Rt,ht=Dt)):xt(o.POLYGON_OFFSET_FILL)}function oe(X){X?at(o.SCISSOR_TEST):xt(o.SCISSOR_TEST)}function ke(X){X===void 0&&(X=o.TEXTURE0+ut-1),vt!==X&&(o.activeTexture(X),vt=X)}function Ye(X,Rt,Dt){Dt===void 0&&(vt===null?Dt=o.TEXTURE0+ut-1:Dt=vt);let Xt=q[Dt];Xt===void 0&&(Xt={type:void 0,texture:void 0},q[Dt]=Xt),(Xt.type!==X||Xt.texture!==Rt)&&(vt!==Dt&&(o.activeTexture(Dt),vt=Dt),o.bindTexture(X,Rt||J[X]),Xt.type=X,Xt.texture=Rt)}function O(){const X=q[vt];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function T(){try{o.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function it(){try{o.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function mt(){try{o.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function yt(){try{o.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function dt(){try{o.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function kt(){try{o.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ct(){try{o.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Zt(){try{o.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Qt(){try{o.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function bt(){try{o.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pt(X){Ft.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),Ft.copy(X))}function ie(X){B.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),B.copy(X))}function Kt(X,Rt){let Dt=m.get(Rt);Dt===void 0&&(Dt=new WeakMap,m.set(Rt,Dt));let Xt=Dt.get(X);Xt===void 0&&(Xt=o.getUniformBlockIndex(Rt,X.name),Dt.set(X,Xt))}function zt(X,Rt){const Xt=m.get(Rt).get(X);_.get(Rt)!==Xt&&(o.uniformBlockBinding(Rt,Xt,X.__bindingPointIndex),_.set(Rt,Xt))}function ce(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),S={},vt=null,q={},p={},y=new WeakMap,M=[],b=null,w=!1,x=null,v=null,U=null,N=null,A=null,I=null,P=null,L=new De(0,0,0),F=0,D=!1,R=null,G=null,W=null,lt=null,ht=null,Ft.set(0,0,o.canvas.width,o.canvas.height),B.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:at,disable:xt,bindFramebuffer:Nt,drawBuffers:At,useProgram:Mt,setBlending:Fe,setMaterial:re,setFlipSided:Jt,setCullFace:Lt,setLineWidth:ae,setPolygonOffset:Gt,setScissorTest:oe,activeTexture:ke,bindTexture:Ye,unbindTexture:O,compressedTexImage2D:T,compressedTexImage3D:it,texImage2D:Qt,texImage3D:bt,updateUBOMapping:Kt,uniformBlockBinding:zt,texStorage2D:Ct,texStorage3D:Zt,texSubImage2D:mt,texSubImage3D:yt,compressedTexSubImage2D:dt,compressedTexSubImage3D:kt,scissor:Pt,viewport:ie,reset:ce}}function NR(o,e,a,r,u,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,_=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Ee,S=new WeakMap;let p;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(O,T){return M?new OffscreenCanvas(O,T):pc("canvas")}function w(O,T,it){let mt=1;const yt=Ye(O);if((yt.width>it||yt.height>it)&&(mt=it/Math.max(yt.width,yt.height)),mt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const dt=Math.floor(mt*yt.width),kt=Math.floor(mt*yt.height);p===void 0&&(p=b(dt,kt));const Ct=T?b(dt,kt):p;return Ct.width=dt,Ct.height=kt,Ct.getContext("2d").drawImage(O,0,0,dt,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+dt+"x"+kt+")."),Ct}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),O;return O}function x(O){return O.generateMipmaps}function v(O){o.generateMipmap(O)}function U(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(O,T,it,mt,yt=!1){if(O!==null){if(o[O]!==void 0)return o[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let dt=T;if(T===o.RED&&(it===o.FLOAT&&(dt=o.R32F),it===o.HALF_FLOAT&&(dt=o.R16F),it===o.UNSIGNED_BYTE&&(dt=o.R8)),T===o.RED_INTEGER&&(it===o.UNSIGNED_BYTE&&(dt=o.R8UI),it===o.UNSIGNED_SHORT&&(dt=o.R16UI),it===o.UNSIGNED_INT&&(dt=o.R32UI),it===o.BYTE&&(dt=o.R8I),it===o.SHORT&&(dt=o.R16I),it===o.INT&&(dt=o.R32I)),T===o.RG&&(it===o.FLOAT&&(dt=o.RG32F),it===o.HALF_FLOAT&&(dt=o.RG16F),it===o.UNSIGNED_BYTE&&(dt=o.RG8)),T===o.RG_INTEGER&&(it===o.UNSIGNED_BYTE&&(dt=o.RG8UI),it===o.UNSIGNED_SHORT&&(dt=o.RG16UI),it===o.UNSIGNED_INT&&(dt=o.RG32UI),it===o.BYTE&&(dt=o.RG8I),it===o.SHORT&&(dt=o.RG16I),it===o.INT&&(dt=o.RG32I)),T===o.RGB_INTEGER&&(it===o.UNSIGNED_BYTE&&(dt=o.RGB8UI),it===o.UNSIGNED_SHORT&&(dt=o.RGB16UI),it===o.UNSIGNED_INT&&(dt=o.RGB32UI),it===o.BYTE&&(dt=o.RGB8I),it===o.SHORT&&(dt=o.RGB16I),it===o.INT&&(dt=o.RGB32I)),T===o.RGBA_INTEGER&&(it===o.UNSIGNED_BYTE&&(dt=o.RGBA8UI),it===o.UNSIGNED_SHORT&&(dt=o.RGBA16UI),it===o.UNSIGNED_INT&&(dt=o.RGBA32UI),it===o.BYTE&&(dt=o.RGBA8I),it===o.SHORT&&(dt=o.RGBA16I),it===o.INT&&(dt=o.RGBA32I)),T===o.RGB&&(it===o.UNSIGNED_INT_5_9_9_9_REV&&(dt=o.RGB9_E5),it===o.UNSIGNED_INT_10F_11F_11F_REV&&(dt=o.R11F_G11F_B10F)),T===o.RGBA){const kt=yt?hc:we.getTransfer(mt);it===o.FLOAT&&(dt=o.RGBA32F),it===o.HALF_FLOAT&&(dt=o.RGBA16F),it===o.UNSIGNED_BYTE&&(dt=kt===Ve?o.SRGB8_ALPHA8:o.RGBA8),it===o.UNSIGNED_SHORT_4_4_4_4&&(dt=o.RGBA4),it===o.UNSIGNED_SHORT_5_5_5_1&&(dt=o.RGB5_A1)}return(dt===o.R16F||dt===o.R32F||dt===o.RG16F||dt===o.RG32F||dt===o.RGBA16F||dt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),dt}function A(O,T){let it;return O?T===null||T===Xs||T===sl?it=o.DEPTH24_STENCIL8:T===Sa?it=o.DEPTH32F_STENCIL8:T===al&&(it=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Xs||T===sl?it=o.DEPTH_COMPONENT24:T===Sa?it=o.DEPTH_COMPONENT32F:T===al&&(it=o.DEPTH_COMPONENT16),it}function I(O,T){return x(O)===!0||O.isFramebufferTexture&&O.minFilter!==Ni&&O.minFilter!==Yi?Math.log2(Math.max(T.width,T.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?T.mipmaps.length:1}function P(O){const T=O.target;T.removeEventListener("dispose",P),F(T),T.isVideoTexture&&S.delete(T)}function L(O){const T=O.target;T.removeEventListener("dispose",L),R(T)}function F(O){const T=r.get(O);if(T.__webglInit===void 0)return;const it=O.source,mt=y.get(it);if(mt){const yt=mt[T.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&D(O),Object.keys(mt).length===0&&y.delete(it)}r.remove(O)}function D(O){const T=r.get(O);o.deleteTexture(T.__webglTexture);const it=O.source,mt=y.get(it);delete mt[T.__cacheKey],h.memory.textures--}function R(O){const T=r.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),r.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(T.__webglFramebuffer[mt]))for(let yt=0;yt<T.__webglFramebuffer[mt].length;yt++)o.deleteFramebuffer(T.__webglFramebuffer[mt][yt]);else o.deleteFramebuffer(T.__webglFramebuffer[mt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[mt])}else{if(Array.isArray(T.__webglFramebuffer))for(let mt=0;mt<T.__webglFramebuffer.length;mt++)o.deleteFramebuffer(T.__webglFramebuffer[mt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let mt=0;mt<T.__webglColorRenderbuffer.length;mt++)T.__webglColorRenderbuffer[mt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[mt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const it=O.textures;for(let mt=0,yt=it.length;mt<yt;mt++){const dt=r.get(it[mt]);dt.__webglTexture&&(o.deleteTexture(dt.__webglTexture),h.memory.textures--),r.remove(it[mt])}r.remove(O)}let G=0;function W(){G=0}function lt(){const O=G;return O>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+u.maxTextures),G+=1,O}function ht(O){const T=[];return T.push(O.wrapS),T.push(O.wrapT),T.push(O.wrapR||0),T.push(O.magFilter),T.push(O.minFilter),T.push(O.anisotropy),T.push(O.internalFormat),T.push(O.format),T.push(O.type),T.push(O.generateMipmaps),T.push(O.premultiplyAlpha),T.push(O.flipY),T.push(O.unpackAlignment),T.push(O.colorSpace),T.join()}function ut(O,T){const it=r.get(O);if(O.isVideoTexture&&oe(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&it.__version!==O.version){const mt=O.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(it,O,T);return}}else O.isExternalTexture&&(it.__webglTexture=O.sourceTexture?O.sourceTexture:null);a.bindTexture(o.TEXTURE_2D,it.__webglTexture,o.TEXTURE0+T)}function k(O,T){const it=r.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&it.__version!==O.version){J(it,O,T);return}a.bindTexture(o.TEXTURE_2D_ARRAY,it.__webglTexture,o.TEXTURE0+T)}function rt(O,T){const it=r.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&it.__version!==O.version){J(it,O,T);return}a.bindTexture(o.TEXTURE_3D,it.__webglTexture,o.TEXTURE0+T)}function Q(O,T){const it=r.get(O);if(O.version>0&&it.__version!==O.version){at(it,O,T);return}a.bindTexture(o.TEXTURE_CUBE_MAP,it.__webglTexture,o.TEXTURE0+T)}const vt={[Yd]:o.REPEAT,[Hs]:o.CLAMP_TO_EDGE,[Wd]:o.MIRRORED_REPEAT},q={[Ni]:o.NEAREST,[rE]:o.NEAREST_MIPMAP_NEAREST,[Bu]:o.NEAREST_MIPMAP_LINEAR,[Yi]:o.LINEAR,[td]:o.LINEAR_MIPMAP_NEAREST,[Gs]:o.LINEAR_MIPMAP_LINEAR},St={[cE]:o.NEVER,[gE]:o.ALWAYS,[fE]:o.LESS,[pS]:o.LEQUAL,[hE]:o.EQUAL,[mE]:o.GEQUAL,[dE]:o.GREATER,[pE]:o.NOTEQUAL};function Ot(O,T){if(T.type===Sa&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Yi||T.magFilter===td||T.magFilter===Bu||T.magFilter===Gs||T.minFilter===Yi||T.minFilter===td||T.minFilter===Bu||T.minFilter===Gs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,vt[T.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,vt[T.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,vt[T.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,q[T.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,q[T.minFilter]),T.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,St[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ni||T.minFilter!==Bu&&T.minFilter!==Gs||T.type===Sa&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const it=e.get("EXT_texture_filter_anisotropic");o.texParameterf(O,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,u.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function Ft(O,T){let it=!1;O.__webglInit===void 0&&(O.__webglInit=!0,T.addEventListener("dispose",P));const mt=T.source;let yt=y.get(mt);yt===void 0&&(yt={},y.set(mt,yt));const dt=ht(T);if(dt!==O.__cacheKey){yt[dt]===void 0&&(yt[dt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,it=!0),yt[dt].usedTimes++;const kt=yt[O.__cacheKey];kt!==void 0&&(yt[O.__cacheKey].usedTimes--,kt.usedTimes===0&&D(T)),O.__cacheKey=dt,O.__webglTexture=yt[dt].texture}return it}function B(O,T,it){return Math.floor(Math.floor(O/it)/T)}function ot(O,T,it,mt){const dt=O.updateRanges;if(dt.length===0)a.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,it,mt,T.data);else{dt.sort((bt,Pt)=>bt.start-Pt.start);let kt=0;for(let bt=1;bt<dt.length;bt++){const Pt=dt[kt],ie=dt[bt],Kt=Pt.start+Pt.count,zt=B(ie.start,T.width,4),ce=B(Pt.start,T.width,4);ie.start<=Kt+1&&zt===ce&&B(ie.start+ie.count-1,T.width,4)===zt?Pt.count=Math.max(Pt.count,ie.start+ie.count-Pt.start):(++kt,dt[kt]=ie)}dt.length=kt+1;const Ct=o.getParameter(o.UNPACK_ROW_LENGTH),Zt=o.getParameter(o.UNPACK_SKIP_PIXELS),Qt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let bt=0,Pt=dt.length;bt<Pt;bt++){const ie=dt[bt],Kt=Math.floor(ie.start/4),zt=Math.ceil(ie.count/4),ce=Kt%T.width,X=Math.floor(Kt/T.width),Rt=zt,Dt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,ce),o.pixelStorei(o.UNPACK_SKIP_ROWS,X),a.texSubImage2D(o.TEXTURE_2D,0,ce,X,Rt,Dt,it,mt,T.data)}O.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Ct),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Zt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Qt)}}function J(O,T,it){let mt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(mt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(mt=o.TEXTURE_3D);const yt=Ft(O,T),dt=T.source;a.bindTexture(mt,O.__webglTexture,o.TEXTURE0+it);const kt=r.get(dt);if(dt.version!==kt.__version||yt===!0){a.activeTexture(o.TEXTURE0+it);const Ct=we.getPrimaries(we.workingColorSpace),Zt=T.colorSpace===es?null:we.getPrimaries(T.colorSpace),Qt=T.colorSpace===es||Ct===Zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let bt=w(T.image,!1,u.maxTextureSize);bt=ke(T,bt);const Pt=f.convert(T.format,T.colorSpace),ie=f.convert(T.type);let Kt=N(T.internalFormat,Pt,ie,T.colorSpace,T.isVideoTexture);Ot(mt,T);let zt;const ce=T.mipmaps,X=T.isVideoTexture!==!0,Rt=kt.__version===void 0||yt===!0,Dt=dt.dataReady,Xt=I(T,bt);if(T.isDepthTexture)Kt=A(T.format===ol,T.type),Rt&&(X?a.texStorage2D(o.TEXTURE_2D,1,Kt,bt.width,bt.height):a.texImage2D(o.TEXTURE_2D,0,Kt,bt.width,bt.height,0,Pt,ie,null));else if(T.isDataTexture)if(ce.length>0){X&&Rt&&a.texStorage2D(o.TEXTURE_2D,Xt,Kt,ce[0].width,ce[0].height);for(let Et=0,_t=ce.length;Et<_t;Et++)zt=ce[Et],X?Dt&&a.texSubImage2D(o.TEXTURE_2D,Et,0,0,zt.width,zt.height,Pt,ie,zt.data):a.texImage2D(o.TEXTURE_2D,Et,Kt,zt.width,zt.height,0,Pt,ie,zt.data);T.generateMipmaps=!1}else X?(Rt&&a.texStorage2D(o.TEXTURE_2D,Xt,Kt,bt.width,bt.height),Dt&&ot(T,bt,Pt,ie)):a.texImage2D(o.TEXTURE_2D,0,Kt,bt.width,bt.height,0,Pt,ie,bt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){X&&Rt&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Xt,Kt,ce[0].width,ce[0].height,bt.depth);for(let Et=0,_t=ce.length;Et<_t;Et++)if(zt=ce[Et],T.format!==Di)if(Pt!==null)if(X){if(Dt)if(T.layerUpdates.size>0){const jt=D0(zt.width,zt.height,T.format,T.type);for(const ue of T.layerUpdates){const He=zt.data.subarray(ue*jt/zt.data.BYTES_PER_ELEMENT,(ue+1)*jt/zt.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,ue,zt.width,zt.height,1,Pt,He)}T.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,0,zt.width,zt.height,bt.depth,Pt,zt.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Et,Kt,zt.width,zt.height,bt.depth,0,zt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Dt&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,0,zt.width,zt.height,bt.depth,Pt,ie,zt.data):a.texImage3D(o.TEXTURE_2D_ARRAY,Et,Kt,zt.width,zt.height,bt.depth,0,Pt,ie,zt.data)}else{X&&Rt&&a.texStorage2D(o.TEXTURE_2D,Xt,Kt,ce[0].width,ce[0].height);for(let Et=0,_t=ce.length;Et<_t;Et++)zt=ce[Et],T.format!==Di?Pt!==null?X?Dt&&a.compressedTexSubImage2D(o.TEXTURE_2D,Et,0,0,zt.width,zt.height,Pt,zt.data):a.compressedTexImage2D(o.TEXTURE_2D,Et,Kt,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Dt&&a.texSubImage2D(o.TEXTURE_2D,Et,0,0,zt.width,zt.height,Pt,ie,zt.data):a.texImage2D(o.TEXTURE_2D,Et,Kt,zt.width,zt.height,0,Pt,ie,zt.data)}else if(T.isDataArrayTexture)if(X){if(Rt&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Xt,Kt,bt.width,bt.height,bt.depth),Dt)if(T.layerUpdates.size>0){const Et=D0(bt.width,bt.height,T.format,T.type);for(const _t of T.layerUpdates){const jt=bt.data.subarray(_t*Et/bt.data.BYTES_PER_ELEMENT,(_t+1)*Et/bt.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,_t,bt.width,bt.height,1,Pt,ie,jt)}T.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Pt,ie,bt.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,Kt,bt.width,bt.height,bt.depth,0,Pt,ie,bt.data);else if(T.isData3DTexture)X?(Rt&&a.texStorage3D(o.TEXTURE_3D,Xt,Kt,bt.width,bt.height,bt.depth),Dt&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Pt,ie,bt.data)):a.texImage3D(o.TEXTURE_3D,0,Kt,bt.width,bt.height,bt.depth,0,Pt,ie,bt.data);else if(T.isFramebufferTexture){if(Rt)if(X)a.texStorage2D(o.TEXTURE_2D,Xt,Kt,bt.width,bt.height);else{let Et=bt.width,_t=bt.height;for(let jt=0;jt<Xt;jt++)a.texImage2D(o.TEXTURE_2D,jt,Kt,Et,_t,0,Pt,ie,null),Et>>=1,_t>>=1}}else if(ce.length>0){if(X&&Rt){const Et=Ye(ce[0]);a.texStorage2D(o.TEXTURE_2D,Xt,Kt,Et.width,Et.height)}for(let Et=0,_t=ce.length;Et<_t;Et++)zt=ce[Et],X?Dt&&a.texSubImage2D(o.TEXTURE_2D,Et,0,0,Pt,ie,zt):a.texImage2D(o.TEXTURE_2D,Et,Kt,Pt,ie,zt);T.generateMipmaps=!1}else if(X){if(Rt){const Et=Ye(bt);a.texStorage2D(o.TEXTURE_2D,Xt,Kt,Et.width,Et.height)}Dt&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Pt,ie,bt)}else a.texImage2D(o.TEXTURE_2D,0,Kt,Pt,ie,bt);x(T)&&v(mt),kt.__version=dt.version,T.onUpdate&&T.onUpdate(T)}O.__version=T.version}function at(O,T,it){if(T.image.length!==6)return;const mt=Ft(O,T),yt=T.source;a.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+it);const dt=r.get(yt);if(yt.version!==dt.__version||mt===!0){a.activeTexture(o.TEXTURE0+it);const kt=we.getPrimaries(we.workingColorSpace),Ct=T.colorSpace===es?null:we.getPrimaries(T.colorSpace),Zt=T.colorSpace===es||kt===Ct?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);const Qt=T.isCompressedTexture||T.image[0].isCompressedTexture,bt=T.image[0]&&T.image[0].isDataTexture,Pt=[];for(let _t=0;_t<6;_t++)!Qt&&!bt?Pt[_t]=w(T.image[_t],!0,u.maxCubemapSize):Pt[_t]=bt?T.image[_t].image:T.image[_t],Pt[_t]=ke(T,Pt[_t]);const ie=Pt[0],Kt=f.convert(T.format,T.colorSpace),zt=f.convert(T.type),ce=N(T.internalFormat,Kt,zt,T.colorSpace),X=T.isVideoTexture!==!0,Rt=dt.__version===void 0||mt===!0,Dt=yt.dataReady;let Xt=I(T,ie);Ot(o.TEXTURE_CUBE_MAP,T);let Et;if(Qt){X&&Rt&&a.texStorage2D(o.TEXTURE_CUBE_MAP,Xt,ce,ie.width,ie.height);for(let _t=0;_t<6;_t++){Et=Pt[_t].mipmaps;for(let jt=0;jt<Et.length;jt++){const ue=Et[jt];T.format!==Di?Kt!==null?X?Dt&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt,0,0,ue.width,ue.height,Kt,ue.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt,ce,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Dt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt,0,0,ue.width,ue.height,Kt,zt,ue.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt,ce,ue.width,ue.height,0,Kt,zt,ue.data)}}}else{if(Et=T.mipmaps,X&&Rt){Et.length>0&&Xt++;const _t=Ye(Pt[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,Xt,ce,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(bt){X?Dt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Pt[_t].width,Pt[_t].height,Kt,zt,Pt[_t].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ce,Pt[_t].width,Pt[_t].height,0,Kt,zt,Pt[_t].data);for(let jt=0;jt<Et.length;jt++){const He=Et[jt].image[_t].image;X?Dt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt+1,0,0,He.width,He.height,Kt,zt,He.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt+1,ce,He.width,He.height,0,Kt,zt,He.data)}}else{X?Dt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Kt,zt,Pt[_t]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ce,Kt,zt,Pt[_t]);for(let jt=0;jt<Et.length;jt++){const ue=Et[jt];X?Dt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt+1,0,0,Kt,zt,ue.image[_t]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt+1,ce,Kt,zt,ue.image[_t])}}}x(T)&&v(o.TEXTURE_CUBE_MAP),dt.__version=yt.version,T.onUpdate&&T.onUpdate(T)}O.__version=T.version}function xt(O,T,it,mt,yt,dt){const kt=f.convert(it.format,it.colorSpace),Ct=f.convert(it.type),Zt=N(it.internalFormat,kt,Ct,it.colorSpace),Qt=r.get(T),bt=r.get(it);if(bt.__renderTarget=T,!Qt.__hasExternalTextures){const Pt=Math.max(1,T.width>>dt),ie=Math.max(1,T.height>>dt);yt===o.TEXTURE_3D||yt===o.TEXTURE_2D_ARRAY?a.texImage3D(yt,dt,Zt,Pt,ie,T.depth,0,kt,Ct,null):a.texImage2D(yt,dt,Zt,Pt,ie,0,kt,Ct,null)}a.bindFramebuffer(o.FRAMEBUFFER,O),Gt(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,mt,yt,bt.__webglTexture,0,ae(T)):(yt===o.TEXTURE_2D||yt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,mt,yt,bt.__webglTexture,dt),a.bindFramebuffer(o.FRAMEBUFFER,null)}function Nt(O,T,it){if(o.bindRenderbuffer(o.RENDERBUFFER,O),T.depthBuffer){const mt=T.depthTexture,yt=mt&&mt.isDepthTexture?mt.type:null,dt=A(T.stencilBuffer,yt),kt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ct=ae(T);Gt(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ct,dt,T.width,T.height):it?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ct,dt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,dt,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,kt,o.RENDERBUFFER,O)}else{const mt=T.textures;for(let yt=0;yt<mt.length;yt++){const dt=mt[yt],kt=f.convert(dt.format,dt.colorSpace),Ct=f.convert(dt.type),Zt=N(dt.internalFormat,kt,Ct,dt.colorSpace),Qt=ae(T);it&&Gt(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Qt,Zt,T.width,T.height):Gt(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Qt,Zt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Zt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function At(O,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,O),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=r.get(T.depthTexture);mt.__renderTarget=T,(!mt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ut(T.depthTexture,0);const yt=mt.__webglTexture,dt=ae(T);if(T.depthTexture.format===rl)Gt(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0);else if(T.depthTexture.format===ol)Gt(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function Mt(O){const T=r.get(O),it=O.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==O.depthTexture){const mt=O.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),mt){const yt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,mt.removeEventListener("dispose",yt)};mt.addEventListener("dispose",yt),T.__depthDisposeCallback=yt}T.__boundDepthTexture=mt}if(O.depthTexture&&!T.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");const mt=O.texture.mipmaps;mt&&mt.length>0?At(T.__webglFramebuffer[0],O):At(T.__webglFramebuffer,O)}else if(it){T.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[mt]),T.__webglDepthbuffer[mt]===void 0)T.__webglDepthbuffer[mt]=o.createRenderbuffer(),Nt(T.__webglDepthbuffer[mt],O,!1);else{const yt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer[mt];o.bindRenderbuffer(o.RENDERBUFFER,dt),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,dt)}}else{const mt=O.texture.mipmaps;if(mt&&mt.length>0?a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),Nt(T.__webglDepthbuffer,O,!1);else{const yt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,dt),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,dt)}}a.bindFramebuffer(o.FRAMEBUFFER,null)}function Wt(O,T,it){const mt=r.get(O);T!==void 0&&xt(mt.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),it!==void 0&&Mt(O)}function H(O){const T=O.texture,it=r.get(O),mt=r.get(T);O.addEventListener("dispose",L);const yt=O.textures,dt=O.isWebGLCubeRenderTarget===!0,kt=yt.length>1;if(kt||(mt.__webglTexture===void 0&&(mt.__webglTexture=o.createTexture()),mt.__version=T.version,h.memory.textures++),dt){it.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(T.mipmaps&&T.mipmaps.length>0){it.__webglFramebuffer[Ct]=[];for(let Zt=0;Zt<T.mipmaps.length;Zt++)it.__webglFramebuffer[Ct][Zt]=o.createFramebuffer()}else it.__webglFramebuffer[Ct]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){it.__webglFramebuffer=[];for(let Ct=0;Ct<T.mipmaps.length;Ct++)it.__webglFramebuffer[Ct]=o.createFramebuffer()}else it.__webglFramebuffer=o.createFramebuffer();if(kt)for(let Ct=0,Zt=yt.length;Ct<Zt;Ct++){const Qt=r.get(yt[Ct]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=o.createTexture(),h.memory.textures++)}if(O.samples>0&&Gt(O)===!1){it.__webglMultisampledFramebuffer=o.createFramebuffer(),it.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Ct=0;Ct<yt.length;Ct++){const Zt=yt[Ct];it.__webglColorRenderbuffer[Ct]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,it.__webglColorRenderbuffer[Ct]);const Qt=f.convert(Zt.format,Zt.colorSpace),bt=f.convert(Zt.type),Pt=N(Zt.internalFormat,Qt,bt,Zt.colorSpace,O.isXRRenderTarget===!0),ie=ae(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,ie,Pt,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ct,o.RENDERBUFFER,it.__webglColorRenderbuffer[Ct])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(it.__webglDepthRenderbuffer=o.createRenderbuffer(),Nt(it.__webglDepthRenderbuffer,O,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(dt){a.bindTexture(o.TEXTURE_CUBE_MAP,mt.__webglTexture),Ot(o.TEXTURE_CUBE_MAP,T);for(let Ct=0;Ct<6;Ct++)if(T.mipmaps&&T.mipmaps.length>0)for(let Zt=0;Zt<T.mipmaps.length;Zt++)xt(it.__webglFramebuffer[Ct][Zt],O,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Zt);else xt(it.__webglFramebuffer[Ct],O,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);x(T)&&v(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(kt){for(let Ct=0,Zt=yt.length;Ct<Zt;Ct++){const Qt=yt[Ct],bt=r.get(Qt);let Pt=o.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Pt=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Pt,bt.__webglTexture),Ot(Pt,Qt),xt(it.__webglFramebuffer,O,Qt,o.COLOR_ATTACHMENT0+Ct,Pt,0),x(Qt)&&v(Pt)}a.unbindTexture()}else{let Ct=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ct=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Ct,mt.__webglTexture),Ot(Ct,T),T.mipmaps&&T.mipmaps.length>0)for(let Zt=0;Zt<T.mipmaps.length;Zt++)xt(it.__webglFramebuffer[Zt],O,T,o.COLOR_ATTACHMENT0,Ct,Zt);else xt(it.__webglFramebuffer,O,T,o.COLOR_ATTACHMENT0,Ct,0);x(T)&&v(Ct),a.unbindTexture()}O.depthBuffer&&Mt(O)}function Fe(O){const T=O.textures;for(let it=0,mt=T.length;it<mt;it++){const yt=T[it];if(x(yt)){const dt=U(O),kt=r.get(yt).__webglTexture;a.bindTexture(dt,kt),v(dt),a.unbindTexture()}}}const re=[],Jt=[];function Lt(O){if(O.samples>0){if(Gt(O)===!1){const T=O.textures,it=O.width,mt=O.height;let yt=o.COLOR_BUFFER_BIT;const dt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,kt=r.get(O),Ct=T.length>1;if(Ct)for(let Qt=0;Qt<T.length;Qt++)a.bindFramebuffer(o.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qt,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qt,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer);const Zt=O.texture.mipmaps;Zt&&Zt.length>0?a.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):a.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Qt=0;Qt<T.length;Qt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(yt|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(yt|=o.STENCIL_BUFFER_BIT)),Ct){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,kt.__webglColorRenderbuffer[Qt]);const bt=r.get(T[Qt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,bt,0)}o.blitFramebuffer(0,0,it,mt,0,0,it,mt,yt,o.NEAREST),_===!0&&(re.length=0,Jt.length=0,re.push(o.COLOR_ATTACHMENT0+Qt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(re.push(dt),Jt.push(dt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Jt)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,re))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ct)for(let Qt=0;Qt<T.length;Qt++){a.bindFramebuffer(o.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qt,o.RENDERBUFFER,kt.__webglColorRenderbuffer[Qt]);const bt=r.get(T[Qt]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,kt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Qt,o.TEXTURE_2D,bt,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&_){const T=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function ae(O){return Math.min(u.maxSamples,O.samples)}function Gt(O){const T=r.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function oe(O){const T=h.render.frame;S.get(O)!==T&&(S.set(O,T),O.update())}function ke(O,T){const it=O.colorSpace,mt=O.format,yt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||it!==Qr&&it!==es&&(we.getTransfer(it)===Ve?(mt!==Di||yt!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),T}function Ye(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(m.width=O.naturalWidth||O.width,m.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(m.width=O.displayWidth,m.height=O.displayHeight):(m.width=O.width,m.height=O.height),m}this.allocateTextureUnit=lt,this.resetTextureUnits=W,this.setTexture2D=ut,this.setTexture2DArray=k,this.setTexture3D=rt,this.setTextureCube=Q,this.rebindTextures=Wt,this.setupRenderTarget=H,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=Lt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Gt}function UR(o,e){function a(r,u=es){let f;const h=we.getTransfer(u);if(r===ji)return o.UNSIGNED_BYTE;if(r===Cp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===wp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===oS)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===lS)return o.UNSIGNED_INT_10F_11F_11F_REV;if(r===sS)return o.BYTE;if(r===rS)return o.SHORT;if(r===al)return o.UNSIGNED_SHORT;if(r===Rp)return o.INT;if(r===Xs)return o.UNSIGNED_INT;if(r===Sa)return o.FLOAT;if(r===ul)return o.HALF_FLOAT;if(r===uS)return o.ALPHA;if(r===cS)return o.RGB;if(r===Di)return o.RGBA;if(r===rl)return o.DEPTH_COMPONENT;if(r===ol)return o.DEPTH_STENCIL;if(r===fS)return o.RED;if(r===Dp)return o.RED_INTEGER;if(r===hS)return o.RG;if(r===Np)return o.RG_INTEGER;if(r===Up)return o.RGBA_INTEGER;if(r===oc||r===lc||r===uc||r===cc)if(h===Ve)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===oc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===lc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===uc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===cc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===oc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===lc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===uc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===cc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===jd||r===Zd||r===Kd||r===Qd)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===jd)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Zd)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Kd)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Qd)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Jd||r===$d||r===tp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===Jd||r===$d)return h===Ve?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===tp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ep||r===np||r===ip||r===ap||r===sp||r===rp||r===op||r===lp||r===up||r===cp||r===fp||r===hp||r===dp||r===pp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===ep)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===np)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ip)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ap)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===sp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===rp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===op)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===lp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===up)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===cp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===fp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===hp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===dp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===pp)return h===Ve?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===mp||r===gp||r===_p)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===mp)return h===Ve?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===gp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===_p)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===vp||r===Sp||r===yp||r===xp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===vp)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Sp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===yp)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===xp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===sl?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:a}}const LR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,OR=`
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

}`;class PR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,a){if(this.texture===null){const r=new RS(e.texture);(e.depthNear!==a.depthNear||e.depthFar!==a.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const a=e.cameras[0].viewport,r=new ss({vertexShader:LR,fragmentShader:OR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new gn(new Sc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zR extends $r{constructor(e,a){super();const r=this;let u=null,f=1,h=null,d="local-floor",_=1,m=null,S=null,p=null,y=null,M=null,b=null;const w=typeof XRWebGLBinding<"u",x=new PR,v={},U=a.getContextAttributes();let N=null,A=null;const I=[],P=[],L=new Ee;let F=null;const D=new oi;D.viewport=new Xe;const R=new oi;R.viewport=new Xe;const G=[D,R],W=new nT;let lt=null,ht=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let at=I[J];return at===void 0&&(at=new Ed,I[J]=at),at.getTargetRaySpace()},this.getControllerGrip=function(J){let at=I[J];return at===void 0&&(at=new Ed,I[J]=at),at.getGripSpace()},this.getHand=function(J){let at=I[J];return at===void 0&&(at=new Ed,I[J]=at),at.getHandSpace()};function ut(J){const at=P.indexOf(J.inputSource);if(at===-1)return;const xt=I[at];xt!==void 0&&(xt.update(J.inputSource,J.frame,m||h),xt.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){u.removeEventListener("select",ut),u.removeEventListener("selectstart",ut),u.removeEventListener("selectend",ut),u.removeEventListener("squeeze",ut),u.removeEventListener("squeezestart",ut),u.removeEventListener("squeezeend",ut),u.removeEventListener("end",k),u.removeEventListener("inputsourceschange",rt);for(let J=0;J<I.length;J++){const at=P[J];at!==null&&(P[J]=null,I[J].disconnect(at))}lt=null,ht=null,x.reset();for(const J in v)delete v[J];e.setRenderTarget(N),M=null,y=null,p=null,u=null,A=null,ot.stop(),r.isPresenting=!1,e.setPixelRatio(F),e.setSize(L.width,L.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){f=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){d=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(J){m=J},this.getBaseLayer=function(){return y!==null?y:M},this.getBinding=function(){return p===null&&w&&(p=new XRWebGLBinding(u,a)),p},this.getFrame=function(){return b},this.getSession=function(){return u},this.setSession=async function(J){if(u=J,u!==null){if(N=e.getRenderTarget(),u.addEventListener("select",ut),u.addEventListener("selectstart",ut),u.addEventListener("selectend",ut),u.addEventListener("squeeze",ut),u.addEventListener("squeezestart",ut),u.addEventListener("squeezeend",ut),u.addEventListener("end",k),u.addEventListener("inputsourceschange",rt),U.xrCompatible!==!0&&await a.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(L),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Nt=null,At=null;U.depth&&(At=U.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,xt=U.stencil?ol:rl,Nt=U.stencil?sl:Xs);const Mt={colorFormat:a.RGBA8,depthFormat:At,scaleFactor:f};p=this.getBinding(),y=p.createProjectionLayer(Mt),u.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),A=new ks(y.textureWidth,y.textureHeight,{format:Di,type:ji,depthTexture:new AS(y.textureWidth,y.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:U.stencil,colorSpace:e.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const xt={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,a,xt),u.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),A=new ks(M.framebufferWidth,M.framebufferHeight,{format:Di,type:ji,colorSpace:e.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(_),m=null,h=await u.requestReferenceSpace(d),ot.setContext(u),ot.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function rt(J){for(let at=0;at<J.removed.length;at++){const xt=J.removed[at],Nt=P.indexOf(xt);Nt>=0&&(P[Nt]=null,I[Nt].disconnect(xt))}for(let at=0;at<J.added.length;at++){const xt=J.added[at];let Nt=P.indexOf(xt);if(Nt===-1){for(let Mt=0;Mt<I.length;Mt++)if(Mt>=P.length){P.push(xt),Nt=Mt;break}else if(P[Mt]===null){P[Mt]=xt,Nt=Mt;break}if(Nt===-1)break}const At=I[Nt];At&&At.connect(xt)}}const Q=new K,vt=new K;function q(J,at,xt){Q.setFromMatrixPosition(at.matrixWorld),vt.setFromMatrixPosition(xt.matrixWorld);const Nt=Q.distanceTo(vt),At=at.projectionMatrix.elements,Mt=xt.projectionMatrix.elements,Wt=At[14]/(At[10]-1),H=At[14]/(At[10]+1),Fe=(At[9]+1)/At[5],re=(At[9]-1)/At[5],Jt=(At[8]-1)/At[0],Lt=(Mt[8]+1)/Mt[0],ae=Wt*Jt,Gt=Wt*Lt,oe=Nt/(-Jt+Lt),ke=oe*-Jt;if(at.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ke),J.translateZ(oe),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),At[10]===-1)J.projectionMatrix.copy(at.projectionMatrix),J.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const Ye=Wt+oe,O=H+oe,T=ae-ke,it=Gt+(Nt-ke),mt=Fe*H/O*Ye,yt=re*H/O*Ye;J.projectionMatrix.makePerspective(T,it,mt,yt,Ye,O),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function St(J,at){at===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(at.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(u===null)return;let at=J.near,xt=J.far;x.texture!==null&&(x.depthNear>0&&(at=x.depthNear),x.depthFar>0&&(xt=x.depthFar)),W.near=R.near=D.near=at,W.far=R.far=D.far=xt,(lt!==W.near||ht!==W.far)&&(u.updateRenderState({depthNear:W.near,depthFar:W.far}),lt=W.near,ht=W.far),W.layers.mask=J.layers.mask|6,D.layers.mask=W.layers.mask&3,R.layers.mask=W.layers.mask&5;const Nt=J.parent,At=W.cameras;St(W,Nt);for(let Mt=0;Mt<At.length;Mt++)St(At[Mt],Nt);At.length===2?q(W,D,R):W.projectionMatrix.copy(D.projectionMatrix),Ot(J,W,Nt)};function Ot(J,at,xt){xt===null?J.matrix.copy(at.matrixWorld):(J.matrix.copy(xt.matrixWorld),J.matrix.invert(),J.matrix.multiply(at.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(at.projectionMatrix),J.projectionMatrixInverse.copy(at.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Mp*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(y===null&&M===null))return _},this.setFoveation=function(J){_=J,y!==null&&(y.fixedFoveation=J),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(W)},this.getCameraTexture=function(J){return v[J]};let Ft=null;function B(J,at){if(S=at.getViewerPose(m||h),b=at,S!==null){const xt=S.views;M!==null&&(e.setRenderTargetFramebuffer(A,M.framebuffer),e.setRenderTarget(A));let Nt=!1;xt.length!==W.cameras.length&&(W.cameras.length=0,Nt=!0);for(let H=0;H<xt.length;H++){const Fe=xt[H];let re=null;if(M!==null)re=M.getViewport(Fe);else{const Lt=p.getViewSubImage(y,Fe);re=Lt.viewport,H===0&&(e.setRenderTargetTextures(A,Lt.colorTexture,Lt.depthStencilTexture),e.setRenderTarget(A))}let Jt=G[H];Jt===void 0&&(Jt=new oi,Jt.layers.enable(H),Jt.viewport=new Xe,G[H]=Jt),Jt.matrix.fromArray(Fe.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(Fe.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(re.x,re.y,re.width,re.height),H===0&&(W.matrix.copy(Jt.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Nt===!0&&W.cameras.push(Jt)}const At=u.enabledFeatures;if(At&&At.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&w){p=r.getBinding();const H=p.getDepthInformation(xt[0]);H&&H.isValid&&H.texture&&x.init(H,u.renderState)}if(At&&At.includes("camera-access")&&w){e.state.unbindTexture(),p=r.getBinding();for(let H=0;H<xt.length;H++){const Fe=xt[H].camera;if(Fe){let re=v[Fe];re||(re=new RS,v[Fe]=re);const Jt=p.getCameraImage(Fe);re.sourceTexture=Jt}}}}for(let xt=0;xt<I.length;xt++){const Nt=P[xt],At=I[xt];Nt!==null&&At!==void 0&&At.update(Nt,at,m||h)}Ft&&Ft(J,at),at.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:at}),b=null}const ot=new wS;ot.setAnimationLoop(B),this.setAnimationLoop=function(J){Ft=J},this.dispose=function(){}}}const Ps=new Zi,IR=new tn;function BR(o,e){function a(x,v){x.matrixAutoUpdate===!0&&x.updateMatrix(),v.value.copy(x.matrix)}function r(x,v){v.color.getRGB(x.fogColor.value,MS(o)),v.isFog?(x.fogNear.value=v.near,x.fogFar.value=v.far):v.isFogExp2&&(x.fogDensity.value=v.density)}function u(x,v,U,N,A){v.isMeshBasicMaterial||v.isMeshLambertMaterial?f(x,v):v.isMeshToonMaterial?(f(x,v),p(x,v)):v.isMeshPhongMaterial?(f(x,v),S(x,v)):v.isMeshStandardMaterial?(f(x,v),y(x,v),v.isMeshPhysicalMaterial&&M(x,v,A)):v.isMeshMatcapMaterial?(f(x,v),b(x,v)):v.isMeshDepthMaterial?f(x,v):v.isMeshDistanceMaterial?(f(x,v),w(x,v)):v.isMeshNormalMaterial?f(x,v):v.isLineBasicMaterial?(h(x,v),v.isLineDashedMaterial&&d(x,v)):v.isPointsMaterial?_(x,v,U,N):v.isSpriteMaterial?m(x,v):v.isShadowMaterial?(x.color.value.copy(v.color),x.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function f(x,v){x.opacity.value=v.opacity,v.color&&x.diffuse.value.copy(v.color),v.emissive&&x.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(x.map.value=v.map,a(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,a(v.alphaMap,x.alphaMapTransform)),v.bumpMap&&(x.bumpMap.value=v.bumpMap,a(v.bumpMap,x.bumpMapTransform),x.bumpScale.value=v.bumpScale,v.side===Wn&&(x.bumpScale.value*=-1)),v.normalMap&&(x.normalMap.value=v.normalMap,a(v.normalMap,x.normalMapTransform),x.normalScale.value.copy(v.normalScale),v.side===Wn&&x.normalScale.value.negate()),v.displacementMap&&(x.displacementMap.value=v.displacementMap,a(v.displacementMap,x.displacementMapTransform),x.displacementScale.value=v.displacementScale,x.displacementBias.value=v.displacementBias),v.emissiveMap&&(x.emissiveMap.value=v.emissiveMap,a(v.emissiveMap,x.emissiveMapTransform)),v.specularMap&&(x.specularMap.value=v.specularMap,a(v.specularMap,x.specularMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest);const U=e.get(v),N=U.envMap,A=U.envMapRotation;N&&(x.envMap.value=N,Ps.copy(A),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),x.envMapRotation.value.setFromMatrix4(IR.makeRotationFromEuler(Ps)),x.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=v.reflectivity,x.ior.value=v.ior,x.refractionRatio.value=v.refractionRatio),v.lightMap&&(x.lightMap.value=v.lightMap,x.lightMapIntensity.value=v.lightMapIntensity,a(v.lightMap,x.lightMapTransform)),v.aoMap&&(x.aoMap.value=v.aoMap,x.aoMapIntensity.value=v.aoMapIntensity,a(v.aoMap,x.aoMapTransform))}function h(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,v.map&&(x.map.value=v.map,a(v.map,x.mapTransform))}function d(x,v){x.dashSize.value=v.dashSize,x.totalSize.value=v.dashSize+v.gapSize,x.scale.value=v.scale}function _(x,v,U,N){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.size.value=v.size*U,x.scale.value=N*.5,v.map&&(x.map.value=v.map,a(v.map,x.uvTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,a(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function m(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.rotation.value=v.rotation,v.map&&(x.map.value=v.map,a(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,a(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function S(x,v){x.specular.value.copy(v.specular),x.shininess.value=Math.max(v.shininess,1e-4)}function p(x,v){v.gradientMap&&(x.gradientMap.value=v.gradientMap)}function y(x,v){x.metalness.value=v.metalness,v.metalnessMap&&(x.metalnessMap.value=v.metalnessMap,a(v.metalnessMap,x.metalnessMapTransform)),x.roughness.value=v.roughness,v.roughnessMap&&(x.roughnessMap.value=v.roughnessMap,a(v.roughnessMap,x.roughnessMapTransform)),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)}function M(x,v,U){x.ior.value=v.ior,v.sheen>0&&(x.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),x.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(x.sheenColorMap.value=v.sheenColorMap,a(v.sheenColorMap,x.sheenColorMapTransform)),v.sheenRoughnessMap&&(x.sheenRoughnessMap.value=v.sheenRoughnessMap,a(v.sheenRoughnessMap,x.sheenRoughnessMapTransform))),v.clearcoat>0&&(x.clearcoat.value=v.clearcoat,x.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(x.clearcoatMap.value=v.clearcoatMap,a(v.clearcoatMap,x.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,a(v.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(x.clearcoatNormalMap.value=v.clearcoatNormalMap,a(v.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Wn&&x.clearcoatNormalScale.value.negate())),v.dispersion>0&&(x.dispersion.value=v.dispersion),v.iridescence>0&&(x.iridescence.value=v.iridescence,x.iridescenceIOR.value=v.iridescenceIOR,x.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(x.iridescenceMap.value=v.iridescenceMap,a(v.iridescenceMap,x.iridescenceMapTransform)),v.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=v.iridescenceThicknessMap,a(v.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),v.transmission>0&&(x.transmission.value=v.transmission,x.transmissionSamplerMap.value=U.texture,x.transmissionSamplerSize.value.set(U.width,U.height),v.transmissionMap&&(x.transmissionMap.value=v.transmissionMap,a(v.transmissionMap,x.transmissionMapTransform)),x.thickness.value=v.thickness,v.thicknessMap&&(x.thicknessMap.value=v.thicknessMap,a(v.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=v.attenuationDistance,x.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(x.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(x.anisotropyMap.value=v.anisotropyMap,a(v.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=v.specularIntensity,x.specularColor.value.copy(v.specularColor),v.specularColorMap&&(x.specularColorMap.value=v.specularColorMap,a(v.specularColorMap,x.specularColorMapTransform)),v.specularIntensityMap&&(x.specularIntensityMap.value=v.specularIntensityMap,a(v.specularIntensityMap,x.specularIntensityMapTransform))}function b(x,v){v.matcap&&(x.matcap.value=v.matcap)}function w(x,v){const U=e.get(v).light;x.referencePosition.value.setFromMatrixPosition(U.matrixWorld),x.nearDistance.value=U.shadow.camera.near,x.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:u}}function FR(o,e,a,r){let u={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function _(U,N){const A=N.program;r.uniformBlockBinding(U,A)}function m(U,N){let A=u[U.id];A===void 0&&(b(U),A=S(U),u[U.id]=A,U.addEventListener("dispose",x));const I=N.program;r.updateUBOMapping(U,I);const P=e.render.frame;f[U.id]!==P&&(y(U),f[U.id]=P)}function S(U){const N=p();U.__bindingPointIndex=N;const A=o.createBuffer(),I=U.__size,P=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,A),o.bufferData(o.UNIFORM_BUFFER,I,P),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,A),A}function p(){for(let U=0;U<d;U++)if(h.indexOf(U)===-1)return h.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(U){const N=u[U.id],A=U.uniforms,I=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let P=0,L=A.length;P<L;P++){const F=Array.isArray(A[P])?A[P]:[A[P]];for(let D=0,R=F.length;D<R;D++){const G=F[D];if(M(G,P,D,I)===!0){const W=G.__offset,lt=Array.isArray(G.value)?G.value:[G.value];let ht=0;for(let ut=0;ut<lt.length;ut++){const k=lt[ut],rt=w(k);typeof k=="number"||typeof k=="boolean"?(G.__data[0]=k,o.bufferSubData(o.UNIFORM_BUFFER,W+ht,G.__data)):k.isMatrix3?(G.__data[0]=k.elements[0],G.__data[1]=k.elements[1],G.__data[2]=k.elements[2],G.__data[3]=0,G.__data[4]=k.elements[3],G.__data[5]=k.elements[4],G.__data[6]=k.elements[5],G.__data[7]=0,G.__data[8]=k.elements[6],G.__data[9]=k.elements[7],G.__data[10]=k.elements[8],G.__data[11]=0):(k.toArray(G.__data,ht),ht+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,W,G.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(U,N,A,I){const P=U.value,L=N+"_"+A;if(I[L]===void 0)return typeof P=="number"||typeof P=="boolean"?I[L]=P:I[L]=P.clone(),!0;{const F=I[L];if(typeof P=="number"||typeof P=="boolean"){if(F!==P)return I[L]=P,!0}else if(F.equals(P)===!1)return F.copy(P),!0}return!1}function b(U){const N=U.uniforms;let A=0;const I=16;for(let L=0,F=N.length;L<F;L++){const D=Array.isArray(N[L])?N[L]:[N[L]];for(let R=0,G=D.length;R<G;R++){const W=D[R],lt=Array.isArray(W.value)?W.value:[W.value];for(let ht=0,ut=lt.length;ht<ut;ht++){const k=lt[ht],rt=w(k),Q=A%I,vt=Q%rt.boundary,q=Q+vt;A+=vt,q!==0&&I-q<rt.storage&&(A+=I-q),W.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=A,A+=rt.storage}}}const P=A%I;return P>0&&(A+=I-P),U.__size=A,U.__cache={},this}function w(U){const N={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(N.boundary=4,N.storage=4):U.isVector2?(N.boundary=8,N.storage=8):U.isVector3||U.isColor?(N.boundary=16,N.storage=12):U.isVector4?(N.boundary=16,N.storage=16):U.isMatrix3?(N.boundary=48,N.storage=48):U.isMatrix4?(N.boundary=64,N.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),N}function x(U){const N=U.target;N.removeEventListener("dispose",x);const A=h.indexOf(N.__bindingPointIndex);h.splice(A,1),o.deleteBuffer(u[N.id]),delete u[N.id],delete f[N.id]}function v(){for(const U in u)o.deleteBuffer(u[U]);h=[],u={},f={}}return{bind:_,update:m,dispose:v}}class HR{constructor(e={}){const{canvas:a=vE(),context:r=null,depth:u=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:_=!0,preserveDrawingBuffer:m=!1,powerPreference:S="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=h;const b=new Uint32Array(4),w=new Int32Array(4);let x=null,v=null;const U=[],N=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=is,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let I=!1;this._outputColorSpace=Si;let P=0,L=0,F=null,D=-1,R=null;const G=new Xe,W=new Xe;let lt=null;const ht=new De(0);let ut=0,k=a.width,rt=a.height,Q=1,vt=null,q=null;const St=new Xe(0,0,k,rt),Ot=new Xe(0,0,k,rt);let Ft=!1;const B=new Op;let ot=!1,J=!1;const at=new tn,xt=new K,Nt=new Xe,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mt=!1;function Wt(){return F===null?Q:1}let H=r;function Fe(C,$){return a.getContext(C,$)}try{const C={alpha:!0,depth:u,stencil:f,antialias:d,premultipliedAlpha:_,preserveDrawingBuffer:m,powerPreference:S,failIfMajorPerformanceCaveat:p};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${Ap}`),a.addEventListener("webglcontextlost",Dt,!1),a.addEventListener("webglcontextrestored",Xt,!1),a.addEventListener("webglcontextcreationerror",Et,!1),H===null){const $="webgl2";if(H=Fe($,C),H===null)throw Fe($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let re,Jt,Lt,ae,Gt,oe,ke,Ye,O,T,it,mt,yt,dt,kt,Ct,Zt,Qt,bt,Pt,ie,Kt,zt,ce;function X(){re=new Kb(H),re.init(),Kt=new UR(H,re),Jt=new Xb(H,re,e,Kt),Lt=new DR(H,re),Jt.reversedDepthBuffer&&y&&Lt.buffers.depth.setReversed(!0),ae=new $b(H),Gt=new _R,oe=new NR(H,re,Lt,Gt,Jt,Kt,ae),ke=new qb(A),Ye=new Zb(A),O=new sT(H),zt=new Gb(H,O),T=new Qb(H,O,ae,zt),it=new eA(H,T,O,ae),bt=new tA(H,Jt,oe),Ct=new kb(Gt),mt=new gR(A,ke,Ye,re,Jt,zt,Ct),yt=new BR(A,Gt),dt=new SR,kt=new bR(re),Qt=new Hb(A,ke,Ye,Lt,it,M,_),Zt=new CR(A,it,Jt),ce=new FR(H,ae,Jt,Lt),Pt=new Vb(H,re,ae),ie=new Jb(H,re,ae),ae.programs=mt.programs,A.capabilities=Jt,A.extensions=re,A.properties=Gt,A.renderLists=dt,A.shadowMap=Zt,A.state=Lt,A.info=ae}X();const Rt=new zR(A,H);this.xr=Rt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const C=re.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=re.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(C){C!==void 0&&(Q=C,this.setSize(k,rt,!1))},this.getSize=function(C){return C.set(k,rt)},this.setSize=function(C,$,ct=!0){if(Rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=C,rt=$,a.width=Math.floor(C*Q),a.height=Math.floor($*Q),ct===!0&&(a.style.width=C+"px",a.style.height=$+"px"),this.setViewport(0,0,C,$)},this.getDrawingBufferSize=function(C){return C.set(k*Q,rt*Q).floor()},this.setDrawingBufferSize=function(C,$,ct){k=C,rt=$,Q=ct,a.width=Math.floor(C*ct),a.height=Math.floor($*ct),this.setViewport(0,0,C,$)},this.getCurrentViewport=function(C){return C.copy(G)},this.getViewport=function(C){return C.copy(St)},this.setViewport=function(C,$,ct,ft){C.isVector4?St.set(C.x,C.y,C.z,C.w):St.set(C,$,ct,ft),Lt.viewport(G.copy(St).multiplyScalar(Q).round())},this.getScissor=function(C){return C.copy(Ot)},this.setScissor=function(C,$,ct,ft){C.isVector4?Ot.set(C.x,C.y,C.z,C.w):Ot.set(C,$,ct,ft),Lt.scissor(W.copy(Ot).multiplyScalar(Q).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(C){Lt.setScissorTest(Ft=C)},this.setOpaqueSort=function(C){vt=C},this.setTransparentSort=function(C){q=C},this.getClearColor=function(C){return C.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor(...arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha(...arguments)},this.clear=function(C=!0,$=!0,ct=!0){let ft=0;if(C){let tt=!1;if(F!==null){const Tt=F.texture.format;tt=Tt===Up||Tt===Np||Tt===Dp}if(tt){const Tt=F.texture.type,It=Tt===ji||Tt===Xs||Tt===al||Tt===sl||Tt===Cp||Tt===wp,Ht=Qt.getClearColor(),wt=Qt.getClearAlpha(),qt=Ht.r,ne=Ht.g,te=Ht.b;It?(b[0]=qt,b[1]=ne,b[2]=te,b[3]=wt,H.clearBufferuiv(H.COLOR,0,b)):(w[0]=qt,w[1]=ne,w[2]=te,w[3]=wt,H.clearBufferiv(H.COLOR,0,w))}else ft|=H.COLOR_BUFFER_BIT}$&&(ft|=H.DEPTH_BUFFER_BIT),ct&&(ft|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",Dt,!1),a.removeEventListener("webglcontextrestored",Xt,!1),a.removeEventListener("webglcontextcreationerror",Et,!1),Qt.dispose(),dt.dispose(),kt.dispose(),Gt.dispose(),ke.dispose(),Ye.dispose(),it.dispose(),zt.dispose(),ce.dispose(),mt.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",dn),Rt.removeEventListener("sessionend",wn),Ki.stop()};function Dt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Xt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const C=ae.autoReset,$=Zt.enabled,ct=Zt.autoUpdate,ft=Zt.needsUpdate,tt=Zt.type;X(),ae.autoReset=C,Zt.enabled=$,Zt.autoUpdate=ct,Zt.needsUpdate=ft,Zt.type=tt}function Et(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function _t(C){const $=C.target;$.removeEventListener("dispose",_t),jt($)}function jt(C){ue(C),Gt.remove(C)}function ue(C){const $=Gt.get(C).programs;$!==void 0&&($.forEach(function(ct){mt.releaseProgram(ct)}),C.isShaderMaterial&&mt.releaseShaderCache(C))}this.renderBufferDirect=function(C,$,ct,ft,tt,Tt){$===null&&($=At);const It=tt.isMesh&&tt.matrixWorld.determinant()<0,Ht=ml(C,$,ct,ft,tt);Lt.setMaterial(ft,It);let wt=ct.index,qt=1;if(ft.wireframe===!0){if(wt=T.getWireframeAttribute(ct),wt===void 0)return;qt=2}const ne=ct.drawRange,te=ct.attributes.position;let _e=ne.start*qt,Oe=(ne.start+ne.count)*qt;Tt!==null&&(_e=Math.max(_e,Tt.start*qt),Oe=Math.min(Oe,(Tt.start+Tt.count)*qt)),wt!==null?(_e=Math.max(_e,0),Oe=Math.min(Oe,wt.count)):te!=null&&(_e=Math.max(_e,0),Oe=Math.min(Oe,te.count));const Ke=Oe-_e;if(Ke<0||Ke===1/0)return;zt.setup(tt,ft,Ht,ct,wt);let Ne,Ae=Pt;if(wt!==null&&(Ne=O.get(wt),Ae=ie,Ae.setIndex(Ne)),tt.isMesh)ft.wireframe===!0?(Lt.setLineWidth(ft.wireframeLinewidth*Wt()),Ae.setMode(H.LINES)):Ae.setMode(H.TRIANGLES);else if(tt.isLine){let ee=ft.linewidth;ee===void 0&&(ee=1),Lt.setLineWidth(ee*Wt()),tt.isLineSegments?Ae.setMode(H.LINES):tt.isLineLoop?Ae.setMode(H.LINE_LOOP):Ae.setMode(H.LINE_STRIP)}else tt.isPoints?Ae.setMode(H.POINTS):tt.isSprite&&Ae.setMode(H.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)ll("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ae.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))Ae.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const ee=tt._multiDrawStarts,Ue=tt._multiDrawCounts,me=tt._multiDrawCount,pn=wt?O.get(wt).bytesPerElement:1,Kn=Gt.get(ft).currentProgram.getUniforms();for(let Re=0;Re<me;Re++)Kn.setValue(H,"_gl_DrawID",Re),Ae.render(ee[Re]/pn,Ue[Re])}else if(tt.isInstancedMesh)Ae.renderInstances(_e,Ke,tt.count);else if(ct.isInstancedBufferGeometry){const ee=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Ue=Math.min(ct.instanceCount,ee);Ae.renderInstances(_e,Ke,Ue)}else Ae.render(_e,Ke)};function He(C,$,ct){C.transparent===!0&&C.side===va&&C.forceSinglePass===!1?(C.side=Wn,C.needsUpdate=!0,li(C,$,ct),C.side=as,C.needsUpdate=!0,li(C,$,ct),C.side=va):li(C,$,ct)}this.compile=function(C,$,ct=null){ct===null&&(ct=C),v=kt.get(ct),v.init($),N.push(v),ct.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(v.pushLight(tt),tt.castShadow&&v.pushShadow(tt))}),C!==ct&&C.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(v.pushLight(tt),tt.castShadow&&v.pushShadow(tt))}),v.setupLights();const ft=new Set;return C.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const Tt=tt.material;if(Tt)if(Array.isArray(Tt))for(let It=0;It<Tt.length;It++){const Ht=Tt[It];He(Ht,ct,tt),ft.add(Ht)}else He(Tt,ct,tt),ft.add(Tt)}),v=N.pop(),ft},this.compileAsync=function(C,$,ct=null){const ft=this.compile(C,$,ct);return new Promise(tt=>{function Tt(){if(ft.forEach(function(It){Gt.get(It).currentProgram.isReady()&&ft.delete(It)}),ft.size===0){tt(C);return}setTimeout(Tt,10)}re.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let ye=null;function Je(C){ye&&ye(C)}function dn(){Ki.stop()}function wn(){Ki.start()}const Ki=new wS;Ki.setAnimationLoop(Je),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(C){ye=C,Rt.setAnimationLoop(C),C===null?Ki.stop():Ki.start()},Rt.addEventListener("sessionstart",dn),Rt.addEventListener("sessionend",wn),this.render=function(C,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera($),$=Rt.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,$,F),v=kt.get(C,N.length),v.init($),N.push(v),at.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B.setFromProjectionMatrix(at,Wi,$.reversedDepth),J=this.localClippingEnabled,ot=Ct.init(this.clippingPlanes,J),x=dt.get(C,U.length),x.init(),U.push(x),Rt.enabled===!0&&Rt.isPresenting===!0){const Tt=A.xr.getDepthSensingMesh();Tt!==null&&no(Tt,$,-1/0,A.sortObjects)}no(C,$,0,A.sortObjects),x.finish(),A.sortObjects===!0&&x.sort(vt,q),Mt=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,Mt&&Qt.addToRenderList(x,C),this.info.render.frame++,ot===!0&&Ct.beginShadows();const ct=v.state.shadowsArray;Zt.render(ct,C,$),ot===!0&&Ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const ft=x.opaque,tt=x.transmissive;if(v.setupLights(),$.isArrayCamera){const Tt=$.cameras;if(tt.length>0)for(let It=0,Ht=Tt.length;It<Ht;It++){const wt=Tt[It];rs(ft,tt,C,wt)}Mt&&Qt.render(C);for(let It=0,Ht=Tt.length;It<Ht;It++){const wt=Tt[It];pl(x,C,wt,wt.viewport)}}else tt.length>0&&rs(ft,tt,C,$),Mt&&Qt.render(C),pl(x,C,$);F!==null&&L===0&&(oe.updateMultisampleRenderTarget(F),oe.updateRenderTargetMipmap(F)),C.isScene===!0&&C.onAfterRender(A,C,$),zt.resetDefaultState(),D=-1,R=null,N.pop(),N.length>0?(v=N[N.length-1],ot===!0&&Ct.setGlobalState(A.clippingPlanes,v.state.camera)):v=null,U.pop(),U.length>0?x=U[U.length-1]:x=null};function no(C,$,ct,ft){if(C.visible===!1)return;if(C.layers.test($.layers)){if(C.isGroup)ct=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update($);else if(C.isLight)v.pushLight(C),C.castShadow&&v.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||B.intersectsSprite(C)){ft&&Nt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(at);const It=it.update(C),Ht=C.material;Ht.visible&&x.push(C,It,Ht,ct,Nt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||B.intersectsObject(C))){const It=it.update(C),Ht=C.material;if(ft&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Nt.copy(C.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Nt.copy(It.boundingSphere.center)),Nt.applyMatrix4(C.matrixWorld).applyMatrix4(at)),Array.isArray(Ht)){const wt=It.groups;for(let qt=0,ne=wt.length;qt<ne;qt++){const te=wt[qt],_e=Ht[te.materialIndex];_e&&_e.visible&&x.push(C,It,_e,ct,Nt.z,te)}}else Ht.visible&&x.push(C,It,Ht,ct,Nt.z,null)}}const Tt=C.children;for(let It=0,Ht=Tt.length;It<Ht;It++)no(Tt[It],$,ct,ft)}function pl(C,$,ct,ft){const tt=C.opaque,Tt=C.transmissive,It=C.transparent;v.setupLightsView(ct),ot===!0&&Ct.setGlobalState(A.clippingPlanes,ct),ft&&Lt.viewport(G.copy(ft)),tt.length>0&&Qi(tt,$,ct),Tt.length>0&&Qi(Tt,$,ct),It.length>0&&Qi(It,$,ct),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function rs(C,$,ct,ft){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[ft.id]===void 0&&(v.state.transmissionRenderTarget[ft.id]=new ks(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?ul:ji,minFilter:Gs,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));const Tt=v.state.transmissionRenderTarget[ft.id],It=ft.viewport||G;Tt.setSize(It.z*A.transmissionResolutionScale,It.w*A.transmissionResolutionScale);const Ht=A.getRenderTarget(),wt=A.getActiveCubeFace(),qt=A.getActiveMipmapLevel();A.setRenderTarget(Tt),A.getClearColor(ht),ut=A.getClearAlpha(),ut<1&&A.setClearColor(16777215,.5),A.clear(),Mt&&Qt.render(ct);const ne=A.toneMapping;A.toneMapping=is;const te=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),v.setupLightsView(ft),ot===!0&&Ct.setGlobalState(A.clippingPlanes,ft),Qi(C,ct,ft),oe.updateMultisampleRenderTarget(Tt),oe.updateRenderTargetMipmap(Tt),re.has("WEBGL_multisampled_render_to_texture")===!1){let _e=!1;for(let Oe=0,Ke=$.length;Oe<Ke;Oe++){const Ne=$[Oe],Ae=Ne.object,ee=Ne.geometry,Ue=Ne.material,me=Ne.group;if(Ue.side===va&&Ae.layers.test(ft.layers)){const pn=Ue.side;Ue.side=Wn,Ue.needsUpdate=!0,os(Ae,ct,ft,ee,Ue,me),Ue.side=pn,Ue.needsUpdate=!0,_e=!0}}_e===!0&&(oe.updateMultisampleRenderTarget(Tt),oe.updateRenderTargetMipmap(Tt))}A.setRenderTarget(Ht,wt,qt),A.setClearColor(ht,ut),te!==void 0&&(ft.viewport=te),A.toneMapping=ne}function Qi(C,$,ct){const ft=$.isScene===!0?$.overrideMaterial:null;for(let tt=0,Tt=C.length;tt<Tt;tt++){const It=C[tt],Ht=It.object,wt=It.geometry,qt=It.group;let ne=It.material;ne.allowOverride===!0&&ft!==null&&(ne=ft),Ht.layers.test(ct.layers)&&os(Ht,$,ct,wt,ne,qt)}}function os(C,$,ct,ft,tt,Tt){C.onBeforeRender(A,$,ct,ft,tt,Tt),C.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),tt.onBeforeRender(A,$,ct,ft,C,Tt),tt.transparent===!0&&tt.side===va&&tt.forceSinglePass===!1?(tt.side=Wn,tt.needsUpdate=!0,A.renderBufferDirect(ct,$,ft,tt,C,Tt),tt.side=as,tt.needsUpdate=!0,A.renderBufferDirect(ct,$,ft,tt,C,Tt),tt.side=va):A.renderBufferDirect(ct,$,ft,tt,C,Tt),C.onAfterRender(A,$,ct,ft,tt,Tt)}function li(C,$,ct){$.isScene!==!0&&($=At);const ft=Gt.get(C),tt=v.state.lights,Tt=v.state.shadowsArray,It=tt.state.version,Ht=mt.getParameters(C,tt.state,Tt,$,ct),wt=mt.getProgramCacheKey(Ht);let qt=ft.programs;ft.environment=C.isMeshStandardMaterial?$.environment:null,ft.fog=$.fog,ft.envMap=(C.isMeshStandardMaterial?Ye:ke).get(C.envMap||ft.environment),ft.envMapRotation=ft.environment!==null&&C.envMap===null?$.environmentRotation:C.envMapRotation,qt===void 0&&(C.addEventListener("dispose",_t),qt=new Map,ft.programs=qt);let ne=qt.get(wt);if(ne!==void 0){if(ft.currentProgram===ne&&ft.lightsStateVersion===It)return xa(C,Ht),ne}else Ht.uniforms=mt.getUniforms(C),C.onBeforeCompile(Ht,A),ne=mt.acquireProgram(Ht,wt),qt.set(wt,ne),ft.uniforms=Ht.uniforms;const te=ft.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(te.clippingPlanes=Ct.uniform),xa(C,Ht),ft.needsLights=gl(C),ft.lightsStateVersion=It,ft.needsLights&&(te.ambientLightColor.value=tt.state.ambient,te.lightProbe.value=tt.state.probe,te.directionalLights.value=tt.state.directional,te.directionalLightShadows.value=tt.state.directionalShadow,te.spotLights.value=tt.state.spot,te.spotLightShadows.value=tt.state.spotShadow,te.rectAreaLights.value=tt.state.rectArea,te.ltc_1.value=tt.state.rectAreaLTC1,te.ltc_2.value=tt.state.rectAreaLTC2,te.pointLights.value=tt.state.point,te.pointLightShadows.value=tt.state.pointShadow,te.hemisphereLights.value=tt.state.hemi,te.directionalShadowMap.value=tt.state.directionalShadowMap,te.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,te.spotShadowMap.value=tt.state.spotShadowMap,te.spotLightMatrix.value=tt.state.spotLightMatrix,te.spotLightMap.value=tt.state.spotLightMap,te.pointShadowMap.value=tt.state.pointShadowMap,te.pointShadowMatrix.value=tt.state.pointShadowMatrix),ft.currentProgram=ne,ft.uniformsList=null,ne}function ls(C){if(C.uniformsList===null){const $=C.currentProgram.getUniforms();C.uniformsList=fc.seqWithValue($.seq,C.uniforms)}return C.uniformsList}function xa(C,$){const ct=Gt.get(C);ct.outputColorSpace=$.outputColorSpace,ct.batching=$.batching,ct.batchingColor=$.batchingColor,ct.instancing=$.instancing,ct.instancingColor=$.instancingColor,ct.instancingMorph=$.instancingMorph,ct.skinning=$.skinning,ct.morphTargets=$.morphTargets,ct.morphNormals=$.morphNormals,ct.morphColors=$.morphColors,ct.morphTargetsCount=$.morphTargetsCount,ct.numClippingPlanes=$.numClippingPlanes,ct.numIntersection=$.numClipIntersection,ct.vertexAlphas=$.vertexAlphas,ct.vertexTangents=$.vertexTangents,ct.toneMapping=$.toneMapping}function ml(C,$,ct,ft,tt){$.isScene!==!0&&($=At),oe.resetTextureUnits();const Tt=$.fog,It=ft.isMeshStandardMaterial?$.environment:null,Ht=F===null?A.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Qr,wt=(ft.isMeshStandardMaterial?Ye:ke).get(ft.envMap||It),qt=ft.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,ne=!!ct.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),te=!!ct.morphAttributes.position,_e=!!ct.morphAttributes.normal,Oe=!!ct.morphAttributes.color;let Ke=is;ft.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ke=A.toneMapping);const Ne=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Ae=Ne!==void 0?Ne.length:0,ee=Gt.get(ft),Ue=v.state.lights;if(ot===!0&&(J===!0||C!==R)){const en=C===R&&ft.id===D;Ct.setState(ft,C,en)}let me=!1;ft.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==Ue.state.version||ee.outputColorSpace!==Ht||tt.isBatchedMesh&&ee.batching===!1||!tt.isBatchedMesh&&ee.batching===!0||tt.isBatchedMesh&&ee.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&ee.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&ee.instancing===!1||!tt.isInstancedMesh&&ee.instancing===!0||tt.isSkinnedMesh&&ee.skinning===!1||!tt.isSkinnedMesh&&ee.skinning===!0||tt.isInstancedMesh&&ee.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&ee.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&ee.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&ee.instancingMorph===!1&&tt.morphTexture!==null||ee.envMap!==wt||ft.fog===!0&&ee.fog!==Tt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==Ct.numPlanes||ee.numIntersection!==Ct.numIntersection)||ee.vertexAlphas!==qt||ee.vertexTangents!==ne||ee.morphTargets!==te||ee.morphNormals!==_e||ee.morphColors!==Oe||ee.toneMapping!==Ke||ee.morphTargetsCount!==Ae)&&(me=!0):(me=!0,ee.__version=ft.version);let pn=ee.currentProgram;me===!0&&(pn=li(ft,$,tt));let Kn=!1,Re=!1,Ma=!1;const We=pn.getUniforms(),On=ee.uniforms;if(Lt.useProgram(pn.program)&&(Kn=!0,Re=!0,Ma=!0),ft.id!==D&&(D=ft.id,Re=!0),Kn||R!==C){Lt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),We.setValue(H,"projectionMatrix",C.projectionMatrix),We.setValue(H,"viewMatrix",C.matrixWorldInverse);const Dn=We.map.cameraPosition;Dn!==void 0&&Dn.setValue(H,xt.setFromMatrixPosition(C.matrixWorld)),Jt.logarithmicDepthBuffer&&We.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&We.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),R!==C&&(R=C,Re=!0,Ma=!0)}if(tt.isSkinnedMesh){We.setOptional(H,tt,"bindMatrix"),We.setOptional(H,tt,"bindMatrixInverse");const en=tt.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),We.setValue(H,"boneTexture",en.boneTexture,oe))}tt.isBatchedMesh&&(We.setOptional(H,tt,"batchingTexture"),We.setValue(H,"batchingTexture",tt._matricesTexture,oe),We.setOptional(H,tt,"batchingIdTexture"),We.setValue(H,"batchingIdTexture",tt._indirectTexture,oe),We.setOptional(H,tt,"batchingColorTexture"),tt._colorsTexture!==null&&We.setValue(H,"batchingColorTexture",tt._colorsTexture,oe));const on=ct.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&bt.update(tt,ct,pn),(Re||ee.receiveShadow!==tt.receiveShadow)&&(ee.receiveShadow=tt.receiveShadow,We.setValue(H,"receiveShadow",tt.receiveShadow)),ft.isMeshGouraudMaterial&&ft.envMap!==null&&(On.envMap.value=wt,On.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),ft.isMeshStandardMaterial&&ft.envMap===null&&$.environment!==null&&(On.envMapIntensity.value=$.environmentIntensity),Re&&(We.setValue(H,"toneMappingExposure",A.toneMappingExposure),ee.needsLights&&xc(On,Ma),Tt&&ft.fog===!0&&yt.refreshFogUniforms(On,Tt),yt.refreshMaterialUniforms(On,ft,Q,rt,v.state.transmissionRenderTarget[C.id]),fc.upload(H,ls(ee),On,oe)),ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(fc.upload(H,ls(ee),On,oe),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&We.setValue(H,"center",tt.center),We.setValue(H,"modelViewMatrix",tt.modelViewMatrix),We.setValue(H,"normalMatrix",tt.normalMatrix),We.setValue(H,"modelMatrix",tt.matrixWorld),ft.isShaderMaterial||ft.isRawShaderMaterial){const en=ft.uniformsGroups;for(let Dn=0,qs=en.length;Dn<qs;Dn++){const Li=en[Dn];ce.update(Li,pn),ce.bind(Li,pn)}}return pn}function xc(C,$){C.ambientLightColor.needsUpdate=$,C.lightProbe.needsUpdate=$,C.directionalLights.needsUpdate=$,C.directionalLightShadows.needsUpdate=$,C.pointLights.needsUpdate=$,C.pointLightShadows.needsUpdate=$,C.spotLights.needsUpdate=$,C.spotLightShadows.needsUpdate=$,C.rectAreaLights.needsUpdate=$,C.hemisphereLights.needsUpdate=$}function gl(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(C,$,ct){const ft=Gt.get(C);ft.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ft.__autoAllocateDepthBuffer===!1&&(ft.__useRenderToTexture=!1),Gt.get(C.texture).__webglTexture=$,Gt.get(C.depthTexture).__webglTexture=ft.__autoAllocateDepthBuffer?void 0:ct,ft.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,$){const ct=Gt.get(C);ct.__webglFramebuffer=$,ct.__useDefaultFramebuffer=$===void 0};const io=H.createFramebuffer();this.setRenderTarget=function(C,$=0,ct=0){F=C,P=$,L=ct;let ft=!0,tt=null,Tt=!1,It=!1;if(C){const wt=Gt.get(C);if(wt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(H.FRAMEBUFFER,null),ft=!1;else if(wt.__webglFramebuffer===void 0)oe.setupRenderTarget(C);else if(wt.__hasExternalTextures)oe.rebindTextures(C,Gt.get(C.texture).__webglTexture,Gt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const te=C.depthTexture;if(wt.__boundDepthTexture!==te){if(te!==null&&Gt.has(te)&&(C.width!==te.image.width||C.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(C)}}const qt=C.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(It=!0);const ne=Gt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ne[$])?tt=ne[$][ct]:tt=ne[$],Tt=!0):C.samples>0&&oe.useMultisampledRTT(C)===!1?tt=Gt.get(C).__webglMultisampledFramebuffer:Array.isArray(ne)?tt=ne[ct]:tt=ne,G.copy(C.viewport),W.copy(C.scissor),lt=C.scissorTest}else G.copy(St).multiplyScalar(Q).floor(),W.copy(Ot).multiplyScalar(Q).floor(),lt=Ft;if(ct!==0&&(tt=io),Lt.bindFramebuffer(H.FRAMEBUFFER,tt)&&ft&&Lt.drawBuffers(C,tt),Lt.viewport(G),Lt.scissor(W),Lt.setScissorTest(lt),Tt){const wt=Gt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+$,wt.__webglTexture,ct)}else if(It){const wt=$;for(let qt=0;qt<C.textures.length;qt++){const ne=Gt.get(C.textures[qt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+qt,ne.__webglTexture,ct,wt)}}else if(C!==null&&ct!==0){const wt=Gt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,wt.__webglTexture,ct)}D=-1},this.readRenderTargetPixels=function(C,$,ct,ft,tt,Tt,It,Ht=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Gt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(wt=wt[It]),wt){Lt.bindFramebuffer(H.FRAMEBUFFER,wt);try{const qt=C.textures[Ht],ne=qt.format,te=qt.type;if(!Jt.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=C.width-ft&&ct>=0&&ct<=C.height-tt&&(C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ht),H.readPixels($,ct,ft,tt,Kt.convert(ne),Kt.convert(te),Tt))}finally{const qt=F!==null?Gt.get(F).__webglFramebuffer:null;Lt.bindFramebuffer(H.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(C,$,ct,ft,tt,Tt,It,Ht=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Gt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&It!==void 0&&(wt=wt[It]),wt)if($>=0&&$<=C.width-ft&&ct>=0&&ct<=C.height-tt){Lt.bindFramebuffer(H.FRAMEBUFFER,wt);const qt=C.textures[Ht],ne=qt.format,te=qt.type;if(!Jt.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _e=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,_e),H.bufferData(H.PIXEL_PACK_BUFFER,Tt.byteLength,H.STREAM_READ),C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ht),H.readPixels($,ct,ft,tt,Kt.convert(ne),Kt.convert(te),0);const Oe=F!==null?Gt.get(F).__webglFramebuffer:null;Lt.bindFramebuffer(H.FRAMEBUFFER,Oe);const Ke=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await SE(H,Ke,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,_e),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Tt),H.deleteBuffer(_e),H.deleteSync(Ke),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,$=null,ct=0){const ft=Math.pow(2,-ct),tt=Math.floor(C.image.width*ft),Tt=Math.floor(C.image.height*ft),It=$!==null?$.x:0,Ht=$!==null?$.y:0;oe.setTexture2D(C,0),H.copyTexSubImage2D(H.TEXTURE_2D,ct,0,0,It,Ht,tt,Tt),Lt.unbindTexture()};const us=H.createFramebuffer(),Mc=H.createFramebuffer();this.copyTextureToTexture=function(C,$,ct=null,ft=null,tt=0,Tt=null){Tt===null&&(tt!==0?(ll("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=tt,tt=0):Tt=0);let It,Ht,wt,qt,ne,te,_e,Oe,Ke;const Ne=C.isCompressedTexture?C.mipmaps[Tt]:C.image;if(ct!==null)It=ct.max.x-ct.min.x,Ht=ct.max.y-ct.min.y,wt=ct.isBox3?ct.max.z-ct.min.z:1,qt=ct.min.x,ne=ct.min.y,te=ct.isBox3?ct.min.z:0;else{const on=Math.pow(2,-tt);It=Math.floor(Ne.width*on),Ht=Math.floor(Ne.height*on),C.isDataArrayTexture?wt=Ne.depth:C.isData3DTexture?wt=Math.floor(Ne.depth*on):wt=1,qt=0,ne=0,te=0}ft!==null?(_e=ft.x,Oe=ft.y,Ke=ft.z):(_e=0,Oe=0,Ke=0);const Ae=Kt.convert($.format),ee=Kt.convert($.type);let Ue;$.isData3DTexture?(oe.setTexture3D($,0),Ue=H.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(oe.setTexture2DArray($,0),Ue=H.TEXTURE_2D_ARRAY):(oe.setTexture2D($,0),Ue=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,$.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,$.unpackAlignment);const me=H.getParameter(H.UNPACK_ROW_LENGTH),pn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Kn=H.getParameter(H.UNPACK_SKIP_PIXELS),Re=H.getParameter(H.UNPACK_SKIP_ROWS),Ma=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ne.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ne.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,qt),H.pixelStorei(H.UNPACK_SKIP_ROWS,ne),H.pixelStorei(H.UNPACK_SKIP_IMAGES,te);const We=C.isDataArrayTexture||C.isData3DTexture,On=$.isDataArrayTexture||$.isData3DTexture;if(C.isDepthTexture){const on=Gt.get(C),en=Gt.get($),Dn=Gt.get(on.__renderTarget),qs=Gt.get(en.__renderTarget);Lt.bindFramebuffer(H.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Lt.bindFramebuffer(H.DRAW_FRAMEBUFFER,qs.__webglFramebuffer);for(let Li=0;Li<wt;Li++)We&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Gt.get(C).__webglTexture,tt,te+Li),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Gt.get($).__webglTexture,Tt,Ke+Li)),H.blitFramebuffer(qt,ne,It,Ht,_e,Oe,It,Ht,H.DEPTH_BUFFER_BIT,H.NEAREST);Lt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(tt!==0||C.isRenderTargetTexture||Gt.has(C)){const on=Gt.get(C),en=Gt.get($);Lt.bindFramebuffer(H.READ_FRAMEBUFFER,us),Lt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Mc);for(let Dn=0;Dn<wt;Dn++)We?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,on.__webglTexture,tt,te+Dn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,on.__webglTexture,tt),On?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,en.__webglTexture,Tt,Ke+Dn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,en.__webglTexture,Tt),tt!==0?H.blitFramebuffer(qt,ne,It,Ht,_e,Oe,It,Ht,H.COLOR_BUFFER_BIT,H.NEAREST):On?H.copyTexSubImage3D(Ue,Tt,_e,Oe,Ke+Dn,qt,ne,It,Ht):H.copyTexSubImage2D(Ue,Tt,_e,Oe,qt,ne,It,Ht);Lt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else On?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(Ue,Tt,_e,Oe,Ke,It,Ht,wt,Ae,ee,Ne.data):$.isCompressedArrayTexture?H.compressedTexSubImage3D(Ue,Tt,_e,Oe,Ke,It,Ht,wt,Ae,Ne.data):H.texSubImage3D(Ue,Tt,_e,Oe,Ke,It,Ht,wt,Ae,ee,Ne):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Tt,_e,Oe,It,Ht,Ae,ee,Ne.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Tt,_e,Oe,Ne.width,Ne.height,Ae,Ne.data):H.texSubImage2D(H.TEXTURE_2D,Tt,_e,Oe,It,Ht,Ae,ee,Ne);H.pixelStorei(H.UNPACK_ROW_LENGTH,me),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,pn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Kn),H.pixelStorei(H.UNPACK_SKIP_ROWS,Re),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Ma),Tt===0&&$.generateMipmaps&&H.generateMipmap(Ue),Lt.unbindTexture()},this.initRenderTarget=function(C){Gt.get(C).__webglFramebuffer===void 0&&oe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?oe.setTextureCube(C,0):C.isData3DTexture?oe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?oe.setTexture2DArray(C,0):oe.setTexture2D(C,0),Lt.unbindTexture()},this.resetState=function(){P=0,L=0,F=null,Lt.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const a=this.getContext();a.drawingBufferColorSpace=we._getDrawingBufferColorSpace(e),a.unpackColorSpace=we._getUnpackColorSpace()}}const GR=`
  
<!--PART 02: 3D BACKGROUND - canvas and cursor effects-->

  <canvas id="bg3d" aria-hidden="true"></canvas>
  <div className="cursor-glow" id="cursor-glow" aria-hidden="true"></div>
  <div className="progress" id="progress"></div>

<!--PART 03: NAVBAR - logo and top menu links-->

  <header className="header" id="header">
  <nav className="nav">
  <a href="#home" className="logo"><i className="fa-solid fa-prescription-bottle-medical"></i><span>MARYAM ALI</span></a>
  <ul className="nav__menu" id="nav-menu">
  <li><a href="#home" className="nav__link active" data-i18n="navHome">Home</a></li>
  <li><a href="#about" className="nav__link" data-i18n="navAbout">About</a></li>
  <li><a href="#services" className="nav__link" data-i18n="navServices">Services</a></li>
  <li><a href="#experience" className="nav__link" data-i18n="navExp">Experience</a></li>
  <li><a href="#skills" className="nav__link" data-i18n="navSkills">Skills</a></li>
  <li><a href="#projects" className="nav__link" data-i18n="navProj">Projects</a></li>
  <li><a href="#contact" className="nav__link" data-i18n="navContact">Contact</a></li>
  </ul>
  <div className="nav__actions">
  <button className="lang-btn" id="lang-toggle" aria-label="Change language">اردو</button>
  <a href="#contact" className="btn btn--sm btn--primary nav__hire" data-i18n="navHire">Hire Me</a>
  <button className="menu-btn" id="nav-toggle" aria-label="Open menu"><i className="fa-solid fa-bars"></i></button>
  </div>
  </nav>
  </header>
  <main>

  <!-- PART 04: HERO / HOME - introduction and action buttons -->

  <section className="hero" id="home">
  <div className="wrap hero__inner">
  <div className="hero__text reveal">
  <span className="status"><span className="dot"></span>
  <span data-i18n="status">Available for internships &amp; hiring</span></span>
  <h1>
  <span data-i18n="h1a">Hi, I'm</span>
  <span className="grad"> MARYAM ALI</span>
  <span data-i18n="h1c"></span><br />
  <span data-i18n="h1b">Pharm D Student</span>
  </h1>
  <p className="hero__role"><span data-i18n="roleLead">I'm a</span>
  <span id="typed"></span><span className="caret">|</span></p>
  <p className="hero__sub" data-i18n="heroSub">
              I help healthcare teams with safe medication use, clear patient counselling and evidence-based drug information.
              Looking for a hospital, pharma or community pharmacy team to grow with.
            </p>
  <div className="hero__btns">
  <a href="mailto:maryam.akbar386@gmail.com?subject=Hiring%20enquiry" className="btn btn--primary"><i className="fa-solid fa-handshake"></i>
  <span data-i18n="btnHire">Hire Me</span></a>
  <a href="#" className="btn btn--glass" download><i className="fa-solid fa-file-arrow-down"></i>
  <span data-i18n="btnCv">Download CV</span></a>
  </div>
  <div className="socials">
  <a href="https://www.linkedin.com/in/maryamali4" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
  <a href="#" aria-label="ResearchGate"><i className="fa-brands fa-researchgate"></i></a>
  <a href="mailto:maryam.akbar386@gmail.com" aria-label="Email"><i className="fa-solid fa-envelope"></i></a>
  </div>
  </div>

  <!-- Hero photo: apni photo "me.jpg" naam se isi folder mein rakho --> 

  <div className="hero__photo reveal">
  <div className="photo tilt">
  <div className="photo__inner">
  <span>YN</span>
  <img src="https://i.pinimg.com/736x/d5/d9/f4/d5d9f4f958bc52de1659e5af284f9bb7.jpg" alt="Your Name" onError={(e) => e.currentTarget.remove()} />
  </div>
  <div className="photo-chip pc1"><i className="fa-solid fa-pills"></i>
  <span data-i18n="chip1">Clinical Pharmacy</span></div>
  <div className="photo-chip pc2"><i className="fa-solid fa-heart-pulse"></i>
  <span data-i18n="chip2">Patient Care</span></div>
  </div>
  </div>
  </div>
  <a href="#about" className="scroll-hint" aria-label="Scroll down"><span></span></a>
  </section>

  <!-- PART 05: STATS - animated numbers below hero -->

  <div className="wrap stats reveal">
  <div className="glass stat"><h3 data-count="5">0</h3><p data-i18n="st1">Years of Study</p></div>
  <div className="glass stat"><h3 data-count="500" data-plus="true">0</h3><p data-i18n="st2">Patients Counselled</p></div>
  <div className="glass stat"><h3 data-count="5">0</h3><p data-i18n="st3">Clinical Rotations</p></div>
  <div className="glass stat"><h3 data-count="8" data-plus="true">0</h3><p data-i18n="st4">Certifications</p></div>
  </div>

  <!-- PART 06: ABOUT - profile card and about-me text -->

  <section className="section" id="about">
  <div className="wrap about">
  <div className="glass profile tilt reveal">
  <div className="avatar">
  <span>YN</span>
  <img src="https://i.pinimg.com/736x/c8/8b/09/c88b09c59b6f655b73e17e8c015f9bff.jpg" alt="MARYAM ALI" onError={(e) => e.currentTarget.remove()} />
  </div>
  <h3>MARYAM ALI</h3>
  <p className="muted">Pharm D · Years 5 · UNIVERSITY OF LAHORE</p>
  <ul className="info">
  <li><i className="fa-solid fa-location-dot"></i> Lahore, Pakistan</li>
  <li><i className="fa-solid fa-language"></i> English, Urdu, Punjabi</li>
  </ul>
  </div>
  <div className="about__text reveal">
  <span className="eyebrow" data-i18n="abEyebrow">About Me</span>
  <h2 data-i18n="abTitle">Why teams should <span className="grad">hire me</span></h2>
  <p data-i18n="abText">
              I'm a Pharm D student with hands-on training in hospital and community pharmacy. I enjoy turning complex
              drug information into clear advice, and I take medication safety seriously.
            </p>
  <div className="reasons">
  <div className="glass reason tilt"><i className="fa-solid fa-user-nurse"></i><h4 data-i18n="r1t">Patient-first</h4><p data-i18n="r1d">Clear, kind counselling that patients actually follow.</p></div>
  <div className="glass reason tilt"><i className="fa-solid fa-shield-halved"></i><h4 data-i18n="r2t">Safety-minded</h4><p data-i18n="r2d">Careful with interactions, doses and ADR reporting.</p></div>
  <div className="glass reason tilt"><i className="fa-solid fa-book-medical"></i><h4 data-i18n="r3t">Evidence-based</h4><p data-i18n="r3d">Decisions backed by guidelines and research.</p></div>
  <div className="glass reason tilt"><i className="fa-solid fa-bolt"></i><h4 data-i18n="r4t">Fast learner</h4><p data-i18n="r4d">Quick to pick up new systems, tools and workflows.</p></div>
  </div>
  </div>
  </div>
  </section>

  <!-- PART 07: SERVICES - offered pharmacy services -->

  <section className="section" id="services">
  <div className="wrap">
  <div className="section__head reveal">
  <span className="eyebrow" data-i18n="svEyebrow">What I Offer</span>
  <h2 data-i18n="svTitle">How I can help your team</h2>
  </div>
  <div className="grid-3">
  <article className="glass card tilt reveal"><div className="icon"><i className="fa-solid fa-comment-medical"></i></div><h3 data-i18n="s1t">Patient Counselling</h3><p data-i18n="s1d">Dose, timing, side effects and storage explained in simple language.</p></article>
  <article className="glass card tilt reveal"><div className="icon"><i className="fa-solid fa-database"></i></div><h3 data-i18n="s2t">Drug Information</h3><p data-i18n="s2d">Quick, referenced answers using Lexicomp, Medscape and PubMed.</p></article>
  <article className="glass card tilt reveal"><div className="icon"><i className="fa-solid fa-triangle-exclamation"></i></div><h3 data-i18n="s3t">Pharmacovigilance</h3><p data-i18n="s3d">Spotting and reporting adverse drug reactions and medication errors.</p></article>
  <article className="glass card tilt reveal"><div className="icon"><i className="fa-solid fa-clipboard-check"></i></div><h3 data-i18n="s4t">Medication Reconciliation</h3><p data-i18n="s4d">Checking prescriptions for duplication, interactions and dose issues.</p></article>
  <article className="glass card tilt reveal"><div className="icon"><i className="fa-solid fa-boxes-stacked"></i></div><h3 data-i18n="s5t">Dispensing &amp; Inventory</h3><p data-i18n="s5d">Accurate dispensing, stock control and expiry tracking.</p></article>
  <article className="glass card tilt reveal"><div className="icon"><i className="fa-solid fa-chart-line"></i></div><h3 data-i18n="s6t">Research &amp; Data</h3><p data-i18n="s6d">Surveys, data entry and analysis in SPSS and Excel.</p></article>
  </div>
  </div>
  </section>

  <!-- PART 08: EXPERIENCE + EDUCATION - timeline -->
  
  <section className="section" id="experience">
  <div className="wrap">
  <div className="section__head reveal">
  <span className="eyebrow" data-i18n="exEyebrow">Experience &amp; Education</span>
  <h2 data-i18n="exTitle">My journey so far</h2>
  </div>
  <div className="timeline">
  <div className="t-item reveal">
  <span className="t-dot"><i className="fa-solid fa-hospital"></i></span>
  <div className="glass t-card">
  <span className="t-date" data-i18n="e1date">Summer 2025</span>
  <h3 data-i18n="e1t">Hospital Pharmacy Intern</h3>
  <h4>City Hospital</h4>
  <p data-i18n="e1d">Dispensing, prescription screening, inventory control and medication reconciliation.</p>
  </div>
  </div>
  <div className="t-item reveal">
  <span className="t-dot"><i className="fa-solid fa-stethoscope"></i></span>
  <div className="glass t-card">
  <span className="t-date">2025</span>
  <h3 data-i18n="e2t">Clinical Rotation: Medicine Ward</h3>
  <h4>Teaching Hospital</h4>
  <p data-i18n="e2d">Ward rounds, patient chart review and therapy suggestions under supervision.</p>
  </div>
  </div>
  <div className="t-item reveal">
  <span className="t-dot"><i className="fa-solid fa-store"></i></span>
  <div className="glass t-card">
  <span className="t-date">2026</span>
  <h3 data-i18n="e3t">Community Pharmacy Trainee</h3>
  <h4>CLINIX Pharmacy</h4>
  <p data-i18n="e3d">Counselled patients on OTC use, dosage and storage; handled prescriptions.</p>
  </div>
  </div>
  <div className="t-item reveal">
  <span className="t-dot"><i className="fa-solid fa-graduation-cap"></i></span>
  <div className="glass t-card">
  <span className="t-date" data-i18n="e4date">2028 </span>
  <h3 data-i18n="e4t">Doctor of Pharmacy (Pharm D)</h3>
  <h4>UNIVERSITY OF LAHORE · CGPA 4.00 / 4.00</h4>
  <p data-i18n="e4d">Pharmacology, Pharmaceutics, Clinical Pharmacy, Pharmacotherapeutics, Pharmacy Practice and Biostatistics.</p>
  </div>
  </div>
  </div>
  </div>
  </section>

  <!-- PART 09: SKILLS - progress bars and competencies -->

  <section className="section" id="skills">
  <div className="wrap">
  <div className="section__head reveal">
  <span className="eyebrow" data-i18n="skEyebrow">Skills</span>
  <h2 data-i18n="skTitle">Tools &amp; strengths</h2>
  </div>
  <div className="skills">
  <div className="glass skills__bars reveal">
  <div className="bar"><div className="bar__top"><span data-i18n="k1">Clinical Pharmacy</span><span>90%</span></div><div className="bar__track"><div className="bar__fill" data-width="90"></div></div></div>
  <div className="bar"><div className="bar__top"><span data-i18n="k2">Pharmacology</span><span>88%</span></div><div className="bar__track"><div className="bar__fill" data-width="88"></div></div></div>
  <div className="bar"><div className="bar__top"><span data-i18n="k3">Patient Counselling</span><span>92%</span></div><div className="bar__track"><div className="bar__fill" data-width="92"></div></div></div>
  <div className="bar"><div className="bar__top"><span data-i18n="k4">Drug Information</span><span>85%</span></div><div className="bar__track"><div className="bar__fill" data-width="85"></div></div></div>
  <div className="bar"><div className="bar__top"><span data-i18n="k5">Research &amp; Biostatistics</span><span>78%</span></div><div className="bar__track"><div className="bar__fill" data-width="78"></div></div></div>
  </div>
  <div className="glass skills__tags reveal">
  <h4 data-i18n="skComp">Competencies</h4>
  <div className="tags">
  <span>Medication Reconciliation</span><span>Pharmacovigilance</span><span>Drug Interactions</span>
  <span>Lexicomp</span><span>Medscape</span><span>PubMed</span><span>SPSS</span><span>MS Excel</span>
  <span>EndNote / Zotero</span><span>Public Speaking</span><span>Communication</span><span>Time Management</span>
  </div>
  </div>
  </div>
  </div>
  </section>

  <!-- PART 10: PROJECTS / RESEARCH - projects -->

  <section className="section" id="projects">
  <div className="wrap">
  <div className="section__head reveal">
  <span className="eyebrow" data-i18n="prEyebrow">Projects &amp; Research</span>
  <h2 data-i18n="prTitle">Work I'm proud of</h2>
  </div>
  <div className="grid-3">
  <article className="glass project tilt reveal">
  <div className="project__cover c1"><i className="fa-solid fa-bacteria"></i><span className="chip" data-i18n="chipR">Research</span></div>
  <div className="project__body">
  <h3 data-i18n="p1t">Antibiotic Use Awareness Survey</h3>
  <p data-i18n="p1d">Cross-sectional study on antibiotic misuse among university students; presented at a student symposium.</p>
  <a href="#" className="link"><span data-i18n="view">View details</span>
  <i className="fa-solid fa-arrow-up-right-from-square"></i></a>
  </div>
  </article>
  <article className="glass project tilt reveal">
  <div className="project__cover c2"><i className="fa-solid fa-heart-pulse"></i><span className="chip" data-i18n="chipC">Case Study</span></div>
  <div className="project__body">
  <h3 data-i18n="p2t">Hypertension Therapy Review</h3>
  <p data-i18n="p2d">Evaluated treatment plans against guidelines and suggested dose and drug optimisation.</p>
  <a href="#" className="link"><span data-i18n="view">View details</span>
  <i className="fa-solid fa-arrow-up-right-from-square"></i></a>
  </div>
  </article>
  <article className="glass project tilt reveal">
  <div className="project__cover c3"><i className="fa-solid fa-droplet"></i><span className="chip" data-i18n="chipM">Community</span></div>
  <div className="project__body">
  <h3 data-i18n="p3t">Diabetes Awareness Camp</h3>
  <p data-i18n="p3d">Organised glucose screening and counselling for 200+ participants in a local community.</p>
  <a href="#" className="link"><span data-i18n="view">View details</span>
  <i className="fa-solid fa-arrow-up-right-from-square"></i></a>
  </div>
  </article>
  </div>
 
  <!-- PART 11: CERTIFICATIONS - courses and achievements -->

  <div className="section__head reveal" style={{ marginTop: "5rem" }}>
  <span className="eyebrow" data-i18n="ceEyebrow">Certifications</span>
  <h2 data-i18n="ceTitle">Courses &amp; achievements</h2>
  </div>
  <div className="certs">
  <div className="glass cert tilt reveal"><i className="fa-solid fa-award"></i><div><h4>Basic Life Support (BLS)</h4><p>American Heart Association · 2025</p></div></div>
  <div className="glass cert tilt reveal"><i className="fa-solid fa-award"></i><div><h4>Good Clinical Practice (GCP)</h4><p>NIDA / Coursera · 2025</p></div></div>
  <div className="glass cert tilt reveal"><i className="fa-solid fa-award"></i><div><h4>Pharmacovigilance Fundamentals</h4><p>Online Course · 2024</p></div></div>
  <div className="glass cert tilt reveal"><i className="fa-solid fa-award"></i><div><h4>Dean's Honor Roll</h4><p> UNIVERSITY OF LAHORE · 2023</p></div></div>
  </div>
  </div>
  </section>

  <!-- PART 12: CONTACT - details and message form -->

  <section className="section" id="contact">
  <div className="wrap">
  <div className="glass cta reveal">
  <span className="eyebrow" data-i18n="ctEyebrow">Let's Work Together</span>
  <h2 data-i18n="ctTitle">Ready to add a <span className="grad">Pharm D</span> to your team?</h2>
  <p data-i18n="ctText">Hiring for an internship, trainee or junior role? Send me a message and I'll reply within 24 hours.</p>
  <div className="contact">
  <ul className="contact__info">
  <li><i className="fa-solid fa-envelope"></i> maryam.akbar386@gmail.com</li>
  <li><i className="fa-solid fa-location-dot"></i> Lahore, Pakistan</li>
  <li><i className="fa-brands fa-linkedin"></i><a href="https://www.linkedin.com/in/maryamali4" target="_blank" rel="noopener noreferrer">https://www.linkedin.com/in/maryamali4</a></li>
</ul>
  <form className="form" id="contact-form">
  <input type="text" id="name" placeholder="Your name / company" data-i18n-ph="phName" required />
  <input type="email" id="email" placeholder="Your email" data-i18n-ph="phEmail" required />
  <textarea id="message" rows="4" placeholder="Tell me about the role" data-i18n-ph="phMsg" required></textarea>
  <button type="submit" className="btn btn--primary"><span data-i18n="btnSend">Send Message</span>
  <i className="fa-solid fa-paper-plane"></i></button>
  </form>
  </div>
  </div>
  </div>
  </section>
  </main> 

  <!-- PART 13: FOOTER - copyright and back-to-top -->

  <footer className="footer">
  <div className="wrap footer__inner">
  <p>&copy; <span id="year"></span> MARYAM ALI · Pharm D Student</p>
  <a href="#home" className="to-top" aria-label="Back to top"><i className="fa-solid fa-arrow-up"></i></a>
  </div>
  </footer>

  <!-- PART 14: FLOATING HIRE BUTTON -->

  <a href="#contact" className="fab" id="fab"><i className="fa-solid fa-handshake"></i>
  <span data-i18n="btnHire">Hire Me</span></a>
  
  <!-- PART 15: THREE.JS 3D BACKGROUND -->
`;function VR(o){if(!o)return()=>{};let e;try{e=new HR({canvas:o,antialias:!0,alpha:!0})}catch{return()=>{}}const a=()=>window.innerWidth<820;e.setPixelRatio(Math.min(window.devicePixelRatio||1,a()?1.5:2)),e.setSize(window.innerWidth,window.innerHeight);const r=new kE,u=new oi(60,window.innerWidth/window.innerHeight,.1,100);u.position.set(0,0,14),r.add(new eT(16777215,.55));const f=new Rd(3003583,1.6,60);f.position.set(8,6,10),r.add(f);const h=new Rd(6333946,1.4,60);h.position.set(-8,-4,8),r.add(h);const d=new Rd(16020150,1,60);d.position.set(0,8,-4),r.add(d);const _=(q,St={})=>new ZE(Object.assign({color:q,metalness:.35,roughness:.3,emissive:q,emissiveIntensity:.18},St)),m=new Vs,S=26,p=1.25,y=.44,M=[3003583,6333946,10980346,16020150],b=new gc(.26,24,24),w=new mc(.06,.06,p*2,10);for(let q=0;q<S;q++){const St=new Vs;St.position.y=(q-S/2)*y,St.rotation.y=q*.5;const Ot=new gn(b,_(M[q%4]));Ot.position.x=p;const Ft=new gn(b,_(M[(q+2)%4]));Ft.position.x=-p;const B=new gn(w,_(16777215,{emissive:8956603,emissiveIntensity:.1,opacity:.85,transparent:!0}));B.rotation.z=Math.PI/2,St.add(Ot,Ft,B),m.add(St)}m.rotation.z=.35,r.add(m);function x(q,St){const Ot=new Vs,Ft=.34,B=new mc(Ft,Ft,.6,20),ot=new gc(Ft,20,12,0,Math.PI*2,0,Math.PI/2),J=_(q,{roughness:.2}),at=_(St,{roughness:.2}),xt=new gn(B,J);xt.position.y=.3;const Nt=new gn(ot,J);Nt.position.y=.6;const At=new gn(B,at);At.position.y=-.3;const Mt=new gn(ot,at);return Mt.position.y=-.6,Mt.rotation.x=Math.PI,Ot.add(xt,Nt,At,Mt),Ot}const v=[],U=[[16007006,16777215],[16498468,16777215],[3003583,16777215],[6333946,16777215],[10980346,16777215],[16020150,16777215]];for(let q=0;q<10;q++){const[St,Ot]=U[q%U.length],Ft=x(St,Ot),B=.6+Math.random()*.9;Ft.scale.setScalar(B),Ft.userData={x:(Math.random()-.5)*20,y:(Math.random()-.5)*12,z:-7+Math.random()*9,phase:Math.random()*Math.PI*2,speed:.3+Math.random()*.6,spin:new K(Math.random()*.01,Math.random()*.012,Math.random()*.01)},Ft.position.set(Ft.userData.x,Ft.userData.y,Ft.userData.z),Ft.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),r.add(Ft),v.push(Ft)}const N=new gn(new zp(3,1),new il({color:3003583,wireframe:!0,transparent:!0,opacity:.12}));N.position.set(-8,3,-9),r.add(N);const A=new gn(new Bp(1.6,.4,120,16),new il({color:10980346,wireframe:!0,transparent:!0,opacity:.12}));A.position.set(9,-4,-7),r.add(A);const I=new gn(new Ip(3.4,.03,8,90),new il({color:6333946,transparent:!0,opacity:.35}));I.rotation.x=Math.PI/2.4,m.add(I);const P=700,L=new Float32Array(P*3);for(let q=0;q<P;q++)L[q*3]=(Math.random()-.5)*40,L[q*3+1]=(Math.random()-.5)*30,L[q*3+2]=(Math.random()-.5)*30-5;const F=new Zn;F.setAttribute("position",new Ui(L,3));const D=new jE(F,new bS({color:10217437,size:.06,transparent:!0,opacity:.7,depthWrite:!1}));r.add(D);let R=0,G=0,W=0;const lt=q=>{R=(q.clientX/innerWidth-.5)*2,G=(q.clientY/innerHeight-.5)*2},ht=()=>{const q=document.documentElement.scrollHeight-innerHeight;W=q>0?scrollY/q:0},ut=()=>{u.aspect=innerWidth/innerHeight,u.updateProjectionMatrix(),e.setPixelRatio(Math.min(devicePixelRatio||1,a()?1.5:2)),e.setSize(innerWidth,innerHeight)};addEventListener("mousemove",lt),addEventListener("scroll",ht,{passive:!0}),addEventListener("resize",ut),ht();const k=new iT;let rt=4.2,Q;const vt=()=>{Q=requestAnimationFrame(vt);const q=k.getElapsedTime(),St=a(),Ot=St?1.8*Math.cos(W*Math.PI*4):4.4*Math.cos(W*Math.PI*4);rt+=(Ot-rt)*.05,m.position.x=rt,m.position.y=Math.sin(q*.6)*.3+W*1.5,m.rotation.y=q*.35+W*8,m.scale.setScalar(St?.55:.95),v.forEach((Ft,B)=>{const ot=Ft.userData;Ft.position.x=ot.x+Math.sin(q*ot.speed+ot.phase)*.6+Math.sin(W*5+ot.phase)*1.5,Ft.position.y=ot.y+Math.cos(q*ot.speed+ot.phase)*.6+Math.sin(W*6+B)*2.5,Ft.rotation.x+=ot.spin.x,Ft.rotation.y+=ot.spin.y,Ft.rotation.z+=ot.spin.z}),N.rotation.x=q*.1,N.rotation.y=q*.14,A.rotation.x=q*.12,A.rotation.y=q*.1,D.rotation.y=q*.02+W*1.2,u.position.x+=(R*1.4-u.position.x)*.05,u.position.y+=(-G-u.position.y)*.05,u.lookAt(0,0,0),e.render(r,u)};return vt(),()=>{cancelAnimationFrame(Q),removeEventListener("mousemove",lt),removeEventListener("scroll",ht),removeEventListener("resize",ut),e.dispose()}}function XR(){const[o,e]=el.useState(()=>localStorage.getItem("lang")||"en"),a=el.useRef(null),r=el.useRef(null);el.useEffect(()=>{document.documentElement.lang=o,document.documentElement.dir=o==="ur"?"rtl":"ltr",document.title=o==="ur"?wM:" MARYAM ALI| Pharm D Student · Available for Hire",localStorage.setItem("lang",o);const f=document,h=f.getElementById("bg3d"),d=VR(h);a.current||(a.current=new Map,f.querySelectorAll("[data-i18n]").forEach(q=>a.current.set(q,q.innerHTML))),r.current||(r.current=new Map,f.querySelectorAll("[data-i18n-ph]").forEach(q=>r.current.set(q,q.placeholder)));const _=a.current,m=r.current;f.querySelectorAll("[data-i18n]").forEach(q=>{const St=q.dataset.i18n;q.innerHTML=o==="ur"&&Iu[St]!==void 0?Iu[St]:_.get(q)}),f.querySelectorAll("[data-i18n-ph]").forEach(q=>{const St=q.dataset.i18nPh;q.placeholder=o==="ur"&&Iu[St]!==void 0?Iu[St]:m.get(q)});const S=f.getElementById("typed");let p=o==="ur"?CM:RM,y=0,M=0,b=!1,w;const x=()=>{if(!S)return;const q=p[y];S.textContent=q.slice(0,M),!b&&M<q.length?(M++,w=setTimeout(x,90)):b?M>0?(M--,w=setTimeout(x,45)):(b=!1,y=(y+1)%p.length,w=setTimeout(x,300)):(b=!0,w=setTimeout(x,1400))};x();const v=f.getElementById("progress"),U=f.getElementById("fab"),N=()=>{const q=document.documentElement.scrollHeight-innerHeight;v&&(v.style.width=(q>0?scrollY/q*100:0)+"%"),U&&U.classList.toggle("show",scrollY>500)};addEventListener("scroll",N,{passive:!0}),N();const A=f.getElementById("nav-menu"),I=f.getElementById("nav-toggle"),P=f.getElementById("lang-toggle"),L=()=>{const q=A.classList.toggle("open");I.innerHTML=q?'<i class="fa-solid fa-xmark"></i>':'<i class="fa-solid fa-bars"></i>'},F=()=>e(q=>q==="ur"?"en":"ur");I?.addEventListener("click",L),P?.addEventListener("click",F);const D=[];f.querySelectorAll(".nav__link").forEach(q=>{const St=()=>{A.classList.remove("open"),I.innerHTML='<i class="fa-solid fa-bars"></i>'};q.addEventListener("click",St),D.push([q,St])});const R=f.querySelectorAll("main section[id]"),G=new IntersectionObserver(q=>q.forEach(St=>{St.isIntersecting&&f.querySelectorAll(".nav__link").forEach(Ot=>Ot.classList.toggle("active",Ot.getAttribute("href")==="#"+St.target.id))}),{rootMargin:"-45% 0px -50% 0px"});R.forEach(q=>G.observe(q));const W=new IntersectionObserver((q,St)=>q.forEach(Ot=>{Ot.isIntersecting&&(Ot.target.classList.add("show"),Ot.target.querySelectorAll(".bar__fill").forEach(Ft=>Ft.style.width=Ft.dataset.width+"%"),St.unobserve(Ot.target))}),{threshold:.12});f.querySelectorAll(".reveal").forEach(q=>W.observe(q));const lt=new IntersectionObserver((q,St)=>q.forEach(Ot=>{if(!Ot.isIntersecting)return;const Ft=Ot.target,B=+Ft.dataset.count,ot=Ft.dataset.plus?"+":"";let J=0;const at=Math.max(1,Math.ceil(B/60)),xt=setInterval(()=>{J+=at,J>=B&&(J=B,clearInterval(xt)),Ft.textContent=J+ot},25);St.unobserve(Ft)}),{threshold:.6});f.querySelectorAll("[data-count]").forEach(q=>lt.observe(q));const ht=[];matchMedia("(hover:hover)").matches&&f.querySelectorAll(".tilt").forEach(q=>{const St=Ft=>{const B=q.getBoundingClientRect(),ot=(Ft.clientX-B.left)/B.width-.5,J=(Ft.clientY-B.top)/B.height-.5;q.style.transform=`perspective(900px) rotateX(${(-J*8).toFixed(2)}deg) rotateY(${(ot*8).toFixed(2)}deg) translateY(-4px)`},Ot=()=>q.style.transform="";q.addEventListener("mousemove",St),q.addEventListener("mouseleave",Ot),ht.push([q,St,Ot])});const ut=f.getElementById("cursor-glow"),k=q=>{ut&&(ut.style.left=q.clientX+"px",ut.style.top=q.clientY+"px")};addEventListener("mousemove",k);const rt=f.getElementById("contact-form"),Q=q=>{q.preventDefault();const St=f.getElementById("name")?.value.trim()||"",Ot=f.getElementById("email")?.value.trim()||"",Ft=f.getElementById("message")?.value.trim()||"",B=encodeURIComponent("Hiring enquiry from "+St),ot=encodeURIComponent(Ft+`

From: `+St+" ("+Ot+")");location.href="mailto:maryam.akbar386@gmail.com?subject="+B+"&body="+ot};rt?.addEventListener("submit",Q);const vt=f.getElementById("year");return vt&&(vt.textContent=new Date().getFullYear()),()=>{d(),clearTimeout(w),removeEventListener("scroll",N),I?.removeEventListener("click",L),P?.removeEventListener("click",F),removeEventListener("mousemove",k),D.forEach(([q,St])=>q.removeEventListener("click",St)),G.disconnect(),W.disconnect(),lt.disconnect(),ht.forEach(([q,St,Ot])=>{q.removeEventListener("mousemove",St),q.removeEventListener("mouseleave",Ot)}),rt?.removeEventListener("submit",Q)}},[o]);const u=GR.replaceAll("className=","class=").replaceAll("onError={(e) => e.currentTarget.remove()}",'onerror="this.remove()"').replaceAll('style={{ marginTop: "5rem" }}','style="margin-top: 5rem"');return Od.jsx("div",{dangerouslySetInnerHTML:{__html:u}})}AM.createRoot(document.getElementById("root")).render(Od.jsx(vM.StrictMode,{children:Od.jsx(XR,{})}));
